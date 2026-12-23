import {
  $, $$, state, getStoredLinks, getAuthToken, handleUnauthorizedSession,
  syncLinksFromServer, exportAnalyticsCSV, toast, copy, formatNumber
} from './state.js';
import { navigate } from './router.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const SKELETON_STYLE_ID = 'hea-skeleton-style';

function ensureSkeletonStyles() {
  if (document.getElementById(SKELETON_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = SKELETON_STYLE_ID;
  style.textContent = `
    .hea-skel {
      display: inline-block;
      vertical-align: middle;
      border-radius: 8px;
      background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
      background-size: 200% 100%;
      animation: heaShimmer 1.2s ease-in-out infinite;
    }
    @keyframes heaShimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .hea-skel { animation: none; }
    }
  `;
  document.head.appendChild(style);
}

function skel(width, height, extra = '') {
  return `<span class="hea-skel" role="img" aria-label="Loading" style="width:${width};height:${height};${extra}"></span>`;
}

function listSkeleton(rows) {
  return Array.from({ length: rows }, () => `
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        ${skel('40%', '14px')}
        ${skel('15%', '14px')}
      </div>
      ${skel('100%', '6px', 'display:block;border-radius:99px;')}
    </div>
  `).join('');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

function clampPct(v) {
  return Math.min(Math.max(Number(v) || 0, 0), 100);
}

function fmt(n) {
  return Number(n || 0).toLocaleString();
}

function localTotals(links) {
  return {
    totalClicks: links.reduce((a, l) => {
      const c = typeof l.clicks === 'number' ? l.clicks : (Array.isArray(l.clicks) ? l.clicks.length : 0);
      return a + c;
    }, 0),
    totalScans: links.reduce((a, l) => {
      const sc = typeof l.scans === 'number' ? l.scans : (parseInt(l.scans, 10) || 0);
      return a + sc;
    }, 0)
  };
}

function channelsMarkup(topReferrers) {
  if (!Array.isArray(topReferrers) || topReferrers.length === 0) {
    return `
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="margin-bottom:6px;"><img src="/images/overview-3d.png" alt="" width="40" height="40" style="width:40px;height:40px;object-fit:contain;vertical-align:middle;" /></div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `;
  }
  return topReferrers.map((r) => {
    const p = clampPct(r.percent);
    return `
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">${escapeHtml(r.name || 'Direct')}</span>
          <span style="color:#0070f3;font-weight:700;">${p}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${fmt(r.count)})</span></span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${p}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
        </div>
      </div>
    `;
  }).join('');
}

function devicesMarkup(d) {
  const rows = [
    { label: 'Mobile (iOS &amp; Android)', value: clampPct(d?.mobile), color: '#059669' },
    { label: 'Desktop (Windows &amp; Mac)', value: clampPct(d?.desktop), color: '#0070f3' },
    { label: 'Tablet', value: clampPct(d?.tablet), color: '#8b5cf6' }
  ];
  if (!rows.some((r) => r.value > 0)) {
    return `
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="margin-bottom:6px;"><img src="/images/laptop-3d.png" alt="" width="40" height="40" style="width:40px;height:40px;object-fit:contain;vertical-align:middle;" /></div>
        <b>No device data yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Visitor device classifications (Mobile, Desktop, Tablet) will automatically render here as clicks arrive.</p>
      </div>
    `;
  }
  return rows.map((r) => `
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
        <span style="color:#0b132b;font-weight:600;">${r.label}</span>
        <span style="color:${r.color};font-weight:700;">${r.value}%</span>
      </div>
      <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
        <div style="width:${r.value}%;height:100%;background:${r.color};border-radius:99px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `).join('');
}

function errorBlock(label) {
  return `
    <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
      <b>Couldn't load ${label}</b>
      <p style="margin:4px 0 10px;font-size:12px;color:#94a3b8;">Check your connection and try again.</p>
      <button type="button" data-analytics-retry style="padding:6px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:12px;font-weight:700;cursor:pointer;">
        Retry
      </button>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export async function renderAnalytics(container) {
  ensureSkeletonStyles();

  // Each render gets an id so a slow response can't overwrite a newer page
  const renderId = (container._analyticsRenderId = (container._analyticsRenderId || 0) + 1);
  const isCurrent = () => container._analyticsRenderId === renderId;

  const links = getStoredLinks();
  const local = localTotals(links);
  const s = JSON.parse(localStorage.getItem('hea_session') || '{}');
  const hasSession = !!(s && s.token);

  // Live values, read by the SSE handler and the AI button at the moment they fire
  const metrics = { totalClicks: local.totalClicks, totalScans: local.totalScans, uniqueVisitors: 0 };
  let loaded = !hasSession;
  let loading = false;

  container.innerHTML = `
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" aria-live="polite" style="font-size:11.5px;color:#64748b;font-weight:500;">${hasSession ? '· Loading live data…' : '· Updated just now'}</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span><i class="hi hi-download" aria-hidden="true"></i></span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div class="analytics-kpi-grid" id="analyticsKpiGrid" aria-busy="${hasSession}" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${fmt(links.length)}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;"><i class="hi-dot" style="color:#10b981" aria-hidden="true"></i> Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;min-height:40px;" id="analyticsLiveClicks">
          ${hasSession ? skel('110px', '34px') : fmt(metrics.totalClicks)}
        </div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">↗ Unique Visitors: <b id="analyticsUniqueVisitors">${hasSession ? skel('36px', '12px') : '0'}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;min-height:40px;" id="analyticsTotalScans">
          ${hasSession ? skel('90px', '34px') : fmt(metrics.totalScans)}
        </div>
        <div style="font-size:12px;color:#ff007f;margin-top:6px;"><i class="hi hi-phone" aria-hidden="true"></i> Dynamic code scans</div>
      </div>
    </div>

    <!-- 3-Step Guided Journey matching Frame 17 -->
    <div class="dash-grid-3 analytics-steps-grid" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:16px;margin-bottom:24px;">
      <div class="dash-white-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#0070f3;text-transform:uppercase;margin-bottom:6px;">Step 1</div>
          <h4 style="color:#0070f3;font-size:16px;font-weight:700;margin:0 0 8px;">Create links and codes</h4>
          <p style="color:#64748b;font-size:12px;line-height:1.5;margin:0 0 16px;">Transform any long URL into a short, trackable link or QR Code. It's quick, easy, and takes seconds.</p>
        </div>
        <button class="sso-btn" style="width:100%;padding:8px;font-size:12px;color:#0070f3;" onclick="window.appShell.navigate('create-link')">
          Create a link →
        </button>
      </div>
      <div class="dash-white-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#059669;text-transform:uppercase;margin-bottom:6px;">Step 2</div>
          <h4 style="color:#0070f3;font-size:16px;font-weight:700;margin:0 0 8px;">Share them anywhere</h4>
          <p style="color:#64748b;font-size:12px;line-height:1.5;margin:0 0 16px;">Post on social, include in emails, or share however you want. Every click is tracked in real-time.</p>
        </div>
        <button class="sso-btn" style="width:100%;padding:8px;font-size:12px;color:#059669;" onclick="window.open('/help/getting-started/drive-engagement', '_blank', 'noopener')">
          Tips to drive engagement →
        </button>
      </div>
      <div class="dash-white-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#ff007f;text-transform:uppercase;margin-bottom:6px;">Step 3</div>
          <h4 style="color:#0070f3;font-size:16px;font-weight:700;margin:0 0 8px;">Come back for insights</h4>
          <p style="color:#64748b;font-size:12px;line-height:1.5;margin:0 0 16px;">Bring your analytics to life—from weekly insights to detailed dashboards about clicks and audience.</p>
        </div>
        <button class="auth-submit-btn" style="width:100%;margin:0;padding:8px;font-size:12px;" onclick="window.appShell.exportAnalyticsCSV()">
          Export report <i class="hi hi-download" aria-hidden="true"></i>
        </button>
      </div>
    </div>

    <!-- Top Referrers & Channels -->
    <div class="dash-grid-2 analytics-channels-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;">
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Top Traffic Channels</h4>
        <div id="analyticsChannels" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${hasSession ? listSkeleton(4) : channelsMarkup([])}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div id="analyticsDevices" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${hasSession ? listSkeleton(3) : devicesMarkup(null)}
        </div>
      </div>
    </div>
  `;

  const el = (id) => container.querySelector('#' + id);
  const setHtml = (id, html) => { const node = el(id); if (node) node.innerHTML = html; };
  const setText = (id, text) => { const node = el(id); if (node) node.textContent = text; };

  function showLoading() {
    setHtml('analyticsLiveClicks', skel('110px', '34px'));
    setHtml('analyticsUniqueVisitors', skel('36px', '12px'));
    setHtml('analyticsTotalScans', skel('90px', '34px'));
    setHtml('analyticsChannels', listSkeleton(4));
    setHtml('analyticsDevices', listSkeleton(3));
    setText('analyticsLastUpdated', '· Loading live data…');
    el('analyticsKpiGrid')?.setAttribute('aria-busy', 'true');
  }

  async function loadLiveMetrics() {
    if (loading) return;
    loading = true;
    try {
      const res = await fetch('/api/analytics/overview?range=7d', {
        headers: { 'Authorization': 'Bearer ' + s.token }
      });
      if (!isCurrent()) return;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const d = await res.json();
      if (!isCurrent()) return;

      if (d.totalClicks !== undefined) metrics.totalClicks = d.totalClicks;
      if (d.totalScans !== undefined) metrics.totalScans = d.totalScans;
      if (d.uniqueVisitors !== undefined) metrics.uniqueVisitors = d.uniqueVisitors;

      setText('analyticsLiveClicks', fmt(metrics.totalClicks));
      setText('analyticsUniqueVisitors', fmt(metrics.uniqueVisitors));
      setText('analyticsTotalScans', fmt(metrics.totalScans));
      setHtml('analyticsChannels', channelsMarkup(d.topReferrers));
      setHtml('analyticsDevices', devicesMarkup(d.deviceBreakdown));
      setText('analyticsLastUpdated', '· Updated just now');
      loaded = true;
    } catch (_e) {
      if (!isCurrent()) return;
      // Fall back to locally stored totals for the counters, and offer a retry
      setText('analyticsLiveClicks', fmt(local.totalClicks));
      setText('analyticsUniqueVisitors', '—');
      setText('analyticsTotalScans', fmt(local.totalScans));
      setHtml('analyticsChannels', errorBlock('traffic channels'));
      setHtml('analyticsDevices', errorBlock('device data'));
      setText('analyticsLastUpdated', "· Couldn't load live data");
      container.querySelectorAll('[data-analytics-retry]').forEach((btn) => {
        btn.onclick = () => { showLoading(); loadLiveMetrics(); };
      });
    } finally {
      loading = false;
      if (isCurrent()) el('analyticsKpiGrid')?.setAttribute('aria-busy', 'false');
    }
  }

  // Server-Sent Events for real-time click updates
  if (window.EventSource && hasSession) {
    if (window._analyticsEventSource) {
      try { window._analyticsEventSource.close(); } catch (_e) {}
    }
    try {
      const es = new EventSource('/api/analytics/stream?token=' + encodeURIComponent(s.token));
      window._analyticsEventSource = es;
      es.addEventListener('click', () => {
        // Ignore events while the first load is in flight; the response already includes them
        if (!loaded || !isCurrent()) return;
        metrics.totalClicks += 1;
        setText('analyticsLiveClicks', fmt(metrics.totalClicks));
        setText('analyticsLastUpdated', '· Click recorded just now!');
      });
    } catch (_esErr) {}
  }

  const exportBtn = $('#btnExportCSV');
  if (exportBtn) exportBtn.onclick = exportAnalyticsCSV;

  const aiBtn = $('#btnAIAnalyze');
  if (aiBtn) {
    aiBtn.onclick = () => {
      const drawer = $('#appAssistDrawer');
      if (drawer) drawer.hidden = false;
      const input = $('#drawerChatInput');
      if (input) {
        input.value = `Analyze my click analytics: I have ${links.length} links and ${metrics.totalClicks} total clicks. How can I increase conversion?`;
        $('#drawerChatForm')?.dispatchEvent(new Event('submit'));
      }
    };
  }

  if (hasSession) await loadLiveMetrics();
}