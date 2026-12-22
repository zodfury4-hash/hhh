const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const Link = require('../models/Link');
const Click = require('../models/Click');
const memStore = require('../utils/memStore');
const { getEntitlements, assertWithinLimit } = require('../config/plans');

// true = MongoDB, false = in-memory (tests only); throws 503 instead of silently writing to RAM in production.
function isDbConnected() {
  return require('../middleware/dbCheck').dbOrMemory();
}

function escapeCsv(val) {
  if (val === null || val === undefined) return '""';
  let str = String(val);
  // A cell starting with = + - @ (or tab/CR) runs as a formula in Excel/Sheets. Titles, tags and
  // referrers are attacker-controlled, so neutralise them with a leading apostrophe.
  if (/^[=+\-@\t\r]/.test(str)) str = "'" + str;
  return `"${str.replace(/"/g, '""')}"`;
}

function shortBaseUrl(req) {
  if (process.env.PUBLIC_SHORT_BASE_URL) return process.env.PUBLIC_SHORT_BASE_URL.replace(/\/+$/, '');
  return `${req.protocol || 'https'}://${req.get('host') || 'localhost'}`;
}

// 1. Export Links as CSV
router.get('/api/export/links.csv', authMiddleware, async (req, res) => {
  try {
    if (req.user && (req.user.planKey || req.user.isPro !== undefined)) {
      const entitlements = getEntitlements(req.user);
      assertWithinLimit(entitlements, 'exportData');
    }
    const userEmail = req.user.email.toLowerCase().trim();
    const dateStr = new Date().toISOString().split('T')[0];

    let links = [];
    if (isDbConnected()) {
      links = await Link.find({ ownerEmail: userEmail }).sort({ createdAt: -1 }).lean();
    } else {
      links = (memStore.links || []).filter((l) => (l.ownerEmail || '').toLowerCase() === userEmail);
    }
    const base = shortBaseUrl(req);

    // Headers only after the query: a DB error must still be able to answer with a JSON 500.
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="hea-links-${dateStr}.csv"`);
    res.write('Slug,Destination URL,Short URL,Title,Tag,Total Clicks,Human Clicks,Created At,Active\r\n');

    for (const l of links) {
      const row = [
        escapeCsv(l.slug),
        escapeCsv(l.dest),
        escapeCsv(`${base}/${l.slug}`),
        escapeCsv(l.title || ''),
        escapeCsv(l.tag || ''),
        l.totalClicks || 0,
        l.humanClicks || 0,
        escapeCsv(l.createdAt ? new Date(l.createdAt).toISOString() : ''),
        l.isActive !== false ? 'true' : 'false'
      ].join(',');
      res.write(row + '\r\n');
    }

    return res.end();
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err.name === 'PlanError') {
      return res.status(err.statusCode || 403).json({
        ok: false,
        error: err.message,
        code: err.code,
        meta: err.meta
      });
    }
    return res.status(500).json({ error: 'Failed to export links' });
  }
});

// 2. Export Links as JSON
router.get('/api/export/links.json', authMiddleware, async (req, res) => {
  try {
    if (req.user && (req.user.planKey || req.user.isPro !== undefined)) {
      const entitlements = getEntitlements(req.user);
      assertWithinLimit(entitlements, 'exportData');
    }
    const userEmail = req.user.email.toLowerCase().trim();
    const dateStr = new Date().toISOString().split('T')[0];

    let links = [];
    if (isDbConnected()) {
      links = await Link.find({ ownerEmail: userEmail }).sort({ createdAt: -1 }).lean();
    } else {
      links = (memStore.links || []).filter((l) => (l.ownerEmail || '').toLowerCase() === userEmail);
    }
    const base = shortBaseUrl(req);

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="hea-links-${dateStr}.json"`);

    return res.json({
      exportedAt: new Date().toISOString(),
      count: links.length,
      links: links.map((l) => ({
        slug: l.slug,
        dest: l.dest,
        shortUrl: `${base}/${l.slug}`,
        title: l.title,
        tag: l.tag,
        totalClicks: l.totalClicks || 0,
        humanClicks: l.humanClicks || 0,
        createdAt: l.createdAt,
        isActive: l.isActive !== false
      }))
    });
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err.name === 'PlanError') {
      return res.status(err.statusCode || 403).json({
        ok: false,
        error: err.message,
        code: err.code,
        meta: err.meta
      });
    }
    return res.status(500).json({ error: 'Failed to export links' });
  }
});

// 3. Export Clicks as CSV
router.get('/api/export/clicks.csv', authMiddleware, async (req, res) => {
  try {
    if (req.user && (req.user.planKey || req.user.isPro !== undefined)) {
      const entitlements = getEntitlements(req.user);
      assertWithinLimit(entitlements, 'exportData');
    }
    const userEmail = req.user.email.toLowerCase().trim();
    const dateStr = new Date().toISOString().split('T')[0];

    let clicks = [];
    if (isDbConnected()) {
      clicks = await Click.find({ ownerEmail: userEmail }).sort({ timestamp: -1 }).limit(10000).lean();
    } else {
      clicks = (memStore.clicks || []).filter((c) => (c.ownerEmail || '').toLowerCase() === userEmail).slice(0, 5000);
    }

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="hea-clicks-${dateStr}.csv"`);
    res.write('Timestamp,Slug,Country,City,Device,Browser,OS,Referrer,Is Bot,Is QR\r\n');

    for (const c of clicks) {
      const row = [
        escapeCsv(c.timestamp ? new Date(c.timestamp).toISOString() : ''),
        escapeCsv(c.slug),
        escapeCsv(c.country || 'Unknown'),
        escapeCsv(c.city || 'Unknown'),
        escapeCsv(c.device || 'desktop'),
        escapeCsv(c.browser || 'Unknown'),
        escapeCsv(c.os || 'Unknown'),
        escapeCsv(c.referrer || 'Direct'),
        c.isBot ? 'true' : 'false',
        c.isQr ? 'true' : 'false'
      ].join(',');
      res.write(row + '\r\n');
    }

    return res.end();
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err.name === 'PlanError') {
      return res.status(err.statusCode || 403).json({
        ok: false,
        error: err.message,
        code: err.code,
        meta: err.meta
      });
    }
    return res.status(500).json({ error: 'Failed to export clicks' });
  }
});

// 4. Export Clicks as JSON
router.get('/api/export/clicks.json', authMiddleware, async (req, res) => {
  try {
    if (req.user && (req.user.planKey || req.user.isPro !== undefined)) {
      const entitlements = getEntitlements(req.user);
      assertWithinLimit(entitlements, 'exportData');
    }
    const userEmail = req.user.email.toLowerCase().trim();
    const dateStr = new Date().toISOString().split('T')[0];

    let clicks = [];
    if (isDbConnected()) {
      clicks = await Click.find({ ownerEmail: userEmail }).sort({ timestamp: -1 }).limit(10000).lean();
    } else {
      clicks = (memStore.clicks || []).filter((c) => (c.ownerEmail || '').toLowerCase() === userEmail).slice(0, 5000);
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="hea-clicks-${dateStr}.json"`);

    return res.json({
      exportedAt: new Date().toISOString(),
      count: clicks.length,
      clicks: clicks.map((c) => ({
        timestamp: c.timestamp,
        slug: c.slug,
        country: c.country,
        city: c.city,
        device: c.device,
        browser: c.browser,
        os: c.os,
        referrer: c.referrer,
        isBot: !!c.isBot,
        isQr: !!c.isQr
      }))
    });
  } catch (err) {
    if (res.headersSent) return res.end();
    if (err.name === 'PlanError') {
      return res.status(err.statusCode || 403).json({
        ok: false,
        error: err.message,
        code: err.code,
        meta: err.meta
      });
    }
    return res.status(500).json({ error: 'Failed to export clicks' });
  }
});

module.exports = router;
