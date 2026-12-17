const express = require('express');
const router = express.Router();

const User = require('../models/User');
const ProcessedPayment = require('../models/ProcessedPayment');
const { isDbConnected, dbOrMemory } = require('../middleware/dbCheck');
const { authMiddleware } = require('../middleware/auth');
const { PLANS, resolvePlanKey } = require('../config/plans');
const memStore = require('../utils/memStore');
const { createNotification } = require('../services/notificationService');
const { recordAuditLog } = require('../services/auditService');

/* =========================================================
   STRIPE PAYMENT GATEWAY & SECURE PRO CHECKOUT ENGINE
   ========================================================= */

const stripeKey = process.env.STRIPE_SECRET_KEY;
const isStripeConfigured = !!(
  stripeKey &&
  !stripeKey.includes('placeholder') &&
  (stripeKey.startsWith('sk_test_') || stripeKey.startsWith('sk_live_'))
);

let stripeClient = null;
if (isStripeConfigured) {
  try {
    stripeClient = require('stripe')(stripeKey);
    console.log('💳 [Stripe Gateway] Active and Initialized');
  } catch (err) {
    console.error('Failed to initialize Stripe client:', err.message);
  }
}

// 1. Get Public Stripe Configuration
router.get('/api/stripe/config', (req, res) => {
  const isReady = isStripeConfigured && !!stripeClient;
  res.json({
    configured: isReady,
    isConfigured: isReady,
    publishableKey: isStripeConfigured ? process.env.STRIPE_PUBLISHABLE_KEY || '' : ''
  });
});

// Plans that can be bought online, and how long one payment unlocks them.
const PURCHASABLE = new Set(['pro', 'business', 'agency', 'enterprise']);
const CYCLE_DAYS = { monthly: 31, annual: 366 };

function quote(planKey, cycle) {
  const planObj = PLANS[planKey];
  const amount = cycle === 'annual' ? planObj.priceAnnual : planObj.priceMonthly; // whole currency units
  return {
    planObj,
    currency: String(planObj.currency || 'PKR').toLowerCase(),
    unitAmount: Math.round(amount * 100) // Stripe wants the smallest unit (paisa / cents)
  };
}

/**
 * Give a user the paid plan for one billing period. Idempotent per Stripe Checkout session,
 * so the success-page check and the webhook can both run without double-extending.
 */
async function applyPaidPlan({ email, planKey, cycle, paymentId, amount, customerId, source }) {
  const cleanEmail = String(email || '').toLowerCase().trim();
  const planObj = PLANS[planKey];
  if (!cleanEmail || !planObj) return { applied: false, reason: 'invalid' };
  const days = CYCLE_DAYS[cycle] || CYCLE_DAYS.monthly;

  const extend = (user) => {
    const base = user.planExpiresAt && new Date(user.planExpiresAt) > new Date() && resolvePlanKey(user.plan) === planKey
      ? new Date(user.planExpiresAt)
      : new Date();
    user.isPro = true;
    user.plan = planObj.name;
    user.subscriptionDate = new Date();
    user.planExpiresAt = new Date(base.getTime() + days * 24 * 60 * 60 * 1000);
    if (customerId) user.stripeCustomerId = customerId;
  };

  if (dbOrMemory()) {
    // Claim the payment first. The unique index on paymentId is the idempotency gate, so the
    // webhook and the success-page check can never both extend the plan (no findOne→create race).
    try {
      await ProcessedPayment.create({ paymentId, email: cleanEmail, plan: planObj.name, amount: amount || 0, source });
    } catch (err) {
      if (err && err.code === 11000) return { applied: false, reason: 'already_processed' };
      throw err;
    }
    try {
      const user = await User.findOne({ email: cleanEmail });
      if (!user) {
        await ProcessedPayment.deleteOne({ paymentId });
        return { applied: false, reason: 'user_not_found' };
      }
      extend(user);
      await user.save();
      return { applied: true, user };
    } catch (err) {
      // Release the claim so a Stripe retry / the success page can apply the plan again.
      // Before, the payment stayed "processed" while the user never got the upgrade.
      await ProcessedPayment.deleteOne({ paymentId }).catch(() => {});
      throw err;
    }
  }

  memStore.processedPayments = memStore.processedPayments || [];
  if (memStore.processedPayments.some((p) => p.paymentId === paymentId)) return { applied: false, reason: 'already_processed' };
  memStore.processedPayments.push({ paymentId, email: cleanEmail, plan: planObj.name, amount: amount || 0, source });
  const user = (memStore.users || []).find((u) => u.email === cleanEmail);
  if (!user) return { applied: false, reason: 'user_not_found' };
  extend(user);
  return { applied: true, user };
}

function notifyUpgrade(email, planName, paymentId) {
  try {
    createNotification({
      ownerEmail: email,
      type: 'payment_success',
      title: 'Plan upgraded 👑',
      body: `Your account is now on ${planName}. Enjoy all premium features!`,
      link: '#settings',
      refId: `payment_${paymentId}`
    }).catch(() => {});
  } catch (_e) {}
}

// 2. Create Stripe Checkout Session (signed-in users only; price always computed on the server)
router.post('/api/stripe/create-checkout-session', authMiddleware, async (req, res) => {
  try {
    const planKey = String((req.body && req.body.plan) || 'pro').toLowerCase();
    const cycle = String((req.body && req.body.billingCycle) || 'monthly').toLowerCase() === 'annual' ? 'annual' : 'monthly';
    if (!PURCHASABLE.has(planKey)) {
      return res.status(400).json({ error: 'Unknown plan.', code: 'INVALID_PLAN' });
    }
    const userEmail = req.user.email.toLowerCase().trim();
    const { planObj, currency, unitAmount } = quote(planKey, cycle);

    if (!isStripeConfigured || !stripeClient) {
      if (process.env.NODE_ENV !== 'production') {
        return res.json({
          ok: true,
          demoMode: true,
          message: 'Stripe keys are not set, so this is a sandbox checkout. Use "Simulate payment" to test the upgrade.',
          plan: planObj.name,
          planKey,
          billingCycle: cycle,
          currency,
          amount: unitAmount / 100,
          amountTotal: unitAmount
        });
      }
      return res.status(503).json({
        error: 'Payments are not configured on this server yet. Please contact support.',
        code: 'STRIPE_NOT_CONFIGURED'
      });
    }

    const origin = req.headers.origin || `${req.protocol}://${req.get('host')}`;
    const periodLabel = cycle === 'annual' ? '1 year' : '1 month';
    const session = await stripeClient.checkout.sessions.create({
      mode: 'payment',
      customer_email: userEmail,
      customer_creation: 'always',
      client_reference_id: userEmail,
      line_items: [
        {
          price_data: {
            currency,
            product_data: {
              name: `HEA Link ${planObj.name} — ${periodLabel}`,
              description: planObj.description
            },
            unit_amount: unitAmount
          },
          quantity: 1
        }
      ],
      metadata: { userEmail, planKey, plan: planObj.name, billingCycle: cycle },
      payment_intent_data: { metadata: { userEmail, planKey, billingCycle: cycle } },
      success_url: `${origin}/app.html#checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/app.html#dashboard`
    });

    return res.json({ ok: true, demoMode: false, url: session.url, sessionId: session.id });
  } catch (err) {
    console.error('Stripe session creation error:', err);
    return res.status(500).json({ error: 'Could not start checkout. Please try again.', code: 'CHECKOUT_FAILED' });
  }
});

// 3. Confirm a payment when the user returns from Stripe (and sandbox upgrades outside production)
router.get('/api/stripe/verify-session/:sessionId', authMiddleware, async (req, res) => {
  try {
    const sessionId = String(req.params.sessionId || '');
    const me = req.user.email.toLowerCase().trim();
    let planKey;
    let cycle;
    let amount = 0;
    let customerId = null;

    if (isStripeConfigured && stripeClient) {
      const session = await stripeClient.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== 'paid') {
        return res.status(402).json({ error: 'Payment is not complete yet.', code: 'PAYMENT_PENDING' });
      }
      const owner = String((session.metadata && session.metadata.userEmail) || session.customer_email || '').toLowerCase().trim();
      if (owner !== me) {
        return res.status(403).json({ error: 'This payment belongs to a different account.', code: 'PAYMENT_ACCOUNT_MISMATCH' });
      }
      planKey = resolvePlanKey(session.metadata && (session.metadata.planKey || session.metadata.plan));
      cycle = (session.metadata && session.metadata.billingCycle) === 'annual' ? 'annual' : 'monthly';
      amount = session.amount_total || 0;
      customerId = session.customer || null;
    } else {
      if (process.env.NODE_ENV === 'production') {
        return res.status(503).json({ error: 'Payments are not configured on this server.', code: 'STRIPE_NOT_CONFIGURED' });
      }
      // Sandbox: only ever upgrades the signed-in user, never an arbitrary email.
      if (!/^sandbox_/.test(sessionId)) return res.status(400).json({ error: 'Invalid sandbox session.' });
      planKey = resolvePlanKey(String(req.query.plan || 'pro'));
      cycle = req.query.cycle === 'annual' ? 'annual' : 'monthly';
    }

    if (!planKey || !PURCHASABLE.has(planKey)) return res.status(400).json({ error: 'Unknown plan on this payment.' });

    const result = await applyPaidPlan({
      email: me,
      planKey,
      cycle,
      paymentId: sessionId,
      amount,
      customerId,
      source: isStripeConfigured ? 'verify_session' : 'sandbox'
    });
    if (result.applied) notifyUpgrade(me, PLANS[planKey].name, sessionId);

    const fresh = result.user || (isDbConnected() ? await User.findOne({ email: me }).lean() : (memStore.users || []).find((u) => u.email === me));
    return res.json({
      ok: true,
      verified: true,
      alreadyProcessed: result.reason === 'already_processed',
      plan: fresh ? fresh.plan : PLANS[planKey].name,
      planKey,
      planExpiresAt: fresh ? fresh.planExpiresAt : null
    });
  } catch (err) {
    console.error('Stripe verification error:', err);
    return res.status(500).json({ error: 'Could not confirm the payment. If you were charged, contact support.' });
  }
});

// 4. Secure Stripe Webhook with Signature Verification & Idempotency
router.post('/api/stripe/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret || webhookSecret.includes('placeholder')) {
    console.error('🚨 Webhook rejected: STRIPE_WEBHOOK_SECRET is not configured in .env');
    return res.status(500).send('Webhook secret is not configured.');
  }

  if (!sig) {
    return res.status(400).send('Missing stripe-signature header.');
  }

  let event;
  try {
    const rawBody = req.rawBody || req.body;
    event = stripeClient.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    console.error('❌ Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle checkout.session.completed (same idempotency key as the success-page check)
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const email = (session.metadata && session.metadata.userEmail) || session.customer_email;
    const planKey = resolvePlanKey(session.metadata && (session.metadata.planKey || session.metadata.plan));
    if (email && planKey && session.payment_status === 'paid') {
      try {
        const result = await applyPaidPlan({
          email,
          planKey,
          cycle: session.metadata && session.metadata.billingCycle === 'annual' ? 'annual' : 'monthly',
          paymentId: session.id,
          amount: session.amount_total || 0,
          customerId: session.customer || null,
          source: 'webhook'
        });
        if (result.applied) notifyUpgrade(email.toLowerCase().trim(), PLANS[planKey].name, session.id);
      } catch (e) {
        console.error('Error applying webhook payment:', e);
        // Non-2xx makes Stripe retry the event; answering 200 here meant the plan was never applied.
        return res.status(500).json({ received: false, error: 'Could not apply payment; please retry.' });
      }
    }
  } else if (
    event.type === 'customer.subscription.deleted' ||
    event.type === 'invoice.payment_failed' ||
    event.type === 'charge.refunded'
  ) {
    const obj = event.data && event.data.object ? event.data.object : {};
    const email = (obj.metadata && obj.metadata.userEmail) || obj.customer_email || obj.receipt_email || '';
    const eventId = event.id;
    const customerId = obj.customer || null;

    if (isDbConnected()) {
      if (await ProcessedPayment.exists({ paymentId: eventId })) {
        return res.json({ received: true, alreadyProcessed: true });
      }

      const filter = email ? { email: email.toLowerCase().trim() } : customerId ? { stripeCustomerId: customerId } : null;
      // Downgrade first (idempotent), then record the event. Previously the record was written first
      // with a `source` value the schema enum rejected, so this always threw and never downgraded.
      if (filter) {
        await User.findOneAndUpdate(filter, { isPro: false, plan: 'Free', planExpiresAt: null });
      }
      try {
        await ProcessedPayment.create({
          paymentId: eventId,
          email: (email || customerId || 'unknown').toLowerCase().trim(),
          plan: 'Free',
          amount: -(obj.amount_refunded || obj.amount_due || 0),
          source: 'webhook',
          eventType: event.type
        });
      } catch (err) {
        if (!(err && err.code === 11000)) throw err; // a concurrent delivery already recorded it
      }

      if (filter) {
        recordAuditLog({
          workspaceId: email || customerId,
          actorEmail: email || 'stripe_webhook',
          action: `billing.${event.type}`,
          targetType: 'subscription',
          targetId: eventId,
          ip: req.ip
        });
      }
    }
  }

  res.json({ received: true });
});

module.exports = router;
