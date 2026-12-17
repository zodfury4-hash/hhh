const Click = require('../models/Click');
const memStore = require('../utils/memStore');

function rangeToSince(range) {
  const hours = range === '24h' ? 24 : range === '30d' ? 720 : range === '90d' ? 2160 : 168;
  return new Date(Date.now() - hours * 3600 * 1000);
}

/** Older clicks were stored without isTest, so live analytics must also match a missing field. */
function testFilter(isTest) {
  return isTest ? true : { $ne: true };
}

function clickTime(c) {
  return new Date(c.timestamp || c.createdAt || 0);
}

/**
 * Totals, unique visitors, top countries and referrers for one $match.
 * - Filters on `timestamp` (covered by the compound indexes) instead of `createdAt`.
 * - Unique visitors are counted by grouping on ipHash instead of $addToSet into one
 *   array, which hit MongoDB's 16MB document limit on busy links.
 */
async function aggregateClicks(match) {
  const [totals, uniques, countries, referrers] = await Promise.all([
    Click.aggregate([{ $match: match }, { $count: 'total' }]),
    Click.aggregate([{ $match: match }, { $group: { _id: '$ipHash' } }, { $count: 'unique' }]).allowDiskUse(true),
    Click.aggregate([
      { $match: match },
      { $group: { _id: '$country', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]),
    Click.aggregate([
      { $match: match },
      { $group: { _id: '$referrer', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ])
  ]);

  return {
    totalClicks: totals[0]?.total || 0,
    uniqueVisitors: uniques[0]?.unique || 0,
    topCountries: countries.map((c) => ({ country: c._id || 'Unknown', count: c.count })),
    topReferrers: referrers.map((r) => ({ referrer: r._id || 'Direct', count: r.count }))
  };
}

function summarizeMemClicks(clicks) {
  const countBy = (key, fallback) => {
    const m = new Map();
    for (const c of clicks) {
      const k = c[key] || fallback;
      m.set(k, (m.get(k) || 0) + 1);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  };
  return {
    totalClicks: clicks.length,
    uniqueVisitors: new Set(clicks.map((c) => c.ipHash)).size,
    topCountries: countBy('country', 'Unknown').map(([country, count]) => ({ country, count })),
    topReferrers: countBy('referrer', 'Direct').map(([referrer, count]) => ({ referrer, count }))
  };
}

async function getLinkAnalyticsHelper({ slug, ownerEmail, range = '7d', isTest = false, isDbConnected }) {
  const email = ownerEmail.toLowerCase().trim();
  const since = rangeToSince(range);

  let stats;
  if (isDbConnected()) {
    stats = await aggregateClicks({
      ownerEmail: email,
      slug,
      timestamp: { $gte: since },
      isTest: testFilter(isTest)
    });
  } else {
    stats = summarizeMemClicks(
      (memStore.clicks || []).filter(
        (c) =>
          c.slug === slug &&
          (c.ownerEmail || '').toLowerCase() === email &&
          clickTime(c) >= since &&
          !!c.isTest === !!isTest
      )
    );
  }

  return { slug, range, isTest: !!isTest, ...stats };
}

async function getAggregateAnalyticsHelper({ ownerEmail, range = '7d', isTest = false, isDbConnected }) {
  const email = ownerEmail.toLowerCase().trim();
  const since = rangeToSince(range);

  let stats;
  if (isDbConnected()) {
    stats = await aggregateClicks({
      ownerEmail: email,
      timestamp: { $gte: since },
      isTest: testFilter(isTest)
    });
  } else {
    stats = summarizeMemClicks(
      (memStore.clicks || []).filter(
        (c) => (c.ownerEmail || '').toLowerCase() === email && clickTime(c) >= since && !!c.isTest === !!isTest
      )
    );
  }

  return { range, isTest: !!isTest, ...stats };
}

module.exports = {
  getLinkAnalyticsHelper,
  getAggregateAnalyticsHelper
};
