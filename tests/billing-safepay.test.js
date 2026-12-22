'use strict';

/**
 * Paywall / Safepay checkout suite with a fake Safepay API (global fetch is intercepted
 * for *.getsafepay.com only): PKR price in paisa, hosted URL, return redirect,
 * ownership + amount checks on verify, webhook re-verification, one payment applied once.
 */
process.env.NODE_ENV = 'test';
process.env.AUTH_RATE_LIMIT_MAX = '200';
process.env.STRIPE_SECRET_KEY = '';
process.env.SAFEPAY_ENV = 'sandbox';
process.env.SAFEPAY_PUBLIC_KEY = 'sec_test-public-key';
process.env.SAFEPAY_SECRET_KEY = 'test_secret_key_for_suite';

/* global Response */
const assert = require('assert');
const http = require('http');

// ---- Fake Safepay API ----
const trackers = new Map();
const setups = [];
const realFetch = global.fetch;
global.fetch = async (url, opts = {}) => {
  const u = String(url);
  if (!u.includes('getsafepay.com')) return realFetch(url, opts);
  const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const headers = opts.headers || {};
  if (headers['x-sfpy-merchant-secret'] !== process.env.SAFEPAY_SECRET_KEY) return json(401, { status: { errors: ['unauthorized'] } });
  if (u.endsWith('/order/payments/v3/')) {
    const body = JSON.parse(opts.body);
    setups.push(body);
    const token = `track_${String(setups.length).padStart(8, '0')}-test`;
    trackers.set(token, { body, state: 'TRACKER_STARTED' });
    return json(201, { data: { tracker: { token, state: 'TRACKER_STARTED' } } });
  }
  if (u.endsWith('/client/passport/v1/token')) return json(200, { data: 'tbt_fake' });
  const m = u.match(/\/reporter\/api\/v1\/payments\/(.+)$/);
  if (m) {
    const t = trackers.get(decodeURIComponent(m[1]));
    if (!t) return json(404, { status: { errors: ['not found'] } });
    const metadata = {};
    for (const [key, value] of Object.entries(t.body.metadata)) metadata[key] = { key, value };
    return json(200, {
      ok: true,
      data: {
        token: decodeURIComponent(m[1]),
        state: t.state,
        metadata,
        client: { api_key: t.body.merchant_api_key },
        purchase_totals: { quote_amount: { currency: t.body.currency, amount: t.amountOverride || t.body.amount } }
      }
    });
  }
  return json(404, {});
};

const app = require('../backend/server');
const memStore = require('../backend/utils/memStore');

async function runSafepayTest() {
  console.log('\n🧪 Running Paywall / Safepay Checkout Suite...');
  const server = http.createServer(app);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const call = async (method, path, { token, body, headers = {} } = {}) => {
    const h = { ...headers };
    if (body !== undefined) h['Content-Type'] = 'application/json';
    if (token) h.Authorization = `Bearer ${token}`;
    const res = await realFetch(base + path, { method, headers: h, redirect: 'manual', body: body !== undefined ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let json = {};
    try { json = JSON.parse(text); } catch (_e) {}
    return { status: res.status, json, text, location: res.headers.get('location') };
  };
  const signUp = async (email) => {
    await call('POST', '/api/auth/register', { body: { name: 'Buyer', email, password: 'Str0ng!Passw0rd' } });
    const u = memStore.users.find((x) => x.email === email);
    const v = await call('POST', '/api/auth/verify-email', { body: { email, code: u.verificationCode } });
    return v.json.token;
  };

  try {
    const buyer = `sp_buyer_${Date.now()}@example.com`;
    const other = `sp_other_${Date.now()}@example.com`;
    const tBuyer = await signUp(buyer);
    const tOther = await signUp(other);

    // 1. Config reports Safepay; checkout sends the server-side PKR price in paisa
    let r = await call('GET', '/api/stripe/config');
    assert.strictEqual(r.json.configured, true);
    assert.strictEqual(r.json.provider, 'safepay');
    r = await call('POST', '/api/stripe/create-checkout-session', { body: { plan: 'pro' } });
    assert.strictEqual(r.status, 401);
    r = await call('POST', '/api/stripe/create-checkout-session', { token: tBuyer, body: { plan: 'pro', billingCycle: 'monthly' } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.provider, 'safepay');
    const url = new URL(r.json.url);
    assert.strictEqual(url.origin + url.pathname, 'https://sandbox.api.getsafepay.com/embedded/');
    assert.strictEqual(url.searchParams.get('tracker'), r.json.sessionId);
    assert.strictEqual(url.searchParams.get('tbt'), 'tbt_fake');
    assert.ok(url.searchParams.get('redirect_url').endsWith('/api/safepay/return'));
    const s = setups[setups.length - 1];
    assert.strictEqual(s.currency, 'PKR');
    assert.strictEqual(s.amount, 149900, 'Rs 1,499.00 = 149,900 paisa');
    assert.deepStrictEqual(Object.keys(s.metadata).sort(), ['order_id', 'source'], 'Safepay accepts only order_id and source');
    assert.strictEqual(s.metadata.order_id, `hea:pro:monthly:${buyer}`);
    const tracker = r.json.sessionId;
    console.log('  ✅ PASS: Checkout opens Safepay with the server-side PKR price');

    // 2. Return URL bounces to the dashboard success hash; junk goes to the dashboard
    r = await call('GET', `/api/safepay/return?tracker=${tracker}`);
    assert.strictEqual(r.status, 302);
    assert.strictEqual(r.location, `/app.html#checkout-success?session_id=${tracker}`);
    r = await call('GET', '/api/safepay/return?tracker=<script>');
    assert.strictEqual(r.location, '/app.html#dashboard');
    console.log('  ✅ PASS: Safepay return redirects safely');

    // 3. Verify: unpaid refused, other account refused, wrong amount refused, owner upgraded
    r = await call('GET', `/api/stripe/verify-session/${tracker}`, { token: tBuyer });
    assert.strictEqual(r.status, 402);
    trackers.get(tracker).state = 'TRACKER_ENDED';
    r = await call('GET', `/api/stripe/verify-session/${tracker}`, { token: tOther });
    assert.strictEqual(r.status, 403);
    trackers.get(tracker).amountOverride = 100;
    r = await call('GET', `/api/stripe/verify-session/${tracker}`, { token: tBuyer });
    assert.strictEqual(r.status, 400, 'a cheaper payment must not unlock the plan');
    delete trackers.get(tracker).amountOverride;
    r = await call('GET', `/api/stripe/verify-session/${tracker}`, { token: tBuyer });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.planKey, 'pro');
    const u = memStore.users.find((x) => x.email === buyer);
    const firstExpiry = new Date(u.planExpiresAt).getTime();
    assert.ok(u.isPro);
    console.log('  ✅ PASS: Only a paid, correctly priced payment upgrades its own account');

    // 4. Webhook: same tracker is not applied twice; an unpaid tracker does nothing
    r = await call('POST', '/api/safepay/webhook', { body: { type: 'payment.succeeded', data: { tracker } } });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.applied, false);
    assert.strictEqual(new Date(u.planExpiresAt).getTime(), firstExpiry);

    r = await call('POST', '/api/stripe/create-checkout-session', { token: tOther, body: { plan: 'business', billingCycle: 'annual' } });
    const t2 = r.json.sessionId;
    assert.strictEqual(setups[setups.length - 1].amount, 4999000, 'Business annual Rs 49,990.00');
    r = await call('POST', '/api/safepay/webhook', { body: { type: 'payment.succeeded', data: { tracker: t2 } } });
    assert.strictEqual(r.json.applied, false, 'webhook payload alone must not upgrade an unpaid tracker');
    trackers.get(t2).state = 'TRACKER_ENDED';
    r = await call('POST', '/api/safepay/webhook', { body: { type: 'payment.succeeded', data: { tracker: t2 } } });
    assert.strictEqual(r.json.applied, true, r.text);
    const o = memStore.users.find((x) => x.email === other);
    assert.ok(o.isPro && /business/i.test(o.plan), o.plan);
    console.log('  ✅ PASS: Webhook re-checks Safepay and applies each payment once');

    console.log('\n🎉 Paywall / Safepay Checkout Suite PASSED!\n');
  } finally {
    global.fetch = realFetch;
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
}

if (require.main === module) {
  runSafepayTest()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Safepay test failed:', err);
      process.exit(1);
    });
}

module.exports = runSafepayTest;
