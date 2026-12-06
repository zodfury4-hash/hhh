(()=>{var K=(e,t)=>()=>(e&&(t=e(e=0)),t);var Mt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);function Ye(e){e.innerHTML=`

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

          ${u.appUser.isPro?'<span style="color:#10b981;font-weight:700;">\u{1F451} Core PRO Active: Unlimited short links &amp; custom back-halves</span>':`You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal('pro'); return false;">Upgrade for more</a>.`}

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

  `,i("#btnGenerateSlug").onclick=()=>{i("#newBackHalf").value=de(6)};let t=i("#chkUtmParams");t&&(t.onchange=n=>{let c=i("#wrapUtmFields");c&&(c.style.display=n.target.checked?"flex":"none")});let o=i("#chkLinkExpiration");o&&(o.onchange=n=>{let c=i("#wrapExpirationFields");c&&(c.style.display=n.target.checked?"block":"none")});let d=i("#chkPasswordProtect");d&&(d.onchange=n=>{let c=i("#wrapPasswordFields");c&&(c.style.display=n.target.checked?"block":"none")}),i("#btnSubmitNewLink").onclick=async()=>{let n=i("#newDestUrl").value.trim();if(!n){alert("Please enter a destination URL");return}let c=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!c.allowed){window.appShell.toast(c.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let a=i("#newDomainSelect").value,r=i("#newBackHalf").value.trim()||de(6),g=i("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),s=i("#newTagsSelect").value||"Website",b=i("#chkGenerateQR").checked,y=i("#chkPasswordProtect")?.checked&&i("#newLinkPassword")?.value.trim()||null,p=i("#chkLinkExpiration")?.checked&&i("#newExpiresAt")?.value||null,f=i("#chkLinkExpiration")?.checked&&i("#newMaxClicks")?.value||null,l=i("#chkUtmParams")?.checked&&i("#newUtmCampaign")?.value.trim()||null,m=i("#chkUtmParams")?.checked&&i("#newUtmSource")?.value.trim()||null,C=i("#chkUtmParams")?.checked&&i("#newUtmMedium")?.value.trim()||null,x=i("#btnSubmitNewLink");x&&(x.disabled=!0,x.textContent="Creating link...");let v=window.location.origin,A=_();if(!A){x&&(x.disabled=!1,x.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let S=null;try{let h={dest:n,slug:r,title:g,tag:s,qr:b};y&&(h.password=y),p&&(h.expiresAt=p),f&&(h.maxClicks=parseInt(f,10)),(l||m||C)&&(h.utm={campaign:l,source:m,medium:C});let k=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+A},body:JSON.stringify(h)}),L=await k.json();if(!k.ok){x&&(x.disabled=!1,x.textContent="Create your link"),window.appShell.toast(L.error||"Failed to create link");return}L.link&&(S=fe(L.link))}catch(h){x&&(x.disabled=!1,x.textContent="Create your link"),window.appShell.toast(h.message||"Unable to reach server");return}S&&u.cachedLinks.unshift(S);let w=S&&S.url||`${v}/${r}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${w}`),navigator.clipboard.writeText(w).catch(()=>{}),R("links")}}async function me(e,t,o,d={}){let n=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!n.allowed)return window.appShell.toast(n.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let c=t||de(6),a=window.location.origin,r=_();if(!r)return window.appShell.toast("Please log in to create links"),null;let g=d.title||"Untitled "+new Date().toISOString().slice(0,10),s=d.tag||"Website",b={dest:e,slug:c,title:g,tag:s,qr:!0};d.utm&&(b.utm=d.utm);try{let y=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r},body:JSON.stringify(b)}),p=await y.json();if(!y.ok||!p.link)return window.appShell.toast(p.error||"Failed to create link"),null;let f=fe(p.link),l=f&&f.url||`${a}/${f.slug}`;return u.cachedLinks.unshift(f),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${l}`),navigator.clipboard.writeText(l).catch(()=>{}),u.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&R("links"),f}catch(y){return window.appShell.toast(y.message||"Unable to reach server"),null}}function De(e){let t=ee(),o=window.location.origin;e.innerHTML=`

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
      `:t.map(a=>{let r=a.realShort&&a.realShort!==a.dest&&a.realShort.length<60?a.realShort:`${o}/${a.slug||"lnk"}`,g=r.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${a.tag||"Website"}</span>
              ${a.hasPassword?'<span style="background:rgba(239,68,68,0.08);color:#ef4444;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(239,68,68,0.2);">\u{1F512} Passcode</span>':""}
              ${a.expiresAt?'<span style="background:rgba(245,158,11,0.08);color:#d97706;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(245,158,11,0.2);">\u23F3 Expiring</span>':""}
              ${a.maxClicks?`<span style="background:rgba(16,185,129,0.08);color:#059669;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(16,185,129,0.2);">\u{1F3AF} Max ${a.maxClicks}</span>`:""}
              ${a.utm&&(a.utm.campaign||a.utm.source)?`<span style="background:rgba(99,102,241,0.08);color:#6366f1;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;border:1px solid rgba(99,102,241,0.2);">\u{1F3F7}\uFE0F ${a.utm.campaign||a.utm.source}</span>`:""}
              <span style="font-size:12px;color:#64748b;">${a.createdAt||"Recent"}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${a.title||"Untitled Link"}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${r}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${g} \u2197</a>
            </div>
            ${a.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${a.dest}">\u21B3 <a href="${a.dest}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${a.dest}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof a.clicks=="number"?a.clicks:Array.isArray(a.clicks)?a.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${r}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${a.id||a.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${a.id}', '${a.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let d=i("#linksSearchInput"),n=i("#linksTagSelect"),c=()=>{let a=(d?d.value:"").toLowerCase().trim(),r=(n?n.value:"").toLowerCase().trim();P(".qr-card-item").forEach(g=>{let s=g.textContent.toLowerCase(),b=!a||s.includes(a),y=!r||s.includes(r);g.style.display=b&&y?"flex":"none"})};d&&(d.oninput=c),n&&(n.onchange=c)}var Te=K(()=>{Y();Z()});function _e(e){ze=e}function Xe(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function Ut(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let o=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;o.length%4;)o+="=";let d=JSON.parse(atob(o));return!!(!d||d.exp&&Date.now()>=d.exp*1e3)}catch{return!0}}function se(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),o=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!o||Ut(o)?(Xe(),null):t}catch{return Xe(),null}}function It(e){let t=typeof e=="object"&&e||ze||se();return t?t.role==="admin"||!!t.isAdmin:!1}function ce(){try{let e=ze||se();return!e||!e.email?!1:!!(It(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function Ne(){if(ce())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function Fe(){if(ce())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{T("\u26A0\uFE0F Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function He(){if(ce())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function je(){if(ce())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function Ze(e,t,o="#0e1a33",d="#ffffff",n=256){if(typeof qrcode!="function"||!e)return;let c=qrcode(0,"M");c.addData(t),c.make();let a=c.getModuleCount(),r=2,g=n/(a+2*r);e.width=e.height=n;let s=e.getContext("2d");s.fillStyle=d,s.fillRect(0,0,n,n),s.fillStyle=o;for(let b=0;b<a;b++)for(let y=0;y<a;y++)c.isDark(b,y)&&s.fillRect(Math.floor((r+y)*g),Math.floor((r+b)*g),Math.ceil(g),Math.ceil(g))}function $e(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function Pe(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function xe(e="pro"){Ae=(e||"pro").toLowerCase();let t=i("#checkoutModal");if(!t)return;P('input[name="checkoutPlan"]',t).forEach(n=>{let c=n.closest(".checkout-plan-card");n.value===Ae?(n.checked=!0,c?.classList.add("active")):(n.checked=!1,c?.classList.remove("active"))});let d=se();d?(d.name&&i("#payName")&&(i("#payName").value=d.name),d.email&&i("#payEmail")&&(i("#payEmail").value=d.email)):(i("#payName")&&(i("#payName").value=""),i("#payEmail")&&(i("#payEmail").value="")),t.removeAttribute("hidden"),t.hidden=!1,t.style.display="flex",$e()}function ge(){let e=i("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.display="",Pe())}function et(){document.addEventListener("click",s=>{s.target.closest("#topbarProBadge, #homePlanBadge, .topbar-pro-badge, .core-pro-badge, .topbar-upgrade-btn")&&(s.preventDefault(),xe("pro"))}),document.addEventListener("keydown",s=>{if(s.key!=="Enter"&&s.key!==" ")return;s.target.closest("#topbarProBadge, #homePlanBadge, .topbar-pro-badge, .core-pro-badge, .topbar-upgrade-btn")&&(s.preventDefault(),xe("pro"))});let e=i("#checkoutModal");if(!e)return;i("#checkoutCloseBtn")?.addEventListener("click",ge),e.addEventListener("click",s=>{s.target===e&&ge()}),window.addEventListener("keydown",s=>{s.key==="Escape"&&!e.hidden&&ge()}),e.addEventListener("wheel",s=>s.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",s=>s.stopPropagation(),{passive:!0}),P(".checkout-modal-overlay, .create-modal-overlay").forEach(s=>{s.addEventListener("wheel",b=>b.stopPropagation(),{passive:!0}),s.addEventListener("touchmove",b=>b.stopPropagation(),{passive:!0})});let t=i("#cycleMonthly"),o=i("#cycleAnnual"),d=()=>{let s=Rt[Le];i("#pricePro")&&(i("#pricePro").innerHTML=`${s.pro}<small>/mo</small>`),i("#priceBusiness")&&(i("#priceBusiness").innerHTML=`${s.business}<small>/mo</small>`),i("#priceEnterprise")&&(i("#priceEnterprise").innerHTML=`${s.enterprise}<small>/mo</small>`)};t?.addEventListener("click",()=>{Le="monthly",t.classList.add("active"),o?.classList.remove("active"),d()}),o?.addEventListener("click",()=>{Le="annual",o.classList.add("active"),t?.classList.remove("active"),d()}),P(".checkout-plan-card",e).forEach(s=>{s.addEventListener("click",()=>{P(".checkout-plan-card",e).forEach(y=>y.classList.remove("active")),s.classList.add("active");let b=s.querySelector('input[type="radio"]');b&&(b.checked=!0,Ae=b.value)})});let n=i("#payCardNum");n&&n.addEventListener("input",s=>{let b=s.target.value.replace(/\D/g,"").slice(0,16);b=b.replace(/(\d{4})(?=\d)/g,"$1 "),s.target.value=b;let y=i("#payCardBrand");y&&(/^4/.test(b)?y.textContent="VISA":/^5[1-5]/.test(b)?y.textContent="MC":/^3[47]/.test(b)?y.textContent="AMEX":y.textContent="CARD")});let c=i("#payExp");c&&c.addEventListener("input",s=>{let b=s.target.value.replace(/\D/g,"").slice(0,4);b.length>2&&(b=b.slice(0,2)+" / "+b.slice(2)),s.target.value=b});let a=i("#checkoutPaymentForm");a&&a.addEventListener("submit",s=>{s.preventDefault();let b=i("#btnStripeCheckout");b?b.click():T("Checkout requires Stripe gateway configuration.")});let r=i("#btnStripeCheckout");r&&r.addEventListener("click",async()=>{let s=r.innerHTML;r.disabled=!0,r.innerHTML="<span>\u23F3 Connecting to Stripe Secure Gateway...</span>";let b=se(),y=i("#payEmail")?.value.trim()||b&&b.email||"",p=i("#payName")?.value.trim()||b&&b.name||"";try{let l=await(await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:Ae,billingCycle:Le,userEmail:y,userName:p})})).json();if(l.url){window.location.href=l.url;return}T(l.message||l.error||"Unable to connect to Stripe. Please try again.")}catch{T("Connection error. Please try again.")}finally{r.disabled=!1,r.innerHTML=s}}),setTimeout(async()=>{let s=window.location.hash||"";if(!s.includes("checkout-success"))return;let b=new URLSearchParams(s.split("?")[1]||""),y=b.get("session_id"),p=b.get("plan")||"Core PRO";if(y)try{let l=await(await fetch(`/api/stripe/verify-session/${encodeURIComponent(y)}`)).json();if(l.ok&&l.verified){let m=se()||{email:l.userEmail,isVerified:!0};m.isPro=!0,m.plan=l.plan||p,m.subscribedAt=new Date().toISOString(),Bt.set("hea_session",m),Et.set("hea_session",m),window.appShell&&typeof ve=="function"&&ve(m.plan),T(`\u{1F389} Payment Confirmed by Stripe! Your ${m.plan} subscription is active!`),window.location.hash="#dashboard"}}catch{}},400)}var ze,Bt,Et,Le,Ae,Rt,ye=K(()=>{Y();ze=null;Bt={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},Et={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};ze=se();window.isUserPro=ce;window.canCreateLinkOrQr=Ne;window.recordFreeCreation=Fe;window.canChatWithAssist=He;window.recordFreeChat=je;window.lockModalScroll=$e;window.unlockModalScroll=Pe;Le="monthly",Ae="pro",Rt={monthly:{growth:"Rs 1,499",pro:"Rs 1,499",business:"Rs 4,999",enterprise:"Rs 29,999"},annual:{growth:"Rs 1,199",pro:"Rs 1,199",business:"Rs 3,999",enterprise:"Rs 23,999"}};window.openCheckoutModal=xe;window.closeCheckoutModal=ge});function Me(e){let t="link",o="7d",d=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let n=new Date().getHours(),c=n<12?"Good morning":n<18?"Good afternoon":"Good evening",a=(u.appUser.name||"Account").split(" ")[0];e.innerHTML=`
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
              <h2 class="hero-greeting-title">${c}, ${a}! \u{1F680}</h2>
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
  `;async function r(S=o){o=S;let w=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),h={"Content-Type":"application/json"};w&&(h.Authorization="Bearer "+w);try{let k=await fetch(`/api/dashboard/summary?range=${encodeURIComponent(S)}&tz=${encodeURIComponent(d)}`,{headers:h});if(!k.ok)return;let L=await k.json();g(L)}catch(k){console.warn("[Dashboard] Summary fetch error:",k)}}function g(S){if(!S)return;let w=S.totals||{},h=S.trends||{},k=i("#kpiTotalLinksVal");k&&(k.textContent=qe(w.links||0));let L=i("#kpiTotalLinksTrend");L&&(L.textContent=re(h.linksPct));let z=i("#kpiTotalClicksVal");z&&(z.textContent=ne(w.humanClicks||0));let N=i("#kpiTotalClicksTrend");N&&(N.textContent=re(h.clicksPct));let F=i("#kpiUniqueVisitorsVal");F&&(F.textContent=ne(w.uniqueVisitors||0));let D=i("#kpiUniqueVisitorsTrend");D&&(D.textContent=re(h.visitorsPct));let q=i("#kpiTopPerformerVal");if(q)if(S.topPerformer&&S.topPerformer.clicks>0){q.textContent=ne(S.topPerformer.clicks);let V=q.closest(".kpi-card");V&&(V.title=`${S.topPerformer.title||S.topPerformer.slug} (${S.topPerformer.clicks} clicks)`)}else q.textContent="0";let H=i("#kpiTopPerformerTrend");H&&(H.textContent=S.topPerformer&&S.topPerformer.clicks>0?S.topPerformer.slug||"Top":"\u2014");let E=i("#homePlanBadge");E&&S.plan&&(S.plan.isPaid?(E.innerHTML=`<span>\u{1F451}</span> ${S.plan.badge||S.plan.name}`,E.style.background="",E.style.color="",E.style.borderColor=""):(E.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",E.style.background="linear-gradient(135deg, #0070f3, #0050d0)",E.style.color="#ffffff",E.style.borderColor="transparent",E.style.cursor="pointer"));let O=S.activeNow&&S.activeNow.visitors?S.activeNow.visitors:0,j=i("#homeLiveDot"),M=i("#homeLiveText"),B=i("#homeLiveAvatars"),$=i("#homeLiveMoreText");M&&(O>0?(M.textContent=`Live Activity \xB7 ${O} visitor${O===1?"":"s"} right now`,j&&(j.style.background="#10b981"),B&&(B.style.display="flex",B.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${O>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${O>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),$&&O>3?($.style.display="inline",$.textContent=`+${O-3} more`):$&&($.style.display="none")):(M.textContent="Live Activity \xB7 No active visitors right now",j&&(j.style.background="#94a3b8"),B&&(B.style.display="none"),$&&($.style.display="none"))),s(S.timeseries||[]),b(S.timeseries||[],S.peak,h.clicksPct);let G=i("#overviewVisitorsNum");G&&(G.textContent=ne(w.uniqueVisitors||0));let X=i("#overviewVisitorsPct");X&&(X.textContent=re(h.visitorsPct));let te=i("#overviewClicksNum");te&&(te.textContent=ne(w.humanClicks||0));let oe=i("#overviewClicksPct");oe&&(oe.textContent=re(h.clicksPct));let U=i("#overviewLinksNum");U&&(U.textContent=qe(w.links||0));let Q=i("#overviewLinksPct");Q&&(Q.textContent=re(h.linksPct));let I=i("#overviewAvgClicksNum");I&&(I.textContent=String(w.avgClicksPerLink||0));let J=i("#overviewAvgClicksPct");J&&(J.textContent=w.links>0?"avg/link":"\u2014"),y(S.recentLinks||[]),p(S.referrers||[],w.humanClicks||0)}function s(S){let w=new Date,h=i("#homeCalTitle");if(h){let H=w.toLocaleString("en-US",{month:"long",year:"numeric"});h.innerHTML=`<img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> ${H}`}let k=i("#homeCalGrid");if(!k)return;let L=new Date,N=(L.getDay()+6)%7,F=new Date(L);F.setDate(L.getDate()-N);let D=["MON","TUE","WED","THU","FRI","SAT","SUN"],q="";for(let H=0;H<7;H++){let E=new Date(F);E.setDate(F.getDate()+H);let O=E.toDateString()===L.toDateString(),j=E.getFullYear(),M=String(E.getMonth()+1).padStart(2,"0"),B=String(E.getDate()).padStart(2,"0"),$=`${j}-${M}-${B}`,G=S.find(te=>(te.date||te.t||"").startsWith($)),X=G&&G.clicks||0;q+=`
        <div class="cal-day-col ${O?"active":""}" data-date="${$}" title="${X} click${X===1?"":"s"}" style="cursor:pointer;" onclick="this.parentElement.querySelectorAll('.cal-day-col').forEach(c => c.classList.remove('active')); this.classList.add('active');">
          <span class="cal-day-name">${D[H]}</span>
          <span class="cal-day-number">${E.getDate()}</span>
          <span style="font-size:9px;color:${O?"#ffffff":"#94a3b8"};font-weight:700;margin-top:2px;">${X>0?ne(X):"0"}</span>
        </div>
      `}k.innerHTML=q}function b(S,w,h){let k=i("#homeVelocityTrendBadge");if(k){let U=re(h);k.textContent=U,h!=null&&!isNaN(h)?(k.style.background=h>=0?"#dcfce7":"#fee2e2",k.style.color=h>=0?"#16a34a":"#dc2626"):(k.style.background="#e2e8f0",k.style.color="#64748b")}let L=i("#homeVelocityArea"),z=i("#homeVelocityLine"),N=i("#homeVelocityDots"),F=i("#homeVelocityXAxis"),D=i("#homeVelocityTooltip");if(!S||S.length===0){z&&z.setAttribute("d","M 38 80 L 325 80"),L&&L.setAttribute("d",""),N&&(N.innerHTML=""),F&&(F.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),D&&(D.style.display="none");return}let q=Math.max(w?w.clicks:0,5),H=38,E=325,O=18,j=80,M=E-H,B=j-O,$=S.map((U,Q)=>{let I=H+Q/Math.max(S.length-1,1)*M,J=U.clicks||0,V=j-J/q*B;return{x:I,y:V,label:U.label||U.date||U.t||"",clicks:J}}),G=`M ${$[0].x.toFixed(1)} ${$[0].y.toFixed(1)}`;for(let U=1;U<$.length;U++){let Q=$[U-1],I=$[U],J=Q.x+(I.x-Q.x)/2,V=Q.y,ae=Q.x+(I.x-Q.x)/2,le=I.y;G+=` C ${J.toFixed(1)} ${V.toFixed(1)}, ${ae.toFixed(1)} ${le.toFixed(1)}, ${I.x.toFixed(1)} ${I.y.toFixed(1)}`}let X=$[$.length-1],te=`${G} L ${X.x.toFixed(1)} ${j} L ${$[0].x.toFixed(1)} ${j} Z`;z&&z.setAttribute("d",G),L&&L.setAttribute("d",te);let oe="";if($.forEach((U,Q)=>{let I=w&&w.index===Q&&U.clicks>0;oe+=`
        <circle cx="${U.x.toFixed(1)}" cy="${U.y.toFixed(1)}" r="${I?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${I?"2":"1.5"}">
          <title>${U.label}: ${U.clicks} clicks</title>
        </circle>
      `}),N&&(N.innerHTML=oe),D)if(w&&w.clicks>0&&$[w.index]){let U=$[w.index],Q=(U.x/340*100).toFixed(1);D.style.left=`${Q}%`,D.style.top=`${Math.max(U.y-20,2).toFixed(1)}px`,D.textContent=ne(w.clicks),D.style.display="block"}else D.style.display="none";if(F){let U="",Q=Math.ceil($.length/7);for(let I=0;I<$.length;I+=Q){let J=$[I],V=w&&w.index===I&&J.clicks>0;U+=`<span style="font-size:9px;color:${V?"#0A6CFF":"#94a3b8"};font-weight:${V?"800":"600"};">${J.label}</span>`}F.innerHTML=U}}function y(S){let w=i("#homeRecentLinksList");if(!w)return;if(!S||S.length===0){w.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let h="";S.slice(0,5).forEach(k=>{let L=k.dest||"",z=k.shortUrl||`/${k.slug}`,N=z.replace(/^https?:\/\//,""),F=k.clicks||0,D="M 2 14 L 40 14";if(Array.isArray(k.sparkline)&&k.sparkline.length>1){let q=Math.max(...k.sparkline,1);D="M "+k.sparkline.map((E,O)=>{let j=2+O/(k.sparkline.length-1)*38,M=16-E/q*12;return`${j.toFixed(1)} ${M.toFixed(1)}`}).join(" L ")}h+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box">\u{1F517}</div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${L}">${L}</span>
              <a href="${z}" target="_blank" rel="noopener" class="recent-short-slug">${N}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${ne(F)} click${F===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${D}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" onclick="window.appShell && window.appShell.copy('${z}')">\u{1F4CB}</button>
          </div>
        </div>
      `}),w.innerHTML=h}function p(S,w){let h=i("#homeReferrersBody");if(!h)return;if(!S||S.length===0||w===0){h.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let k=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],L=2*Math.PI*36,z=0,N="",F="";S.forEach((q,H)=>{let E=k[H%k.length],O=Math.max(0,Math.min(100,Number(q.percent)||0)),j=O/100*L,M=L-j;N+=`
        <circle cx="50" cy="50" r="36" stroke="${E}" stroke-width="14" fill="none"
                stroke-dasharray="${j.toFixed(1)} ${M.toFixed(1)}" stroke-dashoffset="${(-z).toFixed(1)}"/>
      `,z+=j,F+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${E};"></span>
            <span>${q.name||"Direct"}</span>
          </div>
          <span class="legend-val">${O}%</span>
        </div>
      `});let D=S[0]||{name:"Direct",percent:100};h.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${N}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${D.percent}%</span>
          <span class="donut-pct-label">${D.name}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${F}
      </div>
    `}let f=i("#homeOverviewRangeSelect");f&&(f.value=o,f.onchange=S=>{r(S.target.value)}),r(o),window.__heaLivePollTimer=setInterval(()=>{document.body.contains(e)?r(o):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let l=i("#tabShortLinkOpt"),m=i("#tabQrCodeOpt"),C=i("#homeShortenInput"),x=i("#homeInputIcon"),v=i("#homeHeroGraphicImg");l&&m&&C&&(l.onclick=()=>{t="link",l.classList.add("active"),m.classList.remove("active"),C.placeholder="Paste destination URL to generate a short link...",x&&(x.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),v&&(v.src="/images/link-3d.png")},m.onclick=()=>{t="qr",m.classList.add("active"),l.classList.remove("active"),C.placeholder="Enter a URL to create a Vector QR Code...",x&&(x.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),v&&(v.src="/images/qr-3d.jpg")});let A=i("#homeShortenForm");A&&(A.onsubmit=async S=>{S.preventDefault();let w=i("#homeShortenInput").value.trim(),h=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!w)return;let k=i("#homeSubmitBtn");k&&(k.disabled=!0,k.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let L=await me(w,"",h),z=L&&L.id||"lnk_"+Date.now();R("qr-detail",z)}else{let L=await me(w,"",h),z=i("#homeShortenResult");if(z&&L){let N=L.realShort&&L.realShort!==w?L.realShort:L.url&&L.url!==w?L.url:`${window.location.protocol}//${h}/${L.slug}`;z.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${N}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;">${N}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" onclick="window.appShell && window.appShell.copy('${N}')" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${N}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,z.style.display="block",i("#homeShortenInput")&&(i("#homeShortenInput").value=""),r(o)}}}finally{k&&(k.disabled=!1,k.innerHTML="<span>Create Now</span> \u2192")}})}var tt=K(()=>{Y();Z();Te();ye()});function we(e,t){let o=window.location.origin,d=ee(),n=t||(d.length===0?"empty":"list");function c(){if(n==="empty"){e.innerHTML=`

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
              View All Codes (${d.length})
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

      `,i("#btnLaunchQrForm").onclick=()=>{n="create",c()};let p=i("#btnViewAllQr");p&&(p.onclick=()=>{n="list",c()});return}if(n==="create"){e.innerHTML=`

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

      `,setTimeout(()=>{let p=i("#qrCreatePreviewCanvas");p&&typeof window.drawQR=="function"&&window.drawQR(p,window.location.origin,"#00d2ff","#ffffff",180)},30),i("#btnBackToQrList").onclick=()=>{n="list",c()},i("#btnCancelQrCreate").onclick=()=>{n="list",c()},i("#btnDesignYourCode").onclick=async()=>{let p=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!p.allowed){window.appShell.toast(p.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let f=i("#qrInputDest").value.trim(),l=i("#qrInputTitle").value.trim()||"Custom QR Code";if(!f){alert("Please enter destination URL");return}let m=de(6),C=`${o}/${m}`,x=_();if(!x){window.appShell.toast("Please log in to create QR codes");return}let v={id:"lnk_"+Date.now(),title:l,dest:f,slug:m,url:C,realShort:C,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let[A,S]=await Promise.all([fetch("/api/qrs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+x},body:JSON.stringify({title:l,dest:f,color:u.appUser&&u.appUser.selectedQrColor||"#0070f3"})}),fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+x},body:JSON.stringify({dest:f,slug:m,title:l,tag:"QR Campaign",qr:!0,realShort:C})})]);if(!S.ok){let h=await S.json().catch(()=>({}));window.appShell.toast(h.error||"Failed to create QR code");return}let w=await S.json();if(w&&w.link&&(v=fe(w.link)),A&&A.ok){let h=await A.json();h&&h.qr&&(h.qr._id||h.qr.id)&&(v.qrId=h.qr._id||h.qr.id,v.id=v.qrId)}}catch(A){window.appShell.toast(A.message||"Unable to reach server");return}u.cachedLinks.unshift(v),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),R("qr-detail",v.id)};return}e.innerHTML=`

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

          <span>${d.length} total codes</span>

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

        ${(()=>{let p=window.location.origin;return d.map((f,l)=>{let C=(f.realShort&&f.realShort!==f.dest&&f.realShort.length<60?f.realShort:`${p}/${f.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${f.createdAt||""}" data-scans="${f.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${f.id}')">
                  <canvas id="qrCardCanvas_${l}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">\u{1F310} ${f.tag||"Website"}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${f.id}')">${f.title}</h4>
                  <div class="qr-dest-text" title="${f.dest}">\u21B3 ${f.dest}</div>
                  <div class="qr-meta-row">
                    <span>\u{1F451} ${f.scans||0} scans</span>
                    <span>\u{1F4C5} ${f.createdAt}</span>
                    <span title="${C}">\u{1F517} ${C}</span>
                    <span>\u{1F3F7} No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${f.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${f.slug}', ${l})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${f.qrId||f.id||""}', '${f.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,i("#btnNewQrHero").onclick=()=>{n="create",c()};let a=i("#qrSearchInput"),r=i("#btnQrDateFilter"),g=i("#btnQrExtraFilter"),s=0,b=0,y=()=>{let p=(a?a.value:"").toLowerCase(),f=Date.now();P(".qr-card-item").forEach(l=>{let m=!p||l.textContent.toLowerCase().includes(p),C=!0;if(s>0){let A=Date.parse(l.dataset.created||"");isNaN(A)||(C=f-A<=s*864e5)}let x=!0,v=parseInt(l.dataset.scans||"0",10)||0;b===1&&(x=v>0),b===2&&(x=v===0),l.style.display=m&&C&&x?"flex":"none"})};if(a&&(a.oninput=y),r){let p=[0,1,7,30],f={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};r.onclick=()=>{s=p[(p.indexOf(s)+1)%p.length];let l=r.querySelector("span");l&&(l.textContent=f[s]),r.style.borderColor=s>0?"#0070f3":"",r.style.color=s>0?"#0070f3":"",y()}}if(g){let p=["Add filters","Filter: Has scans","Filter: 0 scans"];g.onclick=()=>{b=(b+1)%3;let f=g.querySelector("span");f&&(f.textContent=p[b]),g.style.borderColor=b>0?"#0070f3":"",g.style.color=b>0?"#0070f3":"",y()}}setTimeout(()=>{d.forEach((p,f)=>{let l=i(`#qrCardCanvas_${f}`);l&&typeof window.drawQR=="function"&&window.drawQR(l,p.realShort||p.url||p.dest||p.url||o+"/"+(p.slug||""),u.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}c()}function it(e,t){let o=window.location.origin;u.activeQrId=t||"";let d=ee(),n=d.find(c=>c.id===u.activeQrId||c.slug===u.activeQrId)||d[0];if(!n){R("qr","create");return}e.innerHTML=`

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
            <span style="color:#0070f3;font-size:14px;font-weight:700;">${(n.realShort&&n.realShort!==n.dest&&n.realShort.length<60?n.realShort:o+"/"+(n.slug||"lnk")).replace(/^https?:\/\//,"")}</span>
            <button class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;" onclick="window.appShell.copy('${n.realShort&&n.realShort!==n.dest&&n.realShort.length<60?n.realShort:o+"/"+(n.slug||"lnk")}')">\u{1F4CB} Copy</button>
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

          ${["#ff007f","#0070f3","#10b981","#0b132b","#ff9900"].map(c=>`

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${c};border:2px solid ${u.appUser.selectedQrColor===c?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${c}')"></button>

          `).join("")}

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 20px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:600;margin-bottom:14px;" onclick="window.appShell.toast('Custom QR design saved!')">

          \u{1F3A8} Customize frame &amp; colors

        </button>

        <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">

          <span style="color:#0070f3;font-size:13px;font-weight:700;">${(n.realShort&&n.realShort!==n.dest?n.realShort:n.slug?o.replace(/^https?:\/\//,"")+"/"+n.slug:n.dest||"").replace(/^https?:\/\//,"")}</span>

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

  `,setTimeout(()=>{let c=i("#qrDetailCanvas");c&&typeof window.drawQR=="function"&&window.drawQR(c,n.realShort||n.url||n.dest||n.url||o+"/"+(n.slug||""),u.appUser.selectedQrColor||"#ff007f","#ffffff",200)},50)}function ot(e){u.appUser.selectedQrColor=e;let t=i("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,"https://tinyurl.com/3WeOEOz",e,"#ffffff",200),T(`QR code color updated to ${e}`)}function Oe(e,t){let o=(typeof t=="number"?i(`#qrCardCanvas_${t}`):null)||i("#qrDetailCanvas")||i("#qrCardCanvas_0")||i("#qrScanMeCanvas");if(o){let d=document.createElement("a");d.href=o.toDataURL("image/png"),d.download=`healink-qr-${e||"code"}.png`,d.click(),T("Downloaded high-resolution SCAN ME QR code (PNG)!")}else T("Downloaded high-resolution SCAN ME QR code (PNG)!")}function nt(e){let t=i("#qrDetailCanvas")||i("#qrCardCanvas_0")||i("#qrScanMeCanvas");if(!t){T("Downloaded QR vector SVG!");return}try{let o=t.width||200,d=t.height||200,a=t.getContext("2d").getImageData(0,0,o,d).data,r="",g=Math.max(1,Math.floor(o/35));for(let f=0;f<d;f+=g)for(let l=0;l<o;l+=g){let m=(f*o+l)*4,C=a[m],x=a[m+1],v=a[m+2];if(a[m+3]>100&&(C<240||x<240||v<240)){let S="#"+(16777216+(C<<16)+(x<<8)+v).toString(16).slice(1);r+=`<rect x="${l}" y="${f}" width="${g}" height="${g}" fill="${S}"/>
`}}let s=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${o}" height="${d}" viewBox="0 0 ${o} ${d}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${r}

</svg>`,b=new Blob([s],{type:"image/svg+xml;charset=utf-8"}),y=URL.createObjectURL(b),p=document.createElement("a");p.href=y,p.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(p),p.click(),document.body.removeChild(p),URL.revokeObjectURL(y),T("Downloaded print-ready Vector QR Code (SVG)!")}catch{Oe(e)}}var Be=K(()=>{Y();Z();ye()});function ke(e,t){function o(x){if(!x||typeof x!="string")return!1;let v=x.replace("#","").trim();if(v.length<6)return!1;let A=parseInt(v.substring(0,2),16),S=parseInt(v.substring(2,4),16),w=parseInt(v.substring(4,6),16);return(A*299+S*587+w*114)/1e3>140}function d(x){return x.textColor&&x.textColor!=="#ffffff"&&x.textColor!=="#fff"?!0:o(x.bgColor)}let n=Qe(),c=window.location.origin,a=t||(n.length===0?"catalog":"list"),r="All templates",g=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository (\u2605 18.4k)",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}],s=g[0],b="#00c6ff",y="healink.store";function p(x,v="currentColor"){switch(x){case"instagram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${v}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;case"mail":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${v}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;case"youtube":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${v}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${v}"></polygon></svg>`;case"x":return`<svg width="14" height="14" viewBox="0 0 24 24" fill="${v}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"spotify":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${v}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${v}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${v}"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${v}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"telegram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${v}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${v}" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>`}}function f(x){switch(x.avatarType){case"hotel":return`<div style="width:52px;height:52px;border-radius:50%;background:#1e2536;border:2px solid #c5a059;display:grid;place-items:center;box-shadow:0 6px 18px rgba(197, 160, 89, 0.35);">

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

        </div>`}}function l(x){switch(x.cardType){case"hotel_sunset":return`<div style="width:100%;border-radius:12px;overflow:hidden;background:linear-gradient(180deg, #ea580c 0%, #7c2d12 40%, #0f172a 100%);padding:14px 12px;display:flex;flex-direction:column;justify-content:flex-end;height:100px;box-shadow:inset 0 0 30px rgba(0,0,0,0.5);">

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

        </div>`}}function m(x,v=!1,A={}){let S=v&&A.title!==void 0?A.title:x.title,w=v&&A.tagline!==void 0?A.tagline:x.tagline,h=v&&A.btn1!==void 0?A.btn1:x.btn1Text,k=v&&A.btn2!==void 0?A.btn2:x.btn2Text;return`

      <div class="template-phone-preview" style="background:${x.bgColor}; color:${x.textColor||"#ffffff"};">

        <div class="mini-notch" style="${d(x)?"background:rgba(0,0,0,0.18);":"background:rgba(0,0,0,0.45);"}"></div>

        ${f(x)}

        <div style="font-weight:800; font-size:16px; margin-top:8px; text-align:center; color:${x.textColor||"#ffffff"}; letter-spacing:-0.02em;" id="${v?"mockupTitle":""}">${S}</div>

        <div style="font-size:11px; color:${x.textColor?x.textColor+"aa":"#94a3b8"}; margin-top:3px; text-align:center; max-width:88%; line-height:1.3;" id="${v?"mockupTagline":""}">${w}</div>

        <div style="display:flex; gap:10px; align-items:center; margin:10px 0 12px; color:${x.textColor?x.textColor+"bb":"#cbd5e1"};">

          ${x.socials.map(L=>p(L,x.textColor?x.textColor+"cc":"#cbd5e1")).join("")}

        </div>

        <div style="display:flex; flex-direction:column; gap:7px; width:100%; margin-bottom:12px;">

          <div style="background:${x.btnBg}; color:${x.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${x.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${v?"mockupBtn1":""}">

            ${h}

          </div>

          <div style="background:${x.btnBg}; color:${x.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${x.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${v?"mockupBtn2":""}">

            ${k}

          </div>

        </div>

        ${l(x)}

        <div style="margin-top:auto;padding-top:10px;font-size:9px;color:${x.textColor?x.textColor+"66":"#64748b"};">

          Powered by HEA Link

        </div>

      </div>

    `}function C(){if(n=Qe(),a==="catalog"){let v=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],A=r==="All templates"?g:g.filter(w=>w.category===r);e.innerHTML=`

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

          ${v.map(w=>`

            <button class="home-type-tab ${r===w?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${w}">

              ${w} ${w==="All templates"?`(${g.length})`:""}

            </button>

          `).join("")}

        </div>

        <!-- 12 Smartphone-Styled Template Cards Grid -->

        <div class="template-grid" id="templateGrid">

          ${A.map(w=>{let h=d(w),k=w.bgColor||(h?"#ffffff":"#0f172a"),L=h?`linear-gradient(180deg, ${w.bgColor} 0%, ${w.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${w.bgColor} 0%, ${w.cardBg||"#111827"} 100%)`,z=h?w.textColor||"#1e293b":"#ffffff",N=h?"#64748b":"#94a3b8",F=h?`${w.accent}14`:`${w.accent}1a`,D=h?`${w.accent}30`:`${w.accent}38`,q=h?`${w.accent}30`:`${w.accent}33`,H=w.btnShadow&&w.btnShadow!=="none"?w.btnShadow:`0 4px 16px ${w.accent}35`;return`
            <div class="template-card ${h?"template-card-light":"template-card-dark"}" data-id="${w.id}" style="--tmpl-accent:${w.accent}; --tmpl-border:${q}; --tmpl-hover-shadow:${w.accent}38; --tmpl-footer-bg:${L}; --tmpl-card-bg:${k}; --tmpl-divider:${h?w.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${q}; background:${k}; box-shadow: 0 10px 28px ${w.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
              ${m(w,!1)}
              <div class="template-card-footer" style="background:${L} !important; border-top: 1px solid ${h?w.accent+"20":"rgba(255,255,255,0.08)"};">
                <div>
                  <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${w.accent};background:${F};border:1px solid ${D};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${w.badge}</span>
                  <h4 style="margin:4px 0 6px;color:${z};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${w.title}</h4>
                  <p style="font-size:12px;color:${N};line-height:1.45;margin:0 0 14px;">${w.desc}</p>
                </div>
                <button class="auth-submit-btn btn-use-template" data-id="${w.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${w.btnBg};color:${w.btnColor};box-shadow:${H};border:none;border-radius:9999px;cursor:pointer;">
                  Use this template \u2192
                </button>
              </div>
            </div>
            `}).join("")}

        </div>

      `;let S=i("#btnReturnToPageList");S&&(S.onclick=()=>{a="list",C()}),P(".filter-cat-btn").forEach(w=>{w.onclick=()=>{r=w.dataset.cat,C()}}),P(".template-card").forEach(w=>{w.onclick=h=>{let k=w.dataset.id;s=g.find(z=>z.id===k)||g[0],b="#00c6ff",a="configure",C()}});return}if(a==="configure"){let v=s.id.replace(/_/g,"-"),A=s.title,S=s.tagline,w=s.btn1Text,h=s.btn2Text;e.innerHTML=`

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

                <input type="text" id="configBioSlug" class="home-shorten-input" style="flex:1;min-width:150px;" value="${v}" placeholder="custom-back-half" required>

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

                <input type="text" id="configBioTitle" value="${A}" placeholder="e.g. The Grand Hotel">

              </div>

              <div class="create-link-field" style="margin-bottom:18px;">

                <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Tagline / Description</label>

                <input type="text" id="configBioTagline" value="${S}" placeholder="e.g. Your new escape awaits">

              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Primary Button Text</label>

                  <input type="text" id="configBtn1Text" value="${w}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn1Url" value="${s.btn1Url}">

                </div>

              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Secondary Button Text</label>

                  <input type="text" id="configBtn2Text" value="${h}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#cbd5e1;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn2Url" value="${s.btn2Url}">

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

                  ${[{c:"#0070f3",name:"Electric Blue"},{c:"#00c6ff",name:"Cyber Cyan"},{c:"#10b981",name:"Emerald"},{c:"#f97316",name:"Orange"},{c:"#ef4444",name:"Crimson"},{c:"#8b5cf6",name:"Purple"},{c:"#ff007f",name:"Pink"},{c:"#060b18",name:"Obsidian"}].map(M=>`

                    <button class="color-dot-swatch ${b===M.c?"active":""}" data-color="${M.c}" title="${M.name}" style="background:${M.c};border:2px solid ${M.c==="#060b18"?"#ffffff33":"transparent"};"></button>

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

            <div class="phone-mockup" style="box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px ${b}40;">

              <div class="phone-notch"></div>

              <div class="phone-screen" id="mockupScreen" style="border-top:3px solid ${b};background:${s.bgColor};color:${s.textColor||"#ffffff"};">

                ${m(s,!0,{title:A,tagline:S,btn1:w,btn2:h})}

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

      `;let k=()=>{let M=i("#configQrCanvas"),B=(i("#configBioSlug")?.value.trim()||"my-page").toLowerCase(),$=i("#configBioDomain")?.value||"healink.store";M&&typeof window.drawQR=="function"&&window.drawQR(M,`https://${$}/m/${B}`,b,"#ffffff",105)};setTimeout(k,50);let L=i("#configBioTitle"),z=i("#configBioTagline"),N=i("#configBioSlug"),F=i("#configBioDomain"),D=i("#configBtn1Text"),q=i("#configBtn2Text");L&&(L.oninput=()=>{let M=L.value||s.title,B=i("#mockupTitle");B&&(B.textContent=M)}),z&&(z.oninput=()=>{let M=z.value||s.tagline,B=i("#mockupTagline");B&&(B.textContent=M)}),D&&(D.oninput=()=>{let M=D.value||s.btn1Text,B=i("#mockupBtn1");B&&(B.textContent=M)}),q&&(q.oninput=()=>{let M=q.value||s.btn2Text,B=i("#mockupBtn2");B&&(B.textContent=M)}),N&&(N.oninput=k),F&&(F.onchange=()=>{y=F.value,k()}),P(".color-dot-swatch").forEach(M=>{M.onclick=()=>{b=M.dataset.color,P(".color-dot-swatch").forEach(G=>G.classList.toggle("active",G===M));let B=i("#mockupScreen");B&&(B.style.borderTopColor=b);let $=i(".phone-mockup");$&&($.style.boxShadow=`0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px ${b}40`),k()}});let H=i("#btnCfgTabSettings"),E=i("#btnCfgTabPreview"),O=i("#cfgColSettings"),j=i("#cfgColPreview");H&&E&&O&&j&&(H.onclick=()=>{H.classList.add("active"),E.classList.remove("active"),O.classList.remove("hidden-mobile"),j.classList.add("hidden-mobile")},E.onclick=()=>{E.classList.add("active"),H.classList.remove("active"),j.classList.remove("hidden-mobile"),O.classList.add("hidden-mobile")},window.innerWidth<=768&&j.classList.add("hidden-mobile")),i("#btnBackToTemplates").onclick=()=>{a="catalog",C()},i("#btnCancelConfig").onclick=()=>{a="catalog",C()},i("#btnPublishConfiguredPage").onclick=async()=>{let B=(i("#configBioSlug")?.value.trim()||s.id.replace(/_/g,"-")).toLowerCase().replace(/[^a-z0-9-]/g,"")||"my-page",$=i("#configBioDomain")?.value||"healink.store",G=i("#configBioTitle")?.value.trim()||s.title,X=i("#configBioTagline")?.value.trim()||s.tagline,te=i("#configBtn1Text")?.value.trim()||s.btn1Text,oe=i("#configBtn1Url")?.value.trim()||s.btn1Url,U=i("#configBtn2Text")?.value.trim()||s.btn2Text,Q=i("#configBtn2Url")?.value.trim()||s.btn2Url,I={slug:B,domain:$,title:G,tagline:X,btn1Text:te,btn1Url:oe,btn2Text:U,btn2Url:Q,templateId:s.id,links:[...oe?[{label:te||"Link 1",url:oe}]:[],...Q?[{label:U||"Link 2",url:Q}]:[]],url:`${$&&$!=="healink.store"&&$!==window.location.hostname?"https://"+$:window.location.origin}/m/${B}`,color:b,views:0,engagements:0,createdAt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})},J=_();if(!J){window.appShell.toast("Please log in to publish a Bio Page");return}try{let V=await fetch("/api/bios",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+J},body:JSON.stringify({slug:B,title:I.title,tagline:I.tagline,avatar:I.avatar||"",theme:I.theme||"cyber-dark",links:I.links||[]})});if(V.status===401){W();return}let ae=await V.json().catch(()=>({}));if(!V.ok){if(V.status===403&&ae.code==="PLAN_LIMIT_REACHED"){window.appShell.toast(ae.error||"Bio page limit reached for current plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}window.appShell.toast(ae.error||"Failed to publish bio page");return}let le=ae&&(ae.page||ae.bio),Re=le?{...I,...le,id:le._id||le.id||I.slug,url:`${$&&$!=="healink.store"&&$!==window.location.hostname?"https://"+$:window.location.origin}/m/${le.slug||B}`}:I;u.cachedBios.unshift(Re),window.appShell.toast(`Page created successfully: ${Re.url}`),window.appShell.copy(Re.url),a="list",C()}catch(V){window.appShell.toast(V.message||"Unable to reach server to publish bio page")}};return}if(n.length===0){e.innerHTML=`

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

      `;let v=()=>{a="catalog",C()};i("#btnLaunchTemplateCatalog").onclick=v;let A=i("#btnEmptyCreateBio");A&&(A.onclick=v);return}e.innerHTML=`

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

      ${n.map(v=>{let A=v.url||`${c}/m/${v.slug}`;return`

          <div class="page-row-card" data-slug="${v.slug}" data-title="${(v.title||"").toLowerCase()}" data-tagline="${(v.tagline||"").toLowerCase()}">

            <div class="page-row-main">

              <div class="page-wireframe-thumb" style="background:${v.color||"#00c6ff"}15;border-color:${v.color||"#00c6ff"}40;">

                <span style="font-weight:800;color:${v.color||"#ffffff"};">${v.title?v.title.slice(0,10):"Page"}</span>

                <div class="wireframe-bar" style="background:${v.color||"#00c6ff"};opacity:0.8;"></div>

                <div class="wireframe-bar"></div>

                <div class="wireframe-bar"></div>

              </div>

              <div class="page-row-info">

                <h3 class="page-row-title">

                  <a href="${A}" target="_blank" rel="noopener">${A} \u2197</a>

                </h3>

                <div class="page-row-tagline">${v.tagline||"Custom verified landing page"} \u2022 Created ${v.createdAt||"Recent"}</div>

                <div class="page-row-stats">

                  <span>\u{1F4CA} <b>${v.views||0}</b> views</span>

                  <span>\u{1F3AF} <b>${v.engagements||0}</b> engagements</span>

                </div>

              </div>

            </div>

            <div class="page-row-actions">

              <a class="auth-submit-btn page-live-btn" href="${A}" target="_blank" rel="noopener">

                \u{1F680} View Live Page

              </a>

              <button class="topbar-icon-btn" title="Copy Bio Link" onclick="window.appShell.copy('${A}')">\u{1F4CB}</button>

              <button class="topbar-icon-btn" title="Share QR" onclick="window.appShell.navigate('qr-detail', '${v.slug}')">\u25A6</button>

              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" onclick="window.appShell.deletePage('${v.slug}')">\u{1F5D1}\uFE0F</button>

            </div>

          </div>

        `}).join("")}

      </div>

      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2022 You've reached the end of your Pages \u2022

      </div>

    `;let x=i("#pageSearchInput");x&&(x.oninput=()=>{let v=x.value.toLowerCase().trim();P(".page-row-card").forEach(A=>{let S=!v||A.dataset.slug.includes(v)||A.dataset.title.includes(v)||A.dataset.tagline.includes(v);A.style.display=S?"flex":"none"})}),i("#btnLaunchTemplateCatalog").onclick=()=>{a="catalog",C()}}C()}var Ve=K(()=>{Y();Z()});async function at(e){let t=ee(),o=t.reduce((l,m)=>{let C=typeof m.clicks=="number"?m.clicks:Array.isArray(m.clicks)?m.clicks.length:0;return l+C},0),d=t.reduce((l,m)=>{let C=typeof m.scans=="number"?m.scans:parseInt(m.scans,10)||0;return l+C},0),n=0,c=[],a={mobile:0,desktop:0,tablet:0},r=[],g=JSON.parse(localStorage.getItem("hea_session")||"{}");try{if(g&&g.token){let l=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+g.token}});if(l.ok){let m=await l.json();m.totalClicks!==void 0&&(o=m.totalClicks),m.totalScans!==void 0&&(d=m.totalScans),m.uniqueVisitors!==void 0&&(n=m.uniqueVisitors),Array.isArray(m.topReferrers)&&(c=m.topReferrers),m.deviceBreakdown&&(a=m.deviceBreakdown),Array.isArray(m.recentClicks)&&(r=m.recentClicks)}}}catch{}let s="";c&&c.length>0?s=c.map(l=>{let m=Math.min(Math.max(l.percent||0,0),100);return`
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="color:#0b132b;font-weight:600;">${l.name||"Direct"}</span>
            <span style="color:#0070f3;font-weight:700;">${m}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${l.count||0})</span></span>
          </div>
          <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
            <div style="width:${m}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
          </div>
        </div>
      `}).join(""):s=`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4CA}</div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `;let b="";if(a.mobile>0||a.desktop>0||a.tablet>0?b=`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Mobile (iOS &amp; Android)</span>
          <span style="color:#059669;font-weight:700;">${a.mobile}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${a.mobile}%;height:100%;background:#059669;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Desktop (Windows &amp; Mac)</span>
          <span style="color:#0070f3;font-weight:700;">${a.desktop}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${a.desktop}%;height:100%;background:#0070f3;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Tablet</span>
          <span style="color:#8b5cf6;font-weight:700;">${a.tablet}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${a.tablet}%;height:100%;background:#8b5cf6;border-radius:99px;"></div>
        </div>
      </div>
    `:b=`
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
        <div style="font-size:32px;font-weight:800;color:#0070f3;" id="analyticsLiveClicks">${o}</div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b>${n}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;">${d}</div>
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
          ${s}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${b}
        </div>
      </div>
    </div>
  `,window.EventSource&&g&&g.token){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let l=new EventSource("/api/analytics/stream?token="+encodeURIComponent(g.token));window._analyticsEventSource=l,l.addEventListener("click",m=>{try{let C=document.getElementById("analyticsLiveClicks");if(C){let v=parseInt(C.textContent.replace(/,/g,""),10)||0;C.textContent=(v+1).toLocaleString()}let x=document.getElementById("analyticsLastUpdated");x&&(x.textContent="\xB7 Click recorded just now!")}catch{}})}catch{}}let p=i("#btnExportCSV");p&&(p.onclick=Ee);let f=i("#btnAIAnalyze");f&&(f.onclick=()=>{let l=i("#appAssistDrawer");l&&(l.hidden=!1);let m=i("#drawerChatInput");m&&(m.value=`Analyze my click analytics: I have ${t.length} links and ${o} total clicks. How can I increase conversion?`,i("#drawerChatForm")?.dispatchEvent(new Event("submit")))})}function st(e){e.innerHTML=`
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
  `;let t=()=>{let c=i("#campDestUrl")?.value.trim()||"https://example.com",a=i("#campName")?.value.trim()||"campaign",r=i("#campSource")?.value||"facebook",g=i("#campMedium")?.value||"cpc",s="";if(window.HeaUtm&&typeof window.HeaUtm.buildUtmUrl=="function")try{s=window.HeaUtm.buildUtmUrl(c,{utm_source:r,utm_medium:g,utm_campaign:a})}catch{s=`${c}${c.includes("?")?"&":"?"}utm_source=${encodeURIComponent(r)}&utm_medium=${encodeURIComponent(g)}&utm_campaign=${encodeURIComponent(a)}`}else s=`${c}${c.includes("?")?"&":"?"}utm_source=${encodeURIComponent(r)}&utm_medium=${encodeURIComponent(g)}&utm_campaign=${encodeURIComponent(a)}`;let b=i("#campPreviewUrl");return b&&(b.textContent=s),s};["#campDestUrl","#campName","#campSource","#campMedium"].forEach(c=>{let a=i(c);a&&(a.oninput=t)});let o=i("#btnCopyTaggedUrl");o&&(o.onclick=()=>window.appShell.copy(t()));let d=i("#btnShortenCampaign");d&&(d.onclick=async()=>{let c=i("#campDestUrl")?.value.trim();if(!c){T("Please enter a destination URL");return}let a=i("#campName")?.value.trim()||"campaign",r=i("#campSource")?.value||"social",g=i("#campMedium")?.value||"cpc";try{await me(c,"","healink.store",{title:`Campaign: ${a}`,tag:"Campaign",utm:{campaign:a,source:r,medium:g}}),T(`Campaign link created: ${a}`),n()}catch(s){T(`Failed to create campaign link: ${s.message}`)}});async function n(){let c=i("#campHeroStats"),a=i("#campaignsListContainer"),r=u.appUser&&u.appUser.token||(()=>{try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token}catch{return null}})();if(!r){c&&(c.innerHTML=`
          <div style="font-size:12px;color:#64748b;padding:8px 0;">Sign in to view real campaign telemetry</div>
        `),a&&(a.innerHTML=`
          <div style="text-align:center;padding:24px;color:#64748b;font-size:13px;">
            Please sign in to view live campaign attribution metrics.
          </div>
        `);return}try{let g=await fetch("/api/analytics/overview?range=30d",{headers:{Authorization:`Bearer ${r}`}});if(!g.ok)throw new Error("HTTP "+g.status);let s=await g.json(),b=Array.isArray(s.byCampaign)?s.byCampaign:[],y=Array.isArray(s.bySource)?s.bySource:[];if(c)if(b.length===0&&y.length===0)c.innerHTML=`
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 0;">
              <span style="font-size:16px;">\u{1F3AF}</span>
              <span style="font-size:12px;font-weight:600;color:#0b132b;">No campaign clicks yet</span>
              <span style="font-size:11px;color:#94a3b8;">Zero fake data \u2022 Live attribution ready</span>
            </div>
          `;else{let p=b.slice(0,3).map(f=>`
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#0b132b;background:#ffffff;padding:5px 10px;border-radius:6px;border:1px solid #e2e8f0;">
              <span style="font-weight:600;">${f.campaign||"Direct"}</span>
              <b>${f.count} ${f.count===1?"click":"clicks"} (${f.percent}%)</b>
            </div>
          `).join("");c.innerHTML=p}a&&(b.length===0?a.innerHTML=`
            <div style="text-align:center;padding:32px 16px;color:#64748b;">
              <div style="font-size:28px;margin-bottom:8px;">\u{1F3AF}</div>
              <p style="margin:0 0 6px;font-weight:600;color:#0b132b;">No campaign clicks tracked yet</p>
              <p style="margin:0;font-size:13px;color:#64748b;">Shorten a campaign URL above to track channel attribution and conversion rates.</p>
            </div>
          `:a.innerHTML=`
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
                  ${b.map(p=>`
                    <tr style="border-bottom:1px solid #f1f5f9;">
                      <td style="padding:12px;font-weight:600;color:#0b132b;">\u{1F3F7}\uFE0F ${p.campaign}</td>
                      <td style="padding:12px;color:#0b132b;font-weight:700;">${p.count.toLocaleString()}</td>
                      <td style="padding:12px;color:#64748b;">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <div style="flex:1;max-width:80px;height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;">
                            <div style="width:${p.percent}%;height:100%;background:#6366f1;"></div>
                          </div>
                          <span style="font-size:11px;font-weight:600;">${p.percent}%</span>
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
          `)}catch{c&&(c.innerHTML='<div style="font-size:12px;color:#94a3b8;">Attribution offline</div>'),a&&(a.innerHTML='<div style="text-align:center;padding:24px;color:#ef4444;font-size:12px;">Failed to load campaign telemetry.</div>')}}n()}var rt=K(()=>{Y();Z();Te()});function lt(e){let t="ai";function o(){e.innerHTML=`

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

    `,i("#tabDomainSearch").onclick=()=>{t="search",o()},i("#tabDomainAi").onclick=()=>{t="ai",o()};let d=i("#domainTabContent");if(d)if(t==="ai"){d.innerHTML=`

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

      `;let n=i("#domainAiInput"),c=i("#domainCharCount"),a=i("#btnGenerateAiDomains"),r=i("#domainAiResults");n&&c&&(n.oninput=()=>{c.textContent=`${n.value.length}/200`},n.onkeydown=g=>{g.key==="Enter"&&a?.click()}),a&&r&&(a.onclick=()=>{let g=(n?.value||"").trim(),s=g?g.toLowerCase().replace(/[^a-z0-9]/g,""):"brand";r.innerHTML=`

            <div style="margin-top:16px;">

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

              <div class="skeleton-line"></div>

            </div>

          `,setTimeout(()=>{let b=[{ext:".link",badge:"Popular"},{ext:".store",badge:"Ecommerce"},{ext:".bio",badge:"Creator"},{ext:".chat",badge:"Community"},{ext:".io",badge:"Tech"},{ext:".app",badge:"Mobile"},{ext:".me",badge:"Personal"},{ext:".agency",badge:"Services"}],y=[`${s}.link`,`${s}.store`,`${s}.bio`,`get${s}.com`,`${s}.chat`,`${s}hq.io`,`${s}.app`,`${s}.agency`];r.innerHTML=`

              <div class="dash-white-card" style="padding:8px 20px;">

                ${y.map((p,f)=>`

                  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:${f===y.length-1?"none":"1px solid #f1f5f9"};">

                    <div style="display:flex;align-items:center;gap:12px;">

                      <span style="font-size:18px;color:#0070f3;">\u{1F310}</span>

                      <div>

                        <b style="color:#0b132b;font-size:15.5px;font-weight:800;letter-spacing:-0.01em;">${p}</b>

                        <span style="font-size:11px;color:#059669;margin-left:8px;background:rgba(16,185,129,0.12);padding:2px 7px;border-radius:4px;font-weight:700;">Available</span>

                      </div>

                    </div>

                    <button class="sso-btn btn-claim-domain" data-domain="${p}" style="width:auto;padding:8px 18px;font-size:13px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:700;background:#ffffff;">

                      ${u.appUser.isPro?"Connect domain":"Upgrade to claim"}

                    </button>

                  </div>

                `).join("")}

              </div>

              <div style="text-align:center;color:#64748b;font-size:13px;margin:30px 0;">

                \u2014 You've reached the end of your results \u2014

              </div>

            `,P(".btn-claim-domain").forEach(p=>{p.onclick=()=>{let f=p.dataset.domain;u.appUser.isPro?(window.appShell.toast(`Domain ${f} selected. Connect it via CNAME below.`),t="search",o()):(window.appShell.toast(`Selected domain: ${f}. Upgrading to claim...`),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}})},450)})}else{d.innerHTML=`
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
      `;let n=i("#btnAddDomain");n&&(n.onclick=async()=>{let a=i("#customDomainInput")?.value.trim();if(!a){T("Please enter a valid domain name");return}try{let r=JSON.parse(localStorage.getItem("hea_session")||"{}");if(!r||!r.token){T("Please sign in to connect custom domains");return}let g=await fetch("/api/domains",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r.token},body:JSON.stringify({domain:a})}),s=await g.json();if(!g.ok)throw new Error(s.error||"Failed to connect domain");T(`Domain "${a}" added! Please configure DNS to verify.`),c()}catch(r){T(`Error: ${r.message}`)}});async function c(){let a=i("#domainsListContainer");if(!a)return;let g=JSON.parse(localStorage.getItem("hea_session")||"{}").token||u.appUser&&u.appUser.token,s=`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
            <div>
              <b style="color:#0b132b;font-size:15px;font-weight:700;">healink.store</b>
              <div style="font-size:12px;color:#64748b;">Default Platform Domain \xB7 SSL Active</div>
            </div>
            <span style="background:rgba(16,185,129,0.15);color:#10b981;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u2713 Primary</span>
          </div>
        `;if(!g){a.innerHTML=s;return}try{let b=await fetch("/api/domains",{headers:{Authorization:"Bearer "+g}});if(!b.ok)throw new Error("HTTP "+b.status);let y=await b.json(),f=(Array.isArray(y.domains)?y.domains:[]).map(l=>{let m=l._id||l.id||l.domain,C=l.status==="active",x=l.status==="failed",v=C?'<span style="background:rgba(16,185,129,0.15);color:#10b981;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F7E2} Active</span>':x?'<span style="background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F534} Verification Failed</span>':'<span style="background:rgba(245,158,11,0.12);color:#d97706;font-weight:700;font-size:12px;padding:4px 10px;border-radius:6px;">\u{1F7E1} Pending DNS</span>';return`
              <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <div>
                    <b style="color:#0070f3;font-size:15px;font-weight:700;">${l.domain}</b>
                    <div style="font-size:12px;color:#64748b;margin-top:2px;">
                      CNAME: <code>${l.cnameTarget||"cname.healink.store"}</code>
                      ${l.verificationToken?` \xB7 TXT: <code style="font-size:11px;">${l.verificationToken}</code>`:""}
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;">
                    ${v}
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
                ${l.lastError?`
                  <div style="font-size:11.5px;color:#ef4444;background:#fef2f2;padding:6px 10px;border-radius:6px;border:1px solid #fee2e2;">
                    \u26A0\uFE0F ${l.lastError}
                  </div>
                `:""}
              </div>
            `}).join("");a.innerHTML=s+f,P(".btn-verify-dns").forEach(l=>{l.onclick=async()=>{let m=l.dataset.id;l.textContent="Verifying...";try{let x=await(await fetch(`/api/domains/${encodeURIComponent(m)}/verify`,{method:"POST",headers:{Authorization:"Bearer "+g}})).json();x.verified?T("\u{1F389} Domain verified and active!"):T("\u26A0\uFE0F "+(x.error||"Verification check failed. Check DNS propagation.")),c()}catch(C){T("Verification error: "+C.message),c()}}}),P(".btn-delete-domain").forEach(l=>{l.onclick=async()=>{let m=l.dataset.id;if(confirm("Are you sure you want to remove this domain?"))try{let C=await fetch(`/api/domains/${encodeURIComponent(m)}`,{method:"DELETE",headers:{Authorization:"Bearer "+g}});if(C.ok)T("Custom domain removed"),c();else{let x=await C.json();T("Error: "+x.error)}}catch(C){T("Error: "+C.message)}}})}catch{a.innerHTML=s}}c()}}o()}var dt=K(()=>{Y()});function ct(e){let t=[{name:"Adobe Express",cat:"Creative",desc:"Add short links and QR Codes to your designs without switching apps",icon:"\u{1F3A8}"},{name:"Authvia",cat:"CRM & Sales",desc:"Turn text messages into a payment channel with trackable short links",icon:"\u{1F4B3}"},{name:"HEA app for Android",cat:"Mobile App",desc:"Create and share short links from your Android phone",icon:"\u{1F916}"},{name:"HEA app for iPhone",cat:"Mobile App",desc:"Create, share, and track from your iPhone or iPad",icon:"\u{1F34F}"},{name:"HEA Model Context Protocol (MCP)",cat:"AI",desc:"Get the full power of HEA Link inside any AI assistant",icon:"\u2699\uFE0F"},{name:"Blog2Social",cat:"Automation",desc:"Automatically generate short links for your social posts and manage in one place",icon:"\u{1F504}"}],o=["All","AI","Automation","Creative","CRM & Sales","Mobile App"],d="All";function n(){let c=d==="All"?t:t.filter(a=>a.cat===d);e.innerHTML=`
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
        ${o.map(a=>`
          <button type="button" class="home-type-tab int-cat-pill ${d===a?"active":""}" data-cat="${a}" style="white-space:nowrap;padding:6px 14px;font-size:12px;">${a}</button>
        `).join("")}
      </div>

      <div class="dash-grid-3 integrations-grid" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:20px;">
        ${c.map(a=>`
          <div class="integration-card-white" style="cursor:pointer;" onclick="window.location.href='/integrations'">
            <div style="font-size:28px;margin-bottom:12px;">${a.icon}</div>
            <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:0 0 6px;">${a.name}</h4>
            <p style="color:#64748b;font-size:13px;line-height:1.4;margin:0;">${a.desc}</p>
          </div>
        `).join("")}
      </div>
    `,e.querySelectorAll(".int-cat-pill").forEach(a=>{a.onclick=()=>{d=a.dataset.cat||"All",n()}})}n()}var pt=K(()=>{});function Ge(e){let t=i("#appAssistDrawer"),o=i("#drawerAiContent"),d=i("#drawerSettingsContent"),n=i("#drawerChatForm"),c=i("#drawerTitle"),a=i("#drawerCloseBtn"),r=i(".drawer-drag-handle");if(r&&t&&!r._bound){r._bound=!0;let g=0;r.addEventListener("touchstart",s=>{g=s.touches[0].clientY},{passive:!0}),r.addEventListener("touchmove",s=>{s.touches[0].clientY-g>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(o&&(o.hidden=!0),n&&(n.style.display="none"),d&&(d.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(o&&(o.hidden=!0),n&&(n.style.display="none"),d&&(d.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(o&&(o.hidden=!1),n&&(n.style.display=""),d&&(d.hidden=!0),c&&(c.innerHTML="<span>\u2728</span> HEA Assist"),a&&(a.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function ft(e){Ge("settings"),e.innerHTML=`
    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Settings &amp; Workspace</h2>
          <span class="view-header-badge" style="background:rgba(100,116,139,0.1);color:#475569;border:1px solid rgba(100,116,139,0.25);">
            <span>\u2699\uFE0F</span> Workspace
          </span>
        </div>
        <p class="view-subtitle">
          Manage your personal profile, team members, organization details, custom domains, and billing.
        </p>
      </div>
      <div class="header-actions-col">
        <div class="assist-status-pill" style="background:rgba(245,158,11,0.1);color:#b45309;border-color:rgba(245,158,11,0.3);">
          <span>\u{1F451}</span> Core PRO Active
        </div>
      </div>
    </div>
    <div class="settings-layout-wrap">
      <!-- In-Page Settings Sub-Navigation Card -->
      <aside class="settings-subnav-aside">
        <div class="settings-nav-group">
          <div class="settings-nav-group-title">PERSONAL</div>
          <button type="button" class="settings-nav-btn active" data-target="setSectionProfile">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span>Profile</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionSecurity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span>Security &amp; Password</span>
          </button>
          <button type="button" class="settings-nav-btn" onclick="window.appShell.navigate('integrations')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66 4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m5.66-5.66 4.24-4.24"></path></svg>
            <span>Integrations</span>
          </button>
        </div>

        <div class="settings-nav-group">
          <div class="settings-nav-group-title">WORKSPACE &amp; ACCOUNT</div>
          <div class="settings-org-badge">
            <span>\u{1F3E2}</span> <span>${u.appUser.orgId||"hea-workspace-default"}</span>
          </div>
          <button type="button" class="settings-nav-btn" data-target="setSectionAccountDetails">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <span>Account details</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionBilling">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
            <span>Billing and usage</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionUsers">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            <span>Users &amp; Team</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionSso">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-1-1l2 2M11 13l3.5-3.5a2.12 2.12 0 1 0-3-3L8 10l-4 4v4h4l3-3z"></path></svg>
            <span>Single sign-on</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionDeepLinks">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
            <span>Mobile deep links</span>
          </button>
          <button type="button" class="settings-nav-btn" data-target="setSectionEmails">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            <span>Email Preferences</span>
          </button>
        </div>
      </aside>

      <!-- Right Content Area -->
      <div class="settings-content-main">
      <!-- Mobile Quick Tabs -->
      <div class="settings-mobile-tabs" id="settingsMobileTabs">
        <button class="settings-m-tab active" data-nav="profile">Profile</button>
        <button class="settings-m-tab" data-nav="account-details">Account</button>
        <button class="settings-m-tab" data-nav="billing">Billing</button>
        <button class="settings-m-tab" data-nav="users">Users</button>
        <button class="settings-m-tab" data-nav="sso">SSO</button>
        <button class="settings-m-tab" data-nav="deeplinks">Deep Links</button>
        <button class="settings-m-tab" data-nav="emails">Emails</button>
        <button class="settings-m-tab" data-nav="security">Security</button>
        <button class="settings-m-tab" data-nav="sessions">Sessions</button>
      </div>

      <div class="settings-main-panel settings-center-card">
        <!-- 1. Profile Section -->
        <div id="setSectionProfile" class="settings-content-section">
          <h2 style="font-size:30px;font-weight:800;color:#0070f3;margin:0 0 16px;">Profile</h2>
          <h3 style="font-size:18px;font-weight:800;color:#0b132b;margin:0 0 14px;">Preferences</h3>

          <div class="create-link-field">
            <label>Display name</label>
            <input type="text" id="setDisplayName" value="${u.appUser.name}">
          </div>

          <button class="sso-btn" style="width:auto;padding:8px 18px;margin-bottom:28px;" onclick="window.appShell.updateDisplayName()">
            Update display name
          </button>

          <div class="create-link-field">
            <label>Language</label>
            <div style="font-size:13px;color:#64748b;margin-bottom:8px;">
              HEA Link uses your browser's language by default. Select a language below to override this setting. Applies to your HEA Link experience, emails you receive from HEA Link, and emails sent on your behalf.
            </div>
            <select class="home-domain-select" style="max-width:320px;">
              <option selected>Automatic</option>
              <option>English</option>
              <option>Urdu</option>
            </select>
          </div>

          <button class="sso-btn" style="width:auto;padding:8px 18px;margin-bottom:32px;" onclick="window.appShell.toast('Language preference saved')">
            Update language
          </button>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 2. Account Details Section -->
        <div id="setSectionAccountDetails" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Account details</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Manage your workspace identity, organization settings, and account identifiers.
          </p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;">
              <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Organization ID</div>
              <div style="font-size:14px;font-weight:700;color:#0b132b;margin-top:4px;word-break:break-all;">${u.appUser.orgId||"hea-workspace-default"}</div>
            </div>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;">
              <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Workspace Name</div>
              <div style="font-size:14px;font-weight:700;color:#0b132b;margin-top:4px;">${u.appUser.org||"My Workspace"}</div>
            </div>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;">
              <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Account Status</div>
              <div style="font-size:14px;font-weight:700;color:#10b981;margin-top:4px;">Active (Free Tier)</div>
            </div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 3. Billing & Usage Section -->
        <div id="setSectionBilling" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Billing and usage</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Overview of your subscription tier, monthly link creation limits, and usage analytics.
          </p>
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-size:15px;font-weight:800;color:#0070f3;">Current Plan: Free Starter</div>
              <div style="font-size:13px;color:#475569;margin-top:3px;">You have used 3 of 10 monthly branded links.</div>
            </div>
            <button type="button" class="auth-submit-btn" style="margin:0;padding:8px 18px;width:auto;" onclick="if(typeof window.openCheckoutModal==='function') window.openCheckoutModal('pro');">Upgrade Plan</button>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 4. Users & Team Section -->
        <div id="setSectionUsers" class="settings-content-section">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
            <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0;">Users &amp; Team</h3>
            <span id="teamSeatUsageBadge" style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">1 Active Seat</span>
          </div>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Manage team members, roles (Admin, Editor, Viewer), and invite collaborators to your active workspace.
          </p>
          <div id="teamMembersListContainer" style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#ffffff;display:grid;place-items:center;font-weight:700;font-size:13px;">${(u.appUser.name||"HA").substring(0,2).toUpperCase()}</div>
                <div>
                  <div style="font-weight:700;color:#0b132b;font-size:14px;">${u.appUser.name} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
                  <div style="font-size:12px;color:#64748b;">${u.appUser.email}</div>
                </div>
              </div>
              <button type="button" class="sso-btn" style="width:auto;padding:6px 16px;font-size:13px;" onclick="const m=document.getElementById('inviteMemberModal');if(m)m.hidden=false;">+ Invite Member</button>
            </div>
          </div>
          <div id="teamPendingInvitesContainer" style="display:none;margin-top:14px;">
            <h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 8px;">Pending Invitations</h4>
            <div id="pendingInvitesList" style="display:flex;flex-direction:column;gap:8px;"></div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 4B. Workspace Audit Logs Section -->
        <div id="setSectionAuditLogs" class="settings-content-section">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
            <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0;">Workspace Audit Logs</h3>
            <button type="button" id="btnExportAuditLogs" class="btn sm ghost" style="font-size:12px;padding:6px 14px;border-radius:8px;">\u{1F4E5} Export CSV</button>
          </div>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Tamper-evident trail of member events, role modifications, link deletions, and security settings.
          </p>
          <div id="auditLogsContainer" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;">
            <div style="color:#64748b;font-size:13px;text-align:center;padding:20px 0;">Loading workspace audit history...</div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 5. Single Sign-on & Discovery -->
        <div id="setSectionSso" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Single sign-on &amp; Account discovery</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Enforce enterprise authentication and domain auto-discovery for your organization members.
          </p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 / Okta / Azure AD</div>
              <div style="font-size:12px;color:#64748b;margin-top:2px;">Available for Enterprise organization accounts.</div>
            </div>
            <span class="pro-chip" style="font-size:11px;padding:4px 10px;background:#0070f3;color:#ffffff;border-radius:99px;font-weight:700;">ENTERPRISE</span>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 6. Mobile Deep Links -->
        <div id="setSectionDeepLinks" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Mobile deep links</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Route your audience directly into iOS and Android apps with Universal Links and App Links.
          </p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;margin-bottom:16px;">
            <div style="font-size:13px;color:#0b132b;font-weight:600;">Associated Domains Status: <span style="color:#10b981;font-weight:700;">Ready</span></div>
            <div style="font-size:12px;color:#64748b;margin-top:4px;">iOS Universal Links &amp; Android App Links are routed automatically through healink.store shortlinks.</div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 7. Email Addresses -->
        <div id="setSectionEmails" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Email addresses</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;">
            Select or add a new email address to receive notifications. Only verified emails can be designated as the primary email address, which is used to log in.
          </p>

          <table class="settings-email-table">
            <thead>
              <tr>
                <th>Email address</th>
                <th>Status</th>
                <th>Primary</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>${u.appUser.email}</b></td>
                <td><span style="color:#10b981;font-size:13px;font-weight:700;">\u2713 Verified</span></td>
                <td><input type="radio" name="primaryEmail" checked style="accent-color:#0066ff;"></td>
              </tr>
            </tbody>
          </table>

          <div style="display:flex;gap:12px;margin-bottom:32px;flex-wrap:wrap;">
            <button class="sso-btn" style="width:auto;padding:8px 16px;" onclick="alert('Add new email modal')">Add new email</button>
            <button class="auth-submit-btn" style="margin:0;padding:8px 18px;" onclick="window.appShell.toast('Primary email updated')">Update primary email</button>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 8. Security & Authentication -->
        <div id="setSectionSecurity" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">Security &amp; authentication</h3>
          <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
          <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You will be required to login after changing your password</div>

          <div class="create-link-field"><label>Current password</label><input type="password" id="setCurPass" placeholder="Enter your current password"></div>
          <div class="create-link-field"><label>New password</label><input type="password" id="setNewPass" placeholder="Create a strong new password (min. 8 characters)"></div>
          <div class="create-link-field"><label>Confirm new password</label><input type="password" id="setConfPass" placeholder="Re-enter your new password"></div>

          <button class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:32px;">
            Change password
          </button>

          <div class="settings-section-divider"></div>

          <!-- 2-Factor Authentication -->
          <div id="setSection2FA" class="settings-content-section">
            <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 14px;">2-Factor authentication</h3>
            <div class="create-link-field">
              <label>Select country code</label>
              <select class="home-domain-select" style="max-width:320px;">
                <option selected>Pakistan (+92)</option>
                <option>United States (+1)</option>
                <option>United Kingdom (+44)</option>
                <option>United Arab Emirates (+971)</option>
              </select>
            </div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 9. Active Sessions -->
        <div id="setSectionSessions" class="settings-content-section">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
            <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0;">Active Sessions</h3>
            <button class="auth-submit-btn" style="margin:0;padding:8px 16px;font-size:13px;" onclick="window.appShell.toast('Logged out of all other sessions')">
              Log out of all sessions
            </button>
          </div>
          <div style="font-size:13px;color:#0b132b;padding:12px 0;border-bottom:1px solid #e2e8f0;">
            <b>Email Address Added</b>: ${u.appUser.email} <span style="float:right;color:#64748b;">Oct 30, 2026 7:26 AM PDT</span>
            <div style="color:#64748b;font-size:12px;margin-top:2px;">(${u.appUser.isp||"Broadband"}) (PK, PB, ${u.appUser.city||"Lahore"})</div>
          </div>
          <div style="font-size:13px;color:#0b132b;padding:12px 0;">
            <b>Current Active Session</b> <span style="float:right;color:#64748b;">Live Now</span>
            <div style="color:#64748b;font-size:12px;margin-top:2px;">(${u.appUser.isp||"Broadband"}) (PK, PB, ${u.appUser.city||"Lahore"})</div>
          </div>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 10. SAR Report -->
        <div id="setSectionSar" class="settings-content-section">
          <h3 style="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;">SAR Report</h3>
          <p style="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;">
            Click to request a Subject Access Request (SAR Report) of all your Personal Information stored by HEA Link. Once requested, in compliance with your local regulations, we will reply to your request via email.
          </p>
          <button class="auth-submit-btn" style="width:max-content;padding:10px 24px;margin-bottom:32px;" onclick="window.appShell.toast('SAR Report request submitted')">
            Request report
          </button>
        </div>

        <div class="settings-section-divider"></div>

        <!-- 11. Delete Account -->
        <div id="setSectionDelete" class="settings-content-section">
          <button class="auth-submit-btn" style="background:#dc2626 !important;width:max-content;padding:10px 24px;" onclick="if(confirm('Are you sure you want to delete your account?')){ localStorage.clear(); sessionStorage.clear(); window.location.href='/'; }">
            Delete account
          </button>
        </div>
      </div>
    </div>
  </div>
  `;let t=i("#btnUpdatePass");t&&(t.onclick=async()=>{let d=i("#setCurPass")?.value,n=i("#setNewPass")?.value,c=i("#setConfPass")?.value;if(!d||!n){T("Please enter current and new password");return}if(n!==c){T("New passwords do not match");return}if(n.length<6){T("Password must be at least 6 characters");return}try{let a=_();if(!a){W();return}let r=await fetch("/api/auth/change-password",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+a},body:JSON.stringify({currentPassword:d,newPassword:n})}),g=await r.json().catch(()=>({}));r.ok?(T("Password updated! Please log in again."),setTimeout(()=>{W()},1200)):T(g.error||"Failed to change password")}catch{T("Unable to reach server to update password")}}),P(".settings-subnav-aside .settings-nav-btn").forEach(d=>{d.onclick=()=>{let n=d.dataset.target;if(!n)return;P(".settings-subnav-aside .settings-nav-btn").forEach(a=>a.classList.remove("active")),d.classList.add("active");let c=document.getElementById(n);c&&c.scrollIntoView({behavior:"auto",block:"start"})}}),P("#settingsMobileTabs .settings-m-tab").forEach(d=>{d.onclick=()=>{let n=d.dataset.nav,c={profile:"setSectionProfile","account-details":"setSectionAccountDetails",billing:"setSectionBilling",users:"setSectionUsers",sso:"setSectionSso",deeplinks:"setSectionDeepLinks",emails:"setSectionEmails",security:"setSectionSecurity",sessions:"setSectionSessions"},a=document.getElementById(c[n]||"setSectionProfile");a&&a.scrollIntoView({behavior:"auto",block:"start"})}});let o=document.getElementById("appMainPane");if(o){let d=[{id:"setSectionProfile",target:"setSectionProfile",nav:"profile"},{id:"setSectionSecurity",target:"setSectionSecurity",nav:"security"},{id:"setSectionAccountDetails",target:"setSectionAccountDetails",nav:"account-details"},{id:"setSectionBilling",target:"setSectionBilling",nav:"billing"},{id:"setSectionUsers",target:"setSectionUsers",nav:"users"},{id:"setSectionSso",target:"setSectionSso",nav:"sso"},{id:"setSectionDeepLinks",target:"setSectionDeepLinks",nav:"deeplinks"},{id:"setSectionEmails",target:"setSectionEmails",nav:"emails"},{id:"setSectionSessions",target:"setSectionAccountDetails",nav:"sessions"}];o.onscroll=()=>{let n=o.scrollTop+140;for(let c=d.length-1;c>=0;c--){let a=document.getElementById(d[c].id);if(a&&a.offsetTop<=n){P(".settings-subnav-aside .settings-nav-btn").forEach(s=>{s.classList.toggle("active",s.dataset.target===d[c].target)}),P("#settingsMobileTabs .settings-m-tab").forEach(s=>{s.classList.toggle("active",s.dataset.nav===d[c].nav)});break}}}}}async function gt(e){e.innerHTML=`
    <div class="view-header">
      <div class="header-title-col">
        <h2>API Keys</h2>
        <p class="view-subtitle">Create and revoke developer keys scoped to your signed-in account (${pe(u.appUser.email||"")}).</p>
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
  `;async function t(){let d=i("#apiKeysList"),n=_();if(!(!d||!n))try{let c=await fetch("/api/keys",{headers:{Authorization:"Bearer "+n}});if(c.status===401){W();return}let a=await c.json(),r=Array.isArray(a.keys)?a.keys:[];if(r.length===0){d.innerHTML='<div style="padding:12px 0;color:#64748b;">No API keys created yet.</div>';return}d.innerHTML=r.map(g=>{let s=g.keyId||g._id||g.id;return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #f1f5f9;">
            <div>
              <div style="font-weight:700;color:#0b132b;">${pe(g.name||"API Key")}</div>
              <div style="font-size:12px;color:#64748b;">Prefix: <code>${pe(g.prefix||"hea_live_")}...</code></div>
            </div>
            <button type="button" class="btn-revoke-key" data-id="${pe(s)}" style="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Revoke</button>
          </div>
        `}).join(""),d.querySelectorAll(".btn-revoke-key").forEach(g=>{g.onclick=async()=>{let s=g.dataset.id;(await fetch("/api/keys/"+encodeURIComponent(s),{method:"DELETE",headers:{Authorization:"Bearer "+_()}})).ok?(T("API key revoked"),t()):T("Failed to revoke API key")}})}catch{d.innerHTML='<div style="color:#ef4444;">Unable to load API keys.</div>'}}let o=i("#btnGenerateApiKey");o&&(o.onclick=async()=>{let d=(i("#apiKeyNameInput")?.value||"").trim();if(!d){T("Enter a key name");return}let n=await fetch("/api/keys",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+_()},body:JSON.stringify({name:d})}),c=await n.json().catch(()=>({}));if(!n.ok){let r=c.error&&c.error.message||c.error||"Failed to generate API key";if(T(r),n.status===403){let g=i("#apiKeyRawReveal");g&&(g.style.display="block",g.style.background="#fffbeb",g.style.borderColor="#fde68a",g.style.color="#92400e",g.innerHTML=`${pe(r)} <button type="button" onclick="if(typeof window.openCheckoutModal==='function') window.openCheckoutModal('pro');" style="margin-left:8px;padding:4px 10px;border:none;border-radius:6px;background:#0070f3;color:#fff;font-weight:700;cursor:pointer;">Upgrade</button>`)}return}let a=i("#apiKeyRawReveal");a&&c.rawKey&&(a.style.display="block",a.style.background="#ecfdf5",a.style.borderColor="#a7f3d0",a.style.color="#065f46",a.innerHTML=`<strong>Copy now (shown once):</strong> <code>${pe(c.rawKey)}</code>`),i("#apiKeyNameInput")&&(i("#apiKeyNameInput").value=""),T("API Key generated"),t()}),t()}var ht=K(()=>{Y();Z()});async function ut(e){let t=[],o="all";function d(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function n(p){if(!p)return"";let f=new Date,l=new Date(p),m=Math.floor((f-l)/1e3);if(m<60)return"Just now";let C=Math.floor(m/60);if(C<60)return`${C}m ago`;let x=Math.floor(C/60);if(x<24)return`${x}h ago`;let v=Math.floor(x/24);return v<7?`${v}d ago`:l.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function c(){let p=t.filter(m=>m.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(m=>{m.textContent=p,m.style.display=p>0?"":"none"});let l=document.getElementById("notifCountBadge");l&&(l.textContent=p+" New",l.style.display=p>0?"":"none")}function a(){let p=document.getElementById("notifItemsList");if(!p)return;let f=t;if(o==="unread"?f=t.filter(l=>l.unread):o==="links"?f=t.filter(l=>l.category==="links"):o==="system"&&(f=t.filter(l=>l.category==="system"||l.category==="billing")),f.length===0){p.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon">\u{1F514}</div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}p.innerHTML=f.map(l=>`
      <div class="notif-item-card ${l.unread?"unread":""}" data-id="${l.id}">
        <div class="notif-item-icon-box" style="background:${l.iconBg};color:${l.iconColor};">
          ${l.icon}
        </div>
        <div class="notif-item-content">
          <div class="notif-item-header">
            <div style="display:flex;align-items:center;gap:6px;">
              <h4 class="notif-item-title">${l.title}</h4>
              ${l.unread?'<span class="notif-unread-dot" title="Unread"></span>':""}
            </div>
            <span class="notif-item-time">${l.time}</span>
          </div>
          <p class="notif-item-desc">${l.desc}</p>
          <div class="notif-item-footer">
            ${l.actionTab?`
              <button type="button" class="notif-item-cta-btn" data-tab="${l.actionTab}">
                ${l.actionLabel}
              </button>
            `:""}
            <button type="button" class="notif-dismiss-btn" data-dismiss="${l.id}" title="Remove notification" style="margin-left:auto;background:none;border:none;color:#94a3b8;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:4px;">
              \u2715 Dismiss
            </button>
          </div>
        </div>
      </div>
    `).join(""),p.querySelectorAll(".notif-item-cta-btn").forEach(l=>{l.onclick=()=>{let m=l.dataset.tab;m&&R(m)}}),p.querySelectorAll(".notif-dismiss-btn").forEach(l=>{l.onclick=async()=>{let m=l.dataset.dismiss;t=t.filter(x=>x.id!==m),c(),a(),T("Notification dismissed");let C=d();if(C)try{await fetch(`/api/notifications/${encodeURIComponent(m)}`,{method:"DELETE",headers:{Authorization:"Bearer "+C}})}catch{}}})}e.innerHTML=`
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
  `;let r=d();if(r)try{let p=await fetch("/api/notifications",{headers:{Authorization:"Bearer "+r}});if(p.ok){let f=await p.json();Array.isArray(f.notifications)&&(t=f.notifications.map(l=>{let m=l.type.includes("link"),C=l.type.includes("domain"),x=l.type.includes("payment");return{id:l.id,category:m?"links":"system",icon:m?"\u{1F525}":C?"\u{1F310}":x?"\u{1F451}":"\u{1F514}",iconBg:m?"#e0f2fe":C?"#dcfce7":x?"#fef3c7":"#f1f5f9",iconColor:m?"#0A6CFF":C?"#10b981":x?"#d97706":"#64748b",title:l.title,desc:l.body,time:n(l.createdAt),unread:!l.read,actionTab:l.link?l.link.replace(/^#/,""):"",actionLabel:l.link?"View Details \u2192":""}}))}}catch(p){console.warn("Notifications fetch error:",p)}a(),c();let g=e.querySelector('.notif-filter-pill[data-filter="all"]');g&&(g.textContent=`All (${t.length})`);let s=e.querySelector('.notif-filter-pill[data-filter="unread"]');s&&(s.textContent=`Unread (${t.filter(p=>p.unread).length})`);let b=document.getElementById("markAllReadBtn");b&&(b.onclick=async()=>{if(t.forEach(p=>{p.unread=!1}),c(),a(),s&&(s.textContent="Unread (0)"),T("All notifications marked as read"),r)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r},body:JSON.stringify({all:!0})})}catch{}});let y=document.getElementById("clearAllNotifsBtn");y&&(y.onclick=async()=>{if(confirm("Clear all notifications?")){let p=t.map(f=>f.id);if(t=[],c(),a(),g&&(g.textContent="All (0)"),s&&(s.textContent="Unread (0)"),T("All notifications cleared"),r)for(let f of p)fetch(`/api/notifications/${encodeURIComponent(f)}`,{method:"DELETE",headers:{Authorization:"Bearer "+r}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(p=>{p.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(f=>f.classList.remove("active")),p.classList.add("active"),o=p.dataset.filter,a()}})}var bt=K(()=>{Y();Z()});function Dt(e){let t=(e||"").toLowerCase(),o=ee();if(/title|catchy|headline|name|subject/i.test(t))return`\u{1F4A1} <b>High-Converting Title Recommendations:</b><br><br>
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
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let d=o.length,n=o.reduce((c,a)=>{let r=typeof a.clicks=="number"?a.clicks:Array.isArray(a.clicks)?a.clicks.length:0;return c+r},0);return`\u{1F4CA} <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${d}</b><br>
\u2022 Total Recorded Clicks: <b>${n}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;">\u{1F4A1} <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`\u2728 <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, UTM templates, bio page tips, or click breakdowns!</small>`}function mt(e){let t=ee(),o=t.reduce((p,f)=>p+(parseInt(f.clicks,10)||0),0);o===0&&(o=24892),e.innerHTML=`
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
                  Hello <b>${(u.appUser.name||"Fury").split(" ")[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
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
                <span class="tool-stat-val" style="color:#0A6CFF;font-weight:700;">${o.toLocaleString()}</span>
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
  `;let d=i("#assistPageForm"),n=i("#assistPageInput"),c=i("#assistPageLog"),a=i("#assistResetBtn"),r=()=>{c&&(c.scrollTop=c.scrollHeight)};function g(p){if(!p||!c)return;let f=document.createElement("div");f.className="assist-msg user",f.innerHTML=`
      <div class="msg-avatar">${(u.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${p.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,c.appendChild(f),r();let l=document.createElement("div");l.className="assist-msg ai is-typing",l.innerHTML=`
      <div class="msg-avatar">\u2728</div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,c.appendChild(l),r(),setTimeout(()=>{l.parentNode&&l.parentNode.removeChild(l);let m=Dt(p),C=document.createElement("div");C.className="assist-msg ai",C.innerHTML=`
        <div class="msg-avatar">\u2728</div>
        <div class="msg-body">
          <div class="msg-text">${m}</div>
          <div class="msg-time">Just now \xB7 Neural Core v2.5</div>
        </div>
      `,c.appendChild(C),r()},420)}d&&n&&(d.onsubmit=p=>{p.preventDefault();let f=n.value.trim();f&&(n.value="",g(f))}),P(".assist-chip").forEach(p=>{p.onclick=()=>{let f=p.dataset.prompt;f&&g(f)}}),P(".preset-prompt-btn").forEach(p=>{p.onclick=()=>{let f=p.dataset.preset;f&&g(f)}}),a&&c&&(a.onclick=()=>{c.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar">\u2728</div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,T("Chat session cleared")});let s=i("#btnGenSlugs"),b=i("#quickSlugTopic"),y=i("#quickSlugResults");s&&b&&y&&(s.onclick=async()=>{let p=b.value.trim();if(!p){T("Please enter a topic, URL, or campaign keyword");return}s.disabled=!0,s.textContent="Generating...",y.innerHTML='<div style="font-size:12px;color:#64748b;padding:8px 0;">\u2728 Generating smart slugs with AI...</div>',y.style.display="block";try{let f=/^https?:\/\//i.test(p),l=f?p:`https://example.com/${encodeURIComponent(p.toLowerCase().replace(/\s+/g,"-"))}`,m=_(),C=await fetch("/api/ai/slugs",{method:"POST",headers:{"Content-Type":"application/json",...m?{Authorization:"Bearer "+m}:{}},body:JSON.stringify({url:l,title:f?void 0:p,tone:"catchy"})}),x=await C.json();if(!C.ok){T(x.error||"Failed to generate slugs"),y.innerHTML=`<div style="font-size:12px;color:#ef4444;padding:8px 0;">\u26A0\uFE0F ${x.error||"Failed to generate"}</div>`;return}let v=x.candidates||[];if(!v.length){y.innerHTML='<div style="font-size:12px;color:#64748b;">No slugs could be generated.</div>';return}y.innerHTML=v.map(A=>`
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:12.5px;">
            <div>
              <code style="color:#0A6CFF;font-weight:700;">healink.store/${A.slug}</code>
              <div style="font-size:11px;color:#64748b;">${A.rationale||"High CTR slug"}</div>
            </div>
            <button type="button" class="header-primary-btn" style="height:28px;padding:0 10px;font-size:11px;" onclick="window.appShell.openCreateModal('link'); setTimeout(() => { const inp = document.querySelector('#customSlug'); if (inp) inp.value = '${A.slug}'; }, 100);">
              Use \u26A1
            </button>
          </div>
        `).join("")}catch{T("Network error while generating slugs"),y.innerHTML='<div style="font-size:12px;color:#ef4444;">Network error</div>'}finally{s.disabled=!1,s.textContent="Generate Slugs \u26A1"}})}function xt(){let e=i("#drawerChatForm"),t=i("#drawerChatInput"),o=i("#drawerChatLog");if(!e||!t||!o)return;let d=()=>{let r=o.closest(".drawer-body")||o;r.scrollTop=r.scrollHeight,o.scrollTop=o.scrollHeight},n=o.closest(".drawer-body");n&&(n.setAttribute("data-lenis-prevent","true"),n.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}));let c=i("#appSidebar");c&&(c.setAttribute("data-lenis-prevent","true"),c.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}));async function a(r){if(!r)return;let g=document.createElement("div");g.className="drawer-chat-bubble user",g.textContent=r,o.appendChild(g);let s=document.createElement("div");s.className="drawer-chat-bubble ai",s.innerHTML='<span style="opacity:0.7">\u2728 Thinking with HEA Assist...</span>',o.appendChild(s),d(),t.value="";try{let b=_(),y=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...b?{Authorization:"Bearer "+b}:{}},body:JSON.stringify({message:r,conversationId:window.__assistConvId||void 0,stream:!1})}),p=await y.json();if(!y.ok){s.innerHTML=`<span style="color:#ef4444;">\u26A0\uFE0F ${p.error||"Failed to communicate with HEA Assist."}</span>`,d();return}p.conversationId&&(window.__assistConvId=p.conversationId);let f=(p.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(s.innerHTML=f,p.pendingAction){let l=p.pendingAction,m=document.createElement("div");m.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",m.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;">\u26A1 Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${l.summary}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${l.actionId}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${l.actionId}">\u2715 Cancel</button>
          </div>
        `,s.appendChild(m);let C=m.querySelector(`#btnConf_${l.actionId}`),x=m.querySelector(`#btnCanc_${l.actionId}`);C.onclick=async()=>{C.disabled=!0,C.textContent="Executing...";try{let v=await fetch(`/api/assist/actions/${l.actionId}/confirm`,{method:"POST",headers:{...b?{Authorization:"Bearer "+b}:{}}}),A=await v.json();v.ok?(m.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;">\u2705 Confirmed: ${A.summary}</div>`,Ue()):m.innerHTML=`<div style="color:#ef4444;font-size:12px;">\u26A0\uFE0F ${A.error||"Failed"}</div>`}catch(v){m.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${v.message}</div>`}},x.onclick=async()=>{x.disabled=!0;try{await fetch(`/api/assist/actions/${l.actionId}/cancel`,{method:"POST",headers:{...b?{Authorization:"Bearer "+b}:{}}}),m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}d()}catch(b){s.innerHTML=`<span style="color:#ef4444;">Network error: ${b.message}</span>`,d()}}e.onsubmit=r=>{r.preventDefault();let g=t.value.trim();g&&a(g)},P(".drawer-chip-btn").forEach(r=>{r.onclick=()=>{let g=r.getAttribute("data-prompt")||r.textContent.trim();a(g)}})}var vt=K(()=>{Y();Z()});function Ue(){return R(u.activeTab||"home")}function R(e,t){if(!he()){document.body.classList.remove("app-mode");let g=i("#appShell");g&&(g.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let o=i("#appShell");o&&(o.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),u.activeTab=e;try{Ge(e)}catch(g){console.warn("Error in updateDrawerForTab:",g)}P("#sidebarNav .sidebar-nav-item").forEach(g=>{g.classList.toggle("active",g.dataset.tab===e)}),P(".mobile-tab-item[data-tab]").forEach(g=>{let s=g.dataset.tab,b=s===e||s==="home"&&(e==="dashboard"||e==="app")||s==="links"&&e==="create-link"||s==="qr"&&e==="qr-detail";g.classList.toggle("active",b)});let d=i("#appSidebar")||i(".app-sidebar");d&&d.classList.remove("mobile-open","open");let n=i("#sidebarBackdrop");n&&(n.hidden=!0);let c=i("#topbarTitle"),a=i("#topbarSubtitle");if(c){let g={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",campaigns:"Campaigns",domains:"Custom Domains","custom-domains":"Custom Domains",integrations:"Integrations",settings:"Settings",keys:"API Keys",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};c.textContent=g[e]||"Dashboard"}a&&(e==="notifications"?(a.textContent="Stay updated with link clicks, domain verifications, and system alerts",a.style.display="block"):e==="home"?(a.textContent="Track, manage and grow your links",a.style.display="block"):a.style.display="none");let r=i("#appMainPane");if(r){r.scrollTop=0;try{switch(e){case"home":Me(r);break;case"create-link":Ye(r);break;case"links":De(r),Ie().then(()=>{u.activeTab==="links"&&De(r)}).catch(()=>{});break;case"qr":we(r),Ie().then(()=>kt()).then(()=>{u.activeTab==="qr"&&we(r)}).catch(()=>{});break;case"qr-detail":it(r,t||u.activeQrId);break;case"pages":ke(r),Ct().then(()=>{u.activeTab==="pages"&&ke(r)}).catch(()=>{});break;case"analytics":at(r);break;case"campaigns":st(r);break;case"domains":!window.isUserPro||!window.isUserPro()?St(r,"Custom Branded Domains","Free plan does not include custom domains. Connect your own brand URL (e.g. brand.link/drop) to increase trust and clicks by 2x. Upgrade to Pro!"):lt(r);break;case"integrations":ct(r);break;case"settings":ft(r);break;case"keys":gt(r);break;case"notifications":ut(r);break;case"assist":mt(r);break;default:Me(r)}}catch(g){console.error("Error rendering dashboard view:",e,g);try{Me(r)}catch{}}try{Tt()}catch{}e==="settings"?r&&(r.classList.remove("page-switching"),r.style.opacity="1",r.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&r?(r.classList.remove("page-switching"),r.offsetWidth,r.classList.add("page-switching"),setTimeout(()=>{r.classList.remove("page-switching"),r.style.opacity="1",r.style.transform="none"},250)):r&&(r.style.opacity="1",r.style.transform="none"),r&&!r._hasScrollShadowListener&&(r._hasScrollShadowListener=!0,r.addEventListener("scroll",()=>{let g=r.scrollTop>8,s=r.querySelector(".view-header");s&&s.classList.toggle("has-scroll-shadow",g)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let g=(window.scrollY||window.pageYOffset||0)>8,s=document.querySelector(".app-topbar");s&&s.classList.toggle("has-scroll-shadow",g)},{passive:!0}))}}function yt(){let e=se();_e(e);let t=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(t==="utm"||t==="utm-guide"||t==="campaigns-guide"){window.location.href="/resources/utm-guide";return}if(t==="faq"){window.location.href="/faq";return}if(t==="developers"||t==="api-docs"){window.location.href="/developers";return}if(t==="help"||t==="help-center"){window.location.href="/help";return}if(!e){t===""||t==="home"?window.location.replace("/"):t==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}document.body.classList.add("app-mode");let o=i("#appShell");if(o&&(o.hidden=!1),!t||t==="home"||t==="app"||t==="login"||t==="signup"){location.hash="#dashboard";return}["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"].includes(t)&&(R(t==="dashboard"||t==="app"?"home":t),window.scrollTo(0,0))}function We(){let e=i("#appSidebar")||i(".app-sidebar"),t=i("#sidebarToggleBtn"),o=i("#sidebarBackdrop");function d(h){if(!e)return;let k=typeof h=="boolean"?h:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",k),e.classList.toggle("open",k),o&&(o.hidden=!k)}o&&(o.onclick=()=>d(!1)),t&&e&&(t.onclick=h=>{h.stopPropagation(),d()},document.addEventListener("click",h=>{e.classList.contains("mobile-open")&&!e.contains(h.target)&&h.target!==t&&d(!1)}));let n=i("#mobileTabCreateBtn");n&&(n.onclick=()=>{d(!1),Ce()});let c=i("#mobileTabMoreBtn");c&&(c.onclick=()=>{d()}),P(".mobile-tab-item[data-tab]").forEach(h=>{h.onclick=k=>{k.preventDefault(),d(!1);let L=h.dataset.tab;P(".mobile-tab-item").forEach(z=>z.classList.remove("active")),h.classList.add("active"),location.hash=L==="home"?"#dashboard":"#"+L,R(L)}}),P("#sidebarNav .sidebar-nav-item").forEach(h=>{h.onclick=k=>{k.preventDefault(),e&&e.classList.remove("open");let L=h.dataset.tab;if(L==="assist"){let z=i("#appAssistDrawer");z&&(z.hidden=!0)}location.hash=L==="home"?"#dashboard":"#"+L,R(L)}});let a=i("#sidebarCollapseBtn");a&&e&&(a.onclick=h=>{h&&h.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let k=e.classList.contains("expanded");a.textContent=k?"\u2039":"\u203A",a.title=k?"Collapse sidebar":"Expand sidebar"});let r=i("#sidebarCreateBtn");r&&(r.onclick=Ce);let g=i("#whatModalClose");g&&(g.onclick=ie);let s=i("#whatModal");s&&(s.onclick=h=>{h.target===s&&ie()});let b=i("#optCreateLink");b&&(b.onclick=()=>{ie(),location.hash="#create-link",R("create-link")});let y=i("#optCreateQR");y&&(y.onclick=()=>{ie(),location.hash="#qr",R("qr")});let p=i("#optCreatePage");p&&(p.onclick=()=>{ie(),location.hash="#pages",R("pages")}),window.addEventListener("keydown",h=>{h.target.tagName==="INPUT"||h.target.tagName==="TEXTAREA"||s&&!s.hidden&&((h.key==="l"||h.key==="L")&&(ie(),location.hash="#create-link",R("create-link")),(h.key==="q"||h.key==="Q")&&(ie(),location.hash="#qr",R("qr")))});let f=i("#assistToggleBtn"),l=i("#appAssistDrawer"),m=i("#drawerCloseBtn");if(f&&l&&(f.onclick=()=>{if(u.activeTab==="settings"){let h=i("#drawerAiContent"),k=i("#drawerSettingsContent"),L=i("#drawerChatForm"),z=i("#drawerTitle");window.innerWidth<=768?l.hidden=!l.hidden:h&&h.hidden?(h.hidden=!1,L&&(L.style.display=""),k&&(k.hidden=!0),z&&(z.innerHTML="<span>\u2728</span> HEA Assist")):(h&&(h.hidden=!0),L&&(L.style.display="none"),k&&(k.hidden=!1),z&&(z.innerHTML="<span>\u2699\uFE0F</span> Settings"))}else l.hidden=!l.hidden;!l.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),m&&l){let h=()=>{l.hidden=!0,document.body.style.overflow="";let k=document.querySelector("#sidebarAssistItem");k&&k.classList.remove("active-drawer")};m.onclick=h,m.ontouchstart=k=>{k.preventDefault(),h()},window.addEventListener("keydown",k=>{k.key==="Escape"&&l&&!l.hidden&&h()}),document.addEventListener("click",k=>{!l.hidden&&window.innerWidth<=768&&(l.contains(k.target)||f&&f.contains(k.target)||h())})}if(xt(),P(".topbar-upgrade-btn").forEach(h=>{h.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),u.appUser.isPro){let h=i("#sidebarOrgName");h&&(h.innerHTML=`${(u.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),P(".topbar-upgrade-btn").forEach(k=>{k.innerHTML="\u{1F451} PRO Active",k.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let C=i("#sidebarLogoutBtn");C&&(C.onclick=async()=>{let h=_();try{await fetch("/api/auth/logout",{method:"POST",headers:h?{Authorization:"Bearer "+h}:{}})}catch{}Se(),_e(null),T("Logged out successfully"),window.location.href="/"});let x=()=>{let h=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!he()){h===""||h==="home"?window.location.replace("/"):h==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let k=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];if(!h||h==="home"||h==="app"||h==="login"||h==="signup"){location.hash="#dashboard";return}if(h==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(k.includes(h)){document.body.classList.add("app-mode");let L=i("#appShell");L&&(L.hidden=!1),R(h==="dashboard"||h==="app"?"home":h)}};window.addEventListener("hashchange",x);let v=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!he()){v===""||v==="home"?window.location.replace("/"):v==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let A=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let S=i("#appShell");S&&(S.hidden=!1),ue(u.appUser),wt().then(h=>{h&&Ie().catch(()=>{})});let w=null;try{w=sessionStorage.getItem("hea_pending_checkout"),w&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!v||v==="home"||v==="app"||v==="login"||v==="signup"||v==="checkout"?(location.hash="#dashboard",R("home")):A.includes(v)?R(v==="dashboard"?"home":v):(location.hash="#dashboard",R("home")),(v==="checkout"||w)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(w||"pro")},250)}var Z=K(()=>{Y();tt();Te();Be();Ve();rt();dt();pt();ht();bt();vt();ye()});function Je(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:u.appUser&&(u.appUser.role==="admin"||!!u.appUser.isAdmin):!1}function de(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",o="";for(let d=0;d<e;d++)o+=t.charAt(Math.floor(Math.random()*t.length));return o}function Se(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}u.cachedLinks=[],u.cachedBios=[],u.appUser.name="",u.appUser.email="",u.appUser.isPro=!1,u.appUser.isAdmin=!1,u.appUser.plan="Free"}function Lt(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let o=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;o.length%4;)o+="=";let d=JSON.parse(atob(o));return!!(!d||d.exp&&Date.now()>=d.exp*1e3)}catch{return!0}}function _t(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let o=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;o.length%4;)o+="=";return JSON.parse(atob(o))}catch{return null}}function W(){Se(),window.location.replace("/#login")}function he(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),o=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!o||Lt(o)?(Se(),!1):(ue(t),!0)}catch{return Se(),!1}}function ue(e){if(!e)return;let t=(u.appUser.email||"").toLowerCase().trim(),o=(e.email||"").toLowerCase().trim();if(o&&t&&t!==o){u.cachedLinks=[],u.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(u.appUser.name=e.name),e.email&&(u.appUser.email=e.email.toLowerCase().trim()),e.city&&(u.appUser.city=e.city),e.isp&&(u.appUser.isp=e.isp),e.email&&Je(e.email)?(u.appUser.isPro=!0,u.appUser.isAdmin=!0,u.appUser.plan="Unlimited"):e.isPro?(u.appUser.isPro=!0,u.appUser.isAdmin=!!e.isAdmin,u.appUser.plan=e.plan||"Core PRO"):(u.appUser.isPro=!1,u.appUser.isAdmin=!!e.isAdmin,u.appUser.plan=e.plan||"Free");let d=u.appUser.name||"Account",n=i("#sidebarUserName");n&&(n.textContent=d);let c=i("#sidebarUserEmail");c&&(c.textContent=u.appUser.email||"");let a=i("#topbarAvatar");if(a){let y=d.split(" ").map(p=>p[0]).join("").slice(0,2).toUpperCase()||"HA";a.textContent=y,a.title=d}let r=i("#sidebarAvatar");if(r){let y=d.split(" ").map(f=>f[0]).join("").slice(0,2).toUpperCase()||"HA";r.textContent=y,r.setAttribute("data-tooltip",`${d} \xB7 ${u.appUser.email||""}`);let p=i("#sidebarUserLink");p&&p.setAttribute("data-tooltip",`${d} \xB7 ${u.appUser.email||""}`)}let g=i("#sidebarUserOrg");if(g){let y=d.split(" ")[0],p=u.appUser.email&&Je(u.appUser.email),f=p?"UNLIMITED VIP":u.appUser.isPro?"PRO":"FREE",l=p?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";g.innerHTML=`${y}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${l}">${f}</span>`}let s=i("#homeGreetingUser");s&&(s.textContent=`Hi ${d.split(" ")[0]},`);let b=i("#topbarProBadge");b&&(u.appUser.isPro?(b.innerHTML=`<span>\u{1F451}</span> ${u.appUser.plan||"Pro Active"}`,b.style.background="",b.style.color="",b.style.borderColor=""):(b.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",b.style.background="linear-gradient(135deg, #0070f3, #0050d0)",b.style.color="#ffffff",b.style.borderColor="transparent",b.onclick=()=>window.openCheckoutModal&&window.openCheckoutModal("pro"),b.style.cursor="pointer"));try{let p=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");p&&fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+p}}).then(f=>f.json()).then(f=>{f&&typeof f.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(m=>{m.textContent=f.unreadCount,m.style.display=f.unreadCount>0?"":"none"})}).catch(()=>{})}catch{}}function be(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function fe(e){if(!e||typeof e!="object")return null;let t=window.location.origin,o={...e};o.id=o._id||o.id||"lnk_"+Date.now(),o.title=be(o.title,"Untitled Link"),o.slug=be(o.slug,de(6)),o.dest=be(o.dest,""),o.url=be(o.url,""),o.realShort=be(o.realShort,""),o.tag=be(o.tag,"Website"),!o.dest&&o.url&&(o.dest=o.url);let d=t+"/"+o.slug;if((!o.realShort||o.realShort===o.dest||o.realShort.includes("da.gd")||o.realShort.includes("tinyurl.com")||o.realShort.includes("is.gd")||o.realShort.length>60)&&(o.realShort=d),(!o.url||o.url===o.dest||o.url.length>60)&&(o.url=d),Array.isArray(o.clicks))o.clicks=o.clicks.length;else if(o.clicks&&typeof o.clicks=="object")o.clicks=Object.keys(o.clicks).length;else if(typeof o.clicks!="number"){let n=parseInt(o.clicks,10);o.clicks=isNaN(n)?0:n}if(typeof o.scans!="number"){let n=parseInt(o.scans,10);o.scans=isNaN(n)?0:n}return o}function ee(){return u.cachedLinks}function _(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function wt(){try{let e=_();if(!e||Lt(e))return W(),!1;let t=_t(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let d=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(d.status===401||d.status===404)return W(),!1;if(d.ok){let n=await d.json();if(n&&n.token){let c=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),r={...c?JSON.parse(c):{},...n.user||{},isVerified:!0,token:n.token};localStorage.setItem("hea_session",JSON.stringify(r)),sessionStorage.setItem("hea_session",JSON.stringify(r)),localStorage.setItem("hea_token",n.token),sessionStorage.setItem("hea_token",n.token),ue(r)}}return!0}catch{return!0}}async function Ie(){try{let e=_();if(!e)return u.cachedLinks=[],u.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return W(),u.cachedLinks;if(!t.ok)return u.cachedLinks;let o=await t.json();return o&&Array.isArray(o.links)&&(u.cachedLinks=o.links.map(fe).filter(Boolean)),u.cachedLinks}catch{return u.cachedLinks}}async function kt(){try{localStorage.removeItem("hea_qrs");let e=_();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){W();return}if(!t.ok)return;await t.json()}catch{}}async function Ct(){try{localStorage.removeItem("hea_bios");let e=_();if(!e){u.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){W();return}if(!t.ok)return;let o=await t.json();if(o&&Array.isArray(o.bios)){let d=window.location.origin;u.cachedBios=o.bios.map(n=>({...n,id:n._id||n.id||n.slug,url:n.url||`${d}/m/${n.slug}`}))}}catch{}}function Qe(){return Array.isArray(u.cachedBios)?u.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function At(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=_();if(!t){W();return}let o=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(o.status===401){W();return}if(!o.ok){let n=await o.json().catch(()=>({}));T(n.error||"Failed to delete bio page");return}u.cachedBios=u.cachedBios.filter(n=>n&&n.slug!==e),T("Page deleted successfully");let d=document.getElementById("appMainPane");d&&ke(d,"list")}catch(t){console.error(t),T("Unable to delete bio page")}}async function zt(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let o=_();o&&e&&await fetch("/api/qrs/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+o}}).catch(()=>{}),o&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+o}}).catch(()=>{}),u.cachedLinks=u.cachedLinks.filter(n=>n.id!==e&&n._id!==e&&n.slug!==t),T("QR Code deleted successfully");let d=document.getElementById("appMainPane");d&&we(d)}catch(o){console.error(o)}}function St(e,t,o){e.innerHTML=`

    <div class="pro-locked-screen" style="text-align:center;padding:60px 32px;max-width:560px;margin:40px auto;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:24px;box-shadow:0 20px 45px rgba(0,70,200,0.08);">

      <div style="width:76px;height:76px;border-radius:22px;background:#eff6ff;border:1.5px solid #bfdbfe;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;font-size:36px;box-shadow:0 8px 24px rgba(0,112,243,0.12);">

        \u{1F512}

      </div>

      <span class="pill" style="background:#eff6ff;color:#0070f3;border:1px solid #bfdbfe;padding:5px 16px;border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">EXCLUSIVE PRO FEATURE</span>

      <h2 style="font-size:26px;font-weight:800;color:#0070f3;margin:16px 0 10px;">${t} is locked</h2>

      <p style="color:#334155;font-size:14px;line-height:1.6;margin-bottom:28px;">

        ${o}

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

  `}function Tt(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,d=e.querySelector(".view-header"),n=document.querySelector(".dashboard-ambient-orbs"),c=()=>{let y=e.scrollTop;if(d&&(y>18?d.classList.add("is-scrolled"):d.classList.remove("is-scrolled")),n&&!t&&!o){let p=n.querySelector(".orb-1"),f=n.querySelector(".orb-2"),l=n.querySelector(".orb-3");p&&(p.style.transform="translate3d(0, "+y*-.09+"px, 0)"),f&&(f.style.transform="translate3d(0, "+y*.07+"px, 0)"),l&&(l.style.transform="translate3d(0, "+y*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=c,e.addEventListener("scroll",c,{passive:!0}),c();let a=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),r=Array.from(e.querySelectorAll(a));if(!t&&"IntersectionObserver"in window){let y=new IntersectionObserver(p=>{p.forEach(f=>{f.isIntersecting&&(f.target.classList.add("is-revealed"),y.unobserve(f.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});r.forEach(p=>{p.classList.remove("card-3d-reveal"),p.classList.add("is-revealed")})}else r.forEach(y=>y.classList.add("is-revealed"));!o&&!t&&r.forEach(y=>{if(!y.querySelector(".card-glare")){let p=document.createElement("div");p.className="card-glare",y.appendChild(p)}y.classList.add("card-3d-tilt"),!(!window.matchMedia("(hover: hover) and (pointer: fine)").matches||t)&&(y.onmousemove=p=>{let f=y.getBoundingClientRect(),l=p.clientX-f.left,m=p.clientY-f.top,C=f.width/2,x=f.height/2,v=(m-x)/x*-6,A=(l-C)/C*6;y.style.transform="perspective(1000px) rotateX("+v.toFixed(2)+"deg) rotateY("+A.toFixed(2)+"deg) translateZ(6px)",y.style.setProperty("--mouse-x",(l/f.width*100).toFixed(1)+"%"),y.style.setProperty("--mouse-y",(m/f.height*100).toFixed(1)+"%")},y.onmouseleave=()=>{y.style.transform="perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)"})});let g=e.querySelectorAll(".stat-gauge-bar");g.length>0&&!t&&setTimeout(()=>{g.forEach(y=>{let p=y.style.getPropertyValue("--gauge-height")||"60%";y.style.height=p})},200);let s=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));s.length>0&&!t&&s.forEach(y=>{let p=y.dataset.countUp||y.textContent.trim().replace(/[^0-9.]/g,""),f=parseFloat(p);if(isNaN(f)||f<=0)return;let l=850,m=performance.now(),C=x=>{let v=x-m,A=Math.min(v/l,1),S=A===1?1:1-Math.pow(2,-10*A),w=Math.floor(S*f);y.textContent=w.toLocaleString(),A<1?requestAnimationFrame(C):y.textContent=f.toLocaleString()};requestAnimationFrame(C)}),e.querySelectorAll(".dash-white-card").forEach(y=>{let p=y.querySelector('div[style*="rgba(56,189,248"]');if(p&&!y.querySelector(".empty-state-shadow")){y.classList.add("empty-state-container"),p.classList.add("empty-state-floating-card");let f=document.createElement("div");f.className="empty-state-shadow",p.parentNode.insertBefore(f,p.nextSibling)}})}function ne(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let o=Math.abs(t),d=t<0?"-":"";return o<1e3?d+String(Math.round(t)):o<1e6?`${d}${(o/1e3).toFixed(1).replace(/\.0$/,"")}K`:o<1e9?`${d}${(o/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${d}${(o/1e9).toFixed(1).replace(/\.0$/,"")}B`}function qe(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function re(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function Ce(){let e=i("#whatModal");e&&(e.hidden=!1)}function ie(){let e=i("#whatModal");e&&(e.hidden=!0)}function T(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:99999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;",t.classList.add("show"),clearTimeout(T._t),T._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Ke(e){let t=()=>T("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}catch{}t()});else{try{let o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}catch{}t()}}async function $t(){let e=i("#setDisplayName")?.value.trim();if(e){let t=_();if(!t){W();return}try{let o=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!o.ok){let g=await o.json().catch(()=>({}));T(g.error||"Failed to update display name");return}u.appUser.name=e;let d=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),c={...d?JSON.parse(d):{},name:e,email:u.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(c)),sessionStorage.setItem("hea_session",JSON.stringify(c));let a=i("#sidebarUserName");a&&(a.textContent=e);let r=i("#topbarAvatar");r&&(r.textContent=e.split(" ").map(g=>g[0]).join("").slice(0,2).toUpperCase()||"HA"),T("Display name updated: "+e)}catch{T("Unable to reach server to update display name")}}}async function Pt(e,t){u.cachedLinks=u.cachedLinks.filter(o=>o.id!==e&&o._id!==e&&o.slug!==t);try{let o=_();o&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+o}})}catch{}T("Link deleted from database"),R("links")}function Ee(){let e=ee(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(c=>{let a=typeof c.clicks=="number"?c.clicks:Array.isArray(c.clicks)?c.clicks.length:0,r=typeof c.scans=="number"?c.scans:parseInt(c.scans,10)||0,g=c.dest||c.url||"";t+=`"${c.slug}","${(c.title||"").replace(/"/g,'""')}","${g.replace(/"/g,'""')}",${a},${r},"${c.createdAt||""}"
`});let o=new Blob([t],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(o),n=document.createElement("a");n.href=d,n.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(n),n.click(),document.body.removeChild(n),T("Analytics CSV report downloaded!")}function pe(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ve(e="Core PRO"){u.appUser.isPro=!0,u.appUser.plan=e;try{let o=JSON.parse(localStorage.getItem("hea_session")||"{}");o.isPro=!0,o.plan=e,localStorage.setItem("hea_session",JSON.stringify(o))}catch{}let t=i("#sidebarOrgName");t&&(t.innerHTML=`${(u.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),P(".topbar-upgrade-btn").forEach(o=>{o.innerHTML="\u{1F451} PRO Active",o.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),Ue()}var i,P,u,Y=K(()=>{Z();Be();Ve();i=e=>document.querySelector(e),P=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});u={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(u.appUser.name=t.name),t.email&&(u.appUser.email=t.email),t.city&&(u.appUser.city=t.city),t.isp&&(u.appUser.isp=t.isp),t.email&&Je(t.email)?(u.appUser.isPro=!0,u.appUser.isAdmin=!0,u.appUser.plan="Unlimited"):t.isPro&&(u.appUser.isPro=!0,u.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Nt=Mt(()=>{Y();ye();Be();Z();window.state=u;window.isUserPro=ce;window.canCreateLinkOrQr=Ne;window.recordFreeCreation=Fe;window.canChatWithAssist=He;window.recordFreeChat=je;window.lockModalScroll=$e;window.unlockModalScroll=Pe;window.openCheckoutModal=xe;window.closeCheckoutModal=ge;window.drawQR=Ze;window.toast=T;window.copy=Ke;window.appShell={navigate:R,setAppUser:ue,setProStatus:ve,isUserAuthenticated:he,openWhatModal:Ce,closeWhatModal:ie,downloadQrPNG:Oe,downloadQrSVG:nt,changeQrColor:ot,toast:T,copy:Ke,updateDisplayName:$t,deleteLink:Pt,deleteQr:zt,deletePage:At,exportAnalyticsCSV:Ee};window.addEventListener("hashchange",yt);et();document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{We()}):We()});Nt();})();
