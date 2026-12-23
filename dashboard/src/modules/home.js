import {
  $, $$, state, cleanSafeStr, generateShortSlug, fetchOnlineShortUrl, normalizeLinkItem,
  getStoredLinks, getAuthToken, handleUnauthorizedSession, syncLinksFromServer,
  toast, copy, formatNumber, formatWithCommas, formatTrend, openWhatModal, withScheme
} from './state.js';
import { navigate } from './router.js';
import { createLinkDirect } from './links.js';
import { drawQR } from './billing.js';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------
const KPI_LOADING_STYLE_ID = 'hea-kpi-loading-style';



function ensureKpiLoadingStyles() {
  if (document.getElementById(KPI_LOADING_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = KPI_LOADING_STYLE_ID;
  style.textContent = `
    .hea-skel {
      display: inline-block;
      vertical-align: middle;
      border-radius: 6px;
      background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
      background-size: 200% 100%;
      animation: heaShimmer 1.2s ease-in-out infinite;
    }
    @keyframes heaShimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    .kpi-card .kpi-sparkline { transition: opacity 0.3s ease; }
    .kpi-card.is-loading .kpi-sparkline { opacity: 0.3; }
    @media (prefers-reduced-motion: reduce) {
      .hea-skel { animation: none; }
    }
  `;
  document.head.appendChild(style);
}

const KPI_FIELDS = [
  { card: 'kpiCardLinks',        val: 'kpiTotalLinksVal',     trend: 'kpiTotalLinksTrend' },
  { card: 'kpiCardClicks',       val: 'kpiTotalClicksVal',    trend: 'kpiTotalClicksTrend' },
  { card: 'kpiCardVisitors',     val: 'kpiUniqueVisitorsVal', trend: 'kpiUniqueVisitorsTrend' },
  { card: 'kpiCardTopPerformer', val: 'kpiTopPerformerVal',   trend: 'kpiTopPerformerTrend' }
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

export function renderHome(container) {
  let activeType = 'link'; // 'link' or 'qr'
  let currentRange = '7d';
  const userTz = (typeof Intl !== 'undefined' && Intl.DateTimeFormat) 
    ? (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC') 
    : 'UTC';

  // Clear previous live poll timer to prevent memory leaks
  if (window.__heaLivePollTimer) {
    clearInterval(window.__heaLivePollTimer);
    window.__heaLivePollTimer = null;
  }

  // Time-based dynamic greeting & user name
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = escapeHtml((state.appUser.name || 'Account').split(' ')[0]);

  container.innerHTML = `
    <div class="dashboard-v2-container">
      
      <!-- ====================================================
           1. TOP KPI STAT CARDS (4 Columns)
           ==================================================== -->
      <div class="dash-kpi-grid">
        
        <!-- KPI 1: Total Links -->
        <div class="kpi-card" id="kpiCardLinks">
          <div class="kpi-left-group">
            <div class="kpi-icon-box" style="background:transparent !important;border:none !important;box-shadow:none !important;">
              <img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" />
            </div>
            <div class="kpi-meta">
              <span class="kpi-label">Total Links</span>
              <div class="kpi-value-row">
                <span class="kpi-value" id="kpiTotalLinksVal">0</span>
                <span class="kpi-trend" id="kpiTotalLinksTrend">—</span>
              </div>
            </div>
          </div>
          <div class="kpi-sparkline" id="kpiTotalLinksSparkline">
            <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
              <path d="M2 22 Q 18 28, 30 16 T 50 12 T 66 4" stroke="#0A6CFF" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- KPI 2: Total Clicks -->
        <div class="kpi-card" id="kpiCardClicks">
          <div class="kpi-left-group">
            <div class="kpi-icon-box" style="background:transparent !important;border:none !important;box-shadow:none !important;">
              <img src="/images/clicks-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" />
            </div>
            <div class="kpi-meta">
              <span class="kpi-label">Total Clicks</span>
              <div class="kpi-value-row">
                <span class="kpi-value" id="kpiTotalClicksVal">0</span>
                <span class="kpi-trend" id="kpiTotalClicksTrend">—</span>
              </div>
            </div>
          </div>
          <div class="kpi-sparkline" id="kpiTotalClicksSparkline">
            <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
              <path d="M2 24 Q 18 16, 32 20 T 52 14 T 66 8" stroke="#0A6CFF" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- KPI 3: Unique Visitors -->
        <div class="kpi-card" id="kpiCardVisitors">
          <div class="kpi-left-group">
            <div class="kpi-icon-box" style="background:transparent !important;border:none !important;box-shadow:none !important;">
              <img src="/images/visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" />
            </div>
            <div class="kpi-meta">
              <span class="kpi-label">Unique Visitors</span>
              <div class="kpi-value-row">
                <span class="kpi-value" id="kpiUniqueVisitorsVal">0</span>
                <span class="kpi-trend" id="kpiUniqueVisitorsTrend">—</span>
              </div>
            </div>
          </div>
          <div class="kpi-sparkline" id="kpiUniqueVisitorsSparkline">
            <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
              <path d="M2 22 Q 18 25, 30 14 T 50 16 T 66 6" stroke="#0A6CFF" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- KPI 4: Top Performer -->
        <div class="kpi-card" id="kpiCardTopPerformer">
          <div class="kpi-left-group">
            <div class="kpi-icon-box" style="background:transparent !important;border:none !important;box-shadow:none !important;">
              <img src="/images/top-performer-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" />
            </div>
            <div class="kpi-meta">
              <span class="kpi-label">Top Performer</span>
              <div class="kpi-value-row">
                <span class="kpi-value" id="kpiTopPerformerVal">0</span>
                <span class="kpi-trend" id="kpiTopPerformerTrend">—</span>
              </div>
              <span class="kpi-sub-link" id="kpiTopPerformerSlug"></span>
            </div>
          </div>
          <div class="kpi-sparkline" id="kpiTopPerformerSparkline">
            <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
              <path d="M2 20 Q 16 12, 30 22 T 50 14 T 66 8" stroke="#0A6CFF" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

      </div>

      <!-- ====================================================
           2. MIDDLE HERO ROW (Hero Shortener + Calendar/Velocity)
           ==================================================== -->
      <div class="dash-hero-grid">
        
        <!-- Left: Hero Shortener Card -->
        <div class="hero-shorten-card">
          <div class="hero-top-badges">
            <div class="live-activity-pill" id="homeLivePill">
              <span class="live-dot" id="homeLiveDot"></span>
              <span class="live-text" id="homeLiveText">Live Activity · Real-time telemetry</span>
              <div class="live-avatars" id="homeLiveAvatars" style="display:none;"></div>
              <span class="live-more-text" id="homeLiveMoreText" style="display:none;"></span>
            </div>
            <div class="core-pro-badge" id="homePlanBadge" role="button" tabindex="0" style="cursor:pointer;">
              <span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan · Upgrade
            </div>
          </div>

          <div class="hero-main-row">
            <div class="hero-text-block">
              <h2 class="hero-greeting-title">${greeting}, ${firstName}! <i class="hi hi-rocket" aria-hidden="true"></i></h2>
              <p class="hero-greeting-sub">Shorten your links, track performance and grow your audience with ease.</p>
            </div>
            
            <!-- 3D Glossy Blue Chain Link / QR Graphic -->
            <div class="hero-3d-graphic-wrap" aria-hidden="true">
              <img id="homeHeroGraphicImg" src="/images/link-3d.png" alt="" width="140" height="140" style="width:140px;height:140px;object-fit:contain;filter:drop-shadow(0 12px 24px rgba(10,108,255,0.22));border-radius:16px;" />
            </div>
          </div>

          <!-- Toggle Tabs (Short Link vs Vector QR) -->
          <div class="hero-type-pills">
            <button type="button" class="hero-type-pill active" id="tabShortLinkOpt">
              <img src="/images/link-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;" /> Short link &amp; URL
            </button>
            <button type="button" class="hero-type-pill" id="tabQrCodeOpt">
              <img src="/images/qr-3d.jpg" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;border-radius:3px;vertical-align:middle;" /> Vector QR Code
            </button>
          </div>

          <!-- Shorten Input Box -->
          <form id="homeShortenForm" class="hero-shorten-form-wrap">
            <span class="hero-input-icon" id="homeInputIcon"><img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" /></span>
            <input type="url" id="homeShortenInput" class="hero-shorten-input" placeholder="Paste destination URL to generate a short link..." required autocomplete="off">
            <button type="submit" class="hero-submit-btn" id="homeSubmitBtn">
              <span>Create Now</span> →
            </button>
          </form>

          <div id="homeShortenResult" class="home-shorten-result" style="display:none;margin-bottom:14px;"></div>

          <!-- Quick Actions Line -->
          <div class="hero-quick-actions-row">
            <span class="hero-quick-label">Quick actions:</span>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.navigate('create-link')">
              <img src="/images/link-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;" /> Customize Link
            </button>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.navigate('qr')">
              <img src="/images/qr-3d.jpg" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;border-radius:3px;vertical-align:middle;" /> Custom QR Design
            </button>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.navigate('pages', 'create')">
              <img src="/images/bio-page-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;" /> New Bio Page
            </button>
          </div>
        </div>

        <!-- Right: Stacked Calendar & Velocity Widgets -->
        <div class="dash-right-stack">
          
          <!-- Widget 1: Calendar Week -->
          <div class="calendar-widget-card" id="homeCalendarWidget">
            <div class="widget-header-row">
              <div class="widget-title" id="homeCalTitle" style="display:flex;align-items:center;gap:8px;"><img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> <b id="homeCalTitleText">This Week</b></div>
              <div class="cal-nav">
                <button type="button" class="cal-nav-btn" id="homeCalPrev" aria-label="Previous week">&#8249;</button>
                <div class="cal-filter-wrap">
                  <button type="button" class="widget-dropdown-btn" id="homeCalFilterBtn" aria-haspopup="true" aria-expanded="false">Current Week ˇ</button>
                  <div class="cal-filter-menu" id="homeCalFilterMenu" hidden>
                    <button type="button" data-offset="0">Current Week</button>
                    <button type="button" data-offset="-1">Last Week</button>
                    <button type="button" data-offset="-2">2 Weeks Ago</button>
                    <button type="button" data-offset="-4">4 Weeks Ago</button>
                    <button type="button" data-offset="-8">8 Weeks Ago</button>
                    <label class="cal-filter-date">Go to date<input type="date" id="homeCalDateInput"></label>
                  </div>
                </div>
                <button type="button" class="cal-nav-btn" id="homeCalNext" aria-label="Next week">&#8250;</button>
              </div>
            </div>
            <div class="cal-week-grid" id="homeCalGrid" tabindex="0" aria-label="Week calendar. Scroll, swipe or use the arrow keys to change week."></div>
            <div class="cal-week-foot" id="homeCalFoot">Scroll or swipe on the days to change week</div>
          </div>

          <!-- Widget 2: Visitor Velocity Chart -->
          <div class="velocity-widget-card" id="homeVelocityWidget">
            <div class="widget-header-row">
              <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/velocity-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> Visitor Velocity</div>
              <span id="homeVelocityTrendBadge" style="background:#e2e8f0;color:#64748b;padding:3px 8px;border-radius:9999px;font-size:11.5px;font-weight:700;">—</span>
            </div>
            
            <!-- SVG Velocity Chart with Axes & Peak Tooltip -->
            <div class="velocity-chart-wrap" id="homeVelocityChartWrap">
              <div id="homeVelocityTooltip" style="display:none;position:absolute;background:#0f172a;color:#ffffff;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;box-shadow:0 2px 6px rgba(0,0,0,0.2);z-index:2;transform:translateX(-50%);">
                0
              </div>
              <svg width="100%" height="95" viewBox="0 0 340 95" fill="none" preserveAspectRatio="none" id="homeVelocitySvg">
                <defs>
                  <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0A6CFF" stop-opacity="0.32"/>
                    <stop offset="100%" stop-color="#0A6CFF" stop-opacity="0.0"/>
                  </linearGradient>
                </defs>
                <line x1="28" y1="18" x2="335" y2="18" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="28" y1="40" x2="335" y2="40" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="28" y1="62" x2="335" y2="62" stroke="#f1f5f9" stroke-width="1"/>
                <line x1="28" y1="80" x2="335" y2="80" stroke="#f1f5f9" stroke-width="1"/>
                <path id="homeVelocityArea" d="" fill="url(#velocityGrad)"/>
                <path id="homeVelocityLine" d="" stroke="#0A6CFF" stroke-width="2.6" stroke-linecap="round" fill="none"/>
                <g id="homeVelocityDots"></g>
              </svg>
              <div id="homeVelocityXAxis" style="display:none;justify-content:space-between;padding:0 4px 0 28px;margin-top:2px;"></div>
            </div>

          </div>

        </div>

      </div>

      <!-- ====================================================
           3. BOTTOM ROW (Overview + Recent Links + Top Referrers)
           ==================================================== -->
      <div class="dash-bottom-grid">
        
        <!-- Card 1: Overview (Metrics Summary) -->
        <div class="bottom-widget-card" id="homeOverviewCard">
          <div class="widget-header-row">
            <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/overview-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> Overview</div>
            <div style="display:flex;align-items:center;gap:6px;">
              <select id="homeOverviewRangeSelect" class="widget-dropdown-btn" style="cursor:pointer;border:none;background:rgba(0,112,243,0.06);color:#0A6CFF;font-weight:700;border-radius:8px;padding:4px 8px;font-size:12px;">
                <option value="24h">Last 24 Hours</option>
                <option value="7d" selected>Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
              </select>
            </div>
          </div>
          <div class="overview-stats-grid">
            <!-- Visitors -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/overview-visitors-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewVisitorsNum">0</span>
              <span class="overview-lbl">Visitors</span>
              <span class="overview-pct" id="overviewVisitorsPct">—</span>
            </div>
            <!-- Clicks -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/clicks-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewClicksNum">0</span>
              <span class="overview-lbl">Clicks</span>
              <span class="overview-pct" id="overviewClicksPct">—</span>
            </div>
            <!-- Links -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/link-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewLinksNum">0</span>
              <span class="overview-lbl">Links</span>
              <span class="overview-pct" id="overviewLinksPct">—</span>
            </div>
            <!-- Avg Clicks / Link -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/avg-clicks-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewAvgClicksNum">0</span>
              <span class="overview-lbl">Avg. clicks / link</span>
              <span class="overview-pct" id="overviewAvgClicksPct">—</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Recent Links -->
        <div class="bottom-widget-card" id="homeRecentLinksCard">
          <div class="widget-header-row">
            <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/link-3d.png" alt="" width="20" height="20" style="width:20px;height:20px;object-fit:contain;" /> Recent Links</div>
            <a href="#links" class="view-all-link" onclick="window.appShell && window.appShell.navigate('links'); return false;">View All →</a>
          </div>
          
          <div class="recent-links-list" id="homeRecentLinksList">
            <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
              <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
              <b>No links created yet</b>
              <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
            </div>
          </div>
        </div>

        <!-- Card 3: Top Referrers -->
        <div class="bottom-widget-card" id="homeReferrersCard">
          <div class="widget-header-row">
            <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/overview-visitors-3d.png" alt="" width="20" height="20" style="width:20px;height:20px;object-fit:contain;" /> Top Referrers</div>
            <a href="#analytics" class="view-all-link" onclick="window.appShell && window.appShell.navigate('analytics'); return false;">View All →</a>
          </div>
          
          <div class="referrers-body" id="homeReferrersBody">
            <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
              <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
              <b>No referrer telemetry yet</b>
              <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  `;

  // ---------------- KPI loading placeholders ---------------- //

  ensureKpiLoadingStyles();

  let hasLoadedOnce = false;
  let kpiShowingSkeleton = false;
  let requestSeq = 0;

  const q = (id) => container.querySelector('#' + id);

  function setKpiLoading() {
    kpiShowingSkeleton = true;
    KPI_FIELDS.forEach(({ card, val, trend }) => {
      const c = q(card);
      if (c) {
        c.classList.add('is-loading');
        c.setAttribute('aria-busy', 'true');
      }
      // em-based sizes scale with each element's own font size
      const v = q(val);
      if (v) v.innerHTML = '<span class="hea-skel" role="img" aria-label="Loading" style="width:2.6em;height:0.85em;"></span>';
      const t = q(trend);
      if (t) t.innerHTML = '<span class="hea-skel" style="width:2.6em;height:1em;"></span>';
    });
  }

  function clearKpiLoading() {
    kpiShowingSkeleton = false;
    KPI_FIELDS.forEach(({ card }) => {
      const c = q(card);
      if (c) {
        c.classList.remove('is-loading');
        c.setAttribute('aria-busy', 'false');
      }
    });
  }

  function setKpiUnavailable() {
    clearKpiLoading();
    KPI_FIELDS.forEach(({ card, val, trend }) => {
      const v = q(val);
      if (v) v.textContent = '—';
      const t = q(trend);
      if (t) t.textContent = '';
      const c = q(card);
      if (c) c.title = "Couldn't load data. Retrying automatically…";
    });
  }

  // Show placeholders before the first paint, so "0" never flashes
  setKpiLoading();

  // Copy buttons use data-copy instead of inline JS strings (safe for any URL)
  const dashRoot = container.querySelector('.dashboard-v2-container');
  if (dashRoot) {
    dashRoot.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn || !dashRoot.contains(btn)) return;
      e.preventDefault();
      const url = btn.getAttribute('data-copy') || '';
      if (window.appShell && typeof window.appShell.copy === 'function') {
        window.appShell.copy(url);
      } else {
        copy(url);
      }
    });
  }

  // ---------------- Real Dashboard Telemetry Hydration ---------------- //

  async function loadDashboardSummary(range = currentRange, { showLoader = false } = {}) {
    currentRange = range;
    const seq = ++requestSeq;
    if (showLoader) setKpiLoading();

    const token = (function() {
      try {
        const s = JSON.parse(localStorage.getItem('hea_session') || '{}');
        return s.token || localStorage.getItem('hea_token') || sessionStorage.getItem('hea_token') || '';
      } catch (e) { return ''; }
    })();

    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = 'Bearer ' + token;

    try {
      const res = await fetch(`/api/dashboard/summary?range=${encodeURIComponent(range)}&tz=${encodeURIComponent(userTz)}`, { headers });
      if (seq !== requestSeq) return; // a newer request replaced this one
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (seq !== requestSeq) return;

      clearKpiLoading();
      KPI_FIELDS.forEach(({ card }) => { const c = q(card); if (c) c.removeAttribute('title'); });
      hydrateDashboard(data);
      hasLoadedOnce = true;
    } catch (err) {
      if (seq !== requestSeq) return;
      console.warn('[Dashboard] Summary fetch error:', err);
      // Keep the last good numbers during background polls; only show "—" if nothing is on screen
      if (kpiShowingSkeleton || !hasLoadedOnce) setKpiUnavailable();
    }
  }

  function hydrateDashboard(d) {
    if (!d) return;

    // 1. KPI Cards
    const totals = d.totals || {};
    const trends = d.trends || {};

    const elTotalLinks = $('#kpiTotalLinksVal');
    if (elTotalLinks) elTotalLinks.textContent = formatWithCommas(totals.links || 0);
    const elTotalLinksTrend = $('#kpiTotalLinksTrend');
    if (elTotalLinksTrend) elTotalLinksTrend.textContent = formatTrend(trends.linksPct);

    const elTotalClicks = $('#kpiTotalClicksVal');
    if (elTotalClicks) elTotalClicks.textContent = formatNumber(totals.humanClicks || 0);
    const elTotalClicksTrend = $('#kpiTotalClicksTrend');
    if (elTotalClicksTrend) elTotalClicksTrend.textContent = formatTrend(trends.clicksPct);

    const elVisitors = $('#kpiUniqueVisitorsVal');
    if (elVisitors) elVisitors.textContent = formatNumber(totals.uniqueVisitors || 0);
    const elVisitorsTrend = $('#kpiUniqueVisitorsTrend');
    if (elVisitorsTrend) elVisitorsTrend.textContent = formatTrend(trends.visitorsPct);

    const elTopPerformer = $('#kpiTopPerformerVal');
    if (elTopPerformer) {
      if (d.topPerformer && d.topPerformer.clicks > 0) {
        elTopPerformer.textContent = formatNumber(d.topPerformer.clicks);
        const elPerfCard = elTopPerformer.closest('.kpi-card');
        if (elPerfCard) elPerfCard.title = `${d.topPerformer.title || d.topPerformer.slug} (${d.topPerformer.clicks} clicks)`;
      } else {
        elTopPerformer.textContent = '0';
      }
    }
    const elTopPerfTrend = $('#kpiTopPerformerTrend');
    if (elTopPerfTrend) {
      // "11 clicks · /slug" reads as one sentence; a bare slug next to the number looked like part of it.
      const tp = d.topPerformer;
      const elSlug = $('#kpiTopPerformerSlug');
      if (tp && tp.clicks > 0) {
        elTopPerfTrend.textContent = tp.clicks === 1 ? 'click' : 'clicks';
        if (elSlug) {
          elSlug.textContent = `/${tp.slug || ''}`;
          elSlug.title = tp.title ? `${tp.title} (/${tp.slug})` : `/${tp.slug}`;
        }
      } else {
        elTopPerfTrend.textContent = '—';
        if (elSlug) { elSlug.textContent = ''; elSlug.title = ''; }
      }
    }

    // 2. Plan Badge (sync both Home Hero badge and Topbar badge with server entitlements)
    const elPlanBadge = $('#homePlanBadge');
    const elTopbarBadge = $('#topbarProBadge');
    if (d.plan) {
      state.appUser.isPro = !!d.plan.isPaid;
      state.appUser.plan = d.plan.name || (d.plan.isPaid ? 'Pro Creator' : 'Free');
      if (elPlanBadge) {
        if (d.plan.isPaid) {
          elPlanBadge.innerHTML = `<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${escapeHtml(d.plan.badge || d.plan.name)}`;
          elPlanBadge.dataset.planState = 'pro';
          elPlanBadge.style.background = '';
          elPlanBadge.style.color = '';
          elPlanBadge.style.borderColor = '';
        } else {
          elPlanBadge.innerHTML = `<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan · Upgrade`;
          elPlanBadge.dataset.planState = 'free';
          elPlanBadge.style.background = 'linear-gradient(135deg, #0070f3, #0050d0)';
          elPlanBadge.style.color = '#ffffff';
          elPlanBadge.style.borderColor = 'transparent';
          elPlanBadge.style.cursor = 'pointer';
        }
      }
      if (elTopbarBadge) {
        if (d.plan.isPaid) {
          elTopbarBadge.innerHTML = `<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${escapeHtml(d.plan.name || 'Pro Active')}`;
          elTopbarBadge.dataset.planState = 'pro';
          elTopbarBadge.style.background = 'linear-gradient(135deg, #eab308, #ca8a04)';
          elTopbarBadge.style.color = '#ffffff';
          elTopbarBadge.style.borderColor = 'transparent';
        } else {
          elTopbarBadge.innerHTML = `<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan · Upgrade`;
          elTopbarBadge.dataset.planState = 'free';
          elTopbarBadge.style.background = 'linear-gradient(135deg, #0070f3, #0050d0)';
          elTopbarBadge.style.color = '#ffffff';
          elTopbarBadge.style.borderColor = 'transparent';
        }
      }
    }

    // 3. Live Activity Pill
    const liveCount = (d.activeNow && d.activeNow.visitors) ? d.activeNow.visitors : 0;
    const elLiveDot = $('#homeLiveDot');
    const elLiveText = $('#homeLiveText');
    const elLiveAvatars = $('#homeLiveAvatars');
    const elLiveMore = $('#homeLiveMoreText');

    if (elLiveText) {
      if (liveCount > 0) {
        elLiveText.textContent = `Live Activity · ${liveCount} visitor${liveCount === 1 ? '' : 's'} right now`;
        if (elLiveDot) elLiveDot.style.background = '#10b981';
        if (elLiveAvatars) {
          elLiveAvatars.style.display = 'flex';
          elLiveAvatars.innerHTML = `
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${liveCount > 1 ? '<div class="live-avatar-item" style="background:#7928ca;">V2</div>' : ''}
            ${liveCount > 2 ? '<div class="live-avatar-item" style="background:#10b981;">V3</div>' : ''}
          `;
        }
        if (elLiveMore && liveCount > 3) {
          elLiveMore.style.display = 'inline';
          elLiveMore.textContent = `+${liveCount - 3} more`;
        } else if (elLiveMore) {
          elLiveMore.style.display = 'none';
        }
      } else {
        elLiveText.textContent = 'Live Activity · No active visitors right now';
        if (elLiveDot) elLiveDot.style.background = '#94a3b8';
        if (elLiveAvatars) elLiveAvatars.style.display = 'none';
        if (elLiveMore) elLiveMore.style.display = 'none';
      }
    }

    // 4. Calendar Week Widget
    renderCalendarWeek();

    // 5. Visitor Velocity Dynamic SVG Chart
    renderVelocityChart(d.timeseries || [], d.peak, trends.clicksPct);

    // 6. Overview Card
    const elOvVisitors = $('#overviewVisitorsNum');
    if (elOvVisitors) elOvVisitors.textContent = formatNumber(totals.uniqueVisitors || 0);
    const elOvVisitorsTrend = $('#overviewVisitorsPct');
    if (elOvVisitorsTrend) elOvVisitorsTrend.textContent = formatTrend(trends.visitorsPct);

    const elOvClicks = $('#overviewClicksNum');
    if (elOvClicks) elOvClicks.textContent = formatNumber(totals.humanClicks || 0);
    const elOvClicksTrend = $('#overviewClicksPct');
    if (elOvClicksTrend) elOvClicksTrend.textContent = formatTrend(trends.clicksPct);

    const elOvLinks = $('#overviewLinksNum');
    if (elOvLinks) elOvLinks.textContent = formatWithCommas(totals.links || 0);
    const elOvLinksTrend = $('#overviewLinksPct');
    if (elOvLinksTrend) elOvLinksTrend.textContent = formatTrend(trends.linksPct);

    const elOvAvgClicks = $('#overviewAvgClicksNum');
    if (elOvAvgClicks) elOvAvgClicks.textContent = String(totals.avgClicksPerLink || 0);
    const elOvAvgClicksTrend = $('#overviewAvgClicksPct');
    if (elOvAvgClicksTrend) elOvAvgClicksTrend.textContent = totals.links > 0 ? 'avg/link' : '—';

    // 7. Recent Links List
    renderRecentLinks(d.recentLinks || []);

    // 8. Top Referrers Donut & Legend
    renderTopReferrers(d.referrers || [], totals.humanClicks || 0);
  }

  /* ---------------- Calendar week widget ----------------
     Scroll / swipe / arrow keys / ‹ › move a week at a time; the filter jumps to a week
     or any date. Daily clicks come from /api/dashboard/calendar in the user's timezone. */
  const DAY_NAMES = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const cal = { offset: 0, selected: null, data: null, seq: 0, oldest: null, wired: false };

  function localKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function mondayOf(offset) {
    const t = new Date();
    t.setHours(12, 0, 0, 0); // noon avoids DST edge cases when adding days
    t.setDate(t.getDate() - ((t.getDay() + 6) % 7) + offset * 7);
    return t;
  }
  function weekDates(offset) {
    const mon = mondayOf(offset);
    return DAY_NAMES.map((_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return d; });
  }
  function offsetLabel(offset) {
    if (offset === 0) return 'Current Week';
    if (offset === -1) return 'Last Week';
    return `${-offset} Weeks Ago`;
  }
  function calTitle(dates) {
    const a = dates[0];
    const b = dates[6];
    const m = (d) => d.toLocaleString('en-US', { month: 'short' });
    if (cal.offset === 0) return 'This Week';
    return a.getMonth() === b.getMonth()
      ? `${m(a)} ${a.getDate()} – ${b.getDate()}, ${b.getFullYear()}`
      : `${m(a)} ${a.getDate()} – ${m(b)} ${b.getDate()}, ${b.getFullYear()}`;
  }

  function paintCalendar() {
    const grid = $('#homeCalGrid');
    if (!grid) return;
    const dates = weekDates(cal.offset);
    const todayKey = localKey(new Date());
    const byDate = new Map(((cal.data && cal.data.days) || []).map((x) => [x.date, x]));

    grid.innerHTML = dates.map((d, i) => {
      const key = localKey(d);
      const row = byDate.get(key);
      const isToday = key === todayKey;
      const future = key > todayKey;
      const locked = row ? row.locked : false;
      const clicks = row ? row.clicks : null;
      const active = cal.selected ? cal.selected === key : isToday;
      const sub = future ? '·' : locked ? '🔒' : clicks === null ? '…' : formatNumber(clicks);
      const title = future ? 'Upcoming day' : locked ? 'Older than your plan\'s analytics history' : clicks === null ? 'Loading…' : `${clicks} click${clicks === 1 ? '' : 's'}`;
      return `<div class="cal-day-col ${active ? 'active' : ''} ${future || locked ? 'cal-day-muted' : ''}" data-date="${key}" title="${title}" role="button" tabindex="-1">
          <span class="cal-day-name">${DAY_NAMES[i]}</span>
          <span class="cal-day-number">${d.getDate()}</span>
          <span class="cal-day-count">${sub}</span>
        </div>`;
    }).join('');

    const titleEl = $('#homeCalTitleText');
    if (titleEl) titleEl.textContent = calTitle(dates);
    const btn = $('#homeCalFilterBtn');
    if (btn) btn.textContent = `${offsetLabel(cal.offset)} ˇ`;
    const next = $('#homeCalNext');
    if (next) next.disabled = cal.offset >= 0;
    const prev = $('#homeCalPrev');
    if (prev) prev.disabled = !!(cal.oldest && localKey(dates[6]) < cal.oldest);
    paintCalendarFoot();
  }

  function paintCalendarFoot() {
    const foot = $('#homeCalFoot');
    if (!foot) return;
    if (!cal.data) { foot.textContent = 'Loading clicks…'; return; }
    if (cal.data.error) { foot.textContent = 'Could not load clicks for this week.'; return; }
    if (cal.selected) {
      const row = cal.data.days.find((x) => x.date === cal.selected);
      const d = new Date(`${cal.selected}T12:00:00`);
      const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      if (row && row.locked) { foot.textContent = `${label}: outside your plan's ${cal.data.retentionDays}-day history`; return; }
      if (row && row.future) { foot.textContent = `${label}: upcoming`; return; }
      foot.textContent = `${label}: ${formatWithCommas(row ? row.clicks : 0)} click${row && row.clicks === 1 ? '' : 's'}`;
      return;
    }
    const allLocked = cal.data.days.every((x) => x.locked);
    foot.textContent = allLocked
      ? `This week is older than your plan's ${cal.data.retentionDays}-day history`
      : `${formatWithCommas(cal.data.total)} click${cal.data.total === 1 ? '' : 's'} this week · scroll or swipe to change week`;
  }

  async function loadCalendarWeek({ quiet = false } = {}) {
    const seq = ++cal.seq;
    const start = localKey(weekDates(cal.offset)[0]);
    if (!quiet) { cal.data = null; paintCalendar(); }
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/dashboard/calendar?start=${start}&days=7&tz=${encodeURIComponent(userTz)}`, {
        headers: token ? { Authorization: 'Bearer ' + token } : {}
      });
      if (seq !== cal.seq) return;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (seq !== cal.seq) return;
      cal.data = data;
      cal.oldest = data.oldestAvailable || null;
    } catch (_e) {
      if (seq !== cal.seq) return;
      if (!quiet) cal.data = { error: true, days: [] };
    }
    paintCalendar();
  }

  function setCalendarOffset(offset, selected = null) {
    const clamped = Math.min(0, Math.round(offset));
    if (clamped === cal.offset && !selected) return;
    // Stepping back stops once a whole week is older than the plan's history (jumps from the filter still work)
    if (clamped === cal.offset - 1 && cal.oldest && localKey(weekDates(cal.offset)[6]) < cal.oldest) return;
    cal.offset = clamped;
    cal.selected = selected;
    loadCalendarWeek();
  }

  function wireCalendar() {
    const grid = $('#homeCalGrid');
    if (!grid || grid.dataset.wired) return;
    grid.dataset.wired = '1';

    // Mouse wheel / trackpad over the days: one week per gesture, page does not scroll meanwhile
    let wheelAcc = 0;
    let wheelLock = 0;
    grid.addEventListener('wheel', (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      e.preventDefault();
      if (Date.now() < wheelLock) return;
      wheelAcc += delta;
      if (Math.abs(wheelAcc) < 40) return;
      const step = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      wheelLock = Date.now() + 350;
      setCalendarOffset(cal.offset + step);
    }, { passive: false });

    // Touch swipe: left = next week, right = previous week
    let touchX = null;
    grid.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    grid.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) setCalendarOffset(cal.offset + (dx < 0 ? 1 : -1));
    });

    grid.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setCalendarOffset(cal.offset - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setCalendarOffset(cal.offset + 1); }
    });

    grid.addEventListener('click', (e) => {
      const col = e.target.closest('.cal-day-col');
      if (!col) return;
      cal.selected = col.dataset.date;
      paintCalendar();
    });

    $('#homeCalPrev')?.addEventListener('click', () => setCalendarOffset(cal.offset - 1));
    $('#homeCalNext')?.addEventListener('click', () => setCalendarOffset(cal.offset + 1));

    const btn = $('#homeCalFilterBtn');
    const menu = $('#homeCalFilterMenu');
    const closeMenu = () => { if (menu) menu.hidden = true; btn?.setAttribute('aria-expanded', 'false'); };
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!menu) return;
      menu.hidden = !menu.hidden;
      btn.setAttribute('aria-expanded', String(!menu.hidden));
      const input = $('#homeCalDateInput');
      if (input) {
        input.max = localKey(new Date());
        if (cal.oldest) input.min = cal.oldest;
      }
    });
    menu?.addEventListener('click', (e) => {
      e.stopPropagation();
      const opt = e.target.closest('button[data-offset]');
      if (!opt) return;
      closeMenu();
      setCalendarOffset(Number(opt.dataset.offset));
    });
    $('#homeCalDateInput')?.addEventListener('change', (e) => {
      const v = e.target.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return;
      const pickedMon = new Date(`${v}T12:00:00`);
      pickedMon.setDate(pickedMon.getDate() - ((pickedMon.getDay() + 6) % 7));
      const target = Math.round((pickedMon - mondayOf(0)) / (7 * 86400000));
      closeMenu();
      setCalendarOffset(target, v > localKey(new Date()) ? null : v);
    });
    // Document-level listeners outlive this view: replace the previous render's pair instead of
    // stacking a new one every time the Home page is opened.
    if (window.__heaCalDocHandlers) {
      document.removeEventListener('click', window.__heaCalDocHandlers.click);
      document.removeEventListener('keydown', window.__heaCalDocHandlers.key);
    }
    const onDocClick = (e) => {
      if (menu && menu.isConnected && !menu.hidden && !e.target.closest('.cal-filter-wrap')) closeMenu();
    };
    const onDocKey = (e) => { if (e.key === 'Escape' && menu && menu.isConnected) closeMenu(); };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKey);
    window.__heaCalDocHandlers = { click: onDocClick, key: onDocKey };
  }

  // Called on every summary refresh; only the live week is refreshed in the background.
  function renderCalendarWeek() {
    wireCalendar();
    if (!cal.wired) { cal.wired = true; loadCalendarWeek(); return; }
    if (cal.offset === 0) loadCalendarWeek({ quiet: true });
  }

  function renderVelocityChart(timeseries, peak, trendPct) {
    const elTrend = $('#homeVelocityTrendBadge');
    if (elTrend) {
      const trText = formatTrend(trendPct);
      elTrend.textContent = trText;
      if (trendPct !== null && trendPct !== undefined && !isNaN(trendPct)) {
        elTrend.style.background = trendPct >= 0 ? '#dcfce7' : '#fee2e2';
        elTrend.style.color = trendPct >= 0 ? '#16a34a' : '#dc2626';
      } else {
        elTrend.style.background = '#e2e8f0';
        elTrend.style.color = '#64748b';
      }
    }

    const areaEl = $('#homeVelocityArea');
    const lineEl = $('#homeVelocityLine');
    const dotsEl = $('#homeVelocityDots');
    const xAxisEl = $('#homeVelocityXAxis');
    const tooltip = $('#homeVelocityTooltip');

    if (!timeseries || timeseries.length === 0) {
      if (lineEl) lineEl.setAttribute('d', 'M 38 80 L 325 80');
      if (areaEl) areaEl.setAttribute('d', '');
      if (dotsEl) dotsEl.innerHTML = '';
      if (xAxisEl) xAxisEl.innerHTML = '<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>';
      if (tooltip) tooltip.style.display = 'none';
      return;
    }

    // The API sends the peak's slot label (peak.t), so find its position in the series
    const peakIndex = (peak && peak.clicks > 0)
      ? timeseries.findIndex((s) => (s.t || s.date) === peak.t)
      : -1;

    const maxVal = Math.max(peak ? peak.clicks : 0, 5);
    const chartLeft = 38;
    const chartRight = 325;
    const chartTop = 18;
    const chartBottom = 80;
    const width = chartRight - chartLeft;
    const height = chartBottom - chartTop;

    const points = timeseries.map((pt, i) => {
      const x = chartLeft + (i / Math.max(timeseries.length - 1, 1)) * width;
      const val = pt.clicks || 0;
      const y = chartBottom - (val / maxVal) * height;
      return { x, y, label: pt.label || pt.date || pt.t || '', clicks: val };
    });

    let linePath = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpx1 = prev.x + (curr.x - prev.x) / 2;
      const cpy1 = prev.y;
      const cpx2 = prev.x + (curr.x - prev.x) / 2;
      const cpy2 = curr.y;
      linePath += ` C ${cpx1.toFixed(1)} ${cpy1.toFixed(1)}, ${cpx2.toFixed(1)} ${cpy2.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }

    const last = points[points.length - 1];
    const areaPath = `${linePath} L ${last.x.toFixed(1)} ${chartBottom} L ${points[0].x.toFixed(1)} ${chartBottom} Z`;

    if (lineEl) lineEl.setAttribute('d', linePath);
    if (areaEl) areaEl.setAttribute('d', areaPath);

    let dotsHtml = '';
    points.forEach((p, idx) => {
      const isPeak = idx === peakIndex;
      dotsHtml += `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isPeak ? '4.5' : '3'}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${isPeak ? '2' : '1.5'}">
          <title>${escapeHtml(p.label)}: ${p.clicks} clicks</title>
        </circle>
      `;
    });
    if (dotsEl) dotsEl.innerHTML = dotsHtml;

    if (tooltip) {
      if (peakIndex >= 0 && points[peakIndex]) {
        const pkPt = points[peakIndex];
        const pctX = ((pkPt.x / 340) * 100).toFixed(1);
        tooltip.style.left = `${pctX}%`;
        tooltip.style.top = `${Math.max(pkPt.y - 20, 2).toFixed(1)}px`;
        tooltip.textContent = formatNumber(peak.clicks);
        tooltip.style.display = 'block';
      } else {
        tooltip.style.display = 'none';
      }
    }

    if (xAxisEl) {
      let xHtml = '';
      const step = Math.ceil(points.length / 7);
      for (let i = 0; i < points.length; i += step) {
        const p = points[i];
        const isPeak = i === peakIndex;
        xHtml += `<span style="font-size:9px;color:${isPeak ? '#0A6CFF' : '#94a3b8'};font-weight:${isPeak ? '800' : '600'};">${escapeHtml(p.label)}</span>`;
      }
      xAxisEl.innerHTML = xHtml;
    }
  }

  function renderRecentLinks(links) {
    const elList = $('#homeRecentLinksList');
    if (!elList) return;

    if (!links || links.length === 0) {
      elList.innerHTML = `
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;
      return;
    }

    let html = '';
    links.slice(0, 5).forEach(l => {
      const dest = l.dest || '';
      const shortUrl = l.shortUrl || `/${l.slug}`;
      const shortDisplay = shortUrl.replace(/^https?:\/\//, '');
      const clicks = l.clicks || 0;

      let sparkPath = 'M 2 14 L 40 14';
      if (Array.isArray(l.sparkline) && l.sparkline.length > 1) {
        const maxSp = Math.max(...l.sparkline, 1);
        const spPts = l.sparkline.map((v, idx) => {
          const x = 2 + (idx / (l.sparkline.length - 1)) * 38;
          const y = 16 - (v / maxSp) * 12;
          return `${x.toFixed(1)} ${y.toFixed(1)}`;
        });
        sparkPath = 'M ' + spPts.join(' L ');
      }

      html += `
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box"><i class="hi hi-link" aria-hidden="true"></i></div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${escapeHtml(dest)}">${escapeHtml(dest)}</span>
              <a href="${escapeHtml(shortUrl)}" target="_blank" rel="noopener" class="recent-short-slug">${escapeHtml(shortDisplay)}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${formatNumber(clicks)} click${clicks === 1 ? '' : 's'}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${sparkPath}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" data-copy="${escapeHtml(shortUrl)}"><i class="hi hi-copy" aria-hidden="true"></i></button>
          </div>
        </div>
      `;
    });

    elList.innerHTML = html;
  }

  function renderTopReferrers(referrers, totalClicks) {
    const elBody = $('#homeReferrersBody');
    if (!elBody) return;

    if (!referrers || referrers.length === 0 || totalClicks === 0) {
      elBody.innerHTML = `
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;
      return;
    }

    const colors = ['#0A6CFF', '#a855f7', '#10b981', '#f59e0b', '#64748b'];
    const circumference = 2 * Math.PI * 36; // ~226.2
    let currentOffset = 0;
    let circlesHtml = '';
    let legendHtml = '';

    referrers.forEach((r, i) => {
      const color = colors[i % colors.length];
      const pct = Math.max(0, Math.min(100, Number(r.percent) || 0));
      const segLen = (pct / 100) * circumference;
      const gapLen = circumference - segLen;

      circlesHtml += `
        <circle cx="50" cy="50" r="36" stroke="${color}" stroke-width="14" fill="none"
                stroke-dasharray="${segLen.toFixed(1)} ${gapLen.toFixed(1)}" stroke-dashoffset="${(-currentOffset).toFixed(1)}"/>
      `;
      currentOffset += segLen;

      legendHtml += `
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${color};"></span>
            <span>${escapeHtml(r.name || 'Direct')}</span>
          </div>
          <span class="legend-val">${pct}%</span>
        </div>
      `;
    });

    const topRef = referrers[0] || { name: 'Direct', percent: 100 };
    const topPct = Math.max(0, Math.min(100, Number(topRef.percent) || 0));

    elBody.innerHTML = `
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${circlesHtml}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${topPct}%</span>
          <span class="donut-pct-label">${escapeHtml(topRef.name || 'Direct')}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${legendHtml}
      </div>
    `;
  }

  // Range selector listeners (Topbar + Overview synced)
  const selRange = $('#homeOverviewRangeSelect');
  const topbarRange = $('#topbarRangeSelect');
  const syncRange = (val) => {
    if (selRange) selRange.value = val;
    if (topbarRange) topbarRange.value = val;
    loadDashboardSummary(val, { showLoader: true });
  };
  if (selRange) {
    selRange.value = currentRange;
    selRange.onchange = e => syncRange(e.target.value);
  }
  if (topbarRange) {
    topbarRange.value = currentRange;
    topbarRange.onchange = e => syncRange(e.target.value);
  }

  // Initial load
  loadDashboardSummary(currentRange);

  // Live Activity 20-second background polling (no loader, numbers update in place)
  // One timer only: re-opening Home used to stack a new interval each time, and the old check
  // (container still in the DOM) never failed because the main pane is reused by every view.
  if (window.__heaLivePollTimer) clearInterval(window.__heaLivePollTimer);
  window.__heaLivePollTimer = setInterval(() => {
    if (document.getElementById('homeShortenForm')) {
      if (!document.hidden) loadDashboardSummary(currentRange);
    } else {
      clearInterval(window.__heaLivePollTimer);
      window.__heaLivePollTimer = null;
    }
  }, 20000);

  // Interactive Tab Switching for Shorten vs QR Code
  const tabLink = $('#tabShortLinkOpt');
  const tabQr = $('#tabQrCodeOpt');
  const input = $('#homeShortenInput');
  const icon = $('#homeInputIcon');
  const heroGraphicImg = $('#homeHeroGraphicImg');

  if (tabLink && tabQr && input) {
    tabLink.onclick = () => {
      activeType = 'link';
      tabLink.classList.add('active');
      tabQr.classList.remove('active');
      input.placeholder = 'Paste destination URL to generate a short link...';
      if (icon) icon.innerHTML = '<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />';
      if (heroGraphicImg) heroGraphicImg.src = '/images/link-3d.png';
    };

    tabQr.onclick = () => {
      activeType = 'qr';
      tabQr.classList.add('active');
      tabLink.classList.remove('active');
      input.placeholder = 'Enter a URL to create a Vector QR Code...';
      if (icon) icon.innerHTML = '<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />';
      if (heroGraphicImg) heroGraphicImg.src = '/images/qr-3d.jpg';
    };
  }

  // Form Submit Handler
  const form = $('#homeShortenForm');
  if (form) {
    form.onsubmit = async e => {
      e.preventDefault();
      const dest = withScheme($('#homeShortenInput').value);
      const dom = (typeof window !== 'undefined' && window.location) ? window.location.host : 'healink.store';
      if (!dest) return;

      const btn = $('#homeSubmitBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span>Creating...</span>';
      }

      try {
        if (activeType === 'qr') {
          const newL = await createLinkDirect(dest, '', dom);
          const newId = (newL && newL.id) || ('lnk_' + Date.now());
          navigate('qr-detail', newId);
        } else {
          const newL = await createLinkDirect(dest, '', dom);
          const resBox = $('#homeShortenResult');
          if (resBox && newL) {
            const liveUrl = (newL.realShort && newL.realShort !== dest) ? newL.realShort : (newL.url && newL.url !== dest ? newL.url : `${window.location.protocol}//${dom}/${newL.slug}`);
            const safeUrl = escapeHtml(liveUrl);
            resBox.innerHTML = `
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;flex:1 1 180px;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${safeUrl}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;word-break:break-all;">${safeUrl}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" data-copy="${safeUrl}" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${safeUrl}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit ↗</a>
                </div>
              </div>
            `;
            resBox.style.display = 'block';
            if ($('#homeShortenInput')) $('#homeShortenInput').value = '';
            // Refresh dashboard metrics immediately after link creation!
            loadDashboardSummary(currentRange);
          }
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<span>Create Now</span> →';
        }
      }
    };
  }
}