const Notification = require('../models/Notification');
const memStore = require('../utils/memStore');
const { isDbConnected, isMemStoreAllowed } = require('../middleware/dbCheck');

/**
 * Creates a notification for a user, with automatic deduplication.
 * @param {Object} params
 * @param {string} params.ownerEmail - User's email
 * @param {string} [params.userId] - User ID
 * @param {string} [params.workspaceId] - Workspace ID
 * @param {string} params.type - Notification type enum
 * @param {string} params.title - Short title
 * @param {string} params.body - Detailed message body
 * @param {string} [params.link] - Action URL or route
 * @param {string} [params.refId] - Entity reference ID (for deduplication)
 * @returns {Promise<Object>} The created notification object
 */
async function createNotification({ ownerEmail, userId, workspaceId, type, title, body, link = '', refId = '' }) {
  if (!ownerEmail) return null;
  const email = String(ownerEmail).trim().toLowerCase();

  const dbConnected = isDbConnected();
  if (!dbConnected && !isMemStoreAllowed()) {
    return null;
  }

  // Deduplication check: if notification with same ownerEmail, type, and refId was created in last 1 hour, skip
  if (refId) {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    if (dbConnected) {
      const existing = await Notification.findOne({
        ownerEmail: email,
        type,
        refId,
        createdAt: { $gte: oneHourAgo }
      }).lean();
      if (existing) return null;
    } else {
      const existing = (memStore.notifications || []).find(n => 
        n.ownerEmail === email && 
        n.type === type && 
        n.refId === refId && 
        new Date(n.createdAt) >= oneHourAgo
      );
      if (existing) return null;
    }
  }

  const notifData = {
    userId: userId || null,
    ownerEmail: email,
    workspaceId: workspaceId || null,
    type: type || 'system',
    title: String(title || 'Notification'),
    body: String(body || title || 'Notification'),
    link: String(link || ''),
    // The (ownerEmail, type, refId) index is unique, so an empty refId would let only one such
    // notification exist per type; give every notification without a refId its own id.
    refId: String(refId || `auto_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`),
    readAt: null,
    createdAt: new Date()
  };

  if (dbConnected) {
    const doc = await Notification.create(notifData);
    return doc.toObject();
  }

  if (!memStore.notifications) memStore.notifications = [];
  notifData._id = 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
  notifData.id = notifData._id;
  memStore.notifications.unshift(notifData);
  return notifData;
}

const VISIT_KINDS = {
  click: { type: 'link.click', verb: 'clicked', path: (s) => `/${s}`, link: '#analytics' },
  scan: { type: 'qr.scan', verb: 'scanned the QR code for', path: (s) => `/${s}`, link: '#qr' },
  bio: { type: 'bio.view', verb: 'opened your bio page', path: (s) => `/m/${s}`, link: '#pages' }
};

/**
 * Tell a link / QR / bio page owner that someone visited it. Bots are ignored, and the same
 * visitor on the same page within one hour gives one notification, so refreshes do not flood the list.
 */
async function notifyVisit({ ownerEmail, kind, slug, req, userId }) {
  const cfg = VISIT_KINDS[kind];
  if (!cfg || !ownerEmail || !slug || !req) return null;
  const { hashIp, resolveCountry, resolveCity, parseUserAgent } = require('./telemetry-service');
  const ua = (req.headers && req.headers['user-agent']) || '';
  const { device, browser, os, isBot } = parseUserAgent(ua);
  if (isBot) return null;

  const now = new Date();
  const visitor = hashIp(req.ip || '', now).slice(0, 16);
  const hour = now.toISOString().slice(0, 13).replace(/\D/g, '');
  const city = resolveCity(req);
  const country = resolveCountry(req);
  const place = [city, country].filter((x) => x && x !== 'Unknown').join(', ');
  const tech = [browser, device || os].filter((x) => x && x !== 'Unknown').join(' on ');
  const where = [place, tech].filter(Boolean).join(' · ');

  const title = kind === 'bio' ? 'Bio page visit' : kind === 'scan' ? 'QR code scanned' : 'Link clicked';
  const body = kind === 'bio'
    ? `Someone ${cfg.verb} ${cfg.path(slug)}${where ? ` (${where})` : ''}.`
    : `Someone ${cfg.verb} ${cfg.path(slug)}${where ? ` (${where})` : ''}.`;

  try {
    return await createNotification({
      ownerEmail,
      userId,
      type: cfg.type,
      title,
      body,
      link: cfg.link,
      refId: `${kind}_${slug}_${visitor}_${hour}`
    });
  } catch (err) {
    if (err && err.code === 11000) return null; // a parallel request already stored this visit
    throw err;
  }
}

module.exports = {
  createNotification,
  notifyVisit
};
