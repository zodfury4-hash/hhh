const dns = require('dns');
const mongoose = require('mongoose');
const config = require('../config');
const logger = require('../utils/logger');

const IS_TEST = process.env.NODE_ENV === 'test';
const IS_SERVERLESS = !!process.env.VERCEL;
const MONGODB_URI = (config.mongoUri || '').trim().replace(/^['"]|['"]$/g, '');

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

let everConnected = false;
mongoose.connection.on('connected', () => { everConnected = true; });

/**
 * Single cached connect attempt shared by every caller.
 * - Serverless (Vercel): timers don't run while the function is frozen, so instead of a
 *   background retry loop, the next request simply calls connectDb() again.
 * - Long-running server (Render/local): also schedules a background retry so /health recovers.
 */
let connectPromise = null;
let retryTimer = null;
let attempt = 0;

/**
 * mongodb+srv:// needs a DNS SRV lookup. Some local resolvers (VPN/adblock DNS proxies on
 * 127.0.0.1, some routers/ISPs) refuse SRV queries, so the driver fails with
 * "querySrv ECONNREFUSED" and never connects. If the system resolver can't answer the SRV
 * query, switch Node's resolver to public DNS (override with MONGO_DNS_SERVERS=ip,ip).
 */
let srvDnsChecked = false;
async function ensureSrvDns() {
  if (srvDnsChecked || !/^mongodb\+srv:\/\//i.test(MONGODB_URI)) return;
  srvDnsChecked = true;
  const host = MONGODB_URI.replace(/^mongodb\+srv:\/\/(?:[^@/]*@)?/i, '').split(/[/?]/)[0];
  if (!host) return;
  try {
    await dns.promises.resolveSrv(`_mongodb._tcp.${host}`);
  } catch (err) {
    const servers = (process.env.MONGO_DNS_SERVERS || '8.8.8.8,1.1.1.1')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      dns.setServers(servers);
      logger.warn(`⚠️ [MongoDB] System DNS could not resolve SRV (${err.code || err.message}); using ${servers.join(', ')}.`);
    } catch (_e) {}
  }
}

function connectDb() {
  if (isDbConnected()) return Promise.resolve(true);
  if (connectPromise) return connectPromise;
  if (!MONGODB_URI) return Promise.resolve(false);
  // Tests must never touch a real cluster: .env points MONGODB_URI at production Atlas, and
  // every test suite loads the app. Only a local (in-memory) MongoDB is allowed under NODE_ENV=test.
  if (IS_TEST && !/^mongodb:\/\/(127\.0\.0\.1|localhost)(:|\/)/.test(MONGODB_URI)) return Promise.resolve(false);

  if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
  attempt += 1;

  connectPromise = ensureSrvDns()
    .then(() => mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: IS_SERVERLESS ? 5 : 20,
      retryWrites: true
    }))
    .then(() => {
      attempt = 0;
      const sanitizedUri = MONGODB_URI.replace(/:([^@]+)@/, ':****@');
      logger.info(`✅ [MongoDB] Connected successfully to: ${sanitizedUri}`);
      return true;
    })
    .catch((err) => {
      logger.warn(`⚠️ [MongoDB] Connection failed (${err.message}).`);
      connectPromise = null; // allow the next caller to try again
      if (!IS_TEST && !IS_SERVERLESS) {
        const delayMs = Math.min(attempt * 5000, 30000);
        logger.error(`CRITICAL: MongoDB is unavailable. Retrying in ${delayMs / 1000}s...`);
        retryTimer = setTimeout(() => { connectDb(); }, delayMs);
        if (retryTimer.unref) retryTimer.unref();
      }
      return false;
    });

  return connectPromise;
}

/** Wait until Mongo is usable (cold start, failed first attempt, or driver reconnect). */
async function waitForDb(timeoutMs = 9000) {
  if (isDbConnected()) return true;

  // Tests: never start a real connection; only wait if one is already in progress.
  if (IS_TEST && mongoose.connection.readyState !== 2) return false;

  let timer;
  let onConnected;
  const timeout = new Promise((resolve) => { timer = setTimeout(resolve, timeoutMs); });

  let ready;
  if (everConnected) {
    // Was connected before: the driver reconnects on its own, just wait for it.
    // (connectPromise stays resolved after the first success, so it can't be used here.)
    ready = new Promise((resolve) => {
      onConnected = resolve;
      mongoose.connection.once('connected', onConnected);
    });
  } else if (IS_TEST) {
    ready = mongoose.connection.asPromise().catch(() => {});
  } else {
    ready = connectDb();
  }

  await Promise.race([ready, timeout]);
  clearTimeout(timer);
  if (onConnected) mongoose.connection.off('connected', onConnected);
  return isDbConnected();
}

function isMemStoreAllowed() {
  return (
    (process.env.NODE_ENV === 'test' ||
      process.env.ALLOW_IN_MEMORY_FALLBACK === 'true' ||
      process.env.ENABLE_MEMSTORE === 'true') &&
    process.env.DISABLE_MEMSTORE !== 'true'
  );
}

/**
 * Pick the storage for a request-time read/write.
 *   true  → MongoDB is connected, use it.
 *   false → in-memory store, ONLY when explicitly allowed (tests / ALLOW_IN_MEMORY_FALLBACK).
 *   throws a 503 otherwise, so production never "saves" data into RAM where it is silently lost.
 */
function dbOrMemory() {
  if (isDbConnected()) return true;
  if (isMemStoreAllowed()) return false;
  throw createDbUnavailableError();
}

function createDbUnavailableError() {
  const err = new Error('Database service is currently unavailable. Please try again shortly.');
  err.statusCode = 503;
  err.status = 503;
  err.code = 'DATABASE_UNAVAILABLE';
  return err;
}

async function requireDatabase(req, res, next) {
  if (isDbConnected()) return next();

  try {
    if (await waitForDb()) return next();
  } catch (_e) {}

  if (isMemStoreAllowed()) return next();

  return res.status(503).json({
    ok: false,
    error: 'Database service is currently unavailable. Please try again shortly.',
    code: 'DATABASE_UNAVAILABLE'
  });
}

module.exports = {
  requireDatabase,
  isDbConnected,
  isMemStoreAllowed,
  createDbUnavailableError,
  waitForDb,
  connectDb,
  dbOrMemory
};
