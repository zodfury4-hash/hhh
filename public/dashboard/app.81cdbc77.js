(()=>{var se=(e,t)=>()=>(e&&(t=e(e=0)),t);var oi=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);function kt(e){e.innerHTML=`

    <div class="create-link-wrap">

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:20px;">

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

        <!-- Custom Back-Half -->
        <div class="create-link-field">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <label>Custom back-half (optional)</label>
            <button type="button" class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;color:#38bdf8;" id="btnGenerateSlug">
              \u2728 Random Slug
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

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <!-- Generate a QR Code toggle -->

        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">

          <div style="display:flex;align-items:center;gap:12px;">

            <span style="font-size:20px;color:#D4FF24;">\u25A6</span>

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

      <!-- Sticky bottom action bar -->

      <div class="sticky-bottom-actions">

        <button class="sso-btn" style="width:auto;padding:10px 22px;" onclick="window.appShell.navigate('home')">Cancel</button>

        <button class="auth-submit-btn" style="margin:0;padding:10px 26px;" id="btnSubmitNewLink">Create your link</button>

      </div>

    </div>

  `,o("#btnGenerateSlug").onclick=()=>{o("#newBackHalf").value=ye(6)},o("#btnSubmitNewLink").onclick=async()=>{let t=o("#newDestUrl").value.trim();if(!t){alert("Please enter a destination URL");return}let i=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!i.allowed){window.appShell.toast(i.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let a=o("#newBackHalf").value.trim()||ye(6),s=o("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),r=o("#newTagsSelect").value||"Website",l=o("#chkGenerateQR").checked,n=o("#btnSubmitNewLink");n&&(n.disabled=!0,n.textContent="Creating link...");let d=window.location.origin,f=O();if(!f){n&&(n.disabled=!1,n.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let b=null;try{let m={dest:t,slug:a,title:s,tag:r,qr:l},S=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+f},body:JSON.stringify(m)}),c=await S.json();if(!S.ok){n&&(n.disabled=!1,n.textContent="Create your link"),window.appShell.toast(c.error||"Failed to create link");return}c.link&&(b=$e(c.link))}catch(m){n&&(n.disabled=!1,n.textContent="Create your link"),window.appShell.toast(m.message||"Unable to reach server");return}b&&u.cachedLinks.unshift(b);let k=b&&b.url||`${d}/${a}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${k}`),navigator.clipboard.writeText(k).catch(()=>{}),j("links")}}async function tt(e,t,i,a={}){let s=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!s.allowed)return window.appShell.toast(s.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let r=t||ye(6),l=window.location.origin,n=O();if(!n)return window.appShell.toast("Please log in to create links"),null;let d=a.title||"Untitled "+new Date().toISOString().slice(0,10),f=a.tag||"Website",b={dest:e,slug:r,title:d,tag:f,qr:!0};a.utm&&(b.utm=a.utm);try{let k=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify(b)}),m=await k.json();if(!k.ok||!m.link)return window.appShell.toast(m.error||"Failed to create link"),null;let S=$e(m.link),c=S&&S.url||`${l}/${S.slug}`;return u.cachedLinks.unshift(S),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${c}`),navigator.clipboard.writeText(c).catch(()=>{}),u.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&j("links"),S}catch(k){return window.appShell.toast(k.message||"Unable to reach server"),null}}function it(e){let t=re(),i=window.location.origin;e.innerHTML=`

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
            Shorten long URLs with custom back-halves and track your visitor analytics in real-time.
          </p>
          <button class="auth-submit-btn" onclick="window.appShell.navigate('create-link')" style="width:auto;display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font-size:14px;font-weight:700;border-radius:9999px;background:#0070f3;color:#ffffff;border:none;cursor:pointer;box-shadow:0 4px 14px rgba(0,112,243,0.3);margin:0 auto;">
            <span>+ Create your first link</span>
          </button>
        </div>
      `:t.map(l=>{let n=l.realShort&&l.realShort!==l.dest&&l.realShort.length<60?l.realShort:`${i}/${l.slug||"lnk"}`,d=n.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${l.tag||"Website"}</span>
              <span style="font-size:12px;color:#64748b;">${l.createdAt||"Recent"}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${l.title||"Untitled Link"}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${n}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${d} \u2197</a>
            </div>
            ${l.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${l.dest}">\u21B3 <a href="${l.dest}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${l.dest}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof l.clicks=="number"?l.clicks:Array.isArray(l.clicks)?l.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${n}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${l.id||l.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${l.id}', '${l.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let a=o("#linksSearchInput"),s=o("#linksTagSelect"),r=()=>{let l=(a?a.value:"").toLowerCase().trim(),n=(s?s.value:"").toLowerCase().trim();M(".qr-card-item").forEach(d=>{let f=d.textContent.toLowerCase(),b=!l||f.includes(l),k=!n||f.includes(n);d.style.display=b&&k?"flex":"none"})};a&&(a.oninput=r),s&&(s.onchange=r)}var ot=se(()=>{oe();de()});function $t(e){Fe=e}function St(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function si(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function we(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||si(i)?(St(),null):t}catch{return St(),null}}function ri(e){let t=typeof e=="object"&&e||Fe||we();return t?t.role==="admin"||!!t.isAdmin:!1}function ke(){try{let e=Fe||we();return!e||!e.email?!1:!!(ri(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function at(){if(ke())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function st(){if(ke())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{v("\u26A0\uFE0F Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function rt(){if(ke())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function lt(){if(ke())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function Tt(e,t,i="#0e1a33",a="#ffffff",s=256){if(typeof qrcode!="function"||!e)return;let r=qrcode(0,"M");r.addData(t),r.make();let l=r.getModuleCount(),n=2,d=s/(l+2*n);e.width=e.height=s;let f=e.getContext("2d");f.fillStyle=a,f.fillRect(0,0,s,s),f.fillStyle=i;for(let b=0;b<l;b++)for(let k=0;k<l;k++)r.isDark(b,k)&&f.fillRect(Math.floor((n+k)*d),Math.floor((n+b)*d),Math.ceil(d),Math.ceil(d))}function Oe(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function Qe(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function qe(e={}){let t=we(),i=t&&t.token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||"";return i?{...e,Authorization:"Bearer "+i}:e}async function li(){if(fe)return fe;try{let t=await(await fetch("/api/plans")).json();fe={},(t.plans||[]).forEach(i=>{fe[i.planKey]=i})}catch{fe=null}return fe}function di(e){let t=e.limits||{},i=(s,r)=>s<0?`Unlimited ${r}`:`${Number(s).toLocaleString("en-US")} ${r}`,a=[i(t.links,"links"),i(t.qrCodes,"QR codes"),i(t.bioPages,"bio pages"),`${t.analyticsRetentionDays}-day analytics`];return t.seats>1&&a.push(`${t.seats} team seats`),t.auditLogs&&a.push("audit logs"),t.sso&&a.push("SSO"),a.join(" \xB7 ")}function He(){let e=o("#checkoutModal");if(!e||!fe)return;let t=Me==="annual",i=0;["pro","business","enterprise"].forEach(l=>{let n=fe[l];if(!n)return;let d=o(`#price${l[0].toUpperCase()}${l.slice(1)}`);d&&(d.innerHTML=t?`${nt(n.priceAnnual,n.currency)}<small>/year</small>`:`${nt(n.priceMonthly,n.currency)}<small>/month</small>`);let f=e.querySelector(`[data-plan-name="${l}"]`);f&&(f.textContent=n.name);let b=e.querySelector(`[data-plan-desc="${l}"]`);b&&(b.textContent=di(n)),n.priceMonthly>0&&(i=Math.max(i,Math.round((1-n.priceAnnual/(n.priceMonthly*12))*100)))});let a=o("#annualSaveBadge");a&&(a.textContent=i>0?`Save ${i}%`:"");let s=fe[Te],r=o("#checkoutSummary");if(r&&s){let l=t?s.priceAnnual:s.priceMonthly;r.textContent=`${s.name}: you pay ${nt(l,s.currency)} once for ${t?"1 year":"1 month"} of access.`}}function Be(e="pro"){Te=(e||"pro").toLowerCase();let t=o("#checkoutModal");if(!t)return;M('input[name="checkoutPlan"]',t).forEach(a=>{let s=a.closest(".checkout-plan-card");a.checked=a.value===Te,s?.classList.toggle("active",a.checked)});let i=o("#btnSandboxPay");i&&(i.hidden=!0),t.removeAttribute("hidden"),t.hidden=!1,t.style.setProperty("display","flex","important"),t.style.setProperty("opacity","1","important"),t.style.setProperty("pointer-events","auto","important"),Oe(),li().then(He)}function xe(){let e=o("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.removeProperty("display"),e.style.removeProperty("opacity"),e.style.removeProperty("pointer-events"),Qe())}async function Ct(e){try{let i=await fetch("/api/auth/refresh",{method:"POST",headers:qe()}),a=i.ok?await i.json():null,r={...we()||{},...a&&a.user?a.user:{},isPro:!0,plan:e.plan,isVerified:!0};a&&a.token&&(r.token=a.token,localStorage.setItem("hea_token",a.token),sessionStorage.setItem("hea_token",a.token)),ni.set("hea_session",r),ai.set("hea_session",r)}catch{}try{window.state&&window.state.appUser&&Object.assign(window.state.appUser,{isPro:!0,plan:e.plan})}catch{}Ve(e.plan);let t=e.planExpiresAt?` until ${new Date(e.planExpiresAt).toLocaleDateString()}`:"";v(`\u{1F389} Payment confirmed \u2014 ${e.plan} is active${t}.`)}function Lt(){document.addEventListener("click",r=>{if(r.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")){let n=we();if(n&&n.isPro)return;r.preventDefault(),Be("pro")}}),document.addEventListener("keydown",r=>{if(r.key!=="Enter"&&r.key!==" ")return;r.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")&&(r.preventDefault(),Be("pro"))});let e=o("#checkoutModal");if(!e)return;o("#checkoutCloseBtn")?.addEventListener("click",xe),e.addEventListener("click",r=>{r.target===e&&xe()}),window.addEventListener("keydown",r=>{r.key==="Escape"&&!e.hidden&&xe()}),e.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",r=>r.stopPropagation(),{passive:!0});let t=o("#cycleMonthly"),i=o("#cycleAnnual");t?.addEventListener("click",()=>{Me="monthly",t.classList.add("active"),i?.classList.remove("active"),He()}),i?.addEventListener("click",()=>{Me="annual",i.classList.add("active"),t?.classList.remove("active"),He()}),M(".checkout-plan-card",e).forEach(r=>{r.addEventListener("click",()=>{M(".checkout-plan-card",e).forEach(n=>n.classList.remove("active")),r.classList.add("active");let l=r.querySelector('input[type="radio"]');l&&(l.checked=!0,Te=l.value),He()})});let a=o("#btnStripeCheckout");a?.addEventListener("click",async()=>{let r=a.innerHTML;a.disabled=!0,a.innerHTML='<span style="color:#fff">\u23F3 Opening secure payment\u2026</span>';try{let l=await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:qe({"Content-Type":"application/json"}),body:JSON.stringify({plan:Te,billingCycle:Me})}),n=await l.json().catch(()=>({}));if(l.status===401){v("Please log in again to upgrade.");return}if(n.url){window.location.href=n.url;return}if(n.demoMode){let d=o("#btnSandboxPay");d&&(d.hidden=!1)}v(n.message||n.error||"Unable to open payment. Please try again.")}catch{v("Connection error. Please try again.")}finally{a.disabled=!1,a.innerHTML=r}}),o("#btnSandboxPay")?.addEventListener("click",async()=>{let r=`sandbox_${Date.now().toString(36)}`,l=await fetch(`/api/stripe/verify-session/${r}?plan=${encodeURIComponent(Te)}&cycle=${Me}`,{headers:qe()}),n=await l.json().catch(()=>({}));if(!l.ok||!n.verified){v(n.error||"Sandbox upgrade failed");return}xe(),await Ct(n)}),setTimeout(async()=>{let r=window.location.hash||"";if(!r.includes("checkout-success"))return;let l=new URLSearchParams(r.split("?")[1]||"").get("session_id");if(l){try{let n=await fetch(`/api/stripe/verify-session/${encodeURIComponent(l)}`,{headers:qe()}),d=await n.json().catch(()=>({}));n.ok&&d.verified?await Ct(d):v(d.error||"We could not confirm the payment yet. Refresh in a minute or contact support.")}catch{v("Could not confirm the payment. Refresh the page to try again.")}window.location.hash="#dashboard"}},400)}var Fe,ni,ai,Me,Te,fe,nt,Ue=se(()=>{oe();Fe=null;ni={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},ai={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};Fe=we();window.isUserPro=ke;window.canCreateLinkOrQr=at;window.recordFreeCreation=st;window.canChatWithAssist=rt;window.recordFreeChat=lt;window.lockModalScroll=Oe;window.unlockModalScroll=Qe;Me="monthly",Te="pro",fe=null,nt=(e,t)=>(String(t||"PKR").toUpperCase()==="PKR"?"Rs ":`${String(t).toUpperCase()} `)+Number(e||0).toLocaleString("en-US");window.openCheckoutModal=Be;window.closeCheckoutModal=xe});function We(e){let t="link",i="7d",a=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let s=new Date().getHours(),r=s<12?"Good morning":s<18?"Good afternoon":"Good evening",l=(u.appUser.name||"Account").split(" ")[0];e.innerHTML=`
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
              <h2 class="hero-greeting-title">${r}, ${l}! \u{1F680}</h2>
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
  `;async function n($=i){i=$;let h=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),L={"Content-Type":"application/json"};h&&(L.Authorization="Bearer "+h);try{let g=await fetch(`/api/dashboard/summary?range=${encodeURIComponent($)}&tz=${encodeURIComponent(a)}`,{headers:L});if(!g.ok)return;let w=await g.json();d(w)}catch(g){console.warn("[Dashboard] Summary fetch error:",g)}}function d($){if(!$)return;let h=$.totals||{},L=$.trends||{},g=o("#kpiTotalLinksVal");g&&(g.textContent=dt(h.links||0));let w=o("#kpiTotalLinksTrend");w&&(w.textContent=be(L.linksPct));let E=o("#kpiTotalClicksVal");E&&(E.textContent=ge(h.humanClicks||0));let I=o("#kpiTotalClicksTrend");I&&(I.textContent=be(L.clicksPct));let F=o("#kpiUniqueVisitorsVal");F&&(F.textContent=ge(h.uniqueVisitors||0));let q=o("#kpiUniqueVisitorsTrend");q&&(q.textContent=be(L.visitorsPct));let W=o("#kpiTopPerformerVal");if(W)if($.topPerformer&&$.topPerformer.clicks>0){W.textContent=ge($.topPerformer.clicks);let X=W.closest(".kpi-card");X&&(X.title=`${$.topPerformer.title||$.topPerformer.slug} (${$.topPerformer.clicks} clicks)`)}else W.textContent="0";let Q=o("#kpiTopPerformerTrend");Q&&(Q.textContent=$.topPerformer&&$.topPerformer.clicks>0?$.topPerformer.slug||"Top":"\u2014");let R=o("#homePlanBadge");R&&$.plan&&($.plan.isPaid?(R.innerHTML=`<span>\u{1F451}</span> ${$.plan.badge||$.plan.name}`,R.style.background="",R.style.color="",R.style.borderColor=""):(R.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",R.style.background="linear-gradient(135deg, #0070f3, #0050d0)",R.style.color="#ffffff",R.style.borderColor="transparent",R.style.cursor="pointer"));let G=$.activeNow&&$.activeNow.visitors?$.activeNow.visitors:0,V=o("#homeLiveDot"),B=o("#homeLiveText"),U=o("#homeLiveAvatars"),z=o("#homeLiveMoreText");B&&(G>0?(B.textContent=`Live Activity \xB7 ${G} visitor${G===1?"":"s"} right now`,V&&(V.style.background="#10b981"),U&&(U.style.display="flex",U.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${G>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${G>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),z&&G>3?(z.style.display="inline",z.textContent=`+${G-3} more`):z&&(z.style.display="none")):(B.textContent="Live Activity \xB7 No active visitors right now",V&&(V.style.background="#94a3b8"),U&&(U.style.display="none"),z&&(z.style.display="none"))),f($.timeseries||[]),b($.timeseries||[],$.peak,L.clicksPct);let ee=o("#overviewVisitorsNum");ee&&(ee.textContent=ge(h.uniqueVisitors||0));let ae=o("#overviewVisitorsPct");ae&&(ae.textContent=be(L.visitorsPct));let le=o("#overviewClicksNum");le&&(le.textContent=ge(h.humanClicks||0));let pe=o("#overviewClicksPct");pe&&(pe.textContent=be(L.clicksPct));let _=o("#overviewLinksNum");_&&(_.textContent=dt(h.links||0));let K=o("#overviewLinksPct");K&&(K.textContent=be(L.linksPct));let N=o("#overviewAvgClicksNum");N&&(N.textContent=String(h.avgClicksPerLink||0));let te=o("#overviewAvgClicksPct");te&&(te.textContent=h.links>0?"avg/link":"\u2014"),k($.recentLinks||[]),m($.referrers||[],h.humanClicks||0)}function f($){let h=new Date,L=o("#homeCalTitle");if(L){let Q=h.toLocaleString("en-US",{month:"long",year:"numeric"});L.innerHTML=`<img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> ${Q}`}let g=o("#homeCalGrid");if(!g)return;let w=new Date,I=(w.getDay()+6)%7,F=new Date(w);F.setDate(w.getDate()-I);let q=["MON","TUE","WED","THU","FRI","SAT","SUN"],W="";for(let Q=0;Q<7;Q++){let R=new Date(F);R.setDate(F.getDate()+Q);let G=R.toDateString()===w.toDateString(),V=R.getFullYear(),B=String(R.getMonth()+1).padStart(2,"0"),U=String(R.getDate()).padStart(2,"0"),z=`${V}-${B}-${U}`,ee=$.find(le=>(le.date||le.t||"").startsWith(z)),ae=ee&&ee.clicks||0;W+=`
        <div class="cal-day-col ${G?"active":""}" data-date="${z}" title="${ae} click${ae===1?"":"s"}" style="cursor:pointer;" onclick="this.parentElement.querySelectorAll('.cal-day-col').forEach(c => c.classList.remove('active')); this.classList.add('active');">
          <span class="cal-day-name">${q[Q]}</span>
          <span class="cal-day-number">${R.getDate()}</span>
          <span style="font-size:9px;color:${G?"#ffffff":"#94a3b8"};font-weight:700;margin-top:2px;">${ae>0?ge(ae):"0"}</span>
        </div>
      `}g.innerHTML=W}function b($,h,L){let g=o("#homeVelocityTrendBadge");if(g){let _=be(L);g.textContent=_,L!=null&&!isNaN(L)?(g.style.background=L>=0?"#dcfce7":"#fee2e2",g.style.color=L>=0?"#16a34a":"#dc2626"):(g.style.background="#e2e8f0",g.style.color="#64748b")}let w=o("#homeVelocityArea"),E=o("#homeVelocityLine"),I=o("#homeVelocityDots"),F=o("#homeVelocityXAxis"),q=o("#homeVelocityTooltip");if(!$||$.length===0){E&&E.setAttribute("d","M 38 80 L 325 80"),w&&w.setAttribute("d",""),I&&(I.innerHTML=""),F&&(F.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),q&&(q.style.display="none");return}let W=Math.max(h?h.clicks:0,5),Q=38,R=325,G=18,V=80,B=R-Q,U=V-G,z=$.map((_,K)=>{let N=Q+K/Math.max($.length-1,1)*B,te=_.clicks||0,X=V-te/W*U;return{x:N,y:X,label:_.label||_.date||_.t||"",clicks:te}}),ee=`M ${z[0].x.toFixed(1)} ${z[0].y.toFixed(1)}`;for(let _=1;_<z.length;_++){let K=z[_-1],N=z[_],te=K.x+(N.x-K.x)/2,X=K.y,he=K.x+(N.x-K.x)/2,ve=N.y;ee+=` C ${te.toFixed(1)} ${X.toFixed(1)}, ${he.toFixed(1)} ${ve.toFixed(1)}, ${N.x.toFixed(1)} ${N.y.toFixed(1)}`}let ae=z[z.length-1],le=`${ee} L ${ae.x.toFixed(1)} ${V} L ${z[0].x.toFixed(1)} ${V} Z`;E&&E.setAttribute("d",ee),w&&w.setAttribute("d",le);let pe="";if(z.forEach((_,K)=>{let N=h&&h.index===K&&_.clicks>0;pe+=`
        <circle cx="${_.x.toFixed(1)}" cy="${_.y.toFixed(1)}" r="${N?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${N?"2":"1.5"}">
          <title>${_.label}: ${_.clicks} clicks</title>
        </circle>
      `}),I&&(I.innerHTML=pe),q)if(h&&h.clicks>0&&z[h.index]){let _=z[h.index],K=(_.x/340*100).toFixed(1);q.style.left=`${K}%`,q.style.top=`${Math.max(_.y-20,2).toFixed(1)}px`,q.textContent=ge(h.clicks),q.style.display="block"}else q.style.display="none";if(F){let _="",K=Math.ceil(z.length/7);for(let N=0;N<z.length;N+=K){let te=z[N],X=h&&h.index===N&&te.clicks>0;_+=`<span style="font-size:9px;color:${X?"#0A6CFF":"#94a3b8"};font-weight:${X?"800":"600"};">${te.label}</span>`}F.innerHTML=_}}function k($){let h=o("#homeRecentLinksList");if(!h)return;if(!$||$.length===0){h.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let L="";$.slice(0,5).forEach(g=>{let w=g.dest||"",E=g.shortUrl||`/${g.slug}`,I=E.replace(/^https?:\/\//,""),F=g.clicks||0,q="M 2 14 L 40 14";if(Array.isArray(g.sparkline)&&g.sparkline.length>1){let W=Math.max(...g.sparkline,1);q="M "+g.sparkline.map((R,G)=>{let V=2+G/(g.sparkline.length-1)*38,B=16-R/W*12;return`${V.toFixed(1)} ${B.toFixed(1)}`}).join(" L ")}L+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box">\u{1F517}</div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${w}">${w}</span>
              <a href="${E}" target="_blank" rel="noopener" class="recent-short-slug">${I}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${ge(F)} click${F===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${q}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" onclick="window.appShell && window.appShell.copy('${E}')">\u{1F4CB}</button>
          </div>
        </div>
      `}),h.innerHTML=L}function m($,h){let L=o("#homeReferrersBody");if(!L)return;if(!$||$.length===0||h===0){L.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let g=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],w=2*Math.PI*36,E=0,I="",F="";$.forEach((W,Q)=>{let R=g[Q%g.length],G=Math.max(0,Math.min(100,Number(W.percent)||0)),V=G/100*w,B=w-V;I+=`
        <circle cx="50" cy="50" r="36" stroke="${R}" stroke-width="14" fill="none"
                stroke-dasharray="${V.toFixed(1)} ${B.toFixed(1)}" stroke-dashoffset="${(-E).toFixed(1)}"/>
      `,E+=V,F+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${R};"></span>
            <span>${W.name||"Direct"}</span>
          </div>
          <span class="legend-val">${G}%</span>
        </div>
      `});let q=$[0]||{name:"Direct",percent:100};L.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${I}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${q.percent}%</span>
          <span class="donut-pct-label">${q.name}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${F}
      </div>
    `}let S=o("#homeOverviewRangeSelect");S&&(S.value=i,S.onchange=$=>{n($.target.value)}),n(i),window.__heaLivePollTimer=setInterval(()=>{document.body.contains(e)?n(i):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let c=o("#tabShortLinkOpt"),p=o("#tabQrCodeOpt"),C=o("#homeShortenInput"),x=o("#homeInputIcon"),y=o("#homeHeroGraphicImg");c&&p&&C&&(c.onclick=()=>{t="link",c.classList.add("active"),p.classList.remove("active"),C.placeholder="Paste destination URL to generate a short link...",x&&(x.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),y&&(y.src="/images/link-3d.png")},p.onclick=()=>{t="qr",p.classList.add("active"),c.classList.remove("active"),C.placeholder="Enter a URL to create a Vector QR Code...",x&&(x.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),y&&(y.src="/images/qr-3d.jpg")});let T=o("#homeShortenForm");T&&(T.onsubmit=async $=>{$.preventDefault();let h=o("#homeShortenInput").value.trim(),L=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!h)return;let g=o("#homeSubmitBtn");g&&(g.disabled=!0,g.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let w=await tt(h,"",L),E=w&&w.id||"lnk_"+Date.now();j("qr-detail",E)}else{let w=await tt(h,"",L),E=o("#homeShortenResult");if(E&&w){let I=w.realShort&&w.realShort!==h?w.realShort:w.url&&w.url!==h?w.url:`${window.location.protocol}//${L}/${w.slug}`;E.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;flex:1 1 180px;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${I}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;word-break:break-all;">${I}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" onclick="window.appShell && window.appShell.copy('${I}')" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${I}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,E.style.display="block",o("#homeShortenInput")&&(o("#homeShortenInput").value=""),n(i)}}}finally{g&&(g.disabled=!1,g.innerHTML="<span>Create Now</span> \u2192")}})}var At=se(()=>{oe();de();ot();Ue()});function De(e,t){let i=window.location.origin,a=re(),s=t||(a.length===0?"empty":"list");function r(){if(s==="empty"){e.innerHTML=`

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
              View All Codes (${a.length})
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

      `,o("#btnLaunchQrForm").onclick=()=>{s="create",r()};let c=o("#btnViewAllQr");c&&(c.onclick=()=>{s="list",r()});return}if(s==="create"){e.innerHTML=`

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

            <div class="qr-create-actions" style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap;">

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

      `,setTimeout(()=>{let c=o("#qrCreatePreviewCanvas");c&&typeof window.drawQR=="function"&&window.drawQR(c,window.location.origin,"#00d2ff","#ffffff",180)},30),o("#btnBackToQrList").onclick=()=>{s="list",r()},o("#btnCancelQrCreate").onclick=()=>{s="list",r()},o("#btnDesignYourCode").onclick=async()=>{let c=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!c.allowed){window.appShell.toast(c.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let p=o("#qrInputDest").value.trim(),C=o("#qrInputTitle").value.trim()||"Custom QR Code";if(!p){alert("Please enter destination URL");return}let x=ye(6),y=`${i}/${x}`,T=O();if(!T){window.appShell.toast("Please log in to create QR codes");return}let $={id:"lnk_"+Date.now(),title:C,dest:p,slug:x,url:y,realShort:y,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let[h,L]=await Promise.all([fetch("/api/qrs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+T},body:JSON.stringify({title:C,dest:p,color:u.appUser&&u.appUser.selectedQrColor||"#0070f3"})}),fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+T},body:JSON.stringify({dest:p,slug:x,title:C,tag:"QR Campaign",qr:!0,realShort:y})})]);if(!L.ok){let w=await L.json().catch(()=>({}));window.appShell.toast(w.error||"Failed to create QR code");return}let g=await L.json();if(g&&g.link&&($=$e(g.link)),h&&h.ok){let w=await h.json();w&&w.qr&&(w.qr._id||w.qr.id)&&($.qrId=w.qr._id||w.qr.id,$.id=$.qrId)}}catch(h){window.appShell.toast(h.message||"Unable to reach server");return}u.cachedLinks.unshift($),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),j("qr-detail",$.id)};return}e.innerHTML=`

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

      <div class="qr-subtoolbar">

        <div class="qr-subtoolbar-actions">

          <span class="qr-count-pill">${a.length} total code${a.length===1?"":"s"}</span>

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

        ${(()=>{let c=window.location.origin;return a.map((p,C)=>{let y=(p.realShort&&p.realShort!==p.dest&&p.realShort.length<60?p.realShort:`${c}/${p.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${p.createdAt||""}" data-scans="${p.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${p.id}')">
                  <canvas id="qrCardCanvas_${C}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">\u{1F310} ${p.tag||"Website"}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${p.id}')">${p.title}</h4>
                  <div class="qr-dest-text" title="${p.dest}">\u21B3 ${p.dest}</div>
                  <div class="qr-meta-row">
                    <span>\u{1F451} ${p.scans||0} scans</span>
                    <span>\u{1F4C5} ${p.createdAt}</span>
                    <span title="${y}">\u{1F517} ${y}</span>
                    <span>\u{1F3F7} No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${p.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${p.slug}', ${C})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${p.qrId||p.id||""}', '${p.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,o("#btnNewQrHero").onclick=()=>{s="create",r()};let l=o("#qrSearchInput"),n=o("#btnQrDateFilter"),d=o("#btnQrExtraFilter"),f=0,b=0,k=()=>{let c=(l?l.value:"").toLowerCase(),p=Date.now();M(".qr-card-item").forEach(C=>{let x=!c||C.textContent.toLowerCase().includes(c),y=!0;if(f>0){let h=Date.parse(C.dataset.created||"");isNaN(h)||(y=p-h<=f*864e5)}let T=!0,$=parseInt(C.dataset.scans||"0",10)||0;b===1&&(T=$>0),b===2&&(T=$===0),C.style.display=x&&y&&T?"flex":"none"})};if(l&&(l.oninput=k),n){let c=[0,1,7,30],p={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};n.onclick=()=>{f=c[(c.indexOf(f)+1)%c.length];let C=n.querySelector("span");C&&(C.textContent=p[f]),n.style.borderColor=f>0?"#0070f3":"",n.style.color=f>0?"#0070f3":"",k()}}if(d){let c=["Add filters","Filter: Has scans","Filter: 0 scans"];d.onclick=()=>{b=(b+1)%3;let p=d.querySelector("span");p&&(p.textContent=c[b]),d.style.borderColor=b>0?"#0070f3":"",d.style.color=b>0?"#0070f3":"",k()}}let m=o("#btnQrToolbarHide");if(m){let c=!1;m.onclick=()=>{c=!c,m.classList.toggle("is-active",c),b=c?1:0,k(),v(c?"Hiding QR codes with 0 scans":"Showing all active QR codes")}}let S=o("#btnQrToolbarTag");if(S){let c=["","website","marketing","qr campaign","social"],p=0;S.onclick=()=>{p=(p+1)%c.length;let C=c[p];S.classList.toggle("is-active",!!C);let x=S.querySelector("span");x&&(x.textContent=C?`Tag: ${C[0].toUpperCase()+C.slice(1)}`:"Tag"),l&&(l.value=C,k())}}setTimeout(()=>{a.forEach((c,p)=>{let C=o(`#qrCardCanvas_${p}`);C&&typeof window.drawQR=="function"&&window.drawQR(C,c.realShort||c.url||c.dest||c.url||i+"/"+(c.slug||""),u.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}r()}function Et(e,t){let i=window.location.origin;u.activeQrId=t||"";let a=re(),s=a.find(r=>r.id===u.activeQrId||r.slug===u.activeQrId)||a[0];if(!s){j("qr","create");return}e.innerHTML=`

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div class="qr-detail-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">

      <div class="qr-detail-title-grp" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;flex-shrink:0;" onclick="window.appShell.navigate('qr')">\u2190</button>

        <h2 style="font-size:22px;font-weight:800;color:#0070f3;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s.title}</h2>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="Edit title" onclick="alert('Editing QR code title')">\u270F\uFE0F</button>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="More">\xB7\xB7\xB7</button>

      </div>

      <div class="qr-detail-dl-grp" style="display:flex;gap:10px;flex-wrap:wrap;">

        <button class="auth-submit-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrPNG('${s.slug}')">

          <span>\u{1F4E5}</span> Download PNG

        </button>

        <button class="sso-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrSVG('${s.slug}')">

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

          <div style="color:#0070f3;font-size:13px;word-break:break-all;">\u21B3 ${s.dest}</div>

        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Short link</div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#0070f3;font-size:14px;font-weight:700;">${(s.realShort&&s.realShort!==s.dest&&s.realShort.length<60?s.realShort:i+"/"+(s.slug||"lnk")).replace(/^https?:\/\//,"")}</span>
            <button class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;" onclick="window.appShell.copy('${s.realShort&&s.realShort!==s.dest&&s.realShort.length<60?s.realShort:i+"/"+(s.slug||"lnk")}')">\u{1F4CB} Copy</button>
          </div>
        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Tags</div>

          <div style="color:#64748b;font-size:13px;">\u{1F3F7}\uFE0F ${s.tag||"No tags"}</div>

        </div>

        <div>

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Created on</div>

          <div style="color:#64748b;font-size:13px;">${s.createdAt}</div>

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

          ${["#ff007f","#0070f3","#10b981","#0b132b","#ff9900"].map(r=>`

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${r};border:2px solid ${u.appUser.selectedQrColor===r?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${r}')"></button>

          `).join("")}

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 20px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:600;margin-bottom:14px;" onclick="window.appShell.toast('Custom QR design saved!')">

          \u{1F3A8} Customize frame &amp; colors

        </button>

        <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">

          <span style="color:#0070f3;font-size:13px;font-weight:700;">${(s.realShort&&s.realShort!==s.dest?s.realShort:s.slug?i.replace(/^https?:\/\//,"")+"/"+s.slug:s.dest||"").replace(/^https?:\/\//,"")}</span>

          <span style="color:#64748b;cursor:pointer;">\xB7\xB7\xB7</span>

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

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;word-break:break-word;">Code analytics \u2014 ${s.dest.slice(0,45)}...</h3>

          <a href="#analytics" style="color:#0070f3;font-size:13px;font-weight:600;text-decoration:none;">\u21C4 Switch to all links</a>

        </div>

        <div class="qr-analytics-controls" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">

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

  `,setTimeout(()=>{let r=o("#qrDetailCanvas");r&&typeof window.drawQR=="function"&&window.drawQR(r,s.realShort||s.url||s.dest||s.url||i+"/"+(s.slug||""),u.appUser.selectedQrColor||"#ff007f","#ffffff",200)},50)}function Pt(e){u.appUser.selectedQrColor=e;let t=o("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,"https://tinyurl.com/3WeOEOz",e,"#ffffff",200),v(`QR code color updated to ${e}`)}function ct(e,t){let i=(typeof t=="number"?o(`#qrCardCanvas_${t}`):null)||o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(i){let a=document.createElement("a");a.href=i.toDataURL("image/png"),a.download=`healink-qr-${e||"code"}.png`,a.click(),v("Downloaded high-resolution SCAN ME QR code (PNG)!")}else v("Downloaded high-resolution SCAN ME QR code (PNG)!")}function zt(e){let t=o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(!t){v("Downloaded QR vector SVG!");return}try{let i=t.width||200,a=t.height||200,l=t.getContext("2d").getImageData(0,0,i,a).data,n="",d=Math.max(1,Math.floor(i/35));for(let S=0;S<a;S+=d)for(let c=0;c<i;c+=d){let p=(S*i+c)*4,C=l[p],x=l[p+1],y=l[p+2];if(l[p+3]>100&&(C<240||x<240||y<240)){let $="#"+(16777216+(C<<16)+(x<<8)+y).toString(16).slice(1);n+=`<rect x="${c}" y="${S}" width="${d}" height="${d}" fill="${$}"/>
`}}let f=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${i}" height="${a}" viewBox="0 0 ${i} ${a}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${n}

</svg>`,b=new Blob([f],{type:"image/svg+xml;charset=utf-8"}),k=URL.createObjectURL(b),m=document.createElement("a");m.href=k,m.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(m),m.click(),document.body.removeChild(m),URL.revokeObjectURL(k),v("Downloaded print-ready Vector QR Code (SVG)!")}catch{ct(e)}}var Ge=se(()=>{oe();de();Ue()});function Re(e,t){function i(x){if(!x||typeof x!="string")return!1;let y=x.replace("#","").trim();if(y.length<6)return!1;let T=parseInt(y.substring(0,2),16),$=parseInt(y.substring(2,4),16),h=parseInt(y.substring(4,6),16);return(T*299+$*587+h*114)/1e3>140}function a(x){return x.textColor&&x.textColor!=="#ffffff"&&x.textColor!=="#fff"?!0:i(x.bgColor)}let s=pt(),r=window.location.origin,l=t||(s.length===0?"catalog":"list"),n="All templates",d=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository (\u2605 18.4k)",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}],f=d[0],b="#00c6ff",k="healink.store";function m(x,y="currentColor"){switch(x){case"instagram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${y}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;case"mail":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${y}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;case"youtube":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${y}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${y}"></polygon></svg>`;case"x":return`<svg width="14" height="14" viewBox="0 0 24 24" fill="${y}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"spotify":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${y}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${y}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${y}"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${y}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"telegram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${y}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${y}" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>`}}function S(x){switch(x.avatarType){case"hotel":return`<div style="width:52px;height:52px;border-radius:50%;background:#1e2536;border:2px solid #c5a059;display:grid;place-items:center;box-shadow:0 6px 18px rgba(197, 160, 89, 0.35);">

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

        </div>`}}function c(x){switch(x.cardType){case"hotel_sunset":return`<div style="width:100%;border-radius:12px;overflow:hidden;background:linear-gradient(180deg, #ea580c 0%, #7c2d12 40%, #0f172a 100%);padding:14px 12px;display:flex;flex-direction:column;justify-content:flex-end;height:100px;box-shadow:inset 0 0 30px rgba(0,0,0,0.5);">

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

        </div>`}}function p(x,y=!1,T={}){let $=y&&T.title!==void 0?T.title:x.title,h=y&&T.tagline!==void 0?T.tagline:x.tagline,L=y&&T.btn1!==void 0?T.btn1:x.btn1Text,g=y&&T.btn2!==void 0?T.btn2:x.btn2Text;return`

      <div class="template-phone-preview" style="background:${x.bgColor}; color:${x.textColor||"#ffffff"};">

        <div class="mini-notch" style="${a(x)?"background:rgba(0,0,0,0.18);":"background:rgba(0,0,0,0.45);"}"></div>

        ${S(x)}

        <div style="font-weight:800; font-size:16px; margin-top:8px; text-align:center; color:${x.textColor||"#ffffff"}; letter-spacing:-0.02em;" id="${y?"mockupTitle":""}">${$}</div>

        <div style="font-size:11px; color:${x.textColor?x.textColor+"aa":"#94a3b8"}; margin-top:3px; text-align:center; max-width:88%; line-height:1.3;" id="${y?"mockupTagline":""}">${h}</div>

        <div style="display:flex; gap:10px; align-items:center; margin:10px 0 12px; color:${x.textColor?x.textColor+"bb":"#cbd5e1"};">

          ${x.socials.map(w=>m(w,x.textColor?x.textColor+"cc":"#cbd5e1")).join("")}

        </div>

        <div style="display:flex; flex-direction:column; gap:7px; width:100%; margin-bottom:12px;">

          <div style="background:${x.btnBg}; color:${x.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${x.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${y?"mockupBtn1":""}">

            ${L}

          </div>

          <div style="background:${x.btnBg}; color:${x.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${x.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${y?"mockupBtn2":""}">

            ${g}

          </div>

        </div>

        ${c(x)}

        <div style="margin-top:auto;padding-top:10px;font-size:9px;color:${x.textColor?x.textColor+"66":"#64748b"};">

          Powered by HEA Link

        </div>

      </div>

    `}function C(){if(s=pt(),l==="catalog"){let y=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],T=n==="All templates"?d:d.filter(h=>h.category===n);e.innerHTML=`

        <div class="view-header">

          <div>

            <h2 style="margin:0 0 4px;font-size:24px;">Choose a Template for Your Page</h2>

            <p style="color:#94a3b8;font-size:14px;margin:0;">Select a professionally crafted layout to showcase your links and brand.</p>

          </div>

          ${s.length>0?'<button class="sso-btn" style="width:auto;padding:8px 18px;" id="btnReturnToPageList">\u2190 Back to My Pages</button>':""}

        </div>

        <!-- Template Filter Pills (Matching Bitly category filters) -->

        <div class="bio-cat-pills-bar" style="display:flex;gap:10px;overflow-x:auto;padding-bottom:12px;margin:0 0 20px;align-items:center;-webkit-overflow-scrolling:touch;scrollbar-width:none;">
          ${s.length>0?'<button class="sso-btn" style="width:auto;padding:7px 16px;white-space:nowrap;font-size:13px;margin-right:8px;border-radius:99px;" id="btnReturnToPageList">\u2190 Back to My Pages</button>':""}

          ${y.map(h=>`

            <button class="home-type-tab ${n===h?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${h}">

              ${h} ${h==="All templates"?`(${d.length})`:""}

            </button>

          `).join("")}

        </div>

        <!-- 12 Smartphone-Styled Template Cards Grid -->

        <div class="template-grid" id="templateGrid">

          ${T.map(h=>{let L=a(h),g=h.bgColor||(L?"#ffffff":"#0f172a"),w=L?`linear-gradient(180deg, ${h.bgColor} 0%, ${h.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${h.bgColor} 0%, ${h.cardBg||"#111827"} 100%)`,E=L?h.textColor||"#1e293b":"#ffffff",I=L?"#64748b":"#94a3b8",F=L?`${h.accent}14`:`${h.accent}1a`,q=L?`${h.accent}30`:`${h.accent}38`,W=L?`${h.accent}30`:`${h.accent}33`,Q=h.btnShadow&&h.btnShadow!=="none"?h.btnShadow:`0 4px 16px ${h.accent}35`;return`
            <div class="template-card ${L?"template-card-light":"template-card-dark"}" data-id="${h.id}" style="--tmpl-accent:${h.accent}; --tmpl-border:${W}; --tmpl-hover-shadow:${h.accent}38; --tmpl-footer-bg:${w}; --tmpl-card-bg:${g}; --tmpl-divider:${L?h.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${W}; background:${g}; box-shadow: 0 10px 28px ${h.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
              ${p(h,!1)}
              <div class="template-card-footer" style="background:${w} !important; border-top: 1px solid ${L?h.accent+"20":"rgba(255,255,255,0.08)"};">
                <div>
                  <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${h.accent};background:${F};border:1px solid ${q};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${h.badge}</span>
                  <h4 style="margin:4px 0 6px;color:${E};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${h.title}</h4>
                  <p style="font-size:12px;color:${I};line-height:1.45;margin:0 0 14px;">${h.desc}</p>
                </div>
                <button class="auth-submit-btn btn-use-template" data-id="${h.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${h.btnBg};color:${h.btnColor};box-shadow:${Q};border:none;border-radius:9999px;cursor:pointer;">
                  Use this template \u2192
                </button>
              </div>
            </div>
            `}).join("")}

        </div>

      `;let $=o("#btnReturnToPageList");$&&($.onclick=()=>{l="list",C()}),M(".filter-cat-btn").forEach(h=>{h.onclick=()=>{n=h.dataset.cat,C()}}),M(".template-card").forEach(h=>{h.onclick=L=>{let g=h.dataset.id;f=d.find(E=>E.id===g)||d[0],b="#00c6ff",l="configure",C()}});return}if(l==="configure"){let y=f.id.replace(/_/g,"-"),T=f.title,$=f.tagline,h=f.btn1Text,L=f.btn2Text;e.innerHTML=`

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

              <div class="configure-url-row" style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">

                <select id="configBioDomain" class="home-domain-select" style="min-width:140px;">

                  <option value="healink.store" selected>healink.store</option>

                  <option value="hea.link">hea.link</option>

                  <option value="tinyurl.com">tinyurl.com</option>

                  <option value="healink.store">healink.store</option>

                  <option value="bit.ly">bit.ly</option>

                </select>

                <span class="configure-url-prefix">/m/</span>

                <input type="text" id="configBioSlug" class="configure-slug-input" style="flex:1;min-width:150px;" value="${y}" placeholder="custom-back-half" required>

              </div>



            </div>

            <!-- 2. Page Content Details Card -->

            <div class="configure-card">

              <h3 style="color:#0070f3;font-size:17px;font-weight:700;margin:0 0 16px;display:flex;align-items:center;gap:8px;">

                <span>\u270F\uFE0F</span> Page Content Details

              </h3>

              <div class="create-link-field" style="margin-bottom:14px;">

                <label style="font-size:12.5px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Page Title</label>

                <input type="text" id="configBioTitle" value="${T}" placeholder="e.g. The Grand Hotel">

              </div>

              <div class="create-link-field" style="margin-bottom:18px;">

                <label style="font-size:12.5px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Tagline / Description</label>

                <input type="text" id="configBioTagline" value="${$}" placeholder="e.g. Your new escape awaits">

              </div>

              <div class="bio-btn-config-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Primary Button Text</label>

                  <input type="text" id="configBtn1Text" value="${h}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn1Url" value="${f.btn1Url}">

                </div>

              </div>

              <div class="bio-btn-config-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">

                <div class="create-link-field">

                  <label style="font-size:12px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Secondary Button Text</label>

                  <input type="text" id="configBtn2Text" value="${L}">

                </div>

                <div class="create-link-field">

                  <label style="font-size:12px;color:#475569;font-weight:600;display:block;margin-bottom:6px;">Destination URL</label>

                  <input type="url" id="configBtn2Url" value="${f.btn2Url}">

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

                  ${[{c:"#0070f3",name:"Electric Blue"},{c:"#00c6ff",name:"Cyber Cyan"},{c:"#10b981",name:"Emerald"},{c:"#f97316",name:"Orange"},{c:"#ef4444",name:"Crimson"},{c:"#8b5cf6",name:"Purple"},{c:"#ff007f",name:"Pink"},{c:"#060b18",name:"Obsidian"}].map(B=>`

                    <button class="color-dot-swatch ${b===B.c?"active":""}" data-color="${B.c}" title="${B.name}" style="background:${B.c};border:2px solid ${B.c==="#060b18"?"#ffffff33":"transparent"};"></button>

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

              <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding:14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;">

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

              <div class="phone-screen" id="mockupScreen" style="border-top:3px solid ${b};background:${f.bgColor};color:${f.textColor||"#ffffff"};">

                ${p(f,!0,{title:T,tagline:$,btn1:h,btn2:L})}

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

      `;let g=()=>{let B=o("#configQrCanvas"),U=(o("#configBioSlug")?.value.trim()||"my-page").toLowerCase(),z=o("#configBioDomain")?.value||"healink.store";B&&typeof window.drawQR=="function"&&window.drawQR(B,`https://${z}/m/${U}`,b,"#ffffff",105)};setTimeout(g,50);let w=o("#configBioTitle"),E=o("#configBioTagline"),I=o("#configBioSlug"),F=o("#configBioDomain"),q=o("#configBtn1Text"),W=o("#configBtn2Text");w&&(w.oninput=()=>{let B=w.value||f.title,U=o("#mockupTitle");U&&(U.textContent=B)}),E&&(E.oninput=()=>{let B=E.value||f.tagline,U=o("#mockupTagline");U&&(U.textContent=B)}),q&&(q.oninput=()=>{let B=q.value||f.btn1Text,U=o("#mockupBtn1");U&&(U.textContent=B)}),W&&(W.oninput=()=>{let B=W.value||f.btn2Text,U=o("#mockupBtn2");U&&(U.textContent=B)}),I&&(I.oninput=g),F&&(F.onchange=()=>{k=F.value,g()}),M(".color-dot-swatch").forEach(B=>{B.onclick=()=>{b=B.dataset.color,M(".color-dot-swatch").forEach(ee=>ee.classList.toggle("active",ee===B));let U=o("#mockupScreen");U&&(U.style.borderTopColor=b);let z=o(".phone-mockup");z&&(z.style.boxShadow=`0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px ${b}40`),g()}});let Q=o("#btnCfgTabSettings"),R=o("#btnCfgTabPreview"),G=o("#cfgColSettings"),V=o("#cfgColPreview");Q&&R&&G&&V&&(Q.onclick=()=>{Q.classList.add("active"),R.classList.remove("active"),G.classList.remove("hidden-mobile"),V.classList.add("hidden-mobile")},R.onclick=()=>{R.classList.add("active"),Q.classList.remove("active"),V.classList.remove("hidden-mobile"),G.classList.add("hidden-mobile")},window.innerWidth<=768&&V.classList.add("hidden-mobile")),o("#btnBackToTemplates").onclick=()=>{l="catalog",C()},o("#btnCancelConfig").onclick=()=>{l="catalog",C()},o("#btnPublishConfiguredPage").onclick=async()=>{let U=(o("#configBioSlug")?.value.trim()||f.id.replace(/_/g,"-")).toLowerCase().replace(/[^a-z0-9-]/g,"")||"my-page",z=o("#configBioDomain")?.value||"healink.store",ee=o("#configBioTitle")?.value.trim()||f.title,ae=o("#configBioTagline")?.value.trim()||f.tagline,le=o("#configBtn1Text")?.value.trim()||f.btn1Text,pe=o("#configBtn1Url")?.value.trim()||f.btn1Url,_=o("#configBtn2Text")?.value.trim()||f.btn2Text,K=o("#configBtn2Url")?.value.trim()||f.btn2Url,N={slug:U,domain:z,title:ee,tagline:ae,btn1Text:le,btn1Url:pe,btn2Text:_,btn2Url:K,templateId:f.id,links:[...pe?[{label:le||"Link 1",url:pe}]:[],...K?[{label:_||"Link 2",url:K}]:[]],url:`${z&&z!=="healink.store"&&z!==window.location.hostname?"https://"+z:window.location.origin}/m/${U}`,color:b,views:0,engagements:0,createdAt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})},te=O();if(!te){window.appShell.toast("Please log in to publish a Bio Page");return}try{let X=await fetch("/api/bios",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+te},body:JSON.stringify({slug:U,title:N.title,tagline:N.tagline,avatar:N.avatar||"",theme:N.theme||"cyber-dark",links:N.links||[]})});if(X.status===401){ie();return}let he=await X.json().catch(()=>({}));if(!X.ok){if(X.status===403&&he.code==="PLAN_LIMIT_REACHED"){window.appShell.toast(he.error||"Bio page limit reached for current plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}window.appShell.toast(he.error||"Failed to publish bio page");return}let ve=he&&(he.page||he.bio),et=ve?{...N,...ve,id:ve._id||ve.id||N.slug,url:`${z&&z!=="healink.store"&&z!==window.location.hostname?"https://"+z:window.location.origin}/m/${ve.slug||U}`}:N;u.cachedBios.unshift(et),window.appShell.toast(`Page created successfully: ${et.url}`),window.appShell.copy(et.url),l="list",C()}catch(X){window.appShell.toast(X.message||"Unable to reach server to publish bio page")}};return}if(s.length===0){e.innerHTML=`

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

      `;let y=()=>{l="catalog",C()};o("#btnLaunchTemplateCatalog").onclick=y;let T=o("#btnEmptyCreateBio");T&&(T.onclick=y);return}e.innerHTML=`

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

        <span class="page-count-badge" id="pageCountBadge">${s.length} published page${s.length===1?"":"s"}</span>

      </div>

      <div id="pagesListContainer">

      ${s.map(y=>{let T=y.url||`${r}/m/${y.slug}`;return`

          <div class="page-row-card" data-slug="${y.slug}" data-title="${(y.title||"").toLowerCase()}" data-tagline="${(y.tagline||"").toLowerCase()}">

            <div class="page-row-main">

              <div class="page-wireframe-thumb" style="background:${y.color||"#00c6ff"}15;border-color:${y.color||"#00c6ff"}40;">

                <span style="font-weight:800;color:${y.color||"#ffffff"};">${y.title?y.title.slice(0,10):"Page"}</span>

                <div class="wireframe-bar" style="background:${y.color||"#00c6ff"};opacity:0.8;"></div>

                <div class="wireframe-bar"></div>

                <div class="wireframe-bar"></div>

              </div>

              <div class="page-row-info">

                <h3 class="page-row-title">

                  <a href="${T}" target="_blank" rel="noopener">${T} \u2197</a>

                </h3>

                <div class="page-row-tagline">${y.tagline||"Custom verified landing page"} \u2022 Created ${y.createdAt||"Recent"}</div>

                <div class="page-row-stats">

                  <span>\u{1F4CA} <b>${y.views||0}</b> views</span>

                  <span>\u{1F3AF} <b>${y.engagements||0}</b> engagements</span>

                </div>

              </div>

            </div>

            <div class="page-row-actions">

              <a class="auth-submit-btn page-live-btn" href="${T}" target="_blank" rel="noopener">

                \u{1F680} View Live Page

              </a>

              <button class="topbar-icon-btn" title="Copy Bio Link" onclick="window.appShell.copy('${T}')">\u{1F4CB}</button>

              <button class="topbar-icon-btn" title="Share QR" onclick="window.appShell.navigate('qr-detail', '${y.slug}')">\u25A6</button>

              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" onclick="window.appShell.deletePage('${y.slug}')">\u{1F5D1}\uFE0F</button>

            </div>

          </div>

        `}).join("")}

      </div>

      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2022 You've reached the end of your Pages \u2022

      </div>

    `;let x=o("#pageSearchInput");x&&(x.oninput=()=>{let y=x.value.toLowerCase().trim();M(".page-row-card").forEach(T=>{let $=!y||T.dataset.slug.includes(y)||T.dataset.title.includes(y)||T.dataset.tagline.includes(y);T.style.display=$?"flex":"none"})}),o("#btnLaunchTemplateCatalog").onclick=()=>{l="catalog",C()}}C()}var ft=se(()=>{oe();de()});async function It(e){let t=re(),i=t.reduce((c,p)=>{let C=typeof p.clicks=="number"?p.clicks:Array.isArray(p.clicks)?p.clicks.length:0;return c+C},0),a=t.reduce((c,p)=>{let C=typeof p.scans=="number"?p.scans:parseInt(p.scans,10)||0;return c+C},0),s=0,r=[],l={mobile:0,desktop:0,tablet:0},n=[],d=JSON.parse(localStorage.getItem("hea_session")||"{}");try{if(d&&d.token){let c=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+d.token}});if(c.ok){let p=await c.json();p.totalClicks!==void 0&&(i=p.totalClicks),p.totalScans!==void 0&&(a=p.totalScans),p.uniqueVisitors!==void 0&&(s=p.uniqueVisitors),Array.isArray(p.topReferrers)&&(r=p.topReferrers),p.deviceBreakdown&&(l=p.deviceBreakdown),Array.isArray(p.recentClicks)&&(n=p.recentClicks)}}}catch{}let f="";r&&r.length>0?f=r.map(c=>{let p=Math.min(Math.max(c.percent||0,0),100);return`
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="color:#0b132b;font-weight:600;">${c.name||"Direct"}</span>
            <span style="color:#0070f3;font-weight:700;">${p}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${c.count||0})</span></span>
          </div>
          <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
            <div style="width:${p}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
          </div>
        </div>
      `}).join(""):f=`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4CA}</div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `;let b="";if(l.mobile>0||l.desktop>0||l.tablet>0?b=`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Mobile (iOS &amp; Android)</span>
          <span style="color:#059669;font-weight:700;">${l.mobile}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${l.mobile}%;height:100%;background:#059669;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Desktop (Windows &amp; Mac)</span>
          <span style="color:#0070f3;font-weight:700;">${l.desktop}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${l.desktop}%;height:100%;background:#0070f3;border-radius:99px;"></div>
        </div>
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">Tablet</span>
          <span style="color:#8b5cf6;font-weight:700;">${l.tablet}%</span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${l.tablet}%;height:100%;background:#8b5cf6;border-radius:99px;"></div>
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
    <div class="analytics-kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${t.length}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;">\u{1F7E2} Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;" id="analyticsLiveClicks">${i}</div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b>${s}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;">${a}</div>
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
          ${f}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${b}
        </div>
      </div>
    </div>
  `,window.EventSource&&d&&d.token){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let c=new EventSource("/api/analytics/stream?token="+encodeURIComponent(d.token));window._analyticsEventSource=c,c.addEventListener("click",p=>{try{let C=document.getElementById("analyticsLiveClicks");if(C){let y=parseInt(C.textContent.replace(/,/g,""),10)||0;C.textContent=(y+1).toLocaleString()}let x=document.getElementById("analyticsLastUpdated");x&&(x.textContent="\xB7 Click recorded just now!")}catch{}})}catch{}}let m=o("#btnExportCSV");m&&(m.onclick=Je);let S=o("#btnAIAnalyze");S&&(S.onclick=()=>{let c=o("#appAssistDrawer");c&&(c.hidden=!1);let p=o("#drawerChatInput");p&&(p.value=`Analyze my click analytics: I have ${t.length} links and ${i} total clicks. How can I increase conversion?`,o("#drawerChatForm")?.dispatchEvent(new Event("submit")))})}var Mt=se(()=>{oe();de()});function ht(e){let t=o("#appAssistDrawer"),i=o("#drawerAiContent"),a=o("#drawerSettingsContent"),s=o("#drawerChatForm"),r=o("#drawerTitle"),l=o("#drawerCloseBtn"),n=o(".drawer-drag-handle");if(n&&t&&!n._bound){n._bound=!0;let d=0;n.addEventListener("touchstart",f=>{d=f.touches[0].clientY},{passive:!0}),n.addEventListener("touchmove",f=>{f.touches[0].clientY-d>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(i&&(i.hidden=!0),s&&(s.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(i&&(i.hidden=!0),s&&(s.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(i&&(i.hidden=!1),s&&(s.style.display=""),a&&(a.hidden=!0),r&&(r.innerHTML="<span>\u2728</span> HEA Assist"),l&&(l.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function _e(e){let t=!e||e==="auto"?(navigator.language||"en").split("-")[0]:e;document.documentElement.lang=t,document.documentElement.dir=pi.has(t)?"rtl":"ltr";try{localStorage.setItem("hea_language",e||"auto")}catch{}}async function H(e,t,i){let a=O();if(!a)return ie(),{ok:!1,status:401,data:{}};let s={Authorization:"Bearer "+a};i!==void 0&&(s["Content-Type"]="application/json");let r;try{r=await fetch(t,{method:e,headers:s,body:i!==void 0?JSON.stringify(i):void 0})}catch{return{ok:!1,status:0,data:{error:"Unable to reach the server. Check your connection."}}}let l=await r.json().catch(()=>({}));return r.status===401&&!t.startsWith("/api/auth/change-password")&&(v("Your session ended. Please log in again."),setTimeout(ie,900)),{ok:r.ok,status:r.status,data:l}}function Ae(e,t){try{let i=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),s={...i?JSON.parse(i):{},...t||{},isVerified:!0};e&&(s.token=e,localStorage.setItem("hea_token",e),sessionStorage.setItem("hea_token",e)),localStorage.setItem("hea_session",JSON.stringify(s)),sessionStorage.setItem("hea_session",JSON.stringify(s))}catch{}if(t){t.name&&(u.appUser.name=t.name),t.email&&(u.appUser.email=t.email);let i=o("#sidebarUserName");i&&t.name&&(i.textContent=t.name);let a=o("#topbarAvatar");a&&t.name&&(a.textContent=t.name.split(" ").map(s=>s[0]).join("").slice(0,2).toUpperCase())}}function Se(e,t=!1){if(!e)return"\u2014";let i=new Date(e);return isNaN(i)?"\u2014":t?i.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function Ut(e){if(!e)return"";let t=Math.max(0,Math.round((Date.now()-new Date(e).getTime())/1e3));return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} days ago`}function D(e,t,i){e&&(t?(e.dataset.label=e.textContent,e.textContent=i||"Saving\u2026",e.disabled=!0):(e.textContent=e.dataset.label||e.textContent,e.disabled=!1))}function bt(e,t){let i=URL.createObjectURL(e),a=document.createElement("a");a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}function gi(){return`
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
              <input type="text" id="setDisplayName" maxlength="80" value="${P(u.appUser.name||"")}" style="${me}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${J}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(Dt).map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}
              </select>
            </div>
            <button type="button" class="sso-btn" id="btnSaveLanguage" style="width:auto;padding:8px 18px;margin-bottom:12px;">Update language</button>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSecurity" class="settings-content-section">
            <h3 style="${ne}">Security &amp; authentication</h3>
            <div id="setPasswordBlock"></div>
            <div class="settings-section-divider"></div>
            <h3 style="${ne}">Two-factor authentication</h3>
            <p style="${Le}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${J}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${ne}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${Le}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${J}">Loading sessions\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${ne}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${J}">Loading\u2026</div></div>
            <div class="settings-section-divider"></div>
            <h3 style="${ne}">Email notifications</h3>
            <div id="setMailWarning"></div>
            <div id="setEmailPrefs"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAccountDetails" class="settings-content-section">
            <h3 style="${ne}">Account details</h3>
            <div id="setAccountDetails" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionBilling" class="settings-content-section">
            <h3 style="${ne}">Plan &amp; usage</h3>
            <div id="setBillingBlock"><div style="${J}">Loading usage\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${ne}">Users &amp; team</h3>
            <p style="${Le}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${J}">Loading workspaces\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${ne}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;">\u{1F4E5} Export CSV</button>
            </div>
            <p style="${Le}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${Z}"><div style="${J}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${ne}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${ne}">Download your data (SAR)</h3>
            <p style="${Le}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, analytics, sessions and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${ne}color:#b91c1c;">Delete account</h3>
            <p style="${Le}">Permanently deletes your account and every link, QR code, bio page and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>
            </div>
          </div>
        </div>
      </div>
    </div>`}function ui(){let e=o("#setPlanPill"),t=A.overview;if(!e||!t)return;let i=t.entitlements.planKey==="free"&&!t.user.isAdmin;e.innerHTML=t.user.isAdmin?"<span>\u{1F6E1}\uFE0F</span> Admin \xB7 Unlimited":`<span>${i?"\u{1F331}":"\u{1F451}"}</span> ${P(t.entitlements.name)} plan`,e.style.background=i?"rgba(100,116,139,0.1)":"rgba(245,158,11,0.1)",e.style.color=i?"#475569":"#b45309"}function hi(){let e=A.overview;if(!e)return;let t=o("#setDisplayName");t&&document.activeElement!==t&&(t.value=e.user.name||"");let i=o("#setLanguage");i&&document.activeElement!==i&&(i.value=e.user.language||"auto")}function bi(){let e=o("#setPasswordBlock"),t=A.overview;if(!e||!t||e.dataset.rendered===String(t.user.hasPassword))return;if(e.dataset.rendered=String(t.user.hasPassword),!t.user.hasPassword){let a=t.user.authProviders.filter(s=>s!=="password").map(s=>s[0].toUpperCase()+s.slice(1)).join(" / ")||"social sign-in";e.innerHTML=`<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${Z}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${P(a)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${P(t.user.email)}.</div>`;return}let i=t.security.passwordChangedAt?`Last changed ${Se(t.security.passwordChangedAt)}.`:"";e.innerHTML=`
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${i}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${me}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${me}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${me}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`,o("#btnUpdatePass").onclick=$i}function mt(){let e=o("#set2faBlock"),t=A.overview;if(!(!e||!t)&&!(e.dataset.mode==="setup"||e.dataset.mode==="codes"))if(t.security.twoFactorEnabled){let i=t.security.recoveryCodesRemaining;e.dataset.mode="on",e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">\u2713 Two-factor authentication is on</div>
          <div style="${J}">${i} of 8 recovery codes left${i<=2?' \u2014 <b style="color:#b45309;">generate new ones soon</b>':""}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${t.user.hasPassword?"":"hidden"}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${Ye}padding:9px 16px;">Turn off 2FA</button>
      </div>`,o("#btn2faNewCodes").onclick=Li,o("#btn2faDisable").onclick=Ai}else e.dataset.mode="off",e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${J}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`,o("#btn2faSetup").onclick=Ti}function mi(){let e=o("#setSessionsList");if(!e)return;if(!A.sessions.length){e.innerHTML=`<div style="${J}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;return}let t=d=>d==="mobile"?"\u{1F4F1}":d==="tablet"?"\u{1F4F2}":"\u{1F4BB}",i={signed_out:"Signed out",revoked_by_user:"Signed out from Settings",signed_out_elsewhere:"Signed out from another device",password_changed:"Ended by password change",password_reset:"Ended by password reset",email_changed:"Ended by email change"},a=A.sessions.filter(d=>!d.revokedAt),s=A.sessions.filter(d=>d.revokedAt).slice(0,5),r=d=>{let f=[d.city,d.country].filter(Boolean).join(", ")||"Location unknown",b=d.revokedAt?`<span style="font-size:12px;color:#94a3b8;">${P(i[d.revokedReason]||"Ended")} \xB7 ${Ut(d.revokedAt)}</span>`:d.current?'<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>':`<button type="button" class="btn-revoke-session" data-sid="${P(d.sid)}" style="${Ye}">Sign out</button>`;return`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${d.revokedAt?"opacity:.6;":""}">
      <div style="display:flex;gap:10px;align-items:center;min-width:0;flex:1 1 200px;">
        <div style="font-size:20px;flex-shrink:0;">${t(d.deviceType)}</div>
        <div style="min-width:0;"><div style="font-weight:700;color:#0b132b;font-size:14px;word-break:break-word;">${P(d.browser||"Browser")} on ${P(d.os||"Unknown OS")}</div>
          <div style="font-size:12px;color:#64748b;word-break:break-word;">${P(f)} \xB7 signed in ${Se(d.createdAt,!0)} via ${P((d.method||"password").replace("_"," "))}${d.revokedAt?"":` \xB7 active ${Ut(d.lastSeenAt)}`}</div></div>
      </div>${b}</div>`};e.innerHTML=a.map(r).join("")+(s.length?`<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${s.map(r).join("")}`:""),e.querySelectorAll(".btn-revoke-session").forEach(d=>d.onclick=()=>Ei(d.dataset.sid,d));let l=a.filter(d=>!d.current).length,n=o("#btnRevokeOthers");n&&(n.disabled=l===0)}function vi(){let e=o("#setEmailBlock"),t=A.overview;if(!e||!t||e.dataset.mode==="editing")return;let i=t.user,a=t.security.twoFactorEnabled,s=`
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td data-label="Email"><b style="word-break:break-all;">${P(i.email)}</b></td><td data-label="Status"><span style="color:#10b981;font-size:13px;font-weight:700;">${i.isVerified?"\u2713 Verified":"Unverified"}</span></td><td data-label="Use" style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;i.pendingEmail?s+=`<div style="${Z}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${P(i.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`:s+=`<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${Z}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${me}"></div>
        ${i.hasPassword?`<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${me}"></div>`:""}
        ${a?'<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
        <div style="${J}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`,e.innerHTML=s,o("#btnStartEmail")&&(o("#btnStartEmail").onclick=()=>{o("#setEmailForm").hidden=!1,o("#btnStartEmail").hidden=!0,e.dataset.mode="editing"}),o("#btnSendEmailCode")&&(o("#btnSendEmailCode").onclick=zi),o("#btnConfirmEmail")&&(o("#btnConfirmEmail").onclick=Ii),o("#btnCancelEmail")&&(o("#btnCancelEmail").onclick=Mi)}function yi(){let e=o("#setEmailPrefs"),t=A.overview;if(!e||!t)return;let i=o("#setMailWarning");i&&(i.innerHTML=t.emailServiceConfigured?"":`<div style="${Z}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;">\u26A0\uFE0F Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`);let a=t.user.emailPreferences,s=[["securityAlerts","Security alerts","New sign-ins, password, email and 2FA changes. Strongly recommended."],["linkMilestones","Link milestones","Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks."],["productUpdates","Product updates","Occasional news about new HEA Link features."]];e.innerHTML=s.map(([r,l,n])=>`
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${r}" ${a[r]?"checked":""} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${l}</span><br><span style="font-size:12px;color:#64748b;">${n}</span></span>
      </label>`).join(""),e.querySelectorAll(".set-pref").forEach(r=>r.onchange=()=>Bi(r))}function Rt(){let e=o("#setAccountDetails"),t=A.overview;if(!e||!t)return;let i=t.user,a=(i.authProviders.length?i.authProviders:["password"]).map(r=>r[0].toUpperCase()+r.slice(1)).join(", "),s=(r,l,n="#0b132b")=>`<div style="${Z}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${r}</div><div style="font-size:14px;font-weight:700;color:${n};margin-top:4px;word-break:break-all;">${l}</div></div>`;e.innerHTML=[s("Account ID",P(i.id||"\u2014")),s("Member since",Se(i.createdAt)),s("Sign-in methods",P(a)),s("Plan",P(i.isAdmin?"Admin (Unlimited)":t.entitlements.name),"#0070f3"),s("Account status",i.isVerified?"Active \xB7 email verified":"Email not verified",i.isVerified?"#10b981":"#b45309"),s("Workspaces",String(t.usage.workspaces))].join("")}function xi(){let e=o("#setBillingBlock"),t=A.overview;if(!e||!t)return;let i=t.entitlements,a=t.user.isAdmin||Bt.indexOf(i.planKey)>=Bt.length-1,s=i.priceMonthly?`$${(i.priceMonthly/100).toFixed(2)}/month`:"Free",r=(l,n)=>{let d=t.usage[l]||0,f=i[l],b=t.user.isAdmin||f===null||f===void 0||f<0||f>=1e6,k=b||f===0?0:Math.min(100,Math.round(d/f*100)),m=k>=90?"#dc2626":k>=70?"#f59e0b":"#0070f3",S=b?`${d.toLocaleString()} \xB7 unlimited`:f===0?'<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>':`${d.toLocaleString()} / ${f.toLocaleString()}`;return`<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${n}</span><span style="font-weight:700;">${S}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${b?0:k}%;background:${m};"></div></div></div>`};e.innerHTML=`
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${P(t.user.isAdmin?"Admin (Unlimited)":i.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${P(s)}${t.user.subscriptionDate?` \xB7 since ${Se(t.user.subscriptionDate)}`:""} \xB7 ${t.usage.clicksThisMonth.toLocaleString()} clicks this month \xB7 analytics kept ${i.analyticsRetentionDays} days</div></div>
      ${a?"":'<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${fi.map(([l,n])=>r(l,n)).join("")}
    <div style="${J}">Usage updates live. Limits come from your plan.</div>`,o("#btnUpgradePlan")&&(o("#btnUpgradePlan").onclick=()=>typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}function wi(){let e=o("#setSsoBlock"),t=A.overview;if(!e||!t)return;let i=!!t.entitlements.sso||t.user.isAdmin;e.innerHTML=`
    <div style="${Z}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${J}">${i?"Included in your plan. SSO is connected by our team \u2014 email us your IdP metadata to set it up.":`Not included in the ${P(t.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(i?"Set up SAML SSO":"Enterprise SSO enquiry")}&body=${encodeURIComponent("Account: "+t.user.email)}">${i?"Request setup":"Contact sales"}</a>
    </div>
    <div style="${Z}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${J}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`}function _t(){let e=o("#setTeamBlock");if(!e||!A.overview)return;let t=A.overview;if(!A.workspaces.length){let n=t.user.isAdmin?"unlimited":t.entitlements.seats;e.innerHTML=`
      <div style="${Z}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${P(t.user.name||t.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${P(t.user.email)} \xB7 personal account</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;"><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;">Create workspace</button></div>
      <div style="${J}">Your ${P(t.user.isAdmin?"admin":t.entitlements.name)} plan includes ${n} seat${n===1?"":"s"} per workspace${n===1?' \u2014 <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates':""}.</div>`,o("#btnCreateWs")&&(o("#btnCreateWs").onclick=Ui),o("#lnkTeamUpgrade")&&(o("#lnkTeamUpgrade").onclick=d=>{d.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")});return}let i=A.workspaces.find(n=>String(n._id||n.id)===String(A.wsId))||A.workspaces[0],a=i.userRole||(t.user.isAdmin?"owner":"viewer"),s=a==="owner"||a==="admin"||t.user.isAdmin,r=A.wsDetail||{members:[],pendingInvites:[],seatUsage:null},l=n=>!s||n.role==="owner"||n.userEmail===t.user.email?`<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${P(n.role)}</span>`:`<select class="settings-select set-role" data-uid="${P(String(n.userId))}" style="max-width:120px;padding:4px 8px;">${["admin","editor","viewer"].map(d=>`<option value="${d}" ${n.role===d?"selected":""}>${d[0].toUpperCase()+d.slice(1)}</option>`).join("")}</select>`;e.innerHTML=`
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${A.workspaces.map(n=>`<option value="${P(String(n._id||n.id))}" ${String(n._id||n.id)===String(i._id||i.id)?"selected":""}>${P(n.name)}</option>`).join("")}</select>
      ${r.seatUsage?`<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${r.seatUsage.used} of ${r.seatUsage.limit} seats used</span>`:""}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${P(a)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${r.members.map(n=>`
        <div style="${Z}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${n.status!=="active"?"opacity:.6;":""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${P((n.userEmail||"?").slice(0,2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${P(n.userEmail)}${n.userEmail===t.user.email?' <span style="font-size:11px;color:#64748b;">(you)</span>':""}</div>
              <div style="font-size:12px;color:#64748b;">${n.status==="active"?"Active":P(n.status)} \xB7 joined ${Se(n.joinedAt||n.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${l(n)}
            ${s&&n.role!=="owner"&&n.userEmail!==t.user.email?`<button type="button" class="set-remove-member" data-uid="${P(String(n.userId))}" data-email="${P(n.userEmail)}" style="${Ye}">Remove</button>`:""}</div>
        </div>`).join("")}
    </div>
    ${s?`
      ${r.pendingInvites.length?`<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${r.pendingInvites.map(n=>`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span style="word-break:break-word;"><b style="word-break:break-all;">${P(n.email)}</b> \xB7 ${P(n.role)} \xB7 expires ${Se(n.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${P(String(n._id||n.id))}" style="${Ye}">Revoke</button></div>`).join("")}`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>`:`<div style="${J}">Only owners and admins can invite or change members.</div>`}`,o("#setWsSelect").onchange=n=>{A.wsId=n.target.value;try{localStorage.setItem("hea_settings_ws",A.wsId)}catch{}Ce()},e.querySelectorAll(".set-role").forEach(n=>n.onchange=()=>Ri(n)),e.querySelectorAll(".set-remove-member").forEach(n=>n.onclick=()=>_i(n)),e.querySelectorAll(".set-revoke-invite").forEach(n=>n.onclick=()=>Ni(n)),o("#btnInvite")&&(o("#btnInvite").onclick=Di)}async function ue(){let e=await H("GET","/api/account/overview");if(!e.ok){e.status!==401&&v(Y(e,"Could not load your settings"));return}A.overview=e.data,Ae(null,{name:e.data.user.name,email:e.data.user.email,plan:e.data.user.plan,isPro:e.data.user.isPro,language:e.data.user.language}),document.documentElement.lang!==(e.data.user.language==="auto"?(navigator.language||"en").split("-")[0]:e.data.user.language)&&_e(e.data.user.language),ui(),hi(),bi(),mt(),vi(),yi(),Rt(),xi(),wi()}async function Ke(){let e=await H("GET","/api/account/sessions");e.ok&&(A.sessions=e.data.sessions||[],mi())}async function Nt(){let e=await H("GET","/api/workspaces");if(A.workspaces=e.ok?e.data.workspaces||[]:[],A.workspaces.length){let t=null;try{t=localStorage.getItem("hea_settings_ws")}catch{}let i=A.workspaces.map(a=>String(a._id||a.id));A.wsId=i.includes(String(A.wsId))?A.wsId:i.includes(t)?t:i[0],await Ce()}else A.wsDetail=null,_t(),gt(null)}async function Ce(){if(!A.wsId)return;let e=await H("GET",`/api/workspaces/${encodeURIComponent(A.wsId)}/members`);A.wsDetail=e.ok?e.data:{members:[],pendingInvites:[],seatUsage:null},_t(),ki()}async function ki(){if(!A.wsId)return gt(null);let e=await H("GET",`/api/workspaces/${encodeURIComponent(A.wsId)}/audit-logs?limit=20`);gt(e)}function gt(e){let t=o("#auditLogsContainer"),i=o("#btnExportAuditLogs");if(!t)return;if(!e){t.innerHTML=`<div style="${J}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`,i&&(i.disabled=!0);return}if(!e.ok){t.innerHTML=`<div style="${J}text-align:center;padding:12px 0;">${P(Y(e,"Audit logs are unavailable."))}${e.status===403?' <a href="#" id="lnkAuditUpgrade">See plans</a>':""}</div>`,o("#lnkAuditUpgrade")&&(o("#lnkAuditUpgrade").onclick=s=>{s.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")}),i&&(i.disabled=!0);return}let a=e.data.logs||[];i&&(i.disabled=a.length===0),t.innerHTML=a.length?a.map(s=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${P(s.actorEmail||"system")}</b> \xB7 ${P(String(s.action).replace(/[._]/g," "))} <span style="color:#64748b;">${P(s.targetType||"")}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${Se(s.createdAt,!0)}</span></div>`).join("")+(e.data.total>a.length?`<div style="${J}">Showing latest ${a.length} of ${e.data.total}. Export CSV for the full page.</div>`:""):`<div style="${J}text-align:center;padding:12px 0;">No events yet.</div>`}async function Si(){let e=o("#btnSaveName"),t=(o("#setDisplayName")?.value||"").trim();if(!t)return v("Display name cannot be empty");D(e,!0);let i=await H("POST","/api/auth/update-profile",{name:t});if(D(e,!1),!i.ok)return v(Y(i,"Could not update display name"));Ae(null,i.data.user),A.overview.user=i.data.user,Rt(),v("Display name updated")}async function Ci(){let e=o("#btnSaveLanguage"),t=o("#setLanguage")?.value||"auto";D(e,!0);let i=await H("POST","/api/auth/update-profile",{language:t});if(D(e,!1),!i.ok)return v(Y(i,"Could not update language"));A.overview.user=i.data.user,Ae(null,{language:t}),_e(t),v(`Language set to ${Dt[t]}`)}async function $i(){let e=o("#btnUpdatePass"),t=o("#setCurPass")?.value||"",i=o("#setNewPass")?.value||"",a=o("#setConfPass")?.value||"";if(!t||!i)return v("Enter your current and new password");if(i.length<8)return v("New password must be at least 8 characters");if(i!==a)return v("New passwords do not match");D(e,!0,"Updating\u2026");let s=await H("POST","/api/auth/change-password",{currentPassword:t,newPassword:i});if(D(e,!1),!s.ok)return v(Y(s,"Failed to change password"));Ae(s.data.token,s.data.user),["#setCurPass","#setNewPass","#setConfPass"].forEach(l=>{o(l)&&(o(l).value="")});let r=s.data.otherSessionsSignedOut||0;v(`Password changed${r?` \xB7 ${r} other device${r===1?"":"s"} signed out`:""}`),vt()}async function Ti(){let e=o("#set2faBlock"),t=await H("POST","/api/account/2fa/setup");if(!t.ok)return v(Y(t,"Could not start 2FA setup"));e.dataset.mode="setup";let i="";try{let s=window.qrcode(0,"M");s.addData(t.data.otpauthUri),s.make(),i=s.createSvgTag(4,8)}catch{}let a=t.data.secret.replace(/(.{4})/g,"$1 ").trim();e.innerHTML=`
    <div style="${Z}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${i||'<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable \u2014 use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${J}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${P(a)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`,o("#btnCopySecret").onclick=()=>Ee(t.data.secret),o("#btn2faCancel").onclick=()=>{e.dataset.mode="",mt()},o("#btn2faEnable").onclick=async()=>{let s=(o("#set2faEnableCode")?.value||"").trim();if(!/^\d{6}$/.test(s))return v("Enter the 6-digit code from your app");let r=o("#btn2faEnable");D(r,!0,"Verifying\u2026");let l=await H("POST","/api/account/2fa/enable",{code:s});if(D(r,!1),!l.ok)return v(Y(l,"That code did not work"));v("Two-factor authentication is on"),jt(l.data.recoveryCodes),ue()}}function jt(e){let t=o("#set2faBlock");t.dataset.mode="codes",t.innerHTML=`
    <div style="${Z}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${e.map(a=>`<span>${P(a)}</span>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;let i=`HEA Link recovery codes for ${A.overview?.user?.email||""}
Generated ${new Date().toISOString()}

${e.join(`
`)}
`;o("#btnCopyCodes").onclick=()=>Ee(e.join(`
`)),o("#btnDownloadCodes").onclick=()=>bt(new Blob([i],{type:"text/plain"}),"hea-link-recovery-codes.txt"),o("#btnCodesDone").onclick=()=>{t.dataset.mode="",mt()}}async function Li(){let e=(o("#set2faCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return v("Enter a current 6-digit code from your app");let t=await H("POST","/api/account/2fa/recovery-codes",{code:e});if(!t.ok)return v(Y(t,"Could not generate new codes"));jt(t.data.recoveryCodes),ue()}async function Ai(){let e=(o("#set2faCode")?.value||"").trim(),t=o("#set2faPass")?.value||"";if(!e)return v("Enter an authenticator or recovery code");if(A.overview.user.hasPassword&&!t)return v("Enter your current password");if(!confirm("Turn off two-factor authentication? Your account will be protected by your password only."))return;let i=await H("POST","/api/account/2fa/disable",{code:e,password:t});if(!i.ok)return v(Y(i,"Could not turn off 2FA"));v("Two-factor authentication turned off"),o("#set2faBlock").dataset.mode="",ue()}async function Ei(e,t){D(t,!0,"\u2026");let i=await H("DELETE",`/api/account/sessions/${encodeURIComponent(e)}`);if(!i.ok)return D(t,!1),v(Y(i,"Could not sign that device out"));v("Device signed out"),Ke(),ue()}async function Pi(){if(!confirm("Sign out every other browser and device? You will stay signed in here."))return;let e=o("#btnRevokeOthers");D(e,!0,"Signing out\u2026");let t=await H("POST","/api/account/sessions/revoke-others");if(D(e,!1),!t.ok)return v(Y(t,"Could not sign out other sessions"));t.data.token&&Ae(t.data.token,null),v(t.data.revoked?`Signed out ${t.data.revoked} other session${t.data.revoked===1?"":"s"}`:"No other active sessions"),Ke()}async function zi(){let e=o("#btnSendEmailCode"),t=(o("#setNewEmail")?.value||"").trim();if(!t)return v("Enter the new email address");D(e,!0,"Sending\u2026");let i=await H("POST","/api/account/email/change-request",{newEmail:t,password:o("#setEmailPass")?.value||void 0,code:(o("#setEmail2fa")?.value||"").trim()||void 0});if(D(e,!1),!i.ok)return v(Y(i,"Could not start the email change"));v(`Code sent to ${i.data.pendingEmail}`),o("#setEmailBlock").dataset.mode="",await ue(),o("#setEmailCode")&&o("#setEmailCode").focus()}async function Ii(){let e=(o("#setEmailCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return v("Enter the 6-digit code");let t=o("#btnConfirmEmail");D(t,!0,"Confirming\u2026");let i=await H("POST","/api/account/email/confirm",{code:e});if(D(t,!1),!i.ok)return v(Y(i,"Could not confirm the new email"));Ae(i.data.token,i.data.user),v(`Sign-in email changed to ${i.data.user.email}`),vt()}async function Mi(){let e=await H("DELETE","/api/account/email/change-request");if(!e.ok)return v(Y(e,"Could not cancel"));v("Email change cancelled"),ue()}async function Bi(e){let t=e.dataset.key;e.disabled=!0;let i=await H("PATCH","/api/account/preferences",{emailPreferences:{[t]:e.checked}});if(e.disabled=!1,!i.ok)return e.checked=!e.checked,v(Y(i,"Could not save preference"));A.overview.user=i.data.user,v("Notification preference saved")}async function Ui(){let e=(o("#setNewWsName")?.value||"").trim();if(!e)return v("Enter a workspace name");let t=o("#btnCreateWs");D(t,!0,"Creating\u2026");let i=await H("POST","/api/workspaces",{name:e});if(D(t,!1),!i.ok)return v(Y(i,"Could not create workspace"));A.wsId=String(i.data.workspace?._id||i.data.workspace?.id||""),v("Workspace created"),Nt(),ue()}async function Di(){let e=(o("#setInviteEmail")?.value||"").trim(),t=o("#setInviteRole")?.value||"viewer";if(!e)return v("Enter an email address to invite");let i=o("#btnInvite");D(i,!0,"Sending\u2026");let a=await H("POST",`/api/workspaces/${encodeURIComponent(A.wsId)}/invites`,{email:e,role:t});if(D(i,!1),!a.ok)return v(Y(a,"Could not send the invite"));v(`Invite sent to ${e}`),Ce()}async function Ri(e){let t=(A.wsDetail.members.find(a=>String(a.userId)===e.dataset.uid)||{}).role;e.disabled=!0;let i=await H("PATCH",`/api/workspaces/${encodeURIComponent(A.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`,{role:e.value});if(e.disabled=!1,!i.ok)return t&&(e.value=t),v(Y(i,"Could not change role"));v("Role updated"),Ce()}async function _i(e){if(!confirm(`Remove ${e.dataset.email} from this workspace?`))return;D(e,!0,"\u2026");let t=await H("DELETE",`/api/workspaces/${encodeURIComponent(A.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`);if(!t.ok)return D(e,!1),v(Y(t,"Could not remove member"));v("Member removed"),Ce()}async function Ni(e){D(e,!0,"\u2026");let t=await H("DELETE",`/api/workspaces/${encodeURIComponent(A.wsId)}/invites/${encodeURIComponent(e.dataset.id)}`);if(!t.ok)return D(e,!1),v(Y(t,"Could not revoke invite"));v("Invitation revoked"),Ce()}async function ji(){if(!A.wsId)return;let e=o("#btnExportAuditLogs");D(e,!0,"Exporting\u2026");try{let t=await fetch(`/api/workspaces/${encodeURIComponent(A.wsId)}/audit-logs?format=csv&limit=100`,{headers:{Authorization:"Bearer "+O()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error?.message||i.error||"Export failed")}bt(await t.blob(),`audit-logs-${new Date().toISOString().slice(0,10)}.csv`),v("Audit log exported")}catch(t){v(t.message||"Export failed")}finally{D(e,!1)}}async function qi(){let e=o("#btnExportData");D(e,!0,"Preparing\u2026");try{let t=await fetch("/api/account/export",{headers:{Authorization:"Bearer "+O()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error||"Export failed")}bt(await t.blob(),`hea-link-data-${new Date().toISOString().slice(0,10)}.json`),v("Your data export has downloaded")}catch(t){v(t.message||"Export failed")}finally{D(e,!1)}}function qt(){let e=A.overview;if(!e)return;let t=o("#setDeleteBlock");t.innerHTML=`
    <div style="${Z}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${P(e.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${me}"></div>
      ${e.user.hasPassword?`<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${me}"></div>`:""}
      ${e.security.twoFactorEnabled?'<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`,o("#btnCancelDelete").onclick=()=>{t.innerHTML='<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>',o("#btnStartDelete").onclick=qt},o("#btnConfirmDelete").onclick=async()=>{let i=o("#btnConfirmDelete");D(i,!0,"Deleting\u2026");let a=await H("DELETE","/api/account",{confirmEmail:(o("#setDelEmail")?.value||"").trim(),password:o("#setDelPass")?.value||void 0,code:(o("#setDel2fa")?.value||"").trim()||void 0});if(D(i,!1),!a.ok)return v(Y(a,"Could not delete the account"));ut(),v("Your account has been deleted"),setTimeout(()=>{try{localStorage.clear(),sessionStorage.clear()}catch{}window.location.replace("/")},1200)}}function vt(){ue(),Ke(),Nt()}function ut(){A.timer&&clearInterval(A.timer),A.timer=null}function Hi(){ut(),A.timer=setInterval(()=>{if(!document.getElementById("setSectionProfile"))return ut();document.hidden||(ue(),Ke(),A.wsId&&Ce())},ci)}function Ht(e){ht("settings"),e.innerHTML=gi();let t=a=>{let s=document.getElementById(a);s&&s.scrollIntoView({behavior:"auto",block:"start"})};M(".settings-subnav-aside .settings-nav-btn").forEach(a=>{a.onclick=()=>{if(a.dataset.navTab)return window.appShell.navigate(a.dataset.navTab);M(".settings-subnav-aside .settings-nav-btn").forEach(s=>s.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}}),M("#settingsMobileTabs .settings-m-tab").forEach(a=>{a.onclick=()=>{M("#settingsMobileTabs .settings-m-tab").forEach(s=>s.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}});let i=document.getElementById("appMainPane");if(i){let a=M(".settings-content-section[id]"),s=()=>{let r=null;if(window.innerWidth<=767)a.forEach(l=>{l.getBoundingClientRect().top<=160&&(r=l.id)});else{let l=i.scrollTop+140;a.forEach(n=>{n.offsetTop<=l&&(r=n.id)})}!r&&a.length&&(r=a[0].id),r&&(M(".settings-subnav-aside .settings-nav-btn").forEach(l=>l.classList.toggle("active",l.dataset.target===r)),M("#settingsMobileTabs .settings-m-tab").forEach(l=>l.classList.toggle("active",l.dataset.target===r)))};i.onscroll=s,window.__heaSettingsWinScroll&&window.removeEventListener("scroll",window.__heaSettingsWinScroll),window.__heaSettingsWinScroll=()=>{document.getElementById("setSectionProfile")&&s()},window.addEventListener("scroll",window.__heaSettingsWinScroll,{passive:!0})}o("#btnSaveName").onclick=Si,o("#btnSaveLanguage").onclick=Ci,o("#btnRevokeOthers").onclick=Pi,o("#btnExportAuditLogs").onclick=ji,o("#btnExportData").onclick=qi,o("#btnStartDelete").onclick=qt,A.wsDetail=null,vt(),Hi()}var ci,Dt,pi,Bt,fi,A,Y,ne,Le,Z,J,Ye,me,yt=se(()=>{oe();ci=3e4,Dt={auto:"Automatic (browser)",en:"English",ur:"\u0627\u0631\u062F\u0648 (Urdu)",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 (Arabic)"},pi=new Set(["ur","ar"]),Bt=["free","pro","business","agency","enterprise"],fi=[["links","Short links"],["qrCodes","QR codes"],["bioPages","Bio pages"]],A={overview:null,sessions:[],workspaces:[],wsId:null,wsDetail:null,pendingSecret:null,timer:null};Y=(e,t)=>e.data&&(e.data.error?.message||e.data.error||e.data.message)||t;ne="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;",Le="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;",Z="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;",J="font-size:12px;color:#64748b;margin-top:6px;",Ye="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;",me="width:100%;max-width:360px;"});async function Ft(e){let t=[],i="all";function a(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function s(m){if(!m)return"";let S=new Date,c=new Date(m),p=Math.floor((S-c)/1e3);if(p<60)return"Just now";let C=Math.floor(p/60);if(C<60)return`${C}m ago`;let x=Math.floor(C/60);if(x<24)return`${x}h ago`;let y=Math.floor(x/24);return y<7?`${y}d ago`:c.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function r(){let m=t.filter(p=>p.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(p=>{p.textContent=m,p.style.display=m>0?"":"none"});let c=document.getElementById("notifCountBadge");c&&(c.textContent=m+" New",c.style.display=m>0?"":"none")}function l(){let m=document.getElementById("notifItemsList");if(!m)return;let S=t;if(i==="unread"?S=t.filter(c=>c.unread):i==="links"?S=t.filter(c=>c.category==="links"):i==="system"&&(S=t.filter(c=>c.category==="system"||c.category==="billing")),S.length===0){m.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon">\u{1F514}</div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}m.innerHTML=S.map(c=>`
      <div class="notif-item-card ${c.unread?"unread":""}" data-id="${c.id}">
        <div class="notif-item-icon-box" style="background:${c.iconBg};color:${c.iconColor};">
          ${c.icon}
        </div>
        <div class="notif-item-content">
          <div class="notif-item-header">
            <div style="display:flex;align-items:center;gap:6px;">
              <h4 class="notif-item-title">${c.title}</h4>
              ${c.unread?'<span class="notif-unread-dot" title="Unread"></span>':""}
            </div>
            <span class="notif-item-time">${c.time}</span>
          </div>
          <p class="notif-item-desc">${c.desc}</p>
          <div class="notif-item-footer">
            ${c.actionTab?`
              <button type="button" class="notif-item-cta-btn" data-tab="${c.actionTab}">
                ${c.actionLabel}
              </button>
            `:""}
            <button type="button" class="notif-dismiss-btn" data-dismiss="${c.id}" title="Remove notification" style="margin-left:auto;background:none;border:none;color:#94a3b8;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:4px;">
              \u2715 Dismiss
            </button>
          </div>
        </div>
      </div>
    `).join(""),m.querySelectorAll(".notif-item-cta-btn").forEach(c=>{c.onclick=()=>{let p=c.dataset.tab;p&&j(p)}}),m.querySelectorAll(".notif-dismiss-btn").forEach(c=>{c.onclick=async()=>{let p=c.dataset.dismiss;t=t.filter(x=>x.id!==p),r(),l(),v("Notification dismissed");let C=a();if(C)try{await fetch(`/api/notifications/${encodeURIComponent(p)}`,{method:"DELETE",headers:{Authorization:"Bearer "+C}})}catch{}}})}e.innerHTML=`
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
  `;let n=a();if(n)try{let m=await fetch("/api/notifications",{headers:{Authorization:"Bearer "+n}});if(m.ok){let S=await m.json();Array.isArray(S.notifications)&&(t=S.notifications.map(c=>{let p=c.type.includes("link"),C=c.type.includes("domain"),x=c.type.includes("payment");return{id:c.id,category:p?"links":"system",icon:p?"\u{1F525}":C?"\u{1F310}":x?"\u{1F451}":"\u{1F514}",iconBg:p?"#e0f2fe":C?"#dcfce7":x?"#fef3c7":"#f1f5f9",iconColor:p?"#0A6CFF":C?"#10b981":x?"#d97706":"#64748b",title:c.title,desc:c.body,time:s(c.createdAt),unread:!c.read,actionTab:c.link?c.link.replace(/^#/,""):"",actionLabel:c.link?"View Details \u2192":""}}))}}catch(m){console.warn("Notifications fetch error:",m)}l(),r();let d=e.querySelector('.notif-filter-pill[data-filter="all"]');d&&(d.textContent=`All (${t.length})`);let f=e.querySelector('.notif-filter-pill[data-filter="unread"]');f&&(f.textContent=`Unread (${t.filter(m=>m.unread).length})`);let b=document.getElementById("markAllReadBtn");b&&(b.onclick=async()=>{if(t.forEach(m=>{m.unread=!1}),r(),l(),f&&(f.textContent="Unread (0)"),v("All notifications marked as read"),n)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:JSON.stringify({all:!0})})}catch{}});let k=document.getElementById("clearAllNotifsBtn");k&&(k.onclick=async()=>{if(confirm("Clear all notifications?")){let m=t.map(S=>S.id);if(t=[],r(),l(),d&&(d.textContent="All (0)"),f&&(f.textContent="Unread (0)"),v("All notifications cleared"),n)for(let S of m)fetch(`/api/notifications/${encodeURIComponent(S)}`,{method:"DELETE",headers:{Authorization:"Bearer "+n}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(m=>{m.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(S=>S.classList.remove("active")),m.classList.add("active"),i=m.dataset.filter,l()}})}var Ot=se(()=>{oe();de()});function Fi(e){let t=(e||"").toLowerCase(),i=re();if(/title|catchy|headline|name|subject/i.test(t))return`\u{1F4A1} <b>High-Converting Title Recommendations:</b><br><br>
1. <b>Curiosity Hook:</b> "The 1 Growth Strategy Top Brands Use in 2026"<br>
2. <b>VIP &amp; Urgency:</b> "Exclusive Access: Claim Your 40% Limited Drop"<br>
3. <b>Direct Value:</b> "Free Creator Resource Hub: Everything You Need"<br>
4. <b>Action-Oriented:</b> "Get Started in 60 Seconds \u2014 Instant Setup"<br>
5. <b>Social Proof:</b> "Join 10,000+ Teams Using HEA Link Daily"<br><br>
<small style="color:#94a3b8;">\u2728 <b>Pro Tip:</b> Shorter titles with brackets like <i>[Free Resource]</i> achieve 31% higher click-through rates.</small>`;if(/qr|scan|camera|code|print/i.test(t))return`\u{1F4F1} <b>How to Maximize Your QR Code Scans:</b><br><br>
1. <b>Clear Call to Action:</b> Never show a naked QR code. Always add an enticing prompt frame like <i>"Scan for 20% Off Menu"</i> or <i>"Scan to Connect WiFi"</i>.<br>
2. <b>High Contrast:</b> Always use a deep dark foreground on a bright light background (e.g. #090f22 on #ffffff). Inverted colors reduce scan rates on budget sensors.<br>
3. <b>Ideal Print Dimensions:</b> Minimum 2.5 \xD7 2.5 cm (1 \xD7 1 in) for tabletop menus, and 8 \xD7 8 cm for posters viewed from 2 meters away.<br>
4. <b>Dynamic Short Link:</b> By encoding a compact short link (e.g. <code>tinyurl.com/7xK9p2</code>), the QR pixel grid remains clean and scans 4\xD7 faster in low light!`;if(/bio|instagram|tiktok|profile|tree/i.test(t))return`\u{1F4C4} <b>Link-in-Bio High-Conversion Blueprint:</b><br><br>
1. <b>The Golden First 2 Slots:</b> 68% of total page clicks go to your first two links. Put your highest revenue driver or newsletter signup there.<br>
2. <b>Max 5 to 6 Links Total:</b> Giving visitors too many choices causes analysis paralysis and drops overall CTR by up to 25%.<br>
3. <b>Visual Badges &amp; Thumbnails:</b> Add clear icons (e.g. \u{1F6CD}\uFE0F Shop, \u{1F399}\uFE0F Podcast, \u{1F4C5} Book Call) to guide the eye in under 1 second.<br>
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let a=i.length,s=i.reduce((r,l)=>{let n=typeof l.clicks=="number"?l.clicks:Array.isArray(l.clicks)?l.clicks.length:0;return r+n},0);return`\u{1F4CA} <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${a}</b><br>
\u2022 Total Recorded Clicks: <b>${s}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;">\u{1F4A1} <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`\u2728 <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, QR scan tips, bio page tips, or click breakdowns!</small>`}function Qt(e){let t=re(),i=t.reduce((f,b)=>f+(parseInt(b.clicks,10)||0),0);i===0&&(i=24892),e.innerHTML=`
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
            <button type="button" class="assist-chip" data-prompt="How do I maximize QR code scans on physical print?">
              <span>\u25A6</span> QR Tips
            </button>
            <button type="button" class="assist-chip" data-prompt="What is the highest-converting layout for my Bio Page?">
              <span>\u{1F4C4}</span> Bio Blueprint
            </button>
            <button type="button" class="assist-chip" data-prompt="Analyze my workspace performance and click velocity">
              <span>\u{1F4CA}</span> Click Insights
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
                    <li><b>Short Links:</b> Shorten and manage high-trust links with 1 click</li>
                    <li><b>Bio Pages:</b> Design high-converting mobile Link-in-Bio layouts</li>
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
            <input type="text" id="assistPageInput" class="assist-text-input" placeholder="Ask HEA Assist to optimize links, QR codes, or analyze clicks... (Enter to send)" autocomplete="off" required style="border:none !important;background:transparent !important;box-shadow:none !important;outline:none !important;border-radius:0 !important;padding:8px 6px !important;font-size:14px !important;color:#0b132b !important;height:auto !important;min-height:unset !important;margin:0 !important;flex:1 1 auto !important;">
            <div class="input-actions-grp">
              <span class="input-kbd-hint">\u21B5 Enter</span>
              <button type="submit" class="assist-send-btn header-primary-btn" id="assistPageSubmit" title="Send message" style="background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border-radius:99px !important;padding:8px 18px !important;border:none !important;font-weight:700 !important;font-size:13px !important;cursor:pointer !important;display:inline-flex !important;align-items:center !important;gap:4px !important;">
                <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">Send</span> \u2197
              </button>
            </div>
          </form>
        </div>

        <!-- RIGHT: AI Utilities Sidebar Bento -->
        <div class="assist-tools-col">
          <!-- Tool 1: Workspace AI Telemetry -->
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

          <!-- Tool 2: AI Preset Prompts Library -->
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
              <button type="button" class="preset-prompt-btn" data-preset="What is the best structure for a creator Link-in-Bio page?">
                <span>\u{1F4F1}</span> Creator Bio Page Blueprint
              </button>
              <button type="button" class="preset-prompt-btn" data-preset="How can I design a QR code that scans instantly in dim lighting?">
                <span>\u{1F319}</span> High-Contrast Dim-Light QR Setup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;let a=o("#assistPageForm"),s=o("#assistPageInput"),r=o("#assistPageLog"),l=o("#assistResetBtn"),n=()=>{r&&(r.scrollTop=r.scrollHeight)};function d(f){if(!f||!r)return;let b=document.createElement("div");b.className="assist-msg user",b.innerHTML=`
      <div class="msg-avatar">${(u.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${f.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,r.appendChild(b),n();let k=document.createElement("div");k.className="assist-msg ai is-typing",k.innerHTML=`
      <div class="msg-avatar">\u2728</div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,r.appendChild(k),n(),setTimeout(()=>{k.parentNode&&k.parentNode.removeChild(k);let m=Fi(f),S=document.createElement("div");S.className="assist-msg ai",S.innerHTML=`
        <div class="msg-avatar">\u2728</div>
        <div class="msg-body">
          <div class="msg-text">${m}</div>
          <div class="msg-time">Just now \xB7 Neural Core v2.5</div>
        </div>
      `,r.appendChild(S),n()},420)}a&&s&&(a.onsubmit=f=>{f.preventDefault();let b=s.value.trim();b&&(s.value="",d(b))}),M(".assist-chip").forEach(f=>{f.onclick=()=>{let b=f.dataset.prompt;b&&d(b)}}),M(".preset-prompt-btn").forEach(f=>{f.onclick=()=>{let b=f.dataset.preset;b&&d(b)}}),l&&r&&(l.onclick=()=>{r.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar">\u2728</div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,v("Chat session cleared")})}function Vt(){let e=o("#drawerChatForm"),t=o("#drawerChatInput"),i=o("#drawerChatLog");if(!e||!t||!i)return;let a=()=>{let n=i.closest(".drawer-body")||i;n.scrollTop=n.scrollHeight,i.scrollTop=i.scrollHeight},s=i.closest(".drawer-body");s&&(s.setAttribute("data-lenis-prevent","true"),s.addEventListener("wheel",n=>n.stopPropagation(),{passive:!0}));let r=o("#appSidebar");r&&(r.setAttribute("data-lenis-prevent","true"),r.addEventListener("wheel",n=>n.stopPropagation(),{passive:!0}));async function l(n){if(!n)return;let d=document.createElement("div");d.className="drawer-chat-bubble user",d.textContent=n,i.appendChild(d);let f=document.createElement("div");f.className="drawer-chat-bubble ai",f.innerHTML='<span style="opacity:0.7">\u2728 Thinking with HEA Assist...</span>',i.appendChild(f),a(),t.value="";try{let b=O(),k=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...b?{Authorization:"Bearer "+b}:{}},body:JSON.stringify({message:n,conversationId:window.__assistConvId||void 0,stream:!1})}),m=await k.json();if(!k.ok){f.innerHTML=`<span style="color:#ef4444;">\u26A0\uFE0F ${m.error||"Failed to communicate with HEA Assist."}</span>`,a();return}m.conversationId&&(window.__assistConvId=m.conversationId);let S=(m.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(f.innerHTML=S,m.pendingAction){let c=m.pendingAction,p=document.createElement("div");p.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",p.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;">\u26A1 Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${c.summary}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${c.actionId}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${c.actionId}">\u2715 Cancel</button>
          </div>
        `,f.appendChild(p);let C=p.querySelector(`#btnConf_${c.actionId}`),x=p.querySelector(`#btnCanc_${c.actionId}`);C.onclick=async()=>{C.disabled=!0,C.textContent="Executing...";try{let y=await fetch(`/api/assist/actions/${c.actionId}/confirm`,{method:"POST",headers:{...b?{Authorization:"Bearer "+b}:{}}}),T=await y.json();y.ok?(p.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;">\u2705 Confirmed: ${T.summary}</div>`,Xe()):p.innerHTML=`<div style="color:#ef4444;font-size:12px;">\u26A0\uFE0F ${T.error||"Failed"}</div>`}catch(y){p.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${y.message}</div>`}},x.onclick=async()=>{x.disabled=!0;try{await fetch(`/api/assist/actions/${c.actionId}/cancel`,{method:"POST",headers:{...b?{Authorization:"Bearer "+b}:{}}}),p.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{p.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}a()}catch(b){f.innerHTML=`<span style="color:#ef4444;">Network error: ${b.message}</span>`,a()}}e.onsubmit=n=>{n.preventDefault();let d=t.value.trim();d&&l(d)},M(".drawer-chip-btn").forEach(n=>{n.onclick=()=>{let d=n.getAttribute("data-prompt")||n.textContent.trim();l(d)}})}var Wt=se(()=>{oe();de()});function Xe(){return j(u.activeTab||"home")}function j(e,t){if(e==="domains"||e==="custom-domains"||e==="campaigns"||e==="integrations"||e==="keys"){e="dashboard";try{history.replaceState(null,"","#dashboard")}catch{}}if(!Pe()){document.body.classList.remove("app-mode");let d=o("#appShell");d&&(d.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let i=o("#appShell");i&&(i.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),u.activeTab=e;try{ht(e)}catch(d){console.warn("Error in updateDrawerForTab:",d)}M("#sidebarNav .sidebar-nav-item").forEach(d=>{d.classList.toggle("active",d.dataset.tab===e)}),M(".mobile-tab-item[data-tab]").forEach(d=>{let f=d.dataset.tab,b=f===e||f==="home"&&(e==="dashboard"||e==="app")||f==="links"&&e==="create-link"||f==="qr"&&e==="qr-detail";d.classList.toggle("active",b)});let a=o("#appSidebar")||o(".app-sidebar");a&&a.classList.remove("mobile-open","open");let s=o("#sidebarBackdrop");s&&(s.hidden=!0);let r=o("#topbarTitle"),l=o("#topbarSubtitle");if(r){let d={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",settings:"Settings",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};r.textContent=d[e]||"Dashboard"}l&&(e==="notifications"?(l.textContent="Stay updated with link clicks, domain verifications, and system alerts",l.style.display="block"):e==="home"?(l.textContent="Track, manage and grow your links",l.style.display="block"):l.style.display="none");let n=o("#appMainPane");if(n){n.scrollTop=0;try{switch(e){case"home":We(n);break;case"create-link":kt(n);break;case"links":it(n),Ze().then(()=>{u.activeTab==="links"&&it(n)}).catch(()=>{});break;case"qr":De(n),Ze().then(()=>Jt()).then(()=>{u.activeTab==="qr"&&De(n)}).catch(()=>{});break;case"qr-detail":Et(n,t||u.activeQrId);break;case"pages":Re(n),Yt().then(()=>{u.activeTab==="pages"&&Re(n)}).catch(()=>{});break;case"analytics":It(n);break;case"settings":Ht(n);break;case"notifications":Ft(n);break;case"assist":Qt(n);break;default:We(n)}}catch(d){console.error("Error rendering dashboard view:",e,d);try{We(n)}catch{}}try{Kt()}catch{}e==="settings"?n&&(n.classList.remove("page-switching"),n.style.opacity="1",n.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&n?(n.classList.remove("page-switching"),n.offsetWidth,n.classList.add("page-switching"),setTimeout(()=>{n.classList.remove("page-switching"),n.style.opacity="1",n.style.transform="none"},250)):n&&(n.style.opacity="1",n.style.transform="none"),n&&!n._hasScrollShadowListener&&(n._hasScrollShadowListener=!0,n.addEventListener("scroll",()=>{let d=n.scrollTop>8,f=n.querySelector(".view-header");f&&f.classList.toggle("has-scroll-shadow",d)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let d=(window.scrollY||window.pageYOffset||0)>8,f=document.querySelector(".app-topbar");f&&f.classList.toggle("has-scroll-shadow",d)},{passive:!0}))}}function xt(){let e=o("#appSidebar")||o(".app-sidebar"),t=o("#sidebarToggleBtn"),i=o("#sidebarBackdrop");function a(g){if(!e)return;let w=typeof g=="boolean"?g:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",w),e.classList.toggle("open",w),i&&(i.hidden=!w)}i&&(i.onclick=()=>a(!1)),t&&e&&(t.onclick=g=>{g.stopPropagation(),a()},document.addEventListener("click",g=>{e.classList.contains("mobile-open")&&!e.contains(g.target)&&g.target!==t&&a(!1)}));let s=o("#mobileTabCreateBtn");s&&(s.onclick=()=>{a(!1),Ne()});let r=o("#mobileTabMoreBtn");r&&(r.onclick=()=>{a()}),M(".mobile-tab-item[data-tab]").forEach(g=>{g.onclick=w=>{w.preventDefault(),a(!1);let E=g.dataset.tab;M(".mobile-tab-item").forEach(I=>I.classList.remove("active")),g.classList.add("active"),location.hash=E==="home"?"#dashboard":"#"+E,j(E)}}),M("#sidebarNav .sidebar-nav-item").forEach(g=>{g.onclick=w=>{w.preventDefault(),e&&e.classList.remove("open");let E=g.dataset.tab;if(E==="assist"){let I=o("#appAssistDrawer");I&&(I.hidden=!0)}location.hash=E==="home"?"#dashboard":"#"+E,j(E)}});let l=o("#sidebarCollapseBtn");l&&e&&(l.onclick=g=>{g&&g.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let w=e.classList.contains("expanded");l.textContent=w?"\u2039":"\u203A",l.title=w?"Collapse sidebar":"Expand sidebar"});let n=o("#sidebarCreateBtn");n&&(n.onclick=Ne);let d=o("#whatModalClose");d&&(d.onclick=ce);let f=o("#whatModal");f&&(f.onclick=g=>{g.target===f&&ce()});let b=o("#optCreateLink");b&&(b.onclick=()=>{ce(),location.hash="#create-link",j("create-link")});let k=o("#optCreateQR");k&&(k.onclick=()=>{ce(),location.hash="#qr",j("qr")});let m=o("#optCreatePage");m&&(m.onclick=()=>{ce(),location.hash="#pages",j("pages")}),window.addEventListener("keydown",g=>{g.target.tagName==="INPUT"||g.target.tagName==="TEXTAREA"||f&&!f.hidden&&((g.key==="l"||g.key==="L")&&(ce(),location.hash="#create-link",j("create-link")),(g.key==="q"||g.key==="Q")&&(ce(),location.hash="#qr",j("qr")))});let S=o("#topbarNotifBtn");S&&(S.onclick=g=>{g.preventDefault(),location.hash="#notifications",j("notifications")});let c=o("#assistToggleBtn"),p=o("#appAssistDrawer"),C=o("#drawerCloseBtn");if(c&&p&&(c.onclick=()=>{if(u.activeTab==="settings"){let g=o("#drawerAiContent"),w=o("#drawerSettingsContent"),E=o("#drawerChatForm"),I=o("#drawerTitle");window.innerWidth<=768?p.hidden=!p.hidden:g&&g.hidden?(g.hidden=!1,E&&(E.style.display=""),w&&(w.hidden=!0),I&&(I.innerHTML="<span>\u2728</span> HEA Assist")):(g&&(g.hidden=!0),E&&(E.style.display="none"),w&&(w.hidden=!1),I&&(I.innerHTML="<span>\u2699\uFE0F</span> Settings"))}else p.hidden=!p.hidden;!p.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),C&&p){let g=()=>{p.hidden=!0,document.body.style.overflow="";let w=document.querySelector("#sidebarAssistItem");w&&w.classList.remove("active-drawer")};C.onclick=g,C.ontouchstart=w=>{w.preventDefault(),g()},window.addEventListener("keydown",w=>{w.key==="Escape"&&p&&!p.hidden&&g()}),document.addEventListener("click",w=>{!p.hidden&&window.innerWidth<=768&&(p.contains(w.target)||c&&c.contains(w.target)||g())})}if(Vt(),M(".topbar-upgrade-btn").forEach(g=>{g.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),u.appUser.isPro){let g=o("#sidebarOrgName");g&&(g.innerHTML=`${(u.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),M(".topbar-upgrade-btn").forEach(w=>{w.innerHTML="\u{1F451} PRO Active",w.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let x=o("#sidebarLogoutBtn");x&&(x.onclick=async()=>{let g=O();try{await fetch("/api/auth/logout",{method:"POST",headers:g?{Authorization:"Bearer "+g}:{}})}catch{}je(),$t(null),v("Logged out successfully"),window.location.href="/"});let y=()=>{let g=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Pe()){g===""||g==="home"?window.location.replace("/"):g==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let w=["dashboard","create-link","links","qr","qr-detail","pages","analytics","settings","assist","notifications","app"];if(!g||g==="home"||g==="app"||g==="login"||g==="signup"){location.hash="#dashboard";return}if(g==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(w.includes(g)){document.body.classList.add("app-mode");let E=o("#appShell");E&&(E.hidden=!1),j(g==="dashboard"||g==="app"?"home":g)}};window.addEventListener("hashchange",y);let T=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Pe()){T===""||T==="home"?window.location.replace("/"):T==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let $=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let h=o("#appShell");h&&(h.hidden=!1),ze(u.appUser),Gt().then(g=>{g&&Ze().catch(()=>{})});let L=null;try{L=sessionStorage.getItem("hea_pending_checkout"),L&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!T||T==="home"||T==="app"||T==="login"||T==="signup"||T==="checkout"?(location.hash="#dashboard",j("home")):$.includes(T)?j(T==="dashboard"?"home":T):(location.hash="#dashboard",j("home")),(T==="checkout"||L)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(L||"pro")},250)}var de=se(()=>{oe();At();ot();Ge();ft();Mt();yt();Ot();Wt();Ue()});function wt(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:u.appUser&&(u.appUser.role==="admin"||!!u.appUser.isAdmin):!1}function ye(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",i="";for(let a=0;a<e;a++)i+=t.charAt(Math.floor(Math.random()*t.length));return i}function je(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}u.cachedLinks=[],u.cachedBios=[],u.appUser.name="",u.appUser.email="",u.appUser.isPro=!1,u.appUser.isAdmin=!1,u.appUser.plan="Free"}function Xt(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function Oi(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";return JSON.parse(atob(i))}catch{return null}}function ie(){je(),window.location.replace("/#login")}function Pe(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||Xt(i)?(je(),!1):(ze(t),!0)}catch{return je(),!1}}function ze(e){if(!e)return;let t=(u.appUser.email||"").toLowerCase().trim(),i=(e.email||"").toLowerCase().trim();if(i&&t&&t!==i){u.cachedLinks=[],u.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(u.appUser.name=e.name),e.email&&(u.appUser.email=e.email.toLowerCase().trim()),e.city&&(u.appUser.city=e.city),e.isp&&(u.appUser.isp=e.isp),e.email&&wt(e.email)?(u.appUser.isPro=!0,u.appUser.isAdmin=!0,u.appUser.plan="Unlimited"):e.isPro?(u.appUser.isPro=!0,u.appUser.isAdmin=!!e.isAdmin,u.appUser.plan=e.plan||"Core PRO"):(u.appUser.isPro=!1,u.appUser.isAdmin=!!e.isAdmin,u.appUser.plan=e.plan||"Free");let a=u.appUser.name||"Account",s=o("#sidebarUserName");s&&(s.textContent=a);let r=o("#sidebarUserEmail");r&&(r.textContent=u.appUser.email||"");let l=o("#topbarAvatar");if(l){let k=a.split(" ").map(m=>m[0]).join("").slice(0,2).toUpperCase()||"HA";l.textContent=k,l.title=a}let n=o("#sidebarAvatar");if(n){let k=a.split(" ").map(S=>S[0]).join("").slice(0,2).toUpperCase()||"HA";n.textContent=k,n.setAttribute("data-tooltip",`${a} \xB7 ${u.appUser.email||""}`);let m=o("#sidebarUserLink");m&&m.setAttribute("data-tooltip",`${a} \xB7 ${u.appUser.email||""}`)}let d=o("#sidebarUserOrg");if(d){let k=a.split(" ")[0],m=u.appUser.email&&wt(u.appUser.email),S=m?"UNLIMITED VIP":u.appUser.isPro?"PRO":"FREE",c=m?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";d.innerHTML=`${k}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${c}">${S}</span>`}let f=o("#homeGreetingUser");f&&(f.textContent=`Hi ${a.split(" ")[0]},`);let b=o("#topbarProBadge");b&&(u.appUser.isPro?(b.innerHTML=`<span>\u{1F451}</span> ${u.appUser.plan||"Pro Active"}`,b.onclick=null,b.style.cursor="default",b.style.background="",b.style.color="",b.style.borderColor=""):(b.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",b.style.background="linear-gradient(135deg, #0070f3, #0050d0)",b.style.color="#ffffff",b.style.borderColor="transparent",b.onclick=()=>window.openCheckoutModal&&window.openCheckoutModal("pro"),b.style.cursor="pointer"));try{let k=Date.now();if(!window.__heaNotifSyncAt||k-window.__heaNotifSyncAt>3e4){let S=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");S&&(window.__heaNotifSyncAt=k,fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+S}}).then(c=>c.json()).then(c=>{c&&typeof c.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(C=>{C.textContent=c.unreadCount,C.style.display=c.unreadCount>0?"":"none"})}).catch(()=>{}))}}catch{}}function Ie(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function $e(e){if(!e||typeof e!="object")return null;let t=window.location.origin,i={...e};i.id=i._id||i.id||"lnk_"+Date.now(),i.title=Ie(i.title,"Untitled Link"),i.slug=Ie(i.slug,ye(6)),i.dest=Ie(i.dest,""),i.url=Ie(i.url,""),i.realShort=Ie(i.realShort,""),i.tag=Ie(i.tag,"Website"),!i.dest&&i.url&&(i.dest=i.url);let a=t+"/"+i.slug;if((!i.realShort||i.realShort===i.dest||i.realShort.includes("da.gd")||i.realShort.includes("tinyurl.com")||i.realShort.includes("is.gd")||i.realShort.length>60)&&(i.realShort=a),(!i.url||i.url===i.dest||i.url.length>60)&&(i.url=a),Array.isArray(i.clicks))i.clicks=i.clicks.length;else if(i.clicks&&typeof i.clicks=="object")i.clicks=Object.keys(i.clicks).length;else if(typeof i.clicks!="number"){let s=parseInt(i.clicks,10);i.clicks=isNaN(s)?0:s}if(typeof i.scans!="number"){let s=parseInt(i.scans,10);i.scans=isNaN(s)?0:s}return i}function re(){return u.cachedLinks}function O(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function Gt(){try{let e=O();if(!e||Xt(e))return ie(),!1;let t=Oi(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let a=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(a.status===401||a.status===404)return ie(),!1;if(a.ok){let s=await a.json();if(s&&s.token){let r=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),n={...r?JSON.parse(r):{},...s.user||{},isVerified:!0,token:s.token};localStorage.setItem("hea_session",JSON.stringify(n)),sessionStorage.setItem("hea_session",JSON.stringify(n)),localStorage.setItem("hea_token",s.token),sessionStorage.setItem("hea_token",s.token),ze(n)}}return!0}catch{return!0}}async function Ze(){try{let e=O();if(!e)return u.cachedLinks=[],u.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return ie(),u.cachedLinks;if(!t.ok)return u.cachedLinks;let i=await t.json();return i&&Array.isArray(i.links)&&(u.cachedLinks=i.links.map($e).filter(Boolean)),u.cachedLinks}catch{return u.cachedLinks}}async function Jt(){try{localStorage.removeItem("hea_qrs");let e=O();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ie();return}if(!t.ok)return;await t.json()}catch{}}async function Yt(){try{localStorage.removeItem("hea_bios");let e=O();if(!e){u.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ie();return}if(!t.ok)return;let i=await t.json();if(i&&Array.isArray(i.bios)){let a=window.location.origin;u.cachedBios=i.bios.map(s=>({...s,id:s._id||s.id||s.slug,url:s.url||`${a}/m/${s.slug}`}))}}catch{}}function pt(){return Array.isArray(u.cachedBios)?u.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function Zt(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=O();if(!t){ie();return}let i=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(i.status===401){ie();return}if(!i.ok){let s=await i.json().catch(()=>({}));v(s.error||"Failed to delete bio page");return}u.cachedBios=u.cachedBios.filter(s=>s&&s.slug!==e),v("Page deleted successfully");let a=document.getElementById("appMainPane");a&&Re(a,"list")}catch(t){console.error(t),v("Unable to delete bio page")}}async function ei(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let i=O();i&&e&&await fetch("/api/qrs/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),u.cachedLinks=u.cachedLinks.filter(s=>s.id!==e&&s._id!==e&&s.slug!==t),v("QR Code deleted successfully");let a=document.getElementById("appMainPane");a&&De(a)}catch(i){console.error(i)}}function Kt(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,a=e.querySelector(".view-header"),s=document.querySelector(".dashboard-ambient-orbs"),r=()=>{let k=e.scrollTop;if(a&&(k>18?a.classList.add("is-scrolled"):a.classList.remove("is-scrolled")),s&&!t&&!i){let m=s.querySelector(".orb-1"),S=s.querySelector(".orb-2"),c=s.querySelector(".orb-3");m&&(m.style.transform="translate3d(0, "+k*-.09+"px, 0)"),S&&(S.style.transform="translate3d(0, "+k*.07+"px, 0)"),c&&(c.style.transform="translate3d(0, "+k*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=r,e.addEventListener("scroll",r,{passive:!0}),r();let l=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),n=Array.from(e.querySelectorAll(l));if(!t&&"IntersectionObserver"in window){let k=new IntersectionObserver(m=>{m.forEach(S=>{S.isIntersecting&&(S.target.classList.add("is-revealed"),k.unobserve(S.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});n.forEach(m=>{m.classList.remove("card-3d-reveal"),m.classList.add("is-revealed")})}else n.forEach(k=>k.classList.add("is-revealed"));!i&&!t&&n.forEach(k=>{k.classList.add("card-3d-tilt")});let d=e.querySelectorAll(".stat-gauge-bar");d.length>0&&!t&&setTimeout(()=>{d.forEach(k=>{let m=k.style.getPropertyValue("--gauge-height")||"60%";k.style.height=m})},200);let f=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));f.length>0&&!t&&f.forEach(k=>{let m=k.dataset.countUp||k.textContent.trim().replace(/[^0-9.]/g,""),S=parseFloat(m);if(isNaN(S)||S<=0)return;let c=850,p=performance.now(),C=x=>{let y=x-p,T=Math.min(y/c,1),$=T===1?1:1-Math.pow(2,-10*T),h=Math.floor($*S);k.textContent=h.toLocaleString(),T<1?requestAnimationFrame(C):k.textContent=S.toLocaleString()};requestAnimationFrame(C)}),e.querySelectorAll(".dash-white-card").forEach(k=>{let m=k.querySelector('div[style*="rgba(56,189,248"]');if(m&&!k.querySelector(".empty-state-shadow")){k.classList.add("empty-state-container"),m.classList.add("empty-state-floating-card");let S=document.createElement("div");S.className="empty-state-shadow",m.parentNode.insertBefore(S,m.nextSibling)}})}function ge(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let i=Math.abs(t),a=t<0?"-":"";return i<1e3?a+String(Math.round(t)):i<1e6?`${a}${(i/1e3).toFixed(1).replace(/\.0$/,"")}K`:i<1e9?`${a}${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${a}${(i/1e9).toFixed(1).replace(/\.0$/,"")}B`}function dt(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function be(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function Ne(){let e=o("#whatModal");e&&(e.hidden=!1)}function ce(){let e=o("#whatModal");e&&(e.hidden=!0)}function v(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:9999999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;display:block !important;",t.classList.add("show"),clearTimeout(v._t),v._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Ee(e){let t=()=>v("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()});else{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()}}async function ti(){let e=o("#setDisplayName")?.value.trim();if(e){let t=O();if(!t){ie();return}try{let i=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!i.ok){let d=await i.json().catch(()=>({}));v(d.error||"Failed to update display name");return}u.appUser.name=e;let a=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),r={...a?JSON.parse(a):{},name:e,email:u.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(r)),sessionStorage.setItem("hea_session",JSON.stringify(r));let l=o("#sidebarUserName");l&&(l.textContent=e);let n=o("#topbarAvatar");n&&(n.textContent=e.split(" ").map(d=>d[0]).join("").slice(0,2).toUpperCase()||"HA"),v("Display name updated: "+e)}catch{v("Unable to reach server to update display name")}}}async function ii(e,t){u.cachedLinks=u.cachedLinks.filter(i=>i.id!==e&&i._id!==e&&i.slug!==t);try{let i=O();i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}})}catch{}v("Link deleted from database"),j("links")}function Je(){let e=re(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(r=>{let l=typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0,n=typeof r.scans=="number"?r.scans:parseInt(r.scans,10)||0,d=r.dest||r.url||"";t+=`"${r.slug}","${(r.title||"").replace(/"/g,'""')}","${d.replace(/"/g,'""')}",${l},${n},"${r.createdAt||""}"
`});let i=new Blob([t],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(i),s=document.createElement("a");s.href=a,s.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(s),s.click(),document.body.removeChild(s),v("Analytics CSV report downloaded!")}function P(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ve(e="Core PRO"){u.appUser.isPro=!0,u.appUser.plan=e;try{let a=JSON.parse(localStorage.getItem("hea_session")||"{}");a.isPro=!0,a.plan=e,localStorage.setItem("hea_session",JSON.stringify(a))}catch{}let t=o("#sidebarOrgName");t&&(t.innerHTML=`${(u.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`);let i=o("#topbarProBadge");i&&(i.innerHTML=`<span>\u{1F451}</span> ${P(e)}`,i.onclick=null,i.style.background="",i.style.color="",i.style.borderColor="",i.style.cursor="default"),M(".topbar-upgrade-btn").forEach(a=>{a.innerHTML="\u{1F451} PRO Active",a.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),Xe()}var o,M,u,oe=se(()=>{de();Ge();ft();o=e=>document.querySelector(e),M=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});u={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(u.appUser.name=t.name),t.email&&(u.appUser.email=t.email),t.city&&(u.appUser.city=t.city),t.isp&&(u.appUser.isp=t.isp),t.email&&wt(t.email)?(u.appUser.isPro=!0,u.appUser.isAdmin=!0,u.appUser.plan="Unlimited"):t.isPro&&(u.appUser.isPro=!0,u.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Qi=oi(()=>{oe();Ue();Ge();de();yt();window.state=u;window.isUserPro=ke;window.canCreateLinkOrQr=at;window.recordFreeCreation=st;window.canChatWithAssist=rt;window.recordFreeChat=lt;window.lockModalScroll=Oe;window.unlockModalScroll=Qe;window.openCheckoutModal=Be;window.closeCheckoutModal=xe;window.drawQR=Tt;window.toast=v;window.copy=Ee;window.appShell={navigate:j,setAppUser:ze,setProStatus:Ve,isUserAuthenticated:Pe,openWhatModal:Ne,closeWhatModal:ce,downloadQrPNG:ct,downloadQrSVG:zt,changeQrColor:Pt,toast:v,copy:Ee,updateDisplayName:ti,deleteLink:ii,deleteQr:ei,deletePage:Zt,exportAnalyticsCSV:Je};Lt();try{let e=JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}");_e(e.language||localStorage.getItem("hea_language")||"auto");let t=e.token||localStorage.getItem("hea_token");t&&fetch("/api/auth/me",{headers:{Authorization:"Bearer "+t}}).then(i=>i.ok?i.json():null).then(i=>{i&&i.user&&i.user.language&&_e(i.user.language)}).catch(()=>{})}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{xt()}):xt()});Qi();})();
