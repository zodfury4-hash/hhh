import {
  $, $$, state, getAuthToken, handleUnauthorizedSession, escapeHtml, toast, copy
} from './state.js';

export function updateDrawerForTab(tab) {
  const drawerEl = $('#appAssistDrawer');
  const drawerAi = $('#drawerAiContent');
  const drawerSettings = $('#drawerSettingsContent');
  const drawerForm = $('#drawerChatForm');
  const drawerTitle = $('#drawerTitle');
  const drawerClose = $('#drawerCloseBtn');

  // Drag handle touch dismiss for mobile bottom sheet (< 768px)
  const dragHandle = $('.drawer-drag-handle');
  if (dragHandle && drawerEl && !dragHandle._bound) {
    dragHandle._bound = true;
    let startY = 0;
    dragHandle.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
    }, { passive: true });
    dragHandle.addEventListener('touchmove', (e) => {
      const deltaY = e.touches[0].clientY - startY;
      if (deltaY > 60) {
        drawerEl.hidden = true;
        document.body.style.overflow = '';
      }
    }, { passive: true });
  }

  if (tab === 'settings') {
    if (drawerAi) drawerAi.hidden = true;
    if (drawerForm) drawerForm.style.display = 'none';
    if (drawerSettings) drawerSettings.hidden = true;
    if (drawerEl) drawerEl.hidden = true; // Settings has clean 2-column in-page layout
  } else if (tab === 'notifications') {
    if (drawerAi) drawerAi.hidden = true;
    if (drawerForm) drawerForm.style.display = 'none';
    if (drawerSettings) drawerSettings.hidden = true;
    if (drawerEl) {
      drawerEl.hidden = true;
      document.body.style.overflow = '';
    }
  } else if (tab === 'assist') {
    if (drawerAi) drawerAi.hidden = true;
    if (drawerForm) drawerForm.style.display = 'none';
    if (drawerSettings) drawerSettings.hidden = true;
    if (drawerEl) {
      drawerEl.hidden = true;
      document.body.style.overflow = '';
    }
  } else {
    if (drawerAi) drawerAi.hidden = false;
    if (drawerForm) drawerForm.style.display = '';
    if (drawerSettings) drawerSettings.hidden = true;
    if (drawerTitle) drawerTitle.innerHTML = '<span>✨</span> HEA Assist';
    if (drawerClose) drawerClose.style.display = '';
    if (drawerEl) {
      drawerEl.hidden = true;
      document.body.style.overflow = '';
    }
  }
}

export function bindSettingsNavEvents() {
  const links = $$('#drawerSettingsContent .settings-subsidebar-link');
  links.forEach(link => {
    link.onclick = (e) => {
      const nav = link.dataset.nav;
      if (nav === 'integrations' || nav === 'billing') {
        return;
      }
      e.preventDefault();

      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const map = {
        'profile': 'setSectionProfile',
        'account-details': 'setSectionAccountDetails',
        'billing': 'setSectionBilling',
        'users': 'setSectionUsers',
        'groups': 'setSectionUsers',
        'sso': 'setSectionSso',
        'discovery': 'setSectionSso',
        'deeplinks': 'setSectionDeepLinks'
      };

      const targetId = map[nav] || 'setSectionProfile';
      const targetEl = document.getElementById(targetId);
      const pane = document.getElementById('appMainPane');
      if (targetEl && pane) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };
  });
}

/* ======================================================================
   SETTINGS PAGE — every control is backed by a real API (/api/account/*,
   /api/auth/*, /api/workspaces/*). Data refreshes every 30s while open.
   ====================================================================== */

const SETTINGS_REFRESH_MS = 30000;
const LANGUAGE_LABELS = { auto: 'Automatic (browser)', en: 'English', ur: 'اردو (Urdu)', ar: 'العربية (Arabic)' };
const RTL = new Set(['ur', 'ar']);
const PLAN_ORDER = ['free', 'pro', 'business', 'agency', 'enterprise'];
const USAGE_ROWS = [
  ['links', 'Short links'],
  ['qrCodes', 'QR codes'],
  ['bioPages', 'Bio pages'],
  ['customDomains', 'Custom domains'],
  ['apiKeys', 'API keys']
];

const S = {
  overview: null,
  sessions: [],
  workspaces: [],
  wsId: null,
  wsDetail: null,
  pendingSecret: null,
  timer: null
};

/** Apply the saved language to the dashboard document (lang + text direction). */
export function applyLanguagePreference(lang) {
  const chosen = !lang || lang === 'auto' ? (navigator.language || 'en').split('-')[0] : lang;
  document.documentElement.lang = chosen;
  document.documentElement.dir = RTL.has(chosen) ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('hea_language', lang || 'auto');
  } catch (_e) {}
}

async function api(method, path, body) {
  const token = getAuthToken();
  if (!token) {
    handleUnauthorizedSession();
    return { ok: false, status: 401, data: {} };
  }
  const headers = { Authorization: 'Bearer ' + token };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  let res;
  try {
    res = await fetch(path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  } catch (_e) {
    return { ok: false, status: 0, data: { error: 'Unable to reach the server. Check your connection.' } };
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !path.startsWith('/api/auth/change-password')) {
    toast('Your session ended. Please log in again.');
    setTimeout(handleUnauthorizedSession, 900);
  }
  return { ok: res.ok, status: res.status, data };
}

const errText = (r, fallback) => (r.data && (r.data.error?.message || r.data.error || r.data.message)) || fallback;

/** Persist a new token/user returned by the server (password change, email change, etc.). */
function storeAuth(token, user) {
  try {
    const raw = sessionStorage.getItem('hea_session') || localStorage.getItem('hea_session');
    const cur = raw ? JSON.parse(raw) : {};
    const next = { ...cur, ...(user || {}), isVerified: true };
    if (token) {
      next.token = token;
      localStorage.setItem('hea_token', token);
      sessionStorage.setItem('hea_token', token);
    }
    localStorage.setItem('hea_session', JSON.stringify(next));
    sessionStorage.setItem('hea_session', JSON.stringify(next));
  } catch (_e) {}
  if (user) {
    if (user.name) state.appUser.name = user.name;
    if (user.email) state.appUser.email = user.email;
    const sName = $('#sidebarUserName');
    if (sName && user.name) sName.textContent = user.name;
    const topAv = $('#topbarAvatar');
    if (topAv && user.name) topAv.textContent = user.name.split(' ').map((x) => x[0]).join('').slice(0, 2).toUpperCase();
  }
}

function fmtDate(d, withTime = false) {
  if (!d) return '—';
  const dt = new Date(d);
  if (isNaN(dt)) return '—';
  return withTime
    ? dt.toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function timeAgo(d) {
  if (!d) return '';
  const s = Math.max(0, Math.round((Date.now() - new Date(d).getTime()) / 1000));
  if (s < 90) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} days ago`;
}

function setBusy(btn, busy, label) {
  if (!btn) return;
  if (busy) {
    btn.dataset.label = btn.textContent;
    btn.textContent = label || 'Saving…';
    btn.disabled = true;
  } else {
    btn.textContent = btn.dataset.label || btn.textContent;
    btn.disabled = false;
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const H3 = 'font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;';
const SUB = 'color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;';
const CARD = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;';
const NOTE = 'font-size:12px;color:#64748b;margin-top:6px;';
const DANGER_BTN = 'background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;';
const INPUT = 'width:100%;max-width:360px;';

function sectionShell() {
  return `
    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Settings &amp; Workspace</h2>
          <span class="view-header-badge" style="background:rgba(100,116,139,0.1);color:#475569;border:1px solid rgba(100,116,139,0.25);"><span>⚙️</span> Account</span>
        </div>
        <p class="view-subtitle">Manage your profile, security, team, plan and personal data. Changes save instantly.</p>
      </div>
      <div class="header-actions-col">
        <div id="setPlanPill" class="assist-status-pill" style="background:rgba(100,116,139,0.1);color:#475569;border-color:rgba(100,116,139,0.3);">Loading plan…</div>
      </div>
    </div>
    <div class="settings-layout-wrap">
      <aside class="settings-subnav-aside">
        <div class="settings-nav-group">
          <div class="settings-nav-group-title">PERSONAL</div>
          <button type="button" class="settings-nav-btn active" data-target="setSectionProfile"><span>Profile</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionSecurity"><span>Security &amp; 2FA</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionSessions"><span>Active sessions</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionEmails"><span>Email &amp; notifications</span></button>
          <button type="button" class="settings-nav-btn" data-nav-tab="integrations"><span>Integrations</span></button>
        </div>
        <div class="settings-nav-group">
          <div class="settings-nav-group-title">WORKSPACE &amp; ACCOUNT</div>
          <button type="button" class="settings-nav-btn" data-target="setSectionAccountDetails"><span>Account details</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionBilling"><span>Plan &amp; usage</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionUsers"><span>Users &amp; team</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionAuditLogs"><span>Audit logs</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionSso"><span>SSO &amp; deep links</span></button>
          <button type="button" class="settings-nav-btn" data-target="setSectionPrivacy"><span>Privacy &amp; data</span></button>
        </div>
      </aside>

      <div class="settings-content-main">
        <div class="settings-mobile-tabs" id="settingsMobileTabs">
          ${[
            ['setSectionProfile', 'Profile'], ['setSectionSecurity', 'Security'], ['setSectionSessions', 'Sessions'],
            ['setSectionEmails', 'Emails'], ['setSectionAccountDetails', 'Account'], ['setSectionBilling', 'Plan'],
            ['setSectionUsers', 'Team'], ['setSectionAuditLogs', 'Audit'], ['setSectionPrivacy', 'Privacy']
          ].map(([t, l], i) => `<button class="settings-m-tab${i === 0 ? ' active' : ''}" data-target="${t}">${l}</button>`).join('')}
        </div>

        <div class="settings-main-panel settings-center-card">
          <div id="setSectionProfile" class="settings-content-section">
            <h2 style="font-size:30px;font-weight:800;color:#0070f3;margin:0 0 16px;">Profile</h2>
            <div class="create-link-field">
              <label for="setDisplayName">Display name</label>
              <input type="text" id="setDisplayName" maxlength="80" value="${escapeHtml(state.appUser.name || '')}" style="${INPUT}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${NOTE}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(LANGUAGE_LABELS).map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
              </select>
            </div>
            <button type="button" class="sso-btn" id="btnSaveLanguage" style="width:auto;padding:8px 18px;margin-bottom:12px;">Update language</button>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSecurity" class="settings-content-section">
            <h3 style="${H3}">Security &amp; authentication</h3>
            <div id="setPasswordBlock"></div>
            <div class="settings-section-divider"></div>
            <h3 style="${H3}">Two-factor authentication</h3>
            <p style="${SUB}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${NOTE}">Loading…</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${H3}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${SUB}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${NOTE}">Loading sessions…</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${H3}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${NOTE}">Loading…</div></div>
            <div class="settings-section-divider"></div>
            <h3 style="${H3}">Email notifications</h3>
            <div id="setMailWarning"></div>
            <div id="setEmailPrefs"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAccountDetails" class="settings-content-section">
            <h3 style="${H3}">Account details</h3>
            <div id="setAccountDetails" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionBilling" class="settings-content-section">
            <h3 style="${H3}">Plan &amp; usage</h3>
            <div id="setBillingBlock"><div style="${NOTE}">Loading usage…</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${H3}">Users &amp; team</h3>
            <p style="${SUB}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${NOTE}">Loading workspaces…</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${H3}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;">📥 Export CSV</button>
            </div>
            <p style="${SUB}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${CARD}"><div style="${NOTE}">Loading…</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${H3}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${H3}">Download your data (SAR)</h3>
            <p style="${SUB}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, domains, analytics, sessions, API key metadata and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${H3}color:#b91c1c;">Delete account</h3>
            <p style="${SUB}">Permanently deletes your account and every link, QR code, bio page, domain, API key and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account…</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ---------------------------- renderers ---------------------------- */

function renderPlanPill() {
  const el = $('#setPlanPill');
  const ov = S.overview;
  if (!el || !ov) return;
  const free = ov.entitlements.planKey === 'free' && !ov.user.isAdmin;
  el.innerHTML = ov.user.isAdmin ? '<span>🛡️</span> Admin · Unlimited' : `<span>${free ? '🌱' : '👑'}</span> ${escapeHtml(ov.entitlements.name)} plan`;
  el.style.background = free ? 'rgba(100,116,139,0.1)' : 'rgba(245,158,11,0.1)';
  el.style.color = free ? '#475569' : '#b45309';
}

function renderProfile() {
  const ov = S.overview;
  if (!ov) return;
  const nameEl = $('#setDisplayName');
  if (nameEl && document.activeElement !== nameEl) nameEl.value = ov.user.name || '';
  const langEl = $('#setLanguage');
  if (langEl && document.activeElement !== langEl) langEl.value = ov.user.language || 'auto';
}

function renderPasswordBlock() {
  const el = $('#setPasswordBlock');
  const ov = S.overview;
  if (!el || !ov) return;
  if (el.dataset.rendered === String(ov.user.hasPassword)) return;
  el.dataset.rendered = String(ov.user.hasPassword);
  if (!ov.user.hasPassword) {
    const providers = ov.user.authProviders.filter((p) => p !== 'password').map((p) => p[0].toUpperCase() + p.slice(1)).join(' / ') || 'social sign-in';
    el.innerHTML = `<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${CARD}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${escapeHtml(providers)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${escapeHtml(ov.user.email)}.</div>`;
    return;
  }
  const changed = ov.security.passwordChangedAt ? `Last changed ${fmtDate(ov.security.passwordChangedAt)}.` : '';
  el.innerHTML = `
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${changed}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${INPUT}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${INPUT}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${INPUT}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`;
  $('#btnUpdatePass').onclick = changePassword;
}

function render2fa() {
  const el = $('#set2faBlock');
  const ov = S.overview;
  if (!el || !ov) return;
  if (el.dataset.mode === 'setup' || el.dataset.mode === 'codes') return; // don't clobber an in-progress flow
  if (ov.security.twoFactorEnabled) {
    const left = ov.security.recoveryCodesRemaining;
    el.dataset.mode = 'on';
    el.innerHTML = `
      <div style="${CARD}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">✓ Two-factor authentication is on</div>
          <div style="${NOTE}">${left} of 8 recovery codes left${left <= 2 ? ' — <b style="color:#b45309;">generate new ones soon</b>' : ''}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${ov.user.hasPassword ? '' : 'hidden'}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${DANGER_BTN}padding:9px 16px;">Turn off 2FA</button>
      </div>`;
    $('#btn2faNewCodes').onclick = regenerateRecoveryCodes;
    $('#btn2faDisable').onclick = disable2fa;
  } else {
    el.dataset.mode = 'off';
    el.innerHTML = `
      <div style="${CARD}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${NOTE}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`;
    $('#btn2faSetup').onclick = start2faSetup;
  }
}

function renderSessions() {
  const el = $('#setSessionsList');
  if (!el) return;
  if (!S.sessions.length) {
    el.innerHTML = `<div style="${NOTE}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;
    return;
  }
  const icon = (t) => (t === 'mobile' ? '📱' : t === 'tablet' ? '📲' : '💻');
  const reasonText = {
    signed_out: 'Signed out', revoked_by_user: 'Signed out from Settings', signed_out_elsewhere: 'Signed out from another device',
    password_changed: 'Ended by password change', password_reset: 'Ended by password reset', email_changed: 'Ended by email change'
  };
  const active = S.sessions.filter((s) => !s.revokedAt);
  const ended = S.sessions.filter((s) => s.revokedAt).slice(0, 5);
  const row = (s) => {
    const where = [s.city, s.country].filter(Boolean).join(', ') || 'Location unknown';
    const right = s.revokedAt
      ? `<span style="font-size:12px;color:#94a3b8;">${escapeHtml(reasonText[s.revokedReason] || 'Ended')} · ${timeAgo(s.revokedAt)}</span>`
      : s.current
        ? '<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>'
        : `<button type="button" class="btn-revoke-session" data-sid="${escapeHtml(s.sid)}" style="${DANGER_BTN}">Sign out</button>`;
    return `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${s.revokedAt ? 'opacity:.6;' : ''}">
      <div style="display:flex;gap:10px;align-items:center;">
        <div style="font-size:20px;">${icon(s.deviceType)}</div>
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${escapeHtml(s.browser || 'Browser')} on ${escapeHtml(s.os || 'Unknown OS')}</div>
          <div style="font-size:12px;color:#64748b;">${escapeHtml(where)} · signed in ${fmtDate(s.createdAt, true)} via ${escapeHtml((s.method || 'password').replace('_', ' '))}${s.revokedAt ? '' : ` · active ${timeAgo(s.lastSeenAt)}`}</div></div>
      </div>${right}</div>`;
  };
  el.innerHTML =
    active.map(row).join('') +
    (ended.length ? `<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${ended.map(row).join('')}` : '');
  el.querySelectorAll('.btn-revoke-session').forEach((b) => (b.onclick = () => revokeSession(b.dataset.sid, b)));
  const others = active.filter((s) => !s.current).length;
  const btn = $('#btnRevokeOthers');
  if (btn) btn.disabled = others === 0;
}

function renderEmailBlock() {
  const el = $('#setEmailBlock');
  const ov = S.overview;
  if (!el || !ov) return;
  if (el.dataset.mode === 'editing') return;
  const u = ov.user;
  const needsCode = ov.security.twoFactorEnabled;
  let html = `
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td><b>${escapeHtml(u.email)}</b></td><td><span style="color:#10b981;font-size:13px;font-weight:700;">${u.isVerified ? '✓ Verified' : 'Unverified'}</span></td><td style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;
  if (u.pendingEmail) {
    html += `<div style="${CARD}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${escapeHtml(u.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`;
  } else {
    html += `<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${CARD}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${INPUT}"></div>
        ${u.hasPassword ? `<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${INPUT}"></div>` : ''}
        ${needsCode ? `<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>` : ''}
        <div style="${NOTE}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`;
  }
  el.innerHTML = html;
  if ($('#btnStartEmail')) $('#btnStartEmail').onclick = () => { $('#setEmailForm').hidden = false; $('#btnStartEmail').hidden = true; el.dataset.mode = 'editing'; };
  if ($('#btnSendEmailCode')) $('#btnSendEmailCode').onclick = requestEmailChange;
  if ($('#btnConfirmEmail')) $('#btnConfirmEmail').onclick = confirmEmailChange;
  if ($('#btnCancelEmail')) $('#btnCancelEmail').onclick = cancelEmailChange;
}

function renderEmailPrefs() {
  const el = $('#setEmailPrefs');
  const ov = S.overview;
  if (!el || !ov) return;
  const warn = $('#setMailWarning');
  if (warn) {
    warn.innerHTML = ov.emailServiceConfigured
      ? ''
      : `<div style="${CARD}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;">⚠️ Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`;
  }
  const p = ov.user.emailPreferences;
  const items = [
    ['securityAlerts', 'Security alerts', 'New sign-ins, password, email and 2FA changes. Strongly recommended.'],
    ['linkMilestones', 'Link milestones', 'Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks.'],
    ['productUpdates', 'Product updates', 'Occasional news about new HEA Link features.']
  ];
  el.innerHTML = items
    .map(([k, label, hint]) => `
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${k}" ${p[k] ? 'checked' : ''} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${label}</span><br><span style="font-size:12px;color:#64748b;">${hint}</span></span>
      </label>`)
    .join('');
  el.querySelectorAll('.set-pref').forEach((cb) => (cb.onchange = () => savePreference(cb)));
}

function renderAccountDetails() {
  const el = $('#setAccountDetails');
  const ov = S.overview;
  if (!el || !ov) return;
  const u = ov.user;
  const methods = (u.authProviders.length ? u.authProviders : ['password']).map((p) => p[0].toUpperCase() + p.slice(1)).join(', ');
  const tile = (label, value, color = '#0b132b') => `<div style="${CARD}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${label}</div><div style="font-size:14px;font-weight:700;color:${color};margin-top:4px;word-break:break-all;">${value}</div></div>`;
  el.innerHTML = [
    tile('Account ID', escapeHtml(u.id || '—')),
    tile('Member since', fmtDate(u.createdAt)),
    tile('Sign-in methods', escapeHtml(methods)),
    tile('Plan', escapeHtml(u.isAdmin ? 'Admin (Unlimited)' : ov.entitlements.name), '#0070f3'),
    tile('Account status', u.isVerified ? 'Active · email verified' : 'Email not verified', u.isVerified ? '#10b981' : '#b45309'),
    tile('Workspaces', String(ov.usage.workspaces))
  ].join('');
}

function renderBilling() {
  const el = $('#setBillingBlock');
  const ov = S.overview;
  if (!el || !ov) return;
  const e = ov.entitlements;
  const isTop = ov.user.isAdmin || PLAN_ORDER.indexOf(e.planKey) >= PLAN_ORDER.length - 1;
  const price = e.priceMonthly ? `$${(e.priceMonthly / 100).toFixed(2)}/month` : 'Free';
  const bar = (key, label) => {
    const used = ov.usage[key] || 0;
    const limit = e[key];
    const unlimited = ov.user.isAdmin || limit === null || limit === undefined || limit < 0 || limit >= 1e6;
    const pct = unlimited || limit === 0 ? 0 : Math.min(100, Math.round((used / limit) * 100));
    const color = pct >= 90 ? '#dc2626' : pct >= 70 ? '#f59e0b' : '#0070f3';
    const right = unlimited ? `${used.toLocaleString()} · unlimited` : limit === 0 ? '<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>' : `${used.toLocaleString()} / ${limit.toLocaleString()}`;
    return `<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${label}</span><span style="font-weight:700;">${right}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${unlimited ? 0 : pct}%;background:${color};"></div></div></div>`;
  };
  el.innerHTML = `
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${escapeHtml(ov.user.isAdmin ? 'Admin (Unlimited)' : e.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${escapeHtml(price)}${ov.user.subscriptionDate ? ` · since ${fmtDate(ov.user.subscriptionDate)}` : ''} · ${ov.usage.clicksThisMonth.toLocaleString()} clicks this month · analytics kept ${e.analyticsRetentionDays} days</div></div>
      ${isTop ? '' : '<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${USAGE_ROWS.map(([k, l]) => bar(k, l)).join('')}
    <div style="${NOTE}">Usage updates live. Limits come from your plan.</div>`;
  if ($('#btnUpgradePlan')) $('#btnUpgradePlan').onclick = () => typeof window.openCheckoutModal === 'function' && window.openCheckoutModal('pro');
}

function renderSso() {
  const el = $('#setSsoBlock');
  const ov = S.overview;
  if (!el || !ov) return;
  const ssoIncluded = !!ov.entitlements.sso || ov.user.isAdmin;
  el.innerHTML = `
    <div style="${CARD}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${NOTE}">${ssoIncluded ? 'Included in your plan. SSO is connected by our team — email us your IdP metadata to set it up.' : `Not included in the ${escapeHtml(ov.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(ssoIncluded ? 'Set up SAML SSO' : 'Enterprise SSO enquiry')}&body=${encodeURIComponent('Account: ' + ov.user.email)}">${ssoIncluded ? 'Request setup' : 'Contact sales'}</a>
    </div>
    <div style="${CARD}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${NOTE}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`;
}

function renderTeam() {
  const el = $('#setTeamBlock');
  if (!el || !S.overview) return;
  const ov = S.overview;
  if (!S.workspaces.length) {
    const seats = ov.user.isAdmin ? 'unlimited' : ov.entitlements.seats;
    el.innerHTML = `
      <div style="${CARD}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${escapeHtml(ov.user.name || ov.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${escapeHtml(ov.user.email)} · personal account</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;"><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;">Create workspace</button></div>
      <div style="${NOTE}">Your ${escapeHtml(ov.user.isAdmin ? 'admin' : ov.entitlements.name)} plan includes ${seats} seat${seats === 1 ? '' : 's'} per workspace${seats === 1 ? ' — <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates' : ''}.</div>`;
    if ($('#btnCreateWs')) $('#btnCreateWs').onclick = createWorkspace;
    if ($('#lnkTeamUpgrade')) $('#lnkTeamUpgrade').onclick = (ev) => { ev.preventDefault(); window.openCheckoutModal && window.openCheckoutModal('pro'); };
    return;
  }

  const ws = S.workspaces.find((w) => String(w._id || w.id) === String(S.wsId)) || S.workspaces[0];
  const myRole = ws.userRole || (ov.user.isAdmin ? 'owner' : 'viewer');
  const canManage = myRole === 'owner' || myRole === 'admin' || ov.user.isAdmin;
  const d = S.wsDetail || { members: [], pendingInvites: [], seatUsage: null };
  const roleSel = (m) => {
    if (!canManage || m.role === 'owner' || m.userEmail === ov.user.email) return `<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${escapeHtml(m.role)}</span>`;
    return `<select class="settings-select set-role" data-uid="${escapeHtml(String(m.userId))}" style="max-width:120px;padding:4px 8px;">${['admin', 'editor', 'viewer'].map((r) => `<option value="${r}" ${m.role === r ? 'selected' : ''}>${r[0].toUpperCase() + r.slice(1)}</option>`).join('')}</select>`;
  };
  el.innerHTML = `
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${S.workspaces.map((w) => `<option value="${escapeHtml(String(w._id || w.id))}" ${String(w._id || w.id) === String(ws._id || ws.id) ? 'selected' : ''}>${escapeHtml(w.name)}</option>`).join('')}</select>
      ${d.seatUsage ? `<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${d.seatUsage.used} of ${d.seatUsage.limit} seats used</span>` : ''}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${escapeHtml(myRole)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${d.members.map((m) => `
        <div style="${CARD}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${m.status !== 'active' ? 'opacity:.6;' : ''}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${escapeHtml((m.userEmail || '?').slice(0, 2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${escapeHtml(m.userEmail)}${m.userEmail === ov.user.email ? ' <span style="font-size:11px;color:#64748b;">(you)</span>' : ''}</div>
              <div style="font-size:12px;color:#64748b;">${m.status === 'active' ? 'Active' : escapeHtml(m.status)} · joined ${fmtDate(m.joinedAt || m.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${roleSel(m)}
            ${canManage && m.role !== 'owner' && m.userEmail !== ov.user.email ? `<button type="button" class="set-remove-member" data-uid="${escapeHtml(String(m.userId))}" data-email="${escapeHtml(m.userEmail)}" style="${DANGER_BTN}">Remove</button>` : ''}</div>
        </div>`).join('')}
    </div>
    ${canManage ? `
      ${d.pendingInvites.length ? `<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${d.pendingInvites.map((i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span><b>${escapeHtml(i.email)}</b> · ${escapeHtml(i.role)} · expires ${fmtDate(i.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${escapeHtml(String(i._id || i.id))}" style="${DANGER_BTN}">Revoke</button></div>`).join('')}` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>` : `<div style="${NOTE}">Only owners and admins can invite or change members.</div>`}`;

  $('#setWsSelect').onchange = (ev) => {
    S.wsId = ev.target.value;
    try { localStorage.setItem('hea_settings_ws', S.wsId); } catch (_e) {}
    loadWorkspaceDetail();
  };
  el.querySelectorAll('.set-role').forEach((sel) => (sel.onchange = () => changeRole(sel)));
  el.querySelectorAll('.set-remove-member').forEach((b) => (b.onclick = () => removeMember(b)));
  el.querySelectorAll('.set-revoke-invite').forEach((b) => (b.onclick = () => revokeInvite(b)));
  if ($('#btnInvite')) $('#btnInvite').onclick = sendInvite;
}

/* ---------------------------- loaders ---------------------------- */

async function loadOverview() {
  const r = await api('GET', '/api/account/overview');
  if (!r.ok) {
    if (r.status !== 401) toast(errText(r, 'Could not load your settings'));
    return;
  }
  S.overview = r.data;
  storeAuth(null, { name: r.data.user.name, email: r.data.user.email, plan: r.data.user.plan, isPro: r.data.user.isPro, language: r.data.user.language });
  if (document.documentElement.lang !== (r.data.user.language === 'auto' ? (navigator.language || 'en').split('-')[0] : r.data.user.language)) applyLanguagePreference(r.data.user.language);
  renderPlanPill();
  renderProfile();
  renderPasswordBlock();
  render2fa();
  renderEmailBlock();
  renderEmailPrefs();
  renderAccountDetails();
  renderBilling();
  renderSso();
}

async function loadSessions() {
  const r = await api('GET', '/api/account/sessions');
  if (!r.ok) return;
  S.sessions = r.data.sessions || [];
  renderSessions();
}

async function loadWorkspaces() {
  const r = await api('GET', '/api/workspaces');
  S.workspaces = r.ok ? r.data.workspaces || [] : [];
  if (S.workspaces.length) {
    let saved = null;
    try { saved = localStorage.getItem('hea_settings_ws'); } catch (_e) {}
    const ids = S.workspaces.map((w) => String(w._id || w.id));
    S.wsId = ids.includes(String(S.wsId)) ? S.wsId : ids.includes(saved) ? saved : ids[0];
    await loadWorkspaceDetail();
  } else {
    S.wsDetail = null;
    renderTeam();
    renderAuditLogs(null);
  }
}

async function loadWorkspaceDetail() {
  if (!S.wsId) return;
  const r = await api('GET', `/api/workspaces/${encodeURIComponent(S.wsId)}/members`);
  S.wsDetail = r.ok ? r.data : { members: [], pendingInvites: [], seatUsage: null };
  renderTeam();
  loadAuditLogs();
}

async function loadAuditLogs() {
  if (!S.wsId) return renderAuditLogs(null);
  const r = await api('GET', `/api/workspaces/${encodeURIComponent(S.wsId)}/audit-logs?limit=20`);
  renderAuditLogs(r);
}

function renderAuditLogs(r) {
  const el = $('#auditLogsContainer');
  const btn = $('#btnExportAuditLogs');
  if (!el) return;
  if (!r) {
    el.innerHTML = `<div style="${NOTE}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`;
    if (btn) btn.disabled = true;
    return;
  }
  if (!r.ok) {
    el.innerHTML = `<div style="${NOTE}text-align:center;padding:12px 0;">${escapeHtml(errText(r, 'Audit logs are unavailable.'))}${r.status === 403 ? ' <a href="#" id="lnkAuditUpgrade">See plans</a>' : ''}</div>`;
    if ($('#lnkAuditUpgrade')) $('#lnkAuditUpgrade').onclick = (ev) => { ev.preventDefault(); window.openCheckoutModal && window.openCheckoutModal('pro'); };
    if (btn) btn.disabled = true;
    return;
  }
  const logs = r.data.logs || [];
  if (btn) btn.disabled = logs.length === 0;
  el.innerHTML = logs.length
    ? logs.map((l) => `<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${escapeHtml(l.actorEmail || 'system')}</b> · ${escapeHtml(String(l.action).replace(/[._]/g, ' '))} <span style="color:#64748b;">${escapeHtml(l.targetType || '')}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${fmtDate(l.createdAt, true)}</span></div>`).join('') +
      (r.data.total > logs.length ? `<div style="${NOTE}">Showing latest ${logs.length} of ${r.data.total}. Export CSV for the full page.</div>` : '')
    : `<div style="${NOTE}text-align:center;padding:12px 0;">No events yet.</div>`;
}

/* ---------------------------- actions ---------------------------- */

async function saveName() {
  const btn = $('#btnSaveName');
  const name = ($('#setDisplayName')?.value || '').trim();
  if (!name) return toast('Display name cannot be empty');
  setBusy(btn, true);
  const r = await api('POST', '/api/auth/update-profile', { name });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not update display name'));
  storeAuth(null, r.data.user);
  S.overview.user = r.data.user;
  renderAccountDetails();
  toast('Display name updated');
}

async function saveLanguage() {
  const btn = $('#btnSaveLanguage');
  const language = $('#setLanguage')?.value || 'auto';
  setBusy(btn, true);
  const r = await api('POST', '/api/auth/update-profile', { language });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not update language'));
  S.overview.user = r.data.user;
  storeAuth(null, { language });
  applyLanguagePreference(language);
  toast(`Language set to ${LANGUAGE_LABELS[language]}`);
}

async function changePassword() {
  const btn = $('#btnUpdatePass');
  const curP = $('#setCurPass')?.value || '';
  const newP = $('#setNewPass')?.value || '';
  const confP = $('#setConfPass')?.value || '';
  if (!curP || !newP) return toast('Enter your current and new password');
  if (newP.length < 8) return toast('New password must be at least 8 characters');
  if (newP !== confP) return toast('New passwords do not match');
  setBusy(btn, true, 'Updating…');
  const r = await api('POST', '/api/auth/change-password', { currentPassword: curP, newPassword: newP });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Failed to change password'));
  storeAuth(r.data.token, r.data.user);
  ['#setCurPass', '#setNewPass', '#setConfPass'].forEach((id) => { if ($(id)) $(id).value = ''; });
  const n = r.data.otherSessionsSignedOut || 0;
  toast(`Password changed${n ? ` · ${n} other device${n === 1 ? '' : 's'} signed out` : ''}`);
  refreshAll();
}

async function start2faSetup() {
  const el = $('#set2faBlock');
  const r = await api('POST', '/api/account/2fa/setup');
  if (!r.ok) return toast(errText(r, 'Could not start 2FA setup'));
  el.dataset.mode = 'setup';
  let qrSvg = '';
  try {
    const q = window.qrcode(0, 'M');
    q.addData(r.data.otpauthUri);
    q.make();
    qrSvg = q.createSvgTag(4, 8);
  } catch (_e) {}
  const pretty = r.data.secret.replace(/(.{4})/g, '$1 ').trim();
  el.innerHTML = `
    <div style="${CARD}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${qrSvg || '<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable — use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${NOTE}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${escapeHtml(pretty)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`;
  $('#btnCopySecret').onclick = () => copy(r.data.secret);
  $('#btn2faCancel').onclick = () => { el.dataset.mode = ''; render2fa(); };
  $('#btn2faEnable').onclick = async () => {
    const code = ($('#set2faEnableCode')?.value || '').trim();
    if (!/^\d{6}$/.test(code)) return toast('Enter the 6-digit code from your app');
    const btn = $('#btn2faEnable');
    setBusy(btn, true, 'Verifying…');
    const e = await api('POST', '/api/account/2fa/enable', { code });
    setBusy(btn, false);
    if (!e.ok) return toast(errText(e, 'That code did not work'));
    toast('Two-factor authentication is on');
    showRecoveryCodes(e.data.recoveryCodes);
    loadOverview();
  };
}

function showRecoveryCodes(codes) {
  const el = $('#set2faBlock');
  el.dataset.mode = 'codes';
  el.innerHTML = `
    <div style="${CARD}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${codes.map((c) => `<span>${escapeHtml(c)}</span>`).join('')}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;
  const text = `HEA Link recovery codes for ${S.overview?.user?.email || ''}\nGenerated ${new Date().toISOString()}\n\n${codes.join('\n')}\n`;
  $('#btnCopyCodes').onclick = () => copy(codes.join('\n'));
  $('#btnDownloadCodes').onclick = () => downloadBlob(new Blob([text], { type: 'text/plain' }), 'hea-link-recovery-codes.txt');
  $('#btnCodesDone').onclick = () => { el.dataset.mode = ''; render2fa(); };
}

async function regenerateRecoveryCodes() {
  const code = ($('#set2faCode')?.value || '').trim();
  if (!/^\d{6}$/.test(code)) return toast('Enter a current 6-digit code from your app');
  const r = await api('POST', '/api/account/2fa/recovery-codes', { code });
  if (!r.ok) return toast(errText(r, 'Could not generate new codes'));
  showRecoveryCodes(r.data.recoveryCodes);
  loadOverview();
}

async function disable2fa() {
  const code = ($('#set2faCode')?.value || '').trim();
  const password = $('#set2faPass')?.value || '';
  if (!code) return toast('Enter an authenticator or recovery code');
  if (S.overview.user.hasPassword && !password) return toast('Enter your current password');
  if (!confirm('Turn off two-factor authentication? Your account will be protected by your password only.')) return;
  const r = await api('POST', '/api/account/2fa/disable', { code, password });
  if (!r.ok) return toast(errText(r, 'Could not turn off 2FA'));
  toast('Two-factor authentication turned off');
  $('#set2faBlock').dataset.mode = '';
  loadOverview();
}

async function revokeSession(sid, btn) {
  setBusy(btn, true, '…');
  const r = await api('DELETE', `/api/account/sessions/${encodeURIComponent(sid)}`);
  if (!r.ok) {
    setBusy(btn, false);
    return toast(errText(r, 'Could not sign that device out'));
  }
  toast('Device signed out');
  loadSessions();
  loadOverview();
}

async function revokeOthers() {
  if (!confirm('Sign out every other browser and device? You will stay signed in here.')) return;
  const btn = $('#btnRevokeOthers');
  setBusy(btn, true, 'Signing out…');
  const r = await api('POST', '/api/account/sessions/revoke-others');
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not sign out other sessions'));
  if (r.data.token) storeAuth(r.data.token, null);
  toast(r.data.revoked ? `Signed out ${r.data.revoked} other session${r.data.revoked === 1 ? '' : 's'}` : 'No other active sessions');
  loadSessions();
}

async function requestEmailChange() {
  const btn = $('#btnSendEmailCode');
  const newEmail = ($('#setNewEmail')?.value || '').trim();
  if (!newEmail) return toast('Enter the new email address');
  setBusy(btn, true, 'Sending…');
  const r = await api('POST', '/api/account/email/change-request', {
    newEmail,
    password: $('#setEmailPass')?.value || undefined,
    code: ($('#setEmail2fa')?.value || '').trim() || undefined
  });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not start the email change'));
  toast(`Code sent to ${r.data.pendingEmail}`);
  $('#setEmailBlock').dataset.mode = '';
  await loadOverview();
  if ($('#setEmailCode')) $('#setEmailCode').focus();
}

async function confirmEmailChange() {
  const code = ($('#setEmailCode')?.value || '').trim();
  if (!/^\d{6}$/.test(code)) return toast('Enter the 6-digit code');
  const btn = $('#btnConfirmEmail');
  setBusy(btn, true, 'Confirming…');
  const r = await api('POST', '/api/account/email/confirm', { code });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not confirm the new email'));
  storeAuth(r.data.token, r.data.user);
  toast(`Sign-in email changed to ${r.data.user.email}`);
  refreshAll();
}

async function cancelEmailChange() {
  const r = await api('DELETE', '/api/account/email/change-request');
  if (!r.ok) return toast(errText(r, 'Could not cancel'));
  toast('Email change cancelled');
  loadOverview();
}

async function savePreference(cb) {
  const key = cb.dataset.key;
  cb.disabled = true;
  const r = await api('PATCH', '/api/account/preferences', { emailPreferences: { [key]: cb.checked } });
  cb.disabled = false;
  if (!r.ok) {
    cb.checked = !cb.checked;
    return toast(errText(r, 'Could not save preference'));
  }
  S.overview.user = r.data.user;
  toast('Notification preference saved');
}

async function createWorkspace() {
  const name = ($('#setNewWsName')?.value || '').trim();
  if (!name) return toast('Enter a workspace name');
  const btn = $('#btnCreateWs');
  setBusy(btn, true, 'Creating…');
  const r = await api('POST', '/api/workspaces', { name });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not create workspace'));
  S.wsId = String(r.data.workspace?._id || r.data.workspace?.id || '');
  toast('Workspace created');
  loadWorkspaces();
  loadOverview();
}

async function sendInvite() {
  const email = ($('#setInviteEmail')?.value || '').trim();
  const role = $('#setInviteRole')?.value || 'viewer';
  if (!email) return toast('Enter an email address to invite');
  const btn = $('#btnInvite');
  setBusy(btn, true, 'Sending…');
  const r = await api('POST', `/api/workspaces/${encodeURIComponent(S.wsId)}/invites`, { email, role });
  setBusy(btn, false);
  if (!r.ok) return toast(errText(r, 'Could not send the invite'));
  toast(`Invite sent to ${email}`);
  loadWorkspaceDetail();
}

async function changeRole(sel) {
  const prev = (S.wsDetail.members.find((m) => String(m.userId) === sel.dataset.uid) || {}).role;
  sel.disabled = true;
  const r = await api('PATCH', `/api/workspaces/${encodeURIComponent(S.wsId)}/members/${encodeURIComponent(sel.dataset.uid)}`, { role: sel.value });
  sel.disabled = false;
  if (!r.ok) {
    if (prev) sel.value = prev;
    return toast(errText(r, 'Could not change role'));
  }
  toast('Role updated');
  loadWorkspaceDetail();
}

async function removeMember(btn) {
  if (!confirm(`Remove ${btn.dataset.email} from this workspace?`)) return;
  setBusy(btn, true, '…');
  const r = await api('DELETE', `/api/workspaces/${encodeURIComponent(S.wsId)}/members/${encodeURIComponent(btn.dataset.uid)}`);
  if (!r.ok) {
    setBusy(btn, false);
    return toast(errText(r, 'Could not remove member'));
  }
  toast('Member removed');
  loadWorkspaceDetail();
}

async function revokeInvite(btn) {
  setBusy(btn, true, '…');
  const r = await api('DELETE', `/api/workspaces/${encodeURIComponent(S.wsId)}/invites/${encodeURIComponent(btn.dataset.id)}`);
  if (!r.ok) {
    setBusy(btn, false);
    return toast(errText(r, 'Could not revoke invite'));
  }
  toast('Invitation revoked');
  loadWorkspaceDetail();
}

async function exportAuditCsv() {
  if (!S.wsId) return;
  const btn = $('#btnExportAuditLogs');
  setBusy(btn, true, 'Exporting…');
  try {
    const res = await fetch(`/api/workspaces/${encodeURIComponent(S.wsId)}/audit-logs?format=csv&limit=100`, { headers: { Authorization: 'Bearer ' + getAuthToken() } });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      throw new Error(d.error?.message || d.error || 'Export failed');
    }
    downloadBlob(await res.blob(), `audit-logs-${new Date().toISOString().slice(0, 10)}.csv`);
    toast('Audit log exported');
  } catch (e) {
    toast(e.message || 'Export failed');
  } finally {
    setBusy(btn, false);
  }
}

async function exportMyData() {
  const btn = $('#btnExportData');
  setBusy(btn, true, 'Preparing…');
  try {
    const res = await fetch('/api/account/export', { headers: { Authorization: 'Bearer ' + getAuthToken() } });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      throw new Error(d.error || 'Export failed');
    }
    downloadBlob(await res.blob(), `hea-link-data-${new Date().toISOString().slice(0, 10)}.json`);
    toast('Your data export has downloaded');
  } catch (e) {
    toast(e.message || 'Export failed');
  } finally {
    setBusy(btn, false);
  }
}

function startDelete() {
  const ov = S.overview;
  if (!ov) return;
  const el = $('#setDeleteBlock');
  el.innerHTML = `
    <div style="${CARD}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${escapeHtml(ov.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${INPUT}"></div>
      ${ov.user.hasPassword ? `<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${INPUT}"></div>` : ''}
      ${ov.security.twoFactorEnabled ? `<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`;
  $('#btnCancelDelete').onclick = () => {
    el.innerHTML = '<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account…</button>';
    $('#btnStartDelete').onclick = startDelete;
  };
  $('#btnConfirmDelete').onclick = async () => {
    const btn = $('#btnConfirmDelete');
    setBusy(btn, true, 'Deleting…');
    const r = await api('DELETE', '/api/account', {
      confirmEmail: ($('#setDelEmail')?.value || '').trim(),
      password: $('#setDelPass')?.value || undefined,
      code: ($('#setDel2fa')?.value || '').trim() || undefined
    });
    setBusy(btn, false);
    if (!r.ok) return toast(errText(r, 'Could not delete the account'));
    stopSettingsRefresh();
    toast('Your account has been deleted');
    setTimeout(() => {
      try { localStorage.clear(); sessionStorage.clear(); } catch (_e) {}
      window.location.replace('/');
    }, 1200);
  };
}

/* ---------------------------- wiring ---------------------------- */

function refreshAll() {
  loadOverview();
  loadSessions();
  loadWorkspaces();
}

function stopSettingsRefresh() {
  if (S.timer) clearInterval(S.timer);
  S.timer = null;
}

function startSettingsRefresh() {
  stopSettingsRefresh();
  S.timer = setInterval(() => {
    if (!document.getElementById('setSectionProfile')) return stopSettingsRefresh(); // left the page
    if (document.hidden) return;
    loadOverview();
    loadSessions();
    if (S.wsId) loadWorkspaceDetail();
  }, SETTINGS_REFRESH_MS);
}

export function renderSettings(container) {
  updateDrawerForTab('settings');
  container.innerHTML = sectionShell();

  const scrollTo = (id) => {
    const t = document.getElementById(id);
    if (t) t.scrollIntoView({ behavior: 'auto', block: 'start' });
  };
  $$('.settings-subnav-aside .settings-nav-btn').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.navTab) return window.appShell.navigate(btn.dataset.navTab);
      $$('.settings-subnav-aside .settings-nav-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      scrollTo(btn.dataset.target);
    };
  });
  $$('#settingsMobileTabs .settings-m-tab').forEach((tab) => {
    tab.onclick = () => {
      $$('#settingsMobileTabs .settings-m-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      scrollTo(tab.dataset.target);
    };
  });

  const pane = document.getElementById('appMainPane');
  if (pane) {
    const ids = $$('.settings-content-section[id]');
    pane.onscroll = () => {
      const pos = pane.scrollTop + 140;
      let current = null;
      ids.forEach((el) => { if (el.offsetTop <= pos) current = el.id; });
      if (!current) return;
      $$('.settings-subnav-aside .settings-nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.target === current));
      $$('#settingsMobileTabs .settings-m-tab').forEach((t) => t.classList.toggle('active', t.dataset.target === current));
    };
  }

  $('#btnSaveName').onclick = saveName;
  $('#btnSaveLanguage').onclick = saveLanguage;
  $('#btnRevokeOthers').onclick = revokeOthers;
  $('#btnExportAuditLogs').onclick = exportAuditCsv;
  $('#btnExportData').onclick = exportMyData;
  $('#btnStartDelete').onclick = startDelete;

  S.wsDetail = null;
  refreshAll();
  startSettingsRefresh();
}

export async function renderApiKeys(container) {
  container.innerHTML = `
    <div class="view-header">
      <div class="header-title-col">
        <h2>API Keys</h2>
        <p class="view-subtitle">Create and revoke developer keys scoped to your signed-in account (${escapeHtml(state.appUser.email || '')}).</p>
      </div>
    </div>
    <div class="dash-white-card" style="padding:24px;margin-bottom:20px;max-width:720px;">
      <h3 style="margin:0 0 12px;font-size:16px;font-weight:700;color:#0b132b;">Create New API Key</h3>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <input id="apiKeyNameInput" type="text" class="home-shorten-input" style="flex:1;min-width:220px;" placeholder="e.g. Production Backend Key" maxlength="80">
        <button type="button" id="btnGenerateApiKey" class="auth-submit-btn" style="width:auto;margin:0;padding:10px 20px;">Generate Key</button>
      </div>
      <div id="apiKeyRawReveal" style="display:none;margin-top:14px;padding:12px 14px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;font-size:13px;color:#065f46;word-break:break-all;"></div>
    </div>
    <div class="dash-white-card" style="padding:24px;max-width:720px;">
      <h3 style="margin:0 0 12px;font-size:16px;font-weight:700;color:#0b132b;">Active Keys</h3>
      <div id="apiKeysList" style="color:#64748b;font-size:13px;">Loading API keys...</div>
    </div>
  `;

  async function loadKeys() {
    const listEl = $('#apiKeysList');
    const token = getAuthToken();
    if (!listEl || !token) return;
    try {
      const res = await fetch('/api/keys', { headers: { Authorization: 'Bearer ' + token } });
      if (res.status === 401) { handleUnauthorizedSession(); return; }
      const data = await res.json();
      const keys = Array.isArray(data.keys) ? data.keys : [];
      if (keys.length === 0) {
        listEl.innerHTML = '<div style="padding:12px 0;color:#64748b;">No API keys created yet.</div>';
        return;
      }
      listEl.innerHTML = keys.map((k) => {
        const kid = k.keyId || k._id || k.id;
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #f1f5f9;">
            <div>
              <div style="font-weight:700;color:#0b132b;">${escapeHtml(k.name || 'API Key')}</div>
              <div style="font-size:12px;color:#64748b;">Prefix: <code>${escapeHtml(k.prefix || 'hea_live_')}...</code></div>
            </div>
            <button type="button" class="btn-revoke-key" data-id="${escapeHtml(kid)}" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Revoke</button>
          </div>
        `;
      }).join('');
      listEl.querySelectorAll('.btn-revoke-key').forEach((btn) => {
        btn.onclick = async () => {
          const id = btn.dataset.id;
          const dRes = await fetch('/api/keys/' + encodeURIComponent(id), {
            method: 'DELETE',
            headers: { Authorization: 'Bearer ' + getAuthToken() }
          });
          if (dRes.ok) {
            toast('API key revoked');
            loadKeys();
          } else {
            toast('Failed to revoke API key');
          }
        };
      });
    } catch (_e) {
      listEl.innerHTML = '<div style="color:#ef4444;">Unable to load API keys.</div>';
    }
  }

  const genBtn = $('#btnGenerateApiKey');
  if (genBtn) {
    genBtn.onclick = async () => {
      const name = ($('#apiKeyNameInput')?.value || '').trim();
      if (!name) { toast('Enter a key name'); return; }
      const res = await fetch('/api/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getAuthToken() },
        body: JSON.stringify({ name })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = (data.error && data.error.message) || data.error || 'Failed to generate API key';
        toast(msg);
        if (res.status === 403) {
          const reveal = $('#apiKeyRawReveal');
          if (reveal) {
            reveal.style.display = 'block';
            reveal.style.background = '#fffbeb';
            reveal.style.borderColor = '#fde68a';
            reveal.style.color = '#92400e';
            reveal.innerHTML = `${escapeHtml(msg)} <button type="button" onclick="if(typeof window.openCheckoutModal==='function') window.openCheckoutModal('pro');" style="margin-left:8px;padding:4px 10px;border:none;border-radius:6px;background:#0070f3;color:#fff;font-weight:700;cursor:pointer;">Upgrade</button>`;
          }
        }
        return;
      }
      const reveal = $('#apiKeyRawReveal');
      if (reveal && data.rawKey) {
        reveal.style.display = 'block';
        reveal.style.background = '#ecfdf5';
        reveal.style.borderColor = '#a7f3d0';
        reveal.style.color = '#065f46';
        reveal.innerHTML = `<strong>Copy now (shown once):</strong> <code>${escapeHtml(data.rawKey)}</code>`;
      }
      if ($('#apiKeyNameInput')) $('#apiKeyNameInput').value = '';
      toast('API Key generated');
      loadKeys();
    };
  }

  loadKeys();
}
