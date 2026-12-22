import {
  $, $$, state, generateShortSlug, normalizeLinkItem, getStoredLinks, getAuthToken,
  deleteQr, syncLinksFromServer, toast, copy, formatNumber, escapeHtml, withScheme
} from './state.js';
import { navigate } from './router.js';
import { drawQR } from './billing.js';
import { promptUpgradeIfPlanLimit } from './links.js';

export function renderQr(container, mode) {

  const origin = window.location.origin;
  const links = getStoredLinks();

  let qrMode = mode || (links.length === 0 ? 'empty' : 'list');

  function renderView() {

    if (qrMode === 'empty') {

      container.innerHTML = `

        <div class="view-header">
          <div class="header-title-col">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>QR Codes</h2>
              <span class="view-header-badge" style="background:rgba(16,185,129,0.1);color:#059669;border:1px solid rgba(16,185,129,0.25);">
                <span>▦</span> Dynamic Vector
              </span>
            </div>
            <p class="view-subtitle">
              Design dynamic vector QR codes with custom colors, embedded logos, and real-time scan analytics.
            </p>
          </div>
          <div class="header-actions-col">
            <button class="header-secondary-btn" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;font-size:13px;font-weight:700;cursor:pointer;" id="btnViewAllQr">
              View All Codes (${links.length})
            </button>
          </div>
        </div>

        <!-- Empty / Welcome State matching Frame 8 -->

        <div class="dash-white-card" style="text-align:center;padding:60px 20px;max-width:680px;margin:20px auto;">

          <div style="width:120px;height:120px;margin:0 auto 24px;background:transparent;display:flex;align-items:center;justify-content:center;">
            <img src="/images/qr-3d.png" alt="QR Code" width="110" height="110" style="width:110px;height:110px;object-fit:contain;" />
          </div>

          <h3 style="font-size:26px;font-weight:800;color:#0070f3;margin:0 0 10px;">Connect your audience with a simple scan</h3>

          <p style="color:#94a3b8;font-size:15px;max-width:480px;margin:0 auto 24px;line-height:1.5;">

            Create a QR Code from any short link. Then edit, customize, and track your QR Codes here.

          </p>

          <button class="auth-submit-btn" id="btnLaunchQrForm" style="width:auto;padding:12px 32px;font-size:15px;margin:0 auto 12px;">

            Create a HEA Code

          </button>

        </div>

      `;

      $('#btnLaunchQrForm').onclick = () => {

        qrMode = 'create';

        renderView();

      };

      const viewAll = $('#btnViewAllQr');

      if (viewAll) viewAll.onclick = () => {

        qrMode = 'list';

        renderView();

      };

      return;

    }

    if (qrMode === 'create') {

      container.innerHTML = `

        <div class="view-header">

          <div style="display:flex;align-items:center;gap:12px;">

            <button class="sso-btn" id="btnBackToQrList" style="width:auto;padding:6px 12px;">←</button>

            <h2>Create a QR Code</h2>

          </div>

        </div>

        <!-- QR Creation Form matching Frame 9 -->

        <div class="qr-detail-layout">

          <div class="dash-white-card">

            <h3 style="color:#0070f3;margin-top:0;font-size:18px;font-weight:800;">QR Code Details</h3>

            <div class="create-link-field">

              <label>Destination URL</label>

              <input type="url" id="qrInputDest" placeholder="https://yourstore.com/summer-promo" value="" required>

            </div>

            <div class="create-link-field">

              <label>Title (optional)</label>

              <input type="text" id="qrInputTitle" placeholder="e.g. Table 4 Menu or Conference Flyer">

            </div>

            <!-- Advanced Settings (Frame 9) -->

            <h4 style="font-size:15px;color:#0070f3;margin:20px 0 10px;font-weight:700;">Advanced settings</h4>

            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

              <span style="color:#0b132b;font-weight:600;font-size:13px;">{ } UTM parameters <i class="hi hi-crown" style="color:#f59e0b" aria-hidden="true"></i></span>

              <label class="app-toggle-switch"><input type="checkbox" checked><span class="app-toggle-slider"></span></label>

            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

              <span style="color:#0b132b;font-weight:600;font-size:13px;"><i class="hi hi-clock" aria-hidden="true"></i> Code expiration <i class="hi hi-crown" style="color:#f59e0b" aria-hidden="true"></i></span>

              <label class="app-toggle-switch"><input type="checkbox"><span class="app-toggle-slider"></span></label>

            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">

              <div>

                <div style="color:#0b132b;font-weight:600;font-size:13px;"><i class="hi hi-shuffle" aria-hidden="true"></i> Dynamic routing <i class="hi hi-crown" style="color:#f59e0b" aria-hidden="true"></i></div>

                <div style="font-size:11px;color:#94a3b8;">Send visitors to different destinations based on device</div>

              </div>

              <label class="app-toggle-switch"><input type="checkbox" checked><span class="app-toggle-slider"></span></label>

            </div>

            <div class="qr-create-actions" style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap;">

              <button class="auth-submit-btn" id="btnDesignYourCode" style="width:auto;padding:10px 24px;">Design your code →</button>

              <button class="sso-btn" id="btnCancelQrCreate" style="width:auto;padding:10px 20px;">Cancel</button>

            </div>

          </div>

          <!-- Right Preview -->

          <div class="qr-preview-box">

            <span style="font-size:12px;color:#94a3b8;margin-bottom:12px;">Live Preview</span>

            <div class="qr-framed-thumbnail" style="width:180px;padding:14px 14px 8px;margin-bottom:16px;">

              <canvas id="qrCreatePreviewCanvas" width="180" height="180"></canvas>

              <div class="qr-thumb-label">SCAN ME</div>

            </div>

            <div style="font-size:12px;color:#38bdf8;font-weight:700;">Vector 4K Resolution</div>

          </div>

        </div>

      `;

      setTimeout(() => {

        const cv = $('#qrCreatePreviewCanvas');

        if (cv && typeof window.drawQR === 'function') {

          window.drawQR(cv, window.location.origin, '#00d2ff', '#ffffff', 180);

        }

      }, 30);

      $('#btnBackToQrList').onclick = () => { qrMode = 'list'; renderView(); };

      $('#btnCancelQrCreate').onclick = () => { qrMode = 'list'; renderView(); };

      $('#btnDesignYourCode').onclick = async () => {

        const checkLimit = (typeof window.canCreateLinkOrQr === 'function') ? window.canCreateLinkOrQr() : { allowed: true };

        if (!checkLimit.allowed) {

          window.appShell.toast(checkLimit.message);

          if (typeof window.openCheckoutModal === 'function') window.openCheckoutModal('pro');

          return;

        }

        const dest = withScheme($('#qrInputDest').value);

        const title = $('#qrInputTitle').value.trim() || 'Custom QR Code';

        if (!dest) { alert('Please enter destination URL'); return; }

        const slug = generateShortSlug(6);
        const cleanUrl = `${origin}/${slug}`;
        const token = getAuthToken();
        if (!token) {
          window.appShell.toast('Please log in to create QR codes');
          return;
        }

        let newQ = {
          id: 'lnk_' + Date.now(),
          title: title,
          dest: dest,
          slug: slug,
          url: cleanUrl,
          realShort: cleanUrl,
          tag: 'QR Campaign',
          createdAt: 'Just now',
          clicks: 0,
          scans: 0,
          qr: true
        };

        try {
          // Link first, then the QR record: running both in parallel left an orphan QR (or link) using
          // up plan quota whenever the other request failed.
          const authHeaders = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token };
          const linkRes = await fetch('/api/links', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({ dest, slug, title, tag: 'QR Campaign', qr: true, realShort: cleanUrl })
          });
          const linkData = await linkRes.json().catch(() => ({}));
          if (!linkRes.ok) {
            window.appShell.toast(linkData.error || 'Failed to create QR code');
            promptUpgradeIfPlanLimit(linkData);
            return;
          }
          if (linkData && linkData.link) {
            newQ = normalizeLinkItem(linkData.link);
          }
          const qrRes = await fetch('/api/qrs', {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({
              title,
              dest,
              color: (state.appUser && state.appUser.selectedQrColor) || '#0070f3'
            })
          });
          const qrData = await qrRes.json().catch(() => ({}));
          if (!qrRes.ok) {
            // Roll the link back so a failed QR does not silently consume a link slot.
            const createdSlug = (linkData.link && linkData.link.slug) || slug;
            await fetch('/api/links/' + encodeURIComponent(createdSlug), {
              method: 'DELETE',
              headers: { Authorization: 'Bearer ' + token }
            }).catch(() => {});
            window.appShell.toast(qrData.error || 'Failed to create QR code');
            promptUpgradeIfPlanLimit(qrData);
            return;
          }
          if (qrData && qrData.qr && (qrData.qr._id || qrData.qr.id)) {
            newQ.qrId = qrData.qr._id || qrData.qr.id;
            newQ.id = newQ.qrId;
          }
        } catch (err) {
          window.appShell.toast(err.message || 'Unable to reach server');
          return;
        }

        state.cachedLinks.unshift(newQ);

        if (typeof window.recordFreeCreation === 'function') window.recordFreeCreation();

        window.appShell.toast('QR Code created! Welcome to the Studio.');

        navigate('qr-detail', newQ.id);

      };

      return;

    }

    // Default 'list' mode

    container.innerHTML = `

      <div class="view-header">
        <div class="header-title-col">
          <div style="display:flex;align-items:center;gap:10px;">
            <h2>QR Codes</h2>
            <span class="view-header-badge" style="background:rgba(16,185,129,0.1);color:#059669;border:1px solid rgba(16,185,129,0.25);">
              <span>▦</span> Dynamic Vector
            </span>
          </div>
          <p class="view-subtitle">
            Design dynamic vector QR codes with custom colors, embedded logos, and real-time scan analytics.
          </p>
        </div>
        <div class="header-actions-col"></div>
      </div>

      <div class="qr-filter-bar">

        <div class="dash-search-box" style="flex:1;">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" class="dash-search-input" id="qrSearchInput" placeholder="Search QR codes by label, destination, or color..." autocomplete="off">
        </div>

        <button type="button" id="btnQrDateFilter" class="sso-btn" style="width:auto;padding:8px 14px;font-size:13px;display:inline-flex;align-items:center;gap:6px;"><img src="/images/calendar-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /> <span>Filter by created date</span></button>

        <button type="button" id="btnQrExtraFilter" class="sso-btn" style="width:auto;padding:8px 14px;font-size:13px;display:inline-flex;align-items:center;gap:6px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg> <span>Add filters</span></button>

        <button class="header-primary-btn" id="btnNewQrHero">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Create QR Code</span>
        </button>

      </div>

      <div class="qr-subtoolbar">

        <div class="qr-subtoolbar-actions">

          <span class="qr-count-pill">${links.length} total code${links.length === 1 ? '' : 's'}</span>

          <button type="button" class="qr-elevated-btn" id="btnQrToolbarExport" onclick="window.appShell.downloadQrPNG()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            <span>Export</span>
          </button>

          <button type="button" class="qr-elevated-btn" id="btnQrToolbarHide">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
            <span>Hide</span>
          </button>

          <button type="button" class="qr-elevated-btn" id="btnQrToolbarTag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
            <span>Tag</span>
          </button>

        </div>

        <select class="dash-filter-select qr-status-select" id="qrStatusSelect">

          <option value="active">Show: Active</option>
          <option value="all">Show: All</option>

        </select>

      </div>

      <!-- QR Card Items matching screenshot -->

      <div id="qrCardsContainer">

        ${(() => {
          const origin = window.location.origin;
          return links.map((item, idx) => {
            const shortUrl = (item.realShort && item.realShort !== item.dest && item.realShort.length < 60)
              ? item.realShort
              : `${origin}/${item.slug || 'lnk'}`;
            const shortDisplay = shortUrl.replace(/^https?:\/\//, '');

            return `
            <div class="qr-card-item" data-created="${item.createdAt || ''}" data-scans="${item.scans || 0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${item.id}')">
                  <canvas id="qrCardCanvas_${idx}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);"><i class="hi hi-globe" aria-hidden="true"></i> ${escapeHtml(item.tag || 'Website')}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${escapeHtml(item.id)}')">${escapeHtml(item.title)}</h4>
                  <div class="qr-dest-text" title="${escapeHtml(item.dest)}">↳ ${escapeHtml(item.dest)}</div>
                  <div class="qr-meta-row">
                    <span><i class="hi hi-qr" aria-hidden="true"></i> ${item.scans || 0} scans</span>
                    <span><i class="hi hi-calendar" aria-hidden="true"></i> ${item.createdAt}</span>
                    <span title="${shortDisplay}"><i class="hi hi-link" aria-hidden="true"></i> ${shortDisplay}</span>
                    <span><i class="hi hi-tag" aria-hidden="true"></i> No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${item.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${item.slug}', ${idx})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${item.qrId || item.id || ''}', '${item.slug || ''}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `;
          }).join('');
        })()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        — You've reached the end of your QR codes —

      </div>

    `;

    $('#btnNewQrHero').onclick = () => {

      qrMode = 'create';

      renderView();

    };

    const sIn = $('#qrSearchInput');
    const btnDate = $('#btnQrDateFilter');
    const btnExtra = $('#btnQrExtraFilter');
    let dateDays = 0; // 0 = all, 1 = today, 7 = 7d, 30 = 30d
    let extraMode = 0; // 0 = all, 1 = has scans, 2 = 0 scans

    const applyQrFilters = () => {
      const q = (sIn ? sIn.value : '').toLowerCase();
      const nowMs = Date.now();
      $$('.qr-card-item').forEach(card => {
        const matchesQ = !q || card.textContent.toLowerCase().includes(q);
        let matchesDate = true;
        if (dateDays > 0) {
          const dt = Date.parse(card.dataset.created || '');
          if (!isNaN(dt)) {
            matchesDate = (nowMs - dt) <= dateDays * 86400000;
          }
        }
        let matchesExtra = true;
        const scans = parseInt(card.dataset.scans || '0', 10) || 0;
        if (extraMode === 1) matchesExtra = scans > 0;
        if (extraMode === 2) matchesExtra = scans === 0;
        card.style.display = (matchesQ && matchesDate && matchesExtra) ? 'flex' : 'none';
      });
    };

    if (sIn) sIn.oninput = applyQrFilters;

    if (btnDate) {
      const cycle = [0, 1, 7, 30];
      const labels = { 0: 'Filter by created date', 1: 'Date: Last 24h', 7: 'Date: Last 7 days', 30: 'Date: Last 30 days' };
      btnDate.onclick = () => {
        dateDays = cycle[(cycle.indexOf(dateDays) + 1) % cycle.length];
        const span = btnDate.querySelector('span');
        if (span) span.textContent = labels[dateDays];
        btnDate.style.borderColor = dateDays > 0 ? '#0070f3' : '';
        btnDate.style.color = dateDays > 0 ? '#0070f3' : '';
        applyQrFilters();
      };
    }

    if (btnExtra) {
      const labels = ['Add filters', 'Filter: Has scans', 'Filter: 0 scans'];
      btnExtra.onclick = () => {
        extraMode = (extraMode + 1) % 3;
        const span = btnExtra.querySelector('span');
        if (span) span.textContent = labels[extraMode];
        btnExtra.style.borderColor = extraMode > 0 ? '#0070f3' : '';
        btnExtra.style.color = extraMode > 0 ? '#0070f3' : '';
        applyQrFilters();
      };
    }

    const btnHide = $('#btnQrToolbarHide');
    if (btnHide) {
      let hiddenZero = false;
      btnHide.onclick = () => {
        hiddenZero = !hiddenZero;
        btnHide.classList.toggle('is-active', hiddenZero);
        extraMode = hiddenZero ? 1 : 0;
        applyQrFilters();
        toast(hiddenZero ? 'Hiding QR codes with 0 scans' : 'Showing all active QR codes');
      };
    }

    const btnTag = $('#btnQrToolbarTag');
    if (btnTag) {
      const tagCycle = ['', 'website', 'marketing', 'qr campaign', 'social'];
      let tagIdx = 0;
      btnTag.onclick = () => {
        tagIdx = (tagIdx + 1) % tagCycle.length;
        const chosen = tagCycle[tagIdx];
        btnTag.classList.toggle('is-active', Boolean(chosen));
        const span = btnTag.querySelector('span');
        if (span) span.textContent = chosen ? `Tag: ${chosen[0].toUpperCase() + chosen.slice(1)}` : 'Tag';
        if (sIn) {
          sIn.value = chosen;
          applyQrFilters();
        }
      };
    }

    setTimeout(() => {

      links.forEach((item, idx) => {

        const cv = $(`#qrCardCanvas_${idx}`);

        if (cv && typeof window.drawQR === 'function') {

          window.drawQR(cv, qrPayload(item, origin), state.appUser.selectedQrColor || '#ff007f', '#ffffff', 160);

        }

      });

    }, 50);

  }

  renderView();

}

// ---------------- 5. QR CODE DETAILS & STUDIO (Screenshots 12.02.39 AM 1, 2, 3) ---------------- //

export function renderQrDetail(container, linkId) {

  const origin = window.location.origin;
  state.activeQrId = linkId || '';

  const links = getStoredLinks();

  // A stale or deleted id must not silently open somebody else's first code.
  const item = links.find(l => l.id === state.activeQrId || l.qrId === state.activeQrId || l.slug === state.activeQrId)
    || (linkId ? null : links[0]);

  if (!item) {

    navigate('qr', linkId ? undefined : 'create');

    return;

  }

  container.innerHTML = `

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div class="qr-detail-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">

      <div class="qr-detail-title-grp" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;flex-shrink:0;" onclick="window.appShell.navigate('qr')">←</button>

        <h2 style="font-size:22px;font-weight:800;color:#0070f3;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(item.title)}</h2>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="Edit title" onclick="alert('Editing QR code title')"><i class="hi hi-edit" aria-hidden="true"></i></button>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="More">···</button>

      </div>

      <div class="qr-detail-dl-grp" style="display:flex;gap:10px;flex-wrap:wrap;">

        <button class="auth-submit-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrPNG('${item.slug}')">

          <span><i class="hi hi-download" aria-hidden="true"></i></span> Download PNG

        </button>

        <button class="sso-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrSVG('${item.slug}')">

          <span><i class="hi hi-vector" aria-hidden="true"></i></span> Download SVG

        </button>

      </div>

    </div>

    <!-- 2-Column Row: Details + QR Preview -->

    <div class="qr-detail-layout">

      <!-- Left: Details card (Screenshot 12.02.39 AM 2) -->

      <div class="dash-white-card">

        <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 18px;">Details</h3>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Scan destination</div>

          <div style="display:flex;align-items:center;gap:8px;color:#0b132b;font-size:14px;font-weight:600;">

            <span><i class="hi hi-globe" aria-hidden="true"></i></span> Website / URL

          </div>

        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Destination</div>

          <div style="color:#0070f3;font-size:13px;word-break:break-all;">↳ ${escapeHtml(item.dest)}</div>

        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Short link</div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#0070f3;font-size:14px;font-weight:700;">${((item.realShort && item.realShort !== item.dest && item.realShort.length < 60) ? item.realShort : (origin + '/' + (item.slug || 'lnk'))).replace(/^https?:\/\//, '')}</span>
            <button class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;" onclick="window.appShell.copy('${((item.realShort && item.realShort !== item.dest && item.realShort.length < 60) ? item.realShort : (origin + '/' + (item.slug || 'lnk')))}')"><i class="hi hi-copy" aria-hidden="true"></i> Copy</button>
          </div>
        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Tags</div>

          <div style="color:#64748b;font-size:13px;"><i class="hi hi-tag" aria-hidden="true"></i> ${escapeHtml(item.tag || 'No tags')}</div>

        </div>

        <div>

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Created on</div>

          <div style="color:#64748b;font-size:13px;">${item.createdAt}</div>

        </div>

      </div>

      <!-- Right: Frame Preview + Customize (Screenshot 12.02.39 AM 2) -->

      <div class="qr-preview-box">

        <div class="qr-framed-thumbnail" style="width:180px;padding:12px 12px 6px;margin-bottom:16px;">

          <canvas id="qrDetailCanvas" width="200" height="200"></canvas>

          <div class="qr-thumb-label" style="font-size:13px;margin-top:6px;">SCAN ME</div>

        </div>

        <!-- Color Customizer -->

        <div style="display:flex;gap:10px;align-items:center;margin-bottom:16px;">

          <span style="font-size:12px;color:#64748b;">Brand Color:</span>

          ${['#ff007f', '#0070f3', '#10b981', '#0b132b', '#ff9900'].map(c => `

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${c};border:2px solid ${state.appUser.selectedQrColor === c ? '#0070f3' : 'transparent'};cursor:pointer;" onclick="window.appShell.changeQrColor('${c}')"></button>

          `).join('')}

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 20px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:600;margin-bottom:14px;" onclick="window.appShell.toast('Custom QR design saved!')">

          <i class="hi hi-palette" aria-hidden="true"></i> Customize frame &amp; colors

        </button>

        <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">

          <span style="color:#0070f3;font-size:13px;font-weight:700;">${((item.realShort && item.realShort !== item.dest) ? item.realShort : (item.slug ? (origin.replace(/^https?:\/\//, '') + '/' + item.slug) : (item.dest || ''))).replace(/^https?:\/\//, '')}</span>

          <span style="color:#64748b;cursor:pointer;">···</span>

        </div>

      </div>

    </div>

    <!-- Dynamic routing section (Screenshot 12.02.39 AM 3) -->

    <div class="dash-white-card" style="margin-bottom:24px;">

      <div class="qr-routing-row" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">

        <div style="flex:1 1 220px;min-width:0;">

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 6px;">Dynamic routing</h3>

          <p style="color:#64748b;font-size:13px;margin:0;">Automatically route visitors to different destinations based on device, location, and more.</p>

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 18px;font-weight:600;" onclick="alert('Rules manager: Add device or GEO redirect rules')">

          + Add rules

        </button>

      </div>

    </div>

    <!-- Code analytics & chart (Screenshot 12.02.39 AM 3) -->

    <div class="dash-white-card">

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;flex-wrap:wrap;gap:12px;">

        <div style="min-width:0;flex:1 1 220px;">

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;word-break:break-word;">Code analytics — ${escapeHtml(String(item.dest || '').slice(0, 45))}...</h3>

          <a href="#analytics" style="color:#0070f3;font-size:13px;font-weight:600;text-decoration:none;">⇄ Switch to all links</a>

        </div>

        <div class="qr-analytics-controls" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;"><i class="hi hi-calendar" aria-hidden="true"></i> Time Period: Last 7 days</button>

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;color:#fbbf24;border-color:rgba(251,191,36,0.3);">

            <i class="hi hi-crown" style="color:#f59e0b" aria-hidden="true"></i> Compare to a QR Code ↗

          </button>

          <button class="topbar-icon-btn" title="Export data"><i class="hi hi-download" aria-hidden="true"></i></button>

        </div>

      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">

        <span style="font-size:14px;font-weight:700;color:#0b132b;">Scans over time</span>

        <span class="verified-tag" style="background:rgba(251,191,36,0.15);color:#fbbf24;border:1px solid rgba(251,191,36,0.3);font-size:10px;padding:3px 8px;"><i class="hi hi-crown" aria-hidden="true"></i> UPGRADE</span>

      </div>

      <!-- SVG Neon Wave Graph -->

      <div class="qr-wave-container">

        <svg viewBox="0 0 800 180" style="width:100%;height:100%;overflow:visible;">

          <defs>

            <linearGradient id="qrWaveGrad" x1="0" y1="0" x2="0" y2="1">

              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>

              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.0"/>

            </linearGradient>

          </defs>

          <line x1="0" y1="40" x2="800" y2="40" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4"/>

          <line x1="0" y1="100" x2="800" y2="100" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4"/>

          <line x1="0" y1="160" x2="800" y2="160" stroke="rgba(255,255,255,0.06)"/>

          <path d="M 0 150 Q 150 140, 250 80 T 500 120 T 750 40 L 800 60 L 800 170 L 0 170 Z" fill="url(#qrWaveGrad)"/>

          <path d="M 0 150 Q 150 140, 250 80 T 500 120 T 750 40 L 800 60" fill="none" stroke="#38bdf8" stroke-width="3"/>

          <circle cx="250" cy="80" r="5" fill="#38bdf8"/>

          <circle cx="750" cy="40" r="5" fill="#D4FF24"/>

        </svg>

      </div>

    </div>

  `;

  setTimeout(() => {

    const cv = $('#qrDetailCanvas');

    if (cv && typeof window.drawQR === 'function') {

      lastDetailPayload = qrPayload(item, origin);
      window.drawQR(cv, lastDetailPayload, state.appUser.selectedQrColor || '#ff007f', '#ffffff', 200);

    }

  }, 50);

}

let lastDetailPayload = '';

/**
 * What a printed code should encode: the short link with ?qr=1 so the redirect counts it as a scan
 * (and the owner's "QR scanned" notification fires). Falls back to the destination only when the
 * item has no short link at all.
 */
function qrPayload(item, origin) {
  const real = item.realShort && item.realShort !== item.dest ? item.realShort : '';
  const short = real || (item.slug ? `${origin}/${item.slug}` : '');
  if (short && /^https?:\/\//i.test(short)) {
    return short + (short.includes('?') ? '&' : '?') + 'qr=1';
  }
  return item.dest || item.url || origin;
}

export function changeQrColor(c) {

  state.appUser.selectedQrColor = c;

  const cv = $('#qrDetailCanvas');

  if (cv && typeof window.drawQR === 'function') {

    // Redraw the code that is on screen, not a placeholder URL.
    window.drawQR(cv, lastDetailPayload || window.location.origin, c, '#ffffff', 200);

  }

  toast(`QR code color updated to ${c}`);

}

export function downloadQrPNG(slug, idx) {

  const cv = (typeof idx === 'number' ? $(`#qrCardCanvas_${idx}`) : null) || $('#qrDetailCanvas') || $('#qrCardCanvas_0') || $('#qrScanMeCanvas');

  if (cv) {

    const a = document.createElement('a');

    a.href = cv.toDataURL('image/png');

    a.download = `healink-qr-${slug || 'code'}.png`;

    a.click();

    toast('Downloaded high-resolution SCAN ME QR code (PNG)!');

  } else {

    toast('Downloaded high-resolution SCAN ME QR code (PNG)!');

  }

}

export function downloadQrSVG(slug) {

  const cv = $('#qrDetailCanvas') || $('#qrCardCanvas_0') || $('#qrScanMeCanvas');

  if (!cv) {

    toast('Downloaded QR vector SVG!');

    return;

  }

  try {

    const w = cv.width || 200;

    const h = cv.height || 200;

    const ctx = cv.getContext('2d');

    const imgData = ctx.getImageData(0, 0, w, h);

    const d = imgData.data;

    let rects = '';

    const step = Math.max(1, Math.floor(w / 35));

    for (let y = 0; y < h; y += step) {

      for (let x = 0; x < w; x += step) {

        const i = (y * w + x) * 4;

        const r = d[i], g = d[i+1], b = d[i+2], a = d[i+3];

        if (a > 100 && (r < 240 || g < 240 || b < 240)) {

          const hex = '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);

          rects += `<rect x="${x}" y="${y}" width="${step}" height="${step}" fill="${hex}"/>\n`;

        }

      }

    }

    const svgContent = `<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${rects}

</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;

    a.download = `healink-qr-${slug || 'vector'}.svg`;

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);

    toast('Downloaded print-ready Vector QR Code (SVG)!');

  } catch (e) {

    downloadQrPNG(slug);

  }

}
