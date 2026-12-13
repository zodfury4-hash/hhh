'use strict';

/**
 * /api/account/* — everything behind the dashboard Settings page:
 * overview (plan + live usage), preferences, active sessions, two-factor auth,
 * sign-in email change, personal data export (SAR) and account deletion.
 */
const express = require('express');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const router = express.Router();

const memStore = require('../utils/memStore');
const { isDbConnected } = require('../middleware/dbCheck');
const { authMiddleware, clearAuthCookies, setAuthCookies } = require('../middleware/auth');
const { accountActionLimiter, accountCodeLimiter } = require('../middleware/rateLimiter');
const { getEntitlements } = require('../config/plans');
const { encrypt, decrypt } = require('../utils/cryptoEnc');
const { generateSecureOTP, hashOtp, verifyOtpHash } = require('../utils/helpers');
const mailer = require('../utils/mailer');
const totp = require('../utils/totp');
const sessionService = require('../services/sessionService');
const {
  formatUserResponse,
  generateAuthToken,
  notifySecurityEvent,
  verifySecondFactor,
  findUserByEmail,
  saveUser,
  getEmailPreferences
} = require('./auth').helpers;

// Make sure every model is registered so cascades can reach mongoose.models by name.
[
  'Link', 'QRCode', 'BioPage', 'CustomDomain', 'Click', 'Notification', 'Workspace', 'Membership',
  'Invite', 'ApiKey', 'ApiToken', 'ApiUsage', 'AssistConversation', 'Integration', 'WebhookDelivery',
  'McpAuditLog', 'ProcessedPayment', 'AuditLog', 'Session', 'User'
].forEach((m) => {
  try {
    require(`../models/${m}`);
  } catch (_e) {}
});

/** [modelName, emailField] pairs holding data owned by a user (used by rename, export and delete). */
const OWNED_COLLECTIONS = [
  ['Link', 'ownerEmail', 'links'],
  ['QRCode', 'ownerEmail', 'qrs'],
  ['BioPage', 'ownerEmail', 'bios'],
  ['CustomDomain', 'ownerEmail', 'domains'],
  ['Click', 'ownerEmail', 'clicks'],
  ['Notification', 'ownerEmail', 'notifications'],
  ['ApiKey', 'userEmail', 'apiKeys'],
  ['ApiToken', 'userEmail', 'apiTokens'],
  ['ApiUsage', 'userEmail', 'apiUsage'],
  ['AssistConversation', 'userEmail', 'assistConversations'],
  ['Integration', 'userEmail', 'integrations'],
  ['WebhookDelivery', 'userEmail', 'webhookDeliveries'],
  ['McpAuditLog', 'userEmail', 'mcpAuditLogs'],
  ['Membership', 'userEmail', 'memberships'],
  ['Session', 'userEmail', 'sessions']
];

const model = (name) => mongoose.models[name];
const memArr = (key) => (Array.isArray(memStore[key]) ? memStore[key] : []);
const clean = (e) => String(e || '').toLowerCase().trim();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sendError(res, status, error, code) {
  return res.status(status).json({ ok: false, error, code });
}

async function loadUser(req, res) {
  const user = await findUserByEmail(req.user.email);
  if (!user) {
    sendError(res, 404, 'Account not found.', 'USER_NOT_FOUND');
    return null;
  }
  return user;
}

/** Require the current password (password accounts) and a 2FA code (when 2FA is on). */
async function confirmIdentity(user, { password, code }) {
  if (user.password) {
    if (!password) return { ok: false, status: 400, error: 'Enter your current password to confirm.', code: 'PASSWORD_REQUIRED' };
    const ok = await bcrypt.compare(String(password), user.password);
    if (!ok) return { ok: false, status: 400, error: 'Current password is incorrect.', code: 'INVALID_PASSWORD' };
  }
  if (user.twoFactorEnabled) {
    if (!code) return { ok: false, status: 400, error: 'Enter a code from your authenticator app.', code: 'TWO_FACTOR_REQUIRED' };
    const kind = await verifySecondFactor(user, code);
    if (!kind) return { ok: false, status: 400, error: 'Invalid authentication code.', code: 'INVALID_2FA_CODE' };
  }
  return { ok: true };
}

async function countOwned(email, modelName, field, memKey, extra = {}) {
  if (isDbConnected()) {
    const M = model(modelName);
    return M ? M.countDocuments({ [field]: email, ...extra }) : 0;
  }
  return memArr(memKey).filter((d) => clean(d[field]) === email && Object.entries(extra).every(([k, v]) => d[k] === v)).length;
}

/* ------------------------------------------------------------------ */
/* Overview: profile + plan entitlements + live usage                  */
/* ------------------------------------------------------------------ */
router.get('/api/account/overview', authMiddleware, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const email = clean(user.email);
    const entitlements = getEntitlements(user);

    const monthStart = new Date();
    monthStart.setUTCDate(1);
    monthStart.setUTCHours(0, 0, 0, 0);

    let clicksThisMonth = 0;
    let apiKeys = 0;
    let workspaces = 0;
    if (isDbConnected()) {
      clicksThisMonth = model('Click') ? await model('Click').countDocuments({ ownerEmail: email, timestamp: { $gte: monthStart } }) : 0;
      apiKeys = model('ApiKey') ? await model('ApiKey').countDocuments({ userEmail: email, revokedAt: null }) : 0;
      workspaces = model('Membership') ? await model('Membership').countDocuments({ userEmail: email, status: 'active' }) : 0;
    } else {
      clicksThisMonth = memArr('clicks').filter((c) => clean(c.ownerEmail) === email && new Date(c.timestamp) >= monthStart).length;
      apiKeys = memArr('apiKeys').filter((k) => clean(k.userEmail) === email && !k.revokedAt).length;
      workspaces = memArr('memberships').filter((m) => clean(m.userEmail) === email && m.status === 'active').length;
    }

    const usage = {
      links: await countOwned(email, 'Link', 'ownerEmail', 'links'),
      qrCodes: await countOwned(email, 'QRCode', 'ownerEmail', 'qrs'),
      bioPages: await countOwned(email, 'BioPage', 'ownerEmail', 'bios'),
      customDomains: await countOwned(email, 'CustomDomain', 'ownerEmail', 'domains'),
      apiKeys,
      workspaces,
      clicksThisMonth
    };

    const activeSessions = (await sessionService.listSessions(email, { includeEnded: false, limit: 100 })).length;

    return res.json({
      ok: true,
      user: formatUserResponse(user),
      entitlements,
      usage,
      security: {
        twoFactorEnabled: !!user.twoFactorEnabled,
        recoveryCodesRemaining: (user.twoFactorRecoveryCodes || []).length,
        passwordChangedAt: user.passwordChangedAt || null,
        activeSessions,
        currentSid: req.user.sid || null
      },
      emailServiceConfigured: mailer.isEmailServiceConfigured()
    });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Preferences (email notifications, language)                         */
/* ------------------------------------------------------------------ */
router.patch('/api/account/preferences', authMiddleware, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const { emailPreferences, language } = req.body || {};

    if (language !== undefined) {
      if (!['auto', 'en', 'ur', 'ar'].includes(language)) return sendError(res, 400, 'Unsupported language.', 'INVALID_LANGUAGE');
      user.language = language;
    }
    if (emailPreferences !== undefined) {
      if (!emailPreferences || typeof emailPreferences !== 'object') {
        return sendError(res, 400, 'emailPreferences must be an object.', 'INVALID_PREFERENCES');
      }
      const next = getEmailPreferences(user);
      for (const key of ['securityAlerts', 'linkMilestones', 'productUpdates']) {
        if (key in emailPreferences) {
          if (typeof emailPreferences[key] !== 'boolean') return sendError(res, 400, `${key} must be true or false.`, 'INVALID_PREFERENCES');
          next[key] = emailPreferences[key];
        }
      }
      user.emailPreferences = next;
      if (typeof user.markModified === 'function') user.markModified('emailPreferences');
    }
    await saveUser(user);
    return res.json({ ok: true, user: formatUserResponse(user) });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Active sessions                                                     */
/* ------------------------------------------------------------------ */
router.get('/api/account/sessions', authMiddleware, async (req, res, next) => {
  try {
    const sessions = await sessionService.listSessions(req.user.email, { includeEnded: true, limit: 30 });
    const currentSid = req.user.sid || null;
    return res.json({
      ok: true,
      currentSid,
      sessions: sessions.map((s) => ({ ...s, current: s.sid === currentSid }))
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/api/account/sessions/:sid', authMiddleware, async (req, res, next) => {
  try {
    const sid = String(req.params.sid || '');
    const ok = await sessionService.revokeSession(req.user.email, sid, 'revoked_by_user');
    if (!ok) return sendError(res, 404, 'Session not found or already signed out.', 'SESSION_NOT_FOUND');
    const isCurrent = sid === req.user.sid;
    if (isCurrent) clearAuthCookies(res);
    return res.json({ ok: true, signedOutCurrent: isCurrent });
  } catch (err) {
    next(err);
  }
});

router.post('/api/account/sessions/revoke-others', authMiddleware, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    // Bumping tokenVersion also kills legacy tokens issued before per-device sessions existed.
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await saveUser(user);
    const count = await sessionService.revokeAllSessions(user.email, req.user.sid || null, 'signed_out_elsewhere');
    const token = generateAuthToken(user, req.user.sid || null);
    setAuthCookies(res, token);
    return res.json({ ok: true, revoked: count, token });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Two-factor authentication (TOTP)                                    */
/* ------------------------------------------------------------------ */
router.post('/api/account/2fa/setup', authMiddleware, accountActionLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    if (user.twoFactorEnabled) return sendError(res, 409, 'Two-factor authentication is already enabled.', 'TWO_FACTOR_ALREADY_ENABLED');
    const secret = totp.generateSecret();
    user.twoFactorPendingSecretEncrypted = encrypt(secret);
    await saveUser(user);
    return res.json({
      ok: true,
      secret,
      otpauthUri: totp.buildOtpAuthUri({ secret, accountName: user.email })
    });
  } catch (err) {
    next(err);
  }
});

router.post('/api/account/2fa/enable', authMiddleware, accountCodeLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    if (user.twoFactorEnabled) return sendError(res, 409, 'Two-factor authentication is already enabled.', 'TWO_FACTOR_ALREADY_ENABLED');
    const secret = decrypt(user.twoFactorPendingSecretEncrypted);
    if (!secret) return sendError(res, 400, 'Start setup again — no pending authenticator found.', 'NO_PENDING_SETUP');
    const step = totp.verifyCode(secret, (req.body || {}).code);
    if (step === null) return sendError(res, 400, 'That code is not valid. Check the time on your phone and try again.', 'INVALID_2FA_CODE');

    const recoveryCodes = totp.generateRecoveryCodes(8);
    user.twoFactorEnabled = true;
    user.twoFactorEnabledAt = new Date();
    user.twoFactorSecretEncrypted = encrypt(secret);
    user.twoFactorPendingSecretEncrypted = null;
    user.twoFactorLastUsedStep = step;
    user.twoFactorRecoveryCodes = recoveryCodes.map(totp.hashRecoveryCode);
    await saveUser(user);

    notifySecurityEvent(user, {
      title: 'Two-factor authentication turned on',
      message: 'Signing in to HEA Link now requires a code from your authenticator app.',
      req
    });
    return res.json({ ok: true, recoveryCodes, user: formatUserResponse(user) });
  } catch (err) {
    next(err);
  }
});

router.post('/api/account/2fa/disable', authMiddleware, accountCodeLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    if (!user.twoFactorEnabled) return sendError(res, 400, 'Two-factor authentication is not enabled.', 'TWO_FACTOR_NOT_ENABLED');
    const check = await confirmIdentity(user, req.body || {});
    if (!check.ok) return sendError(res, check.status, check.error, check.code);

    user.twoFactorEnabled = false;
    user.twoFactorEnabledAt = null;
    user.twoFactorSecretEncrypted = null;
    user.twoFactorPendingSecretEncrypted = null;
    user.twoFactorRecoveryCodes = [];
    user.twoFactorLastUsedStep = 0;
    await saveUser(user);

    notifySecurityEvent(user, {
      title: 'Two-factor authentication turned off',
      message: 'Your HEA Link account no longer requires an authenticator code to sign in.',
      req
    });
    return res.json({ ok: true, user: formatUserResponse(user) });
  } catch (err) {
    next(err);
  }
});

router.post('/api/account/2fa/recovery-codes', authMiddleware, accountCodeLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    if (!user.twoFactorEnabled) return sendError(res, 400, 'Two-factor authentication is not enabled.', 'TWO_FACTOR_NOT_ENABLED');
    const kind = await verifySecondFactor(user, (req.body || {}).code);
    if (kind !== 'totp') return sendError(res, 400, 'Enter a current code from your authenticator app.', 'INVALID_2FA_CODE');
    const recoveryCodes = totp.generateRecoveryCodes(8);
    user.twoFactorRecoveryCodes = recoveryCodes.map(totp.hashRecoveryCode);
    await saveUser(user);
    return res.json({ ok: true, recoveryCodes });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Sign-in email change (verified by a code sent to the new address)   */
/* ------------------------------------------------------------------ */
async function emailTaken(email) {
  if (isDbConnected()) return !!(await model('User').exists({ email }));
  return memArr('users').some((u) => clean(u.email) === email);
}

router.post('/api/account/email/change-request', authMiddleware, accountActionLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const newEmail = clean((req.body || {}).newEmail);
    if (!EMAIL_RE.test(newEmail) || newEmail.length > 254) return sendError(res, 400, 'Enter a valid email address.', 'INVALID_EMAIL');
    if (newEmail === clean(user.email)) return sendError(res, 400, 'That is already your sign-in email.', 'SAME_EMAIL');
    const check = await confirmIdentity(user, req.body || {});
    if (!check.ok) return sendError(res, check.status, check.error, check.code);
    if (await emailTaken(newEmail)) return sendError(res, 409, 'Another account already uses that email.', 'EMAIL_TAKEN');

    const code = generateSecureOTP();
    user.pendingEmail = newEmail;
    user.pendingEmailCodeHash = hashOtp(newEmail, code);
    user.pendingEmailExpires = new Date(Date.now() + 10 * 60 * 1000);
    user.pendingEmailAttempts = 0;
    await saveUser(user);

    const sent = await mailer.sendEmailChangeCode(newEmail, user.name, code);
    const delivered = !!(sent && (sent.success || sent.simulated));
    if (!delivered && process.env.NODE_ENV === 'production') {
      return sendError(res, 503, 'We could not send the confirmation email. Please try again later.', 'EMAIL_SERVICE_UNAVAILABLE');
    }
    return res.json({ ok: true, pendingEmail: newEmail, expiresInMinutes: 10 });
  } catch (err) {
    next(err);
  }
});

router.delete('/api/account/email/change-request', authMiddleware, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    user.pendingEmail = null;
    user.pendingEmailCodeHash = null;
    user.pendingEmailExpires = null;
    user.pendingEmailAttempts = 0;
    await saveUser(user);
    return res.json({ ok: true, user: formatUserResponse(user) });
  } catch (err) {
    next(err);
  }
});

/** Move every record owned by oldEmail to newEmail (DB + in-memory store). */
async function renameOwnedData(oldEmail, newEmail) {
  if (isDbConnected()) {
    for (const [name, field] of OWNED_COLLECTIONS) {
      const M = model(name);
      if (M) await M.updateMany({ [field]: oldEmail }, { $set: { [field]: newEmail } });
    }
    // Some collections use the email as the userId / owner identifier too.
    if (model('Membership')) await model('Membership').updateMany({ userId: oldEmail }, { $set: { userId: newEmail } });
    if (model('ApiKey')) await model('ApiKey').updateMany({ userId: oldEmail }, { $set: { userId: newEmail } });
    if (model('Workspace')) {
      await model('Workspace').updateMany({ ownerEmail: oldEmail }, { $set: { ownerEmail: newEmail } });
      await model('Workspace').updateMany({ ownerId: oldEmail }, { $set: { ownerId: newEmail } });
    }
    if (model('ProcessedPayment')) await model('ProcessedPayment').updateMany({ email: oldEmail }, { $set: { email: newEmail } });
    return;
  }
  for (const key of Object.keys(memStore)) {
    if (key === 'users' || !Array.isArray(memStore[key])) continue;
    for (const doc of memStore[key]) {
      if (!doc || typeof doc !== 'object') continue;
      for (const f of ['ownerEmail', 'userEmail', 'userId', 'ownerId']) {
        if (typeof doc[f] === 'string' && clean(doc[f]) === oldEmail) doc[f] = newEmail;
      }
    }
  }
}

router.post('/api/account/email/confirm', authMiddleware, accountCodeLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const newEmail = clean(user.pendingEmail);
    if (!newEmail || !user.pendingEmailCodeHash) return sendError(res, 400, 'There is no pending email change.', 'NO_PENDING_EMAIL');
    if (!user.pendingEmailExpires || new Date() > new Date(user.pendingEmailExpires)) {
      return sendError(res, 400, 'The code expired. Request a new one.', 'CODE_EXPIRED');
    }
    if ((user.pendingEmailAttempts || 0) >= 5) {
      return sendError(res, 429, 'Too many wrong codes. Request a new one.', 'TOO_MANY_ATTEMPTS');
    }
    const code = String((req.body || {}).code || '').trim();
    if (!verifyOtpHash(newEmail, code, user.pendingEmailCodeHash)) {
      user.pendingEmailAttempts = (user.pendingEmailAttempts || 0) + 1;
      await saveUser(user);
      return sendError(res, 400, 'Incorrect code.', 'INVALID_CODE');
    }
    if (await emailTaken(newEmail)) return sendError(res, 409, 'Another account already uses that email.', 'EMAIL_TAKEN');

    const oldEmail = clean(user.email);
    await renameOwnedData(oldEmail, newEmail);

    user.email = newEmail;
    user.isVerified = true;
    user.pendingEmail = null;
    user.pendingEmailCodeHash = null;
    user.pendingEmailExpires = null;
    user.pendingEmailAttempts = 0;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await saveUser(user);

    // Keep this device signed in; every other device must sign in again with the new email.
    await sessionService.revokeAllSessions(newEmail, req.user.sid || null, 'email_changed');
    const token = generateAuthToken(user, req.user.sid || null);
    setAuthCookies(res, token);

    const alert = { title: 'Your sign-in email was changed', message: `Your HEA Link sign-in email changed from ${oldEmail} to ${newEmail}.`, req };
    notifySecurityEvent({ ...(user.toObject ? user.toObject() : user), email: oldEmail }, alert);
    notifySecurityEvent(user, alert);

    return res.json({ ok: true, token, user: formatUserResponse(user) });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Subject Access Request: download all personal data as JSON          */
/* ------------------------------------------------------------------ */
const SECRET_KEY_RE = /(password|hash|secret|encrypted|recoverycodes|token$|^token|rawkey|^key$)/i;

function scrub(value, depth = 0) {
  if (depth > 8 || value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map((v) => scrub(v, depth + 1));
  if (value instanceof Date) return value;
  if (value && typeof value === 'object') {
    if (value._bsontype === 'ObjectId' || value._bsontype === 'ObjectID') return String(value);
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === '__v' || SECRET_KEY_RE.test(k)) continue;
      out[k] = scrub(v, depth + 1);
    }
    return out;
  }
  return value;
}

router.get('/api/account/export', authMiddleware, accountActionLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const email = clean(user.email);
    const data = {};
    const MAX_ROWS = 100000;

    for (const [name, field, memKey] of OWNED_COLLECTIONS) {
      if (isDbConnected()) {
        const M = model(name);
        data[memKey] = M ? await M.find({ [field]: email }).limit(MAX_ROWS).lean() : [];
      } else {
        data[memKey] = memArr(memKey).filter((d) => clean(d[field]) === email).slice(0, MAX_ROWS);
      }
    }
    if (isDbConnected() && model('Workspace')) {
      data.ownedWorkspaces = await model('Workspace').find({ ownerEmail: email }).lean();
    } else {
      data.ownedWorkspaces = memArr('workspaces').filter((w) => clean(w.ownerEmail) === email);
    }

    const profile = user.toObject ? user.toObject() : { ...user };
    const payload = {
      exportFormat: 'hea-link-sar-v1',
      generatedAt: new Date().toISOString(),
      notes: 'Personal data held by HEA Link for this account. Secrets (password hashes, API key hashes, 2FA secrets) are omitted by design.',
      profile: scrub(profile),
      ...scrub(data)
    };

    const stamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="hea-link-data-${stamp}.json"`);
    res.setHeader('Cache-Control', 'no-store');
    return res.send(JSON.stringify(payload, null, 2));
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------ */
/* Delete account (permanent)                                          */
/* ------------------------------------------------------------------ */
router.delete('/api/account', authMiddleware, accountActionLimiter, async (req, res, next) => {
  try {
    const user = await loadUser(req, res);
    if (!user) return;
    const email = clean(user.email);
    const body = req.body || {};

    if (clean(body.confirmEmail) !== email) {
      return sendError(res, 400, 'Type your account email exactly to confirm deletion.', 'CONFIRMATION_MISMATCH');
    }
    const check = await confirmIdentity(user, body);
    if (!check.ok) return sendError(res, check.status, check.error, check.code);

    // Refuse to strand teammates: owned workspaces with other active members must be transferred first.
    let owned = [];
    if (isDbConnected() && model('Workspace')) {
      owned = await model('Workspace').find({ ownerEmail: email }).lean();
    } else {
      owned = memArr('workspaces').filter((w) => clean(w.ownerEmail) === email);
    }
    for (const ws of owned) {
      const wsId = String(ws._id || ws.id);
      const others = isDbConnected()
        ? await model('Membership').countDocuments({ workspaceId: ws._id, status: 'active', userEmail: { $ne: email } })
        : memArr('memberships').filter((m) => String(m.workspaceId) === wsId && m.status === 'active' && clean(m.userEmail) !== email).length;
      if (others > 0) {
        return sendError(res, 409, `Transfer ownership of workspace "${ws.name}" (or remove its members) before deleting your account.`, 'OWNS_SHARED_WORKSPACE');
      }
    }

    // Cancel any live Stripe subscription so the user is not billed after deletion.
    const stripeKey = process.env.STRIPE_SECRET_KEY || '';
    if (user.stripeCustomerId && /^sk_(test|live)_/.test(stripeKey)) {
      try {
        const stripe = require('stripe')(stripeKey);
        const subs = await stripe.subscriptions.list({ customer: user.stripeCustomerId, status: 'active', limit: 20 });
        for (const sub of subs.data) await stripe.subscriptions.cancel(sub.id);
      } catch (e) {
        return sendError(res, 502, 'Could not cancel your subscription with Stripe. Nothing was deleted — please try again.', 'STRIPE_CANCEL_FAILED');
      }
    }

    const ownedIds = owned.map((w) => w._id || w.id);
    if (isDbConnected()) {
      for (const [name, field] of OWNED_COLLECTIONS) {
        const M = model(name);
        if (M) await M.deleteMany({ [field]: email });
      }
      if (ownedIds.length) {
        for (const name of ['Membership', 'Invite', 'AuditLog']) {
          if (model(name)) await model(name).deleteMany({ workspaceId: { $in: ownedIds } });
        }
        await model('Workspace').deleteMany({ _id: { $in: ownedIds } });
      }
      await model('User').deleteOne({ _id: user._id });
    } else {
      for (const [, field, memKey] of OWNED_COLLECTIONS) {
        if (Array.isArray(memStore[memKey])) memStore[memKey] = memStore[memKey].filter((d) => clean(d[field]) !== email);
      }
      const idSet = new Set(ownedIds.map(String));
      for (const key of ['memberships', 'invites', 'auditLogs']) {
        if (Array.isArray(memStore[key])) memStore[key] = memStore[key].filter((d) => !idSet.has(String(d.workspaceId)));
      }
      memStore.workspaces = memArr('workspaces').filter((w) => !idSet.has(String(w._id || w.id)));
      memStore.users = memArr('users').filter((u) => clean(u.email) !== email);
    }

    clearAuthCookies(res);
    mailer
      .sendSecurityAlertEmail(email, user.name, {
        title: 'Your account was deleted',
        message: 'Your HEA Link account and all of its links, QR codes, pages, domains and analytics were permanently deleted.'
      })
      .catch(() => {});
    return res.json({ ok: true, deleted: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
module.exports.OWNED_COLLECTIONS = OWNED_COLLECTIONS;
