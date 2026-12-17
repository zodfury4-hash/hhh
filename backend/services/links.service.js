const bcrypt = require('bcryptjs');
const Link = require('../models/Link');
const memStore = require('../utils/memStore');
const slugGen = require('../utils/slugGenerator');
const { eventsService } = require('./events');

const { getLinkAnalyticsHelper, getAggregateAnalyticsHelper } = require('./links.analytics');

const { isDbConnected, isMemStoreAllowed, createDbUnavailableError, waitForDb } = require('../middleware/dbCheck');

/** true → use Mongo; false → in-memory store (tests / explicit fallback only); otherwise 503. */
async function useDb() {
  if (isDbConnected() || (await waitForDb())) return true;
  if (isMemStoreAllowed()) return false;
  throw createDbUnavailableError();
}

/** Older documents were saved without isTest, so "live" must match missing as well as false. */
function testFilter(isTest) {
  return isTest ? true : { $ne: true };
}

function normalizeSlug(slug) {
  return String(slug || '').trim().toLowerCase();
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Link passcodes are stored only as bcrypt hashes (never plaintext). */
async function hashLinkPassword(password) {
  if (password === undefined || password === null || password === '') return null;
  return bcrypt.hash(String(password), 10);
}

function isDuplicateKey(err) {
  return err && (err.code === 11000 || err.code === 11001);
}

const linksService = {
  async createLink({ dest, slug, title, tag, password, expiresAt, maxClicks, utm, ownerEmail, isTest = false }) {
    const db = await useDb();
    let finalSlug = slug ? slug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '') : '';
    const customSlug = !!finalSlug;
    if (finalSlug) {
      const exists = db
        ? await Link.findOne({ slug: finalSlug })
        : (memStore.links || []).find((l) => l.slug === finalSlug);
      if (exists) {
        const err = new Error(`Slug '${finalSlug}' is already taken.`);
        err.code = 'SLUG_CONFLICT';
        throw err;
      }
    } else {
      finalSlug = slugGen.generateRandomSlug(6);
    }

    const doc = {
      slug: finalSlug,
      dest,
      title: (title || `Link ${finalSlug}`).trim(),
      tag: (tag || 'general').trim(),
      ownerEmail: ownerEmail.toLowerCase().trim(),
      password: null,
      passwordHash: (await hashLinkPassword(password)) || undefined,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      maxClicks: typeof maxClicks === 'number' ? maxClicks : undefined,
      utm: utm || undefined,
      isTest: !!isTest,
      totalClicks: 0,
      humanClicks: 0,
      botClicks: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    if (db) {
      // The unique index on slug is the real guard (the findOne above can race).
      for (let attempt = 0; ; attempt++) {
        try {
          await Link.create(doc);
          break;
        } catch (err) {
          if (!isDuplicateKey(err)) throw err;
          if (customSlug || attempt >= 4) {
            const conflict = new Error(`Slug '${doc.slug}' is already taken.`);
            conflict.code = 'SLUG_CONFLICT';
            throw conflict;
          }
          doc.slug = slugGen.generateRandomSlug(6); // random slug collided: try another
        }
      }
    } else {
      if (!Array.isArray(memStore.links)) memStore.links = [];
      memStore.links.push(doc);
    }

    try {
      eventsService.emit('link.created', {
        slug: doc.slug,
        dest: doc.dest,
        shortUrl: `https://healink.store/${doc.slug}`,
        title: doc.title,
        tag: doc.tag,
        isTest: doc.isTest,
        totalClicks: 0
      }, ownerEmail);
    } catch (_emitErr) {}

    return {
      slug: doc.slug,
      dest: doc.dest,
      shortUrl: `https://healink.store/${doc.slug}`,
      title: doc.title,
      tag: doc.tag,
      isTest: doc.isTest,
      hasPassword: !!(doc.password || doc.passwordHash),
      expiresAt: doc.expiresAt || null,
      maxClicks: doc.maxClicks || null,
      totalClicks: 0,
      createdAt: doc.createdAt
    };
  },

  async listLinks({ ownerEmail, limit = 50, cursor = null, search = '', tag = '', sort = 'desc', isTest = false }) {
    const lim = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const email = ownerEmail.toLowerCase().trim();

    if (await useDb()) {
      const query = {
        ownerEmail: email,
        isActive: { $ne: false },
        isTest: testFilter(isTest)
      };

      // Query-string values may arrive as arrays/objects (?tag[$ne]=x); only plain strings are used.
      if (typeof tag === 'string' && tag) query.tag = tag;
      if (typeof search === 'string' && search.trim()) {
        const pattern = escapeRegex(search.trim().slice(0, 100));
        query.$or = [
          { slug: { $regex: pattern, $options: 'i' } },
          { title: { $regex: pattern, $options: 'i' } },
          { dest: { $regex: pattern, $options: 'i' } }
        ];
      }

      if (cursor) {
        const cursorDate = new Date(cursor);
        if (!isNaN(cursorDate.getTime())) {
          query.createdAt = sort === 'asc' ? { $gt: cursorDate } : { $lt: cursorDate };
        }
      }

      const sortDir = sort === 'asc' ? 1 : -1;
      const links = await Link.find(query)
        .sort({ createdAt: sortDir })
        .limit(lim + 1)
        .lean();

      const hasMore = links.length > lim;
      const results = hasMore ? links.slice(0, lim) : links;
      const nextCursor = hasMore && results.length > 0 ? results[results.length - 1].createdAt.toISOString() : null;

      return {
        items: results.map((l) => ({
          slug: l.slug,
          dest: l.dest,
          shortUrl: `https://healink.store/${l.slug}`,
          title: l.title || '',
          tag: l.tag || 'general',
          isTest: !!l.isTest,
          totalClicks: l.totalClicks || 0,
          hasPassword: !!(l.password || l.passwordHash),
          expiresAt: l.expiresAt || null,
          createdAt: l.createdAt
        })),
        nextCursor,
        hasMore
      };
    }

    // Memory fallback
    let all = (memStore.links || []).filter(
      (l) => (l.ownerEmail || '').toLowerCase() === email && l.isActive !== false && !!l.isTest === !!isTest
    );
    if (typeof tag === 'string' && tag) all = all.filter((l) => l.tag === tag);
    if (typeof search === 'string' && search) {
      const s = search.toLowerCase();
      all = all.filter((l) => (l.slug || '').includes(s) || (l.title || '').toLowerCase().includes(s) || (l.dest || '').toLowerCase().includes(s));
    }

    all.sort((a, b) => {
      const diff = new Date(b.createdAt) - new Date(a.createdAt);
      return sort === 'asc' ? -diff : diff;
    });

    let startIdx = 0;
    if (cursor) {
      const idx = all.findIndex((l) => new Date(l.createdAt).toISOString() === cursor);
      if (idx !== -1) startIdx = idx + 1;
    }

    const slice = all.slice(startIdx, startIdx + lim);
    const hasMore = all.length > startIdx + lim;
    const nextCursor = hasMore && slice.length > 0 ? new Date(slice[slice.length - 1].createdAt).toISOString() : null;

    return {
      items: slice.map((l) => ({
        slug: l.slug,
        dest: l.dest,
        shortUrl: `https://healink.store/${l.slug}`,
        title: l.title || '',
        tag: l.tag || 'general',
        isTest: !!l.isTest,
        totalClicks: l.totalClicks || 0,
        hasPassword: !!(l.password || l.passwordHash),
        expiresAt: l.expiresAt || null,
        createdAt: l.createdAt
      })),
      nextCursor,
      hasMore
    };
  },

  async getLink({ slug, ownerEmail, isTest = false }) {
    const email = ownerEmail.toLowerCase().trim();
    slug = normalizeSlug(slug);
    let link = null;

    if (await useDb()) {
      link = await Link.findOne({ slug, ownerEmail: email, isActive: { $ne: false }, isTest: testFilter(isTest) }).lean();
    } else {
      link = (memStore.links || []).find(
        (l) => l.slug === slug && (l.ownerEmail || '').toLowerCase() === email && l.isActive !== false && !!l.isTest === !!isTest
      );
    }

    if (!link) {
      const err = new Error(`Link not found: ${slug}`);
      err.code = 'NOT_FOUND';
      throw err;
    }

    return {
      slug: link.slug,
      dest: link.dest,
      shortUrl: `https://healink.store/${link.slug}`,
      title: link.title || '',
      tag: link.tag || 'general',
      isTest: !!link.isTest,
      totalClicks: link.totalClicks || 0,
      hasPassword: !!(link.password || link.passwordHash),
      expiresAt: link.expiresAt || null,
      maxClicks: link.maxClicks || null,
      createdAt: link.createdAt,
      updatedAt: link.updatedAt
    };
  },

  async updateLink({ slug, updates, ownerEmail, isTest = false }) {
    const email = ownerEmail.toLowerCase().trim();
    slug = normalizeSlug(slug);
    const db = await useDb();
    const allowed = {};
    if (updates.dest !== undefined) allowed.dest = updates.dest;
    if (updates.title !== undefined) allowed.title = updates.title;
    if (updates.tag !== undefined) allowed.tag = updates.tag;
    if (updates.password !== undefined) {
      // Store only the bcrypt hash; clear any legacy plaintext value.
      allowed.passwordHash = await hashLinkPassword(updates.password);
      allowed.password = null;
    }
    if (updates.expiresAt !== undefined) allowed.expiresAt = updates.expiresAt ? new Date(updates.expiresAt) : null;
    allowed.updatedAt = new Date();

    let updated = null;
    if (db) {
      updated = await Link.findOneAndUpdate(
        { slug, ownerEmail: email, isActive: { $ne: false }, isTest: testFilter(isTest) },
        { $set: allowed },
        { new: true }
      ).lean();
    } else {
      const l = (memStore.links || []).find(
        (item) => item.slug === slug && (item.ownerEmail || '').toLowerCase() === email && item.isActive !== false && !!item.isTest === !!isTest
      );
      if (l) {
        Object.assign(l, allowed);
        updated = l;
      }
    }

    if (!updated) {
      const err = new Error(`Link not found: ${slug}`);
      err.code = 'NOT_FOUND';
      throw err;
    }

    return {
      slug: updated.slug,
      dest: updated.dest,
      shortUrl: `https://healink.store/${updated.slug}`,
      title: updated.title,
      tag: updated.tag,
      isTest: !!updated.isTest,
      totalClicks: updated.totalClicks || 0,
      hasPassword: !!(updated.password || updated.passwordHash),
      expiresAt: updated.expiresAt || null,
      updatedAt: updated.updatedAt
    };
  },

  async deleteLink({ slug, ownerEmail, isTest = false }) {
    const email = ownerEmail.toLowerCase().trim();
    slug = normalizeSlug(slug);
    let deleted = false;

    if (await useDb()) {
      const res = await Link.updateOne(
        { slug, ownerEmail: email, isActive: { $ne: false }, isTest: testFilter(isTest) },
        { $set: { isActive: false, deletedAt: new Date() } }
      );
      deleted = res.modifiedCount > 0;
    } else {
      const l = (memStore.links || []).find(
        (item) => item.slug === slug && (item.ownerEmail || '').toLowerCase() === email && !!item.isTest === !!isTest
      );
      if (l) {
        l.isActive = false;
        deleted = true;
      }
    }

    if (!deleted) {
      const err = new Error(`Link not found: ${slug}`);
      err.code = 'NOT_FOUND';
      throw err;
    }

    return { success: true, message: `Link '${slug}' deleted.` };
  },

  async getLinkAnalytics({ slug, ownerEmail, range = '7d', isTest = false }) {
    const db = await useDb();
    return getLinkAnalyticsHelper({ slug: normalizeSlug(slug), ownerEmail, range, isTest, isDbConnected: () => db });
  },

  async getAggregateAnalytics({ ownerEmail, range = '7d', isTest = false }) {
    const db = await useDb();
    return getAggregateAnalyticsHelper({ ownerEmail, range, isTest, isDbConnected: () => db });
  }
};

module.exports = linksService;
