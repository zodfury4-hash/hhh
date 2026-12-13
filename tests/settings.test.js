'use strict';

/**
 * Settings page API suite: profile, language, email preferences, plan usage, sessions,
 * password change, two-factor auth, email change, data export (SAR) and account deletion.
 * Runs on the in-memory store like the other suites.
 */
process.env.NODE_ENV = 'test';
// This suite performs ~30 sign-ins from one IP; raise the per-IP login limiter for it only.
process.env.AUTH_RATE_LIMIT_MAX = '200';

const assert = require('assert');
const http = require('http');

const app = require('../backend/server');
const memStore = require('../backend/utils/memStore');
const mailer = require('../backend/utils/mailer');
const totp = require('../backend/utils/totp');
const { decrypt } = require('../backend/utils/cryptoEnc');

let ipCounter = 0;
function freshIp() {
  ipCounter += 1;
  return `10.77.${Math.floor(ipCounter / 250)}.${(ipCounter % 250) + 1}`;
}

async function runSettingsTest() {
  console.log('\n🧪 Running Settings Page API Suite...');
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;

  async function call(method, path, { token, body, ua } = {}) {
    const headers = { 'X-Forwarded-For': freshIp(), 'User-Agent': ua || 'Mozilla/5.0 (Windows NT 10.0) Chrome/130.0 Safari/537.36' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(base + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let json = {};
    try {
      json = JSON.parse(text);
    } catch (_e) {}
    return { status: res.status, json, text, headers: res.headers };
  }

  async function signUp(email, password) {
    const r = await call('POST', '/api/auth/register', { body: { name: 'Settings Tester', email, password } });
    assert.strictEqual(r.status, 200, `register failed: ${r.text}`);
    const u = memStore.users.find((x) => x.email === email);
    const v = await call('POST', '/api/auth/verify-email', { body: { email, code: u.verificationCode } });
    assert.strictEqual(v.status, 200, `verify failed: ${v.text}`);
    assert.ok(v.json.token);
    return v.json.token;
  }

  const login = (email, password, ua) => call('POST', '/api/auth/login', { body: { email, password }, ua });

  try {
    const email = `settings_${Date.now()}@example.com`;
    const password = 'Str0ng!Passw0rd';

    // 1. Critical fix: verify-email must never log in an already-verified account
    const tokenA = await signUp(email, password);
    const bypass = await call('POST', '/api/auth/verify-email', { body: { email, code: '000000' } });
    assert.strictEqual(bypass.status, 400);
    assert.ok(!bypass.json.token, 'verify-email must not issue a token for verified accounts');
    const adminBypass = await call('POST', '/api/auth/verify-email', { body: { email: 'demo@healink.store', code: '123456' } });
    assert.ok(!adminBypass.json.token, 'admin takeover via verify-email must be blocked');
    console.log('  ✅ PASS: verify-email no longer issues tokens for verified accounts');

    // 2. Overview: real profile, plan and usage (no fake city/ISP)
    await call('POST', '/api/links', { token: tokenA, body: { dest: 'https://example.com/a', slug: `set-a-${Date.now().toString(36)}` } });
    let ov = await call('GET', '/api/account/overview', { token: tokenA });
    assert.strictEqual(ov.status, 200, ov.text);
    assert.strictEqual(ov.json.user.email, email);
    assert.strictEqual(ov.json.user.city, '');
    assert.notStrictEqual(ov.json.user.isp, 'Global Internet');
    assert.strictEqual(ov.json.usage.links, 1);
    assert.strictEqual(ov.json.entitlements.planKey, 'free');
    assert.ok(ov.json.entitlements.links > 0);
    console.log('  ✅ PASS: Overview returns real plan limits and live usage counts');

    // 3. Profile: display name + language
    let r = await call('POST', '/api/auth/update-profile', { token: tokenA, body: { name: 'Renamed User', language: 'ur' } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.user.name, 'Renamed User');
    assert.strictEqual(r.json.user.language, 'ur');
    r = await call('POST', '/api/auth/update-profile', { token: tokenA, body: { language: 'klingon' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/auth/update-profile', { token: tokenA, body: { name: '   ' } });
    assert.strictEqual(r.status, 400);
    console.log('  ✅ PASS: Display name and language persist with validation');

    // 4. Email preferences
    r = await call('PATCH', '/api/account/preferences', { token: tokenA, body: { emailPreferences: { linkMilestones: false, productUpdates: true } } });
    assert.strictEqual(r.status, 200, r.text);
    assert.deepStrictEqual(r.json.user.emailPreferences, { securityAlerts: true, linkMilestones: false, productUpdates: true });
    r = await call('PATCH', '/api/account/preferences', { token: tokenA, body: { emailPreferences: { securityAlerts: 'yes' } } });
    assert.strictEqual(r.status, 400);
    console.log('  ✅ PASS: Email preferences save and validate');

    // 5. Sessions: list, revoke one device, sign out others
    const loginB = await login(email, password, 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Mobile Safari/604.1');
    assert.strictEqual(loginB.status, 200, loginB.text);
    const tokenB = loginB.json.token;
    const loginC = await login(email, password);
    const tokenC = loginC.json.token;
    let ss = await call('GET', '/api/account/sessions', { token: tokenA });
    assert.strictEqual(ss.status, 200);
    const active = ss.json.sessions.filter((s) => !s.revokedAt);
    assert.strictEqual(active.length, 3);
    assert.ok(ss.json.sessions.some((s) => s.current));
    const sidB = active.find((s) => s.deviceType === 'mobile').sid;
    r = await call('DELETE', `/api/account/sessions/${sidB}`, { token: tokenA });
    assert.strictEqual(r.status, 200);
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenB })).status, 401, 'revoked device must be signed out');
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenA })).status, 200);
    r = await call('POST', '/api/account/sessions/revoke-others', { token: tokenA });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.revoked, 1);
    let tokenCur = r.json.token;
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenC })).status, 401);
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenCur })).status, 200);
    console.log('  ✅ PASS: Sessions list, single-device revoke and sign-out-others work instantly');

    // 6. Logout ends only this device; ?token= no longer authenticates normal endpoints
    const loginD = await login(email, password);
    await call('POST', '/api/auth/logout', { token: loginD.json.token });
    assert.strictEqual((await call('GET', '/api/auth/me', { token: loginD.json.token })).status, 401);
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenCur })).status, 200, 'other devices stay signed in');
    const q = await call('GET', `/api/auth/me?token=${encodeURIComponent(tokenCur)}`);
    assert.strictEqual(q.status, 401, 'JWT in query string must be rejected');
    console.log('  ✅ PASS: Logout is per-device and query-string tokens are rejected');

    // 7. Change password keeps this device, signs out the rest
    const loginE = await login(email, password);
    r = await call('POST', '/api/auth/change-password', { token: tokenCur, body: { currentPassword: 'wrong-password', newPassword: 'An0ther!Passw0rd' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/auth/change-password', { token: tokenCur, body: { currentPassword: password, newPassword: password } });
    assert.strictEqual(r.status, 400, 'same password must be rejected');
    const newPassword = 'An0ther!Passw0rd';
    r = await call('POST', '/api/auth/change-password', { token: tokenCur, body: { currentPassword: password, newPassword } });
    assert.strictEqual(r.status, 200, r.text);
    tokenCur = r.json.token;
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenCur })).status, 200);
    assert.strictEqual((await call('GET', '/api/auth/me', { token: loginE.json.token })).status, 401);
    assert.strictEqual((await login(email, password)).status, 400);
    console.log('  ✅ PASS: Password change works and signs out other devices');

    // 8. Two-factor authentication
    r = await call('POST', '/api/account/2fa/setup', { token: tokenCur });
    assert.strictEqual(r.status, 200, r.text);
    assert.ok(r.json.otpauthUri.startsWith('otpauth://totp/'));
    const secret = r.json.secret;
    r = await call('POST', '/api/account/2fa/enable', { token: tokenCur, body: { code: '000000' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/account/2fa/enable', { token: tokenCur, body: { code: totp.generateCode(secret) } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.recoveryCodes.length, 8);
    const recovery = r.json.recoveryCodes;
    const stored = memStore.users.find((u) => u.email === email);
    assert.strictEqual(decrypt(stored.twoFactorSecretEncrypted), secret);
    assert.ok(!stored.twoFactorRecoveryCodes.includes(recovery[0]), 'recovery codes must be stored hashed');

    let lg = await login(email, newPassword);
    assert.strictEqual(lg.status, 200);
    assert.strictEqual(lg.json.twoFactorRequired, true);
    assert.ok(!lg.json.token, 'password alone must not issue a session when 2FA is on');
    assert.strictEqual((await call('GET', '/api/auth/me', { token: lg.json.challengeToken })).status, 401, 'challenge token is not a session');
    r = await call('POST', '/api/auth/login/2fa', { body: { challengeToken: lg.json.challengeToken, code: '111111' } });
    assert.strictEqual(r.status, 400);
    const nextCode = totp.generateCode(secret, Date.now() + 30000);
    r = await call('POST', '/api/auth/login/2fa', { body: { challengeToken: lg.json.challengeToken, code: nextCode } });
    assert.strictEqual(r.status, 200, r.text);
    assert.ok(r.json.token);
    lg = await login(email, newPassword);
    r = await call('POST', '/api/auth/login/2fa', { body: { challengeToken: lg.json.challengeToken, code: nextCode } });
    assert.strictEqual(r.status, 400, 'a TOTP code must not be accepted twice');
    r = await call('POST', '/api/auth/login/2fa', { body: { challengeToken: lg.json.challengeToken, code: recovery[0] } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.recoveryCodesRemaining, 7);
    lg = await login(email, newPassword);
    r = await call('POST', '/api/auth/login/2fa', { body: { challengeToken: lg.json.challengeToken, code: recovery[0] } });
    assert.strictEqual(r.status, 400, 'a recovery code works only once');
    ov = await call('GET', '/api/account/overview', { token: tokenCur });
    assert.strictEqual(ov.json.security.twoFactorEnabled, true);
    console.log('  ✅ PASS: 2FA setup, login challenge, replay protection and recovery codes');

    // 9. Email change (code goes to the new address; data moves with the account)
    let sentCode = null;
    const origSend = mailer.sendEmailChangeCode;
    mailer.sendEmailChangeCode = async (_to, _name, code) => {
      sentCode = code;
      return { success: true };
    };
    const newEmail = `moved_${Date.now()}@example.com`;
    r = await call('POST', '/api/account/email/change-request', { token: tokenCur, body: { newEmail, password: newPassword } });
    assert.strictEqual(r.status, 400, '2FA accounts need a code to change email');
    r = await call('POST', '/api/account/email/change-request', { token: tokenCur, body: { newEmail: 'demo@healink.store', password: newPassword, code: recovery[1] } });
    assert.strictEqual(r.status, 409);
    r = await call('POST', '/api/account/email/change-request', { token: tokenCur, body: { newEmail, password: newPassword, code: recovery[2] } });
    assert.strictEqual(r.status, 200, r.text);
    assert.ok(/^\d{6}$/.test(sentCode));
    r = await call('POST', '/api/account/email/confirm', { token: tokenCur, body: { code: '999999' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/account/email/confirm', { token: tokenCur, body: { code: sentCode } });
    assert.strictEqual(r.status, 200, r.text);
    mailer.sendEmailChangeCode = origSend;
    tokenCur = r.json.token;
    assert.strictEqual(r.json.user.email, newEmail);
    ov = await call('GET', '/api/account/overview', { token: tokenCur });
    assert.strictEqual(ov.json.usage.links, 1, 'links must move to the new email');
    assert.strictEqual(memStore.links.filter((l) => l.ownerEmail === email).length, 0);
    console.log('  ✅ PASS: Email change verifies the new address and moves all data');

    // 10. Data export (SAR) excludes secrets
    r = await call('GET', '/api/account/export', { token: tokenCur });
    assert.strictEqual(r.status, 200);
    assert.ok(/attachment; filename="hea-link-data-/.test(r.headers.get('content-disposition')));
    assert.strictEqual(r.json.profile.email, newEmail);
    assert.strictEqual(r.json.links.length, 1);
    assert.ok(!/\$2[aby]\$/.test(r.text), 'password hash must not be exported');
    assert.ok(!('twoFactorSecretEncrypted' in r.json.profile));
    console.log('  ✅ PASS: Personal data export downloads JSON without secrets');

    // 11. Disable 2FA needs password + code
    r = await call('POST', '/api/account/2fa/disable', { token: tokenCur, body: { password: newPassword } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/account/2fa/disable', { token: tokenCur, body: { password: newPassword, code: recovery[3] } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.user.twoFactorEnabled, false);
    console.log('  ✅ PASS: 2FA can be turned off with password + code');

    // 12. Delete account
    r = await call('DELETE', '/api/account', { token: tokenCur, body: { confirmEmail: 'nope@example.com', password: newPassword } });
    assert.strictEqual(r.status, 400);
    r = await call('DELETE', '/api/account', { token: tokenCur, body: { confirmEmail: newEmail, password: 'wrong' } });
    assert.strictEqual(r.status, 400);
    r = await call('DELETE', '/api/account', { token: tokenCur, body: { confirmEmail: newEmail, password: newPassword } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual((await call('GET', '/api/auth/me', { token: tokenCur })).status, 401);
    assert.ok(!memStore.users.some((u) => u.email === newEmail));
    assert.strictEqual(memStore.links.filter((l) => l.ownerEmail === newEmail).length, 0);
    assert.strictEqual((await login(newEmail, newPassword)).status, 400);
    console.log('  ✅ PASS: Account deletion removes the user, data and sessions');

    console.log('\n🎉 Settings Page API Suite PASSED!\n');
  } finally {
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

if (require.main === module) {
  runSettingsTest()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Settings test failed:', err);
      process.exit(1);
    });
}

module.exports = runSettingsTest;
