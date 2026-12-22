const express = require('express');
const router = express.Router();

const BioPage = require('../models/BioPage');
const memStore = require('../utils/memStore');
const { isDbConnected, isMemStoreAllowed, createDbUnavailableError, waitForDb } = require('../middleware/dbCheck');
const { authMiddleware } = require('../middleware/auth');
const { runInBackground } = require('../utils/background');
const { notifyVisit } = require('../services/notificationService');
const { parseUserAgent } = require('../services/telemetry-service');
const { validate, bioPageSchema, RESERVED_SLUGS } = require('../middleware/validation');
const { getEntitlements, assertWithinLimit } = require('../config/plans');
const bio = require('../utils/bioPage');

/* =========================================================
   STORAGE HELPERS (MongoDB, or the in-memory store in tests)
   ========================================================= */

async function useDb() {
  if (isDbConnected() || (await waitForDb())) return true;
  if (isMemStoreAllowed()) return false;
  throw createDbUnavailableError();
}

function memBios() {
  if (!Array.isArray(memStore.bios)) memStore.bios = [];
  return memStore.bios;
}

async function findPage(slug) {
  if (await useDb()) return BioPage.findOne({ slug }).lean();
  return memBios().find((b) => b.slug === slug) || null;
}

async function updatePage(slug, set) {
  const withTime = { ...set, updatedAt: new Date() };
  if (await useDb()) {
    return BioPage.findOneAndUpdate({ slug }, { $set: withTime }, { new: true }).lean();
  }
  const page = memBios().find((b) => b.slug === slug);
  if (page) Object.assign(page, withTime);
  return page || null;
}

async function countPagesOf(email) {
  if (await useDb()) return BioPage.countDocuments({ ownerEmail: email });
  return memBios().filter((b) => b.ownerEmail === email).length;
}

function isAdminUser(user) {
  return !!(user && (user.role === 'admin' || user.isAdmin));
}

function ownsPage(req, page) {
  return !!page && (isAdminUser(req.user) || page.ownerEmail === String(req.user.email || '').toLowerCase().trim());
}

function normalizeSlug(raw) {
  return String(raw || '').trim().toLowerCase();
}

function slugProblem(slug) {
  if (!/^[a-z0-9_-]{3,60}$/.test(slug)) {
    return 'Use 3–60 characters: letters, numbers, hyphens or underscores.';
  }
  if (RESERVED_SLUGS && RESERVED_SLUGS.has(slug)) return 'This URL is reserved. Please choose another.';
  return null;
}

/** Published content (also covers pages made before the editor: links → link blocks). */
function publishedContent(page) {
  return bio.legacyToContent(page);
}

function draftContent(page) {
  return page.draft ? bio.sanitizeContent(page.draft) : publishedContent(page);
}

function blockClicksOf(page) {
  const raw = page.blockClicks;
  if (!raw) return {};
  if (raw instanceof Map) return Object.fromEntries(raw);
  return { ...raw };
}

function pageUrl(req, slug) {
  return `${req.protocol}://${req.get('host')}/m/${slug}`;
}

/** Light list item (no draft / image data) for the pages list. */
function serializeSummary(req, page) {
  const pub = publishedContent(page);
  return {
    _id: page._id || page.id,
    id: page._id || page.id,
    slug: page.slug,
    url: pageUrl(req, page.slug),
    title: pub.title || page.title,
    tagline: pub.tagline,
    status: page.status || 'published',
    hasUnpublishedChanges: !!page.hasUnpublishedChanges,
    design: pub.design,
    blockCount: pub.blocks.length,
    links: page.links || [],
    views: page.views || 0,
    engagements: page.engagements || 0,
    createdAt: page.createdAt,
    updatedAt: page.updatedAt || page.createdAt,
    publishedAt: page.publishedAt || null
  };
}

function serializeFull(req, page) {
  return {
    ...serializeSummary(req, page),
    goal: page.goal || '',
    published: publishedContent(page),
    draft: draftContent(page),
    blockClicks: blockClicksOf(page)
  };
}

/** Mirror link blocks into the old `links` field so older clients keep working. */
function legacyLinks(content) {
  return content.blocks
    .filter((b) => b.type === 'link' && b.url && /^https?:/i.test(b.url))
    .map((b) => ({ label: b.label || b.url, url: b.url, icon: 'link' }));
}

function publishedFields(content) {
  return {
    title: content.title || 'My Page',
    tagline: content.tagline,
    avatar: content.avatar,
    cover: content.cover,
    blocks: content.blocks,
    design: content.design,
    links: legacyLinks(content)
  };
}

function sendError(res, err) {
  if (err && err.name === 'PlanError') {
    return res.status(err.statusCode || 403).json({ ok: false, error: err.message, code: err.code, meta: err.meta });
  }
  if (err && err.code === 11000) {
    return res.status(409).json({ ok: false, error: 'This page URL is already taken.', code: 'DUPLICATE_KEY_ERROR' });
  }
  return res.status((err && err.statusCode) || 500).json({ ok: false, error: (err && err.message) || 'Something went wrong' });
}

/* =========================================================
   PAGE EDITOR API (claim URL → template → edit draft → publish)
   ========================================================= */

// List my pages
router.get('/api/bios', authMiddleware, async (req, res) => {
  try {
    const email = req.user.email;
    let list;
    if (await useDb()) {
      const query = isAdminUser(req.user) ? {} : { ownerEmail: email };
      list = await BioPage.find(query, { draft: 0 }).sort({ createdAt: -1 }).limit(500).lean();
    } else {
      list = isAdminUser(req.user) ? memBios() : memBios().filter((b) => b.ownerEmail === email);
    }
    res.json({ bios: list.map((p) => serializeSummary(req, p)) });
  } catch (err) {
    sendError(res, err);
  }
});

// Is this page URL free?
router.get('/api/bios/check-slug', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(typeof req.query.slug === 'string' ? req.query.slug : '');
    const problem = slugProblem(slug);
    if (problem) return res.json({ slug, available: false, reason: problem });
    const existing = await findPage(slug);
    if (existing) {
      return res.json({ slug, available: false, reason: 'This URL is already taken. Try another one.' });
    }
    return res.json({ slug, available: true });
  } catch (err) {
    sendError(res, err);
  }
});

// Create a page (starts as a draft; it goes live on the first "Publish")
router.post('/api/bios/new', authMiddleware, async (req, res) => {
  try {
    const email = String(req.user.email || '').toLowerCase().trim();
    const body = req.body || {};
    const slug = normalizeSlug(body.slug);
    const problem = slugProblem(slug);
    if (problem) return res.status(400).json({ ok: false, error: problem, code: 'INVALID_SLUG' });

    if (!isAdminUser(req.user)) {
      assertWithinLimit(getEntitlements(req.user), 'bioPages', await countPagesOf(email));
    }
    if (await findPage(slug)) {
      return res.status(409).json({ ok: false, error: 'This URL is already taken. Try another one.', code: 'DUPLICATE_KEY_ERROR' });
    }

    const template = body.template && typeof body.template === 'object' ? body.template : null;
    const content = bio.contentFromTemplate(template, slug);
    const now = new Date();
    const doc = {
      ownerEmail: email,
      slug,
      status: 'draft',
      goal: String(body.goal || '').slice(0, 40),
      ...publishedFields(content),
      theme: 'editor',
      draft: content,
      hasUnpublishedChanges: true,
      views: 0,
      engagements: 0,
      createdAt: now,
      updatedAt: now
    };

    let page;
    if (await useDb()) {
      page = (await BioPage.create(doc)).toObject();
    } else {
      page = { id: 'bio_' + Date.now(), ...doc };
      memBios().unshift(page);
    }
    return res.status(201).json({ ok: true, page: serializeFull(req, page) });
  } catch (err) {
    sendError(res, err);
  }
});

// Open one page in the editor
router.get('/api/bios/:slug', authMiddleware, async (req, res) => {
  try {
    const page = await findPage(normalizeSlug(req.params.slug));
    if (!page) return res.status(404).json({ ok: false, error: 'Page not found' });
    if (!ownsPage(req, page)) return res.status(403).json({ ok: false, error: 'Forbidden', code: 'FORBIDDEN' });
    return res.json({ ok: true, page: serializeFull(req, page) });
  } catch (err) {
    sendError(res, err);
  }
});

// Autosave the draft (never touches the live page)
router.put('/api/bios/:slug/draft', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);
    const page = await findPage(slug);
    if (!page) return res.status(404).json({ ok: false, error: 'Page not found' });
    if (!ownsPage(req, page)) return res.status(403).json({ ok: false, error: 'Forbidden', code: 'FORBIDDEN' });

    const content = bio.sanitizeContent((req.body && req.body.content) || {});
    const hasUnpublishedChanges = page.status === 'draft' || !bio.contentEquals(content, publishedContent(page));
    const updated = await updatePage(slug, { draft: content, hasUnpublishedChanges });
    return res.json({ ok: true, hasUnpublishedChanges, savedAt: updated.updatedAt, draft: content });
  } catch (err) {
    sendError(res, err);
  }
});

// Publish the draft (this is the only call that changes the live page)
router.post('/api/bios/:slug/publish', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);
    const page = await findPage(slug);
    if (!page) return res.status(404).json({ ok: false, error: 'Page not found' });
    if (!ownsPage(req, page)) return res.status(403).json({ ok: false, error: 'Forbidden', code: 'FORBIDDEN' });

    // Publish exactly what the editor shows (sent along), falling back to the saved draft.
    const content = req.body && req.body.content ? bio.sanitizeContent(req.body.content) : draftContent(page);
    const updated = await updatePage(slug, {
      ...publishedFields(content),
      draft: content,
      status: 'published',
      hasUnpublishedChanges: false,
      publishedAt: new Date()
    });
    return res.json({ ok: true, page: serializeFull(req, updated) });
  } catch (err) {
    sendError(res, err);
  }
});

// Throw away unpublished edits
router.post('/api/bios/:slug/discard', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);
    const page = await findPage(slug);
    if (!page) return res.status(404).json({ ok: false, error: 'Page not found' });
    if (!ownsPage(req, page)) return res.status(403).json({ ok: false, error: 'Forbidden', code: 'FORBIDDEN' });
    if (page.status === 'draft') {
      return res.status(400).json({ ok: false, error: 'This page has never been published yet.' });
    }
    const updated = await updatePage(slug, { draft: publishedContent(page), hasUnpublishedChanges: false });
    return res.json({ ok: true, page: serializeFull(req, updated) });
  } catch (err) {
    sendError(res, err);
  }
});

// "Add to a page" from the Links list: appends a link button to the page draft
router.post('/api/bios/:slug/blocks', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);
    const page = await findPage(slug);
    if (!page) return res.status(404).json({ ok: false, error: 'Page not found' });
    if (!ownsPage(req, page)) return res.status(403).json({ ok: false, error: 'Forbidden', code: 'FORBIDDEN' });

    const block = bio.sanitizeBlock({ ...(req.body || {}), id: bio.newBlockId(), type: (req.body && req.body.type) || 'link' });
    if (!block || (block.type === 'link' && !block.url)) {
      return res.status(400).json({ ok: false, error: 'A valid http(s) URL is required.' });
    }
    const content = draftContent(page);
    if (content.blocks.length >= bio.MAX_BLOCKS) {
      return res.status(400).json({ ok: false, error: `A page can have at most ${bio.MAX_BLOCKS} items.` });
    }
    content.blocks.push(block);
    await updatePage(slug, { draft: content, hasUnpublishedChanges: true });
    return res.json({ ok: true, block });
  } catch (err) {
    sendError(res, err);
  }
});

/* =========================================================
   LEGACY CREATE-OR-UPDATE (old dashboard / API clients)
   Publishes immediately, exactly like before.
   ========================================================= */
router.post('/api/bios', authMiddleware, validate(bioPageSchema), async (req, res) => {
  try {
    const email = String(req.user.email || '').toLowerCase().trim();
    const { slug, title, tagline, avatar, theme, links } = req.body;
    const cleanSlug = normalizeSlug(slug);
    const existing = await findPage(cleanSlug);

    if (existing && !ownsPage(req, existing)) {
      return res.status(403).json({ error: 'Forbidden: This bio slug is owned by another user.', code: 'FORBIDDEN' });
    }

    const base = existing ? publishedContent(existing) : bio.sanitizeContent({});
    const content = bio.sanitizeContent({
      title: title || base.title || 'My Bio Page',
      tagline: tagline !== undefined ? tagline : base.tagline,
      avatar: avatar || base.avatar,
      blocks: Array.isArray(links)
        ? links.map((l) => ({ id: bio.newBlockId(), type: 'link', label: l.label || l.url, url: l.url }))
        : base.blocks,
      design: existing ? base.design : bio.DEFAULT_DESIGN
    });
    const fields = {
      ...publishedFields(content),
      theme: theme || (existing && existing.theme) || 'cyber-dark',
      draft: content,
      status: 'published',
      hasUnpublishedChanges: false,
      publishedAt: new Date()
    };

    let page;
    if (existing) {
      page = await updatePage(cleanSlug, fields);
    } else {
      if (!isAdminUser(req.user)) {
        assertWithinLimit(getEntitlements(req.user), 'bioPages', await countPagesOf(email));
      }
      const doc = { ownerEmail: email, slug: cleanSlug, views: 0, engagements: 0, createdAt: new Date(), updatedAt: new Date(), ...fields };
      if (await useDb()) {
        page = (await BioPage.create(doc)).toObject();
      } else {
        page = { id: 'bio_' + Date.now(), ...doc };
        memBios().unshift(page);
      }
    }
    res.json({ success: true, page: serializeSummary(req, page) });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({ ok: false, error: 'This bio page slug is already taken.', code: 'DUPLICATE_KEY_ERROR' });
    }
    sendError(res, err);
  }
});

// Delete bio page with strict ownership check
router.delete('/api/bios/:slug', authMiddleware, async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);
    const page = await findPage(slug);
    if (!page) return res.status(404).json({ error: 'Bio page not found' });
    if (!ownsPage(req, page)) {
      return res.status(403).json({ error: 'Forbidden: You do not own this bio page', code: 'FORBIDDEN' });
    }
    if (await useDb()) {
      await BioPage.deleteOne({ slug });
    } else {
      memStore.bios = memBios().filter((b) => b.slug !== slug);
    }
    res.json({ success: true, message: 'Bio page deleted successfully' });
  } catch (err) {
    sendError(res, err);
  }
});

/* =========================================================
   PUBLIC PAGE + CLICK TRACKING
   ========================================================= */

function notPublishedHtml() {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not published yet</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0b132b;padding:20px;text-align:center}.c{max-width:420px}h1{font-size:22px;margin:0 0 8px}p{color:#64748b;line-height:1.6;margin:0 0 18px}a{color:#0070f3;font-weight:700;text-decoration:none}</style></head>
<body><div class="c"><h1>This page isn't published yet</h1><p>The owner is still working on it. Please check back soon.</p><a href="/">Go to HEA Link →</a></div></body></html>`;
}

/** Allow YouTube embeds on bio pages only (the app-wide CSP blocks third-party frames). */
function allowYoutubeFrames(res) {
  const csp = res.getHeader('Content-Security-Policy');
  if (!csp) return;
  const value = String(csp);
  const updated = /frame-src /.test(value)
    ? value.replace(/frame-src ([^;]*)/, 'frame-src $1 https://www.youtube-nocookie.com')
    : value + ';frame-src https://www.youtube-nocookie.com';
  res.setHeader('Content-Security-Policy', updated);
}

// Tracked click: count it, then send the visitor to the real URL
router.get('/m/:slug/b/:blockId', async (req, res) => {
  const slug = normalizeSlug(req.params.slug);
  try {
    await waitForDb(); // public route: survive cold starts
    const page = await findPage(slug);
    if (!page || page.status === 'draft') return res.redirect(302, `/m/${encodeURIComponent(slug)}`);

    const blockId = String(req.params.blockId || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const target = bio.resolveBlockTarget(publishedContent(page), blockId, req.query.i);
    if (!target) return res.redirect(302, `/m/${encodeURIComponent(slug)}`);

    if (!parseUserAgent(req.headers['user-agent'] || '').isBot) runInBackground(async () => {
      if (isDbConnected()) {
        await BioPage.updateOne({ slug }, { $inc: { engagements: 1, [`blockClicks.${blockId}`]: 1 } });
      } else if (isMemStoreAllowed()) {
        const p = memBios().find((b) => b.slug === slug);
        if (p) {
          p.engagements = (p.engagements || 0) + 1;
          p.blockClicks = p.blockClicks || {};
          p.blockClicks[blockId] = (p.blockClicks[blockId] || 0) + 1;
        }
      }
    });
    return res.redirect(302, target);
  } catch (_err) {
    return res.redirect(302, `/m/${encodeURIComponent(slug)}`);
  }
});

router.get(['/m/:slug', '/bio/:slug'], async (req, res) => {
  try {
    const slug = normalizeSlug(req.params.slug);

    await waitForDb(); // public route: survive cold starts instead of 503

    let page = null;
    if (isDbConnected()) {
      page = await BioPage.findOne({ slug }, { draft: 0 }).lean();
    } else if (isMemStoreAllowed()) {
      page = memBios().find((b) => b.slug === slug) || null;
    } else {
      return res.status(503).send('Service Unavailable');
    }

    if (!page) {
      return res.redirect('/#home');
    }
    if (page.status === 'draft') {
      return res.status(404).send(notPublishedHtml());
    }

    // Link-preview crawlers (WhatsApp, Slack, Facebook...) are not visitors: no view, no notification.
    const isBotView = parseUserAgent(req.headers['user-agent'] || '').isBot;
    if (!isBotView) runInBackground(async () => {
      if (isDbConnected()) {
        await BioPage.updateOne({ slug }, { $inc: { views: 1 } });
      } else if (isMemStoreAllowed()) {
        page.views = (page.views || 0) + 1;
      }
      await notifyVisit({ ownerEmail: page.ownerEmail, kind: 'bio', slug, req }).catch((e) =>
        console.warn('[Visit notification warn]', e.message)
      );
    });

    allowYoutubeFrames(res);
    res.setHeader('Cache-Control', 'no-cache');
    return res.send(bio.renderPublicPage(publishedContent(page), { slug }));
  } catch (_err) {
    return res.redirect('/#home');
  }
});

module.exports = router;
