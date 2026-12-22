/* =========================================================
   SAFEPAY (Pakistan) HOSTED CHECKOUT CLIENT
   Talks to the Safepay API with the merchant secret key; no SDK needed.
   Flow: create tracker -> passport token (tbt) -> hosted /embedded/ page
         -> shopper pays -> we re-fetch the tracker and trust only its state.
   ========================================================= */

/* global AbortSignal */
const HOSTS = {
  sandbox: { api: 'https://sandbox.api.getsafepay.com', checkout: 'https://sandbox.api.getsafepay.com/embedded/' },
  production: { api: 'https://api.getsafepay.com', checkout: 'https://getsafepay.com/embedded/' }
};

function config() {
  const publicKey = (process.env.SAFEPAY_PUBLIC_KEY || '').trim();
  const secretKey = (process.env.SAFEPAY_SECRET_KEY || '').trim();
  const env = String(process.env.SAFEPAY_ENV || 'sandbox').toLowerCase() === 'production' ? 'production' : 'sandbox';
  return { publicKey, secretKey, env, hosts: HOSTS[env] };
}

function isConfigured() {
  const { publicKey, secretKey } = config();
  return !!(publicKey && secretKey && publicKey.startsWith('sec_') && !secretKey.includes('placeholder'));
}

async function call(method, path, body) {
  const { secretKey, hosts } = config();
  const res = await fetch(hosts.api + path, {
    method,
    headers: { 'x-sfpy-merchant-secret': secretKey, 'content-type': 'application/json', accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errs = json && json.status && json.status.errors;
    const err = new Error(`Safepay ${method} ${path} failed (${res.status}): ${Array.isArray(errs) ? errs.join('; ') : 'no details'}`);
    err.status = res.status;
    throw err;
  }
  return json;
}

/**
 * Create a payment tracker and the hosted checkout URL for it.
 * amountMinor is in the smallest unit (paisa for PKR). Metadata values must be strings.
 */
async function createCheckout({ amountMinor, currency, metadata, redirectUrl, cancelUrl }) {
  const { publicKey, env, hosts } = config();
  const setup = await call('POST', '/order/payments/v3/', {
    merchant_api_key: publicKey,
    intent: 'CYBERSOURCE',
    mode: 'payment',
    currency: String(currency || 'PKR').toUpperCase(),
    amount: amountMinor,
    metadata: { source: 'hosted', ...metadata }
  });
  const tracker = setup && setup.data && setup.data.tracker && setup.data.tracker.token;
  if (!tracker) throw new Error('Safepay did not return a tracker token.');

  const passport = await call('POST', '/client/passport/v1/token');
  const tbt = passport && passport.data;
  if (!tbt) throw new Error('Safepay did not return a checkout token.');

  const qs = new URLSearchParams({
    environment: env,
    tracker,
    tbt,
    source: 'hosted',
    redirect_url: redirectUrl,
    cancel_url: cancelUrl
  });
  return { tracker, url: `${hosts.checkout}?${qs.toString()}` };
}

/**
 * Fetch a tracker from Safepay and flatten what we need.
 * paid is true only when Safepay reports TRACKER_ENDED for one of our own trackers.
 */
async function fetchPayment(tracker) {
  const { publicKey } = config();
  const json = await call('GET', `/reporter/api/v1/payments/${encodeURIComponent(tracker)}`);
  const d = (json && json.data) || {};
  const meta = {};
  for (const [key, entry] of Object.entries(d.metadata || {})) {
    meta[key] = entry && typeof entry === 'object' && 'value' in entry ? entry.value : entry;
  }
  const quote = (d.purchase_totals && d.purchase_totals.quote_amount) || {};
  const ownTracker = !d.client || !d.client.api_key || d.client.api_key === publicKey;
  return {
    tracker: d.token || tracker,
    state: d.state || '',
    paid: ownTracker && d.state === 'TRACKER_ENDED',
    amountMinor: Number(quote.amount) || 0,
    currency: String(quote.currency || '').toUpperCase(),
    metadata: meta
  };
}

module.exports = { isConfigured, createCheckout, fetchPayment, config };
