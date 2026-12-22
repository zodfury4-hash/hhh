// Billing, Entitlements, QR Canvas & Stripe Checkout Module
import { $, $$, toast, setProStatus } from './state.js';

let session = null;
export function getActiveSession() { return session; }
export function setActiveSession(s) { session = s; }

export const store = {
  get(k, d) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v ?? d;
    } catch (_e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (_e) {}
  }
};

export const sessionStore = {
  get(k, d) {
    try {
      const v = JSON.parse(sessionStorage.getItem(k));
      return v ?? d;
    } catch (_e) {
      return d;
    }
  },
  set(k, v) {
    try {
      if (v === null) {
        sessionStorage.removeItem(k);
        localStorage.removeItem(k);
      } else {
        sessionStorage.setItem(k, JSON.stringify(v));
      }
    } catch (_e) {}
  }
};

export function clearStoredSession() {
  try {
    sessionStorage.removeItem('hea_session');
    localStorage.removeItem('hea_session');
    sessionStorage.removeItem('hea_token');
    localStorage.removeItem('hea_token');
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    localStorage.removeItem('hea_qrs');
    localStorage.removeItem('hea_bios');
    localStorage.removeItem('hea_custom_domain');
  } catch (_e) {}
}

export function isJwtExpired(token) {
  try {
    if (!token || typeof token !== 'string') return true;
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    let b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const payload = JSON.parse(atob(b64));
    if (!payload || (payload.exp && Date.now() >= payload.exp * 1000)) return true;
    return false;
  } catch (_e) {
    return true;
  }
}

export function getVerifiedSession() {
  try {
    const raw = sessionStorage.getItem('hea_session') || localStorage.getItem('hea_session');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const token =
      (parsed && parsed.token) || sessionStorage.getItem('hea_token') || localStorage.getItem('hea_token') || '';
    if (
      !parsed ||
      !parsed.isVerified ||
      !parsed.email ||
      parsed.email === 'john@example.com' ||
      !token ||
      isJwtExpired(token)
    ) {
      clearStoredSession();
      return null;
    }
    return parsed;
  } catch (_e) {
    clearStoredSession();
    return null;
  }
}

session = getVerifiedSession();

export function isVipAdmin(userOrEmail) {
  const s = (typeof userOrEmail === 'object' && userOrEmail) || session || getVerifiedSession();
  if (!s) return false;
  return s.role === 'admin' || !!s.isAdmin;
}

export function isUserPro() {
  try {
    const s = session || getVerifiedSession();
    if (!s || !s.email) return false;
    if (isVipAdmin(s)) return true;
    if (
      s.isPro ||
      s.isAdmin ||
      s.plan === 'Unlimited' ||
      s.plan === 'Core PRO' ||
      s.plan === 'pro' ||
      s.plan === 'enterprise'
    ) {
      return true;
    }
    return false;
  } catch (_e) {
    return false;
  }
}

window.isUserPro = isUserPro;

export function canCreateLinkOrQr() {
  if (isUserPro()) return { allowed: true };
  if (
    typeof window !== 'undefined' &&
    window.location &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return { allowed: true };
  }
  const freeCreations = parseInt(localStorage.getItem('hea_free_creations') || '0', 10);
  if (freeCreations >= 100) {
    return {
      allowed: false,
      count: freeCreations,
      message: 'Free plan limit reached. Upgrade to Pro for unlimited creation!'
    };
  }
  return { allowed: true, count: freeCreations, remaining: 100 - freeCreations };
}

window.canCreateLinkOrQr = canCreateLinkOrQr;

export function recordFreeCreation() {
  if (isUserPro()) return;
  const current = parseInt(localStorage.getItem('hea_free_creations') || '0', 10);
  const next = current + 1;
  localStorage.setItem('hea_free_creations', next.toString());
  if (next >= 100) {
    setTimeout(() => {
      toast('Free limit reached. Upgrade to Pro for unlimited creation!');
      if (typeof window.openCheckoutModal === 'function') {
        window.openCheckoutModal('pro');
      }
    }, 1500);
  }
}

window.recordFreeCreation = recordFreeCreation;

export function canChatWithAssist() {
  if (isUserPro()) return { allowed: true };
  const count = parseInt(localStorage.getItem('hea_free_chat_count') || '0', 10);
  if (count >= 5) {
    return {
      allowed: false,
      count,
      message: 'Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!'
    };
  }
  return { allowed: true, count };
}

window.canChatWithAssist = canChatWithAssist;

export function recordFreeChat() {
  if (isUserPro()) return;
  const count = parseInt(localStorage.getItem('hea_free_chat_count') || '0', 10);
  const next = count + 1;
  localStorage.setItem('hea_free_chat_count', next.toString());
  if (next >= 5) {
    setTimeout(() => {
      if (typeof window.openCheckoutModal === 'function') {
        window.openCheckoutModal('pro');
      }
    }, 1200);
  }
}

window.recordFreeChat = recordFreeChat;

export function drawQR(cv, text, fg = '#0e1a33', bg = '#ffffff', px = 256) {
  if (typeof qrcode !== 'function' || !cv) return;
  const q = qrcode(0, 'M');
  q.addData(text);
  q.make();
  const n = q.getModuleCount();
  const m = 2;
  const c = px / (n + 2 * m);
  cv.width = cv.height = px;
  const x = cv.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, px, px);
  x.fillStyle = fg;
  for (let r = 0; r < n; r++) {
    for (let k = 0; k < n; k++) {
      if (q.isDark(r, k)) {
        x.fillRect(Math.floor((m + k) * c), Math.floor((m + r) * c), Math.ceil(c), Math.ceil(c));
      }
    }
  }
}

/* =========================================================
   PRO / ENTERPRISE CHECKOUT MODAL
   ========================================================= */

export function lockModalScroll() {
  document.body.classList.add('modal-scroll-lock');
  document.documentElement.classList.add('modal-scroll-lock');
}

export function unlockModalScroll() {
  document.body.classList.remove('modal-scroll-lock');
  document.documentElement.classList.remove('modal-scroll-lock');
}

window.lockModalScroll = lockModalScroll;
window.unlockModalScroll = unlockModalScroll;

let checkoutBillingCycle = 'monthly';
let checkoutCurrency = 'PKR';
let selectedCheckoutPlan = 'pro';
let plansCache = null;
const initialLocationHash = (typeof window !== 'undefined' && window.location && window.location.hash) || '';

const USD_FALLBACK = {
  free: { monthly: '$0', annual: '$0' },
  pro: { monthly: '$9', annual: '$90' }
};

const fmtMoney = (amount, currency) => {
  const sym = String(currency || 'PKR').toUpperCase() === 'PKR' ? 'Rs ' : `${String(currency).toUpperCase()} `;
  return sym + Number(amount || 0).toLocaleString('en-US');
};

function authHeaders(extra = {}) {
  const s = getVerifiedSession();
  const token = (s && s.token) || localStorage.getItem('hea_token') || sessionStorage.getItem('hea_token') || '';
  return token ? { ...extra, Authorization: 'Bearer ' + token } : extra;
}

async function loadPlans() {
  if (plansCache) return plansCache;
  try {
    const r = await fetch('/api/plans');
    const d = await r.json();
    plansCache = {};
    (d.plans || []).forEach((p) => { plansCache[p.planKey] = p; });
  } catch (_e) {
    plansCache = null;
  }
  return plansCache;
}

function renderCheckoutPrices() {
  const modal = $('#checkoutModal');
  if (!modal) return;
  const annual = checkoutBillingCycle === 'annual';
  const isUsd = checkoutCurrency === 'USD';

  // Sync currency toggle UI
  const switchBtn = $('#paywallCurrencySwitch');
  const knob = $('#paywallCurrencyKnob');
  const lblPkr = $('#paywallCurPkrLabel');
  const lblUsd = $('#paywallCurUsdLabel');
  if (switchBtn) switchBtn.setAttribute('aria-checked', String(isUsd));
  if (knob) knob.classList.toggle('is-usd', isUsd);
  if (lblPkr) lblPkr.classList.toggle('is-active', !isUsd);
  if (lblUsd) lblUsd.classList.toggle('is-active', isUsd);

  // Sync monthly/annual cycle buttons
  $('#cycleMonthly')?.classList.toggle('active', !annual);
  $('#cycleAnnual')?.classList.toggle('active', annual);

  const proPlan = (plansCache && plansCache.pro) || {
    name: 'Pro Creator',
    priceMonthly: 1499,
    priceAnnual: 14990,
    currency: 'PKR'
  };

  const freePriceEl = $('#priceFree');
  if (freePriceEl) {
    freePriceEl.textContent = isUsd ? USD_FALLBACK.free.monthly : 'Rs 0';
  }

  const proPriceEl = $('#pricePro');
  if (proPriceEl) {
    if (isUsd) {
      proPriceEl.textContent = annual ? USD_FALLBACK.pro.annual : USD_FALLBACK.pro.monthly;
    } else {
      const amt = annual ? proPlan.priceAnnual : proPlan.priceMonthly;
      proPriceEl.textContent = fmtMoney(amt, proPlan.currency || 'PKR');
    }
  }

  const periodProEl = $('#periodPro');
  if (periodProEl) {
    periodProEl.textContent = annual ? '/ per year' : '/ per month';
  }

  const entPriceEl = $('#priceEnterprise');
  if (entPriceEl) {
    entPriceEl.textContent = 'Custom';
  }

  let bestSave = 17;
  if (proPlan.priceMonthly > 0 && proPlan.priceAnnual > 0) {
    bestSave = Math.max(0, Math.round((1 - proPlan.priceAnnual / (proPlan.priceMonthly * 12)) * 100));
  }
  const badge = $('#annualSaveBadge');
  if (badge) badge.textContent = bestSave > 0 ? `Save ${bestSave}%` : '';

  // Sync Free vs Pro button state for current user
  const proActive = isUserPro() || !!(window.state && window.state.appUser && window.state.appUser.isPro);
  const freeBtn = $('#btnPaywallFree');
  const freeLbl = $('#btnPaywallFreeLabel');
  const proBtn = $('#btnStripeCheckout');
  const proLbl = $('#btnStripeCheckoutLabel');

  if (freeBtn && freeLbl) {
    freeBtn.disabled = true;
    freeLbl.textContent = proActive ? 'Included in Pro' : 'Current Plan';
  }
  if (proBtn && proLbl) {
    if (proActive) {
      proLbl.textContent = annual ? 'Extend Pro (1 Year)' : 'Extend Pro (1 Month)';
    } else {
      proLbl.textContent = annual ? 'Upgrade to Pro (Annual)' : 'Upgrade to Pro';
    }
  }

  const summary = $('#checkoutSummary');
  if (summary) {
    const pkrAmount = fmtMoney(annual ? proPlan.priceAnnual : proPlan.priceMonthly, proPlan.currency || 'PKR');
    const usdNote = isUsd ? ` (charged in PKR: ${pkrAmount})` : '';
    summary.textContent = `Pro Plan: ${isUsd ? (annual ? USD_FALLBACK.pro.annual : USD_FALLBACK.pro.monthly) : pkrAmount}${usdNote} — one-time payment for ${annual ? '1 full year' : '1 month'} of access.`;
  }
}

export function openCheckoutModal(plan = 'pro') {
  const normalized = (plan || 'pro').toLowerCase();
  selectedCheckoutPlan = ['pro', 'business', 'agency', 'enterprise'].includes(normalized) ? normalized : 'pro';
  const modal = $('#checkoutModal');
  if (!modal) return;

  $$('input[name="checkoutPlan"]', modal).forEach((r) => {
    r.checked = r.value === selectedCheckoutPlan;
  });
  const sandboxBtn = $('#btnSandboxPay');
  if (sandboxBtn) sandboxBtn.hidden = true;
  const notice = $('#paywallStatusNotice');
  if (notice) notice.hidden = true;

  modal.removeAttribute('hidden');
  modal.hidden = false;
  // !important inline beats any stylesheet rule, including an old cached dashboard.css.
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.setProperty('opacity', '1', 'important');
  modal.style.setProperty('pointer-events', 'auto', 'important');
  lockModalScroll();
  renderCheckoutPrices();
  loadPlans().then(renderCheckoutPrices);
}

export function closeCheckoutModal() {
  const modal = $('#checkoutModal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('hidden', '');
  modal.style.removeProperty('display');
  modal.style.removeProperty('opacity');
  modal.style.removeProperty('pointer-events');
  unlockModalScroll();
}

window.openCheckoutModal = openCheckoutModal;
window.closeCheckoutModal = closeCheckoutModal;

/** Store the upgraded plan locally, refresh the token so the server sees it, update the UI. */
async function finishUpgrade(d) {
  try {
    const r = await fetch('/api/auth/refresh', { method: 'POST', headers: authHeaders() });
    const fresh = r.ok ? await r.json() : null;
    const s = getVerifiedSession() || {};
    const next = { ...s, ...(fresh && fresh.user ? fresh.user : {}), isPro: true, plan: d.plan, isVerified: true };
    if (fresh && fresh.token) {
      next.token = fresh.token;
      localStorage.setItem('hea_token', fresh.token);
      sessionStorage.setItem('hea_token', fresh.token);
    }
    store.set('hea_session', next);
    sessionStore.set('hea_session', next);
  } catch (_e) {}
  try {
    window.state && window.state.appUser && Object.assign(window.state.appUser, { isPro: true, plan: d.plan });
  } catch (_e) {}
  setProStatus(d.plan);
  const until = d.planExpiresAt ? ` until ${new Date(d.planExpiresAt).toLocaleDateString()}` : '';
  toast(`Payment confirmed — ${d.plan} is active${until}.`);
}

export function setupCheckoutModal() {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn');
    if (trigger) {
      e.preventDefault();
      e.stopPropagation();
      openCheckoutModal('pro');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn');
    if (trigger) {
      e.preventDefault();
      openCheckoutModal('pro');
    }
  });

  const modal = $('#checkoutModal');
  if (!modal) return;

  $('#checkoutCloseBtn')?.addEventListener('click', closeCheckoutModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCheckoutModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeCheckoutModal();
  });
  modal.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
  modal.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

  const currencySwitch = $('#paywallCurrencySwitch');
  const lblPkr = $('#paywallCurPkrLabel');
  const lblUsd = $('#paywallCurUsdLabel');
  currencySwitch?.addEventListener('click', () => {
    checkoutCurrency = checkoutCurrency === 'PKR' ? 'USD' : 'PKR';
    renderCheckoutPrices();
  });
  lblPkr?.addEventListener('click', () => {
    checkoutCurrency = 'PKR';
    renderCheckoutPrices();
  });
  lblUsd?.addEventListener('click', () => {
    checkoutCurrency = 'USD';
    renderCheckoutPrices();
  });

  const btnMonthly = $('#cycleMonthly');
  const btnAnnual = $('#cycleAnnual');
  btnMonthly?.addEventListener('click', () => {
    checkoutBillingCycle = 'monthly';
    renderCheckoutPrices();
  });
  btnAnnual?.addEventListener('click', () => {
    checkoutBillingCycle = 'annual';
    renderCheckoutPrices();
  });

  const btnStripe = $('#btnStripeCheckout');
  btnStripe?.addEventListener('click', async () => {
    const origHtml = btnStripe.innerHTML;
    btnStripe.disabled = true;
    btnStripe.innerHTML = '<span><i class="hi hi-hourglass" aria-hidden="true"></i> Opening secure payment…</span>';
    const notice = $('#paywallStatusNotice');
    if (notice) notice.hidden = true;
    try {
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ plan: selectedCheckoutPlan || 'pro', billingCycle: checkoutBillingCycle })
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        toast('Please log in again to upgrade.');
        return;
      }
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      if (data.demoMode) {
        const sb = $('#btnSandboxPay');
        if (sb) sb.hidden = false;
        toast(data.message || 'Sandbox mode ready — click Simulate payment below to complete upgrade.');
        return;
      }
      if (res.status === 503 || data.code === 'STRIPE_NOT_CONFIGURED') {
        if (notice) {
          const txt = $('#paywallStatusText');
          if (txt) {
            txt.textContent = 'Live card checkout is being activated on this server. Contact our billing team below for instant Pro plan activation.';
          }
          notice.hidden = false;
        }
      }
      toast(data.message || data.error || 'Unable to open payment. Please try again.');
    } catch (_err) {
      toast('Connection error. Please try again.');
    } finally {
      btnStripe.disabled = false;
      btnStripe.innerHTML = origHtml;
    }
  });

  // Test servers without Stripe keys: complete the upgrade without a real charge.
  $('#btnSandboxPay')?.addEventListener('click', async () => {
    const id = `sandbox_${Date.now().toString(36)}`;
    const r = await fetch(`/api/stripe/verify-session/${id}?plan=${encodeURIComponent(selectedCheckoutPlan)}&cycle=${checkoutBillingCycle}`, { headers: authHeaders() });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.verified) {
      toast(d.error || 'Sandbox upgrade failed');
      return;
    }
    closeCheckoutModal();
    await finishUpgrade(d);
  });

  const checkStripeSuccessCallback = async () => {
    const currentHash = window.location.hash || '';
    const hash = currentHash.includes('checkout-success') ? currentHash : initialLocationHash;
    if (!hash.includes('checkout-success')) return;
    const sessionId = new URLSearchParams(hash.split('?')[1] || '').get('session_id');
    if (!sessionId) return;
    try {
      const res = await fetch(`/api/stripe/verify-session/${encodeURIComponent(sessionId)}`, { headers: authHeaders() });
      const d = await res.json().catch(() => ({}));
      if (res.ok && d.verified) {
        await finishUpgrade(d);
      } else {
        toast(d.error || 'We could not confirm the payment yet. Refresh in a minute or contact support.');
      }
    } catch (_e) {
      toast('Could not confirm the payment. Refresh the page to try again.');
    }
    if ((window.location.hash || '').includes('checkout-success')) {
      window.location.hash = '#dashboard';
    }
  };

  setTimeout(checkStripeSuccessCallback, 150);
}
