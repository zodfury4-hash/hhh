'use strict';

const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const { z } = require('zod');

const Link = require('../models/Link');
const Click = require('../models/Click');
const Notification = require('../models/Notification');
const memStore = require('../utils/memStore');
const { authMiddleware } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimiter');
const { getEntitlements } = require('../config/plans');

const HOUR_MS = 3600000;
const DAY_MS = 86400000;

// true = MongoDB, false = in-memory (tests only); throws 503 instead of silently writing to RAM in production.
function isDbConnected() {
  return require('../middleware/dbCheck').dbOrMemory();
}

// ---------------------------------------------------------------------------
// Caching: short TTL result cache + in-flight de-duplication
// ---------------------------------------------------------------------------
const summaryCache = new Map();
const inflight = new Map();
const CACHE_TTL_MS = 20 * 1000;

setInterval(() => {
  const now = Date.now();
  for (const [key, item] of summaryCache.entries()) {
    if (item.expiresAt <= now) summaryCache.delete(key);
  }
}, 60 * 1000).unref();

// ---------------------------------------------------------------------------
// Time helpers (formatters are cached; constructing them is expensive)
// ---------------------------------------------------------------------------
const formatterCache = new Map();

function getFormatter(timeZone, isHourly) {
  const key = `${timeZone}|${isHourly ? 'h' : 'd'}`;
  let f = formatterCache.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      // hourCycle h23 avoids the "24:00" midnight quirk of hour12:false
      ...(isHourly ? { hour: '2-digit', hourCycle: 'h23' } : {})
    });
    formatterCache.set(key, f);
  }
  return f;
}

function validateTimezone(tz) {
  if (!tz || typeof tz !== 'string') return 'UTC';
  try {
    // Return the canonical name (e.g. "asia/karachi" -> "Asia/Karachi") so MongoDB accepts it
    return getFormatter(tz, false).resolvedOptions().timeZone;
  } catch (_e) {
    return 'UTC';
  }
}

function formatInTz(date, timeZone, isHourly) {
  const parts = getFormatter(timeZone, isHourly).formatToParts(new Date(date));
  let y, m, d, h;
  for (const p of parts) {
    if (p.type === 'year') y = p.value;
    else if (p.type === 'month') m = p.value;
    else if (p.type === 'day') d = p.value;
    else if (p.type === 'hour') h = p.value;
  }
  return isHourly ? `${y}-${m}-${d} ${h}:00` : `${y}-${m}-${d}`;
}

function generateTimeSlots(now, range, tz) {
  const isHourly = range === '24h';
  const count = isHourly ? 24 : range === '30d' ? 30 : 7;
  const stepMs = isHourly ? HOUR_MS : DAY_MS;
  const slots = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * stepMs);
    slots.push({ t: formatInTz(d, tz, isHourly), clicks: 0, uniques: 0 });
  }
  return slots;
}

function calculateTrend(current, previous) {
  if (previous === 0 || previous == null) return null;
  const pct = Math.round(((current - previous) / previous) * 100);
  return Math.min(999, Math.max(-999, pct));
}

function getShortBaseUrl(req) {
  if (process.env.PUBLIC_SHORT_BASE_URL) {
    return process.env.PUBLIC_SHORT_BASE_URL.replace(/\/+$/, '');
  }
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.protocol || 'http';
  return `${protocol}://${host}`;
}

// ---------------------------------------------------------------------------
// Data layer — MongoDB (aggregations, all in parallel)
// ---------------------------------------------------------------------------
/**
 * workspaceId is a Mixed field: older rows hold an ObjectId, newer code may store the string id.
 * Mixed is never cast by Mongoose, so match both forms instead of silently returning nothing.
 */
function workspaceIdMatch(id) {
  const str = String(id);
  return mongoose.isValidObjectId(str) && /^[a-f0-9]{24}$/i.test(str)
    ? { $in: [str, new mongoose.Types.ObjectId(str)] }
    : str;
}

async function fetchStatsFromDb(ctx) {
  const { email, isAdmin, workspaceId, now, sinceDate, clampedSince, previousSince, tz, isHourly } = ctx;

  const linkQuery = isAdmin ? {} : { ownerEmail: email };
  if (workspaceId) linkQuery.workspaceId = workspaceIdMatch(workspaceId);

  const ownerMatch = isAdmin ? {} : { ownerEmail: email };
  const notBot = { isBot: { $ne: true } };
  const hasIp = { ipHash: { $nin: [null, ''] } };
  const fiveMinAgo = new Date(now.getTime() - 5 * 60 * 1000);
  const sparkSince = new Date(now.getTime() - 7 * DAY_MS);
  const slotFormat = isHourly ? '%Y-%m-%d %H:00' : '%Y-%m-%d';

  // Current window: everything in one pass with $facet
  const currentP = Click.aggregate([
    { $match: { ...ownerMatch, timestamp: { $gte: clampedSince, $lte: now } } },
    { $project: { _id: 0, isBot: 1, isQr: 1, ipHash: 1, slug: 1, referrer: 1, timestamp: 1 } },
    {
      $facet: {
        totals: [
          {
            $group: {
              _id: null,
              human: { $sum: { $cond: [{ $eq: ['$isBot', true] }, 0, 1] } },
              bot: { $sum: { $cond: [{ $eq: ['$isBot', true] }, 1, 0] } },
              qr: { $sum: { $cond: [{ $eq: ['$isQr', true] }, 1, 0] } }
            }
          }
        ],
        uniques: [{ $match: { ...notBot, ...hasIp } }, { $group: { _id: '$ipHash' } }, { $count: 'n' }],
        timeseries: [
          { $match: notBot },
          {
            $group: {
              _id: {
                t: { $dateToString: { date: '$timestamp', format: slotFormat, timezone: tz } },
                ip: { $ifNull: ['$ipHash', ''] }
              },
              n: { $sum: 1 }
            }
          },
          {
            $group: {
              _id: '$_id.t',
              clicks: { $sum: '$n' },
              uniques: { $sum: { $cond: [{ $eq: ['$_id.ip', ''] }, 0, 1] } }
            }
          }
        ],
        topSlug: [
          { $match: { ...notBot, slug: { $nin: [null, ''] } } },
          { $group: { _id: '$slug', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 1 }
        ],
        referrers: [
          { $match: notBot },
          {
            $group: {
              _id: {
                $let: {
                  vars: { r: { $trim: { input: { $ifNull: ['$referrer', ''] } } } },
                  in: { $cond: [{ $eq: ['$$r', ''] }, 'Direct', '$$r'] }
                }
              },
              count: { $sum: 1 }
            }
          },
          { $sort: { count: -1 } },
          { $limit: 5 } // 5th row only tells us whether an "Others" bucket is needed
        ],
        activeNow: [
          { $match: { ...notBot, ...hasIp, timestamp: { $gte: fiveMinAgo } } },
          { $group: { _id: '$ipHash' } },
          { $count: 'n' }
        ]
      }
    }
  ]).allowDiskUse(true);

  // Previous window: just clicks + uniques
  const previousP = Click.aggregate([
    { $match: { ...ownerMatch, ...notBot, timestamp: { $gte: previousSince, $lt: clampedSince } } },
    { $group: { _id: { $ifNull: ['$ipHash', ''] }, n: { $sum: 1 } } },
    {
      $group: {
        _id: null,
        clicks: { $sum: '$n' },
        uniques: { $sum: { $cond: [{ $eq: ['$_id', ''] }, 0, 1] } }
      }
    }
  ]).allowDiskUse(true);

  // Recent 5 links, then their 7-day sparklines (runs concurrently with the rest)
  const recentP = Link.find(linkQuery)
    .sort({ createdAt: -1 })
    .limit(5)
    .select('slug dest title totalClicks clicks')
    .lean()
    .then(async (links) => {
      const slugs = links.map((l) => l.slug).filter(Boolean);
      if (!slugs.length) return { links, spark: [] };
      const spark = await Click.aggregate([
        { $match: { ...ownerMatch, ...notBot, slug: { $in: slugs }, timestamp: { $gte: sparkSince, $lte: now } } },
        {
          $group: {
            _id: {
              slug: '$slug',
              day: { $dateToString: { date: '$timestamp', format: '%Y-%m-%d', timezone: tz } }
            },
            n: { $sum: 1 }
          }
        }
      ]);
      return { links, spark };
    });

  const [cur, prev, recent, totalLinks, previousLinksCount, scanDocs, unreadCount] = await Promise.all([
    currentP,
    previousP,
    recentP,
    Link.countDocuments(linkQuery),
    Link.countDocuments({ ...linkQuery, createdAt: { $lt: sinceDate } }),
    // Sum QR scans in MongoDB instead of loading every link into memory
    Link.aggregate([
      { $match: linkQuery },
      {
        $group: {
          _id: null,
          total: { $sum: { $cond: [{ $gt: ['$totalScans', 0] }, '$totalScans', { $ifNull: ['$scans', 0] }] } }
        }
      }
    ]),
    Notification.countDocuments({ ownerEmail: email, readAt: null })
      .exec()
      .catch(() => 0)
  ]);

  const f = cur[0] || {};
  const totals = (f.totals && f.totals[0]) || { human: 0, bot: 0, qr: 0 };
  const firstN = (arr) => (arr && arr[0] ? arr[0].n : 0);
  const p = prev[0] || { clicks: 0, uniques: 0 };

  let top = null;
  const topRow = f.topSlug && f.topSlug[0];
  if (topRow) {
    let link = recent.links.find((l) => l.slug === topRow._id);
    if (!link) {
      link = await Link.findOne({ ...linkQuery, slug: topRow._id }).select('title').lean();
    }
    top = { slug: topRow._id, count: topRow.count, title: link?.title || topRow._id };
  }

  return {
    totalLinks,
    previousLinksCount,
    totalQrScans: (scanDocs[0] && scanDocs[0].total) || 0,
    current: { human: totals.human, bot: totals.bot, qr: totals.qr, uniques: firstN(f.uniques) },
    prev: { human: p.clicks, uniques: p.uniques },
    timeseries: new Map((f.timeseries || []).map((r) => [r._id, { clicks: r.clicks, uniques: r.uniques }])),
    top,
    referrers: (f.referrers || []).map((r) => ({ name: r._id, count: r.count })),
    activeNow: firstN(f.activeNow),
    recentLinks: recent.links,
    sparkCounts: new Map(recent.spark.map((r) => [`${r._id.slug}|${r._id.day}`, r.n])),
    unreadCount
  };
}

// ---------------------------------------------------------------------------
// Data layer — in-memory fallback (single pass over clicks)
// ---------------------------------------------------------------------------
function fetchStatsFromMemory(ctx) {
  const { email, isAdmin, workspaceId, now, sinceDate, clampedSince, previousSince, tz, isHourly } = ctx;

  const links = (memStore.links || [])
    .filter((l) => {
      if (!isAdmin && (l.ownerEmail || '').toLowerCase() !== email) return false;
      if (workspaceId && String(l.workspaceId) !== String(workspaceId)) return false;
      return true;
    })
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  const recentLinks = links.slice(0, 5);
  const recentSlugs = new Set(recentLinks.map((l) => l.slug));

  const nowMs = now.getTime();
  const clampedMs = clampedSince.getTime();
  const prevMs = previousSince.getTime();
  const fiveMinAgoMs = nowMs - 5 * 60 * 1000;
  const sparkSinceMs = nowMs - 7 * DAY_MS;

  const current = { human: 0, bot: 0, qr: 0, uniques: 0 };
  const curIps = new Set();
  const prevIps = new Set();
  const activeIps = new Set();
  let prevHuman = 0;
  const buckets = new Map();
  const slugCounts = new Map();
  const refCounts = new Map();
  const sparkCounts = new Map();

  const clicks = Array.isArray(memStore.clicks) ? memStore.clicks : [];
  for (const c of clicks) {
    if (!isAdmin && (c.ownerEmail || '').toLowerCase() !== email) continue;
    const ts = new Date(c.timestamp);
    const ms = ts.getTime();
    const human = !c.isBot;

    if (human && ms >= sparkSinceMs && ms <= nowMs && recentSlugs.has(c.slug)) {
      const key = `${c.slug}|${formatInTz(ts, tz, false)}`;
      sparkCounts.set(key, (sparkCounts.get(key) || 0) + 1);
    }

    if (ms >= clampedMs && ms <= nowMs) {
      if (c.isQr) current.qr++;
      if (!human) {
        current.bot++;
        continue;
      }
      current.human++;
      if (c.ipHash) curIps.add(c.ipHash);

      const t = formatInTz(ts, tz, isHourly);
      let b = buckets.get(t);
      if (!b) buckets.set(t, (b = { clicks: 0, ips: new Set() }));
      b.clicks++;
      if (c.ipHash) b.ips.add(c.ipHash);

      if (c.slug) slugCounts.set(c.slug, (slugCounts.get(c.slug) || 0) + 1);
      const ref = (c.referrer || '').trim() || 'Direct';
      refCounts.set(ref, (refCounts.get(ref) || 0) + 1);
      if (ms >= fiveMinAgoMs && c.ipHash) activeIps.add(c.ipHash);
    } else if (human && ms >= prevMs && ms < clampedMs) {
      prevHuman++;
      if (c.ipHash) prevIps.add(c.ipHash);
    }
  }
  current.uniques = curIps.size;

  let top = null;
  for (const [slug, count] of slugCounts) {
    if (!top || count > top.count) top = { slug, count };
  }
  if (top) {
    const link = links.find((l) => l.slug === top.slug);
    top.title = link?.title || top.slug;
  }

  const notifs = Array.isArray(memStore.notifications) ? memStore.notifications : [];

  return {
    totalLinks: links.length,
    previousLinksCount: links.filter((l) => new Date(l.createdAt || 0) < sinceDate).length,
    totalQrScans: links.reduce((s, l) => s + (l.totalScans || l.scans || 0), 0),
    current,
    prev: { human: prevHuman, uniques: prevIps.size },
    timeseries: new Map([...buckets].map(([t, b]) => [t, { clicks: b.clicks, uniques: b.ips.size }])),
    top,
    referrers: [...refCounts]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
    activeNow: activeIps.size,
    recentLinks,
    sparkCounts,
    unreadCount: notifs.filter((n) => (n.ownerEmail || '').toLowerCase() === email && !n.readAt).length
  };
}

// ---------------------------------------------------------------------------
// Payload builder (shared by both data layers)
// ---------------------------------------------------------------------------
function buildPayload(stats, ctx) {
  const { range, tz, now, entitlements, baseUrl } = ctx;
  const human = stats.current.human;
  const pct = (n) => (human > 0 ? Math.round((n / human) * 100) : 0);

  const timeseries = generateTimeSlots(now, range, tz).map((s) => {
    const b = stats.timeseries.get(s.t);
    return b ? { t: s.t, clicks: b.clicks, uniques: b.uniques } : s;
  });

  let peak = null;
  for (const s of timeseries) {
    if (s.clicks > 0 && (!peak || s.clicks > peak.clicks)) peak = { t: s.t, clicks: s.clicks };
  }

  let referrers;
  if (stats.referrers.length <= 4) {
    referrers = stats.referrers.map((r) => ({ ...r, percent: pct(r.count) }));
  } else {
    const top4 = stats.referrers.slice(0, 4);
    const othersCount = human - top4.reduce((s, r) => s + r.count, 0);
    referrers = [
      ...top4.map((r) => ({ ...r, percent: pct(r.count) })),
      { name: 'Others', count: othersCount, percent: pct(othersCount) }
    ];
  }

  const sparkDays = [];
  for (let i = 6; i >= 0; i--) {
    sparkDays.push(formatInTz(new Date(now.getTime() - i * DAY_MS), tz, false));
  }

  const recentLinks = stats.recentLinks.map((l) => ({
    slug: l.slug,
    shortUrl: `${baseUrl}/${l.slug}`,
    dest: l.dest,
    title: l.title || l.slug,
    clicks: l.totalClicks || l.clicks || 0,
    sparkline: sparkDays.map((d) => stats.sparkCounts.get(`${l.slug}|${d}`) || 0)
  }));

  return {
    range,
    generatedAt: now.toISOString(),
    totals: {
      links: stats.totalLinks,
      humanClicks: human,
      botClicks: stats.current.bot,
      uniqueVisitors: stats.current.uniques,
      qrScans: stats.current.qr || stats.totalQrScans,
      avgClicksPerLink: stats.totalLinks > 0 ? parseFloat((human / stats.totalLinks).toFixed(1)) : 0
    },
    previous: {
      humanClicks: stats.prev.human,
      uniqueVisitors: stats.prev.uniques,
      links: stats.previousLinksCount
    },
    trends: {
      clicksPct: calculateTrend(human, stats.prev.human),
      visitorsPct: calculateTrend(stats.current.uniques, stats.prev.uniques),
      linksPct: calculateTrend(stats.totalLinks, stats.previousLinksCount)
    },
    topPerformer: stats.top ? { slug: stats.top.slug, title: stats.top.title, clicks: stats.top.count } : null,
    timeseries,
    peak,
    referrers,
    recentLinks,
    activeNow: { visitors: stats.activeNow },
    notifications: { unread: stats.unreadCount },
    plan: {
      key: entitlements.planKey,
      name: entitlements.name,
      badge: entitlements.badge,
      isPaid: entitlements.priceMonthly > 0
    }
  };
}

async function computeSummary(base) {
  const now = new Date();
  const isHourly = base.range === '24h';
  const durationMs = isHourly ? 24 * HOUR_MS : base.range === '30d' ? 30 * DAY_MS : 7 * DAY_MS;
  const sinceDate = new Date(now.getTime() - durationMs);
  const previousSince = new Date(sinceDate.getTime() - durationMs);

  const entitlements = getEntitlements(base.user);
  const retentionDays = base.isAdmin ? 1095 : entitlements.analyticsRetentionDays || 30;
  const oldestAllowed = new Date(now.getTime() - retentionDays * DAY_MS);
  const clampedSince = sinceDate < oldestAllowed ? oldestAllowed : sinceDate;

  const ctx = { ...base, now, isHourly, sinceDate, previousSince, clampedSince, entitlements };
  const stats = isDbConnected() ? await fetchStatsFromDb(ctx) : fetchStatsFromMemory(ctx);
  return buildPayload(stats, ctx);
}

const querySchema = z.object({
  range: z.enum(['24h', '7d', '30d']).optional().default('7d'),
  tz: z.string().optional()
});

/**
 * GET /api/dashboard/summary
 * Primary Single Source of Truth for Dashboard Home View
 */
router.get('/api/dashboard/summary', apiLimiter, authMiddleware, async (req, res, next) => {
  try {
    const parsed = querySchema.safeParse(req.query);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid query parameters',
        details: parsed.error.issues
      });
    }

    const { range } = parsed.data;
    const tz = validateTimezone(parsed.data.tz);
    const email = (req.user.email || '').toLowerCase().trim();
    const isAdmin = req.user.role === 'admin' || req.user.isAdmin;
    const workspaceId = req.headers['x-workspace-id'] || null;

    const cacheKey = `${email}:${range}:${tz}:${workspaceId || 'default'}`;
    const cached = summaryCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return res.json(cached.payload);
    }

    // Concurrent identical requests (multiple tabs, StrictMode double-fetch) share one computation
    let pending = inflight.get(cacheKey);
    if (!pending) {
      pending = computeSummary({
        range,
        tz,
        email,
        isAdmin,
        workspaceId,
        user: req.user,
        baseUrl: getShortBaseUrl(req)
      })
        .then((payload) => {
          summaryCache.set(cacheKey, { payload, expiresAt: Date.now() + CACHE_TTL_MS });
          return payload;
        })
        .finally(() => inflight.delete(cacheKey));
      inflight.set(cacheKey, pending);
    }

    return res.json(await pending);
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------------
// Calendar week widget: daily human clicks for any 7-day window in the user's timezone
// ---------------------------------------------------------------------------
const calendarSchema = z.object({
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  days: z.coerce.number().int().min(1).max(31).optional().default(7),
  tz: z.string().optional()
});

function addDaysToKey(key, n) {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * GET /api/dashboard/calendar?start=YYYY-MM-DD&days=7&tz=Asia/Karachi
 * Days before the plan's analytics history are reported with locked: true and no counts.
 */
router.get('/api/dashboard/calendar', apiLimiter, authMiddleware, async (req, res, next) => {
  try {
    const parsed = calendarSchema.safeParse(req.query);
    if (!parsed.success || Number.isNaN(new Date(`${parsed.data.start}T00:00:00Z`).getTime())) {
      return res.status(400).json({ ok: false, error: 'Invalid query parameters' });
    }
    const { start, days } = parsed.data;
    const tz = validateTimezone(parsed.data.tz);
    const email = (req.user.email || '').toLowerCase().trim();
    const isAdmin = req.user.role === 'admin' || req.user.isAdmin;

    const now = new Date();
    const entitlements = getEntitlements(req.user);
    const retentionDays = isAdmin ? 1095 : entitlements.analyticsRetentionDays || 30;
    const oldestKey = formatInTz(new Date(now.getTime() - retentionDays * DAY_MS), tz, false);
    const todayKey = formatInTz(now, tz, false);

    const keys = [];
    for (let i = 0; i < days; i++) keys.push(addDaysToKey(start, i));
    const endKey = keys[keys.length - 1];

    // Pad the UTC window by a day each side; the timezone-aware day key does the exact cut.
    const fromUtc = new Date(Math.max(new Date(`${start}T00:00:00Z`).getTime() - DAY_MS, now.getTime() - retentionDays * DAY_MS));
    const toUtc = new Date(Math.min(new Date(`${endKey}T00:00:00Z`).getTime() + 2 * DAY_MS, now.getTime()));

    const counts = new Map();
    if (fromUtc < toUtc) {
      const ownerMatch = isAdmin ? {} : { ownerEmail: email };
      if (isDbConnected()) {
        const rows = await Click.aggregate([
          { $match: { ...ownerMatch, isBot: { $ne: true }, timestamp: { $gte: fromUtc, $lte: toUtc } } },
          { $group: { _id: { $dateToString: { date: '$timestamp', format: '%Y-%m-%d', timezone: tz } }, clicks: { $sum: 1 } } }
        ]);
        for (const r of rows) counts.set(r._id, r.clicks);
      } else {
        for (const c of memStore.clicks || []) {
          if (c.isBot) continue;
          if (!isAdmin && (c.ownerEmail || '').toLowerCase() !== email) continue;
          const ts = new Date(c.timestamp);
          if (ts < fromUtc || ts > toUtc) continue;
          const k = formatInTz(ts, tz, false);
          counts.set(k, (counts.get(k) || 0) + 1);
        }
      }
    }

    const out = keys.map((date) => {
      const locked = date < oldestKey;
      const future = date > todayKey;
      return { date, clicks: locked || future ? 0 : counts.get(date) || 0, locked, future };
    });

    return res.json({
      ok: true,
      tz,
      today: todayKey,
      oldestAvailable: oldestKey,
      retentionDays,
      days: out,
      total: out.reduce((s, d) => s + d.clicks, 0)
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;