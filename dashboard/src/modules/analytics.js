import {
  $, $$, state, getStoredLinks, getAuthToken, handleUnauthorizedSession,
  syncLinksFromServer, exportAnalyticsCSV, toast, copy, formatNumber
} from './state.js';
import { navigate } from './router.js';

export async function renderAnalytics(container) {
  const links = getStoredLinks();
  let totalClicks = links.reduce((a, l) => {
    const c = typeof l.clicks === 'number' ? l.clicks : (Array.isArray(l.clicks) ? l.clicks.length : 0);
    return a + c;
  }, 0);
  let totalScans = links.reduce((a, l) => {
    const sc = typeof l.scans === 'number' ? l.scans : (parseInt(l.scans, 10) || 0);
    return a + sc;
  }, 0);
  let uniqueVisitors = 0;
  let topReferrers = [];
  let deviceBreakdown = { mobile: 0, desktop: 0, tablet: 0 };
  let recentClicks = [];

  // Fetch live backend metrics via Mongo aggregation
  const s = JSON.parse(localStorage.getItem('hea_session') || '{}');
  try {
    if (s && s.token) {
      const res = await fetch('/api/analytics/overview?range=7d', {
        headers: { 'Authorization': 'Bearer ' + s.token }
      });
      if (res.ok) {
        const d = await res.json();
        if (d.totalClicks !== undefined) totalClicks = d.totalClicks;
        if (d.totalScans !== undefined) totalScans = d.totalScans;
        if (d.uniqueVisitors !== undefined) uniqueVisitors = d.uniqueVisitors;
        if (Array.isArray(d.topReferrers)) topReferrers = d.topReferrers;
        if (d.deviceBreakdown) deviceBreakdown = d.deviceBreakdown;
        if (Array.isArray(d.recentClicks)) recentClicks = d.recentClicks;
      }
    }
  } catch (e) {}

  // Build Dynamic Traffic Channels HTML
  let channelsHtml = '';
  if (topReferrers && topReferrers.length > 0) {
    channelsHtml = topReferrers.map((r) => {
      const p = Math.min(Math.max(r.percent || 0, 0), 100);
      return `
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="color:#0b132b;font-weight:600;">${r.name || 'Direct'}</span>
            <span style="color:#0070f3;font-weight:700;">${p}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${r.count || 0})</span></span>
          </div>
          <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
            <div style="width:${p}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
          </div>
        </div>
      `;
    }).join('');
  } else {
    channelsHtml = `
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">📊</div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `;
  }

  // Build Dynamic Devices HTML
  let devicesHtml = '';
  const hasDeviceData = (deviceBreakdown.mobile > 0 || deviceBreakdown.desktop > 0 || deviceBreakdown.tablet > 0);
  if (hasDeviceData) {
    devicesHtml = `
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Mobile (iOS &amp; Android)</span>
          <span style="color:#059669;font-weight:700;">${deviceBreakdown.mobile}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${deviceBreakdown.mobile}%;height:100%;background:#059669;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Desktop (Windows &amp; Mac)</span>
          <span style="color:#0070f3;font-weight:700;">${deviceBreakdown.desktop}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${deviceBreakdown.desktop}%;height:100%;background:#0070f3;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Tablet</span>
          <span style="color:#8b5cf6;font-weight:700;">${deviceBreakdown.tablet}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${deviceBreakdown.tablet}%;height:100%;background:#8b5cf6;border-radius:99px;"></div>
        </div>
      </div>
    `;
  } else {
    devicesHtml = `
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">📱</div>
        <b>No device data yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Visitor device classifications (Mobile, Desktop, Tablet) will automatically render here as clicks arrive.</p>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" style="font-size:11.5px;color:#64748b;font-weight:500;">· Updated just now</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" onclick="window.appShell.exportAnalyticsCSV()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span>📥</span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div class="analytics-kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${links.length}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;">🟢 Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;" id="analyticsLiveClicks">${totalClicks}</div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">↗ Unique Visitors: <b>${uniqueVisitors}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;">${totalScans}</div>
        <div style="font-size:12px;color:#ff007f;margin-top:6px;">📱 Dynamic code scans</div>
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
        <button class="sso-btn" style="width:100%;padding:8px;font-size:12px;color:#059669;" onclick="window.appShell.navigate('pages')">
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
          Export report 📥
        </button>
      </div>
    </div>

    <!-- Top Referrers & Channels -->
    <div class="dash-grid-2 analytics-channels-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;">
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Top Traffic Channels</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${channelsHtml}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${devicesHtml}
        </div>
      </div>
    </div>
  `;

  // Connect Server-Sent Events (SSE) for Real-Time Click Updates
  if (window.EventSource && s && s.token) {
    if (window._analyticsEventSource) {
      try { window._analyticsEventSource.close(); } catch (_e) {}
    }
    try {
      const es = new EventSource('/api/analytics/stream?token=' + encodeURIComponent(s.token));
      window._analyticsEventSource = es;
      es.addEventListener('click', (e) => {
        try {
          const liveEl = document.getElementById('analyticsLiveClicks');
          if (liveEl) {
            const cur = parseInt(liveEl.textContent.replace(/,/g, ''), 10) || 0;
            liveEl.textContent = (cur + 1).toLocaleString();
          }
          const updatedEl = document.getElementById('analyticsLastUpdated');
          if (updatedEl) {
            updatedEl.textContent = '· Click recorded just now!';
          }
        } catch (_err) {}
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

        input.value = `Analyze my click analytics: I have ${links.length} links and ${totalClicks} total clicks. How can I increase conversion?`;

        $('#drawerChatForm')?.dispatchEvent(new Event('submit'));

      }

    };

  }

}
