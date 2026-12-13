(()=>{var oe=(e,t)=>()=>(e&&(t=e(e=0)),t);var ai=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);function vt(e){e.innerHTML=`

    <div class="create-link-wrap">

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">

        <h2 style="font-size:24px;font-weight:800;color:#0070f3;margin:0;">Create a new link</h2>

        <a href="#" style="color:#38bdf8;font-size:13px;font-weight:600;text-decoration:none;" onclick="alert('Bulk upload is available on the Pro plan')">Bulk upload \u{1F4C4}</a>

      </div>

      <!-- 1. Link details card -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;">

          <h3 style="margin:0;">Link details</h3>

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <div class="create-link-sub" style="margin-top:4px;">

          ${b.appUser.isPro?'<span style="color:#10b981;font-weight:700;">\u{1F451} Core PRO Active: Unlimited short links &amp; custom back-halves</span>':`You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal('pro'); return false;">Upgrade for more</a>.`}

        </div>

        <div class="create-link-field">

          <label>Destination URL</label>

          <input type="url" id="newDestUrl" placeholder="https://yourcompany.com/new-product-launch" required>

        </div>

        <!-- Dynamic routing alert banner (Screenshot 12.02.38 AM) -->

        <div class="dynamic-routing-alert">

          <div style="display:flex;align-items:center;gap:10px;">

            <span>\u{1F500}</span>

            <span><b>Dynamic routing</b> \u2014 send visitors to different URLs based on device or location.</span>

          </div>

          <div style="display:flex;gap:10px;align-items:center;">

            <button class="sso-btn" style="width:auto !important;min-width:max-content !important;white-space:nowrap !important;padding:6px 18px !important;font-size:13px !important;font-weight:700 !important;background:#ffffff !important;color:#0b132b !important;border:1.5px solid #cbd5e1 !important;border-radius:99px !important;flex-shrink:0 !important;cursor:pointer !important;" onclick="alert('Dynamic routing rules manager opened')">Set it up</button>

            <button style="background:none;border:0;color:#93c5fd;cursor:pointer;font-size:16px;" onclick="this.closest('.dynamic-routing-alert').remove()">\u2715</button>

          </div>

        </div>

        <!-- Short link domain & back-half -->

        <div class="create-slug-grid" style="display:grid;grid-template-columns:1fr 20px 1.4fr;gap:12px;align-items:flex-end;margin-bottom:20px;">

          <div class="create-link-field" style="margin:0;">

            <label>Short link domain</label>

            <select id="newDomainSelect" class="home-domain-select" style="width:100%;">

              <option value="healink.store" selected>healink.store</option>

              <option value="healink.store">healink.store</option>

              <option value="bit.ly">bit.ly</option>

            </select>

          </div>

          <div style="padding-bottom:12px;text-align:center;font-size:18px;color:#64748b;">/</div>

          <div class="create-link-field" style="margin:0;">

            <div style="display:flex;justify-content:space-between;align-items:center;">

              <label>Back-half (optional)</label>

              <button type="button" class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;color:#38bdf8;" id="btnGenerateSlug">

                \u2728 Generate

              </button>

            </div>

            <input type="text" id="newBackHalf" placeholder="e.g. vip-drop26 (or leave empty for auto 6-char slug)">

          </div>

        </div>

        <div class="create-link-field">

          <label>Title (optional)</label>

          <input type="text" id="newTitle" placeholder="e.g. Q4 Global Brand Campaign Launch">

        </div>

        <div class="create-link-field" style="margin-bottom:0;">

          <label>Tags</label>

          <select id="newTagsSelect" class="home-domain-select" style="width:100%;">

            <option value="">Select tags</option>

            <option value="Website" selected>Website</option>

            <option value="Social">Social</option>

            <option value="Marketing">Marketing</option>

            <option value="Campaign">Campaign</option>

          </select>

        </div>

      </div>

      <!-- 2. Sharing options card with toggle switches (Screenshot 12.02.38 AM 2) -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">

          <h3 style="margin:0;">Sharing options</h3>

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <!-- Generate a QR Code toggle -->

        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

          <div style="display:flex;align-items:center;gap:12px;">

            <span style="font-size:20px;color:#D4FF24;">\u25A6</span>

            <div>

              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Generate a QR Code</b>

              <span style="font-size:12px;color:#94a3b8;margin-left:8px;">1 left</span>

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

            <span style="font-size:20px;color:#38bdf8;">\u{1F4C4}</span>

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

      <!-- 3. Advanced settings accordion with crown features (Screenshot 12.02.38 AM 2) -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">

          <h3 style="margin:0;">Advanced settings</h3>

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <!-- UTM parameters -->

        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

          <div style="display:flex;align-items:center;gap:12px;">

            <span style="font-size:16px;color:#38bdf8;font-family:monospace;">{ }</span>

            <div>

              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">UTM parameters</b>

              <span style="color:#fbbf24;font-size:13px;margin-left:6px;">\u{1F451}</span>

            </div>

          </div>

          <label class="app-toggle-switch">
            <input type="checkbox" id="chkUtmParams">
            <span class="app-toggle-slider"></span>
          </label>
        </div>
        <div id="wrapUtmFields" style="display:none;margin-top:12px;padding:12px;background:rgba(0,112,243,0.03);border:1px solid #e2e8f0;border-radius:12px;flex-direction:column;gap:10px;">
          <div>
            <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Campaign Name</label>
            <input type="text" id="newUtmCampaign" placeholder="e.g. spring_launch_2026" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Medium</label>
              <input type="text" id="newUtmMedium" placeholder="e.g. cpc, email, social" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
            </div>
            <div>
              <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Source</label>
              <input type="text" id="newUtmSource" placeholder="e.g. google, twitter" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
            </div>
          </div>
        </div>

        <!-- Link expiration -->
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:18px;color:#94a3b8;">\u23F1\uFE0F</span>
            <div>
              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Link expiration</b>
              <span style="color:#fbbf24;font-size:13px;margin-left:6px;">\u{1F451}</span>
            </div>
          </div>
          <label class="app-toggle-switch">
            <input type="checkbox" id="chkLinkExpiration">
            <span class="app-toggle-slider"></span>
          </label>
        </div>
        <div id="wrapExpirationFields" style="display:none;margin-top:12px;padding:12px;background:rgba(0,112,243,0.03);border:1px solid #e2e8f0;border-radius:12px;">
          <div style="margin-bottom:10px;">
            <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Expiration Date &amp; Time</label>
            <input type="datetime-local" id="newExpiresAt" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
          </div>
          <div>
            <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Maximum Clicks Limit (optional)</label>
            <input type="number" id="newMaxClicks" min="1" placeholder="e.g. 100" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
          </div>
        </div>

        <!-- Password Protection -->
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:18px;color:#0070f3;">\u{1F512}</span>
            <div>
              <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Password protection</b>
              <span style="color:#fbbf24;font-size:13px;margin-left:6px;">\u{1F451}</span>
            </div>
          </div>
          <label class="app-toggle-switch">
            <input type="checkbox" id="chkPasswordProtect">
            <span class="app-toggle-slider"></span>
          </label>
        </div>
        <div id="wrapPasswordFields" style="display:none;margin-top:12px;padding:12px;background:rgba(0,112,243,0.03);border:1px solid #e2e8f0;border-radius:12px;">
          <label style="font-size:12px;font-weight:600;color:#64748b;display:block;margin-bottom:4px;">Link Passcode</label>
          <input type="password" id="newLinkPassword" placeholder="Enter link passcode..." autocomplete="new-password" style="width:100%;height:38px;padding:0 12px;border:1.5px solid #cbd5e1;border-radius:8px;font-size:13px;color:#0b132b;background:#ffffff;">
        </div>

        <!-- Dynamic routing toggle -->

        <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:12px 0 0;">

          <div style="display:flex;align-items:flex-start;gap:12px;">

            <span style="font-size:18px;color:#38bdf8;margin-top:2px;">\u{1F500}</span>

            <div>

              <div style="display:flex;align-items:center;gap:6px;">

                <b style="color:#0b132b !important;-webkit-text-fill-color:#0b132b !important;font-size:14px;font-weight:700;">Dynamic routing</b>

                <span style="color:#fbbf24;font-size:13px;">\u{1F451}</span>

              </div>

              <div style="font-size:12px;color:#94a3b8;margin-top:4px;max-width:540px;line-height:1.4;">

                Direct visitors to different destination URLs based on conditions such as device or location. Rules take priority from top to bottom.

              </div>

            </div>

          </div>

          <label class="app-toggle-switch">

            <input type="checkbox" id="chkDynamicRouting">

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

  `,o("#btnGenerateSlug").onclick=()=>{o("#newBackHalf").value=ve(6)};let t=o("#chkUtmParams");t&&(t.onchange=n=>{let l=o("#wrapUtmFields");l&&(l.style.display=n.target.checked?"flex":"none")});let i=o("#chkLinkExpiration");i&&(i.onchange=n=>{let l=o("#wrapExpirationFields");l&&(l.style.display=n.target.checked?"block":"none")});let s=o("#chkPasswordProtect");s&&(s.onchange=n=>{let l=o("#wrapPasswordFields");l&&(l.style.display=n.target.checked?"block":"none")}),o("#btnSubmitNewLink").onclick=async()=>{let n=o("#newDestUrl").value.trim();if(!n){alert("Please enter a destination URL");return}let l=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!l.allowed){window.appShell.toast(l.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let r=o("#newDomainSelect").value,a=o("#newBackHalf").value.trim()||ve(6),c=o("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),d=o("#newTagsSelect").value||"Website",u=o("#chkGenerateQR").checked,x=o("#chkPasswordProtect")?.checked&&o("#newLinkPassword")?.value.trim()||null,f=o("#chkLinkExpiration")?.checked&&o("#newExpiresAt")?.value||null,g=o("#chkLinkExpiration")?.checked&&o("#newMaxClicks")?.value||null,p=o("#chkUtmParams")?.checked&&o("#newUtmCampaign")?.value.trim()||null,m=o("#chkUtmParams")?.checked&&o("#newUtmSource")?.value.trim()||null,C=o("#chkUtmParams")?.checked&&o("#newUtmMedium")?.value.trim()||null,y=o("#btnSubmitNewLink");y&&(y.disabled=!0,y.textContent="Creating link...");let k=window.location.origin,L=j();if(!L){y&&(y.disabled=!1,y.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let $=null;try{let T={dest:n,slug:a,title:c,tag:d,qr:u};x&&(T.password=x),f&&(T.expiresAt=f),g&&(T.maxClicks=parseInt(g,10)),(p||m||C)&&(T.utm={campaign:p,source:m,medium:C});let h=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+L},body:JSON.stringify(T)}),S=await h.json();if(!h.ok){y&&(y.disabled=!1,y.textContent="Create your link"),window.appShell.toast(S.error||"Failed to create link");return}S.link&&($=Ce(S.link))}catch(T){y&&(y.disabled=!1,y.textContent="Create your link"),window.appShell.toast(T.message||"Unable to reach server");return}$&&b.cachedLinks.unshift($);let w=$&&$.url||`${k}/${a}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${w}`),navigator.clipboard.writeText(w).catch(()=>{}),H("links")}}async function Pe(e,t,i,s={}){let n=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!n.allowed)return window.appShell.toast(n.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let l=t||ve(6),r=window.location.origin,a=j();if(!a)return window.appShell.toast("Please log in to create links"),null;let c=s.title||"Untitled "+new Date().toISOString().slice(0,10),d=s.tag||"Website",u={dest:e,slug:l,title:c,tag:d,qr:!0};s.utm&&(u.utm=s.utm);try{let x=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+a},body:JSON.stringify(u)}),f=await x.json();if(!x.ok||!f.link)return window.appShell.toast(f.error||"Failed to create link"),null;let g=Ce(f.link),p=g&&g.url||`${r}/${g.slug}`;return b.cachedLinks.unshift(g),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${p}`),navigator.clipboard.writeText(p).catch(()=>{}),b.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&H("links"),g}catch(x){return window.appShell.toast(x.message||"Unable to reach server"),null}}function et(e){let t=re(),i=window.location.origin;e.innerHTML=`

    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Links</h2>
          <span class="view-header-badge" style="background:rgba(10,108,255,0.1);color:#0A6CFF;border:1px solid rgba(10,108,255,0.2);">
            <span>\u{1F517}</span> ${t.length} Active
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

    <div class="links-filter-bar">
      <div class="links-filter-row">
        <div class="dash-search-box">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" class="dash-search-input" id="linksSearchInput" placeholder="Search links by title, slug, tag, or destination..." autocomplete="off">
        </div>

        <select id="linksTagSelect" class="dash-filter-select">
          <option value="">All tags</option>
          <option value="Website">Website</option>
          <option value="Social">Social</option>
          <option value="Campaign">Campaign</option>
        </select>
      </div>

      <div class="links-create-row">
        <button class="header-primary-btn" onclick="window.appShell.navigate('create-link')" style="background:#0A6CFF;color:#ffffff !important;border:none;border-radius:99px;padding:10px 24px;font-size:13.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;box-shadow:0 4px 14px rgba(10,108,255,0.25);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-weight:700;">Create link</span>
        </button>
      </div>
    </div>

    <div id="linksListContainer">

      ${t.length===0?`
        <div class="dash-white-card" style="text-align:center;padding:54px 24px;max-width:620px;margin:24px auto;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:24px;box-shadow:0 10px 30px rgba(0,112,243,0.06);">
          <div style="width:110px;height:110px;margin:0 auto 20px;background:linear-gradient(135deg,rgba(0,112,243,0.08),rgba(0,200,255,0.12));border:2px solid rgba(0,112,243,0.2);border-radius:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,112,243,0.1);">
            <img src="/images/link-3d.png" alt="" width="52" height="52" style="width:52px;height:52px;object-fit:contain;" />
          </div>
          <h3 style="font-size:22px;font-weight:800;color:#0b132b;margin:0 0 8px;letter-spacing:-0.02em;">No links created yet</h3>
          <p style="color:#64748b;font-size:14px;max-width:440px;margin:0 auto 24px;line-height:1.6;">
            Shorten long URLs with custom AI slugs, password protection, and track your visitor analytics in real-time.
          </p>
          <button class="auth-submit-btn" onclick="window.appShell.navigate('create-link')" style="width:auto;display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font-size:14px;font-weight:700;border-radius:9999px;background:#0070f3;color:#ffffff;border:none;cursor:pointer;box-shadow:0 4px 14px rgba(0,112,243,0.3);margin:0 auto;">
            <span>+ Create your first link</span>
          </button>
        </div>
      `:t.map(r=>{let a=r.realShort&&r.realShort!==r.dest&&r.realShort.length<60?r.realShort:`${i}/${r.slug||"lnk"}`,c=a.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${r.tag||"Website"}</span>
              ${r.hasPassword?'<span style="background:rgba(239,68,68,0.08);color:#ef4444;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(239,68,68,0.2);">\u{1F512} Passcode</span>':""}
              ${r.expiresAt?'<span style="background:rgba(245,158,11,0.08);color:#d97706;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(245,158,11,0.2);">\u23F3 Expiring</span>':""}
              ${r.maxClicks?`<span style="background:rgba(16,185,129,0.08);color:#059669;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(16,185,129,0.2);">\u{1F3AF} Max ${r.maxClicks}</span>`:""}
              ${r.utm&&(r.utm.campaign||r.utm.source)?`<span style="background:rgba(99,102,241,0.08);color:#6366f1;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(99,102,241,0.2);">\u{1F3F7}\uFE0F ${r.utm.campaign||r.utm.source}</span>`:""}
              <span style="font-size:12px;color:#64748b;">${r.createdAt||"Recent"}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${r.title||"Untitled Link"}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${a}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${c} \u2197</a>
            </div>
            ${r.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${r.dest}">\u21B3 <a href="${r.dest}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${r.dest}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${a}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${r.id||r.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${r.id}', '${r.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let s=o("#linksSearchInput"),n=o("#linksTagSelect"),l=()=>{let r=(s?s.value:"").toLowerCase().trim(),a=(n?n.value:"").toLowerCase().trim();M(".qr-card-item").forEach(c=>{let d=c.textContent.toLowerCase(),u=!r||d.includes(r),x=!a||d.includes(a);c.style.display=u&&x?"flex":"none"})};s&&(s.oninput=l),n&&(n.onchange=l)}var He=oe(()=>{ne();de()});function xt(e){Oe=e}function yt(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function li(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let s=JSON.parse(atob(i));return!!(!s||s.exp&&Date.now()>=s.exp*1e3)}catch{return!0}}function ye(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||li(i)?(yt(),null):t}catch{return yt(),null}}function di(e){let t=typeof e=="object"&&e||Oe||ye();return t?t.role==="admin"||!!t.isAdmin:!1}function xe(){try{let e=Oe||ye();return!e||!e.email?!1:!!(di(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function tt(){if(xe())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function it(){if(xe())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{v("\u26A0\uFE0F Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function ot(){if(xe())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function nt(){if(xe())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function wt(e,t,i="#0e1a33",s="#ffffff",n=256){if(typeof qrcode!="function"||!e)return;let l=qrcode(0,"M");l.addData(t),l.make();let r=l.getModuleCount(),a=2,c=n/(r+2*a);e.width=e.height=n;let d=e.getContext("2d");d.fillStyle=s,d.fillRect(0,0,n,n),d.fillStyle=i;for(let u=0;u<r;u++)for(let x=0;x<r;x++)l.isDark(u,x)&&d.fillRect(Math.floor((a+x)*c),Math.floor((a+u)*c),Math.ceil(c),Math.ceil(c))}function qe(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function Qe(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function Me(e="pro"){Fe=(e||"pro").toLowerCase();let t=o("#checkoutModal");if(!t)return;M('input[name="checkoutPlan"]',t).forEach(n=>{let l=n.closest(".checkout-plan-card");n.value===Fe?(n.checked=!0,l?.classList.add("active")):(n.checked=!1,l?.classList.remove("active"))});let s=ye();s?(s.name&&o("#payName")&&(o("#payName").value=s.name),s.email&&o("#payEmail")&&(o("#payEmail").value=s.email)):(o("#payName")&&(o("#payName").value=""),o("#payEmail")&&(o("#payEmail").value="")),t.removeAttribute("hidden"),t.hidden=!1,t.style.display="flex",qe()}function Se(){let e=o("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.display="",Qe())}function kt(){document.addEventListener("click",d=>{d.target.closest("#topbarProBadge, #homePlanBadge, .topbar-pro-badge, .core-pro-badge, .topbar-upgrade-btn")&&(d.preventDefault(),Me("pro"))}),document.addEventListener("keydown",d=>{if(d.key!=="Enter"&&d.key!==" ")return;d.target.closest("#topbarProBadge, #homePlanBadge, .topbar-pro-badge, .core-pro-badge, .topbar-upgrade-btn")&&(d.preventDefault(),Me("pro"))});let e=o("#checkoutModal");if(!e)return;o("#checkoutCloseBtn")?.addEventListener("click",Se),e.addEventListener("click",d=>{d.target===e&&Se()}),window.addEventListener("keydown",d=>{d.key==="Escape"&&!e.hidden&&Se()}),e.addEventListener("wheel",d=>d.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",d=>d.stopPropagation(),{passive:!0}),M(".checkout-modal-overlay, .create-modal-overlay").forEach(d=>{d.addEventListener("wheel",u=>u.stopPropagation(),{passive:!0}),d.addEventListener("touchmove",u=>u.stopPropagation(),{passive:!0})});let t=o("#cycleMonthly"),i=o("#cycleAnnual"),s=()=>{let d=ci[je];o("#pricePro")&&(o("#pricePro").innerHTML=`${d.pro}<small>/mo</small>`),o("#priceBusiness")&&(o("#priceBusiness").innerHTML=`${d.business}<small>/mo</small>`),o("#priceEnterprise")&&(o("#priceEnterprise").innerHTML=`${d.enterprise}<small>/mo</small>`)};t?.addEventListener("click",()=>{je="monthly",t.classList.add("active"),i?.classList.remove("active"),s()}),i?.addEventListener("click",()=>{je="annual",i.classList.add("active"),t?.classList.remove("active"),s()}),M(".checkout-plan-card",e).forEach(d=>{d.addEventListener("click",()=>{M(".checkout-plan-card",e).forEach(x=>x.classList.remove("active")),d.classList.add("active");let u=d.querySelector('input[type="radio"]');u&&(u.checked=!0,Fe=u.value)})});let n=o("#payCardNum");n&&n.addEventListener("input",d=>{let u=d.target.value.replace(/\D/g,"").slice(0,16);u=u.replace(/(\d{4})(?=\d)/g,"$1 "),d.target.value=u;let x=o("#payCardBrand");x&&(/^4/.test(u)?x.textContent="VISA":/^5[1-5]/.test(u)?x.textContent="MC":/^3[47]/.test(u)?x.textContent="AMEX":x.textContent="CARD")});let l=o("#payExp");l&&l.addEventListener("input",d=>{let u=d.target.value.replace(/\D/g,"").slice(0,4);u.length>2&&(u=u.slice(0,2)+" / "+u.slice(2)),d.target.value=u});let r=o("#checkoutPaymentForm");r&&r.addEventListener("submit",d=>{d.preventDefault();let u=o("#btnStripeCheckout");u?u.click():v("Checkout requires Stripe gateway configuration.")});let a=o("#btnStripeCheckout");a&&a.addEventListener("click",async()=>{let d=a.innerHTML;a.disabled=!0,a.innerHTML="<span>\u23F3 Connecting to Stripe Secure Gateway...</span>";let u=ye(),x=o("#payEmail")?.value.trim()||u&&u.email||"",f=o("#payName")?.value.trim()||u&&u.name||"";try{let p=await(await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:Fe,billingCycle:je,userEmail:x,userName:f})})).json();if(p.url){window.location.href=p.url;return}v(p.message||p.error||"Unable to connect to Stripe. Please try again.")}catch{v("Connection error. Please try again.")}finally{a.disabled=!1,a.innerHTML=d}}),setTimeout(async()=>{let d=window.location.hash||"";if(!d.includes("checkout-success"))return;let u=new URLSearchParams(d.split("?")[1]||""),x=u.get("session_id"),f=u.get("plan")||"Core PRO";if(x)try{let p=await(await fetch(`/api/stripe/verify-session/${encodeURIComponent(x)}`)).json();if(p.ok&&p.verified){let m=ye()||{email:p.userEmail,isVerified:!0};m.isPro=!0,m.plan=p.plan||f,m.subscribedAt=new Date().toISOString(),si.set("hea_session",m),ri.set("hea_session",m),window.appShell&&typeof Ie=="function"&&Ie(m.plan),v(`\u{1F389} Payment Confirmed by Stripe! Your ${m.plan} subscription is active!`),window.location.hash="#dashboard"}}catch{}},400)}var Oe,si,ri,je,Fe,ci,Ue=oe(()=>{ne();Oe=null;si={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},ri={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};Oe=ye();window.isUserPro=xe;window.canCreateLinkOrQr=tt;window.recordFreeCreation=it;window.canChatWithAssist=ot;window.recordFreeChat=nt;window.lockModalScroll=qe;window.unlockModalScroll=Qe;je="monthly",Fe="pro",ci={monthly:{growth:"Rs 1,499",pro:"Rs 1,499",business:"Rs 4,999",enterprise:"Rs 29,999"},annual:{growth:"Rs 1,199",pro:"Rs 1,199",business:"Rs 3,999",enterprise:"Rs 23,999"}};window.openCheckoutModal=Me;window.closeCheckoutModal=Se});function Ve(e){let t="link",i="7d",s=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let n=new Date().getHours(),l=n<12?"Good morning":n<18?"Good afternoon":"Good evening",r=(b.appUser.name||"Account").split(" ")[0];e.innerHTML=`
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
                <span class="kpi-trend" id="kpiTotalLinksTrend">\u2014</span>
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
                <span class="kpi-trend" id="kpiTotalClicksTrend">\u2014</span>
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
                <span class="kpi-trend" id="kpiUniqueVisitorsTrend">\u2014</span>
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
                <span class="kpi-trend" id="kpiTopPerformerTrend">\u2014</span>
              </div>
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
              <span class="live-text" id="homeLiveText">Live Activity \xB7 Real-time telemetry</span>
              <div class="live-avatars" id="homeLiveAvatars" style="display:none;"></div>
              <span class="live-more-text" id="homeLiveMoreText" style="display:none;"></span>
            </div>
            <div class="core-pro-badge" id="homePlanBadge" onclick="window.openCheckoutModal && window.openCheckoutModal('pro')" style="cursor:pointer;">
              <span>\u{1F451}</span> Pro Active
            </div>
          </div>

          <div class="hero-main-row">
            <div class="hero-text-block">
              <h2 class="hero-greeting-title">${l}, ${r}! \u{1F680}</h2>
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
              <span>Create Now</span> \u2192
            </button>
          </form>

          <div id="homeShortenResult" class="home-shorten-result" style="display:none;margin-bottom:14px;"></div>

          <!-- Quick Actions Line -->
          <div class="hero-quick-actions-row">
            <span class="hero-quick-label">Quick actions:</span>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.openCreateModal('link')">
              <img src="/images/link-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;" /> Customize Link
            </button>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.navigate('qr')">
              <img src="/images/qr-3d.jpg" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;border-radius:3px;vertical-align:middle;" /> Custom QR Design
            </button>
            <button type="button" class="hero-action-pill" onclick="if(window.appShell) window.appShell.navigate('pages')">
              <img src="/images/bio-page-3d.png" alt="" width="16" height="16" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;" /> New Bio Page
            </button>
          </div>
        </div>

        <!-- Right: Stacked Calendar & Velocity Widgets -->
        <div class="dash-right-stack">
          
          <!-- Widget 1: Calendar Week -->
          <div class="calendar-widget-card" id="homeCalendarWidget">
            <div class="widget-header-row">
              <div class="widget-title" id="homeCalTitle" style="display:flex;align-items:center;gap:8px;"><img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> Calendar</div>
              <button type="button" class="widget-dropdown-btn">Current Week \u02C7</button>
            </div>
            <div class="cal-week-grid" id="homeCalGrid">
              <!-- Dynamically populated -->
            </div>
          </div>

          <!-- Widget 2: Visitor Velocity Chart -->
          <div class="velocity-widget-card" id="homeVelocityWidget">
            <div class="widget-header-row">
              <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/velocity-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> Visitor Velocity</div>
              <span id="homeVelocityTrendBadge" style="background:#e2e8f0;color:#64748b;padding:3px 8px;border-radius:9999px;font-size:11.5px;font-weight:700;">\u2014</span>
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
              <span class="overview-pct" id="overviewVisitorsPct">\u2014</span>
            </div>
            <!-- Clicks -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/clicks-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewClicksNum">0</span>
              <span class="overview-lbl">Clicks</span>
              <span class="overview-pct" id="overviewClicksPct">\u2014</span>
            </div>
            <!-- Links -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/link-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewLinksNum">0</span>
              <span class="overview-lbl">Links</span>
              <span class="overview-pct" id="overviewLinksPct">\u2014</span>
            </div>
            <!-- Avg Clicks / Link -->
            <div class="overview-col">
              <div class="overview-icon-badge" style="background:transparent !important;"><img src="/images/avg-clicks-3d.png" alt="" width="28" height="28" style="width:28px;height:28px;object-fit:contain;" /></div>
              <span class="overview-num" id="overviewAvgClicksNum">0</span>
              <span class="overview-lbl">Avg. clicks / link</span>
              <span class="overview-pct" id="overviewAvgClicksPct">\u2014</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Recent Links -->
        <div class="bottom-widget-card" id="homeRecentLinksCard">
          <div class="widget-header-row">
            <div class="widget-title" style="display:flex;align-items:center;gap:8px;"><img src="/images/link-3d.png" alt="" width="20" height="20" style="width:20px;height:20px;object-fit:contain;" /> Recent Links</div>
            <a href="#links" class="view-all-link" onclick="window.appShell && window.appShell.navigate('links'); return false;">View All \u2192</a>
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
            <a href="#analytics" class="view-all-link" onclick="window.appShell && window.appShell.navigate('analytics'); return false;">View All \u2192</a>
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
  `;async function a($=i){i=$;let w=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),T={"Content-Type":"application/json"};w&&(T.Authorization="Bearer "+w);try{let h=await fetch(`/api/dashboard/summary?range=${encodeURIComponent($)}&tz=${encodeURIComponent(s)}`,{headers:T});if(!h.ok)return;let S=await h.json();c(S)}catch(h){console.warn("[Dashboard] Summary fetch error:",h)}}function c($){if(!$)return;let w=$.totals||{},T=$.trends||{},h=o("#kpiTotalLinksVal");h&&(h.textContent=at(w.links||0));let S=o("#kpiTotalLinksTrend");S&&(S.textContent=he(T.linksPct));let E=o("#kpiTotalClicksVal");E&&(E.textContent=fe(w.humanClicks||0));let I=o("#kpiTotalClicksTrend");I&&(I.textContent=he(T.clicksPct));let q=o("#kpiUniqueVisitorsVal");q&&(q.textContent=fe(w.uniqueVisitors||0));let F=o("#kpiUniqueVisitorsTrend");F&&(F.textContent=he(T.visitorsPct));let G=o("#kpiTopPerformerVal");if(G)if($.topPerformer&&$.topPerformer.clicks>0){G.textContent=fe($.topPerformer.clicks);let X=G.closest(".kpi-card");X&&(X.title=`${$.topPerformer.title||$.topPerformer.slug} (${$.topPerformer.clicks} clicks)`)}else G.textContent="0";let Q=o("#kpiTopPerformerTrend");Q&&(Q.textContent=$.topPerformer&&$.topPerformer.clicks>0?$.topPerformer.slug||"Top":"\u2014");let R=o("#homePlanBadge");R&&$.plan&&($.plan.isPaid?(R.innerHTML=`<span>\u{1F451}</span> ${$.plan.badge||$.plan.name}`,R.style.background="",R.style.color="",R.style.borderColor=""):(R.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",R.style.background="linear-gradient(135deg, #0070f3, #0050d0)",R.style.color="#ffffff",R.style.borderColor="transparent",R.style.cursor="pointer"));let W=$.activeNow&&$.activeNow.visitors?$.activeNow.visitors:0,V=o("#homeLiveDot"),U=o("#homeLiveText"),D=o("#homeLiveAvatars"),P=o("#homeLiveMoreText");U&&(W>0?(U.textContent=`Live Activity \xB7 ${W} visitor${W===1?"":"s"} right now`,V&&(V.style.background="#10b981"),D&&(D.style.display="flex",D.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${W>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${W>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),P&&W>3?(P.style.display="inline",P.textContent=`+${W-3} more`):P&&(P.style.display="none")):(U.textContent="Live Activity \xB7 No active visitors right now",V&&(V.style.background="#94a3b8"),D&&(D.style.display="none"),P&&(P.style.display="none"))),d($.timeseries||[]),u($.timeseries||[],$.peak,T.clicksPct);let ee=o("#overviewVisitorsNum");ee&&(ee.textContent=fe(w.uniqueVisitors||0));let se=o("#overviewVisitorsPct");se&&(se.textContent=he(T.visitorsPct));let le=o("#overviewClicksNum");le&&(le.textContent=fe(w.humanClicks||0));let pe=o("#overviewClicksPct");pe&&(pe.textContent=he(T.clicksPct));let _=o("#overviewLinksNum");_&&(_.textContent=at(w.links||0));let K=o("#overviewLinksPct");K&&(K.textContent=he(T.linksPct));let N=o("#overviewAvgClicksNum");N&&(N.textContent=String(w.avgClicksPerLink||0));let ie=o("#overviewAvgClicksPct");ie&&(ie.textContent=w.links>0?"avg/link":"\u2014"),x($.recentLinks||[]),f($.referrers||[],w.humanClicks||0)}function d($){let w=new Date,T=o("#homeCalTitle");if(T){let Q=w.toLocaleString("en-US",{month:"long",year:"numeric"});T.innerHTML=`<img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> ${Q}`}let h=o("#homeCalGrid");if(!h)return;let S=new Date,I=(S.getDay()+6)%7,q=new Date(S);q.setDate(S.getDate()-I);let F=["MON","TUE","WED","THU","FRI","SAT","SUN"],G="";for(let Q=0;Q<7;Q++){let R=new Date(q);R.setDate(q.getDate()+Q);let W=R.toDateString()===S.toDateString(),V=R.getFullYear(),U=String(R.getMonth()+1).padStart(2,"0"),D=String(R.getDate()).padStart(2,"0"),P=`${V}-${U}-${D}`,ee=$.find(le=>(le.date||le.t||"").startsWith(P)),se=ee&&ee.clicks||0;G+=`
        <div class="cal-day-col ${W?"active":""}" data-date="${P}" title="${se} click${se===1?"":"s"}" style="cursor:pointer;" onclick="this.parentElement.querySelectorAll('.cal-day-col').forEach(c => c.classList.remove('active')); this.classList.add('active');">
          <span class="cal-day-name">${F[Q]}</span>
          <span class="cal-day-number">${R.getDate()}</span>
          <span style="font-size:9px;color:${W?"#ffffff":"#94a3b8"};font-weight:700;margin-top:2px;">${se>0?fe(se):"0"}</span>
        </div>
      `}h.innerHTML=G}function u($,w,T){let h=o("#homeVelocityTrendBadge");if(h){let _=he(T);h.textContent=_,T!=null&&!isNaN(T)?(h.style.background=T>=0?"#dcfce7":"#fee2e2",h.style.color=T>=0?"#16a34a":"#dc2626"):(h.style.background="#e2e8f0",h.style.color="#64748b")}let S=o("#homeVelocityArea"),E=o("#homeVelocityLine"),I=o("#homeVelocityDots"),q=o("#homeVelocityXAxis"),F=o("#homeVelocityTooltip");if(!$||$.length===0){E&&E.setAttribute("d","M 38 80 L 325 80"),S&&S.setAttribute("d",""),I&&(I.innerHTML=""),q&&(q.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),F&&(F.style.display="none");return}let G=Math.max(w?w.clicks:0,5),Q=38,R=325,W=18,V=80,U=R-Q,D=V-W,P=$.map((_,K)=>{let N=Q+K/Math.max($.length-1,1)*U,ie=_.clicks||0,X=V-ie/G*D;return{x:N,y:X,label:_.label||_.date||_.t||"",clicks:ie}}),ee=`M ${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;for(let _=1;_<P.length;_++){let K=P[_-1],N=P[_],ie=K.x+(N.x-K.x)/2,X=K.y,ue=K.x+(N.x-K.x)/2,be=N.y;ee+=` C ${ie.toFixed(1)} ${X.toFixed(1)}, ${ue.toFixed(1)} ${be.toFixed(1)}, ${N.x.toFixed(1)} ${N.y.toFixed(1)}`}let se=P[P.length-1],le=`${ee} L ${se.x.toFixed(1)} ${V} L ${P[0].x.toFixed(1)} ${V} Z`;E&&E.setAttribute("d",ee),S&&S.setAttribute("d",le);let pe="";if(P.forEach((_,K)=>{let N=w&&w.index===K&&_.clicks>0;pe+=`
        <circle cx="${_.x.toFixed(1)}" cy="${_.y.toFixed(1)}" r="${N?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${N?"2":"1.5"}">
          <title>${_.label}: ${_.clicks} clicks</title>
        </circle>
      `}),I&&(I.innerHTML=pe),F)if(w&&w.clicks>0&&P[w.index]){let _=P[w.index],K=(_.x/340*100).toFixed(1);F.style.left=`${K}%`,F.style.top=`${Math.max(_.y-20,2).toFixed(1)}px`,F.textContent=fe(w.clicks),F.style.display="block"}else F.style.display="none";if(q){let _="",K=Math.ceil(P.length/7);for(let N=0;N<P.length;N+=K){let ie=P[N],X=w&&w.index===N&&ie.clicks>0;_+=`<span style="font-size:9px;color:${X?"#0A6CFF":"#94a3b8"};font-weight:${X?"800":"600"};">${ie.label}</span>`}q.innerHTML=_}}function x($){let w=o("#homeRecentLinksList");if(!w)return;if(!$||$.length===0){w.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let T="";$.slice(0,5).forEach(h=>{let S=h.dest||"",E=h.shortUrl||`/${h.slug}`,I=E.replace(/^https?:\/\//,""),q=h.clicks||0,F="M 2 14 L 40 14";if(Array.isArray(h.sparkline)&&h.sparkline.length>1){let G=Math.max(...h.sparkline,1);F="M "+h.sparkline.map((R,W)=>{let V=2+W/(h.sparkline.length-1)*38,U=16-R/G*12;return`${V.toFixed(1)} ${U.toFixed(1)}`}).join(" L ")}T+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box">\u{1F517}</div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${S}">${S}</span>
              <a href="${E}" target="_blank" rel="noopener" class="recent-short-slug">${I}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${fe(q)} click${q===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${F}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" onclick="window.appShell && window.appShell.copy('${E}')">\u{1F4CB}</button>
          </div>
        </div>
      `}),w.innerHTML=T}function f($,w){let T=o("#homeReferrersBody");if(!T)return;if(!$||$.length===0||w===0){T.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let h=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],S=2*Math.PI*36,E=0,I="",q="";$.forEach((G,Q)=>{let R=h[Q%h.length],W=Math.max(0,Math.min(100,Number(G.percent)||0)),V=W/100*S,U=S-V;I+=`
        <circle cx="50" cy="50" r="36" stroke="${R}" stroke-width="14" fill="none"
                stroke-dasharray="${V.toFixed(1)} ${U.toFixed(1)}" stroke-dashoffset="${(-E).toFixed(1)}"/>
      `,E+=V,q+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${R};"></span>
            <span>${G.name||"Direct"}</span>
          </div>
          <span class="legend-val">${W}%</span>
        </div>
      `});let F=$[0]||{name:"Direct",percent:100};T.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${I}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${F.percent}%</span>
          <span class="donut-pct-label">${F.name}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${q}
      </div>
    `}let g=o("#homeOverviewRangeSelect");g&&(g.value=i,g.onchange=$=>{a($.target.value)}),a(i),window.__heaLivePollTimer=setInterval(()=>{document.body.contains(e)?a(i):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let p=o("#tabShortLinkOpt"),m=o("#tabQrCodeOpt"),C=o("#homeShortenInput"),y=o("#homeInputIcon"),k=o("#homeHeroGraphicImg");p&&m&&C&&(p.onclick=()=>{t="link",p.classList.add("active"),m.classList.remove("active"),C.placeholder="Paste destination URL to generate a short link...",y&&(y.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),k&&(k.src="/images/link-3d.png")},m.onclick=()=>{t="qr",m.classList.add("active"),p.classList.remove("active"),C.placeholder="Enter a URL to create a Vector QR Code...",y&&(y.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),k&&(k.src="/images/qr-3d.jpg")});let L=o("#homeShortenForm");L&&(L.onsubmit=async $=>{$.preventDefault();let w=o("#homeShortenInput").value.trim(),T=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!w)return;let h=o("#homeSubmitBtn");h&&(h.disabled=!0,h.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let S=await Pe(w,"",T),E=S&&S.id||"lnk_"+Date.now();H("qr-detail",E)}else{let S=await Pe(w,"",T),E=o("#homeShortenResult");if(E&&S){let I=S.realShort&&S.realShort!==w?S.realShort:S.url&&S.url!==w?S.url:`${window.location.protocol}//${T}/${S.slug}`;E.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${I}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;">${I}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" onclick="window.appShell && window.appShell.copy('${I}')" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${I}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,E.style.display="block",o("#homeShortenInput")&&(o("#homeShortenInput").value=""),a(i)}}}finally{h&&(h.disabled=!1,h.innerHTML="<span>Create Now</span> \u2192")}})}var Ct=oe(()=>{ne();de();He();Ue()});function De(e,t){let i=window.location.origin,s=re(),n=t||(s.length===0?"empty":"list");function l(){if(n==="empty"){e.innerHTML=`

        <div class="view-header">
          <div class="header-title-col">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>QR Codes</h2>
              <span class="view-header-badge" style="background:rgba(16,185,129,0.1);color:#059669;border:1px solid rgba(16,185,129,0.25);">
                <span>\u25A6</span> Dynamic Vector
              </span>
            </div>
            <p class="view-subtitle">
              Design dynamic vector QR codes with custom colors, embedded logos, and real-time scan analytics.
            </p>
          </div>
          <div class="header-actions-col">
            <button class="header-secondary-btn" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;font-size:13px;font-weight:700;cursor:pointer;" id="btnViewAllQr">
              View All Codes (${s.length})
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

          <div style="margin-top:10px;">

            <a href="#analytics" style="color:#38bdf8;font-size:13px;text-decoration:none;">Learn more \u2192</a>

          </div>

        </div>

      `,o("#btnLaunchQrForm").onclick=()=>{n="create",l()};let f=o("#btnViewAllQr");f&&(f.onclick=()=>{n="list",l()});return}if(n==="create"){e.innerHTML=`

        <div class="view-header">

          <div style="display:flex;align-items:center;gap:12px;">

            <button class="sso-btn" id="btnBackToQrList" style="width:auto;padding:6px 12px;">\u2190</button>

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

              <span style="color:#0b132b;font-weight:600;font-size:13px;">{ } UTM parameters \u{1F451}</span>

              <label class="app-toggle-switch"><input type="checkbox" checked><span class="app-toggle-slider"></span></label>

            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

              <span style="color:#0b132b;font-weight:600;font-size:13px;">\u23F1\uFE0F Code expiration \u{1F451}</span>

              <label class="app-toggle-switch"><input type="checkbox"><span class="app-toggle-slider"></span></label>

            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;">

              <div>

                <div style="color:#0b132b;font-weight:600;font-size:13px;">\u{1F500} Dynamic routing \u{1F451}</div>

                <div style="font-size:11px;color:#94a3b8;">Send visitors to different destinations based on device</div>

              </div>

              <label class="app-toggle-switch"><input type="checkbox" checked><span class="app-toggle-slider"></span></label>

            </div>

            <div style="display:flex;gap:12px;margin-top:24px;">

              <button class="auth-submit-btn" id="btnDesignYourCode" style="width:auto;padding:10px 24px;">Design your code \u2192</button>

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

      `,setTimeout(()=>{let f=o("#qrCreatePreviewCanvas");f&&typeof window.drawQR=="function"&&window.drawQR(f,window.location.origin,"#00d2ff","#ffffff",180)},30),o("#btnBackToQrList").onclick=()=>{n="list",l()},o("#btnCancelQrCreate").onclick=()=>{n="list",l()},o("#btnDesignYourCode").onclick=async()=>{let f=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!f.allowed){window.appShell.toast(f.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let g=o("#qrInputDest").value.trim(),p=o("#qrInputTitle").value.trim()||"Custom QR Code";if(!g){alert("Please enter destination URL");return}let m=ve(6),C=`${i}/${m}`,y=j();if(!y){window.appShell.toast("Please log in to create QR codes");return}let k={id:"lnk_"+Date.now(),title:p,dest:g,slug:m,url:C,realShort:C,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let[L,$]=await Promise.all([fetch("/api/qrs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+y},body:JSON.stringify({title:p,dest:g,color:b.appUser&&b.appUser.selectedQrColor||"#0070f3"})}),fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+y},body:JSON.stringify({dest:g,slug:m,title:p,tag:"QR Campaign",qr:!0,realShort:C})})]);if(!$.ok){let T=await $.json().catch(()=>({}));window.appShell.toast(T.error||"Failed to create QR code");return}let w=await $.json();if(w&&w.link&&(k=Ce(w.link)),L&&L.ok){let T=await L.json();T&&T.qr&&(T.qr._id||T.qr.id)&&(k.qrId=T.qr._id||T.qr.id,k.id=k.qrId)}}catch(L){window.appShell.toast(L.message||"Unable to reach server");return}b.cachedLinks.unshift(k),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),H("qr-detail",k.id)};return}e.innerHTML=`

      <div class="view-header">
        <div class="header-title-col">
          <div style="display:flex;align-items:center;gap:10px;">
            <h2>QR Codes</h2>
            <span class="view-header-badge" style="background:rgba(16,185,129,0.1);color:#059669;border:1px solid rgba(16,185,129,0.25);">
              <span>\u25A6</span> Dynamic Vector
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

      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;font-size:13px;color:#94a3b8;border-bottom:1px solid rgba(255,255,255,0.08);margin-bottom:16px;">

        <div style="display:flex;gap:16px;align-items:center;">

          <span>${s.length} total codes</span>

          <span style="cursor:pointer;" onclick="window.appShell.downloadQrPNG()">Export</span>

          <span style="cursor:pointer;">Hide</span>

          <span style="cursor:pointer;">Tag</span>

        </div>

        <select class="home-domain-select" style="padding:4px 8px;font-size:12px;">

          <option>Show: Active</option>

        </select>

      </div>

      <!-- QR Card Items matching screenshot -->

      <div id="qrCardsContainer">

        ${(()=>{let f=window.location.origin;return s.map((g,p)=>{let C=(g.realShort&&g.realShort!==g.dest&&g.realShort.length<60?g.realShort:`${f}/${g.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${g.createdAt||""}" data-scans="${g.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${g.id}')">
                  <canvas id="qrCardCanvas_${p}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">\u{1F310} ${g.tag||"Website"}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${g.id}')">${g.title}</h4>
                  <div class="qr-dest-text" title="${g.dest}">\u21B3 ${g.dest}</div>
                  <div class="qr-meta-row">
                    <span>\u{1F451} ${g.scans||0} scans</span>
                    <span>\u{1F4C5} ${g.createdAt}</span>
                    <span title="${C}">\u{1F517} ${C}</span>
                    <span>\u{1F3F7} No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${g.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${g.slug}', ${p})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${g.qrId||g.id||""}', '${g.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,o("#btnNewQrHero").onclick=()=>{n="create",l()};let r=o("#qrSearchInput"),a=o("#btnQrDateFilter"),c=o("#btnQrExtraFilter"),d=0,u=0,x=()=>{let f=(r?r.value:"").toLowerCase(),g=Date.now();M(".qr-card-item").forEach(p=>{let m=!f||p.textContent.toLowerCase().includes(f),C=!0;if(d>0){let L=Date.parse(p.dataset.created||"");isNaN(L)||(C=g-L<=d*864e5)}let y=!0,k=parseInt(p.dataset.scans||"0",10)||0;u===1&&(y=k>0),u===2&&(y=k===0),p.style.display=m&&C&&y?"flex":"none"})};if(r&&(r.oninput=x),a){let f=[0,1,7,30],g={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};a.onclick=()=>{d=f[(f.indexOf(d)+1)%f.length];let p=a.querySelector("span");p&&(p.textContent=g[d]),a.style.borderColor=d>0?"#0070f3":"",a.style.color=d>0?"#0070f3":"",x()}}if(c){let f=["Add filters","Filter: Has scans","Filter: 0 scans"];c.onclick=()=>{u=(u+1)%3;let g=c.querySelector("span");g&&(g.textContent=f[u]),c.style.borderColor=u>0?"#0070f3":"",c.style.color=u>0?"#0070f3":"",x()}}setTimeout(()=>{s.forEach((f,g)=>{let p=o(`#qrCardCanvas_${g}`);p&&typeof window.drawQR=="function"&&window.drawQR(p,f.realShort||f.url||f.dest||f.url||i+"/"+(f.slug||""),b.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}l()}function St(e,t){let i=window.location.origin;b.activeQrId=t||"";let s=re(),n=s.find(l=>l.id===b.activeQrId||l.slug===b.activeQrId)||s[0];if(!n){H("qr","create");return}e.innerHTML=`

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">

      <div style="display:flex;align-items:center;gap:12px;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;" onclick="window.appShell.navigate('qr')">\u2190</button>

        <h2 style="font-size:24px;font-weight:800;color:#0070f3;margin:0;">${n.title}</h2>

        <button class="topbar-icon-btn" title="Edit title" onclick="alert('Editing QR code title')">\u270F\uFE0F</button>

        <button class="topbar-icon-btn" title="More">\xB7\xB7\xB7</button>

      </div>

      <div style="display:flex;gap:12px;">

        <button class="auth-submit-btn" style="width:auto;margin:0;padding:10px 18px;display:flex;align-items:center;gap:8px;" onclick="window.appShell.downloadQrPNG('${n.slug}')">

          <span>\u{1F4E5}</span> Download PNG

        </button>

        <button class="sso-btn" style="width:auto;margin:0;padding:10px 18px;display:flex;align-items:center;gap:8px;" onclick="window.appShell.downloadQrSVG('${n.slug}')">

          <span>\u{1F4D0}</span> Download SVG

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

            <span>\u{1F310}</span> Website / URL

          </div>

        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Destination</div>

          <div style="color:#0070f3;font-size:13px;word-break:break-all;">\u21B3 ${n.dest}</div>

        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Short link</div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#0070f3;font-size:14px;font-weight:700;">${(n.realShort&&n.realShort!==n.dest&&n.realShort.length<60?n.realShort:i+"/"+(n.slug||"lnk")).replace(/^https?:\/\//,"")}</span>
            <button class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;" onclick="window.appShell.copy('${n.realShort&&n.realShort!==n.dest&&n.realShort.length<60?n.realShort:i+"/"+(n.slug||"lnk")}')">\u{1F4CB} Copy</button>
          </div>
        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Tags</div>

          <div style="color:#64748b;font-size:13px;">\u{1F3F7}\uFE0F ${n.tag||"No tags"}</div>

        </div>

        <div>

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Created on</div>

          <div style="color:#64748b;font-size:13px;">${n.createdAt}</div>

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

          ${["#ff007f","#0070f3","#10b981","#0b132b","#ff9900"].map(l=>`

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${l};border:2px solid ${b.appUser.selectedQrColor===l?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${l}')"></button>

          `).join("")}

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 20px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:600;margin-bottom:14px;" onclick="window.appShell.toast('Custom QR design saved!')">

          \u{1F3A8} Customize frame &amp; colors

        </button>

        <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">

          <span style="color:#0070f3;font-size:13px;font-weight:700;">${(n.realShort&&n.realShort!==n.dest?n.realShort:n.slug?i.replace(/^https?:\/\//,"")+"/"+n.slug:n.dest||"").replace(/^https?:\/\//,"")}</span>

          <span style="color:#64748b;cursor:pointer;">\xB7\xB7\xB7</span>

        </div>

      </div>

    </div>

    <!-- Dynamic routing section (Screenshot 12.02.39 AM 3) -->

    <div class="dash-white-card" style="margin-bottom:24px;">

      <div style="display:flex;justify-content:space-between;align-items:flex-start;">

        <div>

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

        <div>

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;">Code analytics \u2014 ${n.dest.slice(0,45)}...</h3>

          <a href="#analytics" style="color:#0070f3;font-size:13px;font-weight:600;text-decoration:none;">\u21C4 Switch to all links</a>

        </div>

        <div style="display:flex;gap:10px;align-items:center;">

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;">\u{1F4C5} Time Period: Last 7 days</button>

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;color:#fbbf24;border-color:rgba(251,191,36,0.3);">

            \u{1F451} Compare to a QR Code \u2197

          </button>

          <button class="topbar-icon-btn" title="Export data">\u{1F4E5}</button>

        </div>

      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">

        <span style="font-size:14px;font-weight:700;color:#0b132b;">Scans over time</span>

        <span class="verified-tag" style="background:rgba(251,191,36,0.15);color:#fbbf24;border:1px solid rgba(251,191,36,0.3);font-size:10px;padding:3px 8px;">\u{1F451} UPGRADE</span>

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

  `,setTimeout(()=>{let l=o("#qrDetailCanvas");l&&typeof window.drawQR=="function"&&window.drawQR(l,n.realShort||n.url||n.dest||n.url||i+"/"+(n.slug||""),b.appUser.selectedQrColor||"#ff007f","#ffffff",200)},50)}function $t(e){b.appUser.selectedQrColor=e;let t=o("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,"https://tinyurl.com/3WeOEOz",e,"#ffffff",200),v(`QR code color updated to ${e}`)}function st(e,t){let i=(typeof t=="number"?o(`#qrCardCanvas_${t}`):null)||o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(i){let s=document.createElement("a");s.href=i.toDataURL("image/png"),s.download=`healink-qr-${e||"code"}.png`,s.click(),v("Downloaded high-resolution SCAN ME QR code (PNG)!")}else v("Downloaded high-resolution SCAN ME QR code (PNG)!")}function Tt(e){let t=o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(!t){v("Downloaded QR vector SVG!");return}try{let i=t.width||200,s=t.height||200,r=t.getContext("2d").getImageData(0,0,i,s).data,a="",c=Math.max(1,Math.floor(i/35));for(let g=0;g<s;g+=c)for(let p=0;p<i;p+=c){let m=(g*i+p)*4,C=r[m],y=r[m+1],k=r[m+2];if(r[m+3]>100&&(C<240||y<240||k<240)){let $="#"+(16777216+(C<<16)+(y<<8)+k).toString(16).slice(1);a+=`<rect x="${p}" y="${g}" width="${c}" height="${c}" fill="${$}"/>
`}}let d=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${i}" height="${s}" viewBox="0 0 ${i} ${s}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${a}

</svg>`,u=new Blob([d],{type:"image/svg+xml;charset=utf-8"}),x=URL.createObjectURL(u),f=document.createElement("a");f.href=x,f.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(f),f.click(),document.body.removeChild(f),URL.revokeObjectURL(x),v("Downloaded print-ready Vector QR Code (SVG)!")}catch{st(e)}}var Ge=oe(()=>{ne();de();Ue()});function Be(e,t){function i(y){if(!y||typeof y!="string")return!1;let k=y.replace("#","").trim();if(k.length<6)return!1;let L=parseInt(k.substring(0,2),16),$=parseInt(k.substring(2,4),16),w=parseInt(k.substring(4,6),16);return(L*299+$*587+w*114)/1e3>140}function s(y){return y.textColor&&y.textColor!=="#ffffff"&&y.textColor!=="#fff"?!0:i(y.bgColor)}let n=rt(),l=window.location.origin,r=t||(n.length===0?"catalog":"list"),a="All templates",c=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository (\u2605 18.4k)",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}],d=c[0],u="#00c6ff",x="healink.store";function f(y,k="currentColor"){switch(y){case"instagram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;case"mail":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;case"youtube":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${k}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${k}"></polygon></svg>`;case"x":return`<svg width="14" height="14" viewBox="0 0 24 24" fill="${k}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"spotify":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${k}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${k}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${k}"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${k}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"telegram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${k}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${k}" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>`}}function g(y){switch(y.avatarType){case"hotel":return`<div style="width:52px;height:52px;border-radius:50%;background:#1e2536;border:2px solid #c5a059;display:grid;place-items:center;box-shadow:0 6px 18px rgba(197, 160, 89, 0.35);">

          <svg width="24" height="24" viewBox="0 0 24 24" fill="#c5a059"><path d="M19 2H5c-1.1 0-2 .9-2 2v17h2v-2h14v2h2V4c0-1.1-.9-2-2-2zm-7 3c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm8 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"/></svg>

        </div>`;case"hh_monogram":return`<div style="width:54px;height:54px;border-radius:50%;background:#ffffff;border:2px solid #1a202c;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,0.15);">

          <span style="font-family:serif;font-weight:900;font-size:24px;color:#1a202c;letter-spacing:-1px;">hH</span>

        </div>`;case"brew_badge":return`<div style="width:54px;height:54px;border-radius:50%;background:#ea580c;border:2px solid #ffffff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(234, 88, 12, 0.4);">

          <span style="font-size:9px;font-weight:900;letter-spacing:1px;color:#ffffff;line-height:1;">THE</span>

          <span style="font-size:11px;font-weight:900;color:#ffffff;line-height:1;">BREW</span>

        </div>`;case"cyber_headphones":return`<div style="width:52px;height:52px;border-radius:50%;background:#090d22;border:2px solid #00c6ff;display:grid;place-items:center;box-shadow:0 0 20px rgba(0, 198, 255, 0.5);">

          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c6ff" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>

        </div>`;case"beauty_dropper":return`<div style="width:52px;height:52px;border-radius:50%;background:#fff1f2;border:2px solid #f43f5e;display:grid;place-items:center;box-shadow:0 6px 18px rgba(244, 63, 94, 0.25);">

          <span style="font-size:22px;">\u2728</span>

        </div>`;case"terminal_code":return`<div style="width:52px;height:52px;border-radius:50%;background:#0a0f1d;border:2px solid #D4FF24;display:grid;place-items:center;box-shadow:0 0 18px rgba(212, 255, 36, 0.45);">

          <span style="font-family:monospace;font-weight:900;font-size:18px;color:#D4FF24;">&gt;_</span>

        </div>`;case"fitness_apex":return`<div style="width:52px;height:52px;border-radius:50%;background:#131c2e;border:2px solid #10b981;display:grid;place-items:center;box-shadow:0 6px 18px rgba(16, 185, 129, 0.35);">

          <span style="font-size:22px;">\u{1F3CB}\uFE0F</span>

        </div>`;case"chef_crest":return`<div style="width:52px;height:52px;border-radius:50%;background:#141a29;border:2px solid #fbbf24;display:grid;place-items:center;box-shadow:0 6px 18px rgba(251, 191, 36, 0.35);">

          <span style="font-size:22px;">\u{1F377}</span>

        </div>`;case"camera_aperture":return`<div style="width:52px;height:52px;border-radius:50%;background:#181920;border:2px solid #e4e4e7;display:grid;place-items:center;box-shadow:0 6px 18px rgba(255, 255, 255, 0.15);">

          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="14.31" y1="8" x2="20.05" y2="17.94"></line><line x1="9.69" y1="8" x2="21.17" y2="8"></line><line x1="7.38" y1="12" x2="13.12" y2="2.06"></line><line x1="9.69" y1="16" x2="3.95" y2="6.06"></line><line x1="14.31" y1="16" x2="2.83" y2="16"></line><line x1="16.62" y1="12" x2="10.88" y2="21.94"></line></svg>

        </div>`;case"web3_cube":return`<div style="width:52px;height:52px;border-radius:50%;background:#09102b;border:2px solid #38bdf8;display:grid;place-items:center;box-shadow:0 0 20px rgba(56, 189, 248, 0.5);">

          <span style="font-size:22px;">\u{1F310}</span>

        </div>`;case"quill_book":return`<div style="width:52px;height:52px;border-radius:50%;background:#ffffff;border:2px solid #d97706;display:grid;place-items:center;box-shadow:0 6px 16px rgba(217, 119, 6, 0.25);">

          <span style="font-size:22px;">\u{1F4DA}</span>

        </div>`;case"prism_3d":default:return`<div style="width:52px;height:52px;border-radius:50%;background:#111836;border:2px solid #8b5cf6;display:grid;place-items:center;box-shadow:0 0 20px rgba(139, 92, 246, 0.45);">

          <span style="font-size:22px;">\u{1F680}</span>

        </div>`}}function p(y){switch(y.cardType){case"hotel_sunset":return`<div style="width:100%;border-radius:12px;overflow:hidden;background:linear-gradient(180deg, #ea580c 0%, #7c2d12 40%, #0f172a 100%);padding:14px 12px;display:flex;flex-direction:column;justify-content:flex-end;height:100px;box-shadow:inset 0 0 30px rgba(0,0,0,0.5);">

          <div style="font-size:9px;font-weight:800;color:#fde047;text-transform:uppercase;letter-spacing:1px;">Featured Suite</div>

          <div style="font-weight:800;font-size:12px;color:#ffffff;margin-top:2px;">Oceanfront Luxury Villa</div>

          <div style="font-size:10px;color:#cbd5e1;margin-top:1px;">Private infinity pool &amp; concierge</div>

        </div>`;case"armchair":return`<div style="width:100%;border-radius:12px;background:#ffffff;border:1px solid #e2e8f0;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 12px rgba(0,0,0,0.06);">

          <div style="width:48px;height:48px;border-radius:8px;background:#f1f5f9;display:grid;place-items:center;font-size:24px;flex-shrink:0;">\u{1F6CB}\uFE0F</div>

          <div>

            <div style="font-size:10px;font-weight:800;color:#0f766e;text-transform:uppercase;">Our New Arrivals</div>

            <div style="font-weight:800;font-size:12px;color:#1e293b;">Nordic Lounge Chair</div>

            <div style="font-size:10px;color:#64748b;">In stock \xB7 Free shipping</div>

          </div>

        </div>`;case"coffee_bag":return`<div style="width:100%;border-radius:12px;background:#ffffff;border:1px solid #fed7aa;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 12px rgba(234, 88, 12, 0.08);">

          <div style="width:48px;height:48px;border-radius:8px;background:#ffedd5;display:grid;place-items:center;font-size:24px;flex-shrink:0;">\u2615</div>

          <div>

            <div style="font-size:10px;font-weight:800;color:#ea580c;text-transform:uppercase;">Seasonal Blend</div>

            <div style="font-weight:800;font-size:12px;color:#1c1917;">Finca La Aurora Roast</div>

            <div style="font-size:10px;color:#78716c;">Notes of cacao &amp; citrus</div>

          </div>

        </div>`;case"music_player":return`<div style="width:100%;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(0, 198, 255, 0.25);padding:10px 12px;display:flex;align-items:center;gap:10px;">

          <div style="width:40px;height:40px;border-radius:50%;background:#00c6ff;color:#000;display:grid;place-items:center;font-size:16px;font-weight:900;flex-shrink:0;box-shadow:0 0 12px #00c6ff;">\u25B6</div>

          <div style="flex:1;">

            <div style="font-size:11px;font-weight:800;color:#ffffff;">Echoes EP (2026)</div>

            <div style="font-size:9px;color:#38bdf8;">12 Tracks \xB7 Synthwave</div>

            <div style="width:100%;height:3px;background:rgba(255,255,255,0.1);border-radius:3px;margin-top:6px;overflow:hidden;">

              <div style="width:65%;height:100%;background:#00c6ff;"></div>

            </div>

          </div>

        </div>`;case"skincare_bottle":return`<div style="width:100%;border-radius:12px;background:#ffffff;border:1px solid #fecdd3;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 12px rgba(244, 63, 94, 0.08);">

          <div style="width:48px;height:48px;border-radius:8px;background:#ffe4e6;display:grid;place-items:center;font-size:24px;flex-shrink:0;">\u{1F9F4}</div>

          <div>

            <div style="font-size:10px;font-weight:800;color:#f43f5e;text-transform:uppercase;">Best Rated</div>

            <div style="font-weight:800;font-size:12px;color:#18181b;">Luminous Vitamin C</div>

            <div style="font-size:10px;color:#71717a;">\u2605\u2605\u2605\u2605\u2605 4.9 (12k reviews)</div>

          </div>

        </div>`;case"code_terminal":return`<div style="width:100%;border-radius:10px;background:#050914;border:1px solid rgba(212, 255, 36, 0.25);padding:10px 12px;font-family:monospace;font-size:11px;text-align:left;">

          <div style="display:flex;gap:4px;margin-bottom:6px;">

            <span style="width:7px;height:7px;border-radius:50%;background:#ef4444;display:inline-block;"></span>

            <span style="width:7px;height:7px;border-radius:50%;background:#eab308;display:inline-block;"></span>

            <span style="width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block;"></span>

          </div>

          <div style="color:#D4FF24;">$ npm i -g @devforge/cli</div>

          <div style="color:#64748b;font-size:10px;margin-top:2px;">\u2714 Zero-config cloud runner</div>

        </div>`;case"fitness_stats":return`<div style="width:100%;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(16, 185, 129, 0.25);padding:10px 12px;display:flex;align-items:center;justify-content:space-between;">

          <div>

            <div style="font-size:10px;font-weight:800;color:#10b981;text-transform:uppercase;">Client Results</div>

            <div style="font-size:12px;font-weight:800;color:#ffffff;margin-top:2px;">12-Week Transformation</div>

            <div style="font-size:10px;color:#94a3b8;">+28% Strength PR</div>

          </div>

          <div style="font-size:22px;">\u{1F525}</div>

        </div>`;case"gourmet_dish":return`<div style="width:100%;border-radius:12px;background:#141a29;border:1px solid rgba(251, 191, 36, 0.25);padding:10px 12px;display:flex;align-items:center;gap:12px;">

          <div style="width:42px;height:42px;border-radius:8px;background:rgba(251, 191, 36, 0.15);display:grid;place-items:center;font-size:22px;flex-shrink:0;">\u{1F37D}\uFE0F</div>

          <div>

            <div style="font-size:9px;font-weight:800;color:#fbbf24;text-transform:uppercase;">Tasting Menu</div>

            <div style="font-size:12px;font-weight:800;color:#ffffff;">Spring Truffle Pairing</div>

            <div style="font-size:10px;color:#94a3b8;">7-Course Experience</div>

          </div>

        </div>`;case"photo_frame":return`<div style="width:100%;border-radius:10px;background:#181920;border:1px solid rgba(255,255,255,0.12);padding:10px;display:flex;align-items:center;gap:10px;">

          <div style="width:44px;height:44px;border-radius:6px;background:#27272a;display:grid;place-items:center;font-size:20px;flex-shrink:0;">\u{1F4F8}</div>

          <div>

            <div style="font-size:10px;font-weight:800;color:#e4e4e7;">Florence Elopement</div>

            <div style="font-size:9px;color:#a1a1aa;margin-top:2px;">Featured in Vogue Weddings</div>

          </div>

        </div>`;case"web3_stats":return`<div style="width:100%;border-radius:10px;background:rgba(56, 189, 248, 0.08);border:1px solid rgba(56, 189, 248, 0.3);padding:10px 12px;display:flex;align-items:center;justify-content:space-between;">

          <div>

            <div style="font-size:9px;font-weight:800;color:#38bdf8;text-transform:uppercase;">Protocol Vault</div>

            <div style="font-size:13px;font-weight:800;color:#ffffff;margin-top:2px;">$84.5M TVL</div>

          </div>

          <span style="font-size:10px;padding:3px 8px;background:#10b98125;color:#10b981;border-radius:6px;font-weight:800;">+18.4% APY</span>

        </div>`;case"book_jacket":return`<div style="width:100%;border-radius:10px;background:#ffffff;border:1px solid #fed7aa;padding:10px 12px;display:flex;align-items:center;gap:10px;">

          <div style="width:36px;height:48px;border-radius:4px;background:#1e293b;color:#d97706;display:grid;place-items:center;font-size:16px;font-weight:900;flex-shrink:0;">\u{1F4D6}</div>

          <div>

            <div style="font-size:10px;font-weight:800;color:#d97706;">#1 NYT Bestseller</div>

            <div style="font-size:12px;font-weight:800;color:#1e293b;">The Silent Isle</div>

            <div style="font-size:10px;color:#64748b;">Hardcover &amp; Audio</div>

          </div>

        </div>`;case"agency_showcase":default:return`<div style="width:100%;border-radius:10px;background:linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(6, 182, 212, 0.15));border:1px solid rgba(139, 92, 246, 0.3);padding:10px 12px;display:flex;align-items:center;gap:10px;">

          <div style="font-size:24px;">\u{1F3C6}</div>

          <div>

            <div style="font-size:9px;font-weight:800;color:#a855f7;text-transform:uppercase;">Featured Project</div>

            <div style="font-size:12px;font-weight:800;color:#ffffff;">FinTech Rebrand 2026</div>

            <div style="font-size:10px;color:#cbd5e1;">Awwwards Site of the Year</div>

          </div>

        </div>`}}function m(y,k=!1,L={}){let $=k&&L.title!==void 0?L.title:y.title,w=k&&L.tagline!==void 0?L.tagline:y.tagline,T=k&&L.btn1!==void 0?L.btn1:y.btn1Text,h=k&&L.btn2!==void 0?L.btn2:y.btn2Text;return`

      <div class="template-phone-preview" style="background:${y.bgColor}; color:${y.textColor||"#ffffff"};">

        <div class="mini-notch" style="${s(y)?"background:rgba(0,0,0,0.18);":"background:rgba(0,0,0,0.45);"}"></div>

        ${g(y)}

        <div style="font-weight:800; font-size:16px; margin-top:8px; text-align:center; color:${y.textColor||"#ffffff"}; letter-spacing:-0.02em;" id="${k?"mockupTitle":""}">${$}</div>

        <div style="font-size:11px; color:${y.textColor?y.textColor+"aa":"#94a3b8"}; margin-top:3px; text-align:center; max-width:88%; line-height:1.3;" id="${k?"mockupTagline":""}">${w}</div>

        <div style="display:flex; gap:10px; align-items:center; margin:10px 0 12px; color:${y.textColor?y.textColor+"bb":"#cbd5e1"};">

          ${y.socials.map(S=>f(S,y.textColor?y.textColor+"cc":"#cbd5e1")).join("")}

        </div>

        <div style="display:flex; flex-direction:column; gap:7px; width:100%; margin-bottom:12px;">

          <div style="background:${y.btnBg}; color:${y.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${y.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${k?"mockupBtn1":""}">

            ${T}

          </div>

          <div style="background:${y.btnBg}; color:${y.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${y.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${k?"mockupBtn2":""}">

            ${h}

          </div>

        </div>

        ${p(y)}

        <div style="margin-top:auto;padding-top:10px;font-size:9px;color:${y.textColor?y.textColor+"66":"#64748b"};">

          Powered by HEA Link

        </div>

      </div>

    `}function C(){if(n=rt(),r==="catalog"){let k=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],L=a==="All templates"?c:c.filter(w=>w.category===a);e.innerHTML=`

        <div class="view-header">

          <div>

            <h2 style="margin:0 0 4px;font-size:24px;">Choose a Template for Your Page</h2>

            <p style="color:#94a3b8;font-size:14px;margin:0;">Select a professionally crafted layout to showcase your links and brand.</p>

          </div>

          ${n.length>0?'<button class="sso-btn" style="width:auto;padding:8px 18px;" id="btnReturnToPageList">\u2190 Back to My Pages</button>':""}

        </div>

        <!-- Template Filter Pills (Matching Bitly category filters) -->

        <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:12px;margin:0 0 20px;align-items:center;">
          ${n.length>0?'<button class="sso-btn" style="width:auto;padding:7px 16px;white-space:nowrap;font-size:13px;margin-right:8px;border-radius:99px;" id="btnReturnToPageList">\u2190 Back to My Pages</button>':""}

          ${k.map(w=>`

            <button class="home-type-tab ${a===w?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${w}">

              ${w} ${w==="All templates"?`(${c.length})`:""}

            </button>

          `).join("")}

        </div>

        <!-- 12 Smartphone-Styled Template Cards Grid -->

        <div class="template-grid" id="templateGrid">

          ${L.map(w=>{let T=s(w),h=w.bgColor||(T?"#ffffff":"#0f172a"),S=T?`linear-gradient(180deg, ${w.bgColor} 0%, ${w.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${w.bgColor} 0%, ${w.cardBg||"#111827"} 100%)`,E=T?w.textColor||"#1e293b":"#ffffff",I=T?"#64748b":"#94a3b8",q=T?`${w.accent}14`:`${w.accent}1a`,F=T?`${w.accent}30`:`${w.accent}38`,G=T?`${w.accent}30`:`${w.accent}33`,Q=w.btnShadow&&w.btnShadow!=="none"?w.btnShadow:`0 4px 16px ${w.accent}35`;return`
            <div class="template-card ${T?"template-card-light":"template-card-dark"}" data-id="${w.id}" style="--tmpl-accent:${w.accent}; --tmpl-border:${G}; --tmpl-hover-shadow:${w.accent}38; --tmpl-footer-bg:${S}; --tmpl-card-bg:${h}; --tmpl-divider:${T?w.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${G}; background:${h}; box-shadow: 0 10px 28px ${w.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
              ${m(w,!1)}
              <div class="template-card-footer" style="background:${S} !important; border-top: 1px solid ${T?w.accent+"20":"rgba(255,255,255,0.08)"};">
                <div>
                  <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${w.accent};background:${q};border:1px solid ${F};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${w.badge}</span>
                  <h4 style="margin:4px 0 6px;color:${E};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${w.title}</h4>
                  <p style="font-size:12px;color:${I};line-height:1.45;margin:0 0 14px;">${w.desc}</p>
                </div>
                <button class="auth-submit-btn btn-use-template" data-id="${w.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${w.btnBg};color:${w.btnColor};box-shadow:${Q};border:none;border-radius:9999px;cursor:pointer;">
                  Use this template \u2192
                </button>
              </div>
            </div>
            `}).join("")}

        </div>

      `;let $=o("#btnReturnToPageList");$&&($.onclick=()=>{r="list",C()}),M(".filter-cat-btn").forEach(w=>{w.onclick=()=>{a=w.dataset.cat,C()}}),M(".template-card").forEach(w=>{w.onclick=T=>{let h=w.dataset.id;d=c.find(E=>E.id===h)||c[0],u="#00c6ff",r="configure",C()}});return}if(r==="configure"){let k=d.id.replace(/_/g,"-"),L=d.title,$=d.tagline,w=d.btn1Text,T=d.btn2Text;e.innerHTML=`

        <div class="view-header">

          <div style="display:flex;align-items:center;gap:14px;">

            <button class="sso-btn" id="btnBackToTemplates" style="width:auto;padding:8px 14px;font-weight:700;">\u2190 Back to Templates</button>

            <div>

              <h2 style="margin:0 0 2px;font-size:24px;">Configure how to share your page</h2>

              <p style="color:#94a3b8;font-size:13px;margin:0;">Setup your link and QR Code to get page visitors</p>

            </div>

          </div>

        </div>

        <div class="configure-mobile-toggle-bar">

          <button type="button" class="cfg-tab-btn active" id="btnCfgTabSettings">\u2699\uFE0F Configure Settings</button>

          <button type="button" class="cfg-tab-btn" id="btnCfgTabPreview">\u{1F4F1} Live Mobile Preview</button>

        </div>

        <div class="configure-grid">

          <!-- Left Column: Settings Cards (Website Cyber Glass Theme) -->

          <div class="configure-col-settings" id="cfgColSettings">

            <!-- 1. Page URL Card -->

            <div class="configure-card">

              <h3 style="color:#0070f3;font-size:17px;font-weight:700;margin:0 0 14px;display:flex;align-items:center;gap:8px;">

                <span>\u{1F517}</span> Page URL

              </h3>

              <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap;">

                <select id="configBioDomain" class="home-domain-select" style="min-width:140px;">

                  <option value="healink.store" selected>healink.store</option>

                  <option value="hea.link">hea.link</option>

                  <option value="tinyurl.com">tinyurl.com</option>

                  <option value="healink.store">healink.store</option>

                  <option value="bit.ly">bit.ly</option>

                </select>

                <span style="color:#0070f3;font-size:15px;font-weight:800;padding:0 4px;">/m/</span>

                <input type="text" id="configBioSlug" class="home-shorten-input" style="flex:1;min-width:150px;" value="${k}" placeholder="custom-back-half" required>

              </div>

              <!-- Custom Domain Banner -->

              <div class="home-cyan-banner" style="margin-top:14px;">

                <span>\u{1F451}</span>

                <span>Brand your page with a custom domain. <a href="#" onclick="window.openCheckoutModal('pro'); return false;">View Plans</a></span>

              </div>

            </div>

            <!-- 2. Page Content Details Card -->

            <div class="configure-card">

              <h3 style="color:#0070f3;font-size:17px;font-weight:700;margin:0 0 16px;display:flex;align-items:center;gap:8px;">

                <span>\u270F\uFE0F</span> Page Content Details

              </h3>

              <div class="create-link-field" style="margin-bottom:14px;">

                <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Page Title</label>

                <input type="text" id="configBioTitle" value="${L}" placeholder="e.g. The Grand Hotel">

              </div>

              <div class="create-link-field" style="margin-bottom:18px;">

                <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Tagline / Description</label>

                <input type="text" id="configBioTagline" value="${$}" placeholder="e.g. Your new escape awaits">

              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Primary Button Text</label>

                  <input type="text" id="configBtn1Text" value="${w}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn1Url" value="${d.btn1Url}">

                </div>

              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Secondary Button Text</label>

                  <input type="text" id="configBtn2Text" value="${T}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn2Url" value="${d.btn2Url}">

                </div>

              </div>

            </div>

            <!-- 3. QR Code Card (Matching Image 2) -->

            <div class="configure-card">

              <h3 style="color:#0070f3;font-size:17px;font-weight:700;margin:0 0 16px;display:flex;align-items:center;gap:8px;">

                <span>\u25A6</span> QR Code

              </h3>

              <div style="margin-bottom:18px;">

                <label style="font-size:12px;color:#64748b;font-weight:600;display:block;margin-bottom:10px;">Code color</label>

                <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">

                  ${[{c:"#0070f3",name:"Electric Blue"},{c:"#00c6ff",name:"Cyber Cyan"},{c:"#10b981",name:"Emerald"},{c:"#f97316",name:"Orange"},{c:"#ef4444",name:"Crimson"},{c:"#8b5cf6",name:"Purple"},{c:"#ff007f",name:"Pink"},{c:"#060b18",name:"Obsidian"}].map(U=>`

                    <button class="color-dot-swatch ${u===U.c?"active":""}" data-color="${U.c}" title="${U.name}" style="background:${U.c};border:2px solid ${U.c==="#060b18"?"#ffffff33":"transparent"};"></button>

                  `).join("")}

                </div>

              </div>

              <!-- Logo Row -->

              <div style="margin-bottom:20px;">

                <label style="font-size:12px;color:#64748b;font-weight:600;display:block;margin-bottom:8px;">Logo</label>

                <div style="display:flex;gap:12px;align-items:center;">

                  <div style="width:44px;height:44px;border:1px dashed #cbd5e1;border-radius:10px;display:grid;place-items:center;color:#64748b;font-size:20px;background:#f8fafc;cursor:pointer;" onclick="window.openCheckoutModal('pro');">

                    +

                  </div>

                  <button class="sso-btn" style="width:auto;padding:8px 16px;font-size:13px;display:flex;align-items:center;gap:6px;" onclick="window.openCheckoutModal('pro');">

                    Add Logo <span style="color:#fbbf24;">\u{1F451}</span>

                  </button>

                </div>

              </div>

              <!-- QR Code Preview Box -->

              <div style="display:flex;gap:18px;align-items:center;padding:16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;">

                <canvas id="configQrCanvas" width="105" height="105" style="border-radius:10px;background:#ffffff;padding:5px;flex-shrink:0;box-shadow:0 4px 14px rgba(0,70,200,0.08);border:1px solid #e2e8f0;"></canvas>

                <div>

                  <div style="font-weight:800;color:#0b132b;font-size:15px;margin-bottom:4px;">Preview</div>

                  <div style="font-size:12px;color:#64748b;line-height:1.5;">More customizations are available after creating</div>

                </div>

              </div>

            </div>

          </div>

          <!-- Right Column: Live Mobile Preview (Matching Image 2 in Cyber Phone Mockup) -->

          <div class="configure-col-preview" id="cfgColPreview" style="position:sticky;top:20px;">

            <div style="text-align:center;font-size:13px;font-weight:700;color:#38bdf8;margin-bottom:12px;letter-spacing:0.5px;text-transform:uppercase;">

              Live Mobile Preview

            </div>

            <div class="phone-mockup" style="box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px ${u}40;">

              <div class="phone-notch"></div>

              <div class="phone-screen" id="mockupScreen" style="border-top:3px solid ${u};background:${d.bgColor};color:${d.textColor||"#ffffff"};">

                ${m(d,!0,{title:L,tagline:$,btn1:w,btn2:T})}

              </div>

            </div>

          </div>

        </div>

        <!-- Sticky Bottom Actions Bar (Matching Image 2) -->

        <div class="sticky-bottom-actions">

          <button class="sso-btn" style="width:auto;padding:10px 24px;font-weight:700;" id="btnCancelConfig">Back</button>

          <button class="auth-submit-btn" style="margin:0;padding:11px 32px;font-size:14px;background:linear-gradient(135deg, #0070f3, #00c6ff);box-shadow:0 4px 20px rgba(0, 198, 255, 0.4);" id="btnPublishConfiguredPage">

            Create your page \u2192

          </button>

        </div>

      `;let h=()=>{let U=o("#configQrCanvas"),D=(o("#configBioSlug")?.value.trim()||"my-page").toLowerCase(),P=o("#configBioDomain")?.value||"healink.store";U&&typeof window.drawQR=="function"&&window.drawQR(U,`https://${P}/m/${D}`,u,"#ffffff",105)};setTimeout(h,50);let S=o("#configBioTitle"),E=o("#configBioTagline"),I=o("#configBioSlug"),q=o("#configBioDomain"),F=o("#configBtn1Text"),G=o("#configBtn2Text");S&&(S.oninput=()=>{let U=S.value||d.title,D=o("#mockupTitle");D&&(D.textContent=U)}),E&&(E.oninput=()=>{let U=E.value||d.tagline,D=o("#mockupTagline");D&&(D.textContent=U)}),F&&(F.oninput=()=>{let U=F.value||d.btn1Text,D=o("#mockupBtn1");D&&(D.textContent=U)}),G&&(G.oninput=()=>{let U=G.value||d.btn2Text,D=o("#mockupBtn2");D&&(D.textContent=U)}),I&&(I.oninput=h),q&&(q.onchange=()=>{x=q.value,h()}),M(".color-dot-swatch").forEach(U=>{U.onclick=()=>{u=U.dataset.color,M(".color-dot-swatch").forEach(ee=>ee.classList.toggle("active",ee===U));let D=o("#mockupScreen");D&&(D.style.borderTopColor=u);let P=o(".phone-mockup");P&&(P.style.boxShadow=`0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px ${u}40`),h()}});let Q=o("#btnCfgTabSettings"),R=o("#btnCfgTabPreview"),W=o("#cfgColSettings"),V=o("#cfgColPreview");Q&&R&&W&&V&&(Q.onclick=()=>{Q.classList.add("active"),R.classList.remove("active"),W.classList.remove("hidden-mobile"),V.classList.add("hidden-mobile")},R.onclick=()=>{R.classList.add("active"),Q.classList.remove("active"),V.classList.remove("hidden-mobile"),W.classList.add("hidden-mobile")},window.innerWidth<=768&&V.classList.add("hidden-mobile")),o("#btnBackToTemplates").onclick=()=>{r="catalog",C()},o("#btnCancelConfig").onclick=()=>{r="catalog",C()},o("#btnPublishConfiguredPage").onclick=async()=>{let D=(o("#configBioSlug")?.value.trim()||d.id.replace(/_/g,"-")).toLowerCase().replace(/[^a-z0-9-]/g,"")||"my-page",P=o("#configBioDomain")?.value||"healink.store",ee=o("#configBioTitle")?.value.trim()||d.title,se=o("#configBioTagline")?.value.trim()||d.tagline,le=o("#configBtn1Text")?.value.trim()||d.btn1Text,pe=o("#configBtn1Url")?.value.trim()||d.btn1Url,_=o("#configBtn2Text")?.value.trim()||d.btn2Text,K=o("#configBtn2Url")?.value.trim()||d.btn2Url,N={slug:D,domain:P,title:ee,tagline:se,btn1Text:le,btn1Url:pe,btn2Text:_,btn2Url:K,templateId:d.id,links:[...pe?[{label:le||"Link 1",url:pe}]:[],...K?[{label:_||"Link 2",url:K}]:[]],url:`${P&&P!=="healink.store"&&P!==window.location.hostname?"https://"+P:window.location.origin}/m/${D}`,color:u,views:0,engagements:0,createdAt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})},ie=j();if(!ie){window.appShell.toast("Please log in to publish a Bio Page");return}try{let X=await fetch("/api/bios",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+ie},body:JSON.stringify({slug:D,title:N.title,tagline:N.tagline,avatar:N.avatar||"",theme:N.theme||"cyber-dark",links:N.links||[]})});if(X.status===401){te();return}let ue=await X.json().catch(()=>({}));if(!X.ok){if(X.status===403&&ue.code==="PLAN_LIMIT_REACHED"){window.appShell.toast(ue.error||"Bio page limit reached for current plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}window.appShell.toast(ue.error||"Failed to publish bio page");return}let be=ue&&(ue.page||ue.bio),Ze=be?{...N,...be,id:be._id||be.id||N.slug,url:`${P&&P!=="healink.store"&&P!==window.location.hostname?"https://"+P:window.location.origin}/m/${be.slug||D}`}:N;b.cachedBios.unshift(Ze),window.appShell.toast(`Page created successfully: ${Ze.url}`),window.appShell.copy(Ze.url),r="list",C()}catch(X){window.appShell.toast(X.message||"Unable to reach server to publish bio page")}};return}if(n.length===0){e.innerHTML=`

        <div class="view-header">
          <div class="header-title-col">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>Bio Pages</h2>
              <span class="pro-chip nav-pro-badge" style="font-size:11px;padding:2px 8px;">PRO</span>
            </div>
            <p class="view-subtitle">
              Mobile-optimized bio landing pages, link collections, social channels, and product showcases.
            </p>
          </div>
          <div class="header-actions-col">
            <button class="header-primary-btn" id="btnLaunchTemplateCatalog">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Create page
            </button>
          </div>
        </div>

        <div style="text-align:center;padding:50px 24px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:16px;max-width:560px;margin:32px auto;">

          <div style="font-size:36px;margin-bottom:12px;">\u{1F4F1}</div>

          <h3 style="color:#0070f3;font-size:18px;font-weight:800;margin:0 0 8px;">No bio pages created yet</h3>

          <p style="color:#64748b;font-size:14px;margin:0 0 20px;line-height:1.6;">Build a single high-converting mobile bio page to showcase all your links, social media profiles, and offers.</p>

          <button class="auth-submit-btn" id="btnEmptyCreateBio" style="width:auto;margin:0 auto;padding:12px 28px;">+ Choose a Template</button>

        </div>

      `;let k=()=>{r="catalog",C()};o("#btnLaunchTemplateCatalog").onclick=k;let L=o("#btnEmptyCreateBio");L&&(L.onclick=k);return}e.innerHTML=`

      <div class="view-header">
          <div class="header-title-col">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>Bio Pages</h2>
              <span class="pro-chip nav-pro-badge" style="font-size:11px;padding:2px 8px;">PRO</span>
            </div>
            <p class="view-subtitle">
              Mobile-optimized bio landing pages, link collections, social channels, and product showcases.
            </p>
          </div>
          <div class="header-actions-col">
            <button class="header-primary-btn" id="btnLaunchTemplateCatalog">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Create page
            </button>
          </div>
        </div>

      <div class="page-search-bar-row">

        <div class="dash-search-box" style="max-width:380px;">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" class="dash-search-input page-search-input" id="pageSearchInput" placeholder="Search bio pages by title, handle, or bio..." autocomplete="off">
        </div>

        <span class="page-count-badge" id="pageCountBadge">${n.length} published page${n.length===1?"":"s"}</span>

      </div>

      <div id="pagesListContainer">

      ${n.map(k=>{let L=k.url||`${l}/m/${k.slug}`;return`

          <div class="page-row-card" data-slug="${k.slug}" data-title="${(k.title||"").toLowerCase()}" data-tagline="${(k.tagline||"").toLowerCase()}">

            <div class="page-row-main">

              <div class="page-wireframe-thumb" style="background:${k.color||"#00c6ff"}15;border-color:${k.color||"#00c6ff"}40;">

                <span style="font-weight:800;color:${k.color||"#ffffff"};">${k.title?k.title.slice(0,10):"Page"}</span>

                <div class="wireframe-bar" style="background:${k.color||"#00c6ff"};opacity:0.8;"></div>

                <div class="wireframe-bar"></div>

                <div class="wireframe-bar"></div>

              </div>

              <div class="page-row-info">

                <h3 class="page-row-title">

                  <a href="${L}" target="_blank" rel="noopener">${L} \u2197</a>

                </h3>

                <div class="page-row-tagline">${k.tagline||"Custom verified landing page"} \u2022 Created ${k.createdAt||"Recent"}</div>

                <div class="page-row-stats">

                  <span>\u{1F4CA} <b>${k.views||0}</b> views</span>

                  <span>\u{1F3AF} <b>${k.engagements||0}</b> engagements</span>

                </div>

              </div>

            </div>

            <div class="page-row-actions">

              <a class="auth-submit-btn page-live-btn" href="${L}" target="_blank" rel="noopener">

                \u{1F680} View Live Page

              </a>

              <button class="topbar-icon-btn" title="Copy Bio Link" onclick="window.appShell.copy('${L}')">\u{1F4CB}</button>

              <button class="topbar-icon-btn" title="Share QR" onclick="window.appShell.navigate('qr-detail', '${k.slug}')">\u25A6</button>

              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" onclick="window.appShell.deletePage('${k.slug}')">\u{1F5D1}\uFE0F</button>

            </div>

          </div>

        `}).join("")}

      </div>

      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2022 You've reached the end of your Pages \u2022

      </div>

    `;let y=o("#pageSearchInput");y&&(y.oninput=()=>{let k=y.value.toLowerCase().trim();M(".page-row-card").forEach(L=>{let $=!k||L.dataset.slug.includes(k)||L.dataset.title.includes(k)||L.dataset.tagline.includes(k);L.style.display=$?"flex":"none"})}),o("#btnLaunchTemplateCatalog").onclick=()=>{r="catalog",C()}}C()}var lt=oe(()=>{ne();de()});async function Lt(e){let t=re(),i=t.reduce((p,m)=>{let C=typeof m.clicks=="number"?m.clicks:Array.isArray(m.clicks)?m.clicks.length:0;return p+C},0),s=t.reduce((p,m)=>{let C=typeof m.scans=="number"?m.scans:parseInt(m.scans,10)||0;return p+C},0),n=0,l=[],r={mobile:0,desktop:0,tablet:0},a=[],c=JSON.parse(localStorage.getItem("hea_session")||"{}");try{if(c&&c.token){let p=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+c.token}});if(p.ok){let m=await p.json();m.totalClicks!==void 0&&(i=m.totalClicks),m.totalScans!==void 0&&(s=m.totalScans),m.uniqueVisitors!==void 0&&(n=m.uniqueVisitors),Array.isArray(m.topReferrers)&&(l=m.topReferrers),m.deviceBreakdown&&(r=m.deviceBreakdown),Array.isArray(m.recentClicks)&&(a=m.recentClicks)}}}catch{}let d="";l&&l.length>0?d=l.map(p=>{let m=Math.min(Math.max(p.percent||0,0),100);return`
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="color:#0b132b;font-weight:600;">${p.name||"Direct"}</span>
            <span style="color:#0070f3;font-weight:700;">${m}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${p.count||0})</span></span>
          </div>
          <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
            <div style="width:${m}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
          </div>
        </div>
      `}).join(""):d=`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4CA}</div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `;let u="";if(r.mobile>0||r.desktop>0||r.tablet>0?u=`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Mobile (iOS &amp; Android)</span>
          <span style="color:#059669;font-weight:700;">${r.mobile}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${r.mobile}%;height:100%;background:#059669;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Desktop (Windows &amp; Mac)</span>
          <span style="color:#0070f3;font-weight:700;">${r.desktop}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${r.desktop}%;height:100%;background:#0070f3;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Tablet</span>
          <span style="color:#8b5cf6;font-weight:700;">${r.tablet}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${r.tablet}%;height:100%;background:#8b5cf6;border-radius:99px;"></div>
        </div>
      </div>
    `:u=`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4F1}</div>
        <b>No device data yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Visitor device classifications (Mobile, Desktop, Tablet) will automatically render here as clicks arrive.</p>
      </div>
    `,e.innerHTML=`
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" style="font-size:11.5px;color:#64748b;font-weight:500;">\xB7 Updated just now</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" onclick="window.appShell.exportAnalyticsCSV()" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span>\u{1F4E5}</span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${t.length}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;">\u{1F7E2} Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;" id="analyticsLiveClicks">${i}</div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b>${n}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;">${s}</div>
        <div style="font-size:12px;color:#ff007f;margin-top:6px;">\u{1F4F1} Dynamic code scans</div>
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
          Create a link \u2192
        </button>
      </div>
      <div class="dash-white-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#059669;text-transform:uppercase;margin-bottom:6px;">Step 2</div>
          <h4 style="color:#0070f3;font-size:16px;font-weight:700;margin:0 0 8px;">Share them anywhere</h4>
          <p style="color:#64748b;font-size:12px;line-height:1.5;margin:0 0 16px;">Post on social, include in emails, or share however you want. Every click is tracked in real-time.</p>
        </div>
        <button class="sso-btn" style="width:100%;padding:8px;font-size:12px;color:#059669;" onclick="window.appShell.navigate('pages')">
          Tips to drive engagement \u2192
        </button>
      </div>
      <div class="dash-white-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="font-size:11px;font-weight:800;color:#ff007f;text-transform:uppercase;margin-bottom:6px;">Step 3</div>
          <h4 style="color:#0070f3;font-size:16px;font-weight:700;margin:0 0 8px;">Come back for insights</h4>
          <p style="color:#64748b;font-size:12px;line-height:1.5;margin:0 0 16px;">Bring your analytics to life\u2014from weekly insights to detailed dashboards about clicks and audience.</p>
        </div>
        <button class="auth-submit-btn" style="width:100%;margin:0;padding:8px;font-size:12px;" onclick="window.appShell.exportAnalyticsCSV()">
          Export report \u{1F4E5}
        </button>
      </div>
    </div>

    <!-- Top Referrers & Channels -->
    <div class="dash-grid-2 analytics-channels-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;">
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Top Traffic Channels</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${d}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${u}
        </div>
      </div>
    </div>
  `,window.EventSource&&c&&c.token){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let p=new EventSource("/api/analytics/stream?token="+encodeURIComponent(c.token));window._analyticsEventSource=p,p.addEventListener("click",m=>{try{let C=document.getElementById("analyticsLiveClicks");if(C){let k=parseInt(C.textContent.replace(/,/g,""),10)||0;C.textContent=(k+1).toLocaleString()}let y=document.getElementById("analyticsLastUpdated");y&&(y.textContent="\xB7 Click recorded just now!")}catch{}})}catch{}}let f=o("#btnExportCSV");f&&(f.onclick=We);let g=o("#btnAIAnalyze");g&&(g.onclick=()=>{let p=o("#appAssistDrawer");p&&(p.hidden=!1);let m=o("#drawerChatInput");m&&(m.value=`Analyze my click analytics: I have ${t.length} links and ${i} total clicks. How can I increase conversion?`,o("#drawerChatForm")?.dispatchEvent(new Event("submit")))})}function At(e){e.innerHTML=`
    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Campaigns &amp; UTM Builder</h2>
          <span class="view-header-badge" style="background:rgba(121,40,202,0.1);color:#7928ca;border:1px solid rgba(121,40,202,0.25);">
            <span>\u{1F3AF}</span> Multi-Channel
          </span>
        </div>
        <p class="view-subtitle">
          Architect bulletproof UTM parameters for Meta, Google Ads, TikTok, and influencer sponsorships.
        </p>
      </div>
      <div class="header-actions-col">
        <button class="header-primary-btn" onclick="window.appShell.navigate('create-link')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          New Campaign
        </button>
      </div>
    </div>

    <!-- Real-time Campaign Attribution Hero Banner -->
    <div class="dash-white-card" style="text-align:center;padding:32px 24px;margin-bottom:24px;">
      <div id="campHeroStats" style="min-height:90px;max-width:360px;margin:0 auto 16px;background:rgba(0,112,243,0.04);border:1px solid rgba(0,112,243,0.15);border-radius:12px;display:flex;flex-direction:column;justify-content:center;padding:12px;gap:6px;">
        <div style="font-size:12px;color:#64748b;">Loading campaign telemetry...</div>
      </div>
      <h3 style="font-size:22px;font-weight:800;color:#0070f3;margin:0 0 8px;">Multi-Channel Attribution</h3>
      <p style="color:#64748b;font-size:13.5px;max-width:520px;margin:0 auto 16px;line-height:1.5;">
        Organize your links into campaigns to compare performance across social channels, paid ads, and newsletters in real-time.
      </p>
    </div>

    <!-- Live Interactive UTM Builder Card -->
    <div class="dash-white-card" style="margin-bottom:24px;padding:24px;">
      <h3 style="color:#0070f3;margin-top:0;font-size:18px;font-weight:700;">\u26A1 UTM Campaign URL Builder</h3>
      <p style="color:#64748b;font-size:13px;margin-bottom:16px;">Add trackable campaign tags to your links to monitor conversions across TikTok, Google Ads, Meta, and newsletters in MongoDB.</p>
      <div class="dash-grid-2 camp-grid-row" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
        <div class="create-link-field" style="margin:0;">
          <label>Destination Website URL</label>
          <input type="url" id="campDestUrl" placeholder="https://yourstore.com/summer-collection" value="">
        </div>
        <div class="create-link-field" style="margin:0;">
          <label>Campaign Name (utm_campaign)</label>
          <input type="text" id="campName" placeholder="e.g. summer_collection_meta_2026" value="">
        </div>
      </div>
      <div class="dash-grid-2 camp-grid-row" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
        <div class="create-link-field" style="margin:0;">
          <label>Campaign Source (utm_source)</label>
          <select id="campSource" class="home-domain-select" style="width:100%;">
            <option value="facebook" selected>Facebook / Meta</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="google">Google Ads</option>
            <option value="email">Email Newsletter</option>
          </select>
        </div>
        <div class="create-link-field" style="margin:0;">
          <label>Campaign Medium (utm_medium)</label>
          <select id="campMedium" class="home-domain-select" style="width:100%;">
            <option value="cpc" selected>CPC (Cost Per Click)</option>
            <option value="social">Social Organic</option>
            <option value="email">Email</option>
            <option value="banner">Display Banner</option>
          </select>
        </div>
      </div>
      <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:12px;margin:16px 0;">
        <span style="font-size:11px;color:#94a3b8;display:block;margin-bottom:4px;">GENERATED TAGGED URL:</span>
        <code id="campPreviewUrl" style="color:#38bdf8;font-size:13px;word-break:break-all;">https://yourstore.com/summer-collection?utm_source=facebook&amp;utm_medium=cpc&amp;utm_campaign=summer_collection_meta_2026</code>
      </div>
      <div style="display:flex;gap:12px;">
        <button class="auth-submit-btn" id="btnShortenCampaign" style="width:auto;padding:10px 24px;">
          \u{1F517} Shorten &amp; Save Campaign Link
        </button>
        <button class="sso-btn" id="btnCopyTaggedUrl" style="width:auto;padding:10px 20px;">
          \u{1F4CB} Copy Tagged URL
        </button>
      </div>
    </div>

    <!-- Real Campaign Attribution Performance Table -->
    <div class="dash-white-card" style="margin-bottom:24px;padding:24px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="color:#0b132b;margin:0;font-size:18px;font-weight:700;">\u{1F4CA} Tracked Campaigns &amp; Channel Attribution</h3>
        <span id="campSummaryBadge" style="font-size:12px;color:#64748b;background:#f1f5f9;padding:3px 10px;border-radius:99px;">Live Data</span>
      </div>
      <div id="campaignsListContainer">
        <div style="text-align:center;padding:24px;color:#94a3b8;font-size:13px;">Loading attribution data...</div>
      </div>
    </div>
  `;let t=()=>{let l=o("#campDestUrl")?.value.trim()||"https://example.com",r=o("#campName")?.value.trim()||"campaign",a=o("#campSource")?.value||"facebook",c=o("#campMedium")?.value||"cpc",d="";if(window.HeaUtm&&typeof window.HeaUtm.buildUtmUrl=="function")try{d=window.HeaUtm.buildUtmUrl(l,{utm_source:a,utm_medium:c,utm_campaign:r})}catch{d=`${l}${l.includes("?")?"&":"?"}utm_source=${encodeURIComponent(a)}&utm_medium=${encodeURIComponent(c)}&utm_campaign=${encodeURIComponent(r)}`}else d=`${l}${l.includes("?")?"&":"?"}utm_source=${encodeURIComponent(a)}&utm_medium=${encodeURIComponent(c)}&utm_campaign=${encodeURIComponent(r)}`;let u=o("#campPreviewUrl");return u&&(u.textContent=d),d};["#campDestUrl","#campName","#campSource","#campMedium"].forEach(l=>{let r=o(l);r&&(r.oninput=t)});let i=o("#btnCopyTaggedUrl");i&&(i.onclick=()=>window.appShell.copy(t()));let s=o("#btnShortenCampaign");s&&(s.onclick=async()=>{let l=o("#campDestUrl")?.value.trim();if(!l){v("Please enter a destination URL");return}let r=o("#campName")?.value.trim()||"campaign",a=o("#campSource")?.value||"social",c=o("#campMedium")?.value||"cpc";try{await Pe(l,"","healink.store",{title:`Campaign: ${r}`,tag:"Campaign",utm:{campaign:r,source:a,medium:c}}),v(`Campaign link created: ${r}`),n()}catch(d){v(`Failed to create campaign link: ${d.message}`)}});async function n(){let l=o("#campHeroStats"),r=o("#campaignsListContainer"),a=b.appUser&&b.appUser.token||(()=>{try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token}catch{return null}})();if(!a){l&&(l.innerHTML=`
          <div style="font-size:12px;color:#64748b;padding:8px 0;">Sign in to view real campaign telemetry</div>
        `),r&&(r.innerHTML=`
          <div style="text-align:center;padding:24px;color:#64748b;font-size:13px;">
            Please sign in to view live campaign attribution metrics.
          </div>
        `);return}try{let c=await fetch("/api/analytics/overview?range=30d",{headers:{Authorization:`Bearer ${a}`}});if(!c.ok)throw new Error("HTTP "+c.status);let d=await c.json(),u=Array.isArray(d.byCampaign)?d.byCampaign:[],x=Array.isArray(d.bySource)?d.bySource:[];if(l)if(u.length===0&&x.length===0)l.innerHTML=`
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 0;">
              <span style="font-size:16px;">\u{1F3AF}</span>
              <span style="font-size:12px;font-weight:600;color:#0b132b;">No campaign clicks yet</span>
              <span style="font-size:11px;color:#94a3b8;">Zero fake data \u2022 Live attribution ready</span>
            </div>
          `;else{let f=u.slice(0,3).map(g=>`
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#0b132b;background:#ffffff;padding:5px 10px;border-radius:6px;border:1px solid #e2e8f0;">
              <span style="font-weight:600;">${g.campaign||"Direct"}</span>
              <b>${g.count} ${g.count===1?"click":"clicks"} (${g.percent}%)</b>
            </div>
          `).join("");l.innerHTML=f}r&&(u.length===0?r.innerHTML=`
            <div style="text-align:center;padding:32px 16px;color:#64748b;">
              <div style="font-size:28px;margin-bottom:8px;">\u{1F3AF}</div>
              <p style="margin:0 0 6px;font-weight:600;color:#0b132b;">No campaign clicks tracked yet</p>
              <p style="margin:0;font-size:13px;color:#64748b;">Shorten a campaign URL above to track channel attribution and conversion rates.</p>
            </div>
          `:r.innerHTML=`
            <div style="overflow-x:auto;">
              <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
                <thead>
                  <tr style="border-bottom:1.5px solid #e2e8f0;color:#64748b;font-size:11px;text-transform:uppercase;">
                    <th style="padding:10px 12px;">Campaign Name</th>
                    <th style="padding:10px 12px;">Verified Clicks</th>
                    <th style="padding:10px 12px;">Traffic Share</th>
                    <th style="padding:10px 12px;text-align:right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${u.map(f=>`
                    <tr style="border-bottom:1px solid #f1f5f9;">
                      <td style="padding:12px;font-weight:600;color:#0b132b;">\u{1F3F7}\uFE0F ${f.campaign}</td>
                      <td style="padding:12px;color:#0b132b;font-weight:700;">${f.count.toLocaleString()}</td>
                      <td style="padding:12px;color:#64748b;">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <div style="flex:1;max-width:80px;height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;">
                            <div style="width:${f.percent}%;height:100%;background:#6366f1;"></div>
                          </div>
                          <span style="font-size:11px;font-weight:600;">${f.percent}%</span>
                        </div>
                      </td>
                      <td style="padding:12px;text-align:right;">
                        <button class="sso-btn" style="padding:4px 10px;font-size:11px;border-radius:6px;" onclick="window.appShell.navigate('analytics')">
                          View Analytics \u2192
                        </button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `)}catch{l&&(l.innerHTML='<div style="font-size:12px;color:#94a3b8;">Attribution offline</div>'),r&&(r.innerHTML='<div style="text-align:center;padding:24px;color:#ef4444;font-size:12px;">Failed to load campaign telemetry.</div>')}}n()}var zt=oe(()=>{ne();de();He()});function Et(e){let t="ai";function i(){e.innerHTML=`

      <div style="margin-bottom:24px;">

        <h2 class="domain-view-title" style="display:none !important;font-size:28px;font-weight:800;color:#0b132b;margin:0 0 16px;">Brand your links with a custom domain</h2>

        <!-- Tabs matching Frame 22 -->

        <div style="display:flex;gap:10px;margin-bottom:24px;">

          <button class="home-type-tab ${t==="search"?"active":""}" type="button" id="tabDomainSearch" style="padding:8px 20px;font-size:14px;">

            \u{1F50D} Search for a domain

          </button>

          <button class="home-type-tab ${t==="ai"?"active":""}" type="button" id="tabDomainAi" style="padding:8px 20px;font-size:14px;">

            \u2728 Find a domain with AI

          </button>

        </div>

      </div>

      <div id="domainTabContent"></div>

    `,o("#tabDomainSearch").onclick=()=>{t="search",i()},o("#tabDomainAi").onclick=()=>{t="ai",i()};let s=o("#domainTabContent");if(s)if(t==="ai"){s.innerHTML=`

        <!-- AI Domain Generator matching Frame 22 -->

        <div class="dash-white-card" style="padding:24px;margin-bottom:24px;">

          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">

            <span style="font-size:14px;color:#0b132b;font-weight:700;">Describe your idea, product or service</span>

            <span style="font-size:12px;color:#64748b;" id="domainCharCount">0/200</span>

          </div>

          <div style="display:flex;gap:12px;align-items:center;">

            <input type="text" id="domainAiInput" class="home-shorten-input" style="flex:1;" placeholder="e.g. coffee roasters in Austin, vintage sneaker resale, or AI dev tools..." maxlength="200">

            <button class="auth-submit-btn" id="btnGenerateAiDomains" style="width:auto;margin:0;padding:12px 26px;display:flex;align-items:center;gap:8px;">

              \u2728 Generate

            </button>

          </div>

        </div>

        <!-- Results Container -->

        <div id="domainAiResults"></div>

      `;let n=o("#domainAiInput"),l=o("#domainCharCount"),r=o("#btnGenerateAiDomains"),a=o("#domainAiResults");n&&l&&(n.oninput=()=>{l.textContent=`${n.value.length}/200`},n.onkeydown=c=>{c.key==="Enter"&&r?.click()}),r&&a&&(r.onclick=()=>{let c=(n?.value||"").trim(),d=c?c.toLowerCase().replace(/[^a-z0-9]/g,""):"brand";a.innerHTML=`

            <div style="margin-top:16px;">

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

            </div>

          `,setTimeout(()=>{let u=[{ext:".link",badge:"Popular"},{ext:".store",badge:"Ecommerce"},{ext:".bio",badge:"Creator"},{ext:".chat",badge:"Community"},{ext:".io",badge:"Tech"},{ext:".app",badge:"Mobile"},{ext:".me",badge:"Personal"},{ext:".agency",badge:"Services"}],x=[`${d}.link`,`${d}.store`,`${d}.bio`,`get${d}.com`,`${d}.chat`,`${d}hq.io`,`${d}.app`,`${d}.agency`];a.innerHTML=`

              <div class="dash-white-card" style="padding:8px 20px;">

                ${x.map((f,g)=>`

                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:${g===x.length-1?"none":"1px solid #f1f5f9"};">

                    <div style="display:flex;align-items:center;gap:12px;">

                      <span style="font-size:18px;color:#0070f3;">\u{1F310}</span>

                      <div>

                        <b style="color:#0b132b;font-size:15.5px;font-weight:800;letter-spacing:-0.01em;">${f}</b>

                        <span style="font-size:11px;color:#059669;margin-left:8px;background:rgba(16,185,129,0.12);padding:2px 7px;border-radius:4px;font-weight:700;">Available</span>

                      </div>

                    </div>

                    <button class="sso-btn btn-claim-domain" data-domain="${f}" style="width:auto;padding:8px 18px;font-size:13px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:700;background:#ffffff;">

                      ${b.appUser.isPro?"Connect domain":"Upgrade to claim"}

                    </button>

                  </div>

                `).join("")}

              </div>

              <div style="text-align:center;color:#64748b;font-size:13px;margin:30px 0;">

                \u2014 You've reached the end of your results \u2014

              </div>

            `,M(".btn-claim-domain").forEach(f=>{f.onclick=()=>{let g=f.dataset.domain;b.appUser.isPro?(window.appShell.toast(`Domain ${g} selected. Connect it via CNAME below.`),t="search",i()):(window.appShell.toast(`Selected domain: ${g}. Upgrading to claim...`),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}})},450)})}else{s.innerHTML=`
        <!-- Add Domain Card -->
        <div class="dash-white-card" style="margin-bottom:24px;padding:24px;">
          <h3 style="color:#0b132b;margin-top:0;font-size:18px;font-weight:700;">\u{1F310} Connect a Custom Domain</h3>
          <p style="color:#64748b;font-size:13px;margin-bottom:16px;">
            Point a CNAME record from your DNS registrar (GoDaddy, Cloudflare, Namecheap) to
            <code style="color:#0070f3;background:rgba(0,112,243,0.08);padding:2px 6px;border-radius:4px;font-weight:600;">cname.healink.store</code>
            or add a TXT verification record.
          </p>
          <div style="display:flex;gap:12px;max-width:540px;">
            <input type="text" id="customDomainInput" class="home-shorten-input" style="flex:1;" placeholder="e.g. links.yourbrand.com or go.domain.io" value="">
            <button class="auth-submit-btn" id="btnAddDomain" style="width:auto;margin:0;padding:10px 22px;">
              + Connect Domain
            </button>
          </div>
        </div>

        <!-- Active Domains Table -->
        <div class="dash-white-card" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h4 style="font-size:16px;font-weight:800;color:#0b132b;margin:0;">Configured Domains</h4>
            <span id="domainsStatusBadge" style="font-size:12px;color:#64748b;">Live Verification</span>
          </div>
          <div id="domainsListContainer" style="display:flex;flex-direction:column;gap:12px;">
            <div style="text-align:center;padding:20px;color:#94a3b8;font-size:13px;">Loading configured domains...</div>
          </div>
        </div>
      `;let n=o("#btnAddDomain");n&&(n.onclick=async()=>{let r=o("#customDomainInput")?.value.trim();if(!r){v("Please enter a valid domain name");return}try{let a=JSON.parse(localStorage.getItem("hea_session")||"{}");if(!a||!a.token){v("Please sign in to connect custom domains");return}let c=await fetch("/api/domains",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+a.token},body:JSON.stringify({domain:r})}),d=await c.json();if(!c.ok)throw new Error(d.error||"Failed to connect domain");v(`Domain "${r}" added! Please configure DNS to verify.`),l()}catch(a){v(`Error: ${a.message}`)}});async function l(){let r=o("#domainsListContainer");if(!r)return;let c=JSON.parse(localStorage.getItem("hea_session")||"{}").token||b.appUser&&b.appUser.token,d=`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
            <div>
              <b style="color:#0b132b;font-size:15px;font-weight:700;">healink.store</b>
              <div style="font-size:12px;color:#64748b;">Default Platform Domain \xB7 SSL Active</div>
            </div>
            <span style="background:rgba(16,185,129,0.15);color:#10b981;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u2713 Primary</span>
          </div>
        `;if(!c){r.innerHTML=d;return}try{let u=await fetch("/api/domains",{headers:{Authorization:"Bearer "+c}});if(!u.ok)throw new Error("HTTP "+u.status);let x=await u.json(),g=(Array.isArray(x.domains)?x.domains:[]).map(p=>{let m=p._id||p.id||p.domain,C=p.status==="active",y=p.status==="failed",k=C?'<span style="background:rgba(16,185,129,0.15);color:#10b981;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F7E2} Active</span>':y?'<span style="background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F534} Verification Failed</span>':'<span style="background:rgba(245,158,11,0.12);color:#d97706;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F7E1} Pending DNS</span>';return`
              <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <div>
                    <b style="color:#0070f3;font-size:15px;font-weight:700;">${p.domain}</b>
                    <div style="font-size:12px;color:#64748b;margin-top:2px;">
                      CNAME: <code>${p.cnameTarget||"cname.healink.store"}</code>
                      ${p.verificationToken?` \xB7 TXT: <code style="font-size:11px;">${p.verificationToken}</code>`:""}
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;">
                    ${k}
                    ${C?"":`
                      <button class="sso-btn btn-verify-dns" data-id="${m}" style="width:auto;padding:5px 12px;font-size:12px;color:#0070f3;font-weight:700;">
                        \u26A1 Verify DNS
                      </button>
                    `}
                    <button class="sso-btn btn-delete-domain" data-id="${m}" style="width:auto;padding:5px 10px;font-size:12px;color:#ef4444;" title="Remove domain">
                      \u2715
                    </button>
                  </div>
                </div>
                ${p.lastError?`
                  <div style="font-size:11.5px;color:#ef4444;background:#fef2f2;padding:6px 10px;border-radius:6px;border:1px solid #fee2e2;">
                    \u26A0\uFE0F ${p.lastError}
                  </div>
                `:""}
              </div>
            `}).join("");r.innerHTML=d+g,M(".btn-verify-dns").forEach(p=>{p.onclick=async()=>{let m=p.dataset.id;p.textContent="Verifying...";try{let y=await(await fetch(`/api/domains/${encodeURIComponent(m)}/verify`,{method:"POST",headers:{Authorization:"Bearer "+c}})).json();y.verified?v("\u{1F389} Domain verified and active!"):v("\u26A0\uFE0F "+(y.error||"Verification check failed. Check DNS propagation.")),l()}catch(C){v("Verification error: "+C.message),l()}}}),M(".btn-delete-domain").forEach(p=>{p.onclick=async()=>{let m=p.dataset.id;if(confirm("Are you sure you want to remove this domain?"))try{let C=await fetch(`/api/domains/${encodeURIComponent(m)}`,{method:"DELETE",headers:{Authorization:"Bearer "+c}});if(C.ok)v("Custom domain removed"),l();else{let y=await C.json();v("Error: "+y.error)}}catch(C){v("Error: "+C.message)}}})}catch{r.innerHTML=d}}l()}}i()}var Pt=oe(()=>{ne()});function Mt(e){let t=[{name:"Adobe Express",cat:"Creative",desc:"Add short links and QR Codes to your designs without switching apps",icon:"\u{1F3A8}"},{name:"Authvia",cat:"CRM & Sales",desc:"Turn text messages into a payment channel with trackable short links",icon:"\u{1F4B3}"},{name:"HEA app for Android",cat:"Mobile App",desc:"Create and share short links from your Android phone",icon:"\u{1F916}"},{name:"HEA app for iPhone",cat:"Mobile App",desc:"Create, share, and track from your iPhone or iPad",icon:"\u{1F34F}"},{name:"HEA Model Context Protocol (MCP)",cat:"AI",desc:"Get the full power of HEA Link inside any AI assistant",icon:"\u2699\uFE0F"},{name:"Blog2Social",cat:"Automation",desc:"Automatically generate short links for your social posts and manage in one place",icon:"\u{1F504}"}],i=["All","AI","Automation","Creative","CRM & Sales","Mobile App"],s="All";function n(){let l=s==="All"?t:t.filter(r=>r.cat===s);e.innerHTML=`
      <div class="view-header">
        <h2>Integrations</h2>
        <a href="/integrations" style="color:#38bdf8;font-size:14px;font-weight:700;text-decoration:none;">Manage my integrations \u2197</a>
      </div>

      <div class="shopify-cream-banner">
        <div>
          <div style="font-size:28px;font-weight:900;color:#0070f3;margin-bottom:12px;">\u{1F6CD}\uFE0F shopify</div>
          <h3 style="font-size:22px;font-weight:800;color:#0070f3;margin:0 0 10px;">Automatically attribute orders to specific HEA links</h3>
          <p style="color:#334155;font-size:13px;line-height:1.5;margin:0 0 18px;">
            Shorten links to products, collections, and more directly from Shopify to identify which campaigns generate real ROI.
          </p>
          <a href="/integrations" class="sso-btn" style="display:inline-flex;align-items:center;width:auto;padding:10px 20px;font-weight:700;background:#0070f3;color:#ffffff;border:none;border-radius:10px;text-decoration:none;box-shadow:0 4px 14px rgba(0,112,243,0.3);">
            Configure Webhooks &amp; Apps
          </a>
        </div>
        <div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:16px;box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:8px;font-size:11px;font-weight:700;color:#64748b;">
            <span>Link title</span>
            <span>Short link</span>
            <span>Orders</span>
          </div>
          <div style="font-size:12px;color:#0b132b;font-weight:600;padding:6px 0;">Maven Armchair \u2022 yourbrand.co/3yt77uB \u2022 3</div>
          <div style="font-size:12px;color:#0b132b;font-weight:600;padding:6px 0;">Floral Accent Chair \u2022 yourbrand.co/instagram \u2022 56</div>
          <div style="text-align:right;font-size:18px;font-weight:900;color:#0070f3;margin-top:10px;">$26,880.00</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin-bottom:20px;">
        ${i.map(r=>`
          <button type="button" class="home-type-tab int-cat-pill ${s===r?"active":""}" data-cat="${r}" style="white-space:nowrap;padding:6px 14px;font-size:12px;">${r}</button>
        `).join("")}
      </div>

      <div class="dash-grid-3 integrations-grid" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:20px;">
        ${l.map(r=>`
          <div class="integration-card-white" style="cursor:pointer;" onclick="window.location.href='/integrations'">
            <div style="font-size:28px;margin-bottom:12px;">${r.icon}</div>
            <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:0 0 6px;">${r.name}</h4>
            <p style="color:#64748b;font-size:13px;line-height:1.4;margin:0;">${r.desc}</p>
          </div>
        `).join("")}
      </div>
    `,e.querySelectorAll(".int-cat-pill").forEach(r=>{r.onclick=()=>{s=r.dataset.cat||"All",n()}})}n()}var It=oe(()=>{});function pt(e){let t=o("#appAssistDrawer"),i=o("#drawerAiContent"),s=o("#drawerSettingsContent"),n=o("#drawerChatForm"),l=o("#drawerTitle"),r=o("#drawerCloseBtn"),a=o(".drawer-drag-handle");if(a&&t&&!a._bound){a._bound=!0;let c=0;a.addEventListener("touchstart",d=>{c=d.touches[0].clientY},{passive:!0}),a.addEventListener("touchmove",d=>{d.touches[0].clientY-c>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(i&&(i.hidden=!0),n&&(n.style.display="none"),s&&(s.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(i&&(i.hidden=!0),n&&(n.style.display="none"),s&&(s.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(i&&(i.hidden=!1),n&&(n.style.display=""),s&&(s.hidden=!0),l&&(l.innerHTML="<span>\u2728</span> HEA Assist"),r&&(r.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function Re(e){let t=!e||e==="auto"?(navigator.language||"en").split("-")[0]:e;document.documentElement.lang=t,document.documentElement.dir=fi.has(t)?"rtl":"ltr";try{localStorage.setItem("hea_language",e||"auto")}catch{}}async function O(e,t,i){let s=j();if(!s)return te(),{ok:!1,status:401,data:{}};let n={Authorization:"Bearer "+s};i!==void 0&&(n["Content-Type"]="application/json");let l;try{l=await fetch(t,{method:e,headers:n,body:i!==void 0?JSON.stringify(i):void 0})}catch{return{ok:!1,status:0,data:{error:"Unable to reach the server. Check your connection."}}}let r=await l.json().catch(()=>({}));return l.status===401&&!t.startsWith("/api/auth/change-password")&&(v("Your session ended. Please log in again."),setTimeout(te,900)),{ok:l.ok,status:l.status,data:r}}function Te(e,t){try{let i=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),n={...i?JSON.parse(i):{},...t||{},isVerified:!0};e&&(n.token=e,localStorage.setItem("hea_token",e),sessionStorage.setItem("hea_token",e)),localStorage.setItem("hea_session",JSON.stringify(n)),sessionStorage.setItem("hea_session",JSON.stringify(n))}catch{}if(t){t.name&&(b.appUser.name=t.name),t.email&&(b.appUser.email=t.email);let i=o("#sidebarUserName");i&&t.name&&(i.textContent=t.name);let s=o("#topbarAvatar");s&&t.name&&(s.textContent=t.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase())}}function we(e,t=!1){if(!e)return"\u2014";let i=new Date(e);return isNaN(i)?"\u2014":t?i.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function Dt(e){if(!e)return"";let t=Math.max(0,Math.round((Date.now()-new Date(e).getTime())/1e3));return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} days ago`}function B(e,t,i){e&&(t?(e.dataset.label=e.textContent,e.textContent=i||"Saving\u2026",e.disabled=!0):(e.textContent=e.dataset.label||e.textContent,e.disabled=!1))}function ft(e,t){let i=URL.createObjectURL(e),s=document.createElement("a");s.href=i,s.download=t,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}function ui(){return`
    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Settings &amp; Workspace</h2>
          <span class="view-header-badge" style="background:rgba(100,116,139,0.1);color:#475569;border:1px solid rgba(100,116,139,0.25);"><span>\u2699\uFE0F</span> Account</span>
        </div>
        <p class="view-subtitle">Manage your profile, security, team, plan and personal data. Changes save instantly.</p>
      </div>
      <div class="header-actions-col">
        <div id="setPlanPill" class="assist-status-pill" style="background:rgba(100,116,139,0.1);color:#475569;border-color:rgba(100,116,139,0.3);">Loading plan\u2026</div>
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
          ${[["setSectionProfile","Profile"],["setSectionSecurity","Security"],["setSectionSessions","Sessions"],["setSectionEmails","Emails"],["setSectionAccountDetails","Account"],["setSectionBilling","Plan"],["setSectionUsers","Team"],["setSectionAuditLogs","Audit"],["setSectionPrivacy","Privacy"]].map(([e,t],i)=>`<button class="settings-m-tab${i===0?" active":""}" data-target="${e}">${t}</button>`).join("")}
        </div>

        <div class="settings-main-panel settings-center-card">
          <div id="setSectionProfile" class="settings-content-section">
            <h2 style="font-size:30px;font-weight:800;color:#0070f3;margin:0 0 16px;">Profile</h2>
            <div class="create-link-field">
              <label for="setDisplayName">Display name</label>
              <input type="text" id="setDisplayName" maxlength="80" value="${z(b.appUser.name||"")}" style="${me}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${J}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(Bt).map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}
              </select>
            </div>
            <button type="button" class="sso-btn" id="btnSaveLanguage" style="width:auto;padding:8px 18px;margin-bottom:12px;">Update language</button>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSecurity" class="settings-content-section">
            <h3 style="${ae}">Security &amp; authentication</h3>
            <div id="setPasswordBlock"></div>
            <div class="settings-section-divider"></div>
            <h3 style="${ae}">Two-factor authentication</h3>
            <p style="${$e}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${J}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${ae}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${$e}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${J}">Loading sessions\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${ae}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${J}">Loading\u2026</div></div>
            <div class="settings-section-divider"></div>
            <h3 style="${ae}">Email notifications</h3>
            <div id="setMailWarning"></div>
            <div id="setEmailPrefs"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAccountDetails" class="settings-content-section">
            <h3 style="${ae}">Account details</h3>
            <div id="setAccountDetails" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionBilling" class="settings-content-section">
            <h3 style="${ae}">Plan &amp; usage</h3>
            <div id="setBillingBlock"><div style="${J}">Loading usage\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${ae}">Users &amp; team</h3>
            <p style="${$e}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${J}">Loading workspaces\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${ae}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;">\u{1F4E5} Export CSV</button>
            </div>
            <p style="${$e}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${Z}"><div style="${J}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${ae}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${ae}">Download your data (SAR)</h3>
            <p style="${$e}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, domains, analytics, sessions, API key metadata and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${ae}color:#b91c1c;">Delete account</h3>
            <p style="${$e}">Permanently deletes your account and every link, QR code, bio page, domain, API key and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>
            </div>
          </div>
        </div>
      </div>
    </div>`}function hi(){let e=o("#setPlanPill"),t=A.overview;if(!e||!t)return;let i=t.entitlements.planKey==="free"&&!t.user.isAdmin;e.innerHTML=t.user.isAdmin?"<span>\u{1F6E1}\uFE0F</span> Admin \xB7 Unlimited":`<span>${i?"\u{1F331}":"\u{1F451}"}</span> ${z(t.entitlements.name)} plan`,e.style.background=i?"rgba(100,116,139,0.1)":"rgba(245,158,11,0.1)",e.style.color=i?"#475569":"#b45309"}function mi(){let e=A.overview;if(!e)return;let t=o("#setDisplayName");t&&document.activeElement!==t&&(t.value=e.user.name||"");let i=o("#setLanguage");i&&document.activeElement!==i&&(i.value=e.user.language||"auto")}function bi(){let e=o("#setPasswordBlock"),t=A.overview;if(!e||!t||e.dataset.rendered===String(t.user.hasPassword))return;if(e.dataset.rendered=String(t.user.hasPassword),!t.user.hasPassword){let s=t.user.authProviders.filter(n=>n!=="password").map(n=>n[0].toUpperCase()+n.slice(1)).join(" / ")||"social sign-in";e.innerHTML=`<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${Z}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${z(s)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${z(t.user.email)}.</div>`;return}let i=t.security.passwordChangedAt?`Last changed ${we(t.security.passwordChangedAt)}.`:"";e.innerHTML=`
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${i}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${me}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${me}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${me}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`,o("#btnUpdatePass").onclick=Ti}function gt(){let e=o("#set2faBlock"),t=A.overview;if(!(!e||!t)&&!(e.dataset.mode==="setup"||e.dataset.mode==="codes"))if(t.security.twoFactorEnabled){let i=t.security.recoveryCodesRemaining;e.dataset.mode="on",e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">\u2713 Two-factor authentication is on</div>
          <div style="${J}">${i} of 8 recovery codes left${i<=2?' \u2014 <b style="color:#b45309;">generate new ones soon</b>':""}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${t.user.hasPassword?"":"hidden"}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${Je}padding:9px 16px;">Turn off 2FA</button>
      </div>`,o("#btn2faNewCodes").onclick=Ai,o("#btn2faDisable").onclick=zi}else e.dataset.mode="off",e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${J}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`,o("#btn2faSetup").onclick=Li}function vi(){let e=o("#setSessionsList");if(!e)return;if(!A.sessions.length){e.innerHTML=`<div style="${J}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;return}let t=c=>c==="mobile"?"\u{1F4F1}":c==="tablet"?"\u{1F4F2}":"\u{1F4BB}",i={signed_out:"Signed out",revoked_by_user:"Signed out from Settings",signed_out_elsewhere:"Signed out from another device",password_changed:"Ended by password change",password_reset:"Ended by password reset",email_changed:"Ended by email change"},s=A.sessions.filter(c=>!c.revokedAt),n=A.sessions.filter(c=>c.revokedAt).slice(0,5),l=c=>{let d=[c.city,c.country].filter(Boolean).join(", ")||"Location unknown",u=c.revokedAt?`<span style="font-size:12px;color:#94a3b8;">${z(i[c.revokedReason]||"Ended")} \xB7 ${Dt(c.revokedAt)}</span>`:c.current?'<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>':`<button type="button" class="btn-revoke-session" data-sid="${z(c.sid)}" style="${Je}">Sign out</button>`;return`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${c.revokedAt?"opacity:.6;":""}">
      <div style="display:flex;gap:10px;align-items:center;">
        <div style="font-size:20px;">${t(c.deviceType)}</div>
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${z(c.browser||"Browser")} on ${z(c.os||"Unknown OS")}</div>
          <div style="font-size:12px;color:#64748b;">${z(d)} \xB7 signed in ${we(c.createdAt,!0)} via ${z((c.method||"password").replace("_"," "))}${c.revokedAt?"":` \xB7 active ${Dt(c.lastSeenAt)}`}</div></div>
      </div>${u}</div>`};e.innerHTML=s.map(l).join("")+(n.length?`<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${n.map(l).join("")}`:""),e.querySelectorAll(".btn-revoke-session").forEach(c=>c.onclick=()=>Ei(c.dataset.sid,c));let r=s.filter(c=>!c.current).length,a=o("#btnRevokeOthers");a&&(a.disabled=r===0)}function yi(){let e=o("#setEmailBlock"),t=A.overview;if(!e||!t||e.dataset.mode==="editing")return;let i=t.user,s=t.security.twoFactorEnabled,n=`
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td><b>${z(i.email)}</b></td><td><span style="color:#10b981;font-size:13px;font-weight:700;">${i.isVerified?"\u2713 Verified":"Unverified"}</span></td><td style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;i.pendingEmail?n+=`<div style="${Z}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${z(i.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`:n+=`<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${Z}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${me}"></div>
        ${i.hasPassword?`<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${me}"></div>`:""}
        ${s?'<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
        <div style="${J}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`,e.innerHTML=n,o("#btnStartEmail")&&(o("#btnStartEmail").onclick=()=>{o("#setEmailForm").hidden=!1,o("#btnStartEmail").hidden=!0,e.dataset.mode="editing"}),o("#btnSendEmailCode")&&(o("#btnSendEmailCode").onclick=Mi),o("#btnConfirmEmail")&&(o("#btnConfirmEmail").onclick=Ii),o("#btnCancelEmail")&&(o("#btnCancelEmail").onclick=Ui)}function xi(){let e=o("#setEmailPrefs"),t=A.overview;if(!e||!t)return;let i=o("#setMailWarning");i&&(i.innerHTML=t.emailServiceConfigured?"":`<div style="${Z}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;">\u26A0\uFE0F Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`);let s=t.user.emailPreferences,n=[["securityAlerts","Security alerts","New sign-ins, password, email and 2FA changes. Strongly recommended."],["linkMilestones","Link milestones","Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks."],["productUpdates","Product updates","Occasional news about new HEA Link features."]];e.innerHTML=n.map(([l,r,a])=>`
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${l}" ${s[l]?"checked":""} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${r}</span><br><span style="font-size:12px;color:#64748b;">${a}</span></span>
      </label>`).join(""),e.querySelectorAll(".set-pref").forEach(l=>l.onchange=()=>Di(l))}function Rt(){let e=o("#setAccountDetails"),t=A.overview;if(!e||!t)return;let i=t.user,s=(i.authProviders.length?i.authProviders:["password"]).map(l=>l[0].toUpperCase()+l.slice(1)).join(", "),n=(l,r,a="#0b132b")=>`<div style="${Z}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${l}</div><div style="font-size:14px;font-weight:700;color:${a};margin-top:4px;word-break:break-all;">${r}</div></div>`;e.innerHTML=[n("Account ID",z(i.id||"\u2014")),n("Member since",we(i.createdAt)),n("Sign-in methods",z(s)),n("Plan",z(i.isAdmin?"Admin (Unlimited)":t.entitlements.name),"#0070f3"),n("Account status",i.isVerified?"Active \xB7 email verified":"Email not verified",i.isVerified?"#10b981":"#b45309"),n("Workspaces",String(t.usage.workspaces))].join("")}function wi(){let e=o("#setBillingBlock"),t=A.overview;if(!e||!t)return;let i=t.entitlements,s=t.user.isAdmin||Ut.indexOf(i.planKey)>=Ut.length-1,n=i.priceMonthly?`$${(i.priceMonthly/100).toFixed(2)}/month`:"Free",l=(r,a)=>{let c=t.usage[r]||0,d=i[r],u=t.user.isAdmin||d===null||d===void 0||d<0||d>=1e6,x=u||d===0?0:Math.min(100,Math.round(c/d*100)),f=x>=90?"#dc2626":x>=70?"#f59e0b":"#0070f3",g=u?`${c.toLocaleString()} \xB7 unlimited`:d===0?'<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>':`${c.toLocaleString()} / ${d.toLocaleString()}`;return`<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${a}</span><span style="font-weight:700;">${g}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${u?0:x}%;background:${f};"></div></div></div>`};e.innerHTML=`
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${z(t.user.isAdmin?"Admin (Unlimited)":i.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${z(n)}${t.user.subscriptionDate?` \xB7 since ${we(t.user.subscriptionDate)}`:""} \xB7 ${t.usage.clicksThisMonth.toLocaleString()} clicks this month \xB7 analytics kept ${i.analyticsRetentionDays} days</div></div>
      ${s?"":'<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${gi.map(([r,a])=>l(r,a)).join("")}
    <div style="${J}">Usage updates live. Limits come from your plan.</div>`,o("#btnUpgradePlan")&&(o("#btnUpgradePlan").onclick=()=>typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}function ki(){let e=o("#setSsoBlock"),t=A.overview;if(!e||!t)return;let i=!!t.entitlements.sso||t.user.isAdmin;e.innerHTML=`
    <div style="${Z}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${J}">${i?"Included in your plan. SSO is connected by our team \u2014 email us your IdP metadata to set it up.":`Not included in the ${z(t.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(i?"Set up SAML SSO":"Enterprise SSO enquiry")}&body=${encodeURIComponent("Account: "+t.user.email)}">${i?"Request setup":"Contact sales"}</a>
    </div>
    <div style="${Z}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${J}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`}function _t(){let e=o("#setTeamBlock");if(!e||!A.overview)return;let t=A.overview;if(!A.workspaces.length){let a=t.user.isAdmin?"unlimited":t.entitlements.seats;e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${z(t.user.name||t.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${z(t.user.email)} \xB7 personal account</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;"><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;">Create workspace</button></div>
      <div style="${J}">Your ${z(t.user.isAdmin?"admin":t.entitlements.name)} plan includes ${a} seat${a===1?"":"s"} per workspace${a===1?' \u2014 <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates':""}.</div>`,o("#btnCreateWs")&&(o("#btnCreateWs").onclick=Bi),o("#lnkTeamUpgrade")&&(o("#lnkTeamUpgrade").onclick=c=>{c.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")});return}let i=A.workspaces.find(a=>String(a._id||a.id)===String(A.wsId))||A.workspaces[0],s=i.userRole||(t.user.isAdmin?"owner":"viewer"),n=s==="owner"||s==="admin"||t.user.isAdmin,l=A.wsDetail||{members:[],pendingInvites:[],seatUsage:null},r=a=>!n||a.role==="owner"||a.userEmail===t.user.email?`<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${z(a.role)}</span>`:`<select class="settings-select set-role" data-uid="${z(String(a.userId))}" style="max-width:120px;padding:4px 8px;">${["admin","editor","viewer"].map(c=>`<option value="${c}" ${a.role===c?"selected":""}>${c[0].toUpperCase()+c.slice(1)}</option>`).join("")}</select>`;e.innerHTML=`
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${A.workspaces.map(a=>`<option value="${z(String(a._id||a.id))}" ${String(a._id||a.id)===String(i._id||i.id)?"selected":""}>${z(a.name)}</option>`).join("")}</select>
      ${l.seatUsage?`<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${l.seatUsage.used} of ${l.seatUsage.limit} seats used</span>`:""}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${z(s)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${l.members.map(a=>`
        <div style="${Z}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${a.status!=="active"?"opacity:.6;":""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${z((a.userEmail||"?").slice(0,2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${z(a.userEmail)}${a.userEmail===t.user.email?' <span style="font-size:11px;color:#64748b;">(you)</span>':""}</div>
              <div style="font-size:12px;color:#64748b;">${a.status==="active"?"Active":z(a.status)} \xB7 joined ${we(a.joinedAt||a.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${r(a)}
            ${n&&a.role!=="owner"&&a.userEmail!==t.user.email?`<button type="button" class="set-remove-member" data-uid="${z(String(a.userId))}" data-email="${z(a.userEmail)}" style="${Je}">Remove</button>`:""}</div>
        </div>`).join("")}
    </div>
    ${n?`
      ${l.pendingInvites.length?`<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${l.pendingInvites.map(a=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span><b>${z(a.email)}</b> \xB7 ${z(a.role)} \xB7 expires ${we(a.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${z(String(a._id||a.id))}" style="${Je}">Revoke</button></div>`).join("")}`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>`:`<div style="${J}">Only owners and admins can invite or change members.</div>`}`,o("#setWsSelect").onchange=a=>{A.wsId=a.target.value;try{localStorage.setItem("hea_settings_ws",A.wsId)}catch{}ke()},e.querySelectorAll(".set-role").forEach(a=>a.onchange=()=>_i(a)),e.querySelectorAll(".set-remove-member").forEach(a=>a.onclick=()=>Ni(a)),e.querySelectorAll(".set-revoke-invite").forEach(a=>a.onclick=()=>Hi(a)),o("#btnInvite")&&(o("#btnInvite").onclick=Ri)}async function ge(){let e=await O("GET","/api/account/overview");if(!e.ok){e.status!==401&&v(Y(e,"Could not load your settings"));return}A.overview=e.data,Te(null,{name:e.data.user.name,email:e.data.user.email,plan:e.data.user.plan,isPro:e.data.user.isPro,language:e.data.user.language}),document.documentElement.lang!==(e.data.user.language==="auto"?(navigator.language||"en").split("-")[0]:e.data.user.language)&&Re(e.data.user.language),hi(),mi(),bi(),gt(),yi(),xi(),Rt(),wi(),ki()}async function Ye(){let e=await O("GET","/api/account/sessions");e.ok&&(A.sessions=e.data.sessions||[],vi())}async function Nt(){let e=await O("GET","/api/workspaces");if(A.workspaces=e.ok?e.data.workspaces||[]:[],A.workspaces.length){let t=null;try{t=localStorage.getItem("hea_settings_ws")}catch{}let i=A.workspaces.map(s=>String(s._id||s.id));A.wsId=i.includes(String(A.wsId))?A.wsId:i.includes(t)?t:i[0],await ke()}else A.wsDetail=null,_t(),dt(null)}async function ke(){if(!A.wsId)return;let e=await O("GET",`/api/workspaces/${encodeURIComponent(A.wsId)}/members`);A.wsDetail=e.ok?e.data:{members:[],pendingInvites:[],seatUsage:null},_t(),Ci()}async function Ci(){if(!A.wsId)return dt(null);let e=await O("GET",`/api/workspaces/${encodeURIComponent(A.wsId)}/audit-logs?limit=20`);dt(e)}function dt(e){let t=o("#auditLogsContainer"),i=o("#btnExportAuditLogs");if(!t)return;if(!e){t.innerHTML=`<div style="${J}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`,i&&(i.disabled=!0);return}if(!e.ok){t.innerHTML=`<div style="${J}text-align:center;padding:12px 0;">${z(Y(e,"Audit logs are unavailable."))}${e.status===403?' <a href="#" id="lnkAuditUpgrade">See plans</a>':""}</div>`,o("#lnkAuditUpgrade")&&(o("#lnkAuditUpgrade").onclick=n=>{n.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")}),i&&(i.disabled=!0);return}let s=e.data.logs||[];i&&(i.disabled=s.length===0),t.innerHTML=s.length?s.map(n=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${z(n.actorEmail||"system")}</b> \xB7 ${z(String(n.action).replace(/[._]/g," "))} <span style="color:#64748b;">${z(n.targetType||"")}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${we(n.createdAt,!0)}</span></div>`).join("")+(e.data.total>s.length?`<div style="${J}">Showing latest ${s.length} of ${e.data.total}. Export CSV for the full page.</div>`:""):`<div style="${J}text-align:center;padding:12px 0;">No events yet.</div>`}async function Si(){let e=o("#btnSaveName"),t=(o("#setDisplayName")?.value||"").trim();if(!t)return v("Display name cannot be empty");B(e,!0);let i=await O("POST","/api/auth/update-profile",{name:t});if(B(e,!1),!i.ok)return v(Y(i,"Could not update display name"));Te(null,i.data.user),A.overview.user=i.data.user,Rt(),v("Display name updated")}async function $i(){let e=o("#btnSaveLanguage"),t=o("#setLanguage")?.value||"auto";B(e,!0);let i=await O("POST","/api/auth/update-profile",{language:t});if(B(e,!1),!i.ok)return v(Y(i,"Could not update language"));A.overview.user=i.data.user,Te(null,{language:t}),Re(t),v(`Language set to ${Bt[t]}`)}async function Ti(){let e=o("#btnUpdatePass"),t=o("#setCurPass")?.value||"",i=o("#setNewPass")?.value||"",s=o("#setConfPass")?.value||"";if(!t||!i)return v("Enter your current and new password");if(i.length<8)return v("New password must be at least 8 characters");if(i!==s)return v("New passwords do not match");B(e,!0,"Updating\u2026");let n=await O("POST","/api/auth/change-password",{currentPassword:t,newPassword:i});if(B(e,!1),!n.ok)return v(Y(n,"Failed to change password"));Te(n.data.token,n.data.user),["#setCurPass","#setNewPass","#setConfPass"].forEach(r=>{o(r)&&(o(r).value="")});let l=n.data.otherSessionsSignedOut||0;v(`Password changed${l?` \xB7 ${l} other device${l===1?"":"s"} signed out`:""}`),ut()}async function Li(){let e=o("#set2faBlock"),t=await O("POST","/api/account/2fa/setup");if(!t.ok)return v(Y(t,"Could not start 2FA setup"));e.dataset.mode="setup";let i="";try{let n=window.qrcode(0,"M");n.addData(t.data.otpauthUri),n.make(),i=n.createSvgTag(4,8)}catch{}let s=t.data.secret.replace(/(.{4})/g,"$1 ").trim();e.innerHTML=`
    <div style="${Z}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${i||'<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable \u2014 use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${J}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${z(s)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`,o("#btnCopySecret").onclick=()=>Le(t.data.secret),o("#btn2faCancel").onclick=()=>{e.dataset.mode="",gt()},o("#btn2faEnable").onclick=async()=>{let n=(o("#set2faEnableCode")?.value||"").trim();if(!/^\d{6}$/.test(n))return v("Enter the 6-digit code from your app");let l=o("#btn2faEnable");B(l,!0,"Verifying\u2026");let r=await O("POST","/api/account/2fa/enable",{code:n});if(B(l,!1),!r.ok)return v(Y(r,"That code did not work"));v("Two-factor authentication is on"),Ht(r.data.recoveryCodes),ge()}}function Ht(e){let t=o("#set2faBlock");t.dataset.mode="codes",t.innerHTML=`
    <div style="${Z}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${e.map(s=>`<span>${z(s)}</span>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;let i=`HEA Link recovery codes for ${A.overview?.user?.email||""}
Generated ${new Date().toISOString()}

${e.join(`
`)}
`;o("#btnCopyCodes").onclick=()=>Le(e.join(`
`)),o("#btnDownloadCodes").onclick=()=>ft(new Blob([i],{type:"text/plain"}),"hea-link-recovery-codes.txt"),o("#btnCodesDone").onclick=()=>{t.dataset.mode="",gt()}}async function Ai(){let e=(o("#set2faCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return v("Enter a current 6-digit code from your app");let t=await O("POST","/api/account/2fa/recovery-codes",{code:e});if(!t.ok)return v(Y(t,"Could not generate new codes"));Ht(t.data.recoveryCodes),ge()}async function zi(){let e=(o("#set2faCode")?.value||"").trim(),t=o("#set2faPass")?.value||"";if(!e)return v("Enter an authenticator or recovery code");if(A.overview.user.hasPassword&&!t)return v("Enter your current password");if(!confirm("Turn off two-factor authentication? Your account will be protected by your password only."))return;let i=await O("POST","/api/account/2fa/disable",{code:e,password:t});if(!i.ok)return v(Y(i,"Could not turn off 2FA"));v("Two-factor authentication turned off"),o("#set2faBlock").dataset.mode="",ge()}async function Ei(e,t){B(t,!0,"\u2026");let i=await O("DELETE",`/api/account/sessions/${encodeURIComponent(e)}`);if(!i.ok)return B(t,!1),v(Y(i,"Could not sign that device out"));v("Device signed out"),Ye(),ge()}async function Pi(){if(!confirm("Sign out every other browser and device? You will stay signed in here."))return;let e=o("#btnRevokeOthers");B(e,!0,"Signing out\u2026");let t=await O("POST","/api/account/sessions/revoke-others");if(B(e,!1),!t.ok)return v(Y(t,"Could not sign out other sessions"));t.data.token&&Te(t.data.token,null),v(t.data.revoked?`Signed out ${t.data.revoked} other session${t.data.revoked===1?"":"s"}`:"No other active sessions"),Ye()}async function Mi(){let e=o("#btnSendEmailCode"),t=(o("#setNewEmail")?.value||"").trim();if(!t)return v("Enter the new email address");B(e,!0,"Sending\u2026");let i=await O("POST","/api/account/email/change-request",{newEmail:t,password:o("#setEmailPass")?.value||void 0,code:(o("#setEmail2fa")?.value||"").trim()||void 0});if(B(e,!1),!i.ok)return v(Y(i,"Could not start the email change"));v(`Code sent to ${i.data.pendingEmail}`),o("#setEmailBlock").dataset.mode="",await ge(),o("#setEmailCode")&&o("#setEmailCode").focus()}async function Ii(){let e=(o("#setEmailCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return v("Enter the 6-digit code");let t=o("#btnConfirmEmail");B(t,!0,"Confirming\u2026");let i=await O("POST","/api/account/email/confirm",{code:e});if(B(t,!1),!i.ok)return v(Y(i,"Could not confirm the new email"));Te(i.data.token,i.data.user),v(`Sign-in email changed to ${i.data.user.email}`),ut()}async function Ui(){let e=await O("DELETE","/api/account/email/change-request");if(!e.ok)return v(Y(e,"Could not cancel"));v("Email change cancelled"),ge()}async function Di(e){let t=e.dataset.key;e.disabled=!0;let i=await O("PATCH","/api/account/preferences",{emailPreferences:{[t]:e.checked}});if(e.disabled=!1,!i.ok)return e.checked=!e.checked,v(Y(i,"Could not save preference"));A.overview.user=i.data.user,v("Notification preference saved")}async function Bi(){let e=(o("#setNewWsName")?.value||"").trim();if(!e)return v("Enter a workspace name");let t=o("#btnCreateWs");B(t,!0,"Creating\u2026");let i=await O("POST","/api/workspaces",{name:e});if(B(t,!1),!i.ok)return v(Y(i,"Could not create workspace"));A.wsId=String(i.data.workspace?._id||i.data.workspace?.id||""),v("Workspace created"),Nt(),ge()}async function Ri(){let e=(o("#setInviteEmail")?.value||"").trim(),t=o("#setInviteRole")?.value||"viewer";if(!e)return v("Enter an email address to invite");let i=o("#btnInvite");B(i,!0,"Sending\u2026");let s=await O("POST",`/api/workspaces/${encodeURIComponent(A.wsId)}/invites`,{email:e,role:t});if(B(i,!1),!s.ok)return v(Y(s,"Could not send the invite"));v(`Invite sent to ${e}`),ke()}async function _i(e){let t=(A.wsDetail.members.find(s=>String(s.userId)===e.dataset.uid)||{}).role;e.disabled=!0;let i=await O("PATCH",`/api/workspaces/${encodeURIComponent(A.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`,{role:e.value});if(e.disabled=!1,!i.ok)return t&&(e.value=t),v(Y(i,"Could not change role"));v("Role updated"),ke()}async function Ni(e){if(!confirm(`Remove ${e.dataset.email} from this workspace?`))return;B(e,!0,"\u2026");let t=await O("DELETE",`/api/workspaces/${encodeURIComponent(A.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`);if(!t.ok)return B(e,!1),v(Y(t,"Could not remove member"));v("Member removed"),ke()}async function Hi(e){B(e,!0,"\u2026");let t=await O("DELETE",`/api/workspaces/${encodeURIComponent(A.wsId)}/invites/${encodeURIComponent(e.dataset.id)}`);if(!t.ok)return B(e,!1),v(Y(t,"Could not revoke invite"));v("Invitation revoked"),ke()}async function ji(){if(!A.wsId)return;let e=o("#btnExportAuditLogs");B(e,!0,"Exporting\u2026");try{let t=await fetch(`/api/workspaces/${encodeURIComponent(A.wsId)}/audit-logs?format=csv&limit=100`,{headers:{Authorization:"Bearer "+j()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error?.message||i.error||"Export failed")}ft(await t.blob(),`audit-logs-${new Date().toISOString().slice(0,10)}.csv`),v("Audit log exported")}catch(t){v(t.message||"Export failed")}finally{B(e,!1)}}async function Fi(){let e=o("#btnExportData");B(e,!0,"Preparing\u2026");try{let t=await fetch("/api/account/export",{headers:{Authorization:"Bearer "+j()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error||"Export failed")}ft(await t.blob(),`hea-link-data-${new Date().toISOString().slice(0,10)}.json`),v("Your data export has downloaded")}catch(t){v(t.message||"Export failed")}finally{B(e,!1)}}function jt(){let e=A.overview;if(!e)return;let t=o("#setDeleteBlock");t.innerHTML=`
    <div style="${Z}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${z(e.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${me}"></div>
      ${e.user.hasPassword?`<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${me}"></div>`:""}
      ${e.security.twoFactorEnabled?'<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`,o("#btnCancelDelete").onclick=()=>{t.innerHTML='<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>',o("#btnStartDelete").onclick=jt},o("#btnConfirmDelete").onclick=async()=>{let i=o("#btnConfirmDelete");B(i,!0,"Deleting\u2026");let s=await O("DELETE","/api/account",{confirmEmail:(o("#setDelEmail")?.value||"").trim(),password:o("#setDelPass")?.value||void 0,code:(o("#setDel2fa")?.value||"").trim()||void 0});if(B(i,!1),!s.ok)return v(Y(s,"Could not delete the account"));ct(),v("Your account has been deleted"),setTimeout(()=>{try{localStorage.clear(),sessionStorage.clear()}catch{}window.location.replace("/")},1200)}}function ut(){ge(),Ye(),Nt()}function ct(){A.timer&&clearInterval(A.timer),A.timer=null}function Oi(){ct(),A.timer=setInterval(()=>{if(!document.getElementById("setSectionProfile"))return ct();document.hidden||(ge(),Ye(),A.wsId&&ke())},pi)}function Ft(e){pt("settings"),e.innerHTML=ui();let t=s=>{let n=document.getElementById(s);n&&n.scrollIntoView({behavior:"auto",block:"start"})};M(".settings-subnav-aside .settings-nav-btn").forEach(s=>{s.onclick=()=>{if(s.dataset.navTab)return window.appShell.navigate(s.dataset.navTab);M(".settings-subnav-aside .settings-nav-btn").forEach(n=>n.classList.remove("active")),s.classList.add("active"),t(s.dataset.target)}}),M("#settingsMobileTabs .settings-m-tab").forEach(s=>{s.onclick=()=>{M("#settingsMobileTabs .settings-m-tab").forEach(n=>n.classList.remove("active")),s.classList.add("active"),t(s.dataset.target)}});let i=document.getElementById("appMainPane");if(i){let s=M(".settings-content-section[id]");i.onscroll=()=>{let n=i.scrollTop+140,l=null;s.forEach(r=>{r.offsetTop<=n&&(l=r.id)}),l&&(M(".settings-subnav-aside .settings-nav-btn").forEach(r=>r.classList.toggle("active",r.dataset.target===l)),M("#settingsMobileTabs .settings-m-tab").forEach(r=>r.classList.toggle("active",r.dataset.target===l)))}}o("#btnSaveName").onclick=Si,o("#btnSaveLanguage").onclick=$i,o("#btnRevokeOthers").onclick=Pi,o("#btnExportAuditLogs").onclick=ji,o("#btnExportData").onclick=Fi,o("#btnStartDelete").onclick=jt,A.wsDetail=null,ut(),Oi()}async function Ot(e){e.innerHTML=`
    <div class="view-header">
      <div class="header-title-col">
        <h2>API Keys</h2>
        <p class="view-subtitle">Create and revoke developer keys scoped to your signed-in account (${z(b.appUser.email||"")}).</p>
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
  `;async function t(){let s=o("#apiKeysList"),n=j();if(!(!s||!n))try{let l=await fetch("/api/keys",{headers:{Authorization:"Bearer "+n}});if(l.status===401){te();return}let r=await l.json(),a=Array.isArray(r.keys)?r.keys:[];if(a.length===0){s.innerHTML='<div style="padding:12px 0;color:#64748b;">No API keys created yet.</div>';return}s.innerHTML=a.map(c=>{let d=c.keyId||c._id||c.id;return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #f1f5f9;">
            <div>
              <div style="font-weight:700;color:#0b132b;">${z(c.name||"API Key")}</div>
              <div style="font-size:12px;color:#64748b;">Prefix: <code>${z(c.prefix||"hea_live_")}...</code></div>
            </div>
            <button type="button" class="btn-revoke-key" data-id="${z(d)}" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Revoke</button>
          </div>
        `}).join(""),s.querySelectorAll(".btn-revoke-key").forEach(c=>{c.onclick=async()=>{let d=c.dataset.id;(await fetch("/api/keys/"+encodeURIComponent(d),{method:"DELETE",headers:{Authorization:"Bearer "+j()}})).ok?(v("API key revoked"),t()):v("Failed to revoke API key")}})}catch{s.innerHTML='<div style="color:#ef4444;">Unable to load API keys.</div>'}}let i=o("#btnGenerateApiKey");i&&(i.onclick=async()=>{let s=(o("#apiKeyNameInput")?.value||"").trim();if(!s){v("Enter a key name");return}let n=await fetch("/api/keys",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+j()},body:JSON.stringify({name:s})}),l=await n.json().catch(()=>({}));if(!n.ok){let a=l.error&&l.error.message||l.error||"Failed to generate API key";if(v(a),n.status===403){let c=o("#apiKeyRawReveal");c&&(c.style.display="block",c.style.background="#fffbeb",c.style.borderColor="#fde68a",c.style.color="#92400e",c.innerHTML=`${z(a)} <button type="button" onclick="if(typeof window.openCheckoutModal==='function') window.openCheckoutModal('pro');" style="margin-left:8px;padding:4px 10px;border:none;border-radius:6px;background:#0070f3;color:#fff;font-weight:700;cursor:pointer;">Upgrade</button>`)}return}let r=o("#apiKeyRawReveal");r&&l.rawKey&&(r.style.display="block",r.style.background="#ecfdf5",r.style.borderColor="#a7f3d0",r.style.color="#065f46",r.innerHTML=`<strong>Copy now (shown once):</strong> <code>${z(l.rawKey)}</code>`),o("#apiKeyNameInput")&&(o("#apiKeyNameInput").value=""),v("API Key generated"),t()}),t()}var pi,Bt,fi,Ut,gi,A,Y,ae,$e,Z,J,Je,me,ht=oe(()=>{ne();pi=3e4,Bt={auto:"Automatic (browser)",en:"English",ur:"\u0627\u0631\u062F\u0648 (Urdu)",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 (Arabic)"},fi=new Set(["ur","ar"]),Ut=["free","pro","business","agency","enterprise"],gi=[["links","Short links"],["qrCodes","QR codes"],["bioPages","Bio pages"],["customDomains","Custom domains"],["apiKeys","API keys"]],A={overview:null,sessions:[],workspaces:[],wsId:null,wsDetail:null,pendingSecret:null,timer:null};Y=(e,t)=>e.data&&(e.data.error?.message||e.data.error||e.data.message)||t;ae="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;",$e="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;",Z="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;",J="font-size:12px;color:#64748b;margin-top:6px;",Je="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;",me="width:100%;max-width:360px;"});async function qt(e){let t=[],i="all";function s(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function n(f){if(!f)return"";let g=new Date,p=new Date(f),m=Math.floor((g-p)/1e3);if(m<60)return"Just now";let C=Math.floor(m/60);if(C<60)return`${C}m ago`;let y=Math.floor(C/60);if(y<24)return`${y}h ago`;let k=Math.floor(y/24);return k<7?`${k}d ago`:p.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function l(){let f=t.filter(m=>m.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(m=>{m.textContent=f,m.style.display=f>0?"":"none"});let p=document.getElementById("notifCountBadge");p&&(p.textContent=f+" New",p.style.display=f>0?"":"none")}function r(){let f=document.getElementById("notifItemsList");if(!f)return;let g=t;if(i==="unread"?g=t.filter(p=>p.unread):i==="links"?g=t.filter(p=>p.category==="links"):i==="system"&&(g=t.filter(p=>p.category==="system"||p.category==="billing")),g.length===0){f.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon">\u{1F514}</div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}f.innerHTML=g.map(p=>`
      <div class="notif-item-card ${p.unread?"unread":""}" data-id="${p.id}">
        <div class="notif-item-icon-box" style="background:${p.iconBg};color:${p.iconColor};">
          ${p.icon}
        </div>
        <div class="notif-item-content">
          <div class="notif-item-header">
            <div style="display:flex;align-items:center;gap:6px;">
              <h4 class="notif-item-title">${p.title}</h4>
              ${p.unread?'<span class="notif-unread-dot" title="Unread"></span>':""}
            </div>
            <span class="notif-item-time">${p.time}</span>
          </div>
          <p class="notif-item-desc">${p.desc}</p>
          <div class="notif-item-footer">
            ${p.actionTab?`
              <button type="button" class="notif-item-cta-btn" data-tab="${p.actionTab}">
                ${p.actionLabel}
              </button>
            `:""}
            <button type="button" class="notif-dismiss-btn" data-dismiss="${p.id}" title="Remove notification" style="margin-left:auto;background:none;border:none;color:#94a3b8;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:4px;">
              \u2715 Dismiss
            </button>
          </div>
        </div>
      </div>
    `).join(""),f.querySelectorAll(".notif-item-cta-btn").forEach(p=>{p.onclick=()=>{let m=p.dataset.tab;m&&H(m)}}),f.querySelectorAll(".notif-dismiss-btn").forEach(p=>{p.onclick=async()=>{let m=p.dataset.dismiss;t=t.filter(y=>y.id!==m),l(),r(),v("Notification dismissed");let C=s();if(C)try{await fetch(`/api/notifications/${encodeURIComponent(m)}`,{method:"DELETE",headers:{Authorization:"Bearer "+C}})}catch{}}})}e.innerHTML=`
    <div class="notif-page-wrap card-3d-reveal">
      <div class="notif-header-card">
        <div class="notif-header-info">
          <div class="notif-bell-icon-large">\u{1F514}</div>
          <div>
            <div class="notif-title-row">
              <h2 class="notif-page-title">Notifications Center</h2>
              <span class="notif-count-badge" id="notifCountBadge" style="display:none;">0 New</span>
            </div>
            <p class="notif-page-sub">Track click milestones, system audits, and domain verifications in real-time</p>
          </div>
        </div>
        <div class="notif-header-actions">
          <button type="button" class="notif-action-btn primary" id="markAllReadBtn">
            \u2713 Mark all as read
          </button>
          <button type="button" class="notif-action-btn" id="clearAllNotifsBtn">
            \u{1F5D1} Clear all
          </button>
        </div>
      </div>

      <div class="notif-filter-bar">
        <button type="button" class="notif-filter-pill active" data-filter="all">All (0)</button>
        <button type="button" class="notif-filter-pill" data-filter="unread">Unread (0)</button>
        <button type="button" class="notif-filter-pill" data-filter="links">Links &amp; Clicks</button>
        <button type="button" class="notif-filter-pill" data-filter="system">Security &amp; System</button>
      </div>

      <div class="notif-list-container" id="notifItemsList">
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          Loading notifications...
        </div>
      </div>
    </div>
  `;let a=s();if(a)try{let f=await fetch("/api/notifications",{headers:{Authorization:"Bearer "+a}});if(f.ok){let g=await f.json();Array.isArray(g.notifications)&&(t=g.notifications.map(p=>{let m=p.type.includes("link"),C=p.type.includes("domain"),y=p.type.includes("payment");return{id:p.id,category:m?"links":"system",icon:m?"\u{1F525}":C?"\u{1F310}":y?"\u{1F451}":"\u{1F514}",iconBg:m?"#e0f2fe":C?"#dcfce7":y?"#fef3c7":"#f1f5f9",iconColor:m?"#0A6CFF":C?"#10b981":y?"#d97706":"#64748b",title:p.title,desc:p.body,time:n(p.createdAt),unread:!p.read,actionTab:p.link?p.link.replace(/^#/,""):"",actionLabel:p.link?"View Details \u2192":""}}))}}catch(f){console.warn("Notifications fetch error:",f)}r(),l();let c=e.querySelector('.notif-filter-pill[data-filter="all"]');c&&(c.textContent=`All (${t.length})`);let d=e.querySelector('.notif-filter-pill[data-filter="unread"]');d&&(d.textContent=`Unread (${t.filter(f=>f.unread).length})`);let u=document.getElementById("markAllReadBtn");u&&(u.onclick=async()=>{if(t.forEach(f=>{f.unread=!1}),l(),r(),d&&(d.textContent="Unread (0)"),v("All notifications marked as read"),a)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+a},body:JSON.stringify({all:!0})})}catch{}});let x=document.getElementById("clearAllNotifsBtn");x&&(x.onclick=async()=>{if(confirm("Clear all notifications?")){let f=t.map(g=>g.id);if(t=[],l(),r(),c&&(c.textContent="All (0)"),d&&(d.textContent="Unread (0)"),v("All notifications cleared"),a)for(let g of f)fetch(`/api/notifications/${encodeURIComponent(g)}`,{method:"DELETE",headers:{Authorization:"Bearer "+a}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(f=>{f.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(g=>g.classList.remove("active")),f.classList.add("active"),i=f.dataset.filter,r()}})}var Qt=oe(()=>{ne();de()});function qi(e){let t=(e||"").toLowerCase(),i=re();if(/title|catchy|headline|name|subject/i.test(t))return`\u{1F4A1} <b>High-Converting Title Recommendations:</b><br><br>
1. <b>Curiosity Hook:</b> "The 1 Growth Strategy Top Brands Use in 2026"<br>
2. <b>VIP &amp; Urgency:</b> "Exclusive Access: Claim Your 40% Limited Drop"<br>
3. <b>Direct Value:</b> "Free Creator Resource Hub: Everything You Need"<br>
4. <b>Action-Oriented:</b> "Get Started in 60 Seconds \u2014 Instant Setup"<br>
5. <b>Social Proof:</b> "Join 10,000+ Teams Using HEA Link Daily"<br><br>
<small style="color:#94a3b8;">\u2728 <b>Pro Tip:</b> Shorter titles with brackets like <i>[Free Resource]</i> achieve 31% higher click-through rates.</small>`;if(/utm|parameter|fb|facebook|ad|campaign|meta/i.test(t))return`\u{1F3AF} <b>Recommended UTM Setup for Meta &amp; Facebook Ads:</b><br><br>
<div style="background:rgba(0,0,0,0.35);padding:10px 14px;border-radius:10px;font-family:monospace;font-size:12px;line-height:1.7;border:1px solid rgba(56,189,248,0.3);color:#38bdf8;">
?utm_source=facebook<br>
&amp;utm_medium=paid_social<br>
&amp;utm_campaign=summer_promo_2026<br>
&amp;utm_content=feed_carousel_v1<br>
&amp;utm_term=ecommerce_buyers
</div><br>
<small style="color:#94a3b8;">\u2705 <b>Best Practice:</b> Always use lowercase snake_case for UTM tags to prevent duplicated campaign dimensions in Google Analytics 4 &amp; MongoDB.</small>`;if(/qr|scan|camera|code|print/i.test(t))return`\u{1F4F1} <b>How to Maximize Your QR Code Scans:</b><br><br>
1. <b>Clear Call to Action:</b> Never show a naked QR code. Always add an enticing prompt frame like <i>"Scan for 20% Off Menu"</i> or <i>"Scan to Connect WiFi"</i>.<br>
2. <b>High Contrast:</b> Always use a deep dark foreground on a bright light background (e.g. #090f22 on #ffffff). Inverted colors reduce scan rates on budget sensors.<br>
3. <b>Ideal Print Dimensions:</b> Minimum 2.5 \xD7 2.5 cm (1 \xD7 1 in) for tabletop menus, and 8 \xD7 8 cm for posters viewed from 2 meters away.<br>
4. <b>Dynamic Short Link:</b> By encoding a compact short link (e.g. <code>tinyurl.com/7xK9p2</code>), the QR pixel grid remains clean and scans 4\xD7 faster in low light!`;if(/bio|instagram|tiktok|profile|tree/i.test(t))return`\u{1F4C4} <b>Link-in-Bio High-Conversion Blueprint:</b><br><br>
1. <b>The Golden First 2 Slots:</b> 68% of total page clicks go to your first two links. Put your highest revenue driver or newsletter signup there.<br>
2. <b>Max 5 to 6 Links Total:</b> Giving visitors too many choices causes analysis paralysis and drops overall CTR by up to 25%.<br>
3. <b>Visual Badges &amp; Thumbnails:</b> Add clear icons (e.g. \u{1F6CD}\uFE0F Shop, \u{1F399}\uFE0F Podcast, \u{1F4C5} Book Call) to guide the eye in under 1 second.<br>
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let s=i.length,n=i.reduce((l,r)=>{let a=typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0;return l+a},0);return`\u{1F4CA} <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${s}</b><br>
\u2022 Total Recorded Clicks: <b>${n}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;">\u{1F4A1} <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`\u2728 <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, UTM templates, bio page tips, or click breakdowns!</small>`}function Vt(e){let t=re(),i=t.reduce((f,g)=>f+(parseInt(g.clicks,10)||0),0);i===0&&(i=24892),e.innerHTML=`
    <div class="assist-page-wrap card-3d-reveal">
      <!-- 1. Sticky Frosted Header (Hidden per user request) -->
      <div class="view-header assist-view-header" style="display:none !important;">
        <div class="header-title-col">
          <div style="display:flex;align-items:center;gap:10px;">
            <h2>HEA Assist AI Studio</h2>
            <span class="assist-core-badge">
              <span class="core-sparkle">\u2728</span> Neural v2.5
            </span>
          </div>
          <p class="view-subtitle" style="margin:4px 0 0;font-size:13.5px;color:#64748b;">
            Intelligent link generation, UTM campaign design, vector QR optimization and real-time audience telemetry.
          </p>
        </div>
        <div class="header-actions-col" style="display:flex;align-items:center;gap:12px;">
          <div class="assist-status-pill">
            <span class="status-pulse-dot"></span>
            <span>Model Online \xB7 42ms</span>
          </div>
          <button type="button" class="assist-reset-btn" id="assistResetBtn" title="Reset chat session">
            <span>\u{1F504}</span> Clear Chat
          </button>
        </div>
      </div>

      <!-- 2. Bento 2-Column AI Grid -->
      <div class="assist-grid-row">
        <!-- LEFT / CENTER: Interactive AI Conversation Studio -->
        <div class="assist-chat-card bento-card">
          <!-- Mascot Agent Welcome Header -->
          <div class="assist-agent-banner" style="display:flex;align-items:center;width:100%;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="agent-avatar-glow">
                <div class="agent-avatar-inner">\u2728</div>
              </div>
              <div class="agent-meta">
                <div class="agent-name">HEA Neural Assistant <span class="agent-badge">Pro Active \u{1F451}</span></div>
                <div class="agent-prompt-lead">What would you like to build or optimize across your links today?</div>
              </div>
            </div>
            <button type="button" class="assist-reset-btn" id="assistResetBtn" title="Reset chat session" style="margin-left:auto;padding:6px 14px;border-radius:10px;font-size:12px;display:inline-flex;align-items:center;gap:6px;background:#f1f5f9;border:1px solid #cbd5e1;cursor:pointer;font-weight:600;color:#0b132b;white-space:nowrap;">
              <span>\u{1F504}</span> Clear Chat
            </button>
          </div>

          <!-- Quick Starter Prompt Chips Carousel -->
          <div class="assist-prompts-scroll">
            <button type="button" class="assist-chip" data-prompt="Suggest 5 high-converting headlines for my links">
              <span>\u{1F4A1}</span> Catchy Titles
            </button>
            <button type="button" class="assist-chip" data-prompt="Build Meta &amp; Facebook Ads UTM tracking parameters">
              <span>\u{1F3AF}</span> Meta UTMs
            </button>
            <button type="button" class="assist-chip" data-prompt="How do I maximize QR code scans on physical print?">
              <span>\u25A6</span> QR Tips
            </button>
            <button type="button" class="assist-chip" data-prompt="What is the highest-converting layout for my Bio Page?">
              <span>\u{1F4C4}</span> Bio Blueprint
            </button>
            <button type="button" class="assist-chip" data-prompt="Analyze my workspace performance and click velocity">
              <span>\u{1F4CA}</span> Click Insights
            </button>
            <button type="button" class="assist-chip" data-prompt="Generate 3 branded custom slug ideas for my campaign">
              <span>\u26A1</span> Custom Slugs
            </button>
          </div>

          <!-- Chat Stream Log -->
          <div class="assist-messages-feed" id="assistPageLog" data-lenis-prevent="true">
            <!-- Initial Welcome Message from AI -->
            <div class="assist-msg ai">
              <div class="msg-avatar">\u2728</div>
              <div class="msg-body">
                <div class="msg-text">
                  Hello <b>${(b.appUser.name||"Fury").split(" ")[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
                  <br><br>
                  I can assist you with:
                  <ul style="margin:8px 0 8px 18px;padding:0;line-height:1.6;">
                    <li><b>Short Links:</b> Generate brandable, high-trust slugs with 1 click</li>
                    <li><b>Campaigns:</b> Architect bulletproof UTM parameters for Meta, Google &amp; TikTok</li>
                    <li><b>QR Codes:</b> Optimize vector QR styling for physical packaging and flyers</li>
                    <li><b>Analytics:</b> Analyze your live link telemetry and visitor conversions</li>
                  </ul>
                  Ask me any question below, or select one of the quick starter chips!
                </div>
                <div class="msg-time">Just now \xB7 Neural Core</div>
              </div>
            </div>
          </div>

          <!-- Floating Command Input Bar -->
          <form id="assistPageForm" class="assist-input-bar">
            <div class="input-glow-icon">\u2728</div>
            <input type="text" id="assistPageInput" class="assist-text-input" placeholder="Ask HEA Assist to optimize links, generate UTMs, or analyze clicks... (Enter to send)" autocomplete="off" required style="border:none !important;background:transparent !important;box-shadow:none !important;outline:none !important;border-radius:0 !important;padding:8px 6px !important;font-size:14px !important;color:#0b132b !important;height:auto !important;min-height:unset !important;margin:0 !important;flex:1 1 auto !important;">
            <div class="input-actions-grp">
              <span class="input-kbd-hint" style="background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-weight:700 !important;border:none !important;border-radius:8px !important;padding:4px 8px !important;font-size:11.5px !important;display:inline-flex !important;align-items:center !important;user-select:none !important;">\u21B5 Enter</span>
              <button type="submit" class="assist-send-btn header-primary-btn" id="assistPageSubmit" title="Send message" style="background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border-radius:99px !important;padding:8px 18px !important;border:none !important;font-weight:700 !important;font-size:13px !important;cursor:pointer !important;display:inline-flex !important;align-items:center !important;gap:4px !important;">
                <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">Send</span> \u2197
              </button>
            </div>
          </form>
        </div>

        <!-- RIGHT: AI Accelerators & Utilities Sidebar Bento -->
        <div class="assist-tools-col">
          <!-- Tool 1: AI Instant Slug Architect -->
          <div class="bento-card assist-tool-card">
            <div class="tool-card-header">
              <div class="tool-icon-bubble" style="background:rgba(10,108,255,0.1);color:#0A6CFF;">\u26A1</div>
              <div>
                <h4 class="tool-title">AI Slug Architect</h4>
                <div class="tool-sub">Instant branded back-halves</div>
              </div>
            </div>
            <div class="tool-body">
              <div class="tool-input-row" style="display:flex !important;align-items:center !important;gap:10px !important;margin-top:12px !important;width:100% !important;box-sizing:border-box !important;">
                <input type="text" id="quickSlugTopic" class="tool-text-input" placeholder="e.g. Summer Drop 40% Off" autocomplete="off" style="flex:1 1 auto !important;width:100% !important;height:42px !important;min-height:42px !important;padding:0 14px !important;background:#ffffff !important;border:1.5px solid #cbd5e1 !important;border-radius:12px !important;font-size:13.5px !important;font-family:inherit !important;color:#0b132b !important;outline:none !important;box-shadow:none !important;box-sizing:border-box !important;margin:0 !important;">
                <button type="button" class="header-primary-btn" id="btnGenSlugs" style="height:42px !important;min-height:42px !important;padding:0 18px !important;border-radius:12px !important;font-size:13px !important;font-weight:700 !important;white-space:nowrap !important;flex-shrink:0 !important;display:inline-flex !important;align-items:center !important;justify-content:center !important;background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border:none !important;cursor:pointer !important;margin:0 !important;box-sizing:border-box !important;">Generate</button>
              </div>
              <div id="quickSlugResults" class="slug-results-list" style="margin-top:12px;display:none;"></div>
            </div>
          </div>

          <!-- Tool 2: Workspace AI Telemetry -->
          <div class="bento-card assist-tool-card">
            <div class="tool-card-header">
              <div class="tool-icon-bubble" style="background:rgba(16,185,129,0.1);color:#10b981;">\u{1F4CA}</div>
              <div>
                <h4 class="tool-title">Workspace AI Telemetry</h4>
                <div class="tool-sub">Real-time assets under AI supervision</div>
              </div>
            </div>
            <div class="tool-stat-list" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <div class="tool-stat-row">
                <span class="tool-stat-label">Active Monitored Links</span>
                <span class="tool-stat-val">${t.length}</span>
              </div>
              <div class="tool-stat-row">
                <span class="tool-stat-label">Total Clicks Evaluated</span>
                <span class="tool-stat-val" style="color:#0A6CFF;font-weight:700;">${i.toLocaleString()}</span>
              </div>
              <div class="tool-stat-row">
                <span class="tool-stat-label">Top Traffic Segment</span>
                <span class="tool-stat-val" style="color:#10b981;font-weight:700;">Direct &amp; Social</span>
              </div>
              <div class="tool-stat-row">
                <span class="tool-stat-label">AI Health Score</span>
                <span class="tool-stat-val" style="color:#00c8ff;font-weight:700;">99.4%</span>
              </div>
            </div>
          </div>

          <!-- Tool 3: AI Preset Prompts Library -->
          <div class="bento-card assist-tool-card">
            <div class="tool-card-header">
              <div class="tool-icon-bubble" style="background:rgba(121,40,202,0.1);color:#7928ca;">\u{1F4DA}</div>
              <div>
                <h4 class="tool-title">Prompt Templates</h4>
                <div class="tool-sub">1-Click high-converting questions</div>
              </div>
            </div>
            <div class="preset-prompts-list" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <button type="button" class="preset-prompt-btn" data-preset="Suggest 3 psychological hooks to increase short link CTR by 2x">
                <span>\u{1F9E0}</span> 3 Psychological Hooks for 2x CTR
              </button>
              <button type="button" class="preset-prompt-btn" data-preset="What UTM tags should I use for an influencer Instagram Story campaign?">
                <span>\u{1F4F8}</span> Influencer Story UTM Blueprint
              </button>
              <button type="button" class="preset-prompt-btn" data-preset="How can I design a QR code that scans instantly in dim lighting?">
                <span>\u{1F319}</span> High-Contrast Dim-Light QR Setup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;let s=o("#assistPageForm"),n=o("#assistPageInput"),l=o("#assistPageLog"),r=o("#assistResetBtn"),a=()=>{l&&(l.scrollTop=l.scrollHeight)};function c(f){if(!f||!l)return;let g=document.createElement("div");g.className="assist-msg user",g.innerHTML=`
      <div class="msg-avatar">${(b.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${f.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,l.appendChild(g),a();let p=document.createElement("div");p.className="assist-msg ai is-typing",p.innerHTML=`
      <div class="msg-avatar">\u2728</div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,l.appendChild(p),a(),setTimeout(()=>{p.parentNode&&p.parentNode.removeChild(p);let m=qi(f),C=document.createElement("div");C.className="assist-msg ai",C.innerHTML=`
        <div class="msg-avatar">\u2728</div>
        <div class="msg-body">
          <div class="msg-text">${m}</div>
          <div class="msg-time">Just now \xB7 Neural Core v2.5</div>
        </div>
      `,l.appendChild(C),a()},420)}s&&n&&(s.onsubmit=f=>{f.preventDefault();let g=n.value.trim();g&&(n.value="",c(g))}),M(".assist-chip").forEach(f=>{f.onclick=()=>{let g=f.dataset.prompt;g&&c(g)}}),M(".preset-prompt-btn").forEach(f=>{f.onclick=()=>{let g=f.dataset.preset;g&&c(g)}}),r&&l&&(r.onclick=()=>{l.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar">\u2728</div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,v("Chat session cleared")});let d=o("#btnGenSlugs"),u=o("#quickSlugTopic"),x=o("#quickSlugResults");d&&u&&x&&(d.onclick=async()=>{let f=u.value.trim();if(!f){v("Please enter a topic, URL, or campaign keyword");return}d.disabled=!0,d.textContent="Generating...",x.innerHTML='<div style="font-size:12px;color:#64748b;padding:8px 0;">\u2728 Generating smart slugs with AI...</div>',x.style.display="block";try{let g=/^https?:\/\//i.test(f),p=g?f:`https://example.com/${encodeURIComponent(f.toLowerCase().replace(/\s+/g,"-"))}`,m=j(),C=await fetch("/api/ai/slugs",{method:"POST",headers:{"Content-Type":"application/json",...m?{Authorization:"Bearer "+m}:{}},body:JSON.stringify({url:p,title:g?void 0:f,tone:"catchy"})}),y=await C.json();if(!C.ok){v(y.error||"Failed to generate slugs"),x.innerHTML=`<div style="font-size:12px;color:#ef4444;padding:8px 0;">\u26A0\uFE0F ${y.error||"Failed to generate"}</div>`;return}let k=y.candidates||[];if(!k.length){x.innerHTML='<div style="font-size:12px;color:#64748b;">No slugs could be generated.</div>';return}x.innerHTML=k.map(L=>`
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:12.5px;">
            <div>
              <code style="color:#0A6CFF;font-weight:700;">healink.store/${L.slug}</code>
              <div style="font-size:11px;color:#64748b;">${L.rationale||"High CTR slug"}</div>
            </div>
            <button type="button" class="header-primary-btn" style="height:28px;padding:0 10px;font-size:11px;" onclick="window.appShell.openCreateModal('link'); setTimeout(() => { const inp = document.querySelector('#customSlug'); if (inp) inp.value = '${L.slug}'; }, 100);">
              Use \u26A1
            </button>
          </div>
        `).join("")}catch{v("Network error while generating slugs"),x.innerHTML='<div style="font-size:12px;color:#ef4444;">Network error</div>'}finally{d.disabled=!1,d.textContent="Generate Slugs \u26A1"}})}function Gt(){let e=o("#drawerChatForm"),t=o("#drawerChatInput"),i=o("#drawerChatLog");if(!e||!t||!i)return;let s=()=>{let a=i.closest(".drawer-body")||i;a.scrollTop=a.scrollHeight,i.scrollTop=i.scrollHeight},n=i.closest(".drawer-body");n&&(n.setAttribute("data-lenis-prevent","true"),n.addEventListener("wheel",a=>a.stopPropagation(),{passive:!0}));let l=o("#appSidebar");l&&(l.setAttribute("data-lenis-prevent","true"),l.addEventListener("wheel",a=>a.stopPropagation(),{passive:!0}));async function r(a){if(!a)return;let c=document.createElement("div");c.className="drawer-chat-bubble user",c.textContent=a,i.appendChild(c);let d=document.createElement("div");d.className="drawer-chat-bubble ai",d.innerHTML='<span style="opacity:0.7">\u2728 Thinking with HEA Assist...</span>',i.appendChild(d),s(),t.value="";try{let u=j(),x=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...u?{Authorization:"Bearer "+u}:{}},body:JSON.stringify({message:a,conversationId:window.__assistConvId||void 0,stream:!1})}),f=await x.json();if(!x.ok){d.innerHTML=`<span style="color:#ef4444;">\u26A0\uFE0F ${f.error||"Failed to communicate with HEA Assist."}</span>`,s();return}f.conversationId&&(window.__assistConvId=f.conversationId);let g=(f.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(d.innerHTML=g,f.pendingAction){let p=f.pendingAction,m=document.createElement("div");m.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",m.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;">\u26A1 Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${p.summary}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${p.actionId}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${p.actionId}">\u2715 Cancel</button>
          </div>
        `,d.appendChild(m);let C=m.querySelector(`#btnConf_${p.actionId}`),y=m.querySelector(`#btnCanc_${p.actionId}`);C.onclick=async()=>{C.disabled=!0,C.textContent="Executing...";try{let k=await fetch(`/api/assist/actions/${p.actionId}/confirm`,{method:"POST",headers:{...u?{Authorization:"Bearer "+u}:{}}}),L=await k.json();k.ok?(m.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;">\u2705 Confirmed: ${L.summary}</div>`,Ke()):m.innerHTML=`<div style="color:#ef4444;font-size:12px;">\u26A0\uFE0F ${L.error||"Failed"}</div>`}catch(k){m.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${k.message}</div>`}},y.onclick=async()=>{y.disabled=!0;try{await fetch(`/api/assist/actions/${p.actionId}/cancel`,{method:"POST",headers:{...u?{Authorization:"Bearer "+u}:{}}}),m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}s()}catch(u){d.innerHTML=`<span style="color:#ef4444;">Network error: ${u.message}</span>`,s()}}e.onsubmit=a=>{a.preventDefault();let c=t.value.trim();c&&r(c)},M(".drawer-chip-btn").forEach(a=>{a.onclick=()=>{let c=a.getAttribute("data-prompt")||a.textContent.trim();r(c)}})}var Wt=oe(()=>{ne();de()});function Ke(){return H(b.activeTab||"home")}function H(e,t){if(!Ae()){document.body.classList.remove("app-mode");let c=o("#appShell");c&&(c.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let i=o("#appShell");i&&(i.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),b.activeTab=e;try{pt(e)}catch(c){console.warn("Error in updateDrawerForTab:",c)}M("#sidebarNav .sidebar-nav-item").forEach(c=>{c.classList.toggle("active",c.dataset.tab===e)}),M(".mobile-tab-item[data-tab]").forEach(c=>{let d=c.dataset.tab,u=d===e||d==="home"&&(e==="dashboard"||e==="app")||d==="links"&&e==="create-link"||d==="qr"&&e==="qr-detail";c.classList.toggle("active",u)});let s=o("#appSidebar")||o(".app-sidebar");s&&s.classList.remove("mobile-open","open");let n=o("#sidebarBackdrop");n&&(n.hidden=!0);let l=o("#topbarTitle"),r=o("#topbarSubtitle");if(l){let c={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",campaigns:"Campaigns",domains:"Custom Domains","custom-domains":"Custom Domains",integrations:"Integrations",settings:"Settings",keys:"API Keys",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};l.textContent=c[e]||"Dashboard"}r&&(e==="notifications"?(r.textContent="Stay updated with link clicks, domain verifications, and system alerts",r.style.display="block"):e==="home"?(r.textContent="Track, manage and grow your links",r.style.display="block"):r.style.display="none");let a=o("#appMainPane");if(a){a.scrollTop=0;try{switch(e){case"home":Ve(a);break;case"create-link":vt(a);break;case"links":et(a),Xe().then(()=>{b.activeTab==="links"&&et(a)}).catch(()=>{});break;case"qr":De(a),Xe().then(()=>Yt()).then(()=>{b.activeTab==="qr"&&De(a)}).catch(()=>{});break;case"qr-detail":St(a,t||b.activeQrId);break;case"pages":Be(a),Kt().then(()=>{b.activeTab==="pages"&&Be(a)}).catch(()=>{});break;case"analytics":Lt(a);break;case"campaigns":At(a);break;case"domains":!window.isUserPro||!window.isUserPro()?Xt(a,"Custom Branded Domains","Free plan does not include custom domains. Connect your own brand URL (e.g. brand.link/drop) to increase trust and clicks by 2x. Upgrade to Pro!"):Et(a);break;case"integrations":Mt(a);break;case"settings":Ft(a);break;case"keys":Ot(a);break;case"notifications":qt(a);break;case"assist":Vt(a);break;default:Ve(a)}}catch(c){console.error("Error rendering dashboard view:",e,c);try{Ve(a)}catch{}}try{Zt()}catch{}e==="settings"?a&&(a.classList.remove("page-switching"),a.style.opacity="1",a.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&a?(a.classList.remove("page-switching"),a.offsetWidth,a.classList.add("page-switching"),setTimeout(()=>{a.classList.remove("page-switching"),a.style.opacity="1",a.style.transform="none"},250)):a&&(a.style.opacity="1",a.style.transform="none"),a&&!a._hasScrollShadowListener&&(a._hasScrollShadowListener=!0,a.addEventListener("scroll",()=>{let c=a.scrollTop>8,d=a.querySelector(".view-header");d&&d.classList.toggle("has-scroll-shadow",c)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let c=(window.scrollY||window.pageYOffset||0)>8,d=document.querySelector(".app-topbar");d&&d.classList.toggle("has-scroll-shadow",c)},{passive:!0}))}}function mt(){let e=o("#appSidebar")||o(".app-sidebar"),t=o("#sidebarToggleBtn"),i=o("#sidebarBackdrop");function s(h){if(!e)return;let S=typeof h=="boolean"?h:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",S),e.classList.toggle("open",S),i&&(i.hidden=!S)}i&&(i.onclick=()=>s(!1)),t&&e&&(t.onclick=h=>{h.stopPropagation(),s()},document.addEventListener("click",h=>{e.classList.contains("mobile-open")&&!e.contains(h.target)&&h.target!==t&&s(!1)}));let n=o("#mobileTabCreateBtn");n&&(n.onclick=()=>{s(!1),_e()});let l=o("#mobileTabMoreBtn");l&&(l.onclick=()=>{s()}),M(".mobile-tab-item[data-tab]").forEach(h=>{h.onclick=S=>{S.preventDefault(),s(!1);let E=h.dataset.tab;M(".mobile-tab-item").forEach(I=>I.classList.remove("active")),h.classList.add("active"),location.hash=E==="home"?"#dashboard":"#"+E,H(E)}}),M("#sidebarNav .sidebar-nav-item").forEach(h=>{h.onclick=S=>{S.preventDefault(),e&&e.classList.remove("open");let E=h.dataset.tab;if(E==="assist"){let I=o("#appAssistDrawer");I&&(I.hidden=!0)}location.hash=E==="home"?"#dashboard":"#"+E,H(E)}});let r=o("#sidebarCollapseBtn");r&&e&&(r.onclick=h=>{h&&h.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let S=e.classList.contains("expanded");r.textContent=S?"\u2039":"\u203A",r.title=S?"Collapse sidebar":"Expand sidebar"});let a=o("#sidebarCreateBtn");a&&(a.onclick=_e);let c=o("#whatModalClose");c&&(c.onclick=ce);let d=o("#whatModal");d&&(d.onclick=h=>{h.target===d&&ce()});let u=o("#optCreateLink");u&&(u.onclick=()=>{ce(),location.hash="#create-link",H("create-link")});let x=o("#optCreateQR");x&&(x.onclick=()=>{ce(),location.hash="#qr",H("qr")});let f=o("#optCreatePage");f&&(f.onclick=()=>{ce(),location.hash="#pages",H("pages")}),window.addEventListener("keydown",h=>{h.target.tagName==="INPUT"||h.target.tagName==="TEXTAREA"||d&&!d.hidden&&((h.key==="l"||h.key==="L")&&(ce(),location.hash="#create-link",H("create-link")),(h.key==="q"||h.key==="Q")&&(ce(),location.hash="#qr",H("qr")))});let g=o("#topbarNotifBtn");g&&(g.onclick=h=>{h.preventDefault(),location.hash="#notifications",H("notifications")});let p=o("#assistToggleBtn"),m=o("#appAssistDrawer"),C=o("#drawerCloseBtn");if(p&&m&&(p.onclick=()=>{if(b.activeTab==="settings"){let h=o("#drawerAiContent"),S=o("#drawerSettingsContent"),E=o("#drawerChatForm"),I=o("#drawerTitle");window.innerWidth<=768?m.hidden=!m.hidden:h&&h.hidden?(h.hidden=!1,E&&(E.style.display=""),S&&(S.hidden=!0),I&&(I.innerHTML="<span>\u2728</span> HEA Assist")):(h&&(h.hidden=!0),E&&(E.style.display="none"),S&&(S.hidden=!1),I&&(I.innerHTML="<span>\u2699\uFE0F</span> Settings"))}else m.hidden=!m.hidden;!m.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),C&&m){let h=()=>{m.hidden=!0,document.body.style.overflow="";let S=document.querySelector("#sidebarAssistItem");S&&S.classList.remove("active-drawer")};C.onclick=h,C.ontouchstart=S=>{S.preventDefault(),h()},window.addEventListener("keydown",S=>{S.key==="Escape"&&m&&!m.hidden&&h()}),document.addEventListener("click",S=>{!m.hidden&&window.innerWidth<=768&&(m.contains(S.target)||p&&p.contains(S.target)||h())})}if(Gt(),M(".topbar-upgrade-btn").forEach(h=>{h.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),b.appUser.isPro){let h=o("#sidebarOrgName");h&&(h.innerHTML=`${(b.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),M(".topbar-upgrade-btn").forEach(S=>{S.innerHTML="\u{1F451} PRO Active",S.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let y=o("#sidebarLogoutBtn");y&&(y.onclick=async()=>{let h=j();try{await fetch("/api/auth/logout",{method:"POST",headers:h?{Authorization:"Bearer "+h}:{}})}catch{}Ne(),xt(null),v("Logged out successfully"),window.location.href="/"});let k=()=>{let h=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Ae()){h===""||h==="home"?window.location.replace("/"):h==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let S=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];if(!h||h==="home"||h==="app"||h==="login"||h==="signup"){location.hash="#dashboard";return}if(h==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(S.includes(h)){document.body.classList.add("app-mode");let E=o("#appShell");E&&(E.hidden=!1),H(h==="dashboard"||h==="app"?"home":h)}};window.addEventListener("hashchange",k);let L=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Ae()){L===""||L==="home"?window.location.replace("/"):L==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let $=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let w=o("#appShell");w&&(w.hidden=!1),ze(b.appUser),Jt().then(h=>{h&&Xe().catch(()=>{})});let T=null;try{T=sessionStorage.getItem("hea_pending_checkout"),T&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!L||L==="home"||L==="app"||L==="login"||L==="signup"||L==="checkout"?(location.hash="#dashboard",H("home")):$.includes(L)?H(L==="dashboard"?"home":L):(location.hash="#dashboard",H("home")),(L==="checkout"||T)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(T||"pro")},250)}var de=oe(()=>{ne();Ct();He();Ge();lt();zt();Pt();It();ht();Qt();Wt();Ue()});function bt(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:b.appUser&&(b.appUser.role==="admin"||!!b.appUser.isAdmin):!1}function ve(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",i="";for(let s=0;s<e;s++)i+=t.charAt(Math.floor(Math.random()*t.length));return i}function Ne(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}b.cachedLinks=[],b.cachedBios=[],b.appUser.name="",b.appUser.email="",b.appUser.isPro=!1,b.appUser.isAdmin=!1,b.appUser.plan="Free"}function ei(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let s=JSON.parse(atob(i));return!!(!s||s.exp&&Date.now()>=s.exp*1e3)}catch{return!0}}function Qi(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";return JSON.parse(atob(i))}catch{return null}}function te(){Ne(),window.location.replace("/#login")}function Ae(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||ei(i)?(Ne(),!1):(ze(t),!0)}catch{return Ne(),!1}}function ze(e){if(!e)return;let t=(b.appUser.email||"").toLowerCase().trim(),i=(e.email||"").toLowerCase().trim();if(i&&t&&t!==i){b.cachedLinks=[],b.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(b.appUser.name=e.name),e.email&&(b.appUser.email=e.email.toLowerCase().trim()),e.city&&(b.appUser.city=e.city),e.isp&&(b.appUser.isp=e.isp),e.email&&bt(e.email)?(b.appUser.isPro=!0,b.appUser.isAdmin=!0,b.appUser.plan="Unlimited"):e.isPro?(b.appUser.isPro=!0,b.appUser.isAdmin=!!e.isAdmin,b.appUser.plan=e.plan||"Core PRO"):(b.appUser.isPro=!1,b.appUser.isAdmin=!!e.isAdmin,b.appUser.plan=e.plan||"Free");let s=b.appUser.name||"Account",n=o("#sidebarUserName");n&&(n.textContent=s);let l=o("#sidebarUserEmail");l&&(l.textContent=b.appUser.email||"");let r=o("#topbarAvatar");if(r){let x=s.split(" ").map(f=>f[0]).join("").slice(0,2).toUpperCase()||"HA";r.textContent=x,r.title=s}let a=o("#sidebarAvatar");if(a){let x=s.split(" ").map(g=>g[0]).join("").slice(0,2).toUpperCase()||"HA";a.textContent=x,a.setAttribute("data-tooltip",`${s} \xB7 ${b.appUser.email||""}`);let f=o("#sidebarUserLink");f&&f.setAttribute("data-tooltip",`${s} \xB7 ${b.appUser.email||""}`)}let c=o("#sidebarUserOrg");if(c){let x=s.split(" ")[0],f=b.appUser.email&&bt(b.appUser.email),g=f?"UNLIMITED VIP":b.appUser.isPro?"PRO":"FREE",p=f?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";c.innerHTML=`${x}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${p}">${g}</span>`}let d=o("#homeGreetingUser");d&&(d.textContent=`Hi ${s.split(" ")[0]},`);let u=o("#topbarProBadge");u&&(b.appUser.isPro?(u.innerHTML=`<span>\u{1F451}</span> ${b.appUser.plan||"Pro Active"}`,u.style.background="",u.style.color="",u.style.borderColor=""):(u.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",u.style.background="linear-gradient(135deg, #0070f3, #0050d0)",u.style.color="#ffffff",u.style.borderColor="transparent",u.onclick=()=>window.openCheckoutModal&&window.openCheckoutModal("pro"),u.style.cursor="pointer"));try{let x=Date.now();if(!window.__heaNotifSyncAt||x-window.__heaNotifSyncAt>3e4){let g=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");g&&(window.__heaNotifSyncAt=x,fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+g}}).then(p=>p.json()).then(p=>{p&&typeof p.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(C=>{C.textContent=p.unreadCount,C.style.display=p.unreadCount>0?"":"none"})}).catch(()=>{}))}}catch{}}function Ee(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function Ce(e){if(!e||typeof e!="object")return null;let t=window.location.origin,i={...e};i.id=i._id||i.id||"lnk_"+Date.now(),i.title=Ee(i.title,"Untitled Link"),i.slug=Ee(i.slug,ve(6)),i.dest=Ee(i.dest,""),i.url=Ee(i.url,""),i.realShort=Ee(i.realShort,""),i.tag=Ee(i.tag,"Website"),!i.dest&&i.url&&(i.dest=i.url);let s=t+"/"+i.slug;if((!i.realShort||i.realShort===i.dest||i.realShort.includes("da.gd")||i.realShort.includes("tinyurl.com")||i.realShort.includes("is.gd")||i.realShort.length>60)&&(i.realShort=s),(!i.url||i.url===i.dest||i.url.length>60)&&(i.url=s),Array.isArray(i.clicks))i.clicks=i.clicks.length;else if(i.clicks&&typeof i.clicks=="object")i.clicks=Object.keys(i.clicks).length;else if(typeof i.clicks!="number"){let n=parseInt(i.clicks,10);i.clicks=isNaN(n)?0:n}if(typeof i.scans!="number"){let n=parseInt(i.scans,10);i.scans=isNaN(n)?0:n}return i}function re(){return b.cachedLinks}function j(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function Jt(){try{let e=j();if(!e||ei(e))return te(),!1;let t=Qi(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let s=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(s.status===401||s.status===404)return te(),!1;if(s.ok){let n=await s.json();if(n&&n.token){let l=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),a={...l?JSON.parse(l):{},...n.user||{},isVerified:!0,token:n.token};localStorage.setItem("hea_session",JSON.stringify(a)),sessionStorage.setItem("hea_session",JSON.stringify(a)),localStorage.setItem("hea_token",n.token),sessionStorage.setItem("hea_token",n.token),ze(a)}}return!0}catch{return!0}}async function Xe(){try{let e=j();if(!e)return b.cachedLinks=[],b.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return te(),b.cachedLinks;if(!t.ok)return b.cachedLinks;let i=await t.json();return i&&Array.isArray(i.links)&&(b.cachedLinks=i.links.map(Ce).filter(Boolean)),b.cachedLinks}catch{return b.cachedLinks}}async function Yt(){try{localStorage.removeItem("hea_qrs");let e=j();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){te();return}if(!t.ok)return;await t.json()}catch{}}async function Kt(){try{localStorage.removeItem("hea_bios");let e=j();if(!e){b.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){te();return}if(!t.ok)return;let i=await t.json();if(i&&Array.isArray(i.bios)){let s=window.location.origin;b.cachedBios=i.bios.map(n=>({...n,id:n._id||n.id||n.slug,url:n.url||`${s}/m/${n.slug}`}))}}catch{}}function rt(){return Array.isArray(b.cachedBios)?b.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function ti(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=j();if(!t){te();return}let i=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(i.status===401){te();return}if(!i.ok){let n=await i.json().catch(()=>({}));v(n.error||"Failed to delete bio page");return}b.cachedBios=b.cachedBios.filter(n=>n&&n.slug!==e),v("Page deleted successfully");let s=document.getElementById("appMainPane");s&&Be(s,"list")}catch(t){console.error(t),v("Unable to delete bio page")}}async function ii(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let i=j();i&&e&&await fetch("/api/qrs/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),b.cachedLinks=b.cachedLinks.filter(n=>n.id!==e&&n._id!==e&&n.slug!==t),v("QR Code deleted successfully");let s=document.getElementById("appMainPane");s&&De(s)}catch(i){console.error(i)}}function Xt(e,t,i){e.innerHTML=`

    <div class="pro-locked-screen" style="text-align:center;padding:60px 32px;max-width:560px;margin:40px auto;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:24px;box-shadow:0 20px 45px rgba(0,70,200,0.08);">

      <div style="width:76px;height:76px;border-radius:22px;background:#eff6ff;border:1.5px solid #bfdbfe;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;font-size:36px;box-shadow:0 8px 24px rgba(0,112,243,0.12);">

        \u{1F512}

      </div>

      <span class="pill" style="background:#eff6ff;color:#0070f3;border:1px solid #bfdbfe;padding:5px 16px;border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">EXCLUSIVE PRO FEATURE</span>

      <h2 style="font-size:26px;font-weight:800;color:#0070f3;margin:16px 0 10px;">${t} is locked</h2>

      <p style="color:#334155;font-size:14px;line-height:1.6;margin-bottom:28px;">

        ${i}

      </p>

      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">

        <button type="button" class="btn" style="width:100%;max-width:320px;background:linear-gradient(135deg, #0050d0, #0070f3);color:#ffffff;font-weight:800;font-size:15.5px;padding:14px 32px;border-radius:99px;cursor:pointer;border:none;box-shadow:0 8px 24px rgba(0,112,243,0.35);transition:all 0.2s ease;display:inline-flex;align-items:center;justify-content:center;gap:8px;" onclick="window.openCheckoutModal('pro')">

          \u26A1 Upgrade to Pro Now

        </button>

        <button type="button" class="btn ghost" style="font-size:14px;padding:12px 22px;border-radius:12px;cursor:pointer;background:#f1f5f9;border:1.5px solid #cbd5e1;color:#0b132b;font-weight:700;" onclick="window.appShell.navigate('home')">

          \u2190 Back to Dashboard

        </button>

      </div>

    </div>

  `}function Zt(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,s=e.querySelector(".view-header"),n=document.querySelector(".dashboard-ambient-orbs"),l=()=>{let x=e.scrollTop;if(s&&(x>18?s.classList.add("is-scrolled"):s.classList.remove("is-scrolled")),n&&!t&&!i){let f=n.querySelector(".orb-1"),g=n.querySelector(".orb-2"),p=n.querySelector(".orb-3");f&&(f.style.transform="translate3d(0, "+x*-.09+"px, 0)"),g&&(g.style.transform="translate3d(0, "+x*.07+"px, 0)"),p&&(p.style.transform="translate3d(0, "+x*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=l,e.addEventListener("scroll",l,{passive:!0}),l();let r=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),a=Array.from(e.querySelectorAll(r));if(!t&&"IntersectionObserver"in window){let x=new IntersectionObserver(f=>{f.forEach(g=>{g.isIntersecting&&(g.target.classList.add("is-revealed"),x.unobserve(g.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});a.forEach(f=>{f.classList.remove("card-3d-reveal"),f.classList.add("is-revealed")})}else a.forEach(x=>x.classList.add("is-revealed"));!i&&!t&&a.forEach(x=>{x.classList.add("card-3d-tilt")});let c=e.querySelectorAll(".stat-gauge-bar");c.length>0&&!t&&setTimeout(()=>{c.forEach(x=>{let f=x.style.getPropertyValue("--gauge-height")||"60%";x.style.height=f})},200);let d=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));d.length>0&&!t&&d.forEach(x=>{let f=x.dataset.countUp||x.textContent.trim().replace(/[^0-9.]/g,""),g=parseFloat(f);if(isNaN(g)||g<=0)return;let p=850,m=performance.now(),C=y=>{let k=y-m,L=Math.min(k/p,1),$=L===1?1:1-Math.pow(2,-10*L),w=Math.floor($*g);x.textContent=w.toLocaleString(),L<1?requestAnimationFrame(C):x.textContent=g.toLocaleString()};requestAnimationFrame(C)}),e.querySelectorAll(".dash-white-card").forEach(x=>{let f=x.querySelector('div[style*="rgba(56,189,248"]');if(f&&!x.querySelector(".empty-state-shadow")){x.classList.add("empty-state-container"),f.classList.add("empty-state-floating-card");let g=document.createElement("div");g.className="empty-state-shadow",f.parentNode.insertBefore(g,f.nextSibling)}})}function fe(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let i=Math.abs(t),s=t<0?"-":"";return i<1e3?s+String(Math.round(t)):i<1e6?`${s}${(i/1e3).toFixed(1).replace(/\.0$/,"")}K`:i<1e9?`${s}${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${s}${(i/1e9).toFixed(1).replace(/\.0$/,"")}B`}function at(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function he(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function _e(){let e=o("#whatModal");e&&(e.hidden=!1)}function ce(){let e=o("#whatModal");e&&(e.hidden=!0)}function v(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:99999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;",t.classList.add("show"),clearTimeout(v._t),v._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Le(e){let t=()=>v("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()});else{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()}}async function oi(){let e=o("#setDisplayName")?.value.trim();if(e){let t=j();if(!t){te();return}try{let i=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!i.ok){let c=await i.json().catch(()=>({}));v(c.error||"Failed to update display name");return}b.appUser.name=e;let s=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),l={...s?JSON.parse(s):{},name:e,email:b.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(l)),sessionStorage.setItem("hea_session",JSON.stringify(l));let r=o("#sidebarUserName");r&&(r.textContent=e);let a=o("#topbarAvatar");a&&(a.textContent=e.split(" ").map(c=>c[0]).join("").slice(0,2).toUpperCase()||"HA"),v("Display name updated: "+e)}catch{v("Unable to reach server to update display name")}}}async function ni(e,t){b.cachedLinks=b.cachedLinks.filter(i=>i.id!==e&&i._id!==e&&i.slug!==t);try{let i=j();i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}})}catch{}v("Link deleted from database"),H("links")}function We(){let e=re(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(l=>{let r=typeof l.clicks=="number"?l.clicks:Array.isArray(l.clicks)?l.clicks.length:0,a=typeof l.scans=="number"?l.scans:parseInt(l.scans,10)||0,c=l.dest||l.url||"";t+=`"${l.slug}","${(l.title||"").replace(/"/g,'""')}","${c.replace(/"/g,'""')}",${r},${a},"${l.createdAt||""}"
`});let i=new Blob([t],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(i),n=document.createElement("a");n.href=s,n.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(n),n.click(),document.body.removeChild(n),v("Analytics CSV report downloaded!")}function z(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ie(e="Core PRO"){b.appUser.isPro=!0,b.appUser.plan=e;try{let i=JSON.parse(localStorage.getItem("hea_session")||"{}");i.isPro=!0,i.plan=e,localStorage.setItem("hea_session",JSON.stringify(i))}catch{}let t=o("#sidebarOrgName");t&&(t.innerHTML=`${(b.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),M(".topbar-upgrade-btn").forEach(i=>{i.innerHTML="\u{1F451} PRO Active",i.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),Ke()}var o,M,b,ne=oe(()=>{de();Ge();lt();o=e=>document.querySelector(e),M=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});b={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(b.appUser.name=t.name),t.email&&(b.appUser.email=t.email),t.city&&(b.appUser.city=t.city),t.isp&&(b.appUser.isp=t.isp),t.email&&bt(t.email)?(b.appUser.isPro=!0,b.appUser.isAdmin=!0,b.appUser.plan="Unlimited"):t.isPro&&(b.appUser.isPro=!0,b.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Vi=ai(()=>{ne();Ue();Ge();de();ht();window.state=b;window.isUserPro=xe;window.canCreateLinkOrQr=tt;window.recordFreeCreation=it;window.canChatWithAssist=ot;window.recordFreeChat=nt;window.lockModalScroll=qe;window.unlockModalScroll=Qe;window.openCheckoutModal=Me;window.closeCheckoutModal=Se;window.drawQR=wt;window.toast=v;window.copy=Le;window.appShell={navigate:H,setAppUser:ze,setProStatus:Ie,isUserAuthenticated:Ae,openWhatModal:_e,closeWhatModal:ce,downloadQrPNG:st,downloadQrSVG:Tt,changeQrColor:$t,toast:v,copy:Le,updateDisplayName:oi,deleteLink:ni,deleteQr:ii,deletePage:ti,exportAnalyticsCSV:We};kt();try{let e=JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}");Re(e.language||localStorage.getItem("hea_language")||"auto");let t=e.token||localStorage.getItem("hea_token");t&&fetch("/api/auth/me",{headers:{Authorization:"Bearer "+t}}).then(i=>i.ok?i.json():null).then(i=>{i&&i.user&&i.user.language&&Re(i.user.language)}).catch(()=>{})}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{mt()}):mt()});Vi();})();
