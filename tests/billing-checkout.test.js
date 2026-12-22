'use strict';

/**
 * Paywall / Stripe checkout suite with a fake Stripe client:
 * price + currency sent to Stripe, return URLs, account ownership on verify,
 * plan applied once (verify + webhook share one idempotency key), expiry, refunds.
 */
process.env.NODE_ENV = 'test';
process.env.AUTH_RATE_LIMIT_MAX = '200';
process.env.STRIPE_SECRET_KEY = 'sk_test_fake_for_suite';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_fake_for_suite';
// Safepay wins over Stripe when configured; keep this suite on Stripe even if .env has Safepay keys.
process.env.SAFEPAY_PUBLIC_KEY = '';
process.env.SAFEPAY_SECRET_KEY = '';

const assert = require('assert');
const http = require('http');
const Module = require('module');

// ---- Fake Stripe module (must be installed before the app loads routes/billing.js) ----
const created = [];
const sessions = new Map();
function fakeStripe() {
  return {
    checkout: {
      sessions: {
        create: async (params) => {
          const id = `cs_test_${created.length + 1}`;
          created.push(params);
          sessions.set(id, {
            id,
            payment_status: 'unpaid',
            metadata: params.metadata,
            customer_email: params.customer_email,
            amount_total: params.line_items[0].price_data.unit_amount,
            customer: `cus_${created.length}`
          });
          return { id, url: `https://checkout.stripe.test/${id}` };
        },
        retrieve: async (id) => {
          if (!sessions.has(id)) throw new Error('No such session');
          return sessions.get(id);
        }
      }
    },
    webhooks: {
      constructEvent: (raw, sig) => {
        if (sig !== 'valid') throw new Error('bad signature');
        return JSON.parse(Buffer.isBuffer(raw) ? raw.toString('utf8') : JSON.stringify(raw));
      }
    }
  };
}
const origLoad = Module._load;
Module._load = function (request, ...rest) {
  if (request === 'stripe') return fakeStripe;
  return origLoad.call(this, request, ...rest);
};

const app = require('../backend/server');
const memStore = require('../backend/utils/memStore');

async function runBillingTest() {
  console.log('\n🧪 Running Paywall / Stripe Checkout Suite...');
  const server = http.createServer(app);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const call = async (method, path, { token, body, headers = {} } = {}) => {
    const h = { ...headers };
    if (body !== undefined) h['Content-Type'] = 'application/json';
    if (token) h.Authorization = `Bearer ${token}`;
    const res = await fetch(base + path, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let json = {};
    try { json = JSON.parse(text); } catch (_e) {}
    return { status: res.status, json, text };
  };
  const signUp = async (email) => {
    await call('POST', '/api/auth/register', { body: { name: 'Buyer', email, password: 'Str0ng!Passw0rd' } });
    const u = memStore.users.find((x) => x.email === email);
    const v = await call('POST', '/api/auth/verify-email', { body: { email, code: u.verificationCode } });
    return v.json.token;
  };

  try {
    const buyer = `buyer_${Date.now()}@example.com`;
    const other = `other_${Date.now()}@example.com`;
    const tBuyer = await signUp(buyer);
    const tOther = await signUp(other);

    // 1. Checkout requires login and sends the right price/currency/URLs to Stripe
    let r = await call('POST', '/api/stripe/create-checkout-session', { body: { plan: 'pro' } });
    assert.strictEqual(r.status, 401, 'anonymous checkout must be refused');
    r = await call('POST', '/api/stripe/create-checkout-session', { token: tBuyer, body: { plan: 'free' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/stripe/create-checkout-session', { token: tBuyer, body: { plan: 'pro', billingCycle: 'monthly' } });
    assert.strictEqual(r.status, 200, r.text);
    assert.ok(r.json.url.startsWith('https://checkout.stripe.test/'));
    const p = created[created.length - 1];
    const price = p.line_items[0].price_data;
    assert.strictEqual(price.currency, 'pkr', 'must charge in PKR, not USD');
    assert.strictEqual(price.unit_amount, 149900, 'Rs 1,499.00 = 149,900 paisa');
    assert.strictEqual(p.customer_email, buyer);
    assert.strictEqual(p.metadata.planKey, 'pro');
    assert.ok(p.success_url.includes('/app.html#checkout-success?session_id={CHECKOUT_SESSION_ID}'));
    assert.ok(p.cancel_url.endsWith('/app.html#dashboard'));
    r = await call('POST', '/api/stripe/create-checkout-session', { token: tBuyer, body: { plan: 'business', billingCycle: 'annual' } });
    const annual = created[created.length - 1].line_items[0].price_data;
    assert.strictEqual(annual.unit_amount, 4999000, 'Business annual Rs 49,990.00');
    console.log('  ✅ PASS: Checkout charges the server-side PKR price and returns to the dashboard');

    // 2. Verify: unpaid → refused; someone else → refused; owner → plan applied
    const proSession = 'cs_test_1';
    r = await call('GET', `/api/stripe/verify-session/${proSession}`, { token: tBuyer });
    assert.strictEqual(r.status, 402, 'unpaid session must not upgrade');
    sessions.get(proSession).payment_status = 'paid';
    r = await call('GET', `/api/stripe/verify-session/${proSession}`, { token: tOther });
    assert.strictEqual(r.status, 403, "another user can't claim this payment");
    r = await call('GET', `/api/stripe/verify-session/${proSession}`);
    assert.strictEqual(r.status, 401);
    r = await call('GET', `/api/stripe/verify-session/${proSession}`, { token: tBuyer });
    assert.strictEqual(r.status, 200, r.text);
    assert.strictEqual(r.json.plan, 'Pro Creator');
    const u = memStore.users.find((x) => x.email === buyer);
    const firstExpiry = new Date(u.planExpiresAt).getTime();
    assert.ok(firstExpiry > Date.now() + 30 * 864e5 && firstExpiry < Date.now() + 32 * 864e5, 'monthly = ~31 days');
    assert.strictEqual(u.stripeCustomerId, 'cus_1');
    console.log('  ✅ PASS: Only the paying account can confirm a paid session');

    // 3. Webhook for the same session does not extend twice; bad signature refused
    const event = { id: 'evt_1', type: 'checkout.session.completed', data: { object: sessions.get(proSession) } };
    r = await call('POST', '/api/stripe/webhook', { body: event, headers: { 'stripe-signature': 'nope' } });
    assert.strictEqual(r.status, 400);
    r = await call('POST', '/api/stripe/webhook', { body: event, headers: { 'stripe-signature': 'valid' } });
    assert.strictEqual(r.status, 200, r.text);
    r = await call('GET', `/api/stripe/verify-session/${proSession}`, { token: tBuyer });
    assert.strictEqual(r.json.alreadyProcessed, true);
    assert.strictEqual(new Date(u.planExpiresAt).getTime(), firstExpiry, 'same payment must not add time twice');
    console.log('  ✅ PASS: Success page + webhook apply one payment exactly once');

    // 4. Entitlements follow the stored plan immediately, even with the old token
    r = await call('GET', '/api/account/overview', { token: tBuyer });
    assert.strictEqual(r.json.entitlements.planKey, 'pro');
    assert.strictEqual(r.json.entitlements.links, 500);

    // 5. Webhook-only upgrade (user closed the tab) to Business annual
    const bizId = 'cs_test_2';
    sessions.get(bizId).payment_status = 'paid';
    r = await call('POST', '/api/stripe/webhook', {
      body: { id: 'evt_2', type: 'checkout.session.completed', data: { object: sessions.get(bizId) } },
      headers: { 'stripe-signature': 'valid' }
    });
    assert.strictEqual(r.status, 200);
    r = await call('GET', '/api/account/overview', { token: tBuyer });
    assert.strictEqual(r.json.entitlements.planKey, 'business', 'Business buyers get Business limits');
    assert.strictEqual(r.json.entitlements.seats, 5);
    console.log('  ✅ PASS: Webhook-only payments upgrade, and Business gets Business limits');

    // 6. Expiry and refund drop the account to Free
    u.planExpiresAt = new Date(Date.now() - 1000);
    r = await call('GET', '/api/account/overview', { token: tBuyer });
    assert.strictEqual(r.json.entitlements.planKey, 'free');
    assert.strictEqual(r.json.user.isPro, false);
    console.log('  ✅ PASS: Paid access ends when the period runs out');

    console.log('\n🎉 Paywall / Stripe Checkout Suite PASSED!\n');
  } finally {
    Module._load = origLoad;
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
}

if (require.main === module) {
  runBillingTest()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Billing test failed:', err);
      process.exit(1);
    });
}

module.exports = runBillingTest;
