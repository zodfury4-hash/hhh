(()=>{var wa=Object.create;var Ut=Object.defineProperty;var ka=Object.getOwnPropertyDescriptor;var Sa=Object.getOwnPropertyNames;var Ca=Object.getPrototypeOf,$a=Object.prototype.hasOwnProperty;var we=(e,t)=>()=>(e&&(t=e(e=0)),t);var gi=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),La=(e,t)=>{for(var i in t)Ut(e,i,{get:t[i],enumerable:!0})},Ta=(e,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Sa(t))!$a.call(e,n)&&n!==i&&Ut(e,n,{get:()=>t[n],enumerable:!(a=ka(t,n))||a.enumerable});return e};var bi=(e,t,i)=>(i=e!=null?wa(Ca(e)):{},Ta(t||!e||!e.__esModule?Ut(i,"default",{value:e,enumerable:!0}):i,e));function mi(e){e.innerHTML=`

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

          ${g.appUser.isPro?'<span style="color:#10b981;font-weight:700;">\u{1F451} Core PRO Active: Unlimited short links &amp; custom back-halves</span>':`You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal('pro'); return false;">Upgrade for more</a>.`}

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

  `,o("#btnGenerateSlug").onclick=()=>{o("#newBackHalf").value=Pe(6)},o("#btnSubmitNewLink").onclick=async()=>{let t=o("#newDestUrl").value.trim();if(!t){alert("Please enter a destination URL");return}let i=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!i.allowed){window.appShell.toast(i.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let a=o("#newBackHalf").value.trim()||Pe(6),n=o("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),s=o("#newTagsSelect").value||"Website",l=o("#chkGenerateQR").checked,r=o("#btnSubmitNewLink");r&&(r.disabled=!0,r.textContent="Creating link...");let d=window.location.origin,h=re();if(!h){r&&(r.disabled=!1,r.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let u=null;try{let p={dest:t,slug:a,title:n,tag:s,qr:l},w=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+h},body:JSON.stringify(p)}),c=await w.json();if(!w.ok){r&&(r.disabled=!1,r.textContent="Create your link"),window.appShell.toast(c.error||"Failed to create link");return}c.link&&(u=Oe(c.link))}catch(p){r&&(r.disabled=!1,r.textContent="Create your link"),window.appShell.toast(p.message||"Unable to reach server");return}u&&g.cachedLinks.unshift(u);let x=u&&u.url||`${d}/${a}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${x}`),navigator.clipboard.writeText(x).catch(()=>{}),ne("links")}}async function Dt(e,t,i,a={}){let n=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!n.allowed)return window.appShell.toast(n.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let s=t||Pe(6),l=window.location.origin,r=re();if(!r)return window.appShell.toast("Please log in to create links"),null;let d=a.title||"Untitled "+new Date().toISOString().slice(0,10),h=a.tag||"Website",u={dest:e,slug:s,title:d,tag:h,qr:!0};a.utm&&(u.utm=a.utm);try{let x=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r},body:JSON.stringify(u)}),p=await x.json();if(!x.ok||!p.link)return window.appShell.toast(p.error||"Failed to create link"),null;let w=Oe(p.link),c=w&&w.url||`${l}/${w.slug}`;return g.cachedLinks.unshift(w),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${c}`),navigator.clipboard.writeText(c).catch(()=>{}),g.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&ne("links"),w}catch(x){return window.appShell.toast(x.message||"Unable to reach server"),null}}function Rt(e){let t=ke(),i=window.location.origin;e.innerHTML=`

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
      `:t.map(l=>{let r=l.realShort&&l.realShort!==l.dest&&l.realShort.length<60?l.realShort:`${i}/${l.slug||"lnk"}`,d=r.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${l.tag||"Website"}</span>
              <span style="font-size:12px;color:#64748b;">${l.createdAt||"Recent"}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${l.title||"Untitled Link"}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${r}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${d} \u2197</a>
            </div>
            ${l.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${l.dest}">\u21B3 <a href="${l.dest}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${l.dest}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof l.clicks=="number"?l.clicks:Array.isArray(l.clicks)?l.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${r}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" title="Add this link to a Bio Page" data-url="${String(r).replace(/"/g,"&quot;")}" data-title="${String(l.title||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}" onclick="window.appShell.addLinkToPage(this.dataset.url, this.dataset.title)">\uFF0B Page</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${l.id||l.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${l.id}', '${l.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let a=o("#linksSearchInput"),n=o("#linksTagSelect"),s=()=>{let l=(a?a.value:"").toLowerCase().trim(),r=(n?n.value:"").toLowerCase().trim();J(".qr-card-item").forEach(d=>{let h=d.textContent.toLowerCase(),u=!l||h.includes(l),x=!r||h.includes(r);d.style.display=u&&x?"flex":"none"})};a&&(a.oninput=s),n&&(n.onchange=s)}var _t=we(()=>{be();Ie()});function xi(e){wt=e}function vi(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function za(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function Ve(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||za(i)?(vi(),null):t}catch{return vi(),null}}function Pa(e){let t=typeof e=="object"&&e||wt||Ve();return t?t.role==="admin"||!!t.isAdmin:!1}function Qe(){try{let e=wt||Ve();return!e||!e.email?!1:!!(Pa(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function qt(){if(Qe())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function jt(){if(Qe())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{b("\u26A0\uFE0F Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function Ht(){if(Qe())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function Ot(){if(Qe())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function wi(e,t,i="#0e1a33",a="#ffffff",n=256){if(typeof qrcode!="function"||!e)return;let s=qrcode(0,"M");s.addData(t),s.make();let l=s.getModuleCount(),r=2,d=n/(l+2*r);e.width=e.height=n;let h=e.getContext("2d");h.fillStyle=a,h.fillRect(0,0,n,n),h.fillStyle=i;for(let u=0;u<l;u++)for(let x=0;x<l;x++)s.isDark(u,x)&&h.fillRect(Math.floor((r+x)*d),Math.floor((r+u)*d),Math.ceil(d),Math.ceil(d))}function kt(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function St(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function yt(e={}){let t=Ve(),i=t&&t.token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||"";return i?{...e,Authorization:"Bearer "+i}:e}async function Ia(){if(Me)return Me;try{let t=await(await fetch("/api/plans")).json();Me={},(t.plans||[]).forEach(i=>{Me[i.planKey]=i})}catch{Me=null}return Me}function Ma(e){let t=e.limits||{},i=(n,s)=>n<0?`Unlimited ${s}`:`${Number(n).toLocaleString("en-US")} ${s}`,a=[i(t.links,"links"),i(t.qrCodes,"QR codes"),i(t.bioPages,"bio pages"),`${t.analyticsRetentionDays}-day analytics`];return t.seats>1&&a.push(`${t.seats} team seats`),t.auditLogs&&a.push("audit logs"),t.sso&&a.push("SSO"),a.join(" \xB7 ")}function xt(){let e=o("#checkoutModal");if(!e||!Me)return;let t=st==="annual",i=0;["pro","business","enterprise"].forEach(l=>{let r=Me[l];if(!r)return;let d=o(`#price${l[0].toUpperCase()}${l.slice(1)}`);d&&(d.innerHTML=t?`${Nt(r.priceAnnual,r.currency)}<small>/year</small>`:`${Nt(r.priceMonthly,r.currency)}<small>/month</small>`);let h=e.querySelector(`[data-plan-name="${l}"]`);h&&(h.textContent=r.name);let u=e.querySelector(`[data-plan-desc="${l}"]`);u&&(u.textContent=Ma(r)),r.priceMonthly>0&&(i=Math.max(i,Math.round((1-r.priceAnnual/(r.priceMonthly*12))*100)))});let a=o("#annualSaveBadge");a&&(a.textContent=i>0?`Save ${i}%`:"");let n=Me[Xe],s=o("#checkoutSummary");if(s&&n){let l=t?n.priceAnnual:n.priceMonthly;s.textContent=`${n.name}: you pay ${Nt(l,n.currency)} once for ${t?"1 year":"1 month"} of access.`}}function rt(e="pro"){Xe=(e||"pro").toLowerCase();let t=o("#checkoutModal");if(!t)return;J('input[name="checkoutPlan"]',t).forEach(a=>{let n=a.closest(".checkout-plan-card");a.checked=a.value===Xe,n?.classList.toggle("active",a.checked)});let i=o("#btnSandboxPay");i&&(i.hidden=!0),t.removeAttribute("hidden"),t.hidden=!1,t.style.setProperty("display","flex","important"),t.style.setProperty("opacity","1","important"),t.style.setProperty("pointer-events","auto","important"),kt(),Ia().then(xt)}function Fe(){let e=o("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.removeProperty("display"),e.style.removeProperty("opacity"),e.style.removeProperty("pointer-events"),St())}async function yi(e){try{let i=await fetch("/api/auth/refresh",{method:"POST",headers:yt()}),a=i.ok?await i.json():null,s={...Ve()||{},...a&&a.user?a.user:{},isPro:!0,plan:e.plan,isVerified:!0};a&&a.token&&(s.token=a.token,localStorage.setItem("hea_token",a.token),sessionStorage.setItem("hea_token",a.token)),Aa.set("hea_session",s),Ea.set("hea_session",s)}catch{}try{window.state&&window.state.appUser&&Object.assign(window.state.appUser,{isPro:!0,plan:e.plan})}catch{}dt(e.plan);let t=e.planExpiresAt?` until ${new Date(e.planExpiresAt).toLocaleDateString()}`:"";b(`\u{1F389} Payment confirmed \u2014 ${e.plan} is active${t}.`)}function ki(){document.addEventListener("click",s=>{if(s.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")){let r=Ve();if(r&&r.isPro)return;s.preventDefault(),rt("pro")}}),document.addEventListener("keydown",s=>{if(s.key!=="Enter"&&s.key!==" ")return;s.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")&&(s.preventDefault(),rt("pro"))});let e=o("#checkoutModal");if(!e)return;o("#checkoutCloseBtn")?.addEventListener("click",Fe),e.addEventListener("click",s=>{s.target===e&&Fe()}),window.addEventListener("keydown",s=>{s.key==="Escape"&&!e.hidden&&Fe()}),e.addEventListener("wheel",s=>s.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",s=>s.stopPropagation(),{passive:!0});let t=o("#cycleMonthly"),i=o("#cycleAnnual");t?.addEventListener("click",()=>{st="monthly",t.classList.add("active"),i?.classList.remove("active"),xt()}),i?.addEventListener("click",()=>{st="annual",i.classList.add("active"),t?.classList.remove("active"),xt()}),J(".checkout-plan-card",e).forEach(s=>{s.addEventListener("click",()=>{J(".checkout-plan-card",e).forEach(r=>r.classList.remove("active")),s.classList.add("active");let l=s.querySelector('input[type="radio"]');l&&(l.checked=!0,Xe=l.value),xt()})});let a=o("#btnStripeCheckout");a?.addEventListener("click",async()=>{let s=a.innerHTML;a.disabled=!0,a.innerHTML='<span style="color:#fff">\u23F3 Opening secure payment\u2026</span>';try{let l=await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:yt({"Content-Type":"application/json"}),body:JSON.stringify({plan:Xe,billingCycle:st})}),r=await l.json().catch(()=>({}));if(l.status===401){b("Please log in again to upgrade.");return}if(r.url){window.location.href=r.url;return}if(r.demoMode){let d=o("#btnSandboxPay");d&&(d.hidden=!1)}b(r.message||r.error||"Unable to open payment. Please try again.")}catch{b("Connection error. Please try again.")}finally{a.disabled=!1,a.innerHTML=s}}),o("#btnSandboxPay")?.addEventListener("click",async()=>{let s=`sandbox_${Date.now().toString(36)}`,l=await fetch(`/api/stripe/verify-session/${s}?plan=${encodeURIComponent(Xe)}&cycle=${st}`,{headers:yt()}),r=await l.json().catch(()=>({}));if(!l.ok||!r.verified){b(r.error||"Sandbox upgrade failed");return}Fe(),await yi(r)}),setTimeout(async()=>{let s=window.location.hash||"";if(!s.includes("checkout-success"))return;let l=new URLSearchParams(s.split("?")[1]||"").get("session_id");if(l){try{let r=await fetch(`/api/stripe/verify-session/${encodeURIComponent(l)}`,{headers:yt()}),d=await r.json().catch(()=>({}));r.ok&&d.verified?await yi(d):b(d.error||"We could not confirm the payment yet. Refresh in a minute or contact support.")}catch{b("Could not confirm the payment. Refresh the page to try again.")}window.location.hash="#dashboard"}},400)}var wt,Aa,Ea,st,Xe,Me,Nt,lt=we(()=>{be();wt=null;Aa={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},Ea={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};wt=Ve();window.isUserPro=Qe;window.canCreateLinkOrQr=qt;window.recordFreeCreation=jt;window.canChatWithAssist=Ht;window.recordFreeChat=Ot;window.lockModalScroll=kt;window.unlockModalScroll=St;st="monthly",Xe="pro",Me=null,Nt=(e,t)=>(String(t||"PKR").toUpperCase()==="PKR"?"Rs ":`${String(t).toUpperCase()} `)+Number(e||0).toLocaleString("en-US");window.openCheckoutModal=rt;window.closeCheckoutModal=Fe});function Ba(){if(document.getElementById(Si))return;let e=document.createElement("style");e.id=Si,e.textContent=`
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
  `,document.head.appendChild(e)}function Se(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Lt(e){let t="link",i="7d",a=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let n=new Date().getHours(),s=n<12?"Good morning":n<18?"Good afternoon":"Good evening",l=Se((g.appUser.name||"Account").split(" ")[0]);e.innerHTML=`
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
              <h2 class="hero-greeting-title">${s}, ${l}! \u{1F680}</h2>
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
  `,Ba();let r=!1,d=!1,h=0,u=v=>e.querySelector("#"+v);function x(){d=!0,Ct.forEach(({card:v,val:E,trend:S})=>{let A=u(v);A&&(A.classList.add("is-loading"),A.setAttribute("aria-busy","true"));let I=u(E);I&&(I.innerHTML='<span class="hea-skel" role="img" aria-label="Loading" style="width:2.6em;height:0.85em;"></span>');let N=u(S);N&&(N.innerHTML='<span class="hea-skel" style="width:2.6em;height:1em;"></span>')})}function p(){d=!1,Ct.forEach(({card:v})=>{let E=u(v);E&&(E.classList.remove("is-loading"),E.setAttribute("aria-busy","false"))})}function w(){p(),Ct.forEach(({card:v,val:E,trend:S})=>{let A=u(E);A&&(A.textContent="\u2014");let I=u(S);I&&(I.textContent="");let N=u(v);N&&(N.title="Couldn't load data. Retrying automatically\u2026")})}x();let c=e.querySelector(".dashboard-v2-container");c&&c.addEventListener("click",v=>{let E=v.target.closest("[data-copy]");if(!E||!c.contains(E))return;v.preventDefault();let S=E.getAttribute("data-copy")||"";window.appShell&&typeof window.appShell.copy=="function"?window.appShell.copy(S):Ce(S)});async function m(v=i,{showLoader:E=!1}={}){i=v;let S=++h;E&&x();let A=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),I={"Content-Type":"application/json"};A&&(I.Authorization="Bearer "+A);try{let N=await fetch(`/api/dashboard/summary?range=${encodeURIComponent(v)}&tz=${encodeURIComponent(a)}`,{headers:I});if(S!==h)return;if(!N.ok)throw new Error("HTTP "+N.status);let H=await N.json();if(S!==h)return;p(),Ct.forEach(({card:B})=>{let Z=u(B);Z&&Z.removeAttribute("title")}),T(H),r=!0}catch(N){if(S!==h)return;console.warn("[Dashboard] Summary fetch error:",N),(d||!r)&&w()}}function T(v){if(!v)return;let E=v.totals||{},S=v.trends||{},A=o("#kpiTotalLinksVal");A&&(A.textContent=$t(E.links||0));let I=o("#kpiTotalLinksTrend");I&&(I.textContent=Be(S.linksPct));let N=o("#kpiTotalClicksVal");N&&(N.textContent=Ae(E.humanClicks||0));let H=o("#kpiTotalClicksTrend");H&&(H.textContent=Be(S.clicksPct));let B=o("#kpiUniqueVisitorsVal");B&&(B.textContent=Ae(E.uniqueVisitors||0));let Z=o("#kpiUniqueVisitorsTrend");Z&&(Z.textContent=Be(S.visitorsPct));let he=o("#kpiTopPerformerVal");if(he)if(v.topPerformer&&v.topPerformer.clicks>0){he.textContent=Ae(v.topPerformer.clicks);let ge=he.closest(".kpi-card");ge&&(ge.title=`${v.topPerformer.title||v.topPerformer.slug} (${v.topPerformer.clicks} clicks)`)}else he.textContent="0";let ue=o("#kpiTopPerformerTrend");ue&&(ue.textContent=v.topPerformer&&v.topPerformer.clicks>0?v.topPerformer.slug||"Top":"\u2014");let G=o("#homePlanBadge");G&&v.plan&&(v.plan.isPaid?(G.innerHTML=`<span>\u{1F451}</span> ${Se(v.plan.badge||v.plan.name)}`,G.style.background="",G.style.color="",G.style.borderColor=""):(G.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",G.style.background="linear-gradient(135deg, #0070f3, #0050d0)",G.style.color="#ffffff",G.style.borderColor="transparent",G.style.cursor="pointer"));let oe=v.activeNow&&v.activeNow.visitors?v.activeNow.visitors:0,f=o("#homeLiveDot"),y=o("#homeLiveText"),O=o("#homeLiveAvatars"),W=o("#homeLiveMoreText");y&&(oe>0?(y.textContent=`Live Activity \xB7 ${oe} visitor${oe===1?"":"s"} right now`,f&&(f.style.background="#10b981"),O&&(O.style.display="flex",O.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${oe>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${oe>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),W&&oe>3?(W.style.display="inline",W.textContent=`+${oe-3} more`):W&&(W.style.display="none")):(y.textContent="Live Activity \xB7 No active visitors right now",f&&(f.style.background="#94a3b8"),O&&(O.style.display="none"),W&&(W.style.display="none"))),z(v.timeseries||[]),D(v.timeseries||[],v.peak,S.clicksPct);let P=o("#overviewVisitorsNum");P&&(P.textContent=Ae(E.uniqueVisitors||0));let se=o("#overviewVisitorsPct");se&&(se.textContent=Be(S.visitorsPct));let fe=o("#overviewClicksNum");fe&&(fe.textContent=Ae(E.humanClicks||0));let Le=o("#overviewClicksPct");Le&&(Le.textContent=Be(S.clicksPct));let ye=o("#overviewLinksNum");ye&&(ye.textContent=$t(E.links||0));let _=o("#overviewLinksPct");_&&(_.textContent=Be(S.linksPct));let te=o("#overviewAvgClicksNum");te&&(te.textContent=String(E.avgClicksPerLink||0));let U=o("#overviewAvgClicksPct");U&&(U.textContent=E.links>0?"avg/link":"\u2014"),q(v.recentLinks||[]),Q(v.referrers||[],E.humanClicks||0)}function z(v){let E=new Date,S=o("#homeCalTitle");if(S){let ue=E.toLocaleString("en-US",{month:"long",year:"numeric"});S.innerHTML=`<img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> ${ue}`}let A=o("#homeCalGrid");if(!A)return;let I=new Date,H=(I.getDay()+6)%7,B=new Date(I);B.setDate(I.getDate()-H);let Z=["MON","TUE","WED","THU","FRI","SAT","SUN"],he="";for(let ue=0;ue<7;ue++){let G=new Date(B);G.setDate(B.getDate()+ue);let oe=G.toDateString()===I.toDateString(),f=G.getFullYear(),y=String(G.getMonth()+1).padStart(2,"0"),O=String(G.getDate()).padStart(2,"0"),W=`${f}-${y}-${O}`,P=v.find(fe=>(fe.date||fe.t||"").startsWith(W)),se=P&&P.clicks||0;he+=`
        <div class="cal-day-col ${oe?"active":""}" data-date="${W}" title="${se} click${se===1?"":"s"}" style="cursor:pointer;" onclick="this.parentElement.querySelectorAll('.cal-day-col').forEach(c => c.classList.remove('active')); this.classList.add('active');">
          <span class="cal-day-name">${Z[ue]}</span>
          <span class="cal-day-number">${G.getDate()}</span>
          <span style="font-size:9px;color:${oe?"#ffffff":"#94a3b8"};font-weight:700;margin-top:2px;">${se>0?Ae(se):"0"}</span>
        </div>
      `}A.innerHTML=he}function D(v,E,S){let A=o("#homeVelocityTrendBadge");if(A){let _=Be(S);A.textContent=_,S!=null&&!isNaN(S)?(A.style.background=S>=0?"#dcfce7":"#fee2e2",A.style.color=S>=0?"#16a34a":"#dc2626"):(A.style.background="#e2e8f0",A.style.color="#64748b")}let I=o("#homeVelocityArea"),N=o("#homeVelocityLine"),H=o("#homeVelocityDots"),B=o("#homeVelocityXAxis"),Z=o("#homeVelocityTooltip");if(!v||v.length===0){N&&N.setAttribute("d","M 38 80 L 325 80"),I&&I.setAttribute("d",""),H&&(H.innerHTML=""),B&&(B.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),Z&&(Z.style.display="none");return}let he=E&&E.clicks>0?v.findIndex(_=>(_.t||_.date)===E.t):-1,ue=Math.max(E?E.clicks:0,5),G=38,oe=325,f=18,y=80,O=oe-G,W=y-f,P=v.map((_,te)=>{let U=G+te/Math.max(v.length-1,1)*O,ge=_.clicks||0,xe=y-ge/ue*W;return{x:U,y:xe,label:_.label||_.date||_.t||"",clicks:ge}}),se=`M ${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;for(let _=1;_<P.length;_++){let te=P[_-1],U=P[_],ge=te.x+(U.x-te.x)/2,xe=te.y,ya=te.x+(U.x-te.x)/2,xa=U.y;se+=` C ${ge.toFixed(1)} ${xe.toFixed(1)}, ${ya.toFixed(1)} ${xa.toFixed(1)}, ${U.x.toFixed(1)} ${U.y.toFixed(1)}`}let fe=P[P.length-1],Le=`${se} L ${fe.x.toFixed(1)} ${y} L ${P[0].x.toFixed(1)} ${y} Z`;N&&N.setAttribute("d",se),I&&I.setAttribute("d",Le);let ye="";if(P.forEach((_,te)=>{let U=te===he;ye+=`
        <circle cx="${_.x.toFixed(1)}" cy="${_.y.toFixed(1)}" r="${U?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${U?"2":"1.5"}">
          <title>${Se(_.label)}: ${_.clicks} clicks</title>
        </circle>
      `}),H&&(H.innerHTML=ye),Z)if(he>=0&&P[he]){let _=P[he],te=(_.x/340*100).toFixed(1);Z.style.left=`${te}%`,Z.style.top=`${Math.max(_.y-20,2).toFixed(1)}px`,Z.textContent=Ae(E.clicks),Z.style.display="block"}else Z.style.display="none";if(B){let _="",te=Math.ceil(P.length/7);for(let U=0;U<P.length;U+=te){let ge=P[U],xe=U===he;_+=`<span style="font-size:9px;color:${xe?"#0A6CFF":"#94a3b8"};font-weight:${xe?"800":"600"};">${Se(ge.label)}</span>`}B.innerHTML=_}}function q(v){let E=o("#homeRecentLinksList");if(!E)return;if(!v||v.length===0){E.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let S="";v.slice(0,5).forEach(A=>{let I=A.dest||"",N=A.shortUrl||`/${A.slug}`,H=N.replace(/^https?:\/\//,""),B=A.clicks||0,Z="M 2 14 L 40 14";if(Array.isArray(A.sparkline)&&A.sparkline.length>1){let he=Math.max(...A.sparkline,1);Z="M "+A.sparkline.map((G,oe)=>{let f=2+oe/(A.sparkline.length-1)*38,y=16-G/he*12;return`${f.toFixed(1)} ${y.toFixed(1)}`}).join(" L ")}S+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box">\u{1F517}</div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${Se(I)}">${Se(I)}</span>
              <a href="${Se(N)}" target="_blank" rel="noopener" class="recent-short-slug">${Se(H)}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${Ae(B)} click${B===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${Z}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" data-copy="${Se(N)}">\u{1F4CB}</button>
          </div>
        </div>
      `}),E.innerHTML=S}function Q(v,E){let S=o("#homeReferrersBody");if(!S)return;if(!v||v.length===0||E===0){S.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let A=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],I=2*Math.PI*36,N=0,H="",B="";v.forEach((ue,G)=>{let oe=A[G%A.length],f=Math.max(0,Math.min(100,Number(ue.percent)||0)),y=f/100*I,O=I-y;H+=`
        <circle cx="50" cy="50" r="36" stroke="${oe}" stroke-width="14" fill="none"
                stroke-dasharray="${y.toFixed(1)} ${O.toFixed(1)}" stroke-dashoffset="${(-N).toFixed(1)}"/>
      `,N+=y,B+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${oe};"></span>
            <span>${Se(ue.name||"Direct")}</span>
          </div>
          <span class="legend-val">${f}%</span>
        </div>
      `});let Z=v[0]||{name:"Direct",percent:100},he=Math.max(0,Math.min(100,Number(Z.percent)||0));S.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${H}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${he}%</span>
          <span class="donut-pct-label">${Se(Z.name||"Direct")}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${B}
      </div>
    `}let ie=o("#homeOverviewRangeSelect"),ae=o("#topbarRangeSelect"),L=v=>{ie&&(ie.value=v),ae&&(ae.value=v),m(v,{showLoader:!0})};ie&&(ie.value=i,ie.onchange=v=>L(v.target.value)),ae&&(ae.value=i,ae.onchange=v=>L(v.target.value)),m(i),window.__heaLivePollTimer=setInterval(()=>{document.body.contains(e)?m(i):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let R=o("#tabShortLinkOpt"),X=o("#tabQrCodeOpt"),F=o("#homeShortenInput"),C=o("#homeInputIcon"),$=o("#homeHeroGraphicImg");R&&X&&F&&(R.onclick=()=>{t="link",R.classList.add("active"),X.classList.remove("active"),F.placeholder="Paste destination URL to generate a short link...",C&&(C.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),$&&($.src="/images/link-3d.png")},X.onclick=()=>{t="qr",X.classList.add("active"),R.classList.remove("active"),F.placeholder="Enter a URL to create a Vector QR Code...",C&&(C.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),$&&($.src="/images/qr-3d.jpg")});let k=o("#homeShortenForm");k&&(k.onsubmit=async v=>{v.preventDefault();let E=o("#homeShortenInput").value.trim(),S=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!E)return;let A=o("#homeSubmitBtn");A&&(A.disabled=!0,A.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let I=await Dt(E,"",S),N=I&&I.id||"lnk_"+Date.now();ne("qr-detail",N)}else{let I=await Dt(E,"",S),N=o("#homeShortenResult");if(N&&I){let H=I.realShort&&I.realShort!==E?I.realShort:I.url&&I.url!==E?I.url:`${window.location.protocol}//${S}/${I.slug}`,B=Se(H);N.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;flex:1 1 180px;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${B}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;word-break:break-all;">${B}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" data-copy="${B}" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${B}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,N.style.display="block",o("#homeShortenInput")&&(o("#homeShortenInput").value=""),m(i)}}}finally{A&&(A.disabled=!1,A.innerHTML="<span>Create Now</span> \u2192")}})}var Si,Ct,Ci=we(()=>{be();Ie();_t();lt();Si="hea-kpi-loading-style";Ct=[{card:"kpiCardLinks",val:"kpiTotalLinksVal",trend:"kpiTotalLinksTrend"},{card:"kpiCardClicks",val:"kpiTotalClicksVal",trend:"kpiTotalClicksTrend"},{card:"kpiCardVisitors",val:"kpiUniqueVisitorsVal",trend:"kpiUniqueVisitorsTrend"},{card:"kpiCardTopPerformer",val:"kpiTopPerformerVal",trend:"kpiTopPerformerTrend"}]});function ct(e,t){let i=window.location.origin,a=ke(),n=t||(a.length===0?"empty":"list");function s(){if(n==="empty"){e.innerHTML=`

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

      `,o("#btnLaunchQrForm").onclick=()=>{n="create",s()};let c=o("#btnViewAllQr");c&&(c.onclick=()=>{n="list",s()});return}if(n==="create"){e.innerHTML=`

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

      `,setTimeout(()=>{let c=o("#qrCreatePreviewCanvas");c&&typeof window.drawQR=="function"&&window.drawQR(c,window.location.origin,"#00d2ff","#ffffff",180)},30),o("#btnBackToQrList").onclick=()=>{n="list",s()},o("#btnCancelQrCreate").onclick=()=>{n="list",s()},o("#btnDesignYourCode").onclick=async()=>{let c=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!c.allowed){window.appShell.toast(c.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let m=o("#qrInputDest").value.trim(),T=o("#qrInputTitle").value.trim()||"Custom QR Code";if(!m){alert("Please enter destination URL");return}let z=Pe(6),D=`${i}/${z}`,q=re();if(!q){window.appShell.toast("Please log in to create QR codes");return}let Q={id:"lnk_"+Date.now(),title:T,dest:m,slug:z,url:D,realShort:D,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let[ie,ae]=await Promise.all([fetch("/api/qrs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+q},body:JSON.stringify({title:T,dest:m,color:g.appUser&&g.appUser.selectedQrColor||"#0070f3"})}),fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+q},body:JSON.stringify({dest:m,slug:z,title:T,tag:"QR Campaign",qr:!0,realShort:D})})]);if(!ae.ok){let R=await ae.json().catch(()=>({}));window.appShell.toast(R.error||"Failed to create QR code");return}let L=await ae.json();if(L&&L.link&&(Q=Oe(L.link)),ie&&ie.ok){let R=await ie.json();R&&R.qr&&(R.qr._id||R.qr.id)&&(Q.qrId=R.qr._id||R.qr.id,Q.id=Q.qrId)}}catch(ie){window.appShell.toast(ie.message||"Unable to reach server");return}g.cachedLinks.unshift(Q),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),ne("qr-detail",Q.id)};return}e.innerHTML=`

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

        ${(()=>{let c=window.location.origin;return a.map((m,T)=>{let D=(m.realShort&&m.realShort!==m.dest&&m.realShort.length<60?m.realShort:`${c}/${m.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${m.createdAt||""}" data-scans="${m.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${m.id}')">
                  <canvas id="qrCardCanvas_${T}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">\u{1F310} ${m.tag||"Website"}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${m.id}')">${m.title}</h4>
                  <div class="qr-dest-text" title="${m.dest}">\u21B3 ${m.dest}</div>
                  <div class="qr-meta-row">
                    <span>\u{1F451} ${m.scans||0} scans</span>
                    <span>\u{1F4C5} ${m.createdAt}</span>
                    <span title="${D}">\u{1F517} ${D}</span>
                    <span>\u{1F3F7} No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${m.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${m.slug}', ${T})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${m.qrId||m.id||""}', '${m.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,o("#btnNewQrHero").onclick=()=>{n="create",s()};let l=o("#qrSearchInput"),r=o("#btnQrDateFilter"),d=o("#btnQrExtraFilter"),h=0,u=0,x=()=>{let c=(l?l.value:"").toLowerCase(),m=Date.now();J(".qr-card-item").forEach(T=>{let z=!c||T.textContent.toLowerCase().includes(c),D=!0;if(h>0){let ie=Date.parse(T.dataset.created||"");isNaN(ie)||(D=m-ie<=h*864e5)}let q=!0,Q=parseInt(T.dataset.scans||"0",10)||0;u===1&&(q=Q>0),u===2&&(q=Q===0),T.style.display=z&&D&&q?"flex":"none"})};if(l&&(l.oninput=x),r){let c=[0,1,7,30],m={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};r.onclick=()=>{h=c[(c.indexOf(h)+1)%c.length];let T=r.querySelector("span");T&&(T.textContent=m[h]),r.style.borderColor=h>0?"#0070f3":"",r.style.color=h>0?"#0070f3":"",x()}}if(d){let c=["Add filters","Filter: Has scans","Filter: 0 scans"];d.onclick=()=>{u=(u+1)%3;let m=d.querySelector("span");m&&(m.textContent=c[u]),d.style.borderColor=u>0?"#0070f3":"",d.style.color=u>0?"#0070f3":"",x()}}let p=o("#btnQrToolbarHide");if(p){let c=!1;p.onclick=()=>{c=!c,p.classList.toggle("is-active",c),u=c?1:0,x(),b(c?"Hiding QR codes with 0 scans":"Showing all active QR codes")}}let w=o("#btnQrToolbarTag");if(w){let c=["","website","marketing","qr campaign","social"],m=0;w.onclick=()=>{m=(m+1)%c.length;let T=c[m];w.classList.toggle("is-active",!!T);let z=w.querySelector("span");z&&(z.textContent=T?`Tag: ${T[0].toUpperCase()+T.slice(1)}`:"Tag"),l&&(l.value=T,x())}}setTimeout(()=>{a.forEach((c,m)=>{let T=o(`#qrCardCanvas_${m}`);T&&typeof window.drawQR=="function"&&window.drawQR(T,c.realShort||c.url||c.dest||c.url||i+"/"+(c.slug||""),g.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}s()}function $i(e,t){let i=window.location.origin;g.activeQrId=t||"";let a=ke(),n=a.find(s=>s.id===g.activeQrId||s.slug===g.activeQrId)||a[0];if(!n){ne("qr","create");return}e.innerHTML=`

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div class="qr-detail-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">

      <div class="qr-detail-title-grp" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;flex-shrink:0;" onclick="window.appShell.navigate('qr')">\u2190</button>

        <h2 style="font-size:22px;font-weight:800;color:#0070f3;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n.title}</h2>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="Edit title" onclick="alert('Editing QR code title')">\u270F\uFE0F</button>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="More">\xB7\xB7\xB7</button>

      </div>

      <div class="qr-detail-dl-grp" style="display:flex;gap:10px;flex-wrap:wrap;">

        <button class="auth-submit-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrPNG('${n.slug}')">

          <span>\u{1F4E5}</span> Download PNG

        </button>

        <button class="sso-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrSVG('${n.slug}')">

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

          ${["#ff007f","#0070f3","#10b981","#0b132b","#ff9900"].map(s=>`

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${s};border:2px solid ${g.appUser.selectedQrColor===s?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${s}')"></button>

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

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;word-break:break-word;">Code analytics \u2014 ${n.dest.slice(0,45)}...</h3>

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

  `,setTimeout(()=>{let s=o("#qrDetailCanvas");s&&typeof window.drawQR=="function"&&window.drawQR(s,n.realShort||n.url||n.dest||n.url||i+"/"+(n.slug||""),g.appUser.selectedQrColor||"#ff007f","#ffffff",200)},50)}function Li(e){g.appUser.selectedQrColor=e;let t=o("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,"https://tinyurl.com/3WeOEOz",e,"#ffffff",200),b(`QR code color updated to ${e}`)}function Ft(e,t){let i=(typeof t=="number"?o(`#qrCardCanvas_${t}`):null)||o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(i){let a=document.createElement("a");a.href=i.toDataURL("image/png"),a.download=`healink-qr-${e||"code"}.png`,a.click(),b("Downloaded high-resolution SCAN ME QR code (PNG)!")}else b("Downloaded high-resolution SCAN ME QR code (PNG)!")}function Ti(e){let t=o("#qrDetailCanvas")||o("#qrCardCanvas_0")||o("#qrScanMeCanvas");if(!t){b("Downloaded QR vector SVG!");return}try{let i=t.width||200,a=t.height||200,l=t.getContext("2d").getImageData(0,0,i,a).data,r="",d=Math.max(1,Math.floor(i/35));for(let w=0;w<a;w+=d)for(let c=0;c<i;c+=d){let m=(w*i+c)*4,T=l[m],z=l[m+1],D=l[m+2];if(l[m+3]>100&&(T<240||z<240||D<240)){let Q="#"+(16777216+(T<<16)+(z<<8)+D).toString(16).slice(1);r+=`<rect x="${c}" y="${w}" width="${d}" height="${d}" fill="${Q}"/>
`}}let h=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${i}" height="${a}" viewBox="0 0 ${i} ${a}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${r}

</svg>`,u=new Blob([h],{type:"image/svg+xml;charset=utf-8"}),x=URL.createObjectURL(u),p=document.createElement("a");p.href=x,p.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(p),p.click(),document.body.removeChild(p),URL.revokeObjectURL(x),b("Downloaded print-ready Vector QR Code (SVG)!")}catch{Ft(e)}}var Tt=we(()=>{be();Ie();lt()});var Wt=gi((Sn,Ni)=>{"use strict";var Ei=["link","social","header","text","image","youtube"],zi=["pill","rounded","square","outline","shadow"],Ze={jakarta:{label:"Plus Jakarta Sans",family:"'Plus Jakarta Sans', system-ui, sans-serif",google:"Plus+Jakarta+Sans:wght@400;600;700;800"},inter:{label:"Inter",family:"'Inter', system-ui, sans-serif",google:"Inter:wght@400;600;700;800"},poppins:{label:"Poppins",family:"'Poppins', system-ui, sans-serif",google:"Poppins:wght@400;600;700;800"},playfair:{label:"Playfair Display",family:"'Playfair Display', Georgia, serif",google:"Playfair+Display:wght@400;600;700;800"},mono:{label:"Space Mono",family:"'Space Mono', ui-monospace, monospace",google:"Space+Mono:wght@400;700"}},Ee={templateId:null,bgColor:"#030712",textColor:"#f8fafc",accent:"#38bdf8",btnBg:"#0d172e",btnColor:"#ffffff",btnStyle:"rounded",font:"jakarta"},Vt={instagram:{label:"Instagram",placeholder:"https://instagram.com/yourname"},tiktok:{label:"TikTok",placeholder:"https://tiktok.com/@yourname"},youtube:{label:"YouTube",placeholder:"https://youtube.com/@yourchannel"},x:{label:"X (Twitter)",placeholder:"https://x.com/yourname"},facebook:{label:"Facebook",placeholder:"https://facebook.com/yourpage"},linkedin:{label:"LinkedIn",placeholder:"https://linkedin.com/in/yourname"},whatsapp:{label:"WhatsApp",placeholder:"https://wa.me/923001234567"},telegram:{label:"Telegram",placeholder:"https://t.me/yourname"},spotify:{label:"Spotify",placeholder:"https://open.spotify.com/artist/\u2026"},github:{label:"GitHub",placeholder:"https://github.com/yourname"},mail:{label:"Email",placeholder:"mailto:you@example.com"},website:{label:"Website",placeholder:"https://example.com"}};function de(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function qe(e,t){return e==null?"":String(e).trim().slice(0,t)}function pt(e,t){let i=String(e||"").trim();return/^#[0-9a-fA-F]{6}$/.test(i)||/^#[0-9a-fA-F]{3}$/.test(i)?i.toLowerCase():t}function ut(e,{allowMailTel:t=!1}={}){let i=qe(e,2048);if(!i)return"";if(t&&/^(mailto:|tel:)/i.test(i))return/^(mailto:|tel:)[^\s<>"']+$/i.test(i)?i:"";if(!/^https?:\/\//i.test(i))if(/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(i))i="https://"+i;else return"";return/^https?:\/\/[^\s<>"']+$/i.test(i)?i:""}function Pi(e){let t=String(e||"").trim();return t?/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(t)?t.length<=409600?t:"":ut(t):""}function Ue(){return(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).slice(-12)}function Ua(e){return String(e||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,16)||Ue()}function Ii(e){let t=String(e||""),i=t.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)||t.match(/[?&]v=([a-zA-Z0-9_-]{11})/)||t.match(/youtube\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);return i?i[1]:""}function Qt(e){let t=e&&typeof e=="object"?e:{};return{templateId:t.templateId&&qe(t.templateId,60).replace(/[^a-zA-Z0-9_-]/g,"")||null,bgColor:pt(t.bgColor,Ee.bgColor),textColor:pt(t.textColor,Ee.textColor),accent:pt(t.accent,Ee.accent),btnBg:pt(t.btnBg,Ee.btnBg),btnColor:pt(t.btnColor,Ee.btnColor),btnStyle:zi.includes(t.btnStyle)?t.btnStyle:Ee.btnStyle,font:Object.prototype.hasOwnProperty.call(Ze,t.font)?t.font:Ee.font}}function Mi(e){if(!e||typeof e!="object"||!Ei.includes(e.type))return null;let t={id:Ua(e.id),type:e.type,pinned:!!e.pinned};switch(e.type){case"link":return{...t,label:qe(e.label,100),url:ut(e.url,{allowMailTel:!0})};case"social":{let i=(Array.isArray(e.items)?e.items:[]).filter(a=>a&&Object.prototype.hasOwnProperty.call(Vt,a.network)).slice(0,12).map(a=>({network:a.network,url:ut(a.url,{allowMailTel:!0})}));return{...t,items:i}}case"header":return{...t,text:qe(e.text,80)};case"text":return{...t,text:qe(e.text,1e3)};case"image":return{...t,src:Pi(e.src),url:ut(e.url),alt:qe(e.alt,140)};case"youtube":return{...t,url:ut(e.url)};default:return null}}function De(e){let t=e&&typeof e=="object"?e:{},i=new Set,a=(Array.isArray(t.blocks)?t.blocks:[]).map(Mi).filter(Boolean).filter(n=>(i.has(n.id)&&(n.id=Ue()),i.add(n.id),!0)).slice(0,50);return{title:qe(t.title,100),tagline:qe(t.tagline,250),avatar:Pi(t.avatar),blocks:a,design:Qt(t.design)}}function Da(e){let t=e||{},i=Array.isArray(t.blocks)&&t.blocks.length?t.blocks:(Array.isArray(t.links)?t.links:[]).map(a=>({id:Ue(),type:"link",label:a&&(a.label||a.url),url:a&&a.url}));return De({title:t.title,tagline:t.tagline,avatar:t.avatar,blocks:i,design:t.design||Ee})}function Ra(e,t){if(!e)return De({title:t?t.replace(/[-_]+/g," ").replace(/\b\w/g,a=>a.toUpperCase()):"My Page",tagline:"Welcome to my page",blocks:[{id:Ue(),type:"link",label:"My website",url:""},{id:Ue(),type:"social",items:[{network:"instagram",url:""}]}],design:{...Ee,bgColor:"#ffffff",textColor:"#0b132b",accent:"#0070f3",btnBg:"#0070f3",btnColor:"#ffffff",btnStyle:"pill"}});let i=Array.isArray(e.socials)?e.socials:[];return De({title:e.title,tagline:e.tagline,blocks:[i.length?{id:Ue(),type:"social",items:i.map(a=>({network:a==="globe"?"website":a,url:""}))}:null,e.btn1Text?{id:Ue(),type:"link",label:e.btn1Text,url:e.btn1Url}:null,e.btn2Text?{id:Ue(),type:"link",label:e.btn2Text,url:e.btn2Url}:null].filter(Boolean),design:{templateId:e.id,bgColor:e.bgColor,textColor:e.textColor||"#ffffff",accent:e.accent,btnBg:e.btnBg,btnColor:e.btnColor,btnStyle:/0 4px 0 /.test(e.btnShadow||"")?"shadow":"pill",font:"jakarta"}})}function Bi(e){let t=Array.isArray(e)?e:[];return[...t.filter(i=>i.pinned),...t.filter(i=>!i.pinned)]}function _a(e,t){return JSON.stringify(De(e))===JSON.stringify(De(t))}function Ui(e,t){let i=de(t||"currentColor");switch(e){case"instagram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;case"mail":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;case"youtube":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${i}"/></svg>`;case"x":return`<svg width="18" height="18" viewBox="0 0 24 24" fill="${i}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"facebook":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>`;case"whatsapp":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48zm8.06-17.54A11.32 11.32 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z"/></svg>`;case"spotify":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"telegram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`}}function Ai(e){let t=String(e||"").replace("#",""),i=t.length===3?t.split("").map(l=>l+l).join(""):t;if(i.length!==6)return!1;let a=parseInt(i.slice(0,2),16),n=parseInt(i.slice(2,4),16),s=parseInt(i.slice(4,6),16);return(a*299+n*587+s*114)/1e3>150}function Di(e){return`https://fonts.googleapis.com/css2?family=${(Ze[e]||Ze.jakarta).google}&display=swap`}function Ri(e){let t=Qt(e),i=Ze[t.font]||Ze.jakarta,a={pill:"999px",rounded:"14px",square:"4px",outline:"999px",shadow:"12px"}[t.btnStyle],n=t.btnStyle==="outline",s=n?"transparent":t.btnBg,l=n?t.textColor:t.btnColor,r=n?`2px solid ${t.textColor}`:"1px solid rgba(127,127,127,0.18)",d=t.btnStyle==="shadow"?`0 4px 0 ${t.accent}`:"0 4px 14px rgba(0,0,0,0.12)",h=Ai(t.bgColor)?"rgba(15,23,42,0.62)":"rgba(248,250,252,0.68)";return`
.hb-page{--hb-bg:${t.bgColor};--hb-text:${t.textColor};--hb-accent:${t.accent};background:${t.bgColor};color:${t.textColor};font-family:${i.family};min-height:100%;box-sizing:border-box;padding:40px 18px 28px;text-align:center;-webkit-font-smoothing:antialiased}
.hb-page *{box-sizing:border-box}
.hb-wrap{max-width:520px;margin:0 auto}
.hb-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;border:3px solid ${t.accent}}
.hb-avatar-fallback{width:96px;height:96px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;font-size:32px;font-weight:800;background:${t.accent};color:${Ai(t.accent)?"#0b132b":"#ffffff"}}
.hb-title{font-size:24px;font-weight:800;letter-spacing:-0.4px;margin:0 0 6px;line-height:1.25;word-wrap:break-word}
.hb-tagline{font-size:14.5px;line-height:1.55;margin:0 0 24px;color:${h};word-wrap:break-word}
.hb-blocks{display:flex;flex-direction:column;gap:14px}
.hb-btn{display:block;width:100%;padding:16px 20px;border-radius:${a};background:${s};color:${l};border:${r};box-shadow:${d};text-decoration:none;font-weight:700;font-size:15px;line-height:1.3;transition:transform .15s ease,opacity .15s ease;word-wrap:break-word}
.hb-btn:hover{transform:translateY(-2px);opacity:.94}
.hb-btn.hb-empty{opacity:.45;border-style:dashed}
.hb-social{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding:2px 0}
.hb-social a,.hb-social span{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;color:${t.textColor};text-decoration:none;transition:transform .15s ease}
.hb-social a:hover{transform:scale(1.1)}
.hb-social .hb-empty{opacity:.35}
.hb-header{font-size:13px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:10px 0 0;color:${t.accent}}
.hb-text{font-size:14.5px;line-height:1.6;margin:0;color:${h};white-space:normal;word-wrap:break-word}
.hb-image{display:block;width:100%;border-radius:16px;overflow:hidden}
.hb-image img{display:block;width:100%;height:auto}
.hb-video{position:relative;width:100%;padding-top:56.25%;border-radius:16px;overflow:hidden;background:#000}
.hb-video iframe,.hb-video img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.hb-video .hb-play{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.hb-placeholder{padding:14px;border:1.5px dashed rgba(127,127,127,.45);border-radius:14px;font-size:13px;color:${h}}
.hb-brand{margin-top:34px;font-size:12px;color:${h}}
.hb-brand a{color:${t.accent};text-decoration:none;font-weight:700}
`}function _i(e,t){let i=t||{},a=i.mode==="preview",n=encodeURIComponent(String(i.slug||"")),s=De(e),l=s.design,r=(p,w)=>{if(a)return"#";let c=w!==void 0?`?i=${w}`:"";return`/m/${n}/b/${encodeURIComponent(p.id)}${c}`},d=p=>a?'onclick="return false"':/^(mailto:|tel:)/i.test(p)?"":'target="_blank" rel="noopener noreferrer"',h=Bi(s.blocks).map(p=>{switch(p.type){case"link":return p.url?`<a class="hb-btn" href="${de(r(p))}" ${d(p.url)}>${de(p.label||p.url)}</a>`:a?`<span class="hb-btn hb-empty">${de(p.label||"New link")}</span>`:"";case"social":{let w=p.items.map((c,m)=>{let T=de((Vt[c.network]||{}).label||c.network),z=Ui(c.network,l.textColor);return c.url?`<a href="${de(r(p,m))}" ${d(c.url)} title="${T}" aria-label="${T}">${z}</a>`:a?`<span class="hb-empty" title="${T}">${z}</span>`:""}).join("");return w?`<div class="hb-social">${w}</div>`:""}case"header":return p.text?`<h2 class="hb-header">${de(p.text)}</h2>`:a?'<div class="hb-placeholder">Header</div>':"";case"text":return p.text?`<p class="hb-text">${de(p.text).replace(/\n/g,"<br>")}</p>`:a?'<div class="hb-placeholder">Text</div>':"";case"image":{if(!p.src)return a?'<div class="hb-placeholder">\u{1F5BC}\uFE0F Image</div>':"";let w=`<img src="${de(p.src)}" alt="${de(p.alt)}" loading="lazy">`;return p.url&&!a?`<a class="hb-image" href="${de(r(p))}" ${d(p.url)}>${w}</a>`:`<div class="hb-image">${w}</div>`}case"youtube":{let w=Ii(p.url);return w?a?`<div class="hb-video"><img src="https://i.ytimg.com/vi/${w}/hqdefault.jpg" alt=""><span class="hb-play">\u25B6</span></div>`:`<div class="hb-video"><iframe src="https://www.youtube-nocookie.com/embed/${w}" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`:a?'<div class="hb-placeholder">\u25B6 YouTube video</div>':""}default:return""}}),u=de((s.title||"HL").trim().slice(0,2).toUpperCase());return`<div class="hb-page"><div class="hb-wrap">
${s.avatar?`<img class="hb-avatar" src="${de(s.avatar)}" alt="">`:`<div class="hb-avatar-fallback">${u}</div>`}
<h1 class="hb-title">${de(s.title||"My Page")}</h1>
${s.tagline?`<p class="hb-tagline">${de(s.tagline)}</p>`:'<div style="height:18px"></div>'}
<div class="hb-blocks">${h.filter(Boolean).join(`
`)}</div>
<div class="hb-brand">Powered by <a href="/" ${a?'onclick="return false"':""}>HEA Link</a></div>
</div></div>`}function Na(e,{slug:t}={}){let i=De(e),a=de(i.title||"HEA Link Bio"),n=de(i.tagline||"Links, socials and more \u2014 powered by HEA Link");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${a}</title>
<meta name="description" content="${n}">
<meta property="og:title" content="${a}">
<meta property="og:description" content="${n}">
${i.avatar&&/^https?:/i.test(i.avatar)?`<meta property="og:image" content="${de(i.avatar)}">`:""}
<meta name="theme-color" content="${de(i.design.bgColor)}">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${de(Di(i.design.font))}" rel="stylesheet">
<style>html,body{margin:0;padding:0;min-height:100%;background:${de(i.design.bgColor)}}${Ri(i.design)}</style>
</head>
<body>
${_i(i,{mode:"public",slug:t})}
</body>
</html>`}function qa(e,t,i){let n=De(e).blocks.find(s=>s.id===String(t||"").toLowerCase());if(!n)return"";if(n.type==="link"||n.type==="image")return n.url||"";if(n.type==="social"){let s=n.items[parseInt(i,10)||0];return s&&s.url||""}return""}Ni.exports={BLOCK_TYPES:Ei,BUTTON_STYLES:zi,FONTS:Ze,SOCIAL_NETWORKS:Vt,DEFAULT_DESIGN:Ee,MAX_BLOCKS:50,escapeHtml:de,newBlockId:Ue,youtubeId:Ii,sanitizeContent:De,sanitizeBlock:Mi,sanitizeDesign:Qt,legacyToContent:Da,contentFromTemplate:Ra,contentEquals:_a,orderedBlocks:Bi,renderCss:Ri,renderBodyHtml:_i,renderPublicPage:Na,resolveBlockTarget:qa,fontStylesheetUrl:Di,socialIconSvg:Ui}});async function Re(e,t,i,a){let n=re();if(!n)throw me(),new Error("Please log in again.");let s=await fetch(t,{method:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+n},body:i!==void 0?JSON.stringify(i):void 0,...a||{}});if(s.status===401)throw me(),new Error("Your session expired. Please log in again.");if(s.status===413)throw new Error("Page is too large. Use smaller images.");let l=await s.json().catch(()=>({}));if(!s.ok){let r=new Error(l.error||"Request failed");throw r.status=s.status,r.data=l,r}return l}function Wa(){if(document.getElementById("hbe-editor-css"))return;let e=document.createElement("style");e.id="hbe-editor-css",e.textContent=Qa,document.head.appendChild(e)}function Ga(e){if(!ht[e]||Hi.has(e))return;Hi.add(e);let t=document.createElement("link");t.rel="stylesheet",t.href=Qi(e),document.head.appendChild(t)}function Oi(e){return new Promise((t,i)=>{let a=document.createElement("input");a.type="file",a.accept="image/png,image/jpeg,image/webp,image/gif",a.onchange=()=>{let n=a.files&&a.files[0];if(!n)return t(null);if(n.size>15*1024*1024)return i(new Error("Image is too large (max 15 MB)."));let s=new FileReader;s.onerror=()=>i(new Error("Could not read the image.")),s.onload=()=>{let l=new Image;l.onerror=()=>i(new Error("This file is not a supported image.")),l.onload=()=>{let r=Math.min(1,e/Math.max(l.width,l.height)),d=document.createElement("canvas");d.width=Math.max(1,Math.round(l.width*r)),d.height=Math.max(1,Math.round(l.height*r)),d.getContext("2d").drawImage(l,0,0,d.width,d.height);let u=d.toDataURL("image/webp",.82);if(/^data:image\/webp/.test(u)||(u=d.toDataURL("image/jpeg",.82)),u.length>380*1024&&(u=d.toDataURL("image/jpeg",.6)),u.length>380*1024)return i(new Error("Image is still too large after resizing. Try a smaller one."));t(u)},l.src=s.result},s.readAsDataURL(n)},a.click()})}function Ya(e){let t=Va();switch(e){case"link":return{id:t,type:e,label:"",url:"",pinned:!1};case"social":return{id:t,type:e,items:[{network:"instagram",url:""}],pinned:!1};case"header":return{id:t,type:e,text:"New section",pinned:!1};case"text":return{id:t,type:e,text:"",pinned:!1};case"image":return{id:t,type:e,src:"",url:"",alt:"",pinned:!1};case"youtube":return{id:t,type:e,url:"",pinned:!1};default:return null}}function Fi(e){switch(e.type){case"link":return{main:e.label||"Untitled link",sub:e.url||"Add a URL"};case"social":return{main:"Social icons",sub:(e.items||[]).map(i=>(et[i.network]||{}).label||i.network).join(", ")||"No icons yet"};case"header":return{main:e.text||"Header",sub:"Header"};case"text":return{main:(e.text||"Text").split(`
`)[0].slice(0,60),sub:"Text"};case"image":return{main:e.alt||"Image",sub:e.src?e.url||"Image":"Upload an image"};case"youtube":return{main:"YouTube video",sub:e.url||"Paste a YouTube link"};default:return{main:e.type,sub:""}}}function Gt(e,t){let i=String(e||"").trim();return i?Oa({type:"link",url:i}).url?"":t?"Enter a full link like https://example.com (or mailto: / tel:).":"Enter a full link like https://example.com":""}function Yt(){return je?je.flush():Promise.resolve()}async function Wi(e,t,i={}){Wa(),je&&je.dispose();let a=Array.isArray(i.themes)?i.themes:[],n=typeof i.onExit=="function"?i.onExit:()=>{};e.innerHTML='<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:60px 20px;color:#64748b;">Loading your page\u2026</div></div>';let s;try{s=(await Re("GET","/api/bios/"+encodeURIComponent(t))).page}catch(f){e.innerHTML=`<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:50px 20px;">
      <p style="color:#dc2626;font-weight:700;margin:0 0 14px;">${Y(f.message||"Could not open this page.")}</p>
      <button class="hbe-btn" id="hbeBackErr">\u2190 Back to Pages</button></div></div>`;let y=e.querySelector("#hbeBackErr");y&&(y.onclick=()=>n());return}let l=JSON.parse(JSON.stringify(s.draft));l.design={...ji,...l.design||{}};let r=s.status,d=!!s.hasUnpublishedChanges,h=s.blockClicks||{},u=s.url||`${window.location.origin}/m/${s.slug}`,x=i.initialTab==="design"?"design":"build",p=i.openBlockId||null,w=null,c=!1,m=Promise.resolve(),T="saved",z=!1,D=!1;e.innerHTML=`
    <div class="hbe" id="hbeRoot">
      <div class="hbe-top">
        <button class="hbe-btn small" id="hbeBack">\u2190 Pages</button>
        <div class="hbe-grow">
          <span class="hbe-url" title="${Y(u)}">${Y(u.replace(/^https?:\/\//,""))}</span>
          <div class="hbe-sub"><span id="hbeStatus"></span><span id="hbeSaveState"></span></div>
        </div>
        <button class="hbe-btn small" id="hbeCopy" title="Copy page link">\u{1F4CB} Copy link</button>
        <a class="hbe-btn small" id="hbeViewLive" href="${Y(u)}" target="_blank" rel="noopener">View live \u2197</a>
        <button class="hbe-btn small danger" id="hbeDiscard" title="Throw away unpublished changes">Discard changes</button>
        <button class="hbe-btn primary" id="hbePublish">Publish</button>
      </div>
      <div id="hbeShare"></div>
      <div class="hbe-mobile-toggle">
        <button class="hbe-tab active" data-mview="edit">\u270F\uFE0F Edit</button>
        <button class="hbe-tab" data-mview="preview">\u{1F4F1} Preview</button>
      </div>
      <div class="hbe-body">
        <div class="hbe-panel">
          <div class="hbe-tabs">
            <button class="hbe-tab" data-tab="build">Build</button>
            <button class="hbe-tab" data-tab="design">Design</button>
          </div>
          <div id="hbePanel"></div>
        </div>
        <div class="hbe-preview-col">
          <div class="hbe-phone"><div class="hbe-screen"><iframe id="hbeFrame" title="Page preview"></iframe></div></div>
          <div class="hbe-preview-note">Live preview \xB7 changes save automatically as a draft</div>
        </div>
      </div>
    </div>`;let q=e.querySelector("#hbeRoot"),Q=f=>q.querySelector(f),ie=f=>Array.from(q.querySelectorAll(f));function ae(){let f=Q("#hbeStatus");r==="draft"?f.innerHTML='<span class="hbe-pill draft">\u25CF Draft \xB7 not published yet</span>':d?f.innerHTML='<span class="hbe-pill changes">\u25CF Live \xB7 unpublished changes</span>':f.innerHTML='<span class="hbe-pill live">\u25CF Live</span>';let y=Q("#hbeSaveState");y.textContent=T==="saving"?"Saving\u2026":T==="error"?"\u26A0 Not saved \u2014 will retry":c?"Unsaved\u2026":"All changes saved",y.style.color=T==="error"?"#dc2626":"";let O=Q("#hbePublish");O.textContent=r==="draft"?"Publish page":"Publish changes",O.disabled=!(r==="draft"||d||c),Q("#hbeDiscard").style.display=r==="published"&&(d||c)?"":"none",Q("#hbeViewLive").style.display=r==="published"?"":"none",Q("#hbeShare").innerHTML=z?`<div class="hbe-share"><b>\u2705 Your page is live!</b><span style="flex:1;min-width:160px;overflow:hidden;text-overflow:ellipsis;">${Y(u)}</span>
         <button class="hbe-btn small" data-share="copy">\u{1F4CB} Copy</button>
         <a class="hbe-btn small" href="${Y(u)}" target="_blank" rel="noopener">Open \u2197</a>
         <button class="hbe-btn small" data-share="qr">\u25A6 QR Code</button>
         <button class="hbe-ibtn" data-share="close" title="Close">\u2715</button></div>`:""}let L=950*1024;function R(f){if(!c)return Promise.resolve();if(JSON.stringify(l).length>L)return T="error",ae(),b("Your page is too large to save. Remove an image or use smaller images."),Promise.resolve();c=!1,T="saving",ae();let y=JSON.parse(JSON.stringify(l));return Re("PUT","/api/bios/"+encodeURIComponent(s.slug)+"/draft",{content:y},f?{keepalive:!0}:void 0).then(O=>{d=!!O.hasUnpublishedChanges,T="saved",D||ae()}).catch(O=>{c=!0,T="error",D||(ae(),b(O.message||"Could not save your changes"),clearTimeout(w),w=setTimeout(X,4e3))})}function X(f){return clearTimeout(w),w=null,m=m.then(()=>R(f)),m}function F({blocks:f=!1,panel:y=!1}={}){c=!0,z=!1,A(),f&&B(),y&&ue(),ae(),clearTimeout(w),w=setTimeout(X,700)}function C(){return c?X():m}let $=()=>{c&&X(!0)};window.addEventListener("beforeunload",$);function k(){D=!0,window.removeEventListener("beforeunload",$),clearTimeout(w),je&&je.slug===s.slug&&(je=null)}je={slug:s.slug,flush:()=>C().then(k),dispose:k};let v=Q("#hbeFrame"),E=null,S="";function A(){if(!E)return;let f=l.design.font;f!==S&&(S=f,E.getElementById("hbFont").href=Qi(f)),E.getElementById("hbCss").textContent="html,body{margin:0;padding:0;min-height:100%;background:"+l.design.bgColor+";scrollbar-width:none}body::-webkit-scrollbar{display:none}"+Ha(l.design),E.getElementById("hbBody").innerHTML=ja(l,{mode:"preview",slug:s.slug})}v.addEventListener("load",()=>{E=v.contentDocument,E&&(E.addEventListener("click",f=>{f.target.closest&&f.target.closest("a")&&f.preventDefault()}),S="",A())}),v.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link id="hbFont" rel="stylesheet" href=""><style id="hbCss"></style></head><body><div id="hbBody"></div></body></html>';function I(f){return l.blocks.find(y=>y.id===f)}function N(f){switch(f.type){case"link":{let y=Gt(f.url,!0);return`
          <div class="hbe-field"><label>Button text</label><input type="text" maxlength="100" data-k="label" value="${Y(f.label)}" placeholder="e.g. Shop my store"></div>
          <div class="hbe-field"><label>Link URL</label><input type="url" data-k="url" value="${Y(f.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${Y(y)}</div></div>`}case"social":return`
          ${(f.items||[]).map((y,O)=>`
            <div class="hbe-social-row">
              <select data-k="network" data-i="${O}">
                ${Object.keys(et).map(W=>`<option value="${W}" ${W===y.network?"selected":""}>${Y(et[W].label)}</option>`).join("")}
              </select>
              <input type="url" data-k="itemUrl" data-i="${O}" value="${Y(y.url)}" placeholder="${Y((et[y.network]||{}).placeholder||"https://")}">
              <button class="hbe-ibtn del" data-act="removeItem" data-i="${O}" title="Remove">\u2715</button>
            </div>`).join("")}
          <button class="hbe-btn small" data-act="addItem" ${(f.items||[]).length>=12?"disabled":""}>+ Add icon</button>`;case"header":return`<div class="hbe-field"><label>Header text</label><input type="text" maxlength="80" data-k="text" value="${Y(f.text)}"></div>`;case"text":return`<div class="hbe-field"><label>Text</label><textarea maxlength="1000" data-k="text" placeholder="Tell visitors something about you\u2026">${Y(f.text)}</textarea></div>`;case"image":return`
          <div class="hbe-img-row" style="margin-top:12px;">
            ${f.src?`<img src="${Y(f.src)}" alt="">`:""}
            <button class="hbe-btn small" data-act="uploadImage">${f.src?"Replace image":"\u2B06 Upload image"}</button>
            ${f.src?'<button class="hbe-btn small danger" data-act="removeImage">Remove</button>':""}
          </div>
          <div class="hbe-field"><label>\u2026or image URL</label><input type="url" data-k="src" value="${Y(/^data:/.test(f.src)?"":f.src)}" placeholder="https://\u2026/photo.jpg"></div>
          <div class="hbe-field"><label>Link when tapped (optional)</label><input type="url" data-k="url" value="${Y(f.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${Y(Gt(f.url,!1))}</div></div>
          <div class="hbe-field"><label>Description (alt text)</label><input type="text" maxlength="140" data-k="alt" value="${Y(f.alt)}" placeholder="What is in the image?"></div>`;case"youtube":{let y=qi(f.url);return`<div class="hbe-field"><label>YouTube link</label><input type="url" data-k="url" value="${Y(f.url)}" placeholder="https://youtu.be/\u2026">
          <div class="${y?"hbe-ok":"hbe-warn"}" data-warn="yt">${f.url?y?"\u2713 Video found":"This does not look like a YouTube video link.":""}</div></div>`}default:return""}}function H(f){let y=ft[f.type]||{icon:"\u2022"},O=Fi(f),W=p===f.id,P=h[f.id];return`
      <div class="hbe-block ${W?"open":""}" data-bid="${Y(f.id)}" draggable="true">
        <div class="hbe-block-head" data-act="toggle">
          <span class="hbe-drag" title="Drag to reorder">\u22EE\u22EE</span>
          <span class="hbe-type">${y.icon}</span>
          <div class="hbe-summary" data-summary><span>${Y(O.main)}</span><small>${Y(O.sub)}</small></div>
          ${P?`<span class="hbe-clicks" title="Clicks on the live page">${P} click${P===1?"":"s"}</span>`:""}
          <button class="hbe-ibtn ${f.pinned?"on":""}" data-act="pin" title="${f.pinned?"Unpin":"Pin to top"}">\u{1F4CC}</button>
          <button class="hbe-ibtn" data-act="up" title="Move up">\u2191</button>
          <button class="hbe-ibtn" data-act="down" title="Move down">\u2193</button>
          <button class="hbe-ibtn del" data-act="delete" title="Delete">\u{1F5D1}</button>
        </div>
        ${W?`<div class="hbe-block-body">${N(f)}</div>`:""}
      </div>`}function B(){let f=Q("#hbeBlocks");f&&(f.innerHTML=l.blocks.length?l.blocks.map(H).join(""):'<div class="hbe-empty">Nothing here yet. Use <b>+ Add</b> to add links, social icons, images and more.</div>')}function Z(){let f=l.avatar?`<img src="${Y(l.avatar)}" alt="">`:"<span>\u2B06<br>Photo</span>";Q("#hbePanel").innerHTML=`
      <div class="hbe-section">
        <p class="hbe-h">Profile</p>
        <div class="hbe-profile">
          <div>
            <div class="hbe-avatar" data-act="uploadAvatar" title="Upload profile photo">${f}</div>
            ${l.avatar?'<div class="hbe-avatar-actions"><button class="hbe-btn small danger" data-act="removeAvatar">Remove</button></div>':""}
          </div>
          <div style="flex:1;min-width:0;">
            <div class="hbe-field"><label>Title</label><input type="text" maxlength="100" data-p="title" value="${Y(l.title)}" placeholder="Your name or brand"></div>
            <div class="hbe-field"><label>Bio</label><textarea maxlength="250" data-p="tagline" placeholder="A short description">${Y(l.tagline)}</textarea></div>
          </div>
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Content</p>
        <div class="hbe-add-wrap">
          <button class="hbe-add-btn" data-act="openAdd">+ Add</button>
          <div class="hbe-add-menu" id="hbeAddMenu" hidden>
            ${Object.keys(ft).map(y=>`
              <button data-add="${y}"><span class="ico">${ft[y].icon}</span><span><b>${ft[y].name}</b><small>${ft[y].desc}</small></span></button>`).join("")}
          </div>
        </div>
        <div class="hbe-blocks" id="hbeBlocks"></div>
      </div>`,B()}function he(){let f=l.design,y=(P,se)=>`
      <div class="hbe-color"><input type="color" data-d="${P}" value="${Y(f[P])}"><span>${se}</span>
        <input type="text" data-dhex="${P}" value="${Y(f[P])}" maxlength="7"></div>`,O=P=>`<span class="demo" style="border-radius:${{pill:"99px",rounded:"7px",square:"2px",outline:"99px",shadow:"6px"}[P]};background:${P==="outline"?"transparent":"#0b132b"};border:${P==="outline"?"2px solid #0b132b":"0"};${P==="shadow"?"box-shadow:0 3px 0 #0070f3;":""}"></span>`,W={pill:"Pill",rounded:"Rounded",square:"Square",outline:"Outline",shadow:"Hard shadow"};Object.keys(ht).forEach(Ga),Q("#hbePanel").innerHTML=`
      ${a.length?`
      <div class="hbe-section">
        <p class="hbe-h">Themes</p>
        <div class="hbe-themes">
          ${a.map(P=>`
            <button class="hbe-theme ${f.templateId===P.id?"active":""}" data-theme="${Y(P.id)}">
              <div class="sw" style="background:${Y(P.bgColor)};"><i style="background:${Y(P.btnBg)};"></i><i style="background:${Y(P.accent)};width:40%;"></i></div>
              ${Y(P.title)}
            </button>`).join("")}
        </div>
      </div>`:""}
      <div class="hbe-section">
        <p class="hbe-h">Colors</p>
        <div class="hbe-colors">
          ${y("bgColor","Background")}
          ${y("textColor","Text")}
          ${y("btnBg","Button")}
          ${y("btnColor","Button text")}
          ${y("accent","Accent")}
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Buttons</p>
        <div class="hbe-options">
          ${Fa.map(P=>`<button class="hbe-opt ${f.btnStyle===P?"active":""}" data-btnstyle="${P}">${O(P)}${W[P]}</button>`).join("")}
        </div>
      </div>
      <div class="hbe-section" style="margin-bottom:0;">
        <p class="hbe-h">Font</p>
        <div class="hbe-options">
          ${Object.keys(ht).map(P=>`<button class="hbe-opt ${f.font===P?"active":""}" data-font="${P}" style="font-family:${Y(ht[P].family)};font-size:14px;">Aa<br><small style="font-size:11px;">${Y(ht[P].label)}</small></button>`).join("")}
        </div>
      </div>`}function ue(){ie("[data-tab]").forEach(f=>f.classList.toggle("active",f.dataset.tab===x)),x==="design"?he():Z()}let G=Q("#hbePanel");G.addEventListener("input",f=>{let y=f.target;if(y.dataset.p)return l[y.dataset.p]=y.value,F();if(y.dataset.d){l.design[y.dataset.d]=y.value;let _=G.querySelector(`[data-dhex="${y.dataset.d}"]`);return _&&(_.value=y.value),l.design.templateId=null,G.querySelectorAll(".hbe-theme.active").forEach(te=>te.classList.remove("active")),F()}if(y.dataset.dhex){if(/^#[0-9a-fA-F]{6}$/.test(y.value)){l.design[y.dataset.dhex]=y.value.toLowerCase();let _=G.querySelector(`[data-d="${y.dataset.dhex}"]`);_&&(_.value=y.value.toLowerCase()),l.design.templateId=null,F()}return}let O=y.closest("[data-bid]");if(!O||!y.dataset.k)return;let W=I(O.dataset.bid);if(!W)return;let P=y.dataset.k;P==="itemUrl"?W.items[parseInt(y.dataset.i,10)].url=y.value:P==="network"?W.items[parseInt(y.dataset.i,10)].network=y.value:W[P]=y.value;let se=Fi(W),fe=O.querySelector("[data-summary]");fe&&(fe.innerHTML=`<span>${Y(se.main)}</span><small>${Y(se.sub)}</small>`);let Le=O.querySelector(`[data-warn="${P==="url"?"url":""}"]`);Le&&P==="url"&&W.type!=="youtube"&&(Le.textContent=Gt(W.url,W.type==="link"));let ye=O.querySelector('[data-warn="yt"]');if(ye&&W.type==="youtube"){let _=qi(W.url);ye.className=_?"hbe-ok":"hbe-warn",ye.textContent=W.url?_?"\u2713 Video found":"This does not look like a YouTube video link.":""}if(P==="network"){let _=O.querySelector(`[data-k="itemUrl"][data-i="${y.dataset.i}"]`);_&&(_.placeholder=(et[y.value]||{}).placeholder||"https://")}return F()}),G.addEventListener("click",async f=>{let y=f.target.closest("[data-add]");if(y){let U=Ya(y.dataset.add);if(!U)return;if(l.blocks.length>=50)return b("A page can have at most 50 items.");l.blocks.push(U),p=U.id,Q("#hbeAddMenu").hidden=!0,F({blocks:!0});let ge=G.querySelector(`[data-bid="${U.id}"]`);if(ge){ge.scrollIntoView({behavior:"smooth",block:"center"});let xe=ge.querySelector("input,textarea");xe&&setTimeout(()=>xe.focus(),250)}return}let O=f.target.closest("[data-theme]");if(O){let U=a.find(ge=>ge.id===O.dataset.theme);return U?(l.design={...l.design,templateId:U.id,bgColor:U.bgColor,textColor:U.textColor||"#ffffff",accent:U.accent,btnBg:U.btnBg,btnColor:U.btnColor,btnStyle:/0 4px 0 /.test(U.btnShadow||"")?"shadow":l.design.btnStyle},F({panel:!0})):void 0}let W=f.target.closest("[data-btnstyle]");if(W)return l.design.btnStyle=W.dataset.btnstyle,F({panel:!0});let P=f.target.closest("[data-font]");if(P)return l.design.font=P.dataset.font,F({panel:!0});let se=f.target.closest("[data-act]");if(!se){let U=Q("#hbeAddMenu");U&&!f.target.closest(".hbe-add-wrap")&&(U.hidden=!0);return}let fe=se.dataset.act;if(fe==="openAdd"){let U=Q("#hbeAddMenu");U.hidden=!U.hidden;return}if(fe==="uploadAvatar"){try{let U=await Oi(400);U&&(l.avatar=U,F({panel:!0}))}catch(U){b(U.message)}return}if(fe==="removeAvatar")return l.avatar="",F({panel:!0});let Le=se.closest("[data-bid]");if(!Le)return;let ye=Le.dataset.bid,_=l.blocks.findIndex(U=>U.id===ye),te=l.blocks[_];if(te)switch(fe){case"toggle":if(f.target.closest("button")&&f.target.closest("button")!==se)return;p=p===ye?null:ye,B();return;case"pin":return te.pinned=!te.pinned,b(te.pinned?"Pinned to the top of your page":"Unpinned"),F({blocks:!0});case"up":_>0&&(l.blocks.splice(_-1,0,l.blocks.splice(_,1)[0]),F({blocks:!0}));return;case"down":_<l.blocks.length-1&&(l.blocks.splice(_+1,0,l.blocks.splice(_,1)[0]),F({blocks:!0}));return;case"delete":return confirm("Delete this item from your page?")?(l.blocks.splice(_,1),F({blocks:!0})):void 0;case"addItem":{let U=new Set(te.items.map(xe=>xe.network)),ge=Object.keys(et).find(xe=>!U.has(xe))||"website";return te.items.push({network:ge,url:""}),F({blocks:!0})}case"removeItem":return te.items.splice(parseInt(se.dataset.i,10),1),F({blocks:!0});case"uploadImage":try{let U=await Oi(900);U&&(te.src=U,F({blocks:!0}))}catch(U){b(U.message)}return;case"removeImage":return te.src="",F({blocks:!0});default:}});let oe=null;G.addEventListener("dragstart",f=>{let y=f.target.closest&&f.target.closest("[data-bid]");if(!(!y||/INPUT|TEXTAREA|SELECT/.test(f.target.tagName))){oe=y.dataset.bid,y.classList.add("dragging"),f.dataTransfer.effectAllowed="move";try{f.dataTransfer.setData("text/plain",oe)}catch{}}}),G.addEventListener("dragover",f=>{if(!oe)return;let y=f.target.closest("[data-bid]");if(!y||y.dataset.bid===oe)return;f.preventDefault();let O=y.getBoundingClientRect(),W=f.clientY>O.top+O.height/2;G.querySelectorAll(".drop-before,.drop-after").forEach(P=>P.classList.remove("drop-before","drop-after")),y.classList.add(W?"drop-after":"drop-before")}),G.addEventListener("drop",f=>{if(!oe)return;let y=f.target.closest("[data-bid]");if(f.preventDefault(),y&&y.dataset.bid!==oe){let O=y.classList.contains("drop-after"),W=l.blocks.findIndex(fe=>fe.id===oe),P=l.blocks.splice(W,1)[0],se=l.blocks.findIndex(fe=>fe.id===y.dataset.bid);O&&(se+=1),l.blocks.splice(se,0,P),oe=null,F({blocks:!0})}}),G.addEventListener("dragend",()=>{oe=null,G.querySelectorAll(".dragging,.drop-before,.drop-after").forEach(f=>f.classList.remove("dragging","drop-before","drop-after"))}),ie("[data-tab]").forEach(f=>{f.onclick=()=>{x=f.dataset.tab,ue()}}),ie("[data-mview]").forEach(f=>{f.onclick=()=>{ie("[data-mview]").forEach(y=>y.classList.toggle("active",y===f)),q.classList.toggle("show-preview",f.dataset.mview==="preview")}}),Q("#hbeBack").onclick=async()=>{await C(),k(),n()},Q("#hbeCopy").onclick=()=>Ce(u),Q("#hbeShare").addEventListener("click",f=>{let y=f.target.closest("[data-share]");y&&(y.dataset.share==="copy"&&Ce(u),y.dataset.share==="qr"&&window.appShell&&C().then(()=>{k(),window.appShell.navigate("qr-detail",s.slug)}),y.dataset.share==="close"&&(z=!1,ae()))}),Q("#hbePublish").onclick=async()=>{let f=Q("#hbePublish");f.disabled=!0,f.textContent="Publishing\u2026";try{clearTimeout(w),await m,c=!1;let y=await Re("POST","/api/bios/"+encodeURIComponent(s.slug)+"/publish",{content:l});r="published",d=!1,T="saved",z=!0,y.page&&typeof i.onPublished=="function"&&i.onPublished(y.page),b("Published! Your page is live.")}catch(y){c=!0,b(y.message||"Could not publish your page")}ae()},Q("#hbeDiscard").onclick=async()=>{if(confirm("Discard all changes since the last publish?"))try{clearTimeout(w),await m,c=!1;let f=await Re("POST","/api/bios/"+encodeURIComponent(s.slug)+"/discard");l=JSON.parse(JSON.stringify(f.page.draft)),l.design={...ji,...l.design||{}},d=!1,p=null,ue(),A(),ae(),b("Changes discarded")}catch(f){b(f.message||"Could not discard changes")}},ue(),A(),ae()}var Vi,ja,Ha,Oa,et,ht,Fa,Va,Qi,qi,Y,ji,Qa,Hi,ft,je,Gi=we(()=>{Vi=bi(Wt());be();({renderBodyHtml:ja,renderCss:Ha,sanitizeBlock:Oa,SOCIAL_NETWORKS:et,FONTS:ht,BUTTON_STYLES:Fa,newBlockId:Va,fontStylesheetUrl:Qi,youtubeId:qi,escapeHtml:Y,DEFAULT_DESIGN:ji}=Vi.default);Qa=`
.hbe{--hbe-blue:#0070f3;--hbe-ink:#0b132b;--hbe-muted:#64748b;--hbe-line:#e2e8f0;--hbe-soft:#f8fafc;color:var(--hbe-ink);font-family:inherit}
.hbe *{box-sizing:border-box}
.hbe-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;background:#fff;border:1px solid var(--hbe-line);border-radius:16px;margin-bottom:16px;position:sticky;top:0;z-index:5;box-shadow:0 4px 18px rgba(15,23,42,.05)}
.hbe-top .hbe-grow{flex:1;min-width:180px;overflow:hidden}
.hbe-url{font-weight:700;font-size:14px;color:var(--hbe-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.hbe-sub{display:flex;align-items:center;gap:8px;margin-top:3px;font-size:12px;color:var(--hbe-muted);flex-wrap:wrap}
.hbe-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:99px;font-size:11.5px;font-weight:700}
.hbe-pill.live{background:#dcfce7;color:#15803d}.hbe-pill.draft{background:#fef3c7;color:#b45309}.hbe-pill.changes{background:#e0f2fe;color:#0369a1}
.hbe-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 16px;border-radius:99px;border:1px solid var(--hbe-line);background:#fff;color:var(--hbe-ink);font-weight:700;font-size:13px;cursor:pointer;text-decoration:none;white-space:nowrap;font-family:inherit}
.hbe-btn:hover{border-color:#cbd5e1;background:var(--hbe-soft)}
.hbe-btn.primary{background:var(--hbe-blue);border-color:var(--hbe-blue);color:#fff;box-shadow:0 4px 14px rgba(0,112,243,.25)}
.hbe-btn.primary:hover{background:#005fd1}
.hbe-btn[disabled]{opacity:.45;cursor:not-allowed;box-shadow:none}
.hbe-btn.small{padding:6px 12px;font-size:12px}
.hbe-btn.danger{color:#dc2626}
.hbe-body{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:22px;align-items:start}
.hbe-panel{background:#fff;border:1px solid var(--hbe-line);border-radius:16px;padding:18px;min-width:0}
.hbe-tabs{display:flex;gap:6px;background:var(--hbe-soft);padding:5px;border-radius:12px;margin-bottom:18px}
.hbe-tab{flex:1;padding:9px;border:0;border-radius:9px;background:transparent;font-weight:700;font-size:13.5px;color:var(--hbe-muted);cursor:pointer;font-family:inherit}
.hbe-tab.active{background:#fff;color:var(--hbe-blue);box-shadow:0 1px 4px rgba(15,23,42,.08)}
.hbe-section{margin-bottom:22px}
.hbe-h{font-size:12px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:var(--hbe-muted);margin:0 0 10px}
.hbe-field{margin-bottom:12px}
.hbe-field label{display:block;font-size:12.5px;font-weight:600;color:#475569;margin-bottom:5px}
.hbe input[type=text],.hbe input[type=url],.hbe textarea,.hbe select{width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;color:var(--hbe-ink);background:#fff;font-family:inherit;outline:none}
.hbe input:focus,.hbe textarea:focus,.hbe select:focus{border-color:var(--hbe-blue);box-shadow:0 0 0 3px rgba(0,112,243,.12)}
.hbe textarea{resize:vertical;min-height:70px}
.hbe-warn{font-size:12px;color:#b45309;margin-top:5px}
.hbe-ok{font-size:12px;color:#15803d;margin-top:5px}
.hbe-profile{display:flex;gap:16px;align-items:flex-start}
.hbe-avatar{width:76px;height:76px;border-radius:50%;flex-shrink:0;background:var(--hbe-soft);border:1px dashed #cbd5e1;display:grid;place-items:center;overflow:hidden;cursor:pointer;font-size:12px;color:var(--hbe-muted);text-align:center;position:relative}
.hbe-avatar img{width:100%;height:100%;object-fit:cover}
.hbe-avatar-actions{display:flex;gap:6px;margin-top:6px;justify-content:center}
.hbe-add-wrap{position:relative;margin:4px 0 14px}
.hbe-add-btn{width:100%;padding:12px;border-radius:12px;border:1.5px dashed #93c5fd;background:#eff6ff;color:var(--hbe-blue);font-weight:800;font-size:14px;cursor:pointer;font-family:inherit}
.hbe-add-menu{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--hbe-line);border-radius:14px;box-shadow:0 18px 40px rgba(15,23,42,.14);padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;z-index:10}
.hbe-add-menu button{display:flex;align-items:center;gap:10px;padding:11px;border:0;border-radius:10px;background:transparent;text-align:left;cursor:pointer;font-family:inherit}
.hbe-add-menu button:hover{background:var(--hbe-soft)}
.hbe-add-menu b{display:block;font-size:13.5px;color:var(--hbe-ink)}
.hbe-add-menu small{display:block;font-size:11.5px;color:var(--hbe-muted)}
.hbe-add-menu .ico{font-size:20px;width:28px;text-align:center}
.hbe-blocks{display:flex;flex-direction:column;gap:10px}
.hbe-block{border:1px solid var(--hbe-line);border-radius:14px;background:#fff;transition:box-shadow .15s ease,opacity .15s ease}
.hbe-block.open{border-color:#93c5fd;box-shadow:0 6px 20px rgba(0,112,243,.08)}
.hbe-block.dragging{opacity:.4}
.hbe-block.drop-before{box-shadow:0 -3px 0 var(--hbe-blue)}
.hbe-block.drop-after{box-shadow:0 3px 0 var(--hbe-blue)}
.hbe-block-head{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;user-select:none}
.hbe-drag{cursor:grab;color:#94a3b8;font-size:16px;letter-spacing:-3px;padding:0 4px}
.hbe-type{font-size:17px;width:24px;text-align:center}
.hbe-summary{flex:1;min-width:0;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hbe-summary small{display:block;font-weight:500;font-size:12px;color:var(--hbe-muted);overflow:hidden;text-overflow:ellipsis}
.hbe-ibtn{border:0;background:transparent;cursor:pointer;width:30px;height:30px;border-radius:8px;font-size:14px;color:var(--hbe-muted);display:inline-grid;place-items:center;font-family:inherit}
.hbe-ibtn:hover{background:var(--hbe-soft);color:var(--hbe-ink)}
.hbe-ibtn.on{color:var(--hbe-blue);background:#eff6ff}
.hbe-ibtn.del:hover{color:#dc2626;background:#fef2f2}
.hbe-block-body{padding:4px 14px 14px;border-top:1px solid var(--hbe-line)}
.hbe-block-body .hbe-field:first-child{margin-top:12px}
.hbe-clicks{font-size:11.5px;color:var(--hbe-muted);font-weight:600;white-space:nowrap}
.hbe-social-row{display:grid;grid-template-columns:130px 1fr 30px;gap:8px;margin-bottom:8px;align-items:center}
.hbe-img-row{display:flex;gap:10px;align-items:center;margin-bottom:10px}
.hbe-img-row img{width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--hbe-line)}
.hbe-empty{text-align:center;color:var(--hbe-muted);font-size:13.5px;padding:18px;border:1px dashed #cbd5e1;border-radius:14px}
.hbe-themes{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px}
.hbe-theme{border:2px solid var(--hbe-line);border-radius:12px;padding:10px 8px;cursor:pointer;text-align:center;font-size:11px;font-weight:700;background:#fff;font-family:inherit}
.hbe-theme.active{border-color:var(--hbe-blue);box-shadow:0 0 0 3px rgba(0,112,243,.15)}
.hbe-theme .sw{height:46px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;margin-bottom:6px}
.hbe-theme .sw i{display:block;width:62%;height:8px;border-radius:99px}
.hbe-colors{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hbe-color{display:flex;align-items:center;gap:8px;border:1px solid var(--hbe-line);border-radius:10px;padding:6px 8px}
.hbe-color input[type=color]{width:34px;height:30px;border:0;padding:0;background:none;cursor:pointer;flex-shrink:0}
.hbe-color span{font-size:12.5px;font-weight:600;color:#475569;flex:1}
.hbe-color input[type=text]{width:86px;padding:6px 8px;font-size:12.5px;font-family:ui-monospace,monospace}
.hbe-options{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
.hbe-opt{border:2px solid var(--hbe-line);border-radius:12px;padding:12px 8px;background:#fff;cursor:pointer;text-align:center;font-size:12.5px;font-weight:700;color:var(--hbe-ink);font-family:inherit}
.hbe-opt.active{border-color:var(--hbe-blue);color:var(--hbe-blue);box-shadow:0 0 0 3px rgba(0,112,243,.12)}
.hbe-opt .demo{display:block;margin:0 auto 7px;width:80%;height:22px;background:#0b132b}
.hbe-preview-col{position:sticky;top:96px}
.hbe-phone{width:330px;max-width:100%;margin:0 auto;border-radius:44px;padding:12px;background:#0b132b;box-shadow:0 24px 60px rgba(15,23,42,.25)}
.hbe-screen{height:640px;max-height:72vh;border-radius:34px;overflow:hidden;background:#fff}
.hbe-screen iframe{display:block;width:100%;height:100%;border:0}
.hbe-preview-note{text-align:center;font-size:12px;color:var(--hbe-muted);margin-top:10px}
.hbe-mobile-toggle{display:none}
.hbe-share{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:14px;padding:12px 14px;margin-bottom:16px;font-size:13.5px}
.hbe-share b{color:#15803d}
@media (max-width: 980px){
  .hbe-body{grid-template-columns:1fr}
  .hbe-mobile-toggle{display:flex;gap:6px;background:var(--hbe-soft);padding:5px;border-radius:12px;margin-bottom:14px}
  .hbe.show-preview .hbe-panel{display:none}
  .hbe:not(.show-preview) .hbe-preview-col{display:none}
  .hbe-preview-col{position:static}
  .hbe-top{position:static}
}
`;Hi=new Set;ft={link:{icon:"\u{1F517}",name:"Link",desc:"A button to any URL"},social:{icon:"\u{1F4AC}",name:"Social icons",desc:"Instagram, TikTok, WhatsApp\u2026"},header:{icon:"\u{1F520}",name:"Header",desc:"Section title"},text:{icon:"\u{1F4DD}",name:"Text",desc:"A short paragraph"},image:{icon:"\u{1F5BC}\uFE0F",name:"Image",desc:"Upload a photo or banner"},youtube:{icon:"\u25B6\uFE0F",name:"YouTube video",desc:"Embed a video"}};je=null});function Ji(e){V.mode==="list"&&gt(e,"list")}function gt(e,t,i){t==="edit"&&i?(V.mode="editor",V.slug=String(i)):t?V.mode=t==="catalog"&&!V.slug?"claim":t:i==="create"?(V.mode="claim",V.slug=null,V.goal=""):typeof i=="string"&&i.indexOf("edit:")===0?(V.mode="editor",V.slug=i.slice(5)):V.mode="list";function a(C){if(!C||typeof C!="string")return!1;let $=C.replace("#","").trim();if($.length<6)return!1;let k=parseInt($.substring(0,2),16),v=parseInt($.substring(2,4),16),E=parseInt($.substring(4,6),16);return(k*299+v*587+E*114)/1e3>140}function n(C){return C.textColor&&C.textColor!=="#ffffff"&&C.textColor!=="#fff"?!0:a(C.bgColor)}let s=tt(),l=window.location.origin,r=V.category||"All templates",d=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository (\u2605 18.4k)",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}];function h(C,$="currentColor"){switch(C){case"instagram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${$}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;case"mail":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${$}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;case"youtube":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${$}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${$}"></polygon></svg>`;case"x":return`<svg width="14" height="14" viewBox="0 0 24 24" fill="${$}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"spotify":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${$}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${$}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${$}"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${$}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"telegram":return`<svg width="15" height="15" viewBox="0 0 24 24" fill="${$}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${$}" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>`}}function u(C){switch(C.avatarType){case"hotel":return`<div style="width:52px;height:52px;border-radius:50%;background:#1e2536;border:2px solid #c5a059;display:grid;place-items:center;box-shadow:0 6px 18px rgba(197, 160, 89, 0.35);">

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

        </div>`}}function x(C){switch(C.cardType){case"hotel_sunset":return`<div style="width:100%;border-radius:12px;overflow:hidden;background:linear-gradient(180deg, #ea580c 0%, #7c2d12 40%, #0f172a 100%);padding:14px 12px;display:flex;flex-direction:column;justify-content:flex-end;height:100px;box-shadow:inset 0 0 30px rgba(0,0,0,0.5);">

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

        </div>`}}function p(C,$=!1,k={}){let v=$&&k.title!==void 0?k.title:C.title,E=$&&k.tagline!==void 0?k.tagline:C.tagline,S=$&&k.btn1!==void 0?k.btn1:C.btn1Text,A=$&&k.btn2!==void 0?k.btn2:C.btn2Text;return`

      <div class="template-phone-preview" style="background:${C.bgColor}; color:${C.textColor||"#ffffff"};">

        <div class="mini-notch" style="${n(C)?"background:rgba(0,0,0,0.18);":"background:rgba(0,0,0,0.45);"}"></div>

        ${u(C)}

        <div style="font-weight:800; font-size:16px; margin-top:8px; text-align:center; color:${C.textColor||"#ffffff"}; letter-spacing:-0.02em;" id="${$?"mockupTitle":""}">${v}</div>

        <div style="font-size:11px; color:${C.textColor?C.textColor+"aa":"#94a3b8"}; margin-top:3px; text-align:center; max-width:88%; line-height:1.3;" id="${$?"mockupTagline":""}">${E}</div>

        <div style="display:flex; gap:10px; align-items:center; margin:10px 0 12px; color:${C.textColor?C.textColor+"bb":"#cbd5e1"};">

          ${C.socials.map(I=>h(I,C.textColor?C.textColor+"cc":"#cbd5e1")).join("")}

        </div>

        <div style="display:flex; flex-direction:column; gap:7px; width:100%; margin-bottom:12px;">

          <div style="background:${C.btnBg}; color:${C.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${C.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${$?"mockupBtn1":""}">

            ${S}

          </div>

          <div style="background:${C.btnBg}; color:${C.btnColor}; font-weight:700; font-size:11px; padding:8px 12px; border-radius:8px; text-align:center; box-shadow:${C.btnShadow}; border:1px solid rgba(255,255,255,0.08);" id="${$?"mockupBtn2":""}">

            ${A}

          </div>

        </div>

        ${x(C)}

        <div style="margin-top:auto;padding-top:10px;font-size:9px;color:${C.textColor?C.textColor+"66":"#64748b"};">

          Powered by HEA Link

        </div>

      </div>

    `}let w=["Claim URL","Your goal","Template","Build & publish"];function c(C){return`
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px;">
        ${w.map(($,k)=>`
          <span style="display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font-size:12.5px;font-weight:700;
            background:${k===C?"#0070f3":k<C?"#e0f2fe":"#f1f5f9"};
            color:${k===C?"#ffffff":k<C?"#0369a1":"#64748b"};">
            <b style="display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;font-size:11px;background:${k===C?"rgba(255,255,255,.25)":"rgba(0,0,0,.06)"};">${k<C?"\u2713":k+1}</b>${$}
          </span>`).join("")}
      </div>`}function m(C,$,k){return`
      <div style="display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap;margin:0 0 16px;">
        ${k?`<button class="sso-btn" id="btnFlowBack" style="width:auto;padding:8px 16px;flex-shrink:0;">${k}</button>`:""}
        <div style="min-width:0;">
          <h2 style="margin:0 0 4px;font-size:22px;color:#0b132b;">${C}</h2>
          <p style="color:#64748b;font-size:14px;margin:0;">${$}</p>
        </div>
      </div>`}function T(){V.mode="list",V.slug=null,V.goal="",V.category=null,F()}function z(C,$={}){V.mode="editor",V.slug=C,Wi(e,C,{themes:d,...$,onExit:()=>{T(),Promise.resolve().then(()=>(be(),Kt)).then(k=>k.syncPagesFromServer()).then(()=>{V.mode==="list"&&F()}).catch(()=>{})},onPublished:k=>{let v=g.cachedBios.findIndex(S=>S&&S.slug===k.slug),E={...k,id:k.id||k._id||k.slug};v>=0&&(g.cachedBios[v]={...g.cachedBios[v],...E})}})}function D(){let C=g.appUser||{},$=(C.name||(C.email||"").split("@")[0]||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);return $.length>=3?$:""}function q(){let C=window.location.host||"healink.store";e.innerHTML=`
      ${m("Create a new page","First, claim the link people will use to visit your page.","\u2190 My Pages")}
      ${c(0)}
      <div style="max-width:620px;background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;padding:26px;box-shadow:0 10px 30px rgba(15,23,42,0.05);">
        <h3 style="margin:0 0 6px;font-size:18px;color:#0b132b;">Claim your page URL</h3>
        <p style="margin:0 0 18px;color:#64748b;font-size:13.5px;line-height:1.6;">Pick something short and easy to remember \u2014 like your name or brand. You can share it in your social bios, QR codes and anywhere else.</p>
        <label for="claimSlugInput" style="display:block;font-size:12.5px;font-weight:600;color:#475569;margin-bottom:6px;">Page URL</label>
        <div style="display:flex;align-items:stretch;border:1.5px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;" id="claimBox">
          <span style="display:flex;align-items:center;padding:0 12px;background:#f8fafc;color:#64748b;font-size:14px;font-weight:600;border-right:1px solid #e2e8f0;white-space:nowrap;">${K(C)}/m/</span>
          <input id="claimSlugInput" type="text" maxlength="60" autocomplete="off" spellcheck="false" value="${K(D())}" placeholder="your-name"
            style="flex:1;min-width:0;border:0;outline:none;padding:13px 12px;font-size:15px;font-weight:600;color:#0b132b;background:transparent;font-family:inherit;">
        </div>
        <div id="claimStatus" style="min-height:22px;font-size:13px;margin-top:8px;"></div>
        <button class="auth-submit-btn" id="btnClaimCreate" style="width:auto;margin:14px 0 0;padding:12px 28px;" disabled>Create your page</button>
      </div>
    `;let $=o("#claimSlugInput"),k=o("#claimStatus"),v=o("#btnClaimCreate"),E=null,S="",A=!1,I=(H,B)=>{k.innerHTML=H,k.style.color=B||"#64748b"},N=async()=>{let H=$.value.trim().toLowerCase();if(S=H,!H)return A=!1,v.disabled=!0,I("");I("Checking\u2026");try{let B=await Re("GET","/api/bios/check-slug?slug="+encodeURIComponent(H));return S!==H?void 0:(A=!!B.available,v.disabled=!A,I(A?`\u2713 <b>${K(window.location.host)}/m/${K(H)}</b> is available`:`\u2715 ${K(B.reason||"Not available")}`,A?"#15803d":"#dc2626"))}catch(B){return A=!1,v.disabled=!0,I(K(B.message),"#dc2626")}};$.oninput=()=>{let H=$.value.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9_-]/g,"");H!==$.value&&($.value=H),A=!1,v.disabled=!0,clearTimeout(E),E=setTimeout(N,350)},$.onkeydown=H=>{H.key==="Enter"&&A&&v.click()},$.value&&N(),setTimeout(()=>$.focus(),50),o("#btnFlowBack").onclick=T,v.onclick=async()=>{let H=$.value.trim().toLowerCase();v.disabled=!0,v.textContent="Creating\u2026";try{let B=await Re("POST","/api/bios/new",{slug:H});V.slug=B.page.slug,g.cachedBios.unshift({...B.page,id:B.page.id||B.page.slug}),V.mode="goal",F()}catch(B){if(v.textContent="Create your page",B.data&&B.data.code==="PLAN_LIMIT_REACHED"){b(B.message||"Page limit reached for your plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),v.disabled=!1;return}I("\u2715 "+K(B.message||"Could not create the page"),"#dc2626"),v.disabled=!1}}}function Q(){e.innerHTML=`
      ${m("What's the main goal of your page?","We'll show you the templates that fit best. Your page is saved as a draft.","\u2190 My Pages")}
      ${c(1)}
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;max-width:900px;">
        ${Yi.map($=>`
          <button class="goal-card" data-goal="${$.id}" style="text-align:left;padding:18px;border-radius:16px;border:2px solid ${V.goal===$.id?"#0070f3":"#e2e8f0"};background:${V.goal===$.id?"#eff6ff":"#ffffff"};cursor:pointer;font-family:inherit;">
            <div style="font-size:26px;margin-bottom:8px;">${$.icon}</div>
            <div style="font-weight:800;color:#0b132b;font-size:15px;margin-bottom:3px;">${$.title}</div>
            <div style="color:#64748b;font-size:12.5px;">${$.desc}</div>
          </button>`).join("")}
      </div>
      <div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap;">
        <button class="auth-submit-btn" id="btnGoalContinue" style="width:auto;margin:0;padding:12px 28px;" ${V.goal?"":"disabled"}>Continue</button>
        <button class="sso-btn" id="btnGoalSkip" style="width:auto;padding:10px 20px;">Skip</button>
      </div>
    `,o("#btnFlowBack").onclick=T,J(".goal-card").forEach($=>{$.onclick=()=>{V.goal=$.dataset.goal,Q()}});let C=()=>{let $=Yi.find(k=>k.id===V.goal);V.category=$?$.category:"All templates",r=V.category,V.mode="catalog",F()};o("#btnGoalContinue").onclick=C,o("#btnGoalSkip").onclick=()=>{V.goal="",C()}}async function ie(C){let $=V.slug,k=Jt.default.contentFromTemplate(C||null,$);try{C&&await Re("PUT","/api/bios/"+encodeURIComponent($)+"/draft",{content:k}),z($)}catch(v){b(v.message||"Could not apply the template")}}function ae(){let C=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],$=r==="All templates"?d:d.filter(k=>k.category===r);e.innerHTML=`
      ${m("Choose a template","Start with a design you like \u2014 you can change everything later \u2014 or start from scratch.","\u2190 Back")}
      ${c(2)}
      <div class="bio-cat-pills-bar" style="display:flex;gap:10px;overflow-x:auto;padding-bottom:12px;margin:0 0 20px;align-items:center;-webkit-overflow-scrolling:touch;scrollbar-width:none;">
        ${C.map(k=>`
          <button class="home-type-tab ${r===k?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${k}">
            ${k} ${k==="All templates"?`(${d.length})`:""}
          </button>`).join("")}
      </div>
      <div class="template-grid" id="templateGrid">
        <div class="template-card template-card-light" id="btnStartScratch" style="border:2px dashed #93c5fd;background:#f8fbff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:320px;padding:24px;cursor:pointer;">
          <div style="width:64px;height:64px;border-radius:50%;background:#e0f2fe;display:grid;place-items:center;font-size:30px;color:#0070f3;margin-bottom:14px;">\uFF0B</div>
          <h4 style="margin:0 0 6px;color:#0b132b;font-size:16px;font-weight:800;">Start from scratch</h4>
          <p style="font-size:12.5px;color:#64748b;line-height:1.5;margin:0 0 16px;">A clean page \u2014 add your own links, socials, images and videos.</p>
          <span class="auth-submit-btn" style="width:auto;margin:0;padding:10px 20px;font-size:13px;">Start blank \u2192</span>
        </div>
        ${$.map(k=>{let v=n(k),E=k.bgColor||(v?"#ffffff":"#0f172a"),S=v?`linear-gradient(180deg, ${k.bgColor} 0%, ${k.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${k.bgColor} 0%, ${k.cardBg||"#111827"} 100%)`,A=v?k.textColor||"#1e293b":"#ffffff",I=v?"#64748b":"#94a3b8",N=v?`${k.accent}14`:`${k.accent}1a`,H=v?`${k.accent}30`:`${k.accent}38`,B=v?`${k.accent}30`:`${k.accent}33`,Z=k.btnShadow&&k.btnShadow!=="none"?k.btnShadow:`0 4px 16px ${k.accent}35`;return`
          <div class="template-card ${v?"template-card-light":"template-card-dark"}" data-id="${k.id}" style="--tmpl-accent:${k.accent}; --tmpl-border:${B}; --tmpl-hover-shadow:${k.accent}38; --tmpl-footer-bg:${S}; --tmpl-card-bg:${E}; --tmpl-divider:${v?k.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${B}; background:${E}; box-shadow: 0 10px 28px ${k.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
            ${p(k,!1)}
            <div class="template-card-footer" style="background:${S} !important; border-top: 1px solid ${v?k.accent+"20":"rgba(255,255,255,0.08)"};">
              <div>
                <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${k.accent};background:${N};border:1px solid ${H};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${k.badge}</span>
                <h4 style="margin:4px 0 6px;color:${A};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${k.title}</h4>
                <p style="font-size:12px;color:${I};line-height:1.45;margin:0 0 14px;">${k.desc}</p>
              </div>
              <button class="auth-submit-btn btn-use-template" data-id="${k.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${k.btnBg};color:${k.btnColor};box-shadow:${Z};border:none;border-radius:9999px;cursor:pointer;">
                Use this template \u2192
              </button>
            </div>
          </div>`}).join("")}
      </div>
    `,o("#btnFlowBack").onclick=()=>{V.mode="goal",F()},J(".filter-cat-btn").forEach(k=>{k.onclick=()=>{r=k.dataset.cat,V.category=r,ae()}}),o("#btnStartScratch").onclick=()=>ie(null),J(".template-card[data-id]").forEach(k=>{k.onclick=()=>{let v=d.find(E=>E.id===k.dataset.id);v&&ie(v)}})}function L(C){return C.status==="draft"?'<span style="background:#fef3c7;color:#b45309;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Draft \xB7 not published</span>':C.hasUnpublishedChanges?'<span style="background:#e0f2fe;color:#0369a1;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Live \xB7 unpublished changes</span>':'<span style="background:#dcfce7;color:#15803d;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">\u25CF Live</span>'}function R(C){if(!C)return"Recently";let $=new Date(C);return isNaN($.getTime())?String(C):$.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}function X(){let C=`
      <div class="view-header">
        <div class="header-title-col">
          <div style="display:flex;align-items:center;gap:10px;">
            <h2>Bio Pages</h2>
            <span class="pro-chip nav-pro-badge" style="font-size:11px;padding:2px 8px;">PRO</span>
          </div>
          <p class="view-subtitle">Mobile-optimized bio landing pages, link collections, social channels, and product showcases.</p>
        </div>
        <div class="header-actions-col">
          <button class="header-primary-btn" id="btnCreatePage">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Create page
          </button>
        </div>
      </div>`,$=()=>{V.mode="claim",V.slug=null,V.goal="",F()};if(s.length===0){e.innerHTML=`${C}
        <div style="text-align:center;padding:50px 24px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:16px;max-width:560px;margin:32px auto;">
          <div style="font-size:36px;margin-bottom:12px;">\u{1F4F1}</div>
          <h3 style="color:#0070f3;font-size:18px;font-weight:800;margin:0 0 8px;">No bio pages created yet</h3>
          <p style="color:#64748b;font-size:14px;margin:0 0 20px;line-height:1.6;">Build one mobile page for all your links, social profiles, images, videos and offers \u2014 then share it everywhere.</p>
          <button class="auth-submit-btn" id="btnEmptyCreateBio" style="width:auto;margin:0 auto;padding:12px 28px;">+ Create your first page</button>
        </div>`,o("#btnCreatePage").onclick=$,o("#btnEmptyCreateBio").onclick=$;return}let k=s.filter(S=>S.status!=="draft").length;e.innerHTML=`${C}
      <div class="page-search-bar-row">
        <div class="dash-search-box" style="max-width:380px;">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" class="dash-search-input page-search-input" id="pageSearchInput" placeholder="Search bio pages by title or URL..." autocomplete="off">
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-left:auto;">
          <span class="page-count-badge">${s.length} page${s.length===1?"":"s"} \xB7 ${k} live</span>
          <button class="auth-submit-btn" id="btnCreatePageVisible" style="width:auto;margin:0;padding:10px 20px;font-size:13.5px;">+ Create page</button>
        </div>
      </div>
      <div id="pagesListContainer">
        ${s.map(S=>{let A=S.url||`${l}/m/${S.slug}`,I=S.design||{},N=I.bgColor||"#030712",H=I.accent||"#38bdf8",B=I.btnBg||"#0d172e",Z=S.status!=="draft";return`
          <div class="page-row-card" data-slug="${K(S.slug)}" data-title="${K((S.title||"").toLowerCase())}">
            <div class="page-row-main" style="cursor:pointer;" data-edit="${K(S.slug)}">
              <div class="page-wireframe-thumb" style="background:${K(N)};border-color:${K(H)}55;">
                <span style="display:block;width:18px;height:18px;border-radius:50%;background:${K(H)};margin:0 auto 5px;"></span>
                <div class="wireframe-bar" style="background:${K(B)};opacity:1;"></div>
                <div class="wireframe-bar" style="background:${K(B)};opacity:.8;"></div>
                <div class="wireframe-bar" style="background:${K(B)};opacity:.6;"></div>
              </div>
              <div class="page-row-info">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
                  <b style="font-size:15px;color:#0b132b;">${K(S.title||S.slug)}</b>
                  ${L(S)}
                </div>
                <h3 class="page-row-title" style="margin:0;">
                  ${Z?`<a href="${K(A)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${K(A.replace(/^https?:\/\//,""))} \u2197</a>`:`<span style="color:#94a3b8;">${K(A.replace(/^https?:\/\//,""))}</span>`}
                </h3>
                <div class="page-row-tagline">Created ${K(R(S.createdAt))}${S.publishedAt?" \xB7 Published "+K(R(S.publishedAt)):""}</div>
                <div class="page-row-stats">
                  <span>\u{1F441}\uFE0F <b>${S.views||0}</b> views</span>
                  <span>\u{1F3AF} <b>${S.engagements||0}</b> clicks</span>
                </div>
              </div>
            </div>
            <div class="page-row-actions">
              <button class="auth-submit-btn page-live-btn" data-edit="${K(S.slug)}" style="border:none;cursor:pointer;">\u270F\uFE0F Edit page</button>
              ${Z?`<a class="sso-btn" style="width:auto;padding:8px 14px;text-decoration:none;" href="${K(A)}" target="_blank" rel="noopener">View \u2197</a>`:""}
              <button class="topbar-icon-btn" title="Copy page link" data-copy="${K(A)}">\u{1F4CB}</button>
              ${Z?`<button class="topbar-icon-btn" title="Share QR" data-qr="${K(S.slug)}">\u25A6</button>`:""}
              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" data-delete="${K(S.slug)}">\u{1F5D1}\uFE0F</button>
            </div>
          </div>`}).join("")}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">\u2022 You've reached the end of your Pages \u2022</div>
    `;let v=o("#pageSearchInput");v&&(v.oninput=()=>{let S=v.value.toLowerCase().trim();J(".page-row-card").forEach(A=>{let I=!S||A.dataset.slug.includes(S)||A.dataset.title.includes(S);A.style.display=I?"flex":"none"})}),o("#btnCreatePage").onclick=$,o("#btnCreatePageVisible").onclick=$;let E=o("#pagesListContainer");E.onclick=S=>{let A=S.target.closest("[data-delete]");if(A)return window.appShell.deletePage(A.dataset.delete);let I=S.target.closest("[data-copy]");if(I)return window.appShell.copy(I.dataset.copy);let N=S.target.closest("[data-qr]");if(N)return window.appShell.navigate("qr-detail",N.dataset.qr);let H=S.target.closest("[data-edit]");if(H&&!S.target.closest("a"))return z(H.dataset.edit)}}function F(){switch(s=tt(),V.mode){case"claim":return q();case"goal":return V.slug?Q():q();case"catalog":return V.slug?ae():q();case"editor":return V.slug?z(V.slug):X();default:return V.mode="list",X()}}F()}async function Ki(e,t){let i=tt();if(!i.length)try{let{syncPagesFromServer:s}=await Promise.resolve().then(()=>(be(),Kt));await s(),i=tt()}catch{}if(!i.length){if(b("Create a Bio Page first, then add links to it."),window.appShell){try{history.replaceState(null,"","#pages")}catch{}window.appShell.navigate("pages","create")}return}let a=document.createElement("div");a.style.cssText="position:fixed;inset:0;background:rgba(11,19,43,.45);z-index:9999;display:grid;place-items:center;padding:16px;",a.innerHTML=`
    <div style="background:#fff;border-radius:18px;max-width:440px;width:100%;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.25);font-family:inherit;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <h3 style="margin:0;font-size:18px;color:#0b132b;">Add to a page</h3>
        <button data-close style="border:0;background:transparent;font-size:18px;cursor:pointer;color:#64748b;">\u2715</button>
      </div>
      <p style="margin:0 0 14px;color:#64748b;font-size:13px;line-height:1.5;">\u201C${K(t||e)}\u201D will be added as a button. Open the page and publish to make it live.</p>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow:auto;">
        ${i.map(s=>`
          <button data-page="${K(s.slug)}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;cursor:pointer;text-align:left;font-family:inherit;">
            <span><b style="color:#0b132b;font-size:14px;">${K(s.title||s.slug)}</b><br><small style="color:#64748b;">/m/${K(s.slug)}</small></span>
            <span style="color:#0070f3;font-weight:700;font-size:13px;">Add</span>
          </button>`).join("")}
      </div>
    </div>`;let n=()=>a.remove();a.onclick=async s=>{if(s.target===a||s.target.closest("[data-close]"))return n();let l=s.target.closest("[data-page]");if(l){l.disabled=!0;try{await Re("POST","/api/bios/"+encodeURIComponent(l.dataset.page)+"/blocks",{type:"link",label:t||e,url:e}),n(),b("Added! Open the page and click \u201CPublish changes\u201D to make it live.")}catch(r){l.disabled=!1,b(r.message||"Could not add the link")}}},(document.querySelector("main")||document.body).appendChild(a)}var Jt,K,V,Yi,At=we(()=>{be();Jt=bi(Wt());Gi();K=Jt.default.escapeHtml,V={mode:"list",slug:null,goal:"",category:null},Yi=[{id:"audience",icon:"\u{1F4E3}",title:"Grow my audience",desc:"Creators, artists and influencers",category:"Creator & Music"},{id:"sell",icon:"\u{1F6CD}\uFE0F",title:"Sell products",desc:"Shops, brands and ecommerce",category:"Retail & Ecommerce"},{id:"business",icon:"\u{1F3E2}",title:"Promote my business",desc:"Services, hotels, agencies",category:"Business & Hospitality"},{id:"food",icon:"\u{1F37D}\uFE0F",title:"Restaurant or caf\xE9",desc:"Menus, orders and bookings",category:"Food & Drink"},{id:"fitness",icon:"\u{1F4AA}",title:"Health & fitness",desc:"Coaches, gyms and wellness",category:"Health & Fitness"},{id:"tech",icon:"\u{1F4BB}",title:"Tech or product launch",desc:"Apps, startups and Web3",category:"Tech & Web3"},{id:"other",icon:"\u2728",title:"Something else",desc:"Show me all templates",category:"All templates"}]});function Ja(){if(document.getElementById(Xi))return;let e=document.createElement("style");e.id=Xi,e.textContent=`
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
  `,document.head.appendChild(e)}function _e(e,t,i=""){return`<span class="hea-skel" role="img" aria-label="Loading" style="width:${e};height:${t};${i}"></span>`}function Et(e){return Array.from({length:e},()=>`
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        ${_e("40%","14px")}
        ${_e("15%","14px")}
      </div>
      ${_e("100%","6px","display:block;border-radius:99px;")}
    </div>
  `).join("")}function Ka(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function zt(e){return Math.min(Math.max(Number(e)||0,0),100)}function ze(e){return Number(e||0).toLocaleString()}function Xa(e){return{totalClicks:e.reduce((t,i)=>{let a=typeof i.clicks=="number"?i.clicks:Array.isArray(i.clicks)?i.clicks.length:0;return t+a},0),totalScans:e.reduce((t,i)=>{let a=typeof i.scans=="number"?i.scans:parseInt(i.scans,10)||0;return t+a},0)}}function Zi(e){return!Array.isArray(e)||e.length===0?`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4CA}</div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `:e.map(t=>{let i=zt(t.percent);return`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">${Ka(t.name||"Direct")}</span>
          <span style="color:#0070f3;font-weight:700;">${i}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${ze(t.count)})</span></span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${i}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
        </div>
      </div>
    `}).join("")}function ea(e){let t=[{label:"Mobile (iOS &amp; Android)",value:zt(e?.mobile),color:"#059669"},{label:"Desktop (Windows &amp; Mac)",value:zt(e?.desktop),color:"#0070f3"},{label:"Tablet",value:zt(e?.tablet),color:"#8b5cf6"}];return t.some(i=>i.value>0)?t.map(i=>`
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
        <span style="color:#0b132b;font-weight:600;">${i.label}</span>
        <span style="color:${i.color};font-weight:700;">${i.value}%</span>
      </div>
      <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
        <div style="width:${i.value}%;height:100%;background:${i.color};border-radius:99px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `).join(""):`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="font-size:24px;margin-bottom:6px;">\u{1F4F1}</div>
        <b>No device data yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Visitor device classifications (Mobile, Desktop, Tablet) will automatically render here as clicks arrive.</p>
      </div>
    `}function ta(e){return`
    <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
      <b>Couldn't load ${e}</b>
      <p style="margin:4px 0 10px;font-size:12px;color:#94a3b8;">Check your connection and try again.</p>
      <button type="button" data-analytics-retry style="padding:6px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:12px;font-weight:700;cursor:pointer;">
        Retry
      </button>
    </div>
  `}async function ia(e){Ja();let t=e._analyticsRenderId=(e._analyticsRenderId||0)+1,i=()=>e._analyticsRenderId===t,a=ke(),n=Xa(a),s=JSON.parse(localStorage.getItem("hea_session")||"{}"),l=!!(s&&s.token),r={totalClicks:n.totalClicks,totalScans:n.totalScans,uniqueVisitors:0},d=!l,h=!1;e.innerHTML=`
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" aria-live="polite" style="font-size:11.5px;color:#64748b;font-weight:500;">${l?"\xB7 Loading live data\u2026":"\xB7 Updated just now"}</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span>\u{1F4E5}</span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div class="analytics-kpi-grid" id="analyticsKpiGrid" aria-busy="${l}" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${ze(a.length)}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;">\u{1F7E2} Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;min-height:40px;" id="analyticsLiveClicks">
          ${l?_e("110px","34px"):ze(r.totalClicks)}
        </div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b id="analyticsUniqueVisitors">${l?_e("36px","12px"):"0"}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;min-height:40px;" id="analyticsTotalScans">
          ${l?_e("90px","34px"):ze(r.totalScans)}
        </div>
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
        <div id="analyticsChannels" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${l?Et(4):Zi([])}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div id="analyticsDevices" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${l?Et(3):ea(null)}
        </div>
      </div>
    </div>
  `;let u=z=>e.querySelector("#"+z),x=(z,D)=>{let q=u(z);q&&(q.innerHTML=D)},p=(z,D)=>{let q=u(z);q&&(q.textContent=D)};function w(){x("analyticsLiveClicks",_e("110px","34px")),x("analyticsUniqueVisitors",_e("36px","12px")),x("analyticsTotalScans",_e("90px","34px")),x("analyticsChannels",Et(4)),x("analyticsDevices",Et(3)),p("analyticsLastUpdated","\xB7 Loading live data\u2026"),u("analyticsKpiGrid")?.setAttribute("aria-busy","true")}async function c(){if(!h){h=!0;try{let z=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+s.token}});if(!i())return;if(!z.ok)throw new Error("HTTP "+z.status);let D=await z.json();if(!i())return;D.totalClicks!==void 0&&(r.totalClicks=D.totalClicks),D.totalScans!==void 0&&(r.totalScans=D.totalScans),D.uniqueVisitors!==void 0&&(r.uniqueVisitors=D.uniqueVisitors),p("analyticsLiveClicks",ze(r.totalClicks)),p("analyticsUniqueVisitors",ze(r.uniqueVisitors)),p("analyticsTotalScans",ze(r.totalScans)),x("analyticsChannels",Zi(D.topReferrers)),x("analyticsDevices",ea(D.deviceBreakdown)),p("analyticsLastUpdated","\xB7 Updated just now"),d=!0}catch{if(!i())return;p("analyticsLiveClicks",ze(n.totalClicks)),p("analyticsUniqueVisitors","\u2014"),p("analyticsTotalScans",ze(n.totalScans)),x("analyticsChannels",ta("traffic channels")),x("analyticsDevices",ta("device data")),p("analyticsLastUpdated","\xB7 Couldn't load live data"),e.querySelectorAll("[data-analytics-retry]").forEach(D=>{D.onclick=()=>{w(),c()}})}finally{h=!1,i()&&u("analyticsKpiGrid")?.setAttribute("aria-busy","false")}}}if(window.EventSource&&l){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let z=new EventSource("/api/analytics/stream?token="+encodeURIComponent(s.token));window._analyticsEventSource=z,z.addEventListener("click",()=>{!d||!i()||(r.totalClicks+=1,p("analyticsLiveClicks",ze(r.totalClicks)),p("analyticsLastUpdated","\xB7 Click recorded just now!"))})}catch{}}let m=o("#btnExportCSV");m&&(m.onclick=bt);let T=o("#btnAIAnalyze");T&&(T.onclick=()=>{let z=o("#appAssistDrawer");z&&(z.hidden=!1);let D=o("#drawerChatInput");D&&(D.value=`Analyze my click analytics: I have ${a.length} links and ${r.totalClicks} total clicks. How can I increase conversion?`,o("#drawerChatForm")?.dispatchEvent(new Event("submit")))}),l&&await c()}var Xi,aa=we(()=>{be();Ie();Xi="hea-skeleton-style"});function ei(e){let t=o("#appAssistDrawer"),i=o("#drawerAiContent"),a=o("#drawerSettingsContent"),n=o("#drawerChatForm"),s=o("#drawerTitle"),l=o("#drawerCloseBtn"),r=o(".drawer-drag-handle");if(r&&t&&!r._bound){r._bound=!0;let d=0;r.addEventListener("touchstart",h=>{d=h.touches[0].clientY},{passive:!0}),r.addEventListener("touchmove",h=>{h.touches[0].clientY-d>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(i&&(i.hidden=!0),n&&(n.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(i&&(i.hidden=!0),n&&(n.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(i&&(i.hidden=!1),n&&(n.style.display=""),a&&(a.hidden=!0),s&&(s.innerHTML="<span>\u2728</span> HEA Assist"),l&&(l.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function mt(e){let t=!e||e==="auto"?(navigator.language||"en").split("-")[0]:e;document.documentElement.lang=t,document.documentElement.dir=eo.has(t)?"rtl":"ltr";try{localStorage.setItem("hea_language",e||"auto")}catch{}}async function le(e,t,i){let a=re();if(!a)return me(),{ok:!1,status:401,data:{}};let n={Authorization:"Bearer "+a};i!==void 0&&(n["Content-Type"]="application/json");let s;try{s=await fetch(t,{method:e,headers:n,body:i!==void 0?JSON.stringify(i):void 0})}catch{return{ok:!1,status:0,data:{error:"Unable to reach the server. Check your connection."}}}let l=await s.json().catch(()=>({}));return s.status===401&&!t.startsWith("/api/auth/change-password")&&(b("Your session ended. Please log in again."),setTimeout(me,900)),{ok:s.ok,status:s.status,data:l}}function at(e,t){try{let i=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),n={...i?JSON.parse(i):{},...t||{},isVerified:!0};e&&(n.token=e,localStorage.setItem("hea_token",e),sessionStorage.setItem("hea_token",e)),localStorage.setItem("hea_session",JSON.stringify(n)),sessionStorage.setItem("hea_session",JSON.stringify(n))}catch{}if(t){t.name&&(g.appUser.name=t.name),t.email&&(g.appUser.email=t.email);let i=o("#sidebarUserName");i&&t.name&&(i.textContent=t.name);let a=o("#topbarAvatar");a&&t.name&&(a.textContent=t.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase())}}function We(e,t=!1){if(!e)return"\u2014";let i=new Date(e);return isNaN(i)?"\u2014":t?i.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function na(e){if(!e)return"";let t=Math.max(0,Math.round((Date.now()-new Date(e).getTime())/1e3));return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} days ago`}function ee(e,t,i){e&&(t?(e.dataset.label=e.textContent,e.textContent=i||"Saving\u2026",e.disabled=!0):(e.textContent=e.dataset.label||e.textContent,e.disabled=!1))}function ti(e,t){let i=URL.createObjectURL(e),a=document.createElement("a");a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}function io(){return`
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
              <input type="text" id="setDisplayName" maxlength="80" value="${j(g.appUser.name||"")}" style="${He}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${ce}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(sa).map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}
              </select>
            </div>
            <button type="button" class="sso-btn" id="btnSaveLanguage" style="width:auto;padding:8px 18px;margin-bottom:12px;">Update language</button>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSecurity" class="settings-content-section">
            <h3 style="${$e}">Security &amp; authentication</h3>
            <div id="setPasswordBlock"></div>
            <div class="settings-section-divider"></div>
            <h3 style="${$e}">Two-factor authentication</h3>
            <p style="${it}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${ce}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${$e}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${it}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${ce}">Loading sessions\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${$e}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${ce}">Loading\u2026</div></div>
            <div class="settings-section-divider"></div>
            <h3 style="${$e}">Email notifications</h3>
            <div id="setMailWarning"></div>
            <div id="setEmailPrefs"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAccountDetails" class="settings-content-section">
            <h3 style="${$e}">Account details</h3>
            <div id="setAccountDetails" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionBilling" class="settings-content-section">
            <h3 style="${$e}">Plan &amp; usage</h3>
            <div id="setBillingBlock"><div style="${ce}">Loading usage\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${$e}">Users &amp; team</h3>
            <p style="${it}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${ce}">Loading workspaces\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${$e}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;">\u{1F4E5} Export CSV</button>
            </div>
            <p style="${it}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${ve}"><div style="${ce}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${$e}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${$e}">Download your data (SAR)</h3>
            <p style="${it}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, analytics, sessions and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${$e}color:#b91c1c;">Delete account</h3>
            <p style="${it}">Permanently deletes your account and every link, QR code, bio page and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>
            </div>
          </div>
        </div>
      </div>
    </div>`}function ao(){let e=o("#setPlanPill"),t=M.overview;if(!e||!t)return;let i=t.entitlements.planKey==="free"&&!t.user.isAdmin;e.innerHTML=t.user.isAdmin?"<span>\u{1F6E1}\uFE0F</span> Admin \xB7 Unlimited":`<span>${i?"\u{1F331}":"\u{1F451}"}</span> ${j(t.entitlements.name)} plan`,e.style.background=i?"rgba(100,116,139,0.1)":"rgba(245,158,11,0.1)",e.style.color=i?"#475569":"#b45309"}function oo(){let e=M.overview;if(!e)return;let t=o("#setDisplayName");t&&document.activeElement!==t&&(t.value=e.user.name||"");let i=o("#setLanguage");i&&document.activeElement!==i&&(i.value=e.user.language||"auto")}function no(){let e=o("#setPasswordBlock"),t=M.overview;if(!e||!t||e.dataset.rendered===String(t.user.hasPassword))return;if(e.dataset.rendered=String(t.user.hasPassword),!t.user.hasPassword){let a=t.user.authProviders.filter(n=>n!=="password").map(n=>n[0].toUpperCase()+n.slice(1)).join(" / ")||"social sign-in";e.innerHTML=`<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${ve}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${j(a)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${j(t.user.email)}.</div>`;return}let i=t.security.passwordChangedAt?`Last changed ${We(t.security.passwordChangedAt)}.`:"";e.innerHTML=`
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${i}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${He}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${He}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${He}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`,o("#btnUpdatePass").onclick=go}function ii(){let e=o("#set2faBlock"),t=M.overview;if(!(!e||!t)&&!(e.dataset.mode==="setup"||e.dataset.mode==="codes"))if(t.security.twoFactorEnabled){let i=t.security.recoveryCodesRemaining;e.dataset.mode="on",e.innerHTML=`
      <div style="${ve}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">\u2713 Two-factor authentication is on</div>
          <div style="${ce}">${i} of 8 recovery codes left${i<=2?' \u2014 <b style="color:#b45309;">generate new ones soon</b>':""}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${t.user.hasPassword?"":"hidden"}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${Pt}padding:9px 16px;">Turn off 2FA</button>
      </div>`,o("#btn2faNewCodes").onclick=mo,o("#btn2faDisable").onclick=vo}else e.dataset.mode="off",e.innerHTML=`
      <div style="${ve}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${ce}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`,o("#btn2faSetup").onclick=bo}function so(){let e=o("#setSessionsList");if(!e)return;if(!M.sessions.length){e.innerHTML=`<div style="${ce}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;return}let t=d=>d==="mobile"?"\u{1F4F1}":d==="tablet"?"\u{1F4F2}":"\u{1F4BB}",i={signed_out:"Signed out",revoked_by_user:"Signed out from Settings",signed_out_elsewhere:"Signed out from another device",password_changed:"Ended by password change",password_reset:"Ended by password reset",email_changed:"Ended by email change"},a=M.sessions.filter(d=>!d.revokedAt),n=M.sessions.filter(d=>d.revokedAt).slice(0,5),s=d=>{let h=[d.city,d.country].filter(Boolean).join(", ")||"Location unknown",u=d.revokedAt?`<span style="font-size:12px;color:#94a3b8;">${j(i[d.revokedReason]||"Ended")} \xB7 ${na(d.revokedAt)}</span>`:d.current?'<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>':`<button type="button" class="btn-revoke-session" data-sid="${j(d.sid)}" style="${Pt}">Sign out</button>`;return`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${d.revokedAt?"opacity:.6;":""}">
      <div style="display:flex;gap:10px;align-items:center;min-width:0;flex:1 1 200px;">
        <div style="font-size:20px;flex-shrink:0;">${t(d.deviceType)}</div>
        <div style="min-width:0;"><div style="font-weight:700;color:#0b132b;font-size:14px;word-break:break-word;">${j(d.browser||"Browser")} on ${j(d.os||"Unknown OS")}</div>
          <div style="font-size:12px;color:#64748b;word-break:break-word;">${j(h)} \xB7 signed in ${We(d.createdAt,!0)} via ${j((d.method||"password").replace("_"," "))}${d.revokedAt?"":` \xB7 active ${na(d.lastSeenAt)}`}</div></div>
      </div>${u}</div>`};e.innerHTML=a.map(s).join("")+(n.length?`<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${n.map(s).join("")}`:""),e.querySelectorAll(".btn-revoke-session").forEach(d=>d.onclick=()=>yo(d.dataset.sid,d));let l=a.filter(d=>!d.current).length,r=o("#btnRevokeOthers");r&&(r.disabled=l===0)}function ro(){let e=o("#setEmailBlock"),t=M.overview;if(!e||!t||e.dataset.mode==="editing")return;let i=t.user,a=t.security.twoFactorEnabled,n=`
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td data-label="Email"><b style="word-break:break-all;">${j(i.email)}</b></td><td data-label="Status"><span style="color:#10b981;font-size:13px;font-weight:700;">${i.isVerified?"\u2713 Verified":"Unverified"}</span></td><td data-label="Use" style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;i.pendingEmail?n+=`<div style="${ve}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${j(i.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`:n+=`<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${ve}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${He}"></div>
        ${i.hasPassword?`<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${He}"></div>`:""}
        ${a?'<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
        <div style="${ce}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`,e.innerHTML=n,o("#btnStartEmail")&&(o("#btnStartEmail").onclick=()=>{o("#setEmailForm").hidden=!1,o("#btnStartEmail").hidden=!0,e.dataset.mode="editing"}),o("#btnSendEmailCode")&&(o("#btnSendEmailCode").onclick=wo),o("#btnConfirmEmail")&&(o("#btnConfirmEmail").onclick=ko),o("#btnCancelEmail")&&(o("#btnCancelEmail").onclick=So)}function lo(){let e=o("#setEmailPrefs"),t=M.overview;if(!e||!t)return;let i=o("#setMailWarning");i&&(i.innerHTML=t.emailServiceConfigured?"":`<div style="${ve}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;">\u26A0\uFE0F Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`);let a=t.user.emailPreferences,n=[["securityAlerts","Security alerts","New sign-ins, password, email and 2FA changes. Strongly recommended."],["linkMilestones","Link milestones","Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks."],["productUpdates","Product updates","Occasional news about new HEA Link features."]];e.innerHTML=n.map(([s,l,r])=>`
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${s}" ${a[s]?"checked":""} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${l}</span><br><span style="font-size:12px;color:#64748b;">${r}</span></span>
      </label>`).join(""),e.querySelectorAll(".set-pref").forEach(s=>s.onchange=()=>Co(s))}function ra(){let e=o("#setAccountDetails"),t=M.overview;if(!e||!t)return;let i=t.user,a=(i.authProviders.length?i.authProviders:["password"]).map(s=>s[0].toUpperCase()+s.slice(1)).join(", "),n=(s,l,r="#0b132b")=>`<div style="${ve}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${s}</div><div style="font-size:14px;font-weight:700;color:${r};margin-top:4px;word-break:break-all;">${l}</div></div>`;e.innerHTML=[n("Account ID",j(i.id||"\u2014")),n("Member since",We(i.createdAt)),n("Sign-in methods",j(a)),n("Plan",j(i.isAdmin?"Admin (Unlimited)":t.entitlements.name),"#0070f3"),n("Account status",i.isVerified?"Active \xB7 email verified":"Email not verified",i.isVerified?"#10b981":"#b45309"),n("Workspaces",String(t.usage.workspaces))].join("")}function co(){let e=o("#setBillingBlock"),t=M.overview;if(!e||!t)return;let i=t.entitlements,a=t.user.isAdmin||oa.indexOf(i.planKey)>=oa.length-1,n=i.priceMonthly?`$${(i.priceMonthly/100).toFixed(2)}/month`:"Free",s=(l,r)=>{let d=t.usage[l]||0,h=i[l],u=t.user.isAdmin||h===null||h===void 0||h<0||h>=1e6,x=u||h===0?0:Math.min(100,Math.round(d/h*100)),p=x>=90?"#dc2626":x>=70?"#f59e0b":"#0070f3",w=u?`${d.toLocaleString()} \xB7 unlimited`:h===0?'<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>':`${d.toLocaleString()} / ${h.toLocaleString()}`;return`<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${r}</span><span style="font-weight:700;">${w}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${u?0:x}%;background:${p};"></div></div></div>`};e.innerHTML=`
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${j(t.user.isAdmin?"Admin (Unlimited)":i.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${j(n)}${t.user.subscriptionDate?` \xB7 since ${We(t.user.subscriptionDate)}`:""} \xB7 ${t.usage.clicksThisMonth.toLocaleString()} clicks this month \xB7 analytics kept ${i.analyticsRetentionDays} days</div></div>
      ${a?"":'<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${to.map(([l,r])=>s(l,r)).join("")}
    <div style="${ce}">Usage updates live. Limits come from your plan.</div>`,o("#btnUpgradePlan")&&(o("#btnUpgradePlan").onclick=()=>typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}function po(){let e=o("#setSsoBlock"),t=M.overview;if(!e||!t)return;let i=!!t.entitlements.sso||t.user.isAdmin;e.innerHTML=`
    <div style="${ve}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${ce}">${i?"Included in your plan. SSO is connected by our team \u2014 email us your IdP metadata to set it up.":`Not included in the ${j(t.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(i?"Set up SAML SSO":"Enterprise SSO enquiry")}&body=${encodeURIComponent("Account: "+t.user.email)}">${i?"Request setup":"Contact sales"}</a>
    </div>
    <div style="${ve}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${ce}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`}function la(){let e=o("#setTeamBlock");if(!e||!M.overview)return;let t=M.overview;if(!M.workspaces.length){let r=t.user.isAdmin?"unlimited":t.entitlements.seats;e.innerHTML=`
      <div style="${ve}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${j(t.user.name||t.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${j(t.user.email)} \xB7 personal account</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;"><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;">Create workspace</button></div>
      <div style="${ce}">Your ${j(t.user.isAdmin?"admin":t.entitlements.name)} plan includes ${r} seat${r===1?"":"s"} per workspace${r===1?' \u2014 <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates':""}.</div>`,o("#btnCreateWs")&&(o("#btnCreateWs").onclick=$o),o("#lnkTeamUpgrade")&&(o("#lnkTeamUpgrade").onclick=d=>{d.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")});return}let i=M.workspaces.find(r=>String(r._id||r.id)===String(M.wsId))||M.workspaces[0],a=i.userRole||(t.user.isAdmin?"owner":"viewer"),n=a==="owner"||a==="admin"||t.user.isAdmin,s=M.wsDetail||{members:[],pendingInvites:[],seatUsage:null},l=r=>!n||r.role==="owner"||r.userEmail===t.user.email?`<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${j(r.role)}</span>`:`<select class="settings-select set-role" data-uid="${j(String(r.userId))}" style="max-width:120px;padding:4px 8px;">${["admin","editor","viewer"].map(d=>`<option value="${d}" ${r.role===d?"selected":""}>${d[0].toUpperCase()+d.slice(1)}</option>`).join("")}</select>`;e.innerHTML=`
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${M.workspaces.map(r=>`<option value="${j(String(r._id||r.id))}" ${String(r._id||r.id)===String(i._id||i.id)?"selected":""}>${j(r.name)}</option>`).join("")}</select>
      ${s.seatUsage?`<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${s.seatUsage.used} of ${s.seatUsage.limit} seats used</span>`:""}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${j(a)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${s.members.map(r=>`
        <div style="${ve}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${r.status!=="active"?"opacity:.6;":""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${j((r.userEmail||"?").slice(0,2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${j(r.userEmail)}${r.userEmail===t.user.email?' <span style="font-size:11px;color:#64748b;">(you)</span>':""}</div>
              <div style="font-size:12px;color:#64748b;">${r.status==="active"?"Active":j(r.status)} \xB7 joined ${We(r.joinedAt||r.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${l(r)}
            ${n&&r.role!=="owner"&&r.userEmail!==t.user.email?`<button type="button" class="set-remove-member" data-uid="${j(String(r.userId))}" data-email="${j(r.userEmail)}" style="${Pt}">Remove</button>`:""}</div>
        </div>`).join("")}
    </div>
    ${n?`
      ${s.pendingInvites.length?`<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${s.pendingInvites.map(r=>`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span style="word-break:break-word;"><b style="word-break:break-all;">${j(r.email)}</b> \xB7 ${j(r.role)} \xB7 expires ${We(r.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${j(String(r._id||r.id))}" style="${Pt}">Revoke</button></div>`).join("")}`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>`:`<div style="${ce}">Only owners and admins can invite or change members.</div>`}`,o("#setWsSelect").onchange=r=>{M.wsId=r.target.value;try{localStorage.setItem("hea_settings_ws",M.wsId)}catch{}Ge()},e.querySelectorAll(".set-role").forEach(r=>r.onchange=()=>To(r)),e.querySelectorAll(".set-remove-member").forEach(r=>r.onclick=()=>Ao(r)),e.querySelectorAll(".set-revoke-invite").forEach(r=>r.onclick=()=>Eo(r)),o("#btnInvite")&&(o("#btnInvite").onclick=Lo)}async function Ne(){let e=await le("GET","/api/account/overview");if(!e.ok){e.status!==401&&b(pe(e,"Could not load your settings"));return}M.overview=e.data,at(null,{name:e.data.user.name,email:e.data.user.email,plan:e.data.user.plan,isPro:e.data.user.isPro,language:e.data.user.language}),document.documentElement.lang!==(e.data.user.language==="auto"?(navigator.language||"en").split("-")[0]:e.data.user.language)&&mt(e.data.user.language),ao(),oo(),no(),ii(),ro(),lo(),ra(),co(),po()}async function It(){let e=await le("GET","/api/account/sessions");e.ok&&(M.sessions=e.data.sessions||[],so())}async function da(){let e=await le("GET","/api/workspaces");if(M.workspaces=e.ok?e.data.workspaces||[]:[],M.workspaces.length){let t=null;try{t=localStorage.getItem("hea_settings_ws")}catch{}let i=M.workspaces.map(a=>String(a._id||a.id));M.wsId=i.includes(String(M.wsId))?M.wsId:i.includes(t)?t:i[0],await Ge()}else M.wsDetail=null,la(),Xt(null)}async function Ge(){if(!M.wsId)return;let e=await le("GET",`/api/workspaces/${encodeURIComponent(M.wsId)}/members`);M.wsDetail=e.ok?e.data:{members:[],pendingInvites:[],seatUsage:null},la(),uo()}async function uo(){if(!M.wsId)return Xt(null);let e=await le("GET",`/api/workspaces/${encodeURIComponent(M.wsId)}/audit-logs?limit=20`);Xt(e)}function Xt(e){let t=o("#auditLogsContainer"),i=o("#btnExportAuditLogs");if(!t)return;if(!e){t.innerHTML=`<div style="${ce}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`,i&&(i.disabled=!0);return}if(!e.ok){t.innerHTML=`<div style="${ce}text-align:center;padding:12px 0;">${j(pe(e,"Audit logs are unavailable."))}${e.status===403?' <a href="#" id="lnkAuditUpgrade">See plans</a>':""}</div>`,o("#lnkAuditUpgrade")&&(o("#lnkAuditUpgrade").onclick=n=>{n.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")}),i&&(i.disabled=!0);return}let a=e.data.logs||[];i&&(i.disabled=a.length===0),t.innerHTML=a.length?a.map(n=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${j(n.actorEmail||"system")}</b> \xB7 ${j(String(n.action).replace(/[._]/g," "))} <span style="color:#64748b;">${j(n.targetType||"")}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${We(n.createdAt,!0)}</span></div>`).join("")+(e.data.total>a.length?`<div style="${ce}">Showing latest ${a.length} of ${e.data.total}. Export CSV for the full page.</div>`:""):`<div style="${ce}text-align:center;padding:12px 0;">No events yet.</div>`}async function fo(){let e=o("#btnSaveName"),t=(o("#setDisplayName")?.value||"").trim();if(!t)return b("Display name cannot be empty");ee(e,!0);let i=await le("POST","/api/auth/update-profile",{name:t});if(ee(e,!1),!i.ok)return b(pe(i,"Could not update display name"));at(null,i.data.user),M.overview.user=i.data.user,ra(),b("Display name updated")}async function ho(){let e=o("#btnSaveLanguage"),t=o("#setLanguage")?.value||"auto";ee(e,!0);let i=await le("POST","/api/auth/update-profile",{language:t});if(ee(e,!1),!i.ok)return b(pe(i,"Could not update language"));M.overview.user=i.data.user,at(null,{language:t}),mt(t),b(`Language set to ${sa[t]}`)}async function go(){let e=o("#btnUpdatePass"),t=o("#setCurPass")?.value||"",i=o("#setNewPass")?.value||"",a=o("#setConfPass")?.value||"";if(!t||!i)return b("Enter your current and new password");if(i.length<8)return b("New password must be at least 8 characters");if(i!==a)return b("New passwords do not match");ee(e,!0,"Updating\u2026");let n=await le("POST","/api/auth/change-password",{currentPassword:t,newPassword:i});if(ee(e,!1),!n.ok)return b(pe(n,"Failed to change password"));at(n.data.token,n.data.user),["#setCurPass","#setNewPass","#setConfPass"].forEach(l=>{o(l)&&(o(l).value="")});let s=n.data.otherSessionsSignedOut||0;b(`Password changed${s?` \xB7 ${s} other device${s===1?"":"s"} signed out`:""}`),ai()}async function bo(){let e=o("#set2faBlock"),t=await le("POST","/api/account/2fa/setup");if(!t.ok)return b(pe(t,"Could not start 2FA setup"));e.dataset.mode="setup";let i="";try{let n=window.qrcode(0,"M");n.addData(t.data.otpauthUri),n.make(),i=n.createSvgTag(4,8)}catch{}let a=t.data.secret.replace(/(.{4})/g,"$1 ").trim();e.innerHTML=`
    <div style="${ve}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${i||'<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable \u2014 use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${ce}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${j(a)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`,o("#btnCopySecret").onclick=()=>Ce(t.data.secret),o("#btn2faCancel").onclick=()=>{e.dataset.mode="",ii()},o("#btn2faEnable").onclick=async()=>{let n=(o("#set2faEnableCode")?.value||"").trim();if(!/^\d{6}$/.test(n))return b("Enter the 6-digit code from your app");let s=o("#btn2faEnable");ee(s,!0,"Verifying\u2026");let l=await le("POST","/api/account/2fa/enable",{code:n});if(ee(s,!1),!l.ok)return b(pe(l,"That code did not work"));b("Two-factor authentication is on"),ca(l.data.recoveryCodes),Ne()}}function ca(e){let t=o("#set2faBlock");t.dataset.mode="codes",t.innerHTML=`
    <div style="${ve}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${e.map(a=>`<span>${j(a)}</span>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;let i=`HEA Link recovery codes for ${M.overview?.user?.email||""}
Generated ${new Date().toISOString()}

${e.join(`
`)}
`;o("#btnCopyCodes").onclick=()=>Ce(e.join(`
`)),o("#btnDownloadCodes").onclick=()=>ti(new Blob([i],{type:"text/plain"}),"hea-link-recovery-codes.txt"),o("#btnCodesDone").onclick=()=>{t.dataset.mode="",ii()}}async function mo(){let e=(o("#set2faCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return b("Enter a current 6-digit code from your app");let t=await le("POST","/api/account/2fa/recovery-codes",{code:e});if(!t.ok)return b(pe(t,"Could not generate new codes"));ca(t.data.recoveryCodes),Ne()}async function vo(){let e=(o("#set2faCode")?.value||"").trim(),t=o("#set2faPass")?.value||"";if(!e)return b("Enter an authenticator or recovery code");if(M.overview.user.hasPassword&&!t)return b("Enter your current password");if(!confirm("Turn off two-factor authentication? Your account will be protected by your password only."))return;let i=await le("POST","/api/account/2fa/disable",{code:e,password:t});if(!i.ok)return b(pe(i,"Could not turn off 2FA"));b("Two-factor authentication turned off"),o("#set2faBlock").dataset.mode="",Ne()}async function yo(e,t){ee(t,!0,"\u2026");let i=await le("DELETE",`/api/account/sessions/${encodeURIComponent(e)}`);if(!i.ok)return ee(t,!1),b(pe(i,"Could not sign that device out"));b("Device signed out"),It(),Ne()}async function xo(){if(!confirm("Sign out every other browser and device? You will stay signed in here."))return;let e=o("#btnRevokeOthers");ee(e,!0,"Signing out\u2026");let t=await le("POST","/api/account/sessions/revoke-others");if(ee(e,!1),!t.ok)return b(pe(t,"Could not sign out other sessions"));t.data.token&&at(t.data.token,null),b(t.data.revoked?`Signed out ${t.data.revoked} other session${t.data.revoked===1?"":"s"}`:"No other active sessions"),It()}async function wo(){let e=o("#btnSendEmailCode"),t=(o("#setNewEmail")?.value||"").trim();if(!t)return b("Enter the new email address");ee(e,!0,"Sending\u2026");let i=await le("POST","/api/account/email/change-request",{newEmail:t,password:o("#setEmailPass")?.value||void 0,code:(o("#setEmail2fa")?.value||"").trim()||void 0});if(ee(e,!1),!i.ok)return b(pe(i,"Could not start the email change"));b(`Code sent to ${i.data.pendingEmail}`),o("#setEmailBlock").dataset.mode="",await Ne(),o("#setEmailCode")&&o("#setEmailCode").focus()}async function ko(){let e=(o("#setEmailCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return b("Enter the 6-digit code");let t=o("#btnConfirmEmail");ee(t,!0,"Confirming\u2026");let i=await le("POST","/api/account/email/confirm",{code:e});if(ee(t,!1),!i.ok)return b(pe(i,"Could not confirm the new email"));at(i.data.token,i.data.user),b(`Sign-in email changed to ${i.data.user.email}`),ai()}async function So(){let e=await le("DELETE","/api/account/email/change-request");if(!e.ok)return b(pe(e,"Could not cancel"));b("Email change cancelled"),Ne()}async function Co(e){let t=e.dataset.key;e.disabled=!0;let i=await le("PATCH","/api/account/preferences",{emailPreferences:{[t]:e.checked}});if(e.disabled=!1,!i.ok)return e.checked=!e.checked,b(pe(i,"Could not save preference"));M.overview.user=i.data.user,b("Notification preference saved")}async function $o(){let e=(o("#setNewWsName")?.value||"").trim();if(!e)return b("Enter a workspace name");let t=o("#btnCreateWs");ee(t,!0,"Creating\u2026");let i=await le("POST","/api/workspaces",{name:e});if(ee(t,!1),!i.ok)return b(pe(i,"Could not create workspace"));M.wsId=String(i.data.workspace?._id||i.data.workspace?.id||""),b("Workspace created"),da(),Ne()}async function Lo(){let e=(o("#setInviteEmail")?.value||"").trim(),t=o("#setInviteRole")?.value||"viewer";if(!e)return b("Enter an email address to invite");let i=o("#btnInvite");ee(i,!0,"Sending\u2026");let a=await le("POST",`/api/workspaces/${encodeURIComponent(M.wsId)}/invites`,{email:e,role:t});if(ee(i,!1),!a.ok)return b(pe(a,"Could not send the invite"));b(`Invite sent to ${e}`),Ge()}async function To(e){let t=(M.wsDetail.members.find(a=>String(a.userId)===e.dataset.uid)||{}).role;e.disabled=!0;let i=await le("PATCH",`/api/workspaces/${encodeURIComponent(M.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`,{role:e.value});if(e.disabled=!1,!i.ok)return t&&(e.value=t),b(pe(i,"Could not change role"));b("Role updated"),Ge()}async function Ao(e){if(!confirm(`Remove ${e.dataset.email} from this workspace?`))return;ee(e,!0,"\u2026");let t=await le("DELETE",`/api/workspaces/${encodeURIComponent(M.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`);if(!t.ok)return ee(e,!1),b(pe(t,"Could not remove member"));b("Member removed"),Ge()}async function Eo(e){ee(e,!0,"\u2026");let t=await le("DELETE",`/api/workspaces/${encodeURIComponent(M.wsId)}/invites/${encodeURIComponent(e.dataset.id)}`);if(!t.ok)return ee(e,!1),b(pe(t,"Could not revoke invite"));b("Invitation revoked"),Ge()}async function zo(){if(!M.wsId)return;let e=o("#btnExportAuditLogs");ee(e,!0,"Exporting\u2026");try{let t=await fetch(`/api/workspaces/${encodeURIComponent(M.wsId)}/audit-logs?format=csv&limit=100`,{headers:{Authorization:"Bearer "+re()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error?.message||i.error||"Export failed")}ti(await t.blob(),`audit-logs-${new Date().toISOString().slice(0,10)}.csv`),b("Audit log exported")}catch(t){b(t.message||"Export failed")}finally{ee(e,!1)}}async function Po(){let e=o("#btnExportData");ee(e,!0,"Preparing\u2026");try{let t=await fetch("/api/account/export",{headers:{Authorization:"Bearer "+re()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error||"Export failed")}ti(await t.blob(),`hea-link-data-${new Date().toISOString().slice(0,10)}.json`),b("Your data export has downloaded")}catch(t){b(t.message||"Export failed")}finally{ee(e,!1)}}function pa(){let e=M.overview;if(!e)return;let t=o("#setDeleteBlock");t.innerHTML=`
    <div style="${ve}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${j(e.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${He}"></div>
      ${e.user.hasPassword?`<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${He}"></div>`:""}
      ${e.security.twoFactorEnabled?'<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`,o("#btnCancelDelete").onclick=()=>{t.innerHTML='<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>',o("#btnStartDelete").onclick=pa},o("#btnConfirmDelete").onclick=async()=>{let i=o("#btnConfirmDelete");ee(i,!0,"Deleting\u2026");let a=await le("DELETE","/api/account",{confirmEmail:(o("#setDelEmail")?.value||"").trim(),password:o("#setDelPass")?.value||void 0,code:(o("#setDel2fa")?.value||"").trim()||void 0});if(ee(i,!1),!a.ok)return b(pe(a,"Could not delete the account"));Zt(),b("Your account has been deleted"),setTimeout(()=>{try{localStorage.clear(),sessionStorage.clear()}catch{}window.location.replace("/")},1200)}}function ai(){Ne(),It(),da()}function Zt(){M.timer&&clearInterval(M.timer),M.timer=null}function Io(){Zt(),M.timer=setInterval(()=>{if(!document.getElementById("setSectionProfile"))return Zt();document.hidden||(Ne(),It(),M.wsId&&Ge())},Za)}function ua(e){ei("settings"),e.innerHTML=io();let t=a=>{let n=document.getElementById(a);n&&n.scrollIntoView({behavior:"auto",block:"start"})};J(".settings-subnav-aside .settings-nav-btn").forEach(a=>{a.onclick=()=>{if(a.dataset.navTab)return window.appShell.navigate(a.dataset.navTab);J(".settings-subnav-aside .settings-nav-btn").forEach(n=>n.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}}),J("#settingsMobileTabs .settings-m-tab").forEach(a=>{a.onclick=()=>{J("#settingsMobileTabs .settings-m-tab").forEach(n=>n.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}});let i=document.getElementById("appMainPane");if(i){let a=J(".settings-content-section[id]"),n=()=>{let s=null;if(window.innerWidth<=767)a.forEach(l=>{l.getBoundingClientRect().top<=160&&(s=l.id)});else{let l=i.scrollTop+140;a.forEach(r=>{r.offsetTop<=l&&(s=r.id)})}!s&&a.length&&(s=a[0].id),s&&(J(".settings-subnav-aside .settings-nav-btn").forEach(l=>l.classList.toggle("active",l.dataset.target===s)),J("#settingsMobileTabs .settings-m-tab").forEach(l=>l.classList.toggle("active",l.dataset.target===s)))};i.onscroll=n,window.__heaSettingsWinScroll&&window.removeEventListener("scroll",window.__heaSettingsWinScroll),window.__heaSettingsWinScroll=()=>{document.getElementById("setSectionProfile")&&n()},window.addEventListener("scroll",window.__heaSettingsWinScroll,{passive:!0})}o("#btnSaveName").onclick=fo,o("#btnSaveLanguage").onclick=ho,o("#btnRevokeOthers").onclick=xo,o("#btnExportAuditLogs").onclick=zo,o("#btnExportData").onclick=Po,o("#btnStartDelete").onclick=pa,M.wsDetail=null,ai(),Io()}var Za,sa,eo,oa,to,M,pe,$e,it,ve,ce,Pt,He,oi=we(()=>{be();Za=3e4,sa={auto:"Automatic (browser)",en:"English",ur:"\u0627\u0631\u062F\u0648 (Urdu)",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 (Arabic)"},eo=new Set(["ur","ar"]),oa=["free","pro","business","agency","enterprise"],to=[["links","Short links"],["qrCodes","QR codes"],["bioPages","Bio pages"]],M={overview:null,sessions:[],workspaces:[],wsId:null,wsDetail:null,pendingSecret:null,timer:null};pe=(e,t)=>e.data&&(e.data.error?.message||e.data.error||e.data.message)||t;$e="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;",it="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;",ve="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;",ce="font-size:12px;color:#64748b;margin-top:6px;",Pt="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;",He="width:100%;max-width:360px;"});async function fa(e){let t=[],i="all";function a(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function n(p){if(!p)return"";let w=new Date,c=new Date(p),m=Math.floor((w-c)/1e3);if(m<60)return"Just now";let T=Math.floor(m/60);if(T<60)return`${T}m ago`;let z=Math.floor(T/60);if(z<24)return`${z}h ago`;let D=Math.floor(z/24);return D<7?`${D}d ago`:c.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function s(){let p=t.filter(m=>m.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(m=>{m.textContent=p,m.style.display=p>0?"":"none"});let c=document.getElementById("notifCountBadge");c&&(c.textContent=p+" New",c.style.display=p>0?"":"none")}function l(){let p=document.getElementById("notifItemsList");if(!p)return;let w=t;if(i==="unread"?w=t.filter(c=>c.unread):i==="links"?w=t.filter(c=>c.category==="links"):i==="system"&&(w=t.filter(c=>c.category==="system"||c.category==="billing")),w.length===0){p.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon">\u{1F514}</div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}p.innerHTML=w.map(c=>`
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
    `).join(""),p.querySelectorAll(".notif-item-cta-btn").forEach(c=>{c.onclick=()=>{let m=c.dataset.tab;m&&ne(m)}}),p.querySelectorAll(".notif-dismiss-btn").forEach(c=>{c.onclick=async()=>{let m=c.dataset.dismiss;t=t.filter(z=>z.id!==m),s(),l(),b("Notification dismissed");let T=a();if(T)try{await fetch(`/api/notifications/${encodeURIComponent(m)}`,{method:"DELETE",headers:{Authorization:"Bearer "+T}})}catch{}}})}e.innerHTML=`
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
  `;let r=a();if(r)try{let p=await fetch("/api/notifications",{headers:{Authorization:"Bearer "+r}});if(p.ok){let w=await p.json();Array.isArray(w.notifications)&&(t=w.notifications.map(c=>{let m=c.type.includes("link"),T=c.type.includes("domain"),z=c.type.includes("payment");return{id:c.id,category:m?"links":"system",icon:m?"\u{1F525}":T?"\u{1F310}":z?"\u{1F451}":"\u{1F514}",iconBg:m?"#e0f2fe":T?"#dcfce7":z?"#fef3c7":"#f1f5f9",iconColor:m?"#0A6CFF":T?"#10b981":z?"#d97706":"#64748b",title:c.title,desc:c.body,time:n(c.createdAt),unread:!c.read,actionTab:c.link?c.link.replace(/^#/,""):"",actionLabel:c.link?"View Details \u2192":""}}))}}catch(p){console.warn("Notifications fetch error:",p)}l(),s();let d=e.querySelector('.notif-filter-pill[data-filter="all"]');d&&(d.textContent=`All (${t.length})`);let h=e.querySelector('.notif-filter-pill[data-filter="unread"]');h&&(h.textContent=`Unread (${t.filter(p=>p.unread).length})`);let u=document.getElementById("markAllReadBtn");u&&(u.onclick=async()=>{if(t.forEach(p=>{p.unread=!1}),s(),l(),h&&(h.textContent="Unread (0)"),b("All notifications marked as read"),r)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r},body:JSON.stringify({all:!0})})}catch{}});let x=document.getElementById("clearAllNotifsBtn");x&&(x.onclick=async()=>{if(confirm("Clear all notifications?")){let p=t.map(w=>w.id);if(t=[],s(),l(),d&&(d.textContent="All (0)"),h&&(h.textContent="Unread (0)"),b("All notifications cleared"),r)for(let w of p)fetch(`/api/notifications/${encodeURIComponent(w)}`,{method:"DELETE",headers:{Authorization:"Bearer "+r}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(p=>{p.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(w=>w.classList.remove("active")),p.classList.add("active"),i=p.dataset.filter,l()}})}var ha=we(()=>{be();Ie()});function Mo(e){let t=(e||"").toLowerCase(),i=ke();if(/title|catchy|headline|name|subject/i.test(t))return`\u{1F4A1} <b>High-Converting Title Recommendations:</b><br><br>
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
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let a=i.length,n=i.reduce((s,l)=>{let r=typeof l.clicks=="number"?l.clicks:Array.isArray(l.clicks)?l.clicks.length:0;return s+r},0);return`\u{1F4CA} <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${a}</b><br>
\u2022 Total Recorded Clicks: <b>${n}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;">\u{1F4A1} <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`\u2728 <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, QR scan tips, bio page tips, or click breakdowns!</small>`}function ga(e){let t=ke(),i=t.reduce((h,u)=>h+(parseInt(u.clicks,10)||0),0);i===0&&(i=24892),e.innerHTML=`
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
                  Hello <b>${(g.appUser.name||"Fury").split(" ")[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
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
  `;let a=o("#assistPageForm"),n=o("#assistPageInput"),s=o("#assistPageLog"),l=o("#assistResetBtn"),r=()=>{s&&(s.scrollTop=s.scrollHeight)};function d(h){if(!h||!s)return;let u=document.createElement("div");u.className="assist-msg user",u.innerHTML=`
      <div class="msg-avatar">${(g.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${h.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,s.appendChild(u),r();let x=document.createElement("div");x.className="assist-msg ai is-typing",x.innerHTML=`
      <div class="msg-avatar">\u2728</div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,s.appendChild(x),r(),setTimeout(()=>{x.parentNode&&x.parentNode.removeChild(x);let p=Mo(h),w=document.createElement("div");w.className="assist-msg ai",w.innerHTML=`
        <div class="msg-avatar">\u2728</div>
        <div class="msg-body">
          <div class="msg-text">${p}</div>
          <div class="msg-time">Just now \xB7 Neural Core v2.5</div>
        </div>
      `,s.appendChild(w),r()},420)}a&&n&&(a.onsubmit=h=>{h.preventDefault();let u=n.value.trim();u&&(n.value="",d(u))}),J(".assist-chip").forEach(h=>{h.onclick=()=>{let u=h.dataset.prompt;u&&d(u)}}),J(".preset-prompt-btn").forEach(h=>{h.onclick=()=>{let u=h.dataset.preset;u&&d(u)}}),l&&s&&(l.onclick=()=>{s.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar">\u2728</div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,b("Chat session cleared")})}function ba(){let e=o("#drawerChatForm"),t=o("#drawerChatInput"),i=o("#drawerChatLog");if(!e||!t||!i)return;let a=()=>{let r=i.closest(".drawer-body")||i;r.scrollTop=r.scrollHeight,i.scrollTop=i.scrollHeight},n=i.closest(".drawer-body");n&&(n.setAttribute("data-lenis-prevent","true"),n.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}));let s=o("#appSidebar");s&&(s.setAttribute("data-lenis-prevent","true"),s.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}));async function l(r){if(!r)return;let d=document.createElement("div");d.className="drawer-chat-bubble user",d.textContent=r,i.appendChild(d);let h=document.createElement("div");h.className="drawer-chat-bubble ai",h.innerHTML='<span style="opacity:0.7">\u2728 Thinking with HEA Assist...</span>',i.appendChild(h),a(),t.value="";try{let u=re(),x=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...u?{Authorization:"Bearer "+u}:{}},body:JSON.stringify({message:r,conversationId:window.__assistConvId||void 0,stream:!1})}),p=await x.json();if(!x.ok){h.innerHTML=`<span style="color:#ef4444;">\u26A0\uFE0F ${p.error||"Failed to communicate with HEA Assist."}</span>`,a();return}p.conversationId&&(window.__assistConvId=p.conversationId);let w=(p.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(h.innerHTML=w,p.pendingAction){let c=p.pendingAction,m=document.createElement("div");m.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",m.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;">\u26A1 Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${c.summary}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${c.actionId}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${c.actionId}">\u2715 Cancel</button>
          </div>
        `,h.appendChild(m);let T=m.querySelector(`#btnConf_${c.actionId}`),z=m.querySelector(`#btnCanc_${c.actionId}`);T.onclick=async()=>{T.disabled=!0,T.textContent="Executing...";try{let D=await fetch(`/api/assist/actions/${c.actionId}/confirm`,{method:"POST",headers:{...u?{Authorization:"Bearer "+u}:{}}}),q=await D.json();D.ok?(m.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;">\u2705 Confirmed: ${q.summary}</div>`,Mt()):m.innerHTML=`<div style="color:#ef4444;font-size:12px;">\u26A0\uFE0F ${q.error||"Failed"}</div>`}catch(D){m.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${D.message}</div>`}},z.onclick=async()=>{z.disabled=!0;try{await fetch(`/api/assist/actions/${c.actionId}/cancel`,{method:"POST",headers:{...u?{Authorization:"Bearer "+u}:{}}}),m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{m.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}a()}catch(u){h.innerHTML=`<span style="color:#ef4444;">Network error: ${u.message}</span>`,a()}}e.onsubmit=r=>{r.preventDefault();let d=t.value.trim();d&&l(d)},J(".drawer-chip-btn").forEach(r=>{r.onclick=()=>{let d=r.getAttribute("data-prompt")||r.textContent.trim();l(d)}})}var ma=we(()=>{be();Ie()});function Mt(){return ne(g.activeTab||"home")}function ne(e,t){if(Yt().catch(()=>{}),e==="domains"||e==="custom-domains"||e==="campaigns"||e==="integrations"||e==="keys"){e="dashboard";try{history.replaceState(null,"","#dashboard")}catch{}}if(!Ye()){document.body.classList.remove("app-mode");let h=o("#appShell");h&&(h.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let i=o("#appShell");i&&(i.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),g.activeTab=e;try{ei(e)}catch(h){console.warn("Error in updateDrawerForTab:",h)}J("#sidebarNav .sidebar-nav-item").forEach(h=>{h.classList.toggle("active",h.dataset.tab===e)}),J(".mobile-tab-item[data-tab]").forEach(h=>{let u=h.dataset.tab,x=u===e||u==="home"&&(e==="dashboard"||e==="app")||u==="links"&&e==="create-link"||u==="qr"&&e==="qr-detail";h.classList.toggle("active",x)});let a=o("#appSidebar")||o(".app-sidebar");a&&a.classList.remove("mobile-open","open");let n=o("#sidebarBackdrop");n&&(n.hidden=!0);let s=o("#topbarTitle"),l=o("#topbarSubtitle");if(s){let h={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",settings:"Settings",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};s.textContent=h[e]||"Dashboard"}l&&(e==="notifications"?(l.textContent="Stay updated with link clicks, domain verifications, and system alerts",l.style.display="block"):e==="home"?(l.textContent="Track, manage and grow your links",l.style.display="block"):l.style.display="none");let r=o("#topbarRangeWrap");r&&(r.style.display=e==="home"?"inline-flex":"none");let d=o("#appMainPane");if(d){d.scrollTop=0;try{switch(e){case"home":Lt(d);break;case"create-link":mi(d);break;case"links":Rt(d),vt().then(()=>{g.activeTab==="links"&&Rt(d)}).catch(()=>{});break;case"qr":ct(d),vt().then(()=>ri()).then(()=>{g.activeTab==="qr"&&ct(d)}).catch(()=>{});break;case"qr-detail":$i(d,t||g.activeQrId);break;case"pages":gt(d,null,t),li().then(()=>{g.activeTab==="pages"&&Ji(d)}).catch(()=>{});break;case"analytics":ia(d);break;case"settings":ua(d);break;case"notifications":fa(d);break;case"assist":ga(d);break;default:Lt(d)}}catch(h){console.error("Error rendering dashboard view:",e,h);try{Lt(d)}catch{}}try{di()}catch{}e==="settings"?d&&(d.classList.remove("page-switching"),d.style.opacity="1",d.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&d?(d.classList.remove("page-switching"),d.offsetWidth,d.classList.add("page-switching"),setTimeout(()=>{d.classList.remove("page-switching"),d.style.opacity="1",d.style.transform="none"},250)):d&&(d.style.opacity="1",d.style.transform="none"),d&&!d._hasScrollShadowListener&&(d._hasScrollShadowListener=!0,d.addEventListener("scroll",()=>{let h=d.scrollTop>8,u=d.querySelector(".view-header");u&&u.classList.toggle("has-scroll-shadow",h)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let h=(window.scrollY||window.pageYOffset||0)>8,u=document.querySelector(".app-topbar");u&&u.classList.toggle("has-scroll-shadow",h)},{passive:!0}))}}function ni(){let e=o("#appSidebar")||o(".app-sidebar"),t=o("#sidebarToggleBtn"),i=o("#sidebarBackdrop");function a(L){if(!e)return;let R=typeof L=="boolean"?L:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",R),e.classList.toggle("open",R),i&&(i.hidden=!R)}i&&(i.onclick=()=>a(!1)),t&&e&&(t.onclick=L=>{L.stopPropagation(),a()},document.addEventListener("click",L=>{e.classList.contains("mobile-open")&&!e.contains(L.target)&&L.target!==t&&a(!1)}));let n=o("#mobileTabCreateBtn");n&&(n.onclick=()=>{a(!1),ot()});let s=o("#mobileTabMoreBtn");s&&(s.onclick=()=>{a()}),J(".mobile-tab-item[data-tab]").forEach(L=>{L.onclick=R=>{R.preventDefault(),a(!1);let X=L.dataset.tab;J(".mobile-tab-item").forEach(F=>F.classList.remove("active")),L.classList.add("active"),location.hash=X==="home"?"#dashboard":"#"+X,ne(X)}}),J("#sidebarNav .sidebar-nav-item").forEach(L=>{L.onclick=R=>{R.preventDefault(),e&&e.classList.remove("open");let X=L.dataset.tab;if(X==="assist"){let F=o("#appAssistDrawer");F&&(F.hidden=!0)}location.hash=X==="home"?"#dashboard":"#"+X,ne(X)}});let l=o("#sidebarCollapseBtn");l&&e&&(l.onclick=L=>{L&&L.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let R=e.classList.contains("expanded");l.textContent=R?"\u2039":"\u203A",l.title=R?"Collapse sidebar":"Expand sidebar"});let r=o("#sidebarCreateBtn");r&&(r.onclick=ot);let d=o("#whatModalClose");d&&(d.onclick=Te);let h=o("#whatModal");h&&(h.onclick=L=>{L.target===h&&Te()});let u=o("#optCreateLink");u&&(u.onclick=()=>{Te(),location.hash="#create-link",ne("create-link")});let x=o("#optCreateQR");x&&(x.onclick=()=>{Te(),location.hash="#qr",ne("qr")});let p=o("#optCreatePage");p&&(p.onclick=()=>{Te(),location.hash="#pages",ne("pages","create")}),window.addEventListener("keydown",L=>{L.target.tagName==="INPUT"||L.target.tagName==="TEXTAREA"||h&&!h.hidden&&((L.key==="l"||L.key==="L")&&(Te(),location.hash="#create-link",ne("create-link")),(L.key==="q"||L.key==="Q")&&(Te(),location.hash="#qr",ne("qr")))});let w=o("#topbarNotifBtn");w&&(w.onclick=L=>{L.preventDefault(),location.hash="#notifications",ne("notifications")});let c=o("#assistToggleBtn"),m=o("#appAssistDrawer"),T=o("#drawerCloseBtn");if(c&&m&&(c.onclick=()=>{if(g.activeTab==="settings"){let L=o("#drawerAiContent"),R=o("#drawerSettingsContent"),X=o("#drawerChatForm"),F=o("#drawerTitle");window.innerWidth<=768?m.hidden=!m.hidden:L&&L.hidden?(L.hidden=!1,X&&(X.style.display=""),R&&(R.hidden=!0),F&&(F.innerHTML="<span>\u2728</span> HEA Assist")):(L&&(L.hidden=!0),X&&(X.style.display="none"),R&&(R.hidden=!1),F&&(F.innerHTML="<span>\u2699\uFE0F</span> Settings"))}else m.hidden=!m.hidden;!m.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),T&&m){let L=()=>{m.hidden=!0,document.body.style.overflow="";let R=document.querySelector("#sidebarAssistItem");R&&R.classList.remove("active-drawer")};T.onclick=L,T.ontouchstart=R=>{R.preventDefault(),L()},window.addEventListener("keydown",R=>{R.key==="Escape"&&m&&!m.hidden&&L()}),document.addEventListener("click",R=>{!m.hidden&&window.innerWidth<=768&&(m.contains(R.target)||c&&c.contains(R.target)||L())})}if(ba(),J(".topbar-upgrade-btn").forEach(L=>{L.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),g.appUser.isPro){let L=o("#sidebarOrgName");L&&(L.innerHTML=`${(g.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`),J(".topbar-upgrade-btn").forEach(R=>{R.innerHTML="\u{1F451} PRO Active",R.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let z=o("#sidebarLogoutBtn");z&&(z.onclick=async()=>{let L=re();try{await fetch("/api/auth/logout",{method:"POST",headers:L?{Authorization:"Bearer "+L}:{}})}catch{}nt(),xi(null),b("Logged out successfully"),window.location.href="/"});let D=()=>{let L=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Ye()){L===""||L==="home"?window.location.replace("/"):L==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let R=["dashboard","create-link","links","qr","qr-detail","pages","analytics","settings","assist","notifications","app"];if(!L||L==="home"||L==="app"||L==="login"||L==="signup"){location.hash="#dashboard";return}if(L==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(R.includes(L)){document.body.classList.add("app-mode");let X=o("#appShell");X&&(X.hidden=!1),ne(L==="dashboard"||L==="app"?"home":L)}};window.addEventListener("hashchange",D);let q=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Ye()){q===""||q==="home"?window.location.replace("/"):q==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let Q=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let ie=o("#appShell");ie&&(ie.hidden=!1),Je(g.appUser),si().then(L=>{L&&vt().catch(()=>{})});let ae=null;try{ae=sessionStorage.getItem("hea_pending_checkout"),ae&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!q||q==="home"||q==="app"||q==="login"||q==="signup"||q==="checkout"?(location.hash="#dashboard",ne("home")):Q.includes(q)?ne(q==="dashboard"?"home":q):(location.hash="#dashboard",ne("home")),(q==="checkout"||ae)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(ae||"pro")},250)}var Ie=we(()=>{be();Ci();_t();Tt();At();aa();oi();ha();ma();lt()});var Kt={};La(Kt,{$:()=>o,$$:()=>J,cleanSafeStr:()=>Ke,clearStoredSession:()=>nt,closeWhatModal:()=>Te,copy:()=>Ce,deleteLink:()=>hi,deletePage:()=>pi,deleteQr:()=>ui,escapeHtml:()=>j,exportAnalyticsCSV:()=>bt,fetchOnlineShortUrl:()=>Bo,formatNumber:()=>Ae,formatTrend:()=>Be,formatWithCommas:()=>$t,generateShortSlug:()=>Pe,getAuthToken:()=>re,getJwtPayload:()=>va,getStoredLinks:()=>ke,getStoredPages:()=>tt,handleUnauthorizedSession:()=>me,initDashboard3DMotion:()=>di,isJwtExpired:()=>ci,isUserAuthenticated:()=>Ye,isVipEmail:()=>Bt,normalizeLinkItem:()=>Oe,openWhatModal:()=>ot,refreshAuthTokenIfNeeded:()=>si,renderProLockScreen:()=>Uo,setAppUser:()=>Je,setProStatus:()=>dt,state:()=>g,syncLinksFromServer:()=>vt,syncPagesFromServer:()=>li,syncQrsFromServer:()=>ri,toast:()=>b,updateDisplayName:()=>fi});function Bt(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:g.appUser&&(g.appUser.role==="admin"||!!g.appUser.isAdmin):!1}function Pe(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",i="";for(let a=0;a<e;a++)i+=t.charAt(Math.floor(Math.random()*t.length));return i}async function Bo(e,t){if(!e)return null;let i=e.trim();/^https?:\/\//i.test(i)||(i="https://"+i);let a=t||Pe(6);try{let n=new AbortController,s=setTimeout(()=>n.abort(),8e3),l=await fetch("/api/shorten-online",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:i,slug:a}),signal:n.signal});if(clearTimeout(s),l.ok){let r=await l.json();if(r.shortUrl&&/^https?:\/\//i.test(r.shortUrl)&&r.shortUrl!==i)return r.shortUrl}}catch{}return null}function nt(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}g.cachedLinks=[],g.cachedBios=[],g.appUser.name="",g.appUser.email="",g.appUser.isPro=!1,g.appUser.isAdmin=!1,g.appUser.plan="Free"}function ci(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function va(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";return JSON.parse(atob(i))}catch{return null}}function me(){nt(),window.location.replace("/#login")}function Ye(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||ci(i)?(nt(),!1):(Je(t),!0)}catch{return nt(),!1}}function Je(e){if(!e)return;let t=(g.appUser.email||"").toLowerCase().trim(),i=(e.email||"").toLowerCase().trim();if(i&&t&&t!==i){g.cachedLinks=[],g.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(g.appUser.name=e.name),e.email&&(g.appUser.email=e.email.toLowerCase().trim()),e.city&&(g.appUser.city=e.city),e.isp&&(g.appUser.isp=e.isp),e.email&&Bt(e.email)?(g.appUser.isPro=!0,g.appUser.isAdmin=!0,g.appUser.plan="Unlimited"):e.isPro?(g.appUser.isPro=!0,g.appUser.isAdmin=!!e.isAdmin,g.appUser.plan=e.plan||"Core PRO"):(g.appUser.isPro=!1,g.appUser.isAdmin=!!e.isAdmin,g.appUser.plan=e.plan||"Free");let a=g.appUser.name||"Account",n=o("#sidebarUserName");n&&(n.textContent=a);let s=o("#sidebarUserEmail");s&&(s.textContent=g.appUser.email||"");let l=o("#topbarAvatar");if(l){let x=a.split(" ").map(p=>p[0]).join("").slice(0,2).toUpperCase()||"HA";l.textContent=x,l.title=a}let r=o("#sidebarAvatar");if(r){let x=a.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase()||"HA";r.textContent=x,r.setAttribute("data-tooltip",`${a} \xB7 ${g.appUser.email||""}`);let p=o("#sidebarUserLink");p&&p.setAttribute("data-tooltip",`${a} \xB7 ${g.appUser.email||""}`)}let d=o("#sidebarUserOrg");if(d){let x=a.split(" ")[0],p=g.appUser.email&&Bt(g.appUser.email),w=p?"UNLIMITED VIP":g.appUser.isPro?"PRO":"FREE",c=p?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";d.innerHTML=`${x}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${c}">${w}</span>`}let h=o("#homeGreetingUser");h&&(h.textContent=`Hi ${a.split(" ")[0]},`);let u=o("#topbarProBadge");u&&(g.appUser.isPro?(u.innerHTML=`<span>\u{1F451}</span> ${g.appUser.plan||"Pro Active"}`,u.onclick=null,u.style.cursor="default",u.style.background="",u.style.color="",u.style.borderColor=""):(u.innerHTML="<span>\u{1F451}</span> Free Plan \xB7 Upgrade",u.style.background="linear-gradient(135deg, #0070f3, #0050d0)",u.style.color="#ffffff",u.style.borderColor="transparent",u.onclick=()=>window.openCheckoutModal&&window.openCheckoutModal("pro"),u.style.cursor="pointer"));try{let x=Date.now();if(!window.__heaNotifSyncAt||x-window.__heaNotifSyncAt>3e4){let w=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");w&&(window.__heaNotifSyncAt=x,fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+w}}).then(c=>c.json()).then(c=>{c&&typeof c.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(T=>{T.textContent=c.unreadCount,T.style.display=c.unreadCount>0?"":"none"})}).catch(()=>{}))}}catch{}}function Ke(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function Oe(e){if(!e||typeof e!="object")return null;let t=window.location.origin,i={...e};i.id=i._id||i.id||"lnk_"+Date.now(),i.title=Ke(i.title,"Untitled Link"),i.slug=Ke(i.slug,Pe(6)),i.dest=Ke(i.dest,""),i.url=Ke(i.url,""),i.realShort=Ke(i.realShort,""),i.tag=Ke(i.tag,"Website"),!i.dest&&i.url&&(i.dest=i.url);let a=t+"/"+i.slug;if((!i.realShort||i.realShort===i.dest||i.realShort.includes("da.gd")||i.realShort.includes("tinyurl.com")||i.realShort.includes("is.gd")||i.realShort.length>60)&&(i.realShort=a),(!i.url||i.url===i.dest||i.url.length>60)&&(i.url=a),Array.isArray(i.clicks))i.clicks=i.clicks.length;else if(i.clicks&&typeof i.clicks=="object")i.clicks=Object.keys(i.clicks).length;else if(typeof i.clicks!="number"){let n=parseInt(i.clicks,10);i.clicks=isNaN(n)?0:n}if(typeof i.scans!="number"){let n=parseInt(i.scans,10);i.scans=isNaN(n)?0:n}return i}function ke(){return g.cachedLinks}function re(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function si(){try{let e=re();if(!e||ci(e))return me(),!1;let t=va(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let a=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(a.status===401||a.status===404)return me(),!1;if(a.ok){let n=await a.json();if(n&&n.token){let s=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),r={...s?JSON.parse(s):{},...n.user||{},isVerified:!0,token:n.token};localStorage.setItem("hea_session",JSON.stringify(r)),sessionStorage.setItem("hea_session",JSON.stringify(r)),localStorage.setItem("hea_token",n.token),sessionStorage.setItem("hea_token",n.token),Je(r)}}return!0}catch{return!0}}async function vt(){try{let e=re();if(!e)return g.cachedLinks=[],g.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return me(),g.cachedLinks;if(!t.ok)return g.cachedLinks;let i=await t.json();return i&&Array.isArray(i.links)&&(g.cachedLinks=i.links.map(Oe).filter(Boolean)),g.cachedLinks}catch{return g.cachedLinks}}async function ri(){try{localStorage.removeItem("hea_qrs");let e=re();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){me();return}if(!t.ok)return;await t.json()}catch{}}async function li(){try{localStorage.removeItem("hea_bios");let e=re();if(!e){g.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){me();return}if(!t.ok)return;let i=await t.json();if(i&&Array.isArray(i.bios)){let a=window.location.origin;g.cachedBios=i.bios.map(n=>({...n,id:n._id||n.id||n.slug,url:n.url||`${a}/m/${n.slug}`}))}}catch{}}function tt(){return Array.isArray(g.cachedBios)?g.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function pi(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=re();if(!t){me();return}let i=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(i.status===401){me();return}if(!i.ok){let n=await i.json().catch(()=>({}));b(n.error||"Failed to delete bio page");return}g.cachedBios=g.cachedBios.filter(n=>n&&n.slug!==e),b("Page deleted successfully");let a=document.getElementById("appMainPane");a&&gt(a,"list")}catch(t){console.error(t),b("Unable to delete bio page")}}async function ui(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let i=re();i&&e&&await fetch("/api/qrs/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),g.cachedLinks=g.cachedLinks.filter(n=>n.id!==e&&n._id!==e&&n.slug!==t),b("QR Code deleted successfully");let a=document.getElementById("appMainPane");a&&ct(a)}catch(i){console.error(i)}}function Uo(e,t,i){e.innerHTML=`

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

  `}function di(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,a=e.querySelector(".view-header"),n=document.querySelector(".dashboard-ambient-orbs"),s=()=>{let x=e.scrollTop;if(a&&(x>18?a.classList.add("is-scrolled"):a.classList.remove("is-scrolled")),n&&!t&&!i){let p=n.querySelector(".orb-1"),w=n.querySelector(".orb-2"),c=n.querySelector(".orb-3");p&&(p.style.transform="translate3d(0, "+x*-.09+"px, 0)"),w&&(w.style.transform="translate3d(0, "+x*.07+"px, 0)"),c&&(c.style.transform="translate3d(0, "+x*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=s,e.addEventListener("scroll",s,{passive:!0}),s();let l=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),r=Array.from(e.querySelectorAll(l));if(!t&&"IntersectionObserver"in window){let x=new IntersectionObserver(p=>{p.forEach(w=>{w.isIntersecting&&(w.target.classList.add("is-revealed"),x.unobserve(w.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});r.forEach(p=>{p.classList.remove("card-3d-reveal"),p.classList.add("is-revealed")})}else r.forEach(x=>x.classList.add("is-revealed"));!i&&!t&&r.forEach(x=>{x.classList.add("card-3d-tilt")});let d=e.querySelectorAll(".stat-gauge-bar");d.length>0&&!t&&setTimeout(()=>{d.forEach(x=>{let p=x.style.getPropertyValue("--gauge-height")||"60%";x.style.height=p})},200);let h=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));h.length>0&&!t&&h.forEach(x=>{let p=x.dataset.countUp||x.textContent.trim().replace(/[^0-9.]/g,""),w=parseFloat(p);if(isNaN(w)||w<=0)return;let c=850,m=performance.now(),T=z=>{let D=z-m,q=Math.min(D/c,1),Q=q===1?1:1-Math.pow(2,-10*q),ie=Math.floor(Q*w);x.textContent=ie.toLocaleString(),q<1?requestAnimationFrame(T):x.textContent=w.toLocaleString()};requestAnimationFrame(T)}),e.querySelectorAll(".dash-white-card").forEach(x=>{let p=x.querySelector('div[style*="rgba(56,189,248"]');if(p&&!x.querySelector(".empty-state-shadow")){x.classList.add("empty-state-container"),p.classList.add("empty-state-floating-card");let w=document.createElement("div");w.className="empty-state-shadow",p.parentNode.insertBefore(w,p.nextSibling)}})}function Ae(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let i=Math.abs(t),a=t<0?"-":"";return i<1e3?a+String(Math.round(t)):i<1e6?`${a}${(i/1e3).toFixed(1).replace(/\.0$/,"")}K`:i<1e9?`${a}${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${a}${(i/1e9).toFixed(1).replace(/\.0$/,"")}B`}function $t(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function Be(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function ot(){let e=o("#whatModal");e&&(e.hidden=!1)}function Te(){let e=o("#whatModal");e&&(e.hidden=!0)}function b(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:9999999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;display:block !important;",t.classList.add("show"),clearTimeout(b._t),b._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Ce(e){let t=()=>b("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()});else{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()}}async function fi(){let e=o("#setDisplayName")?.value.trim();if(e){let t=re();if(!t){me();return}try{let i=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!i.ok){let d=await i.json().catch(()=>({}));b(d.error||"Failed to update display name");return}g.appUser.name=e;let a=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),s={...a?JSON.parse(a):{},name:e,email:g.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(s)),sessionStorage.setItem("hea_session",JSON.stringify(s));let l=o("#sidebarUserName");l&&(l.textContent=e);let r=o("#topbarAvatar");r&&(r.textContent=e.split(" ").map(d=>d[0]).join("").slice(0,2).toUpperCase()||"HA"),b("Display name updated: "+e)}catch{b("Unable to reach server to update display name")}}}async function hi(e,t){g.cachedLinks=g.cachedLinks.filter(i=>i.id!==e&&i._id!==e&&i.slug!==t);try{let i=re();i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}})}catch{}b("Link deleted from database"),ne("links")}function bt(){let e=ke(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(s=>{let l=typeof s.clicks=="number"?s.clicks:Array.isArray(s.clicks)?s.clicks.length:0,r=typeof s.scans=="number"?s.scans:parseInt(s.scans,10)||0,d=s.dest||s.url||"";t+=`"${s.slug}","${(s.title||"").replace(/"/g,'""')}","${d.replace(/"/g,'""')}",${l},${r},"${s.createdAt||""}"
`});let i=new Blob([t],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(i),n=document.createElement("a");n.href=a,n.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(n),n.click(),document.body.removeChild(n),b("Analytics CSV report downloaded!")}function j(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function dt(e="Core PRO"){g.appUser.isPro=!0,g.appUser.plan=e;try{let a=JSON.parse(localStorage.getItem("hea_session")||"{}");a.isPro=!0,a.plan=e,localStorage.setItem("hea_session",JSON.stringify(a))}catch{}let t=o("#sidebarOrgName");t&&(t.innerHTML=`${(g.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO \u{1F451}</span>`);let i=o("#topbarProBadge");i&&(i.innerHTML=`<span>\u{1F451}</span> ${j(e)}`,i.onclick=null,i.style.background="",i.style.color="",i.style.borderColor="",i.style.cursor="default"),J(".topbar-upgrade-btn").forEach(a=>{a.innerHTML="\u{1F451} PRO Active",a.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),Mt()}var o,J,g,be=we(()=>{Ie();Tt();At();o=e=>document.querySelector(e),J=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});g={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(g.appUser.name=t.name),t.email&&(g.appUser.email=t.email),t.city&&(g.appUser.city=t.city),t.isp&&(g.appUser.isp=t.isp),t.email&&Bt(t.email)?(g.appUser.isPro=!0,g.appUser.isAdmin=!0,g.appUser.plan="Unlimited"):t.isPro&&(g.appUser.isPro=!0,g.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Do=gi(()=>{be();lt();Tt();Ie();oi();At();window.state=g;window.isUserPro=Qe;window.canCreateLinkOrQr=qt;window.recordFreeCreation=jt;window.canChatWithAssist=Ht;window.recordFreeChat=Ot;window.lockModalScroll=kt;window.unlockModalScroll=St;window.openCheckoutModal=rt;window.closeCheckoutModal=Fe;window.drawQR=wi;window.toast=b;window.copy=Ce;window.appShell={navigate:ne,setAppUser:Je,setProStatus:dt,isUserAuthenticated:Ye,openWhatModal:ot,closeWhatModal:Te,downloadQrPNG:Ft,downloadQrSVG:Ti,changeQrColor:Li,toast:b,copy:Ce,updateDisplayName:fi,deleteLink:hi,deleteQr:ui,deletePage:pi,addLinkToPage:Ki,exportAnalyticsCSV:bt};ki();try{let e=JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}");mt(e.language||localStorage.getItem("hea_language")||"auto");let t=e.token||localStorage.getItem("hea_token");t&&fetch("/api/auth/me",{headers:{Authorization:"Bearer "+t}}).then(i=>i.ok?i.json():null).then(i=>{i&&i.user&&i.user.language&&mt(i.user.language)}).catch(()=>{})}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{ni()}):ni()});Do();})();
