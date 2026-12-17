'use strict';

/**
 * Per-device login sessions. Each JWT carries a `sid`; revoking the session row
 * invalidates that token immediately (checked by authMiddleware on every request).
 * Works on MongoDB and on the in-memory store used in tests / fallback mode.
 */
const crypto = require('crypto');
const Session = require('../models/Session');
const memStore = require('../utils/memStore');
const { isDbConnected, isMemStoreAllowed, waitForDb, createDbUnavailableError } = require('../middleware/dbCheck');
const { resolveCountry, resolveCity, parseUserAgent } = require('./telemetry-service');

if (!memStore.sessions) memStore.sessions = [];

const TOUCH_INTERVAL_MS = 60 * 1000;
const lastTouch = new Map();

function newSid() {
  return crypto.randomBytes(18).toString('base64url');
}

function hashIp(ip) {
  const salt = process.env.AUDIT_IP_SALT || process.env.JWT_SECRET || 'hea-session-ip';
  return crypto.createHmac('sha256', salt).update(String(ip || '')).digest('hex').slice(0, 16);
}

function describeRequest(req) {
  const ua = parseUserAgent((req && req.headers && req.headers['user-agent']) || '');
  const country = resolveCountry(req);
  const city = resolveCity(req);
  return {
    ipHash: hashIp(req && req.ip),
    browser: ua.browser || 'Unknown',
    os: ua.os || 'Unknown',
    deviceType: (ua.device || 'Desktop').toLowerCase(),
    city: city === 'Unknown' ? '' : city,
    country: country === 'Unknown' ? '' : country
  };
}

/**
 * Create a session row. Returns { sid, isNewDevice } — isNewDevice is true when the
 * user has never signed in before from this browser + OS + network combination.
 */
async function createSession(email, req, method = 'password') {
  const userEmail = String(email || '').toLowerCase().trim();
  const info = describeRequest(req);
  const sid = newSid();
  const now = new Date();
  const doc = { sid, userEmail, method, ...info, createdAt: now, lastSeenAt: now, revokedAt: null, revokedReason: '' };

  let previous = [];
  if (await waitForDb()){
    previous = await Session.find({ userEmail }, 'ipHash browser os').sort({ createdAt: -1 }).limit(50).lean();
    await Session.create(doc);
  } else if (isMemStoreAllowed()) {
    previous = memStore.sessions.filter((s) => s.userEmail === userEmail);
    memStore.sessions.push(doc);
  } else {
    // Never keep a production session only in RAM: the next request (often another
    // serverless instance) would not find it and sign the user out.
    throw createDbUnavailableError();
  }
  const isNewDevice =
    previous.length > 0 &&
    !previous.some((p) => p.ipHash === info.ipHash && p.browser === info.browser && p.os === info.os);
  return { sid, isNewDevice };
}

/** Returns true when the session exists and has not been revoked. */

/** true → Mongo, false → memStore (tests/explicit fallback only). Throws 503 otherwise. */
async function useDb() {
  if (await waitForDb()) return true;
  if (isMemStoreAllowed()) return false;
  throw createDbUnavailableError();
}

async function isSessionActive(sid) {
  if (!sid) return true; // legacy tokens issued before sessions existed
  if (await useDb()) {
    const s = await Session.findOne({ sid }, 'revokedAt').lean();
    return !!s && !s.revokedAt;
  }
  const s = memStore.sessions.find((x) => x.sid === sid);
  return !!s && !s.revokedAt;
}

/** Update lastSeenAt at most once a minute per session (fire-and-forget). */
function touchSession(sid) {
  if (!sid) return;
  const now = Date.now();
  if (now - (lastTouch.get(sid) || 0) < TOUCH_INTERVAL_MS) return;
  lastTouch.set(sid, now);
  if (isDbConnected()){
    Session.updateOne({ sid }, { $set: { lastSeenAt: new Date(now) } }).catch(() => {});
  }  else if (isMemStoreAllowed()) {
  const s = memStore.sessions.find((x) => x.sid === sid);
  if (s) s.lastSeenAt = new Date(now);
}
}

async function listSessions(email, { includeEnded = true, limit = 30 } = {}) {
  const userEmail = String(email || '').toLowerCase().trim();
  let rows;
   if (await waitForDb()){
    const q = { userEmail };
    if (!includeEnded) q.revokedAt = null;
    rows = await Session.find(q).sort({ lastSeenAt: -1 }).limit(limit).lean();
  } else {
    rows = memStore.sessions
      .filter((s) => s.userEmail === userEmail && (includeEnded || !s.revokedAt))
      .sort((a, b) => new Date(b.lastSeenAt) - new Date(a.lastSeenAt))
      .slice(0, limit);
  }
  return rows.map((s) => ({
    sid: s.sid,
    method: s.method,
    browser: s.browser,
    os: s.os,
    deviceType: s.deviceType,
    city: s.city,
    country: s.country,
    createdAt: s.createdAt,
    lastSeenAt: s.lastSeenAt,
    revokedAt: s.revokedAt,
    revokedReason: s.revokedReason
  }));
}

async function revokeSession(email, sid, reason = 'signed_out') {
  const userEmail = String(email || '').toLowerCase().trim();
  if (await waitForDb()) {
    const r = await Session.updateOne(
      { sid, userEmail, revokedAt: null },
      { $set: { revokedAt: new Date(), revokedReason: reason } }
    );
    return r.modifiedCount > 0;
  }
  const s = memStore.sessions.find((x) => x.sid === sid && x.userEmail === userEmail && !x.revokedAt);
  if (!s) return false;
  s.revokedAt = new Date();
  s.revokedReason = reason;
  return true;
}

/** Revoke every active session for a user except `keepSid` (pass null to revoke all). */
async function revokeAllSessions(email, keepSid = null, reason = 'signed_out_elsewhere') {
  const userEmail = String(email || '').toLowerCase().trim();
  const now = new Date();
  if (await waitForDb()) {
    const q = { userEmail, revokedAt: null };
    if (keepSid) q.sid = { $ne: keepSid };
    const r = await Session.updateMany(q, { $set: { revokedAt: now, revokedReason: reason } });
    return r.modifiedCount || 0;
  }
  let n = 0;
  for (const s of memStore.sessions) {
    if (s.userEmail === userEmail && !s.revokedAt && s.sid !== keepSid) {
      s.revokedAt = now;
      s.revokedReason = reason;
      n++;
    }
  }
  return n;
}

async function renameSessionsEmail(oldEmail, newEmail) {
  if (await waitForDb()){
    await Session.updateMany({ userEmail: oldEmail }, { $set: { userEmail: newEmail } });
  } else {
    memStore.sessions.forEach((s) => {
      if (s.userEmail === oldEmail) s.userEmail = newEmail;
    });
  }
}

async function deleteSessionsForUser(email) {
  if (await waitForDb()){
    await Session.deleteMany({ userEmail: email });
  } else {
    memStore.sessions = memStore.sessions.filter((s) => s.userEmail !== email);
  }
}

module.exports = {
  createSession,
  isSessionActive,
  touchSession,
  listSessions,
  revokeSession,
  revokeAllSessions,
  renameSessionsEmail,
  deleteSessionsForUser,
  describeRequest
};
