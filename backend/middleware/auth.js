const crypto = require('crypto');
const jwt = require('jsonwebtoken');
// const mongoose = require('mongoose');
const config = require('../config');
const memStore = require('../utils/memStore');
const { isMemStoreAllowed, waitForDb } = require('./dbCheck');
const sessionService = require('../services/sessionService');

const JWT_SECRET = config.jwtSecret;
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function parseCookies(req) {
  const header = req && req.headers && req.headers.cookie;
  const out = {};
  if (!header || typeof header !== 'string') return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch (_e) {
      out[k] = v;
    }
  }
  return out;
}

function safeEqual(a, b) {
  if (!a || !b || typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function setAuthCookies(res, token) {
  const csrfToken = crypto.randomBytes(24).toString('hex');
  const maxAgeMs = 7 * 24 * 60 * 60 * 1000;
  res.cookie('hea_token', token, {
    httpOnly: true,
    secure: config.isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: maxAgeMs
  });
  res.cookie('hea_csrf', csrfToken, {
    httpOnly: false,
    secure: config.isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: maxAgeMs
  });
  return csrfToken;
}

function clearAuthCookies(res) {
  res.clearCookie('hea_token', { path: '/', httpOnly: true, sameSite: 'lax', secure: config.isProd });
  res.clearCookie('hea_csrf', { path: '/', httpOnly: false, sameSite: 'lax', secure: config.isProd });
}

/**
 * Plans change after login (Stripe upgrade, refund, expiry), but the JWT keeps the plan it
 * was issued with. Overlay the stored plan so every limit check sees the current one.
 */
function applyLivePlan(decoded, user) {
  const { isPlanExpired } = require('../config/plans');
  const expired = isPlanExpired(user);
  decoded.plan = expired ? 'Free' : user.plan || 'Free';
  decoded.isPro = !expired && (!!user.isPro || user.role === 'admin');
  decoded.planExpiresAt = user.planExpiresAt || null;
  if (user.role) {
    decoded.role = user.role;
    decoded.isAdmin = user.role === 'admin';
  }
}

function authMiddleware(req, res, next) {
  let token = null;
  let viaCookie = false;
  const cookies = parseCookies(req);
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (
    req.query &&
    req.query.token &&
    (req.method || '').toUpperCase() === 'GET' &&
    /\/stream$/.test(req.path || '')
  ) {
    // EventSource cannot send headers, so query tokens are accepted ONLY on GET .../stream endpoints.
    token = req.query.token;
  } else if (cookies.hea_token) {
    token = cookies.hea_token;
    viaCookie = true;
  }

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided', code: 'NO_TOKEN' });
  }

  if (viaCookie && MUTATING_METHODS.has((req.method || '').toUpperCase())) {
    const csrfHeader = req.headers['x-csrf-token'];
    if (!cookies.hea_csrf || !safeEqual(String(csrfHeader || ''), cookies.hea_csrf)) {
      return res.status(403).json({
        error: 'Forbidden: Missing or invalid CSRF token',
        code: 'CSRF_INVALID'
      });
    }
  }

  let decoded;
  try {
    decoded = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res
        .status(401)
        .json({ error: 'Unauthorized: Session expired. Please log in again.', code: 'TOKEN_EXPIRED' });
    }
    return res.status(401).json({ error: 'Unauthorized: Invalid token', code: 'INVALID_TOKEN' });
  }

  // Short-lived 2FA challenge tokens can never be used as a login session.
  if (decoded.typ && decoded.typ !== 'session') {
    return res.status(401).json({ error: 'Unauthorized: Invalid token', code: 'INVALID_TOKEN' });
  }

  const cleanEmail = (decoded.email || '').toLowerCase().trim();
  const revoked = (code, message) => res.status(401).json({ error: `Unauthorized: ${message}`, code });

  (async () => {
    const dbReady = await waitForDb();
    if (!dbReady && !isMemStoreAllowed()) {
      return res
        .status(503)
        .json({ error: 'Service temporarily unavailable. Please retry.', code: 'DATABASE_UNAVAILABLE' });
    }

    if (decoded.tokenVersion !== undefined) {
      if (dbReady) {
        const User = require('../models/User');
        const dbUser = await User.findOne(
          { email: cleanEmail },
          'tokenVersion status plan isPro role planExpiresAt'
        ).lean();
        if (!dbUser) return revoked('SESSION_REVOKED', 'Account no longer exists. Please log in again.');
        // A token belongs to one account: after an email change, an old token must not
        // authenticate as a different account that later registered the old address.
        if (decoded.id && String(dbUser._id) !== String(decoded.id)) {
          return revoked('SESSION_REVOKED', 'Session revoked. Please log in again.');
        }
        if ((dbUser.tokenVersion || 0) > decoded.tokenVersion) {
          return revoked('SESSION_REVOKED', 'Session revoked. Please log in again.');
        }
        applyLivePlan(decoded, dbUser);
      } else {
        const memUser = (memStore.users || []).find((u) => u.email === cleanEmail);
        if (memUser && (memUser.tokenVersion || 0) > decoded.tokenVersion) {
          return revoked('SESSION_REVOKED', 'Session revoked. Please log in again.');
        }
        if (memUser) applyLivePlan(decoded, memUser);
      }
    }

    if (decoded.sid) {
      const active = await sessionService.isSessionActive(decoded.sid);
      if (!active) return revoked('SESSION_REVOKED', 'This device was signed out. Please log in again.');
      sessionService.touchSession(decoded.sid);
    }

    req.user = decoded;
    next();
  })().catch((err) => {
    if (err && err.statusCode === 503) {
      return res.status(503).json({ error: err.message, code: err.code || 'DATABASE_UNAVAILABLE' });
    }
    next(err);
  });
}

/**
 * Signed-in when a valid session is sent, guest otherwise. Runs the full authMiddleware checks
 * (revoked tokens, signed-out devices, live plan); before, a logged-out token still acted as its user.
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const cookies = parseCookies(req);
  if (!(authHeader && authHeader.startsWith('Bearer ')) && !cookies.hea_token) return next();

  let settled = false;
  const asGuest = () => {
    if (settled) return;
    settled = true;
    delete req.user;
    next();
  };
  const fakeRes = {
    status() {
      return { json: asGuest, send: asGuest, end: asGuest };
    },
    json: asGuest,
    send: asGuest
  };
  authMiddleware(req, fakeRes, (err) => {
    if (settled) return;
    settled = true;
    if (err) delete req.user;
    next();
  });
}

function requireAdmin(req, res, next) {
  if (!req.user || (req.user.role !== 'admin' && !req.user.isAdmin)) {
    return res.status(403).json({ error: 'Forbidden: Administrator privileges required', code: 'FORBIDDEN' });
  }
  next();
}

module.exports = {
  authMiddleware,
  optionalAuth,
  requireAdmin,
  setAuthCookies,
  clearAuthCookies,
  parseCookies,
  JWT_SECRET
};
