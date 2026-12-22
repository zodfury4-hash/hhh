import {
  $, $$, state, cleanSafeStr, generateShortSlug, fetchOnlineShortUrl, normalizeLinkItem,
  getStoredLinks, getAuthToken, deleteLink, syncLinksFromServer, toast, copy, openWhatModal, escapeHtml, safeHref, withScheme
} from './state.js';
import { navigate } from './router.js';

const UPGRADE_CODES = new Set(['PLAN_LIMIT_REACHED', 'FEATURE_NOT_IN_PLAN', 'AI_QUOTA_EXCEEDED']);

/** When the server refuses an action because of the plan, open the upgrade (checkout) modal. */
export function promptUpgradeIfPlanLimit(data) {
  if (!data || !UPGRADE_CODES.has(data.code)) return false;
  if (typeof window.openCheckoutModal === 'function') {
    setTimeout(() => window.openCheckoutModal('pro'), 600);
  }
  return true;
}

export function renderCreateLink(container) {

  container.innerHTML = `

    <div class="create-link-wrap">

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:20px;">

        <h2 style="font-size:24px;font-weight:800;color:#0070f3;margin:0;">Create a new link</h2>

        <a href="#" style="color:#38bdf8;font-size:13px;font-weight:600;text-decoration:none;" onclick="event.preventDefault(); window.appShell.toast('Bulk upload is available on the Pro plan'); if (typeof window.openCheckoutModal === 'function') window.openCheckoutModal('pro');">Bulk upload <i class="hi hi-upload" aria-hidden="true"></i></a>

      </div>

      <!-- 1. Link details card -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;">

          <h3 style="margin:0;">Link details</h3>

          <span style="color:#94a3b8;font-size:16px;">⌃</span>

        </div>

        <div class="create-link-sub" style="margin-top:4px;">

          ${state.appUser.isPro ? '<span style="color:#10b981;font-weight:700;"><i class="hi hi-crown" aria-hidden="true"></i> Core PRO Active: Unlimited short links &amp; custom back-halves</span>' : 'You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal(\'pro\'); return false;">Upgrade for more</a>.'}

        </div>

        <div class="create-link-field">

          <label>Destination URL</label>

          <input type="url" id="newDestUrl" placeholder="https://yourcompany.com/new-product-launch" required>

        </div>

        <!-- Custom Back-Half -->
        <div class="create-link-field">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <label>Custom back-half (optional)</label>
            <button type="button" class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;color:#38bdf8;" id="btnGenerateSlug">
              <i class="hi hi-sparkles" aria-hidden="true"></i> Random Slug
            </button>
          </div>
          <input type="text" id="newBackHalf" placeholder="e.g. vip-drop26 (or leave empty for auto 6-char slug)">
        </div>

        <div class="create-link-field">

          <label>Title (optional)</label>

          <input type="text" id="newTitle" placeholder="e.g. Q4 Global Brand Campaign Launch">

        </div>

        <div class="create-link-field" style="margin-bottom:0;">

          <label>Tags</label>

          <select id="newTagsSelect" class="dash-filter-select" style="width:100% !important;max-width:100% !important;padding:0 12px;">

            <option value="">Select tags</option>

            <option value="Website" selected>Website</option>

            <option value="Social">Social</option>

            <option value="Marketing">Marketing</option>

          </select>

        </div>

      </div>

      <!-- 2. Sharing options card with toggle switches -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">

          <h3 style="margin:0;">Sharing options</h3>

          <span style="color:#94a3b8;font-size:16px;">⌃</span>

        </div>

        <!-- Generate a QR Code toggle -->

        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

          <div style="display:flex;align-items:center;gap:12px;">

            <span style="font-size:20px;color:#D4FF24;">▦</span>

            <div>

              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Generate a QR Code</b>

            </div>

          </div>

          <label class="app-toggle-switch">

            <input type="checkbox" id="chkGenerateQR" checked>

            <span class="app-toggle-slider"></span>

          </label>

        </div>

        <!-- Add to a HEA Page toggle -->

        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0 0;">

          <div style="display:flex;align-items:center;gap:12px;">

            <span style="font-size:20px;color:#38bdf8;"><i class="hi hi-file" aria-hidden="true"></i></span>

            <div>

              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Add to a HEA Page</b>

              <div style="font-size:12px;color:#94a3b8;">Feature this link on your Link-in-Bio profile</div>

            </div>

          </div>

          <label class="app-toggle-switch">

            <input type="checkbox" id="chkAddToBio">

            <span class="app-toggle-slider"></span>

          </label>

        </div>

      </div>

      <!-- Sticky bottom action bar -->

      <div class="sticky-bottom-actions">

        <button class="sso-btn" style="width:auto;padding:10px 22px;" onclick="window.appShell.navigate('home')">Cancel</button>

        <button class="auth-submit-btn" style="margin:0;padding:10px 26px;" id="btnSubmitNewLink">Create your link</button>

      </div>

    </div>

  `;

  $('#btnGenerateSlug').onclick = () => {
    $('#newBackHalf').value = generateShortSlug(6);
  };

  $('#btnSubmitNewLink').onclick = async () => {
    const dest = withScheme($('#newDestUrl').value);
    if (!dest) {
      alert('Please enter a destination URL');
      return;
    }

    const checkLimit = (typeof window.canCreateLinkOrQr === 'function') ? window.canCreateLinkOrQr() : { allowed: true };
    if (!checkLimit.allowed) {
      window.appShell.toast(checkLimit.message);
      if (typeof window.openCheckoutModal === 'function') window.openCheckoutModal('pro');
      return;
    }

    const slug = $('#newBackHalf').value.trim() || generateShortSlug(6);
    const title = $('#newTitle').value.trim() || 'Untitled ' + new Date().toISOString().slice(0, 10);
    const tag = $('#newTagsSelect').value || 'Website';
    const hasQR = $('#chkGenerateQR').checked;

    const btn = $('#btnSubmitNewLink');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Creating link...';
    }

    const origin = window.location.origin;
    const token = getAuthToken();
    if (!token) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Create your link';
      }
      window.appShell.toast('Please log in to create links');
      return;
    }

    let createdLink = null;
    try {
      const payload = {
        dest,
        slug,
        title,
        tag,
        qr: hasQR
      };

      const res = await fetch('/api/links', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({ error: 'Server error (' + res.status + '). Please try again.' }));
      if (!res.ok) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Create your link';
        }
        window.appShell.toast(data.error || 'Failed to create link');
        promptUpgradeIfPlanLimit(data);
        return;
      }
      if (data.link) {
        createdLink = normalizeLinkItem(data.link);
      }
    } catch (err) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Create your link';
      }
      window.appShell.toast(err.message || 'Unable to reach server');
      return;
    }

    if (createdLink) {
      state.cachedLinks.unshift(createdLink);
    }
    const cleanUrl = (createdLink && createdLink.url) || `${origin}/${slug}`;

    if (typeof window.recordFreeCreation === 'function') window.recordFreeCreation();
    window.appShell.toast(`Created link: ${cleanUrl}`);
    navigator.clipboard.writeText(cleanUrl).catch(() => {});
    navigate('links');
  };

}

export async function createLinkDirect(dest, customSlug, domain, options = {}) {
  const checkLimit = (typeof window.canCreateLinkOrQr === 'function') ? window.canCreateLinkOrQr() : { allowed: true };
  if (!checkLimit.allowed) {
    window.appShell.toast(checkLimit.message);
    if (typeof window.openCheckoutModal === 'function') window.openCheckoutModal('pro');
    return null;
  }

  const slug = customSlug || generateShortSlug(6);
  const origin = window.location.origin;
  const token = getAuthToken();
  if (!token) {
    window.appShell.toast('Please log in to create links');
    return null;
  }

  const title = options.title || ('Untitled ' + new Date().toISOString().slice(0, 10));
  const tag = options.tag || 'Website';
  const payload = {
    dest,
    slug,
    title,
    tag,
    qr: true
  };
  if (options.utm) payload.utm = options.utm;

  try {
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({ error: 'Server error (' + res.status + '). Please try again.' }));
    if (!res.ok || !data.link) {
      window.appShell.toast(data.error || 'Failed to create link');
      promptUpgradeIfPlanLimit(data);
      return null;
    }

    const newL = normalizeLinkItem(data.link);
    const cleanUrl = (newL && newL.url) || `${origin}/${newL.slug}`;
    state.cachedLinks.unshift(newL);

    if (typeof window.recordFreeCreation === 'function') window.recordFreeCreation();
    window.appShell.toast(`Link shortened: ${cleanUrl}`);
    navigator.clipboard.writeText(cleanUrl).catch(() => {});
    if (state.activeTab !== 'home' && window.location.hash !== '#dashboard' && window.location.hash !== '') {
      navigate('links');
    }
    return newL;
  } catch (err) {
    window.appShell.toast(err.message || 'Unable to reach server');
    return null;
  }
}

export function renderLinks(container) {

  const links = getStoredLinks();

  const origin = window.location.origin;

  container.innerHTML = `

    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Links</h2>
          <span class="view-header-badge" style="background:rgba(10,108,255,0.1);color:#0A6CFF;border:1px solid rgba(10,108,255,0.2);">
            <span><i class="hi hi-link" aria-hidden="true"></i></span> ${links.length} Active
          </span>
        </div>
        <p class="view-subtitle">
          Manage, customize, and analyze your branded short links with custom back-halves.
        </p>
      </div>
      <div class="header-actions-col">
        <button class="header-primary-btn" onclick="window.appShell.navigate('create-link')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Create link</span>
        </button>
      </div>
    </div>

    ${links.length > 0 ? `
    <div class="links-filter-bar">
      <div class="links-filter-row">
        <div class="dash-search-box">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" class="dash-search-input" id="linksSearchInput" placeholder="Search links by title, slug, tag, or destination..." autocomplete="off">
        </div>

        <select id="linksTagSelect" class="dash-filter-select" hidden style="display:none !important;" aria-hidden="true">
          <option value="">All tags</option>
          <option value="Website">Website</option>
          <option value="Social">Social</option>
          <option value="Campaign">Campaign</option>
        </select>

        <button class="header-primary-btn" onclick="window.appShell.navigate('create-link')" style="flex-shrink:0;white-space:nowrap;background:#0A6CFF;color:#ffffff !important;border:none;border-radius:99px;padding:10px 22px;font-size:13.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;box-shadow:0 4px 14px rgba(10,108,255,0.25);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-weight:700;">Create link</span>
        </button>
      </div>
    </div>
    ` : ''}

    <div id="linksListContainer">

      ${links.length === 0 ? `
        <div class="dash-white-card" style="text-align:center;padding:54px 24px;max-width:620px;margin:24px auto;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:24px;box-shadow:0 10px 30px rgba(0,112,243,0.06);">
          <div style="width:110px;height:110px;margin:0 auto 20px;background:linear-gradient(135deg,rgba(0,112,243,0.08),rgba(0,200,255,0.12));border:2px solid rgba(0,112,243,0.2);border-radius:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,112,243,0.1);">
            <img src="/images/link-3d.png" alt="" width="52" height="52" style="width:52px;height:52px;object-fit:contain;" />
          </div>
          <h3 style="font-size:22px;font-weight:800;color:#0b132b;margin:0 0 8px;letter-spacing:-0.02em;">No links created yet</h3>
          <p style="color:#64748b;font-size:14px;max-width:440px;margin:0 auto 24px;line-height:1.6;">
            Shorten long URLs with custom back-halves and track your visitor analytics in real-time.
          </p>
          <button class="auth-submit-btn" onclick="window.appShell.navigate('create-link')" style="width:auto;display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font-size:14px;font-weight:700;border-radius:9999px;background:#0070f3;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border:none;cursor:pointer;box-shadow:0 4px 14px rgba(0,112,243,0.3);margin:0 auto;">
            <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">+ Create your first link</span>
          </button>
        </div>
      ` : links.map(l => {

        const shortUrl = (l.realShort && l.realShort !== l.dest && l.realShort.length < 60)
          ? l.realShort
          : `${origin}/${l.slug || 'lnk'}`;
        const shortDisplay = shortUrl.replace(/^https?:\/\//, '');

        return `
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${escapeHtml(l.tag || 'Website')}</span>
              <span style="font-size:12px;color:#64748b;">${escapeHtml(l.createdAt || 'Recent')}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${escapeHtml(l.title || 'Untitled Link')}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${safeHref(shortUrl)}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${escapeHtml(shortDisplay)} ↗</a>
            </div>
            ${l.dest ? `<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${escapeHtml(l.dest)}">↳ <a href="${safeHref(l.dest)}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${escapeHtml(l.dest)}</a></div>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof l.clicks === 'number' ? l.clicks : (Array.isArray(l.clicks) ? l.clicks.length : 0)} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${shortUrl}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" title="Add this link to a Bio Page" data-url="${String(shortUrl).replace(/"/g, '&quot;')}" data-title="${String(l.title || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')}" onclick="window.appShell.addLinkToPage(this.dataset.url, this.dataset.title)"><img src="/images/bio-page-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> Add to page</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${l.id || l.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${l.id}', '${l.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `;
      }).join('')}

    </div>

  `;

  const sIn = $('#linksSearchInput');
  const sTag = $('#linksTagSelect');

  const filterLinks = () => {
    const q = (sIn ? sIn.value : '').toLowerCase().trim();
    const tag = (sTag ? sTag.value : '').toLowerCase().trim();

    $$('.qr-card-item').forEach(card => {
      const text = card.textContent.toLowerCase();
      const matchesQ = !q || text.includes(q);
      const matchesTag = !tag || text.includes(tag);
      card.style.display = (matchesQ && matchesTag) ? 'flex' : 'none';
    });
  };

  if (sIn) sIn.oninput = filterLinks;
  if (sTag) sTag.onchange = filterLinks;

}
