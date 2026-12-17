(()=>{var za=Object.create;var Ht=Object.defineProperty;var Ba=Object.getOwnPropertyDescriptor;var Ua=Object.getOwnPropertyNames;var Da=Object.getPrototypeOf,Ra=Object.prototype.hasOwnProperty;var we=(e,t)=>()=>(e&&(t=e(e=0)),t);var jt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),_a=(e,t)=>{for(var i in t)Ht(e,i,{get:t[i],enumerable:!0})},Ha=(e,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ua(t))!Ra.call(e,o)&&o!==i&&Ht(e,o,{get:()=>t[o],enumerable:!(a=Ba(t,o))||a.enumerable});return e};var qt=(e,t,i)=>(i=e!=null?za(Da(e)):{},Ha(t||!e||!e.__esModule?Ht(i,"default",{value:e,enumerable:!0}):i,e));function Ci(e){e.innerHTML=`

    <div class="create-link-wrap">

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:20px;">

        <h2 style="font-size:24px;font-weight:800;color:#0070f3;margin:0;">Create a new link</h2>

        <a href="#" style="color:#38bdf8;font-size:13px;font-weight:600;text-decoration:none;" onclick="alert('Bulk upload is available on the Pro plan')">Bulk upload <i class="hi hi-upload" aria-hidden="true"></i></a>

      </div>

      <!-- 1. Link details card -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;">

          <h3 style="margin:0;">Link details</h3>

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <div class="create-link-sub" style="margin-top:4px;">

          ${y.appUser.isPro?'<span style="color:#10b981;font-weight:700;"><i class="hi hi-crown" aria-hidden="true"></i> Core PRO Active: Unlimited short links &amp; custom back-halves</span>':`You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal('pro'); return false;">Upgrade for more</a>.`}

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

  `,n("#btnGenerateSlug").onclick=()=>{n("#newBackHalf").value=ze(6)},n("#btnSubmitNewLink").onclick=async()=>{let t=n("#newDestUrl").value.trim();if(!t){alert("Please enter a destination URL");return}let i=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!i.allowed){window.appShell.toast(i.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let a=n("#newBackHalf").value.trim()||ze(6),o=n("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),r=n("#newTagsSelect").value||"Website",s=n("#chkGenerateQR").checked,l=n("#btnSubmitNewLink");l&&(l.disabled=!0,l.textContent="Creating link...");let c=window.location.origin,u=re();if(!u){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let p=null;try{let b={dest:t,slug:a,title:o,tag:r,qr:s},v=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+u},body:JSON.stringify(b)}),d=await v.json();if(!v.ok){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast(d.error||"Failed to create link");return}d.link&&(p=Ve(d.link))}catch(b){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast(b.message||"Unable to reach server");return}p&&y.cachedLinks.unshift(p);let k=p&&p.url||`${c}/${a}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${k}`),navigator.clipboard.writeText(k).catch(()=>{}),ne("links")}}async function Nt(e,t,i,a={}){let o=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!o.allowed)return window.appShell.toast(o.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let r=t||ze(6),s=window.location.origin,l=re();if(!l)return window.appShell.toast("Please log in to create links"),null;let c=a.title||"Untitled "+new Date().toISOString().slice(0,10),u=a.tag||"Website",p={dest:e,slug:r,title:c,tag:u,qr:!0};a.utm&&(p.utm=a.utm);try{let k=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+l},body:JSON.stringify(p)}),b=await k.json();if(!k.ok||!b.link)return window.appShell.toast(b.error||"Failed to create link"),null;let v=Ve(b.link),d=v&&v.url||`${s}/${v.slug}`;return y.cachedLinks.unshift(v),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${d}`),navigator.clipboard.writeText(d).catch(()=>{}),y.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&ne("links"),v}catch(k){return window.appShell.toast(k.message||"Unable to reach server"),null}}function Ot(e){let t=Ce(),i=window.location.origin;e.innerHTML=`

    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Links</h2>
          <span class="view-header-badge" style="background:rgba(10,108,255,0.1);color:#0A6CFF;border:1px solid rgba(10,108,255,0.2);">
            <span><i class="hi hi-link" aria-hidden="true"></i></span> ${t.length} Active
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
      `:t.map(s=>{let l=s.realShort&&s.realShort!==s.dest&&s.realShort.length<60?s.realShort:`${i}/${s.slug||"lnk"}`,c=l.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${s.tag||"Website"}</span>
              <span style="font-size:12px;color:#64748b;">${s.createdAt||"Recent"}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${s.title||"Untitled Link"}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${l}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${c} \u2197</a>
            </div>
            ${s.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${s.dest}">\u21B3 <a href="${s.dest}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${s.dest}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof s.clicks=="number"?s.clicks:Array.isArray(s.clicks)?s.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${l}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" title="Add this link to a Bio Page" data-url="${String(l).replace(/"/g,"&quot;")}" data-title="${String(s.title||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}" onclick="window.appShell.addLinkToPage(this.dataset.url, this.dataset.title)"><img src="/images/bio-page-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> Add to page</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${s.id||s.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${s.id}', '${s.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let a=n("#linksSearchInput"),o=n("#linksTagSelect"),r=()=>{let s=(a?a.value:"").toLowerCase().trim(),l=(o?o.value:"").toLowerCase().trim();G(".qr-card-item").forEach(c=>{let u=c.textContent.toLowerCase(),p=!s||u.includes(s),k=!l||u.includes(l);c.style.display=p&&k?"flex":"none"})};a&&(a.oninput=r),o&&(o.onchange=r)}var Ft=we(()=>{me();Be()});function Ti(e){Ct=e}function $i(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function Na(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function We(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||Na(i)?($i(),null):t}catch{return $i(),null}}function Oa(e){let t=typeof e=="object"&&e||Ct||We();return t?t.role==="admin"||!!t.isAdmin:!1}function Ge(){try{let e=Ct||We();return!e||!e.email?!1:!!(Oa(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function Qt(){if(Ge())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function Wt(){if(Ge())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{m("Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function Gt(){if(Ge())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function Yt(){if(Ge())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function Ai(e,t,i="#0e1a33",a="#ffffff",o=256){if(typeof qrcode!="function"||!e)return;let r=qrcode(0,"M");r.addData(t),r.make();let s=r.getModuleCount(),l=2,c=o/(s+2*l);e.width=e.height=o;let u=e.getContext("2d");u.fillStyle=a,u.fillRect(0,0,o,o),u.fillStyle=i;for(let p=0;p<s;p++)for(let k=0;k<s;k++)r.isDark(p,k)&&u.fillRect(Math.floor((l+k)*c),Math.floor((l+p)*c),Math.ceil(c),Math.ceil(c))}function $t(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function Lt(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function kt(e={}){let t=We(),i=t&&t.token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||"";return i?{...e,Authorization:"Bearer "+i}:e}async function Fa(){if(Ue)return Ue;try{let t=await(await fetch("/api/plans")).json();Ue={},(t.plans||[]).forEach(i=>{Ue[i.planKey]=i})}catch{Ue=null}return Ue}function Va(e){let t=e.limits||{},i=(o,r)=>o<0?`Unlimited ${r}`:`${Number(o).toLocaleString("en-US")} ${r}`,a=[i(t.links,"links"),i(t.qrCodes,"QR codes"),i(t.bioPages,"bio pages"),`${t.analyticsRetentionDays}-day analytics`];return t.seats>1&&a.push(`${t.seats} team seats`),t.auditLogs&&a.push("audit logs"),t.sso&&a.push("SSO"),a.join(" \xB7 ")}function St(){let e=n("#checkoutModal");if(!e||!Ue)return;let t=ct==="annual",i=0;["pro","business","enterprise"].forEach(s=>{let l=Ue[s];if(!l)return;let c=n(`#price${s[0].toUpperCase()}${s.slice(1)}`);c&&(c.innerHTML=t?`${Vt(l.priceAnnual,l.currency)}<small>/year</small>`:`${Vt(l.priceMonthly,l.currency)}<small>/month</small>`);let u=e.querySelector(`[data-plan-name="${s}"]`);u&&(u.textContent=l.name);let p=e.querySelector(`[data-plan-desc="${s}"]`);p&&(p.textContent=Va(l)),l.priceMonthly>0&&(i=Math.max(i,Math.round((1-l.priceAnnual/(l.priceMonthly*12))*100)))});let a=n("#annualSaveBadge");a&&(a.textContent=i>0?`Save ${i}%`:"");let o=Ue[tt],r=n("#checkoutSummary");if(r&&o){let s=t?o.priceAnnual:o.priceMonthly;r.textContent=`${o.name}: you pay ${Vt(s,o.currency)} once for ${t?"1 year":"1 month"} of access.`}}function dt(e="pro"){tt=(e||"pro").toLowerCase();let t=n("#checkoutModal");if(!t)return;G('input[name="checkoutPlan"]',t).forEach(a=>{let o=a.closest(".checkout-plan-card");a.checked=a.value===tt,o?.classList.toggle("active",a.checked)});let i=n("#btnSandboxPay");i&&(i.hidden=!0),t.removeAttribute("hidden"),t.hidden=!1,t.style.setProperty("display","flex","important"),t.style.setProperty("opacity","1","important"),t.style.setProperty("pointer-events","auto","important"),$t(),Fa().then(St)}function Qe(){let e=n("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.removeProperty("display"),e.style.removeProperty("opacity"),e.style.removeProperty("pointer-events"),Lt())}async function Li(e){try{let i=await fetch("/api/auth/refresh",{method:"POST",headers:kt()}),a=i.ok?await i.json():null,r={...We()||{},...a&&a.user?a.user:{},isPro:!0,plan:e.plan,isVerified:!0};a&&a.token&&(r.token=a.token,localStorage.setItem("hea_token",a.token),sessionStorage.setItem("hea_token",a.token)),ja.set("hea_session",r),qa.set("hea_session",r)}catch{}try{window.state&&window.state.appUser&&Object.assign(window.state.appUser,{isPro:!0,plan:e.plan})}catch{}ht(e.plan);let t=e.planExpiresAt?` until ${new Date(e.planExpiresAt).toLocaleDateString()}`:"";m(`Payment confirmed \u2014 ${e.plan} is active${t}.`)}function Ei(){document.addEventListener("click",r=>{if(r.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")){let l=We();if(l&&l.isPro)return;r.preventDefault(),dt("pro")}}),document.addEventListener("keydown",r=>{if(r.key!=="Enter"&&r.key!==" ")return;r.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")&&(r.preventDefault(),dt("pro"))});let e=n("#checkoutModal");if(!e)return;n("#checkoutCloseBtn")?.addEventListener("click",Qe),e.addEventListener("click",r=>{r.target===e&&Qe()}),window.addEventListener("keydown",r=>{r.key==="Escape"&&!e.hidden&&Qe()}),e.addEventListener("wheel",r=>r.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",r=>r.stopPropagation(),{passive:!0});let t=n("#cycleMonthly"),i=n("#cycleAnnual");t?.addEventListener("click",()=>{ct="monthly",t.classList.add("active"),i?.classList.remove("active"),St()}),i?.addEventListener("click",()=>{ct="annual",i.classList.add("active"),t?.classList.remove("active"),St()}),G(".checkout-plan-card",e).forEach(r=>{r.addEventListener("click",()=>{G(".checkout-plan-card",e).forEach(l=>l.classList.remove("active")),r.classList.add("active");let s=r.querySelector('input[type="radio"]');s&&(s.checked=!0,tt=s.value),St()})});let a=n("#btnStripeCheckout");a?.addEventListener("click",async()=>{let r=a.innerHTML;a.disabled=!0,a.innerHTML='<span style="color:#fff"><i class="hi hi-hourglass" aria-hidden="true"></i> Opening secure payment\u2026</span>';try{let s=await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:kt({"Content-Type":"application/json"}),body:JSON.stringify({plan:tt,billingCycle:ct})}),l=await s.json().catch(()=>({}));if(s.status===401){m("Please log in again to upgrade.");return}if(l.url){window.location.href=l.url;return}if(l.demoMode){let c=n("#btnSandboxPay");c&&(c.hidden=!1)}m(l.message||l.error||"Unable to open payment. Please try again.")}catch{m("Connection error. Please try again.")}finally{a.disabled=!1,a.innerHTML=r}}),n("#btnSandboxPay")?.addEventListener("click",async()=>{let r=`sandbox_${Date.now().toString(36)}`,s=await fetch(`/api/stripe/verify-session/${r}?plan=${encodeURIComponent(tt)}&cycle=${ct}`,{headers:kt()}),l=await s.json().catch(()=>({}));if(!s.ok||!l.verified){m(l.error||"Sandbox upgrade failed");return}Qe(),await Li(l)}),setTimeout(async()=>{let r=window.location.hash||"";if(!r.includes("checkout-success"))return;let s=new URLSearchParams(r.split("?")[1]||"").get("session_id");if(s){try{let l=await fetch(`/api/stripe/verify-session/${encodeURIComponent(s)}`,{headers:kt()}),c=await l.json().catch(()=>({}));l.ok&&c.verified?await Li(c):m(c.error||"We could not confirm the payment yet. Refresh in a minute or contact support.")}catch{m("Could not confirm the payment. Refresh the page to try again.")}window.location.hash="#dashboard"}},400)}var Ct,ja,qa,ct,tt,Ue,Vt,pt=we(()=>{me();Ct=null;ja={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},qa={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};Ct=We();window.isUserPro=Ge;window.canCreateLinkOrQr=Qt;window.recordFreeCreation=Wt;window.canChatWithAssist=Gt;window.recordFreeChat=Yt;window.lockModalScroll=$t;window.unlockModalScroll=Lt;ct="monthly",tt="pro",Ue=null,Vt=(e,t)=>(String(t||"PKR").toUpperCase()==="PKR"?"Rs ":`${String(t).toUpperCase()} `)+Number(e||0).toLocaleString("en-US");window.openCheckoutModal=dt;window.closeCheckoutModal=Qe});function Qa(){if(document.getElementById(Mi))return;let e=document.createElement("style");e.id=Mi,e.textContent=`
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
  `,document.head.appendChild(e)}function $e(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Et(e){let t="link",i="7d",a=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let o=new Date().getHours(),r=o<12?"Good morning":o<18?"Good afternoon":"Good evening",s=$e((y.appUser.name||"Account").split(" ")[0]);e.innerHTML=`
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
              <span><i class="hi hi-crown" aria-hidden="true"></i></span> Pro Active
            </div>
          </div>

          <div class="hero-main-row">
            <div class="hero-text-block">
              <h2 class="hero-greeting-title">${r}, ${s}! <i class="hi hi-rocket" aria-hidden="true"></i></h2>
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
  `,Qa();let l=!1,c=!1,u=0,p=C=>e.querySelector("#"+C);function k(){c=!0,Tt.forEach(({card:C,val:P,trend:A})=>{let T=p(C);T&&(T.classList.add("is-loading"),T.setAttribute("aria-busy","true"));let R=p(P);R&&(R.innerHTML='<span class="hea-skel" role="img" aria-label="Loading" style="width:2.6em;height:0.85em;"></span>');let Q=p(A);Q&&(Q.innerHTML='<span class="hea-skel" style="width:2.6em;height:1em;"></span>')})}function b(){c=!1,Tt.forEach(({card:C})=>{let P=p(C);P&&(P.classList.remove("is-loading"),P.setAttribute("aria-busy","false"))})}function v(){b(),Tt.forEach(({card:C,val:P,trend:A})=>{let T=p(P);T&&(T.textContent="\u2014");let R=p(A);R&&(R.textContent="");let Q=p(C);Q&&(Q.title="Couldn't load data. Retrying automatically\u2026")})}k();let d=e.querySelector(".dashboard-v2-container");d&&d.addEventListener("click",C=>{let P=C.target.closest("[data-copy]");if(!P||!d.contains(P))return;C.preventDefault();let A=P.getAttribute("data-copy")||"";window.appShell&&typeof window.appShell.copy=="function"?window.appShell.copy(A):Le(A)});async function g(C=i,{showLoader:P=!1}={}){i=C;let A=++u;P&&k();let T=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),R={"Content-Type":"application/json"};T&&(R.Authorization="Bearer "+T);try{let Q=await fetch(`/api/dashboard/summary?range=${encodeURIComponent(C)}&tz=${encodeURIComponent(a)}`,{headers:R});if(A!==u)return;if(!Q.ok)throw new Error("HTTP "+Q.status);let ue=await Q.json();if(A!==u)return;b(),Tt.forEach(({card:Z})=>{let se=p(Z);se&&se.removeAttribute("title")}),L(ue),l=!0}catch(Q){if(A!==u)return;console.warn("[Dashboard] Summary fetch error:",Q),(c||!l)&&v()}}function L(C){if(!C)return;let P=C.totals||{},A=C.trends||{},T=n("#kpiTotalLinksVal");T&&(T.textContent=At(P.links||0));let R=n("#kpiTotalLinksTrend");R&&(R.textContent=De(A.linksPct));let Q=n("#kpiTotalClicksVal");Q&&(Q.textContent=Pe(P.humanClicks||0));let ue=n("#kpiTotalClicksTrend");ue&&(ue.textContent=De(A.clicksPct));let Z=n("#kpiUniqueVisitorsVal");Z&&(Z.textContent=Pe(P.uniqueVisitors||0));let se=n("#kpiUniqueVisitorsTrend");se&&(se.textContent=De(A.visitorsPct));let ge=n("#kpiTopPerformerVal");if(ge)if(C.topPerformer&&C.topPerformer.clicks>0){ge.textContent=Pe(C.topPerformer.clicks);let be=ge.closest(".kpi-card");be&&(be.title=`${C.topPerformer.title||C.topPerformer.slug} (${C.topPerformer.clicks} clicks)`)}else ge.textContent="0";let fe=n("#kpiTopPerformerTrend");fe&&(fe.textContent=C.topPerformer&&C.topPerformer.clicks>0?C.topPerformer.slug||"Top":"\u2014");let W=n("#homePlanBadge");W&&C.plan&&(C.plan.isPaid?(W.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${$e(C.plan.badge||C.plan.name)}`,W.style.background="",W.style.color="",W.style.borderColor=""):(W.innerHTML='<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade',W.style.background="linear-gradient(135deg, #0070f3, #0050d0)",W.style.color="#ffffff",W.style.borderColor="transparent",W.style.cursor="pointer"));let ae=C.activeNow&&C.activeNow.visitors?C.activeNow.visitors:0,h=n("#homeLiveDot"),w=n("#homeLiveText"),j=n("#homeLiveAvatars"),F=n("#homeLiveMoreText");w&&(ae>0?(w.textContent=`Live Activity \xB7 ${ae} visitor${ae===1?"":"s"} right now`,h&&(h.style.background="#10b981"),j&&(j.style.display="flex",j.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${ae>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${ae>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),F&&ae>3?(F.style.display="inline",F.textContent=`+${ae-3} more`):F&&(F.style.display="none")):(w.textContent="Live Activity \xB7 No active visitors right now",h&&(h.style.background="#94a3b8"),j&&(j.style.display="none"),F&&(F.style.display="none"))),E(C.timeseries||[]),B(C.timeseries||[],C.peak,A.clicksPct);let M=n("#overviewVisitorsNum");M&&(M.textContent=Pe(P.uniqueVisitors||0));let oe=n("#overviewVisitorsPct");oe&&(oe.textContent=De(A.visitorsPct));let de=n("#overviewClicksNum");de&&(de.textContent=Pe(P.humanClicks||0));let Ee=n("#overviewClicksPct");Ee&&(Ee.textContent=De(A.clicksPct));let xe=n("#overviewLinksNum");xe&&(xe.textContent=At(P.links||0));let D=n("#overviewLinksPct");D&&(D.textContent=De(A.linksPct));let ee=n("#overviewAvgClicksNum");ee&&(ee.textContent=String(P.avgClicksPerLink||0));let I=n("#overviewAvgClicksPct");I&&(I.textContent=P.links>0?"avg/link":"\u2014"),H(C.recentLinks||[]),N(C.referrers||[],P.humanClicks||0)}function E(C){let P=new Date,A=n("#homeCalTitle");if(A){let fe=P.toLocaleString("en-US",{month:"long",year:"numeric"});A.innerHTML=`<img src="/images/calendar-3d.png" alt="" width="22" height="22" style="width:22px;height:22px;object-fit:contain;" /> ${fe}`}let T=n("#homeCalGrid");if(!T)return;let R=new Date,ue=(R.getDay()+6)%7,Z=new Date(R);Z.setDate(R.getDate()-ue);let se=["MON","TUE","WED","THU","FRI","SAT","SUN"],ge="";for(let fe=0;fe<7;fe++){let W=new Date(Z);W.setDate(Z.getDate()+fe);let ae=W.toDateString()===R.toDateString(),h=W.getFullYear(),w=String(W.getMonth()+1).padStart(2,"0"),j=String(W.getDate()).padStart(2,"0"),F=`${h}-${w}-${j}`,M=C.find(de=>(de.date||de.t||"").startsWith(F)),oe=M&&M.clicks||0;ge+=`
        <div class="cal-day-col ${ae?"active":""}" data-date="${F}" title="${oe} click${oe===1?"":"s"}" style="cursor:pointer;" onclick="this.parentElement.querySelectorAll('.cal-day-col').forEach(c => c.classList.remove('active')); this.classList.add('active');">
          <span class="cal-day-name">${se[fe]}</span>
          <span class="cal-day-number">${W.getDate()}</span>
          <span style="font-size:9px;color:${ae?"#ffffff":"#94a3b8"};font-weight:700;margin-top:2px;">${oe>0?Pe(oe):"0"}</span>
        </div>
      `}T.innerHTML=ge}function B(C,P,A){let T=n("#homeVelocityTrendBadge");if(T){let D=De(A);T.textContent=D,A!=null&&!isNaN(A)?(T.style.background=A>=0?"#dcfce7":"#fee2e2",T.style.color=A>=0?"#16a34a":"#dc2626"):(T.style.background="#e2e8f0",T.style.color="#64748b")}let R=n("#homeVelocityArea"),Q=n("#homeVelocityLine"),ue=n("#homeVelocityDots"),Z=n("#homeVelocityXAxis"),se=n("#homeVelocityTooltip");if(!C||C.length===0){Q&&Q.setAttribute("d","M 38 80 L 325 80"),R&&R.setAttribute("d",""),ue&&(ue.innerHTML=""),Z&&(Z.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),se&&(se.style.display="none");return}let ge=P&&P.clicks>0?C.findIndex(D=>(D.t||D.date)===P.t):-1,fe=Math.max(P?P.clicks:0,5),W=38,ae=325,h=18,w=80,j=ae-W,F=w-h,M=C.map((D,ee)=>{let I=W+ee/Math.max(C.length-1,1)*j,be=D.clicks||0,ke=w-be/fe*F;return{x:I,y:ke,label:D.label||D.date||D.t||"",clicks:be}}),oe=`M ${M[0].x.toFixed(1)} ${M[0].y.toFixed(1)}`;for(let D=1;D<M.length;D++){let ee=M[D-1],I=M[D],be=ee.x+(I.x-ee.x)/2,ke=ee.y,Pa=ee.x+(I.x-ee.x)/2,Ia=I.y;oe+=` C ${be.toFixed(1)} ${ke.toFixed(1)}, ${Pa.toFixed(1)} ${Ia.toFixed(1)}, ${I.x.toFixed(1)} ${I.y.toFixed(1)}`}let de=M[M.length-1],Ee=`${oe} L ${de.x.toFixed(1)} ${w} L ${M[0].x.toFixed(1)} ${w} Z`;Q&&Q.setAttribute("d",oe),R&&R.setAttribute("d",Ee);let xe="";if(M.forEach((D,ee)=>{let I=ee===ge;xe+=`
        <circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="${I?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${I?"2":"1.5"}">
          <title>${$e(D.label)}: ${D.clicks} clicks</title>
        </circle>
      `}),ue&&(ue.innerHTML=xe),se)if(ge>=0&&M[ge]){let D=M[ge],ee=(D.x/340*100).toFixed(1);se.style.left=`${ee}%`,se.style.top=`${Math.max(D.y-20,2).toFixed(1)}px`,se.textContent=Pe(P.clicks),se.style.display="block"}else se.style.display="none";if(Z){let D="",ee=Math.ceil(M.length/7);for(let I=0;I<M.length;I+=ee){let be=M[I],ke=I===ge;D+=`<span style="font-size:9px;color:${ke?"#0A6CFF":"#94a3b8"};font-weight:${ke?"800":"600"};">${$e(be.label)}</span>`}Z.innerHTML=D}}function H(C){let P=n("#homeRecentLinksList");if(!P)return;if(!C||C.length===0){P.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let A="";C.slice(0,5).forEach(T=>{let R=T.dest||"",Q=T.shortUrl||`/${T.slug}`,ue=Q.replace(/^https?:\/\//,""),Z=T.clicks||0,se="M 2 14 L 40 14";if(Array.isArray(T.sparkline)&&T.sparkline.length>1){let ge=Math.max(...T.sparkline,1);se="M "+T.sparkline.map((W,ae)=>{let h=2+ae/(T.sparkline.length-1)*38,w=16-W/ge*12;return`${h.toFixed(1)} ${w.toFixed(1)}`}).join(" L ")}A+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box"><i class="hi hi-link" aria-hidden="true"></i></div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${$e(R)}">${$e(R)}</span>
              <a href="${$e(Q)}" target="_blank" rel="noopener" class="recent-short-slug">${$e(ue)}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${Pe(Z)} click${Z===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${se}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" data-copy="${$e(Q)}"><i class="hi hi-copy" aria-hidden="true"></i></button>
          </div>
        </div>
      `}),P.innerHTML=A}function N(C,P){let A=n("#homeReferrersBody");if(!A)return;if(!C||C.length===0||P===0){A.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let T=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],R=2*Math.PI*36,Q=0,ue="",Z="";C.forEach((fe,W)=>{let ae=T[W%T.length],h=Math.max(0,Math.min(100,Number(fe.percent)||0)),w=h/100*R,j=R-w;ue+=`
        <circle cx="50" cy="50" r="36" stroke="${ae}" stroke-width="14" fill="none"
                stroke-dasharray="${w.toFixed(1)} ${j.toFixed(1)}" stroke-dashoffset="${(-Q).toFixed(1)}"/>
      `,Q+=w,Z+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${ae};"></span>
            <span>${$e(fe.name||"Direct")}</span>
          </div>
          <span class="legend-val">${h}%</span>
        </div>
      `});let se=C[0]||{name:"Direct",percent:100},ge=Math.max(0,Math.min(100,Number(se.percent)||0));A.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${ue}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${ge}%</span>
          <span class="donut-pct-label">${$e(se.name||"Direct")}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${Z}
      </div>
    `}let te=n("#homeOverviewRangeSelect"),J=n("#topbarRangeSelect"),f=C=>{te&&(te.value=C),J&&(J.value=C),g(C,{showLoader:!0})};te&&(te.value=i,te.onchange=C=>f(C.target.value)),J&&(J.value=i,J.onchange=C=>f(C.target.value)),g(i),window.__heaLivePollTimer=setInterval(()=>{document.body.contains(e)?g(i):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let S=n("#tabShortLinkOpt"),x=n("#tabQrCodeOpt"),$=n("#homeShortenInput"),ie=n("#homeInputIcon"),U=n("#homeHeroGraphicImg");S&&x&&$&&(S.onclick=()=>{t="link",S.classList.add("active"),x.classList.remove("active"),$.placeholder="Paste destination URL to generate a short link...",ie&&(ie.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),U&&(U.src="/images/link-3d.png")},x.onclick=()=>{t="qr",x.classList.add("active"),S.classList.remove("active"),$.placeholder="Enter a URL to create a Vector QR Code...",ie&&(ie.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),U&&(U.src="/images/qr-3d.jpg")});let Y=n("#homeShortenForm");Y&&(Y.onsubmit=async C=>{C.preventDefault();let P=n("#homeShortenInput").value.trim(),A=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!P)return;let T=n("#homeSubmitBtn");T&&(T.disabled=!0,T.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let R=await Nt(P,"",A),Q=R&&R.id||"lnk_"+Date.now();ne("qr-detail",Q)}else{let R=await Nt(P,"",A),Q=n("#homeShortenResult");if(Q&&R){let ue=R.realShort&&R.realShort!==P?R.realShort:R.url&&R.url!==P?R.url:`${window.location.protocol}//${A}/${R.slug}`,Z=$e(ue);Q.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;flex:1 1 180px;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${Z}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;word-break:break-all;">${Z}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" data-copy="${Z}" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${Z}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,Q.style.display="block",n("#homeShortenInput")&&(n("#homeShortenInput").value=""),g(i)}}}finally{T&&(T.disabled=!1,T.innerHTML="<span>Create Now</span> \u2192")}})}var Mi,Tt,Pi=we(()=>{me();Be();Ft();pt();Mi="hea-kpi-loading-style";Tt=[{card:"kpiCardLinks",val:"kpiTotalLinksVal",trend:"kpiTotalLinksTrend"},{card:"kpiCardClicks",val:"kpiTotalClicksVal",trend:"kpiTotalClicksTrend"},{card:"kpiCardVisitors",val:"kpiUniqueVisitorsVal",trend:"kpiUniqueVisitorsTrend"},{card:"kpiCardTopPerformer",val:"kpiTopPerformerVal",trend:"kpiTopPerformerTrend"}]});function ut(e,t){let i=window.location.origin,a=Ce(),o=t||(a.length===0?"empty":"list");function r(){if(o==="empty"){e.innerHTML=`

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

      `,n("#btnLaunchQrForm").onclick=()=>{o="create",r()};let d=n("#btnViewAllQr");d&&(d.onclick=()=>{o="list",r()});return}if(o==="create"){e.innerHTML=`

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

      `,setTimeout(()=>{let d=n("#qrCreatePreviewCanvas");d&&typeof window.drawQR=="function"&&window.drawQR(d,window.location.origin,"#00d2ff","#ffffff",180)},30),n("#btnBackToQrList").onclick=()=>{o="list",r()},n("#btnCancelQrCreate").onclick=()=>{o="list",r()},n("#btnDesignYourCode").onclick=async()=>{let d=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!d.allowed){window.appShell.toast(d.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let g=n("#qrInputDest").value.trim(),L=n("#qrInputTitle").value.trim()||"Custom QR Code";if(!g){alert("Please enter destination URL");return}let E=ze(6),B=`${i}/${E}`,H=re();if(!H){window.appShell.toast("Please log in to create QR codes");return}let N={id:"lnk_"+Date.now(),title:L,dest:g,slug:E,url:B,realShort:B,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let[te,J]=await Promise.all([fetch("/api/qrs",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+H},body:JSON.stringify({title:L,dest:g,color:y.appUser&&y.appUser.selectedQrColor||"#0070f3"})}),fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+H},body:JSON.stringify({dest:g,slug:E,title:L,tag:"QR Campaign",qr:!0,realShort:B})})]);if(!J.ok){let S=await J.json().catch(()=>({}));window.appShell.toast(S.error||"Failed to create QR code");return}let f=await J.json();if(f&&f.link&&(N=Ve(f.link)),te&&te.ok){let S=await te.json();S&&S.qr&&(S.qr._id||S.qr.id)&&(N.qrId=S.qr._id||S.qr.id,N.id=N.qrId)}}catch(te){window.appShell.toast(te.message||"Unable to reach server");return}y.cachedLinks.unshift(N),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),ne("qr-detail",N.id)};return}e.innerHTML=`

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

        ${(()=>{let d=window.location.origin;return a.map((g,L)=>{let B=(g.realShort&&g.realShort!==g.dest&&g.realShort.length<60?g.realShort:`${d}/${g.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${g.createdAt||""}" data-scans="${g.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${g.id}')">
                  <canvas id="qrCardCanvas_${L}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);"><i class="hi hi-globe" aria-hidden="true"></i> ${g.tag||"Website"}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${g.id}')">${g.title}</h4>
                  <div class="qr-dest-text" title="${g.dest}">\u21B3 ${g.dest}</div>
                  <div class="qr-meta-row">
                    <span><i class="hi hi-qr" aria-hidden="true"></i> ${g.scans||0} scans</span>
                    <span><i class="hi hi-calendar" aria-hidden="true"></i> ${g.createdAt}</span>
                    <span title="${B}"><i class="hi hi-link" aria-hidden="true"></i> ${B}</span>
                    <span><i class="hi hi-tag" aria-hidden="true"></i> No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${g.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${g.slug}', ${L})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${g.qrId||g.id||""}', '${g.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,n("#btnNewQrHero").onclick=()=>{o="create",r()};let s=n("#qrSearchInput"),l=n("#btnQrDateFilter"),c=n("#btnQrExtraFilter"),u=0,p=0,k=()=>{let d=(s?s.value:"").toLowerCase(),g=Date.now();G(".qr-card-item").forEach(L=>{let E=!d||L.textContent.toLowerCase().includes(d),B=!0;if(u>0){let te=Date.parse(L.dataset.created||"");isNaN(te)||(B=g-te<=u*864e5)}let H=!0,N=parseInt(L.dataset.scans||"0",10)||0;p===1&&(H=N>0),p===2&&(H=N===0),L.style.display=E&&B&&H?"flex":"none"})};if(s&&(s.oninput=k),l){let d=[0,1,7,30],g={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};l.onclick=()=>{u=d[(d.indexOf(u)+1)%d.length];let L=l.querySelector("span");L&&(L.textContent=g[u]),l.style.borderColor=u>0?"#0070f3":"",l.style.color=u>0?"#0070f3":"",k()}}if(c){let d=["Add filters","Filter: Has scans","Filter: 0 scans"];c.onclick=()=>{p=(p+1)%3;let g=c.querySelector("span");g&&(g.textContent=d[p]),c.style.borderColor=p>0?"#0070f3":"",c.style.color=p>0?"#0070f3":"",k()}}let b=n("#btnQrToolbarHide");if(b){let d=!1;b.onclick=()=>{d=!d,b.classList.toggle("is-active",d),p=d?1:0,k(),m(d?"Hiding QR codes with 0 scans":"Showing all active QR codes")}}let v=n("#btnQrToolbarTag");if(v){let d=["","website","marketing","qr campaign","social"],g=0;v.onclick=()=>{g=(g+1)%d.length;let L=d[g];v.classList.toggle("is-active",!!L);let E=v.querySelector("span");E&&(E.textContent=L?`Tag: ${L[0].toUpperCase()+L.slice(1)}`:"Tag"),s&&(s.value=L,k())}}setTimeout(()=>{a.forEach((d,g)=>{let L=n(`#qrCardCanvas_${g}`);L&&typeof window.drawQR=="function"&&window.drawQR(L,d.realShort||d.url||d.dest||d.url||i+"/"+(d.slug||""),y.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}r()}function Ii(e,t){let i=window.location.origin;y.activeQrId=t||"";let a=Ce(),o=a.find(r=>r.id===y.activeQrId||r.slug===y.activeQrId)||a[0];if(!o){ne("qr","create");return}e.innerHTML=`

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div class="qr-detail-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">

      <div class="qr-detail-title-grp" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;flex-shrink:0;" onclick="window.appShell.navigate('qr')">\u2190</button>

        <h2 style="font-size:22px;font-weight:800;color:#0070f3;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${o.title}</h2>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="Edit title" onclick="alert('Editing QR code title')"><i class="hi hi-edit" aria-hidden="true"></i></button>

        <button class="topbar-icon-btn" style="flex-shrink:0;" title="More">\xB7\xB7\xB7</button>

      </div>

      <div class="qr-detail-dl-grp" style="display:flex;gap:10px;flex-wrap:wrap;">

        <button class="auth-submit-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrPNG('${o.slug}')">

          <span><i class="hi hi-download" aria-hidden="true"></i></span> Download PNG

        </button>

        <button class="sso-btn" style="width:auto;margin:0;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;" onclick="window.appShell.downloadQrSVG('${o.slug}')">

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

          <div style="color:#0070f3;font-size:13px;word-break:break-all;">\u21B3 ${o.dest}</div>

        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Short link</div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#0070f3;font-size:14px;font-weight:700;">${(o.realShort&&o.realShort!==o.dest&&o.realShort.length<60?o.realShort:i+"/"+(o.slug||"lnk")).replace(/^https?:\/\//,"")}</span>
            <button class="sso-btn" style="width:auto;padding:2px 8px;font-size:11px;" onclick="window.appShell.copy('${o.realShort&&o.realShort!==o.dest&&o.realShort.length<60?o.realShort:i+"/"+(o.slug||"lnk")}')"><i class="hi hi-copy" aria-hidden="true"></i> Copy</button>
          </div>
        </div>

        <div style="margin-bottom:16px;">

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Tags</div>

          <div style="color:#64748b;font-size:13px;"><i class="hi hi-tag" aria-hidden="true"></i> ${o.tag||"No tags"}</div>

        </div>

        <div>

          <div style="font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:4px;">Created on</div>

          <div style="color:#64748b;font-size:13px;">${o.createdAt}</div>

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

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${r};border:2px solid ${y.appUser.selectedQrColor===r?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${r}')"></button>

          `).join("")}

        </div>

        <button class="sso-btn" style="width:auto;padding:8px 20px;color:#0070f3;border-color:rgba(0,112,243,0.3);font-weight:600;margin-bottom:14px;" onclick="window.appShell.toast('Custom QR design saved!')">

          <i class="hi hi-palette" aria-hidden="true"></i> Customize frame &amp; colors

        </button>

        <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">

          <span style="color:#0070f3;font-size:13px;font-weight:700;">${(o.realShort&&o.realShort!==o.dest?o.realShort:o.slug?i.replace(/^https?:\/\//,"")+"/"+o.slug:o.dest||"").replace(/^https?:\/\//,"")}</span>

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

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;word-break:break-word;">Code analytics \u2014 ${o.dest.slice(0,45)}...</h3>

          <a href="#analytics" style="color:#0070f3;font-size:13px;font-weight:600;text-decoration:none;">\u21C4 Switch to all links</a>

        </div>

        <div class="qr-analytics-controls" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;"><i class="hi hi-calendar" aria-hidden="true"></i> Time Period: Last 7 days</button>

          <button class="sso-btn" style="width:auto;padding:6px 14px;font-size:13px;color:#fbbf24;border-color:rgba(251,191,36,0.3);">

            <i class="hi hi-crown" style="color:#f59e0b" aria-hidden="true"></i> Compare to a QR Code \u2197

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

  `,setTimeout(()=>{let r=n("#qrDetailCanvas");r&&typeof window.drawQR=="function"&&window.drawQR(r,o.realShort||o.url||o.dest||o.url||i+"/"+(o.slug||""),y.appUser.selectedQrColor||"#ff007f","#ffffff",200)},50)}function zi(e){y.appUser.selectedQrColor=e;let t=n("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,"https://tinyurl.com/3WeOEOz",e,"#ffffff",200),m(`QR code color updated to ${e}`)}function Jt(e,t){let i=(typeof t=="number"?n(`#qrCardCanvas_${t}`):null)||n("#qrDetailCanvas")||n("#qrCardCanvas_0")||n("#qrScanMeCanvas");if(i){let a=document.createElement("a");a.href=i.toDataURL("image/png"),a.download=`healink-qr-${e||"code"}.png`,a.click(),m("Downloaded high-resolution SCAN ME QR code (PNG)!")}else m("Downloaded high-resolution SCAN ME QR code (PNG)!")}function Bi(e){let t=n("#qrDetailCanvas")||n("#qrCardCanvas_0")||n("#qrScanMeCanvas");if(!t){m("Downloaded QR vector SVG!");return}try{let i=t.width||200,a=t.height||200,s=t.getContext("2d").getImageData(0,0,i,a).data,l="",c=Math.max(1,Math.floor(i/35));for(let v=0;v<a;v+=c)for(let d=0;d<i;d+=c){let g=(v*i+d)*4,L=s[g],E=s[g+1],B=s[g+2];if(s[g+3]>100&&(L<240||E<240||B<240)){let N="#"+(16777216+(L<<16)+(E<<8)+B).toString(16).slice(1);l+=`<rect x="${d}" y="${v}" width="${c}" height="${c}" fill="${N}"/>
`}}let u=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${i}" height="${a}" viewBox="0 0 ${i} ${a}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${l}

</svg>`,p=new Blob([u],{type:"image/svg+xml;charset=utf-8"}),k=URL.createObjectURL(p),b=document.createElement("a");b.href=k,b.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(k),m("Downloaded print-ready Vector QR Code (SVG)!")}catch{Jt(e)}}var Mt=we(()=>{me();Be();pt()});var Kt=jt((jo,Di)=>{"use strict";var Ui={edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',click:'<path d="M9 9l5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5.1M5.1 8 2.2 7.2M14 4.1 12 6.2M6.2 12l-2.1 2"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76V6h6v4.76a2 2 0 0 0 .55 1.38L18 15H6l2.45-2.86A2 2 0 0 0 9 10.76z"/><path d="M8 6h8"/>',up:'<polyline points="18 15 12 9 6 15"/>',down:'<polyline points="6 9 12 15 18 9"/>',grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',check:'<polyline points="20 6 9 17 4 12"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',back:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/>',tablet:'<rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/>',monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',alert:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',warning:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',chart:'<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',trending:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',crown:'<path d="M2 18h20"/><path d="M3 18 2 7l5.5 4L12 4l4.5 7L22 7l-1 11z"/>',sparkles:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.26A7 7 0 0 0 12 2z"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',brain:'<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a3 3 0 0 0-3 3v1a3 3 0 0 0 0 6v1a3 3 0 0 0 3 3h.5A2.5 2.5 0 0 0 12 21V4.5A2.5 2.5 0 0 0 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3h-.5A2.5 2.5 0 0 1 12 21"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',hourglass:'<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',sprout:'<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c0-3.5-2.5-6-7-6 0 4 2.5 6 7 6z"/><path d="M12 10c0-3 2-5.5 6-5.5 0 3.5-2 5.5-6 5.5z"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',flask:'<path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/>',menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',tag:'<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',shuffle:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',vector:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.59 7.59"/><circle cx="11" cy="11" r="2"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',card:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',thumbsUp:'<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',thumbsDown:'<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',puzzle:'<path d="M19.44 13.1A2 2 0 1 0 20 9.5h-1V6a1 1 0 0 0-1-1h-3.5v-.5a2 2 0 1 0-4 0V5H7a1 1 0 0 0-1 1v3.5h.5a2 2 0 1 1 0 4H6V17a1 1 0 0 0 1 1h3.5v-.5a2 2 0 1 1 4 0v.5H18a1 1 0 0 0 1-1v-3.5h.44z"/>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',gamepad:'<line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',notebook:'<path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M16 2v20"/>',smartphoneAdd:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'};function Wa(e,t=16,i=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;vertical-align:middle;${i}">${Ui[e]||""}</svg>`}function Ga(e,t=8){return`<span aria-hidden="true" style="display:inline-block;width:${t}px;height:${t}px;border-radius:50%;background:${e};vertical-align:middle;flex-shrink:0;"></span>`}function Ya(e,t=32){return`<img src="/images/${e}" alt="" width="${t}" height="${t}" style="width:${t}px;height:${t}px;object-fit:contain;flex-shrink:0;vertical-align:middle;" />`}Di.exports={ico:Wa,dot:Ga,img3d:Ya,ICON_PATHS:Ui}});var ti=jt((qo,Ji)=>{"use strict";var Ja=Kt(),Hi=["link","social","header","text","image","youtube"],ji=["pill","rounded","square","outline","shadow"],qi=50,Ka=400*1024,it={jakarta:{label:"Plus Jakarta Sans",family:"'Plus Jakarta Sans', system-ui, sans-serif",google:"Plus+Jakarta+Sans:wght@400;600;700;800"},inter:{label:"Inter",family:"'Inter', system-ui, sans-serif",google:"Inter:wght@400;600;700;800"},poppins:{label:"Poppins",family:"'Poppins', system-ui, sans-serif",google:"Poppins:wght@400;600;700;800"},playfair:{label:"Playfair Display",family:"'Playfair Display', Georgia, serif",google:"Playfair+Display:wght@400;600;700;800"},mono:{label:"Space Mono",family:"'Space Mono', ui-monospace, monospace",google:"Space+Mono:wght@400;700"}},Se={templateId:null,bgColor:"#030712",textColor:"#f8fafc",accent:"#38bdf8",btnBg:"#0d172e",btnColor:"#ffffff",btnStyle:"rounded",font:"jakarta"},Zt={instagram:{label:"Instagram",placeholder:"https://instagram.com/yourname"},tiktok:{label:"TikTok",placeholder:"https://tiktok.com/@yourname"},youtube:{label:"YouTube",placeholder:"https://youtube.com/@yourchannel"},x:{label:"X (Twitter)",placeholder:"https://x.com/yourname"},facebook:{label:"Facebook",placeholder:"https://facebook.com/yourpage"},linkedin:{label:"LinkedIn",placeholder:"https://linkedin.com/in/yourname"},whatsapp:{label:"WhatsApp",placeholder:"https://wa.me/923001234567"},telegram:{label:"Telegram",placeholder:"https://t.me/yourname"},spotify:{label:"Spotify",placeholder:"https://open.spotify.com/artist/\u2026"},github:{label:"GitHub",placeholder:"https://github.com/yourname"},pinterest:{label:"Pinterest",placeholder:"https://pinterest.com/yourname"},mail:{label:"Email",placeholder:"mailto:you@example.com"},website:{label:"Website",placeholder:"https://example.com"}};function ce(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function qe(e,t){return e==null?"":String(e).trim().slice(0,t)}function ft(e,t){let i=String(e||"").trim();return/^#[0-9a-fA-F]{6}$/.test(i)||/^#[0-9a-fA-F]{3}$/.test(i)?i.toLowerCase():t}function gt(e,{allowMailTel:t=!1}={}){let i=qe(e,2048);if(!i)return"";if(t&&/^(mailto:|tel:)/i.test(i))return/^(mailto:|tel:)[^\s<>"']+$/i.test(i)?i:"";if(!/^https?:\/\//i.test(i))if(/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(i))i="https://"+i;else return"";return/^https?:\/\/[^\s<>"']+$/i.test(i)?i:""}function Xt(e){let t=String(e||"").trim();return t?/^\/templates\/[a-z0-9_-]+\/[a-z0-9_-]+\.(svg|png|jpe?g|webp)$/i.test(t)?t:/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(t)?t.length<=Ka?t:"":gt(t):""}function Te(){return(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).slice(-12)}function Xa(e){return String(e||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,16)||Te()}function Ni(e){let t=String(e||""),i=t.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)||t.match(/[?&]v=([a-zA-Z0-9_-]{11})/)||t.match(/youtube\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);return i?i[1]:""}function ei(e){let t=e&&typeof e=="object"?e:{};return{templateId:t.templateId&&qe(t.templateId,60).replace(/[^a-zA-Z0-9_-]/g,"")||null,bgColor:ft(t.bgColor,Se.bgColor),textColor:ft(t.textColor,Se.textColor),accent:ft(t.accent,Se.accent),btnBg:ft(t.btnBg,Se.btnBg),btnColor:ft(t.btnColor,Se.btnColor),btnStyle:ji.includes(t.btnStyle)?t.btnStyle:Se.btnStyle,font:Object.prototype.hasOwnProperty.call(it,t.font)?t.font:Se.font}}function Oi(e){if(!e||typeof e!="object"||!Hi.includes(e.type))return null;let t={id:Xa(e.id),type:e.type,pinned:!!e.pinned};switch(e.type){case"link":return{...t,label:qe(e.label,100),url:gt(e.url,{allowMailTel:!0})};case"social":{let i=(Array.isArray(e.items)?e.items:[]).filter(a=>a&&Object.prototype.hasOwnProperty.call(Zt,a.network)).slice(0,12).map(a=>({network:a.network,url:gt(a.url,{allowMailTel:!0})}));return{...t,items:i}}case"header":return{...t,text:qe(e.text,80)};case"text":return{...t,text:qe(e.text,1e3)};case"image":return{...t,src:Xt(e.src),url:gt(e.url),alt:qe(e.alt,140)};case"youtube":return{...t,url:gt(e.url)};default:return null}}function Re(e){let t=e&&typeof e=="object"?e:{},i=new Set,a=(Array.isArray(t.blocks)?t.blocks:[]).map(Oi).filter(Boolean).filter(o=>(i.has(o.id)&&(o.id=Te()),i.add(o.id),!0)).slice(0,qi);return{title:qe(t.title,100),tagline:qe(t.tagline,250),avatar:Xt(t.avatar),cover:Xt(t.cover),blocks:a,design:ei(t.design)}}function Za(e){let t=e||{},i=Array.isArray(t.blocks)&&t.blocks.length?t.blocks:(Array.isArray(t.links)?t.links:[]).map(a=>({id:Te(),type:"link",label:a&&(a.label||a.url),url:a&&a.url}));return Re({title:t.title,tagline:t.tagline,avatar:t.avatar,cover:t.cover,blocks:i,design:t.design||Se})}var Fi={grand_hotel:{header:"Stay with us",promoAlt:"Infinity pool at sunset",text:"Seaside suites, a rooftop pool and a full spa \u2014 five minutes from the beach."},hearth_home:{header:"New collection",promoAlt:"Living room with the Hearth armchair",text:"Handmade furniture and decor for warm, calm spaces. Free delivery on orders over $150."},the_brew:{header:"This season",promoAlt:"Orange cold brew over ice",text:"Small-batch roasts, cold brew on tap and fresh pastries every morning."},cyberpulse_music:{header:"Out now",promoAlt:"Echoes EP on vinyl",text:"The new EP \u201CEchoes\u201D \u2014 six tracks of late-night synthwave. Out everywhere now."},glow_skincare:{header:"Bestseller",promoAlt:"Glow vitamin C serum",text:"Clean, botanical formulas \u2014 dermatologist tested and cruelty-free."},devforge_hub:{header:"How it works",promoAlt:"DevForge build pipeline",text:"Ship from your terminal in seconds. Open source and MIT licensed."},fitapex_coach:{header:"Your progress",promoAlt:"Weekly training goals",text:"12-week programs with weekly check-ins, custom macros and form reviews."},atelier_bistro:{header:"Signature cocktails",promoAlt:"Blood orange negroni",text:"Seasonal tasting menu Tuesday to Sunday from 6 pm. Walk-ins welcome at the bar."},aura_photography:{header:"Latest stories",promoAlt:"Recent wedding portraits",text:"Now booking 2026\u201327 weddings and portrait sessions worldwide."},nexus_web3:{header:"Fund performance",promoAlt:"Portfolio growth chart",text:"Research-driven investments in open, decentralized AI infrastructure."},elena_books:{header:"The Silent Isle trilogy",promoAlt:"The Silent Isle book series",text:"Book three arrives this autumn. Pre-order now for a signed copy."},nova_agency:{header:"Selected work",promoAlt:"3D brand identity showcase",text:"We design 3D brand worlds and digital products for ambitious teams."}};function Pt(e,t){let i=String(e||"").match(/#[0-9a-fA-F]{6}/);return i?i[0]:t}function Ri(e){return String(e||"").replace(/[↗→]/g,"").trim()}function en(e,t){if(!e)return Re({title:t?t.replace(/[-_]+/g," ").replace(/\b\w/g,s=>s.toUpperCase()):"My Page",tagline:"Welcome to my page",blocks:[{id:Te(),type:"link",label:"My website",url:""},{id:Te(),type:"social",items:[{network:"instagram",url:""}]}],design:{...Se,bgColor:"#ffffff",textColor:"#0b132b",accent:"#0070f3",btnBg:"#0070f3",btnColor:"#ffffff",btnStyle:"pill"}});let i=Array.isArray(e.socials)?e.socials:[],a=String(e.id||"").replace(/[^a-z0-9_-]/gi,""),o=Fi[a],r=s=>o?`/templates/${a}/${s}.svg`:"";return Re({title:e.title,tagline:e.tagline,cover:r("cover"),avatar:r("logo"),blocks:[i.length?{id:Te(),type:"social",items:i.map(s=>({network:s==="globe"?"website":s,url:""}))}:null,e.btn1Text?{id:Te(),type:"link",label:Ri(e.btn1Text),url:e.btn1Url}:null,e.btn2Text?{id:Te(),type:"link",label:Ri(e.btn2Text),url:e.btn2Url}:null,o?{id:Te(),type:"header",text:o.header}:null,o?{id:Te(),type:"image",src:r("promo"),url:"",alt:o.promoAlt}:null,o?{id:Te(),type:"text",text:o.text}:null].filter(Boolean),design:{templateId:e.id,bgColor:Pt(e.bgColor,Se.bgColor),textColor:e.textColor||"#ffffff",accent:Pt(e.accent,Se.accent),btnBg:Pt(e.btnBg,Se.btnBg),btnColor:Pt(e.btnColor,"#ffffff"),btnStyle:/0 4px 0 /.test(e.btnShadow||"")?"shadow":"pill",font:"jakarta"}})}function Vi(e){let t=Array.isArray(e)?e:[];return[...t.filter(i=>i.pinned),...t.filter(i=>!i.pinned)]}function tn(e,t){return JSON.stringify(Re(e))===JSON.stringify(Re(t))}function Qi(e,t){let i=ce(t||"currentColor");switch(e){case"instagram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;case"mail":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;case"youtube":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${i}"/></svg>`;case"x":return`<svg width="18" height="18" viewBox="0 0 24 24" fill="${i}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"facebook":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>`;case"whatsapp":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48zm8.06-17.54A11.32 11.32 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z"/></svg>`;case"spotify":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"pinterest":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>`;case"telegram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`}}function _i(e){let t=String(e||"").replace("#",""),i=t.length===3?t.split("").map(s=>s+s).join(""):t;if(i.length!==6)return!1;let a=parseInt(i.slice(0,2),16),o=parseInt(i.slice(2,4),16),r=parseInt(i.slice(4,6),16);return(a*299+o*587+r*114)/1e3>150}function Wi(e){return`https://fonts.googleapis.com/css2?family=${(it[e]||it.jakarta).google}&display=swap`}function Gi(e){let t=ei(e),i=it[t.font]||it.jakarta,a={pill:"999px",rounded:"14px",square:"4px",outline:"999px",shadow:"12px"}[t.btnStyle],o=t.btnStyle==="outline",r=o?"transparent":t.btnBg,s=o?t.textColor:t.btnColor,l=o?`2px solid ${t.textColor}`:"1px solid rgba(127,127,127,0.18)",c=t.btnStyle==="shadow"?`0 4px 0 ${t.accent}`:"0 4px 14px rgba(0,0,0,0.12)",u=_i(t.bgColor)?"rgba(15,23,42,0.62)":"rgba(248,250,252,0.68)";return`
.hb-page{--hb-bg:${t.bgColor};--hb-text:${t.textColor};--hb-accent:${t.accent};background:${t.bgColor};color:${t.textColor};font-family:${i.family};min-height:100%;box-sizing:border-box;padding:40px 18px 28px;text-align:center;-webkit-font-smoothing:antialiased}
.hb-page *{box-sizing:border-box}
.hb-wrap{max-width:520px;margin:0 auto}
.hb-cover{margin:-22px -4px 0;border-radius:22px;overflow:hidden;aspect-ratio:12/5;background:rgba(127,127,127,.15)}
.hb-cover img{display:block;width:100%;height:100%;object-fit:cover}
.hb-has-cover .hb-avatar,.hb-has-cover .hb-avatar-fallback{position:relative;margin-top:-52px;border:4px solid ${t.bgColor};box-shadow:0 6px 18px rgba(0,0,0,.18)}
.hb-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;border:3px solid ${t.accent}}
.hb-avatar-fallback{width:96px;height:96px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;font-size:32px;font-weight:800;background:${t.accent};color:${_i(t.accent)?"#0b132b":"#ffffff"}}
.hb-title{font-size:24px;font-weight:800;letter-spacing:-0.4px;margin:0 0 6px;line-height:1.25;word-wrap:break-word}
.hb-tagline{font-size:14.5px;line-height:1.55;margin:0 0 24px;color:${u};word-wrap:break-word}
.hb-blocks{display:flex;flex-direction:column;gap:14px}
.hb-btn{display:block;width:100%;padding:16px 20px;border-radius:${a};background:${r};color:${s};border:${l};box-shadow:${c};text-decoration:none;font-weight:700;font-size:15px;line-height:1.3;transition:transform .15s ease,opacity .15s ease;word-wrap:break-word}
.hb-btn:hover{transform:translateY(-2px);opacity:.94}
.hb-btn.hb-empty{opacity:.45;border-style:dashed}
.hb-social{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding:2px 0}
.hb-social a,.hb-social span{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;color:${t.textColor};text-decoration:none;transition:transform .15s ease}
.hb-social a:hover{transform:scale(1.1)}
.hb-social .hb-empty{opacity:.35}
.hb-header{font-size:13px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:10px 0 0;color:${t.accent}}
.hb-text{font-size:14.5px;line-height:1.6;margin:0;color:${u};white-space:normal;word-wrap:break-word}
.hb-image{display:block;width:100%;border-radius:16px;overflow:hidden}
.hb-image img{display:block;width:100%;height:auto}
.hb-video{position:relative;width:100%;padding-top:56.25%;border-radius:16px;overflow:hidden;background:#000}
.hb-video iframe,.hb-video img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.hb-video .hb-play{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.hb-placeholder{padding:14px;border:1.5px dashed rgba(127,127,127,.45);border-radius:14px;font-size:13px;color:${u}}
.hb-brand{margin-top:34px;font-size:12px;color:${u}}
.hb-brand a{color:${t.accent};text-decoration:none;font-weight:700}
`}function Yi(e,t){let i=t||{},a=i.mode==="preview",o=encodeURIComponent(String(i.slug||"")),r=Re(e),s=r.design,l=(v,d)=>{if(a)return"#";let g=d!==void 0?`?i=${d}`:"";return`/m/${o}/b/${encodeURIComponent(v.id)}${g}`},c=v=>a?'onclick="return false"':/^(mailto:|tel:)/i.test(v)?"":'target="_blank" rel="noopener noreferrer"',u=Vi(r.blocks).map(v=>{switch(v.type){case"link":return v.url?`<a class="hb-btn" href="${ce(l(v))}" ${c(v.url)}>${ce(v.label||v.url)}</a>`:a?`<span class="hb-btn hb-empty">${ce(v.label||"New link")}</span>`:"";case"social":{let d=v.items.map((g,L)=>{let E=ce((Zt[g.network]||{}).label||g.network),B=Qi(g.network,s.textColor);return g.url?`<a href="${ce(l(v,L))}" ${c(g.url)} title="${E}" aria-label="${E}">${B}</a>`:a?`<span class="hb-empty" title="${E}">${B}</span>`:""}).join("");return d?`<div class="hb-social">${d}</div>`:""}case"header":return v.text?`<h2 class="hb-header">${ce(v.text)}</h2>`:a?'<div class="hb-placeholder">Header</div>':"";case"text":return v.text?`<p class="hb-text">${ce(v.text).replace(/\n/g,"<br>")}</p>`:a?'<div class="hb-placeholder">Text</div>':"";case"image":{if(!v.src)return a?'<div class="hb-placeholder">'+Ja.ico("image",22)+" Image</div>":"";let d=`<img src="${ce(v.src)}" alt="${ce(v.alt)}" loading="lazy">`;return v.url&&!a?`<a class="hb-image" href="${ce(l(v))}" ${c(v.url)}>${d}</a>`:`<div class="hb-image">${d}</div>`}case"youtube":{let d=Ni(v.url);return d?a?`<div class="hb-video"><img src="https://i.ytimg.com/vi/${d}/hqdefault.jpg" alt=""><span class="hb-play">\u25B6</span></div>`:`<div class="hb-video"><iframe src="https://www.youtube-nocookie.com/embed/${d}" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`:a?'<div class="hb-placeholder">\u25B6 YouTube video</div>':""}default:return""}}),p=ce((r.title||"HL").trim().slice(0,2).toUpperCase()),k=r.avatar?`<img class="hb-avatar" src="${ce(r.avatar)}" alt="">`:`<div class="hb-avatar-fallback">${p}</div>`,b=r.cover?`<div class="hb-cover"><img src="${ce(r.cover)}" alt=""></div>`:"";return`<div class="hb-page${r.cover?" hb-has-cover":""}"><div class="hb-wrap">
${b}
${k}
<h1 class="hb-title">${ce(r.title||"My Page")}</h1>
${r.tagline?`<p class="hb-tagline">${ce(r.tagline)}</p>`:'<div style="height:18px"></div>'}
<div class="hb-blocks">${u.filter(Boolean).join(`
`)}</div>
<div class="hb-brand">Powered by <a href="/" ${a?'onclick="return false"':""}>HEA Link</a></div>
</div></div>`}function an(e,{slug:t}={}){let i=Re(e),a=ce(i.title||"HEA Link Bio"),o=ce(i.tagline||"Links, socials and more \u2014 powered by HEA Link");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${a}</title>
<meta name="description" content="${o}">
<meta property="og:title" content="${a}">
<meta property="og:description" content="${o}">
${i.avatar&&/^https?:/i.test(i.avatar)?`<meta property="og:image" content="${ce(i.avatar)}">`:""}
<meta name="theme-color" content="${ce(i.design.bgColor)}">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${ce(Wi(i.design.font))}" rel="stylesheet">
<style>html,body{margin:0;padding:0;min-height:100%;background:${ce(i.design.bgColor)}}${Gi(i.design)}</style>
</head>
<body>
${Yi(i,{mode:"public",slug:t})}
</body>
</html>`}function nn(e,t,i){let o=Re(e).blocks.find(r=>r.id===String(t||"").toLowerCase());if(!o)return"";if(o.type==="link"||o.type==="image")return o.url||"";if(o.type==="social"){let r=o.items[parseInt(i,10)||0];return r&&r.url||""}return""}Ji.exports={BLOCK_TYPES:Hi,BUTTON_STYLES:ji,FONTS:it,SOCIAL_NETWORKS:Zt,DEFAULT_DESIGN:Se,MAX_BLOCKS:qi,TEMPLATE_EXTRAS:Fi,escapeHtml:ce,newBlockId:Te,youtubeId:Ni,sanitizeContent:Re,sanitizeBlock:Oi,sanitizeDesign:ei,legacyToContent:Za,contentFromTemplate:en,contentEquals:tn,orderedBlocks:Vi,renderCss:Gi,renderBodyHtml:Yi,renderPublicPage:an,resolveBlockTarget:nn,fontStylesheetUrl:Wi,socialIconSvg:Qi}});var Ki,O,No,Ne,Xi=we(()=>{Ki=qt(Kt()),{ico:O,dot:No,img3d:Ne}=Ki.default});var ii=we(()=>{Xi()});async function _e(e,t,i,a){let o=re();if(!o)throw ve(),new Error("Please log in again.");let r=await fetch(t,{method:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+o},body:i!==void 0?JSON.stringify(i):void 0,...a||{}});if(r.status===401)throw ve(),new Error("Your session expired. Please log in again.");if(r.status===413)throw new Error("Page is too large. Use smaller images.");let s=await r.json().catch(()=>({}));if(!r.ok){let l=new Error(s.error||"Request failed");throw l.status=r.status,l.data=s,l}return s}function pn(){if(document.getElementById("hbe-editor-css"))return;let e=document.createElement("style");e.id="hbe-editor-css",e.textContent=dn,document.head.appendChild(e)}function hn(e){if(!mt[e]||ta.has(e))return;ta.add(e);let t=document.createElement("link");t.rel="stylesheet",t.href=na(e),document.head.appendChild(t)}function ai(e){return new Promise((t,i)=>{let a=document.createElement("input");a.type="file",a.accept="image/png,image/jpeg,image/webp,image/gif",a.onchange=()=>{let o=a.files&&a.files[0];if(!o)return t(null);if(o.size>15*1024*1024)return i(new Error("Image is too large (max 15 MB)."));let r=new FileReader;r.onerror=()=>i(new Error("Could not read the image.")),r.onload=()=>{let s=new Image;s.onerror=()=>i(new Error("This file is not a supported image.")),s.onload=()=>{let l=Math.min(1,e/Math.max(s.width,s.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(s.width*l)),c.height=Math.max(1,Math.round(s.height*l)),c.getContext("2d").drawImage(s,0,0,c.width,c.height);let p=c.toDataURL("image/webp",.82);if(/^data:image\/webp/.test(p)||(p=c.toDataURL("image/jpeg",.82)),p.length>380*1024&&(p=c.toDataURL("image/jpeg",.6)),p.length>380*1024)return i(new Error("Image is still too large after resizing. Try a smaller one."));t(p)},s.src=r.result},r.readAsDataURL(o)},a.click()})}function un(e){let t=cn();switch(e){case"link":return{id:t,type:e,label:"",url:"",pinned:!1};case"social":return{id:t,type:e,items:[{network:"instagram",url:""}],pinned:!1};case"header":return{id:t,type:e,text:"New section",pinned:!1};case"text":return{id:t,type:e,text:"",pinned:!1};case"image":return{id:t,type:e,src:"",url:"",alt:"",pinned:!1};case"youtube":return{id:t,type:e,url:"",pinned:!1};default:return null}}function ia(e){switch(e.type){case"link":return{main:e.label||"Untitled link",sub:e.url||"Add a URL"};case"social":return{main:"Social icons",sub:(e.items||[]).map(i=>(at[i.network]||{}).label||i.network).join(", ")||"No icons yet"};case"header":return{main:e.text||"Header",sub:"Header"};case"text":return{main:(e.text||"Text").split(`
`)[0].slice(0,60),sub:"Text"};case"image":return{main:e.alt||"Image",sub:e.src?e.url||"Image":"Upload an image"};case"youtube":return{main:"YouTube video",sub:e.url||"Paste a YouTube link"};default:return{main:e.type,sub:""}}}function ni(e,t){let i=String(e||"").trim();return i?rn({type:"link",url:i}).url?"":t?"Enter a full link like https://example.com (or mailto: / tel:).":"Enter a full link like https://example.com":""}function oi(){return Oe?Oe.flush():Promise.resolve()}async function oa(e,t,i={}){pn(),Oe&&Oe.dispose();let a=Array.isArray(i.themes)?i.themes:[],o=typeof i.onExit=="function"?i.onExit:()=>{};e.innerHTML='<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:60px 20px;color:#64748b;">Loading your page\u2026</div></div>';let r;try{r=(await _e("GET","/api/bios/"+encodeURIComponent(t))).page}catch(h){e.innerHTML=`<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:50px 20px;">
      <p style="color:#dc2626;font-weight:700;margin:0 0 14px;">${V(h.message||"Could not open this page.")}</p>
      <button class="hbe-btn" id="hbeBackErr">\u2190 Back to Pages</button></div></div>`;let w=e.querySelector("#hbeBackErr");w&&(w.onclick=()=>o());return}let s=JSON.parse(JSON.stringify(r.draft));s.design={...ea,...s.design||{}};let l=r.status,c=!!r.hasUnpublishedChanges,u=r.blockClicks||{},p=r.url||`${window.location.origin}/m/${r.slug}`,k=i.initialTab==="design"?"design":"build",b=i.openBlockId||null,v=null,d=!1,g=Promise.resolve(),L="saved",E=!1,B=!1;e.innerHTML=`
    <div class="hbe" id="hbeRoot">
      <div class="hbe-top">
        <button class="hbe-btn small" id="hbeBack">${O("back",14)} Pages</button>
        <div class="hbe-grow">
          <span class="hbe-url" title="${V(p)}">${V(p.replace(/^https?:\/\//,""))}</span>
          <div class="hbe-sub"><span id="hbeStatus"></span><span id="hbeSaveState"></span></div>
        </div>
        <button class="hbe-btn small" id="hbeCopy" title="Copy page link">${O("copy",14)} Copy link</button>
        <a class="hbe-btn small" id="hbeViewLive" href="${V(p)}" target="_blank" rel="noopener">View live ${O("external",13)}</a>
        <button class="hbe-btn small danger" id="hbeDiscard" title="Throw away unpublished changes">Discard changes</button>
        <button class="hbe-btn primary" id="hbePublish">Publish</button>
      </div>
      <div id="hbeShare"></div>
      <div class="hbe-mobile-toggle">
        <button class="hbe-tab active" data-mview="edit" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${O("edit",15)} Edit</button>
        <button class="hbe-tab" data-mview="preview" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${O("phone",15)} Preview</button>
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
    </div>`;let H=e.querySelector("#hbeRoot"),N=h=>H.querySelector(h),te=h=>Array.from(H.querySelectorAll(h));function J(){let h=N("#hbeStatus");l==="draft"?h.innerHTML='<span class="hbe-pill draft">\u25CF Draft \xB7 not published yet</span>':c?h.innerHTML='<span class="hbe-pill changes">\u25CF Live \xB7 unpublished changes</span>':h.innerHTML='<span class="hbe-pill live">\u25CF Live</span>';let w=N("#hbeSaveState");w.innerHTML=L==="saving"?"Saving\u2026":L==="error"?`${O("alert",13)} Not saved \u2014 will retry`:d?"Unsaved\u2026":`${O("check",13)} All changes saved`,w.style.color=L==="error"?"#dc2626":"";let j=N("#hbePublish");j.textContent=l==="draft"?"Publish page":"Publish changes",j.disabled=!(l==="draft"||c||d),N("#hbeDiscard").style.display=l==="published"&&(c||d)?"":"none",N("#hbeViewLive").style.display=l==="published"?"":"none",N("#hbeShare").innerHTML=E?`<div class="hbe-share"><b style="display:inline-flex;align-items:center;gap:6px;">${O("checkCircle",17)} Your page is live!</b><span style="flex:1;min-width:160px;overflow:hidden;text-overflow:ellipsis;">${V(p)}</span>
         <button class="hbe-btn small" data-share="copy">${O("copy",14)} Copy</button>
         <a class="hbe-btn small" href="${V(p)}" target="_blank" rel="noopener">Open ${O("external",13)}</a>
         <button class="hbe-btn small" data-share="qr">${O("qr",14)} QR Code</button>
         <button class="hbe-ibtn" data-share="close" title="Close">${O("x",15)}</button></div>`:""}let f=950*1024;function S(h){if(!d)return Promise.resolve();if(JSON.stringify(s).length>f)return L="error",J(),m("Your page is too large to save. Remove an image or use smaller images."),Promise.resolve();d=!1,L="saving",J();let w=JSON.parse(JSON.stringify(s));return _e("PUT","/api/bios/"+encodeURIComponent(r.slug)+"/draft",{content:w},h?{keepalive:!0}:void 0).then(j=>{c=!!j.hasUnpublishedChanges,L="saved",B||J()}).catch(j=>{d=!0,L="error",B||(J(),m(j.message||"Could not save your changes"),clearTimeout(v),v=setTimeout(x,4e3))})}function x(h){return clearTimeout(v),v=null,g=g.then(()=>S(h)),g}function $({blocks:h=!1,panel:w=!1}={}){d=!0,E=!1,T(),h&&Z(),w&&fe(),J(),clearTimeout(v),v=setTimeout(x,700)}function ie(){return d?x():g}let U=()=>{d&&x(!0)};window.addEventListener("beforeunload",U);function Y(){B=!0,window.removeEventListener("beforeunload",U),clearTimeout(v),Oe&&Oe.slug===r.slug&&(Oe=null)}Oe={slug:r.slug,flush:()=>ie().then(Y),dispose:Y};let C=N("#hbeFrame"),P=null,A="";function T(){if(!P)return;let h=s.design.font;h!==A&&(A=h,P.getElementById("hbFont").href=na(h)),P.getElementById("hbCss").textContent="html,body{margin:0;padding:0;min-height:100%;background:"+s.design.bgColor+";scrollbar-width:none}body::-webkit-scrollbar{display:none}"+sn(s.design),P.getElementById("hbBody").innerHTML=on(s,{mode:"preview",slug:r.slug})}C.addEventListener("load",()=>{P=C.contentDocument,P&&(P.addEventListener("click",h=>{h.target.closest&&h.target.closest("a")&&h.preventDefault()}),A="",T())}),C.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link id="hbFont" rel="stylesheet" href=""><style id="hbCss"></style></head><body><div id="hbBody"></div></body></html>';function R(h){return s.blocks.find(w=>w.id===h)}function Q(h){switch(h.type){case"link":{let w=ni(h.url,!0);return`
          <div class="hbe-field"><label>Button text</label><input type="text" maxlength="100" data-k="label" value="${V(h.label)}" placeholder="e.g. Shop my store"></div>
          <div class="hbe-field"><label>Link URL</label><input type="url" data-k="url" value="${V(h.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${V(w)}</div></div>`}case"social":return`
          ${(h.items||[]).map((w,j)=>`
            <div class="hbe-social-row">
              <select data-k="network" data-i="${j}">
                ${Object.keys(at).map(F=>`<option value="${F}" ${F===w.network?"selected":""}>${V(at[F].label)}</option>`).join("")}
              </select>
              <input type="url" data-k="itemUrl" data-i="${j}" value="${V(w.url)}" placeholder="${V((at[w.network]||{}).placeholder||"https://")}">
              <button class="hbe-ibtn del" data-act="removeItem" data-i="${j}" title="Remove">${O("x",15)}</button>
            </div>`).join("")}
          <button class="hbe-btn small" data-act="addItem" ${(h.items||[]).length>=12?"disabled":""}>+ Add icon</button>`;case"header":return`<div class="hbe-field"><label>Header text</label><input type="text" maxlength="80" data-k="text" value="${V(h.text)}"></div>`;case"text":return`<div class="hbe-field"><label>Text</label><textarea maxlength="1000" data-k="text" placeholder="Tell visitors something about you\u2026">${V(h.text)}</textarea></div>`;case"image":return`
          <div class="hbe-img-row" style="margin-top:12px;">
            ${h.src?`<img src="${V(h.src)}" alt="">`:""}
            <button class="hbe-btn small" data-act="uploadImage">${O("upload",14)} ${h.src?"Replace image":"Upload image"}</button>
            ${h.src?'<button class="hbe-btn small danger" data-act="removeImage">Remove</button>':""}
          </div>
          <div class="hbe-field"><label>\u2026or image URL</label><input type="url" data-k="src" value="${V(/^data:/.test(h.src)?"":h.src)}" placeholder="https://\u2026/photo.jpg"></div>
          <div class="hbe-field"><label>Link when tapped (optional)</label><input type="url" data-k="url" value="${V(h.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${V(ni(h.url,!1))}</div></div>
          <div class="hbe-field"><label>Description (alt text)</label><input type="text" maxlength="140" data-k="alt" value="${V(h.alt)}" placeholder="What is in the image?"></div>`;case"youtube":{let w=Zi(h.url);return`<div class="hbe-field"><label>YouTube link</label><input type="url" data-k="url" value="${V(h.url)}" placeholder="https://youtu.be/\u2026">
          <div class="${w?"hbe-ok":"hbe-warn"}" data-warn="yt">${h.url?w?"Video found \u2713":"This does not look like a YouTube video link.":""}</div></div>`}default:return""}}function ue(h){let w=bt[h.type]||{icon:""},j=ia(h),F=b===h.id,M=u[h.id];return`
      <div class="hbe-block ${F?"open":""}" data-bid="${V(h.id)}" draggable="true">
        <div class="hbe-block-head" data-act="toggle">
          <span class="hbe-drag" title="Drag to reorder">${O("grip",16)}</span>
          <span class="hbe-type">${w.icon?Ne(w.icon,24):""}</span>
          <div class="hbe-summary" data-summary><span>${V(j.main)}</span><small>${V(j.sub)}</small></div>
          ${M?`<span class="hbe-clicks" title="Clicks on the live page">${M} click${M===1?"":"s"}</span>`:""}
          <button class="hbe-ibtn ${h.pinned?"on":""}" data-act="pin" title="${h.pinned?"Unpin":"Pin to top"}">${O("pin",16)}</button>
          <button class="hbe-ibtn" data-act="up" title="Move up">${O("up",16)}</button>
          <button class="hbe-ibtn" data-act="down" title="Move down">${O("down",16)}</button>
          <button class="hbe-ibtn del" data-act="delete" title="Delete">${O("trash",16)}</button>
        </div>
        ${F?`<div class="hbe-block-body">${Q(h)}</div>`:""}
      </div>`}function Z(){let h=N("#hbeBlocks");h&&(h.innerHTML=s.blocks.length?s.blocks.map(ue).join(""):'<div class="hbe-empty">Nothing here yet. Use <b>+ Add</b> to add links, social icons, images and more.</div>')}function se(){let h=s.avatar?`<img src="${V(s.avatar)}" alt="">`:`<span style="display:flex;flex-direction:column;align-items:center;gap:3px;">${O("upload",18)}Logo</span>`;N("#hbePanel").innerHTML=`
      <div class="hbe-section">
        <p class="hbe-h">Profile</p>
        <div class="hbe-cover-edit" data-act="uploadCover" title="Upload a cover image">
          ${s.cover?`<img src="${V(s.cover)}" alt=""><span class="hbe-cover-hint" style="display:inline-flex;align-items:center;gap:6px;">${O("upload",14)} Change cover</span>`:`<span style="display:inline-flex;align-items:center;gap:8px;">${Ne("image-3d.svg",28)} Add a cover image (optional)</span>`}
        </div>
        ${s.cover?'<div style="display:flex;justify-content:flex-end;margin:-2px 0 12px;"><button class="hbe-btn small danger" data-act="removeCover">Remove cover</button></div>':""}
        <div class="hbe-profile">
          <div>
            <div class="hbe-avatar" data-act="uploadAvatar" title="Upload a logo or profile photo">${h}</div>
            ${s.avatar?'<div class="hbe-avatar-actions"><button class="hbe-btn small danger" data-act="removeAvatar">Remove</button></div>':""}
          </div>
          <div style="flex:1;min-width:0;">
            <div class="hbe-field"><label>Title</label><input type="text" maxlength="100" data-p="title" value="${V(s.title)}" placeholder="Your name or brand"></div>
            <div class="hbe-field"><label>Bio</label><textarea maxlength="250" data-p="tagline" placeholder="A short description">${V(s.tagline)}</textarea></div>
          </div>
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Content</p>
        <div class="hbe-add-wrap">
          <button class="hbe-add-btn" data-act="openAdd">${O("plus",18)} Add content</button>
          <div class="hbe-add-menu" id="hbeAddMenu" hidden>
            ${Object.keys(bt).map(w=>`
              <button data-add="${w}"><span class="ico">${Ne(bt[w].icon,30)}</span><span><b>${bt[w].name}</b><small>${bt[w].desc}</small></span></button>`).join("")}
          </div>
        </div>
        <div class="hbe-blocks" id="hbeBlocks"></div>
      </div>`,Z()}function ge(){let h=s.design,w=(M,oe)=>`
      <div class="hbe-color"><input type="color" data-d="${M}" value="${V(h[M])}"><span>${oe}</span>
        <input type="text" data-dhex="${M}" value="${V(h[M])}" maxlength="7"></div>`,j=M=>`<span class="demo" style="border-radius:${{pill:"99px",rounded:"7px",square:"2px",outline:"99px",shadow:"6px"}[M]};background:${M==="outline"?"transparent":"#0b132b"};border:${M==="outline"?"2px solid #0b132b":"0"};${M==="shadow"?"box-shadow:0 3px 0 #0070f3;":""}"></span>`,F={pill:"Pill",rounded:"Rounded",square:"Square",outline:"Outline",shadow:"Hard shadow"};Object.keys(mt).forEach(hn),N("#hbePanel").innerHTML=`
      ${a.length?`
      <div class="hbe-section">
        <p class="hbe-h">Themes</p>
        <div class="hbe-themes">
          ${a.map(M=>`
            <button class="hbe-theme ${h.templateId===M.id?"active":""}" data-theme="${V(M.id)}">
              <div class="sw" style="background:${V(M.bgColor)};"><i style="background:${V(M.btnBg)};"></i><i style="background:${V(M.accent)};width:40%;"></i></div>
              ${V(M.title)}
            </button>`).join("")}
        </div>
      </div>`:""}
      <div class="hbe-section">
        <p class="hbe-h">Colors</p>
        <div class="hbe-colors">
          ${w("bgColor","Background")}
          ${w("textColor","Text")}
          ${w("btnBg","Button")}
          ${w("btnColor","Button text")}
          ${w("accent","Accent")}
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Buttons</p>
        <div class="hbe-options">
          ${ln.map(M=>`<button class="hbe-opt ${h.btnStyle===M?"active":""}" data-btnstyle="${M}">${j(M)}${F[M]}</button>`).join("")}
        </div>
      </div>
      <div class="hbe-section" style="margin-bottom:0;">
        <p class="hbe-h">Font</p>
        <div class="hbe-options">
          ${Object.keys(mt).map(M=>`<button class="hbe-opt ${h.font===M?"active":""}" data-font="${M}" style="font-family:${V(mt[M].family)};font-size:14px;">Aa<br><small style="font-size:11px;">${V(mt[M].label)}</small></button>`).join("")}
        </div>
      </div>`}function fe(){te("[data-tab]").forEach(h=>h.classList.toggle("active",h.dataset.tab===k)),k==="design"?ge():se()}let W=N("#hbePanel");W.addEventListener("input",h=>{let w=h.target;if(w.dataset.p)return s[w.dataset.p]=w.value,$();if(w.dataset.d){s.design[w.dataset.d]=w.value;let D=W.querySelector(`[data-dhex="${w.dataset.d}"]`);return D&&(D.value=w.value),s.design.templateId=null,W.querySelectorAll(".hbe-theme.active").forEach(ee=>ee.classList.remove("active")),$()}if(w.dataset.dhex){if(/^#[0-9a-fA-F]{6}$/.test(w.value)){s.design[w.dataset.dhex]=w.value.toLowerCase();let D=W.querySelector(`[data-d="${w.dataset.dhex}"]`);D&&(D.value=w.value.toLowerCase()),s.design.templateId=null,$()}return}let j=w.closest("[data-bid]");if(!j||!w.dataset.k)return;let F=R(j.dataset.bid);if(!F)return;let M=w.dataset.k;M==="itemUrl"?F.items[parseInt(w.dataset.i,10)].url=w.value:M==="network"?F.items[parseInt(w.dataset.i,10)].network=w.value:F[M]=w.value;let oe=ia(F),de=j.querySelector("[data-summary]");de&&(de.innerHTML=`<span>${V(oe.main)}</span><small>${V(oe.sub)}</small>`);let Ee=j.querySelector(`[data-warn="${M==="url"?"url":""}"]`);Ee&&M==="url"&&F.type!=="youtube"&&(Ee.textContent=ni(F.url,F.type==="link"));let xe=j.querySelector('[data-warn="yt"]');if(xe&&F.type==="youtube"){let D=Zi(F.url);xe.className=D?"hbe-ok":"hbe-warn",xe.textContent=F.url?D?"Video found \u2713":"This does not look like a YouTube video link.":""}if(M==="network"){let D=j.querySelector(`[data-k="itemUrl"][data-i="${w.dataset.i}"]`);D&&(D.placeholder=(at[w.value]||{}).placeholder||"https://")}return $()}),W.addEventListener("click",async h=>{let w=h.target.closest("[data-add]");if(w){let I=un(w.dataset.add);if(!I)return;if(s.blocks.length>=50)return m("A page can have at most 50 items.");s.blocks.push(I),b=I.id,N("#hbeAddMenu").hidden=!0,$({blocks:!0});let be=W.querySelector(`[data-bid="${I.id}"]`);if(be){be.scrollIntoView({behavior:"smooth",block:"center"});let ke=be.querySelector("input,textarea");ke&&setTimeout(()=>ke.focus(),250)}return}let j=h.target.closest("[data-theme]");if(j){let I=a.find(be=>be.id===j.dataset.theme);return I?(s.design={...s.design,templateId:I.id,bgColor:I.bgColor,textColor:I.textColor||"#ffffff",accent:I.accent,btnBg:I.btnBg,btnColor:I.btnColor,btnStyle:/0 4px 0 /.test(I.btnShadow||"")?"shadow":s.design.btnStyle},$({panel:!0})):void 0}let F=h.target.closest("[data-btnstyle]");if(F)return s.design.btnStyle=F.dataset.btnstyle,$({panel:!0});let M=h.target.closest("[data-font]");if(M)return s.design.font=M.dataset.font,$({panel:!0});let oe=h.target.closest("[data-act]");if(!oe){let I=N("#hbeAddMenu");I&&!h.target.closest(".hbe-add-wrap")&&(I.hidden=!0);return}let de=oe.dataset.act;if(de==="openAdd"){let I=N("#hbeAddMenu");I.hidden=!I.hidden;return}if(de==="uploadAvatar"){try{let I=await ai(400);I&&(s.avatar=I,$({panel:!0}))}catch(I){m(I.message)}return}if(de==="uploadCover"){try{let I=await ai(1200);I&&(s.cover=I,$({panel:!0}))}catch(I){m(I.message)}return}if(de==="removeCover")return s.cover="",$({panel:!0});if(de==="removeAvatar")return s.avatar="",$({panel:!0});let Ee=oe.closest("[data-bid]");if(!Ee)return;let xe=Ee.dataset.bid,D=s.blocks.findIndex(I=>I.id===xe),ee=s.blocks[D];if(ee)switch(de){case"toggle":if(h.target.closest("button")&&h.target.closest("button")!==oe)return;b=b===xe?null:xe,Z();return;case"pin":return ee.pinned=!ee.pinned,m(ee.pinned?"Pinned to the top of your page":"Unpinned"),$({blocks:!0});case"up":D>0&&(s.blocks.splice(D-1,0,s.blocks.splice(D,1)[0]),$({blocks:!0}));return;case"down":D<s.blocks.length-1&&(s.blocks.splice(D+1,0,s.blocks.splice(D,1)[0]),$({blocks:!0}));return;case"delete":return confirm("Delete this item from your page?")?(s.blocks.splice(D,1),$({blocks:!0})):void 0;case"addItem":{let I=new Set(ee.items.map(ke=>ke.network)),be=Object.keys(at).find(ke=>!I.has(ke))||"website";return ee.items.push({network:be,url:""}),$({blocks:!0})}case"removeItem":return ee.items.splice(parseInt(oe.dataset.i,10),1),$({blocks:!0});case"uploadImage":try{let I=await ai(900);I&&(ee.src=I,$({blocks:!0}))}catch(I){m(I.message)}return;case"removeImage":return ee.src="",$({blocks:!0});default:}});let ae=null;W.addEventListener("dragstart",h=>{let w=h.target.closest&&h.target.closest("[data-bid]");if(!(!w||/INPUT|TEXTAREA|SELECT/.test(h.target.tagName))){ae=w.dataset.bid,w.classList.add("dragging"),h.dataTransfer.effectAllowed="move";try{h.dataTransfer.setData("text/plain",ae)}catch{}}}),W.addEventListener("dragover",h=>{if(!ae)return;let w=h.target.closest("[data-bid]");if(!w||w.dataset.bid===ae)return;h.preventDefault();let j=w.getBoundingClientRect(),F=h.clientY>j.top+j.height/2;W.querySelectorAll(".drop-before,.drop-after").forEach(M=>M.classList.remove("drop-before","drop-after")),w.classList.add(F?"drop-after":"drop-before")}),W.addEventListener("drop",h=>{if(!ae)return;let w=h.target.closest("[data-bid]");if(h.preventDefault(),w&&w.dataset.bid!==ae){let j=w.classList.contains("drop-after"),F=s.blocks.findIndex(de=>de.id===ae),M=s.blocks.splice(F,1)[0],oe=s.blocks.findIndex(de=>de.id===w.dataset.bid);j&&(oe+=1),s.blocks.splice(oe,0,M),ae=null,$({blocks:!0})}}),W.addEventListener("dragend",()=>{ae=null,W.querySelectorAll(".dragging,.drop-before,.drop-after").forEach(h=>h.classList.remove("dragging","drop-before","drop-after"))}),te("[data-tab]").forEach(h=>{h.onclick=()=>{k=h.dataset.tab,fe()}}),te("[data-mview]").forEach(h=>{h.onclick=()=>{te("[data-mview]").forEach(w=>w.classList.toggle("active",w===h)),H.classList.toggle("show-preview",h.dataset.mview==="preview")}}),N("#hbeBack").onclick=async()=>{await ie(),Y(),o()},N("#hbeCopy").onclick=()=>Le(p),N("#hbeShare").addEventListener("click",h=>{let w=h.target.closest("[data-share]");w&&(w.dataset.share==="copy"&&Le(p),w.dataset.share==="qr"&&window.appShell&&ie().then(()=>{Y(),window.appShell.navigate("qr-detail",r.slug)}),w.dataset.share==="close"&&(E=!1,J()))}),N("#hbePublish").onclick=async()=>{let h=N("#hbePublish");h.disabled=!0,h.textContent="Publishing\u2026";try{clearTimeout(v),await g,d=!1;let w=await _e("POST","/api/bios/"+encodeURIComponent(r.slug)+"/publish",{content:s});l="published",c=!1,L="saved",E=!0,w.page&&typeof i.onPublished=="function"&&i.onPublished(w.page),m("Published! Your page is live.")}catch(w){d=!0,m(w.message||"Could not publish your page")}J()},N("#hbeDiscard").onclick=async()=>{if(confirm("Discard all changes since the last publish?"))try{clearTimeout(v),await g,d=!1;let h=await _e("POST","/api/bios/"+encodeURIComponent(r.slug)+"/discard");s=JSON.parse(JSON.stringify(h.page.draft)),s.design={...ea,...s.design||{}},c=!1,b=null,fe(),T(),J(),m("Changes discarded")}catch(h){m(h.message||"Could not discard changes")}},fe(),T(),J()}var aa,on,sn,rn,at,mt,ln,cn,na,Zi,V,ea,dn,ta,bt,Oe,sa=we(()=>{aa=qt(ti());me();ii();({renderBodyHtml:on,renderCss:sn,sanitizeBlock:rn,SOCIAL_NETWORKS:at,FONTS:mt,BUTTON_STYLES:ln,newBlockId:cn,fontStylesheetUrl:na,youtubeId:Zi,escapeHtml:V,DEFAULT_DESIGN:ea}=aa.default);dn=`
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
.hbe-cover-edit{position:relative;width:100%;aspect-ratio:12/5;max-height:170px;border-radius:14px;overflow:hidden;border:1px dashed #cbd5e1;background:var(--hbe-soft);display:grid;place-items:center;cursor:pointer;color:var(--hbe-muted);font-size:13px;font-weight:600;margin-bottom:8px}
.hbe-cover-edit img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hbe-cover-edit .hbe-cover-hint{position:relative;background:rgba(255,255,255,.9);padding:6px 12px;border-radius:99px;font-size:12px;color:var(--hbe-ink)}
.hbe-avatar{width:76px;height:76px;border-radius:50%;flex-shrink:0;background:var(--hbe-soft);border:1px dashed #cbd5e1;display:grid;place-items:center;overflow:hidden;cursor:pointer;font-size:12px;color:var(--hbe-muted);text-align:center;position:relative}
.hbe-avatar img{width:100%;height:100%;object-fit:cover}
.hbe-avatar-actions{display:flex;gap:6px;margin-top:6px;justify-content:center}
.hbe-add-wrap{position:relative;margin:4px 0 14px}
.hbe-add-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border-radius:12px;border:1.5px dashed #93c5fd;background:#eff6ff;color:var(--hbe-blue);font-weight:800;font-size:14px;cursor:pointer;font-family:inherit}
.hbe-add-menu{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--hbe-line);border-radius:14px;box-shadow:0 18px 40px rgba(15,23,42,.14);padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;z-index:10}
.hbe-add-menu button{display:flex;align-items:center;gap:10px;padding:11px;border:0;border-radius:10px;background:transparent;text-align:left;cursor:pointer;font-family:inherit}
.hbe-add-menu button:hover{background:var(--hbe-soft)}
.hbe-add-menu b{display:block;font-size:13.5px;color:var(--hbe-ink)}
.hbe-add-menu small{display:block;font-size:11.5px;color:var(--hbe-muted)}
.hbe-add-menu .ico{width:34px;display:inline-flex;justify-content:center}
.hbe-blocks{display:flex;flex-direction:column;gap:10px}
.hbe-block{border:1px solid var(--hbe-line);border-radius:14px;background:#fff;transition:box-shadow .15s ease,opacity .15s ease}
.hbe-block.open{border-color:#93c5fd;box-shadow:0 6px 20px rgba(0,112,243,.08)}
.hbe-block.dragging{opacity:.4}
.hbe-block.drop-before{box-shadow:0 -3px 0 var(--hbe-blue)}
.hbe-block.drop-after{box-shadow:0 3px 0 var(--hbe-blue)}
.hbe-block-head{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;user-select:none}
.hbe-drag{cursor:grab;color:#94a3b8;display:inline-flex;padding:0 2px}
.hbe-type{width:26px;display:inline-flex;justify-content:center}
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
`;ta=new Set;bt={link:{icon:"link-3d.png",name:"Link",desc:"A button to any URL"},social:{icon:"team-3d.png",name:"Social icons",desc:"Instagram, TikTok, WhatsApp\u2026"},header:{icon:"heading-3d.svg",name:"Header",desc:"Section title"},text:{icon:"text-3d.svg",name:"Text",desc:"A short paragraph"},image:{icon:"image-3d.svg",name:"Image",desc:"Upload a photo or banner"},youtube:{icon:"media-3d.png",name:"YouTube video",desc:"Embed a video"}};Oe=null});function la(e){q.mode==="list"&&vt(e,"list")}function vt(e,t,i){t==="edit"&&i?(q.mode="editor",q.slug=String(i)):t?q.mode=t==="catalog"&&!q.slug?"claim":t:i==="create"?(q.mode="claim",q.slug=null,q.goal=""):typeof i=="string"&&i.indexOf("edit:")===0?(q.mode="editor",q.slug=i.slice(5)):q.mode="list";function a(f){if(!f||typeof f!="string")return!1;let S=f.replace("#","").trim();if(S.length<6)return!1;let x=parseInt(S.substring(0,2),16),$=parseInt(S.substring(2,4),16),ie=parseInt(S.substring(4,6),16);return(x*299+$*587+ie*114)/1e3>140}function o(f){return f.textColor&&f.textColor!=="#ffffff"&&f.textColor!=="#fff"?!0:a(f.bgColor)}let r=nt(),s=window.location.origin,l=q.category||"All templates",c=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository \xB7 18.4k stars",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}],u=["Claim URL","Your goal","Template","Build & publish"];function p(f){return`
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px;">
        ${u.map((S,x)=>`
          <span style="display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font-size:12.5px;font-weight:700;
            background:${x===f?"#0070f3":x<f?"#e0f2fe":"#f1f5f9"};
            color:${x===f?"#ffffff":x<f?"#0369a1":"#64748b"};">
            <b style="display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;font-size:11px;background:${x===f?"rgba(255,255,255,.25)":"rgba(0,0,0,.06)"};">${x<f?O("check",11):x+1}</b>${S}
          </span>`).join("")}
      </div>`}function k(f,S,x){return`
      <div style="display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap;margin:0 0 16px;">
        ${x?`<button class="sso-btn" id="btnFlowBack" style="width:auto;padding:8px 16px;flex-shrink:0;display:inline-flex;align-items:center;gap:6px;">${O("back",15)}${x.replace(/^←\s*/,"")}</button>`:""}
        <div style="min-width:0;">
          <h2 style="margin:0 0 4px;font-size:22px;color:#0b132b;">${f}</h2>
          <p style="color:#64748b;font-size:14px;margin:0;">${S}</p>
        </div>
      </div>`}function b(){q.mode="list",q.slug=null,q.goal="",q.category=null,J()}function v(f,S={}){q.mode="editor",q.slug=f,oa(e,f,{themes:c,...S,onExit:()=>{b(),Promise.resolve().then(()=>(me(),si)).then(x=>x.syncPagesFromServer()).then(()=>{q.mode==="list"&&J()}).catch(()=>{})},onPublished:x=>{let $=y.cachedBios.findIndex(U=>U&&U.slug===x.slug),ie={...x,id:x.id||x._id||x.slug};$>=0&&(y.cachedBios[$]={...y.cachedBios[$],...ie})}})}function d(){let f=y.appUser||{},S=(f.name||(f.email||"").split("@")[0]||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);return S.length>=3?S:""}function g(){let f=window.location.host||"healink.store";e.innerHTML=`
      ${k("Create a new page","First, claim the link people will use to visit your page.","\u2190 My Pages")}
      ${p(0)}
      <div style="max-width:620px;background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;padding:26px;box-shadow:0 10px 30px rgba(15,23,42,0.05);">
        <h3 style="margin:0 0 6px;font-size:18px;color:#0b132b;">Claim your page URL</h3>
        <p style="margin:0 0 18px;color:#64748b;font-size:13.5px;line-height:1.6;">Pick something short and easy to remember \u2014 like your name or brand. You can share it in your social bios, QR codes and anywhere else.</p>
        <label for="claimSlugInput" style="display:block;font-size:12.5px;font-weight:600;color:#475569;margin-bottom:6px;">Page URL</label>
        <div style="display:flex;align-items:stretch;border:1.5px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;" id="claimBox">
          <span style="display:flex;align-items:center;padding:0 12px;background:#f8fafc;color:#64748b;font-size:14px;font-weight:600;border-right:1px solid #e2e8f0;white-space:nowrap;">${K(f)}/m/</span>
          <input id="claimSlugInput" type="text" maxlength="60" autocomplete="off" spellcheck="false" value="${K(d())}" placeholder="your-name"
            style="flex:1;min-width:0;border:0;outline:none;padding:13px 12px;font-size:15px;font-weight:600;color:#0b132b;background:transparent;font-family:inherit;">
        </div>
        <div id="claimStatus" style="min-height:22px;font-size:13px;margin-top:8px;"></div>
        <button class="auth-submit-btn" id="btnClaimCreate" style="width:auto;margin:14px 0 0;padding:12px 28px;" disabled>Create your page</button>
      </div>
    `;let S=n("#claimSlugInput"),x=n("#claimStatus"),$=n("#btnClaimCreate"),ie=null,U="",Y=!1,C=(A,T)=>{x.innerHTML=A,x.style.color=T||"#64748b"},P=async()=>{let A=S.value.trim().toLowerCase();if(U=A,!A)return Y=!1,$.disabled=!0,C("");C("Checking\u2026");try{let T=await _e("GET","/api/bios/check-slug?slug="+encodeURIComponent(A));return U!==A?void 0:(Y=!!T.available,$.disabled=!Y,C(Y?`${O("check",14)} <b>${K(window.location.host)}/m/${K(A)}</b> is available`:`${O("x",14)} ${K(T.reason||"Not available")}`,Y?"#15803d":"#dc2626"))}catch(T){return Y=!1,$.disabled=!0,C(K(T.message),"#dc2626")}};S.oninput=()=>{let A=S.value.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9_-]/g,"");A!==S.value&&(S.value=A),Y=!1,$.disabled=!0,clearTimeout(ie),ie=setTimeout(P,350)},S.onkeydown=A=>{A.key==="Enter"&&Y&&$.click()},S.value&&P(),setTimeout(()=>S.focus(),50),n("#btnFlowBack").onclick=b,$.onclick=async()=>{let A=S.value.trim().toLowerCase();$.disabled=!0,$.textContent="Creating\u2026";try{let T=await _e("POST","/api/bios/new",{slug:A});q.slug=T.page.slug,y.cachedBios.unshift({...T.page,id:T.page.id||T.page.slug}),q.mode="goal",J()}catch(T){if($.textContent="Create your page",T.data&&T.data.code==="PLAN_LIMIT_REACHED"){m(T.message||"Page limit reached for your plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),$.disabled=!1;return}C(O("alert",14)+" "+K(T.message||"Could not create the page"),"#dc2626"),$.disabled=!1}}}function L(){e.innerHTML=`
      ${k("What's the main goal of your page?","We'll show you the templates that fit best. Your page is saved as a draft.","\u2190 My Pages")}
      ${p(1)}
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;max-width:900px;">
        ${ra.map(S=>`
          <button class="goal-card" data-goal="${S.id}" style="text-align:left;padding:18px;border-radius:16px;border:2px solid ${q.goal===S.id?"#0070f3":"#e2e8f0"};background:${q.goal===S.id?"#eff6ff":"#ffffff"};cursor:pointer;font-family:inherit;">
            <div style="margin-bottom:10px;">${Ne(S.icon,40)}</div>
            <div style="font-weight:800;color:#0b132b;font-size:15px;margin-bottom:3px;">${S.title}</div>
            <div style="color:#64748b;font-size:12.5px;">${S.desc}</div>
          </button>`).join("")}
      </div>
      <div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap;">
        <button class="auth-submit-btn" id="btnGoalContinue" style="width:auto;margin:0;padding:12px 28px;" ${q.goal?"":"disabled"}>Continue</button>
        <button class="sso-btn" id="btnGoalSkip" style="width:auto;padding:10px 20px;">Skip</button>
      </div>
    `,n("#btnFlowBack").onclick=b,G(".goal-card").forEach(S=>{S.onclick=()=>{q.goal=S.dataset.goal,L()}});let f=()=>{let S=ra.find(x=>x.id===q.goal);q.category=S?S.category:"All templates",l=q.category,q.mode="catalog",J()};n("#btnGoalContinue").onclick=f,n("#btnGoalSkip").onclick=()=>{q.goal="",f()}}async function E(f){let S=q.slug,x=Ye.default.contentFromTemplate(f||null,S);try{f&&await _e("PUT","/api/bios/"+encodeURIComponent(S)+"/draft",{content:x}),v(S)}catch($){m($.message||"Could not apply the template")}}function B(){let f=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],S=l==="All templates"?c:c.filter(x=>x.category===l);e.innerHTML=`
      ${k("Choose a template","Start with a design you like \u2014 you can change everything later \u2014 or start from scratch.","\u2190 Back")}
      ${p(2)}
      <div class="bio-cat-pills-bar" style="display:flex;gap:10px;overflow-x:auto;padding-bottom:12px;margin:0 0 20px;align-items:center;-webkit-overflow-scrolling:touch;scrollbar-width:none;">
        ${f.map(x=>`
          <button class="home-type-tab ${l===x?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${x}">
            ${x} ${x==="All templates"?`(${c.length})`:""}
          </button>`).join("")}
      </div>
      <div class="template-grid" id="templateGrid">
        <div class="template-card template-card-light" id="btnStartScratch" style="border:2px dashed #93c5fd;background:#f8fbff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:320px;padding:24px;cursor:pointer;">
          <div style="width:64px;height:64px;border-radius:50%;background:#e0f2fe;display:grid;place-items:center;color:#0070f3;margin-bottom:14px;">${O("plus",30)}</div>
          <h4 style="margin:0 0 6px;color:#0b132b;font-size:16px;font-weight:800;">Start from scratch</h4>
          <p style="font-size:12.5px;color:#64748b;line-height:1.5;margin:0 0 16px;">A clean page \u2014 add your own links, socials, images and videos.</p>
          <span class="auth-submit-btn" style="width:auto;margin:0;padding:10px 20px;font-size:13px;">Start blank \u2192</span>
        </div>
        ${S.map(x=>{let $=o(x),ie=x.bgColor||($?"#ffffff":"#0f172a"),U=$?`linear-gradient(180deg, ${x.bgColor} 0%, ${x.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${x.bgColor} 0%, ${x.cardBg||"#111827"} 100%)`,Y=$?x.textColor||"#1e293b":"#ffffff",C=$?"#64748b":"#94a3b8",P=$?`${x.accent}14`:`${x.accent}1a`,A=$?`${x.accent}30`:`${x.accent}38`,T=$?`${x.accent}30`:`${x.accent}33`,R=x.btnShadow&&x.btnShadow!=="none"?x.btnShadow:`0 4px 16px ${x.accent}35`;return`
          <div class="template-card ${$?"template-card-light":"template-card-dark"}" data-id="${x.id}" style="--tmpl-accent:${x.accent}; --tmpl-border:${T}; --tmpl-hover-shadow:${x.accent}38; --tmpl-footer-bg:${U}; --tmpl-card-bg:${ie}; --tmpl-divider:${$?x.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${T}; background:${ie}; box-shadow: 0 10px 28px ${x.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
            <div class="tpl-live" data-tpl="${x.id}" style="position:relative;height:360px;overflow:hidden;background:${x.bgColor};border-radius:inherit;"></div>
            <div class="template-card-footer" style="background:${U} !important; border-top: 1px solid ${$?x.accent+"20":"rgba(255,255,255,0.08)"};">
              <div>
                <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${x.accent};background:${P};border:1px solid ${A};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${x.badge}</span>
                <h4 style="margin:4px 0 6px;color:${Y};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${x.title}</h4>
                <p style="font-size:12px;color:${C};line-height:1.45;margin:0 0 14px;">${x.desc}</p>
              </div>
              <button class="auth-submit-btn btn-use-template" data-id="${x.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${x.btnBg};color:${x.btnColor};box-shadow:${R};border:none;border-radius:9999px;cursor:pointer;">
                Use this template \u2192
              </button>
            </div>
          </div>`}).join("")}
      </div>
    `,G(".tpl-live").forEach(x=>{let $=c.find(Y=>Y.id===x.dataset.tpl);if(!$)return;let ie=Ye.default.contentFromTemplate($,$.id),U=document.createElement("iframe");U.setAttribute("aria-hidden","true"),U.tabIndex=-1,U.loading="lazy",U.style.cssText="position:absolute;top:0;left:50%;width:390px;height:820px;border:0;transform:translateX(-50%) scale(0.66);transform-origin:top center;pointer-events:none;",U.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="'+K(Ye.default.fontStylesheetUrl(ie.design.font))+'"><style>html,body{margin:0;overflow:hidden;background:'+ie.design.bgColor+"}"+Ye.default.renderCss(ie.design)+"</style></head><body>"+Ye.default.renderBodyHtml(ie,{mode:"preview",slug:$.id})+"</body></html>",x.appendChild(U)}),n("#btnFlowBack").onclick=()=>{q.mode="goal",J()},G(".filter-cat-btn").forEach(x=>{x.onclick=()=>{l=x.dataset.cat,q.category=l,B()}}),n("#btnStartScratch").onclick=()=>E(null),G(".template-card[data-id]").forEach(x=>{x.onclick=()=>{let $=c.find(ie=>ie.id===x.dataset.id);$&&E($)}})}function H(f){return f.status==="draft"?'<span style="background:#fef3c7;color:#b45309;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Draft \xB7 not published</span>':f.hasUnpublishedChanges?'<span style="background:#e0f2fe;color:#0369a1;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Live \xB7 unpublished changes</span>':'<span style="background:#dcfce7;color:#15803d;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">\u25CF Live</span>'}function N(f){if(!f)return"Recently";let S=new Date(f);return isNaN(S.getTime())?String(f):S.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}function te(){let f=`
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
      </div>`,S=()=>{q.mode="claim",q.slug=null,q.goal="",J()};if(r.length===0){e.innerHTML=`${f}
        <div style="text-align:center;padding:50px 24px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:16px;max-width:560px;margin:32px auto;">
          <div style="margin-bottom:12px;">${Ne("bio-page-3d.png",64)}</div>
          <h3 style="color:#0070f3;font-size:18px;font-weight:800;margin:0 0 8px;">No bio pages created yet</h3>
          <p style="color:#64748b;font-size:14px;margin:0 0 20px;line-height:1.6;">Build one mobile page for all your links, social profiles, images, videos and offers \u2014 then share it everywhere.</p>
          <button class="auth-submit-btn" id="btnEmptyCreateBio" style="width:auto;margin:0 auto;padding:12px 28px;display:inline-flex;align-items:center;gap:6px;">${O("plus",16)} Create your first page</button>
        </div>`,n("#btnCreatePage").onclick=S,n("#btnEmptyCreateBio").onclick=S;return}let x=r.filter(U=>U.status!=="draft").length;e.innerHTML=`${f}
      <div class="page-search-bar-row">
        <div class="dash-search-box" style="max-width:380px;">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" class="dash-search-input page-search-input" id="pageSearchInput" placeholder="Search bio pages by title or URL..." autocomplete="off">
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-left:auto;">
          <span class="page-count-badge">${r.length} page${r.length===1?"":"s"} \xB7 ${x} live</span>
          <button class="auth-submit-btn" id="btnCreatePageVisible" style="width:auto;margin:0;padding:10px 20px;font-size:13.5px;display:inline-flex;align-items:center;gap:6px;">${O("plus",16)} Create page</button>
        </div>
      </div>
      <div id="pagesListContainer">
        ${r.map(U=>{let Y=U.url||`${s}/m/${U.slug}`,C=U.design||{},P=C.bgColor||"#030712",A=C.accent||"#38bdf8",T=C.btnBg||"#0d172e",R=U.status!=="draft";return`
          <div class="page-row-card" data-slug="${K(U.slug)}" data-title="${K((U.title||"").toLowerCase())}">
            <div class="page-row-main" style="cursor:pointer;" data-edit="${K(U.slug)}">
              <div class="page-wireframe-thumb" style="background:${K(P)};border-color:${K(A)}55;">
                <span style="display:block;width:18px;height:18px;border-radius:50%;background:${K(A)};margin:0 auto 5px;"></span>
                <div class="wireframe-bar" style="background:${K(T)};opacity:1;"></div>
                <div class="wireframe-bar" style="background:${K(T)};opacity:.8;"></div>
                <div class="wireframe-bar" style="background:${K(T)};opacity:.6;"></div>
              </div>
              <div class="page-row-info">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
                  <b style="font-size:15px;color:#0b132b;">${K(U.title||U.slug)}</b>
                  ${H(U)}
                </div>
                <h3 class="page-row-title" style="margin:0;">
                  ${R?`<a href="${K(Y)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${K(Y.replace(/^https?:\/\//,""))} \u2197</a>`:`<span style="color:#94a3b8;">${K(Y.replace(/^https?:\/\//,""))}</span>`}
                </h3>
                <div class="page-row-tagline">Created ${K(N(U.createdAt))}${U.publishedAt?" \xB7 Published "+K(N(U.publishedAt)):""}</div>
                <div class="page-row-stats">
                  <span style="display:inline-flex;align-items:center;gap:5px;">${O("eye",15)} <b>${U.views||0}</b> views</span>
                  <span style="display:inline-flex;align-items:center;gap:5px;">${O("click",15)} <b>${U.engagements||0}</b> clicks</span>
                </div>
              </div>
            </div>
            <div class="page-row-actions">
              <button class="auth-submit-btn page-live-btn" data-edit="${K(U.slug)}" style="border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;">${O("edit",15)} Edit page</button>
              ${R?`<a class="sso-btn" style="width:auto;padding:8px 14px;text-decoration:none;" href="${K(Y)}" target="_blank" rel="noopener"><span style="display:inline-flex;align-items:center;gap:6px;">View ${O("external",14)}</span></a>`:""}
              <button class="topbar-icon-btn" title="Copy page link" data-copy="${K(Y)}" style="color:#0070f3;">${O("copy",17)}</button>
              ${R?`<button class="topbar-icon-btn" title="Share QR" data-qr="${K(U.slug)}" style="color:#0070f3;">${O("qr",17)}</button>`:""}
              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" data-delete="${K(U.slug)}">${O("trash",17)}</button>
            </div>
          </div>`}).join("")}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">\u2022 You've reached the end of your Pages \u2022</div>
    `;let $=n("#pageSearchInput");$&&($.oninput=()=>{let U=$.value.toLowerCase().trim();G(".page-row-card").forEach(Y=>{let C=!U||Y.dataset.slug.includes(U)||Y.dataset.title.includes(U);Y.style.display=C?"flex":"none"})}),n("#btnCreatePage").onclick=S,n("#btnCreatePageVisible").onclick=S;let ie=n("#pagesListContainer");ie.onclick=U=>{let Y=U.target.closest("[data-delete]");if(Y)return window.appShell.deletePage(Y.dataset.delete);let C=U.target.closest("[data-copy]");if(C)return window.appShell.copy(C.dataset.copy);let P=U.target.closest("[data-qr]");if(P)return window.appShell.navigate("qr-detail",P.dataset.qr);let A=U.target.closest("[data-edit]");if(A&&!U.target.closest("a"))return v(A.dataset.edit)}}function J(){switch(r=nt(),q.mode){case"claim":return g();case"goal":return q.slug?L():g();case"catalog":return q.slug?B():g();case"editor":return q.slug?v(q.slug):te();default:return q.mode="list",te()}}J()}async function ca(e,t){let i=nt();if(!i.length)try{let{syncPagesFromServer:r}=await Promise.resolve().then(()=>(me(),si));await r(),i=nt()}catch{}if(!i.length){if(m("Create a Bio Page first, then add links to it."),window.appShell){try{history.replaceState(null,"","#pages")}catch{}window.appShell.navigate("pages","create")}return}let a=document.createElement("div");a.style.cssText="position:fixed;inset:0;background:rgba(11,19,43,.45);z-index:9999;display:grid;place-items:center;padding:16px;",a.innerHTML=`
    <div style="background:#fff;border-radius:18px;max-width:440px;width:100%;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.25);font-family:inherit;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <h3 style="margin:0;font-size:18px;color:#0b132b;">Add to a page</h3>
        <button data-close style="border:0;background:transparent;font-size:18px;cursor:pointer;color:#64748b;">${O("x",18)}</button>
      </div>
      <p style="margin:0 0 14px;color:#64748b;font-size:13px;line-height:1.5;">\u201C${K(t||e)}\u201D will be added as a button. Open the page and publish to make it live.</p>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow:auto;">
        ${i.map(r=>`
          <button data-page="${K(r.slug)}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;cursor:pointer;text-align:left;font-family:inherit;">
            <span><b style="color:#0b132b;font-size:14px;">${K(r.title||r.slug)}</b><br><small style="color:#64748b;">/m/${K(r.slug)}</small></span>
            <span style="color:#0070f3;font-weight:700;font-size:13px;">Add</span>
          </button>`).join("")}
      </div>
    </div>`;let o=()=>a.remove();a.onclick=async r=>{if(r.target===a||r.target.closest("[data-close]"))return o();let s=r.target.closest("[data-page]");if(s){s.disabled=!0;try{await _e("POST","/api/bios/"+encodeURIComponent(s.dataset.page)+"/blocks",{type:"link",label:t||e,url:e}),o(),m("Added! Open the page and click \u201CPublish changes\u201D to make it live.")}catch(l){s.disabled=!1,m(l.message||"Could not add the link")}}},(document.querySelector("main")||document.body).appendChild(a)}var Ye,K,q,ra,It=we(()=>{me();Ye=qt(ti());sa();ii();K=Ye.default.escapeHtml,q={mode:"list",slug:null,goal:"",category:null},ra=[{id:"audience",icon:"growth-3d.png",title:"Grow my audience",desc:"Creators, artists and influencers",category:"Creator & Music"},{id:"sell",icon:"retail-3d.png",title:"Sell products",desc:"Shops, brands and ecommerce",category:"Retail & Ecommerce"},{id:"business",icon:"enterprise-3d.png",title:"Promote my business",desc:"Services, hotels, agencies",category:"Business & Hospitality"},{id:"food",icon:"food-3d.svg",title:"Restaurant or caf\xE9",desc:"Menus, orders and bookings",category:"Food & Drink"},{id:"fitness",icon:"health-3d.png",title:"Health & fitness",desc:"Coaches, gyms and wellness",category:"Health & Fitness"},{id:"tech",icon:"laptop-3d.png",title:"Tech or product launch",desc:"Apps, startups and Web3",category:"Tech & Web3"},{id:"other",icon:"sparkles-3d.png",title:"Something else",desc:"Show me all templates",category:"All templates"}]});function fn(){if(document.getElementById(da))return;let e=document.createElement("style");e.id=da,e.textContent=`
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
  `,document.head.appendChild(e)}function He(e,t,i=""){return`<span class="hea-skel" role="img" aria-label="Loading" style="width:${e};height:${t};${i}"></span>`}function zt(e){return Array.from({length:e},()=>`
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        ${He("40%","14px")}
        ${He("15%","14px")}
      </div>
      ${He("100%","6px","display:block;border-radius:99px;")}
    </div>
  `).join("")}function gn(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Bt(e){return Math.min(Math.max(Number(e)||0,0),100)}function Ie(e){return Number(e||0).toLocaleString()}function bn(e){return{totalClicks:e.reduce((t,i)=>{let a=typeof i.clicks=="number"?i.clicks:Array.isArray(i.clicks)?i.clicks.length:0;return t+a},0),totalScans:e.reduce((t,i)=>{let a=typeof i.scans=="number"?i.scans:parseInt(i.scans,10)||0;return t+a},0)}}function pa(e){return!Array.isArray(e)||e.length===0?`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="margin-bottom:6px;"><img src="/images/overview-3d.png" alt="" width="40" height="40" style="width:40px;height:40px;object-fit:contain;vertical-align:middle;" /></div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `:e.map(t=>{let i=Bt(t.percent);return`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">${gn(t.name||"Direct")}</span>
          <span style="color:#0070f3;font-weight:700;">${i}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${Ie(t.count)})</span></span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${i}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
        </div>
      </div>
    `}).join("")}function ha(e){let t=[{label:"Mobile (iOS &amp; Android)",value:Bt(e?.mobile),color:"#059669"},{label:"Desktop (Windows &amp; Mac)",value:Bt(e?.desktop),color:"#0070f3"},{label:"Tablet",value:Bt(e?.tablet),color:"#8b5cf6"}];return t.some(i=>i.value>0)?t.map(i=>`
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
        <div style="margin-bottom:6px;"><img src="/images/laptop-3d.png" alt="" width="40" height="40" style="width:40px;height:40px;object-fit:contain;vertical-align:middle;" /></div>
        <b>No device data yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Visitor device classifications (Mobile, Desktop, Tablet) will automatically render here as clicks arrive.</p>
      </div>
    `}function ua(e){return`
    <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
      <b>Couldn't load ${e}</b>
      <p style="margin:4px 0 10px;font-size:12px;color:#94a3b8;">Check your connection and try again.</p>
      <button type="button" data-analytics-retry style="padding:6px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:12px;font-weight:700;cursor:pointer;">
        Retry
      </button>
    </div>
  `}async function fa(e){fn();let t=e._analyticsRenderId=(e._analyticsRenderId||0)+1,i=()=>e._analyticsRenderId===t,a=Ce(),o=bn(a),r=JSON.parse(localStorage.getItem("hea_session")||"{}"),s=!!(r&&r.token),l={totalClicks:o.totalClicks,totalScans:o.totalScans,uniqueVisitors:0},c=!s,u=!1;e.innerHTML=`
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" aria-live="polite" style="font-size:11.5px;color:#64748b;font-weight:500;">${s?"\xB7 Loading live data\u2026":"\xB7 Updated just now"}</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span><i class="hi hi-download" aria-hidden="true"></i></span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div class="analytics-kpi-grid" id="analyticsKpiGrid" aria-busy="${s}" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${Ie(a.length)}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;"><i class="hi-dot" style="color:#10b981" aria-hidden="true"></i> Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;min-height:40px;" id="analyticsLiveClicks">
          ${s?He("110px","34px"):Ie(l.totalClicks)}
        </div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b id="analyticsUniqueVisitors">${s?He("36px","12px"):"0"}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;min-height:40px;" id="analyticsTotalScans">
          ${s?He("90px","34px"):Ie(l.totalScans)}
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
          Export report <i class="hi hi-download" aria-hidden="true"></i>
        </button>
      </div>
    </div>

    <!-- Top Referrers & Channels -->
    <div class="dash-grid-2 analytics-channels-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px;">
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Top Traffic Channels</h4>
        <div id="analyticsChannels" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${s?zt(4):pa([])}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div id="analyticsDevices" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${s?zt(3):ha(null)}
        </div>
      </div>
    </div>
  `;let p=E=>e.querySelector("#"+E),k=(E,B)=>{let H=p(E);H&&(H.innerHTML=B)},b=(E,B)=>{let H=p(E);H&&(H.textContent=B)};function v(){k("analyticsLiveClicks",He("110px","34px")),k("analyticsUniqueVisitors",He("36px","12px")),k("analyticsTotalScans",He("90px","34px")),k("analyticsChannels",zt(4)),k("analyticsDevices",zt(3)),b("analyticsLastUpdated","\xB7 Loading live data\u2026"),p("analyticsKpiGrid")?.setAttribute("aria-busy","true")}async function d(){if(!u){u=!0;try{let E=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+r.token}});if(!i())return;if(!E.ok)throw new Error("HTTP "+E.status);let B=await E.json();if(!i())return;B.totalClicks!==void 0&&(l.totalClicks=B.totalClicks),B.totalScans!==void 0&&(l.totalScans=B.totalScans),B.uniqueVisitors!==void 0&&(l.uniqueVisitors=B.uniqueVisitors),b("analyticsLiveClicks",Ie(l.totalClicks)),b("analyticsUniqueVisitors",Ie(l.uniqueVisitors)),b("analyticsTotalScans",Ie(l.totalScans)),k("analyticsChannels",pa(B.topReferrers)),k("analyticsDevices",ha(B.deviceBreakdown)),b("analyticsLastUpdated","\xB7 Updated just now"),c=!0}catch{if(!i())return;b("analyticsLiveClicks",Ie(o.totalClicks)),b("analyticsUniqueVisitors","\u2014"),b("analyticsTotalScans",Ie(o.totalScans)),k("analyticsChannels",ua("traffic channels")),k("analyticsDevices",ua("device data")),b("analyticsLastUpdated","\xB7 Couldn't load live data"),e.querySelectorAll("[data-analytics-retry]").forEach(B=>{B.onclick=()=>{v(),d()}})}finally{u=!1,i()&&p("analyticsKpiGrid")?.setAttribute("aria-busy","false")}}}if(window.EventSource&&s){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let E=new EventSource("/api/analytics/stream?token="+encodeURIComponent(r.token));window._analyticsEventSource=E,E.addEventListener("click",()=>{!c||!i()||(l.totalClicks+=1,b("analyticsLiveClicks",Ie(l.totalClicks)),b("analyticsLastUpdated","\xB7 Click recorded just now!"))})}catch{}}let g=n("#btnExportCSV");g&&(g.onclick=yt);let L=n("#btnAIAnalyze");L&&(L.onclick=()=>{let E=n("#appAssistDrawer");E&&(E.hidden=!1);let B=n("#drawerChatInput");B&&(B.value=`Analyze my click analytics: I have ${a.length} links and ${l.totalClicks} total clicks. How can I increase conversion?`,n("#drawerChatForm")?.dispatchEvent(new Event("submit")))}),s&&await d()}var da,ga=we(()=>{me();Be();da="hea-skeleton-style"});function ci(e){let t=n("#appAssistDrawer"),i=n("#drawerAiContent"),a=n("#drawerSettingsContent"),o=n("#drawerChatForm"),r=n("#drawerTitle"),s=n("#drawerCloseBtn"),l=n(".drawer-drag-handle");if(l&&t&&!l._bound){l._bound=!0;let c=0;l.addEventListener("touchstart",u=>{c=u.touches[0].clientY},{passive:!0}),l.addEventListener("touchmove",u=>{u.touches[0].clientY-c>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(i&&(i.hidden=!0),o&&(o.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(i&&(i.hidden=!0),o&&(o.style.display="none"),a&&(a.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(i&&(i.hidden=!1),o&&(o.style.display=""),a&&(a.hidden=!0),r&&(r.innerHTML='<span><i class="hi hi-sparkles" aria-hidden="true"></i></span> HEA Assist'),s&&(s.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function xt(e){let t=!e||e==="auto"?(navigator.language||"en").split("-")[0]:e;document.documentElement.lang=t,document.documentElement.dir=vn.has(t)?"rtl":"ltr";try{localStorage.setItem("hea_language",e||"auto")}catch{}}async function le(e,t,i){let a=re();if(!a)return ve(),{ok:!1,status:401,data:{}};let o={Authorization:"Bearer "+a};i!==void 0&&(o["Content-Type"]="application/json");let r;try{r=await fetch(t,{method:e,headers:o,body:i!==void 0?JSON.stringify(i):void 0})}catch{return{ok:!1,status:0,data:{error:"Unable to reach the server. Check your connection."}}}let s=await r.json().catch(()=>({}));return r.status===401&&!t.startsWith("/api/auth/change-password")&&(m("Your session ended. Please log in again."),setTimeout(ve,900)),{ok:r.ok,status:r.status,data:s}}function st(e,t){try{let i=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),o={...i?JSON.parse(i):{},...t||{},isVerified:!0};e&&(o.token=e,localStorage.setItem("hea_token",e),sessionStorage.setItem("hea_token",e)),localStorage.setItem("hea_session",JSON.stringify(o)),sessionStorage.setItem("hea_session",JSON.stringify(o))}catch{}if(t){t.name&&(y.appUser.name=t.name),t.email&&(y.appUser.email=t.email);let i=n("#sidebarUserName");i&&t.name&&(i.textContent=t.name);let a=n("#topbarAvatar");a&&t.name&&(a.textContent=t.name.split(" ").map(o=>o[0]).join("").slice(0,2).toUpperCase())}}function Je(e,t=!1){if(!e)return"\u2014";let i=new Date(e);return isNaN(i)?"\u2014":t?i.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function ma(e){if(!e)return"";let t=Math.max(0,Math.round((Date.now()-new Date(e).getTime())/1e3));return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} days ago`}function X(e,t,i){e&&(t?(e.dataset.label=e.textContent,e.textContent=i||"Saving\u2026",e.disabled=!0):(e.textContent=e.dataset.label||e.textContent,e.disabled=!1))}function di(e,t){let i=URL.createObjectURL(e),a=document.createElement("a");a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}function xn(){return`
    <div class="view-header">
      <div class="header-title-col">
        <div style="display:flex;align-items:center;gap:10px;">
          <h2>Settings &amp; Workspace</h2>
          <span class="view-header-badge" style="background:rgba(100,116,139,0.1);color:#475569;border:1px solid rgba(100,116,139,0.25);"><span><i class="hi hi-settings" aria-hidden="true"></i></span> Account</span>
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
              <input type="text" id="setDisplayName" maxlength="80" value="${_(y.appUser.name||"")}" style="${Fe}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${pe}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(va).map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}
              </select>
            </div>
            <button type="button" class="sso-btn" id="btnSaveLanguage" style="width:auto;padding:8px 18px;margin-bottom:12px;">Update language</button>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSecurity" class="settings-content-section">
            <h3 style="${Ae}">Security &amp; authentication</h3>
            <div id="setPasswordBlock"></div>
            <div class="settings-section-divider"></div>
            <h3 style="${Ae}">Two-factor authentication</h3>
            <p style="${ot}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${pe}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${Ae}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${ot}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${pe}">Loading sessions\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${Ae}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${pe}">Loading\u2026</div></div>
            <div class="settings-section-divider"></div>
            <h3 style="${Ae}">Email notifications</h3>
            <div id="setMailWarning"></div>
            <div id="setEmailPrefs"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAccountDetails" class="settings-content-section">
            <h3 style="${Ae}">Account details</h3>
            <div id="setAccountDetails" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionBilling" class="settings-content-section">
            <h3 style="${Ae}">Plan &amp; usage</h3>
            <div id="setBillingBlock"><div style="${pe}">Loading usage\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${Ae}">Users &amp; team</h3>
            <p style="${ot}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${pe}">Loading workspaces\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${Ae}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;"><i class="hi hi-download" aria-hidden="true"></i> Export CSV</button>
            </div>
            <p style="${ot}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${ye}"><div style="${pe}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${Ae}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${Ae}">Download your data (SAR)</h3>
            <p style="${ot}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, analytics, sessions and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${Ae}color:#b91c1c;">Delete account</h3>
            <p style="${ot}">Permanently deletes your account and every link, QR code, bio page and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>
            </div>
          </div>
        </div>
      </div>
    </div>`}function wn(){let e=n("#setPlanPill"),t=z.overview;if(!e||!t)return;let i=t.entitlements.planKey==="free"&&!t.user.isAdmin;e.innerHTML=t.user.isAdmin?'<span><i class="hi hi-shield" aria-hidden="true"></i></span> Admin \xB7 Unlimited':`<span>${i?'<i class="hi hi-sprout" aria-hidden="true"></i>':'<i class="hi hi-crown" aria-hidden="true"></i>'}</span> ${_(t.entitlements.name)} plan`,e.style.background=i?"rgba(100,116,139,0.1)":"rgba(245,158,11,0.1)",e.style.color=i?"#475569":"#b45309"}function kn(){let e=z.overview;if(!e)return;let t=n("#setDisplayName");t&&document.activeElement!==t&&(t.value=e.user.name||"");let i=n("#setLanguage");i&&document.activeElement!==i&&(i.value=e.user.language||"auto")}function Sn(){let e=n("#setPasswordBlock"),t=z.overview;if(!e||!t||e.dataset.rendered===String(t.user.hasPassword))return;if(e.dataset.rendered=String(t.user.hasPassword),!t.user.hasPassword){let a=t.user.authProviders.filter(o=>o!=="password").map(o=>o[0].toUpperCase()+o.slice(1)).join(" / ")||"social sign-in";e.innerHTML=`<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${ye}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${_(a)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${_(t.user.email)}.</div>`;return}let i=t.security.passwordChangedAt?`Last changed ${Je(t.security.passwordChangedAt)}.`:"";e.innerHTML=`
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${i}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${Fe}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${Fe}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${Fe}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`,n("#btnUpdatePass").onclick=In}function pi(){let e=n("#set2faBlock"),t=z.overview;if(!(!e||!t)&&!(e.dataset.mode==="setup"||e.dataset.mode==="codes"))if(t.security.twoFactorEnabled){let i=t.security.recoveryCodesRemaining;e.dataset.mode="on",e.innerHTML=`
      <div style="${ye}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">\u2713 Two-factor authentication is on</div>
          <div style="${pe}">${i} of 8 recovery codes left${i<=2?' \u2014 <b style="color:#b45309;">generate new ones soon</b>':""}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${t.user.hasPassword?"":"hidden"}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${Ut}padding:9px 16px;">Turn off 2FA</button>
      </div>`,n("#btn2faNewCodes").onclick=Bn,n("#btn2faDisable").onclick=Un}else e.dataset.mode="off",e.innerHTML=`
      <div style="${ye}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${pe}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`,n("#btn2faSetup").onclick=zn}function Cn(){let e=n("#setSessionsList");if(!e)return;if(!z.sessions.length){e.innerHTML=`<div style="${pe}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;return}let t=c=>c==="mobile"?'<i class="hi hi-phone" aria-hidden="true"></i>':c==="tablet"?'<i class="hi hi-tablet" aria-hidden="true"></i>':'<i class="hi hi-monitor" aria-hidden="true"></i>',i={signed_out:"Signed out",revoked_by_user:"Signed out from Settings",signed_out_elsewhere:"Signed out from another device",password_changed:"Ended by password change",password_reset:"Ended by password reset",email_changed:"Ended by email change"},a=z.sessions.filter(c=>!c.revokedAt),o=z.sessions.filter(c=>c.revokedAt).slice(0,5),r=c=>{let u=[c.city,c.country].filter(Boolean).join(", ")||"Location unknown",p=c.revokedAt?`<span style="font-size:12px;color:#94a3b8;">${_(i[c.revokedReason]||"Ended")} \xB7 ${ma(c.revokedAt)}</span>`:c.current?'<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>':`<button type="button" class="btn-revoke-session" data-sid="${_(c.sid)}" style="${Ut}">Sign out</button>`;return`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${c.revokedAt?"opacity:.6;":""}">
      <div style="display:flex;gap:10px;align-items:center;min-width:0;flex:1 1 200px;">
        <div style="font-size:20px;flex-shrink:0;">${t(c.deviceType)}</div>
        <div style="min-width:0;"><div style="font-weight:700;color:#0b132b;font-size:14px;word-break:break-word;">${_(c.browser||"Browser")} on ${_(c.os||"Unknown OS")}</div>
          <div style="font-size:12px;color:#64748b;word-break:break-word;">${_(u)} \xB7 signed in ${Je(c.createdAt,!0)} via ${_((c.method||"password").replace("_"," "))}${c.revokedAt?"":` \xB7 active ${ma(c.lastSeenAt)}`}</div></div>
      </div>${p}</div>`};e.innerHTML=a.map(r).join("")+(o.length?`<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${o.map(r).join("")}`:""),e.querySelectorAll(".btn-revoke-session").forEach(c=>c.onclick=()=>Dn(c.dataset.sid,c));let s=a.filter(c=>!c.current).length,l=n("#btnRevokeOthers");l&&(l.disabled=s===0)}function $n(){let e=n("#setEmailBlock"),t=z.overview;if(!e||!t||e.dataset.mode==="editing")return;let i=t.user,a=t.security.twoFactorEnabled,o=`
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td data-label="Email"><b style="word-break:break-all;">${_(i.email)}</b></td><td data-label="Status"><span style="color:#10b981;font-size:13px;font-weight:700;">${i.isVerified?"\u2713 Verified":"Unverified"}</span></td><td data-label="Use" style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;i.pendingEmail?o+=`<div style="${ye}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${_(i.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`:o+=`<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${ye}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${Fe}"></div>
        ${i.hasPassword?`<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${Fe}"></div>`:""}
        ${a?'<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
        <div style="${pe}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`,e.innerHTML=o,n("#btnStartEmail")&&(n("#btnStartEmail").onclick=()=>{n("#setEmailForm").hidden=!1,n("#btnStartEmail").hidden=!0,e.dataset.mode="editing"}),n("#btnSendEmailCode")&&(n("#btnSendEmailCode").onclick=_n),n("#btnConfirmEmail")&&(n("#btnConfirmEmail").onclick=Hn),n("#btnCancelEmail")&&(n("#btnCancelEmail").onclick=jn)}function Ln(){let e=n("#setEmailPrefs"),t=z.overview;if(!e||!t)return;let i=n("#setMailWarning");i&&(i.innerHTML=t.emailServiceConfigured?"":`<div style="${ye}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;"><i class="hi hi-warning" aria-hidden="true"></i> Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`);let a=t.user.emailPreferences,o=[["securityAlerts","Security alerts","New sign-ins, password, email and 2FA changes. Strongly recommended."],["linkMilestones","Link milestones","Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks."],["productUpdates","Product updates","Occasional news about new HEA Link features."]];e.innerHTML=o.map(([r,s,l])=>`
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${r}" ${a[r]?"checked":""} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${s}</span><br><span style="font-size:12px;color:#64748b;">${l}</span></span>
      </label>`).join(""),e.querySelectorAll(".set-pref").forEach(r=>r.onchange=()=>qn(r))}function ya(){let e=n("#setAccountDetails"),t=z.overview;if(!e||!t)return;let i=t.user,a=(i.authProviders.length?i.authProviders:["password"]).map(r=>r[0].toUpperCase()+r.slice(1)).join(", "),o=(r,s,l="#0b132b")=>`<div style="${ye}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${r}</div><div style="font-size:14px;font-weight:700;color:${l};margin-top:4px;word-break:break-all;">${s}</div></div>`;e.innerHTML=[o("Account ID",_(i.id||"\u2014")),o("Member since",Je(i.createdAt)),o("Sign-in methods",_(a)),o("Plan",_(i.isAdmin?"Admin (Unlimited)":t.entitlements.name),"#0070f3"),o("Account status",i.isVerified?"Active \xB7 email verified":"Email not verified",i.isVerified?"#10b981":"#b45309"),o("Workspaces",String(t.usage.workspaces))].join("")}function Tn(){let e=n("#setBillingBlock"),t=z.overview;if(!e||!t)return;let i=t.entitlements,a=t.user.isAdmin||ba.indexOf(i.planKey)>=ba.length-1,o=i.priceMonthly?`$${(i.priceMonthly/100).toFixed(2)}/month`:"Free",r=(s,l)=>{let c=t.usage[s]||0,u=i[s],p=t.user.isAdmin||u===null||u===void 0||u<0||u>=1e6,k=p||u===0?0:Math.min(100,Math.round(c/u*100)),b=k>=90?"#dc2626":k>=70?"#f59e0b":"#0070f3",v=p?`${c.toLocaleString()} \xB7 unlimited`:u===0?'<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>':`${c.toLocaleString()} / ${u.toLocaleString()}`;return`<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${l}</span><span style="font-weight:700;">${v}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${p?0:k}%;background:${b};"></div></div></div>`};e.innerHTML=`
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${_(t.user.isAdmin?"Admin (Unlimited)":i.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${_(o)}${t.user.subscriptionDate?` \xB7 since ${Je(t.user.subscriptionDate)}`:""} \xB7 ${t.usage.clicksThisMonth.toLocaleString()} clicks this month \xB7 analytics kept ${i.analyticsRetentionDays} days</div></div>
      ${a?"":'<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${yn.map(([s,l])=>r(s,l)).join("")}
    <div style="${pe}">Usage updates live. Limits come from your plan.</div>`,n("#btnUpgradePlan")&&(n("#btnUpgradePlan").onclick=()=>typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}function An(){let e=n("#setSsoBlock"),t=z.overview;if(!e||!t)return;let i=!!t.entitlements.sso||t.user.isAdmin;e.innerHTML=`
    <div style="${ye}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${pe}">${i?"Included in your plan. SSO is connected by our team \u2014 email us your IdP metadata to set it up.":`Not included in the ${_(t.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(i?"Set up SAML SSO":"Enterprise SSO enquiry")}&body=${encodeURIComponent("Account: "+t.user.email)}">${i?"Request setup":"Contact sales"}</a>
    </div>
    <div style="${ye}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${pe}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`}function xa(){let e=n("#setTeamBlock");if(!e||!z.overview)return;let t=z.overview;if(!z.workspaces.length){let l=t.user.isAdmin?"unlimited":t.entitlements.seats;e.innerHTML=`
      <div style="${ye}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${_(t.user.name||t.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${_(t.user.email)} \xB7 personal account</div></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;"><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;">Create workspace</button></div>
      <div style="${pe}">Your ${_(t.user.isAdmin?"admin":t.entitlements.name)} plan includes ${l} seat${l===1?"":"s"} per workspace${l===1?' \u2014 <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates':""}.</div>`,n("#btnCreateWs")&&(n("#btnCreateWs").onclick=Nn),n("#lnkTeamUpgrade")&&(n("#lnkTeamUpgrade").onclick=c=>{c.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")});return}let i=z.workspaces.find(l=>String(l._id||l.id)===String(z.wsId))||z.workspaces[0],a=i.userRole||(t.user.isAdmin?"owner":"viewer"),o=a==="owner"||a==="admin"||t.user.isAdmin,r=z.wsDetail||{members:[],pendingInvites:[],seatUsage:null},s=l=>!o||l.role==="owner"||l.userEmail===t.user.email?`<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${_(l.role)}</span>`:`<select class="settings-select set-role" data-uid="${_(String(l.userId))}" style="max-width:120px;padding:4px 8px;">${["admin","editor","viewer"].map(c=>`<option value="${c}" ${l.role===c?"selected":""}>${c[0].toUpperCase()+c.slice(1)}</option>`).join("")}</select>`;e.innerHTML=`
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${z.workspaces.map(l=>`<option value="${_(String(l._id||l.id))}" ${String(l._id||l.id)===String(i._id||i.id)?"selected":""}>${_(l.name)}</option>`).join("")}</select>
      ${r.seatUsage?`<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${r.seatUsage.used} of ${r.seatUsage.limit} seats used</span>`:""}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${_(a)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${r.members.map(l=>`
        <div style="${ye}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${l.status!=="active"?"opacity:.6;":""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${_((l.userEmail||"?").slice(0,2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${_(l.userEmail)}${l.userEmail===t.user.email?' <span style="font-size:11px;color:#64748b;">(you)</span>':""}</div>
              <div style="font-size:12px;color:#64748b;">${l.status==="active"?"Active":_(l.status)} \xB7 joined ${Je(l.joinedAt||l.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${s(l)}
            ${o&&l.role!=="owner"&&l.userEmail!==t.user.email?`<button type="button" class="set-remove-member" data-uid="${_(String(l.userId))}" data-email="${_(l.userEmail)}" style="${Ut}">Remove</button>`:""}</div>
        </div>`).join("")}
    </div>
    ${o?`
      ${r.pendingInvites.length?`<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${r.pendingInvites.map(l=>`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span style="word-break:break-word;"><b style="word-break:break-all;">${_(l.email)}</b> \xB7 ${_(l.role)} \xB7 expires ${Je(l.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${_(String(l._id||l.id))}" style="${Ut}">Revoke</button></div>`).join("")}`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>`:`<div style="${pe}">Only owners and admins can invite or change members.</div>`}`,n("#setWsSelect").onchange=l=>{z.wsId=l.target.value;try{localStorage.setItem("hea_settings_ws",z.wsId)}catch{}Ke()},e.querySelectorAll(".set-role").forEach(l=>l.onchange=()=>Fn(l)),e.querySelectorAll(".set-remove-member").forEach(l=>l.onclick=()=>Vn(l)),e.querySelectorAll(".set-revoke-invite").forEach(l=>l.onclick=()=>Qn(l)),n("#btnInvite")&&(n("#btnInvite").onclick=On)}async function je(){let e=await le("GET","/api/account/overview");if(!e.ok){e.status!==401&&m(he(e,"Could not load your settings"));return}z.overview=e.data,st(null,{name:e.data.user.name,email:e.data.user.email,plan:e.data.user.plan,isPro:e.data.user.isPro,language:e.data.user.language}),document.documentElement.lang!==(e.data.user.language==="auto"?(navigator.language||"en").split("-")[0]:e.data.user.language)&&xt(e.data.user.language),wn(),kn(),Sn(),pi(),$n(),Ln(),ya(),Tn(),An()}async function Dt(){let e=await le("GET","/api/account/sessions");e.ok&&(z.sessions=e.data.sessions||[],Cn())}async function wa(){let e=await le("GET","/api/workspaces");if(z.workspaces=e.ok?e.data.workspaces||[]:[],z.workspaces.length){let t=null;try{t=localStorage.getItem("hea_settings_ws")}catch{}let i=z.workspaces.map(a=>String(a._id||a.id));z.wsId=i.includes(String(z.wsId))?z.wsId:i.includes(t)?t:i[0],await Ke()}else z.wsDetail=null,xa(),ri(null)}async function Ke(){if(!z.wsId)return;let e=await le("GET",`/api/workspaces/${encodeURIComponent(z.wsId)}/members`);z.wsDetail=e.ok?e.data:{members:[],pendingInvites:[],seatUsage:null},xa(),En()}async function En(){if(!z.wsId)return ri(null);let e=await le("GET",`/api/workspaces/${encodeURIComponent(z.wsId)}/audit-logs?limit=20`);ri(e)}function ri(e){let t=n("#auditLogsContainer"),i=n("#btnExportAuditLogs");if(!t)return;if(!e){t.innerHTML=`<div style="${pe}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`,i&&(i.disabled=!0);return}if(!e.ok){t.innerHTML=`<div style="${pe}text-align:center;padding:12px 0;">${_(he(e,"Audit logs are unavailable."))}${e.status===403?' <a href="#" id="lnkAuditUpgrade">See plans</a>':""}</div>`,n("#lnkAuditUpgrade")&&(n("#lnkAuditUpgrade").onclick=o=>{o.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")}),i&&(i.disabled=!0);return}let a=e.data.logs||[];i&&(i.disabled=a.length===0),t.innerHTML=a.length?a.map(o=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${_(o.actorEmail||"system")}</b> \xB7 ${_(String(o.action).replace(/[._]/g," "))} <span style="color:#64748b;">${_(o.targetType||"")}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${Je(o.createdAt,!0)}</span></div>`).join("")+(e.data.total>a.length?`<div style="${pe}">Showing latest ${a.length} of ${e.data.total}. Export CSV for the full page.</div>`:""):`<div style="${pe}text-align:center;padding:12px 0;">No events yet.</div>`}async function Mn(){let e=n("#btnSaveName"),t=(n("#setDisplayName")?.value||"").trim();if(!t)return m("Display name cannot be empty");X(e,!0);let i=await le("POST","/api/auth/update-profile",{name:t});if(X(e,!1),!i.ok)return m(he(i,"Could not update display name"));st(null,i.data.user),z.overview.user=i.data.user,ya(),m("Display name updated")}async function Pn(){let e=n("#btnSaveLanguage"),t=n("#setLanguage")?.value||"auto";X(e,!0);let i=await le("POST","/api/auth/update-profile",{language:t});if(X(e,!1),!i.ok)return m(he(i,"Could not update language"));z.overview.user=i.data.user,st(null,{language:t}),xt(t),m(`Language set to ${va[t]}`)}async function In(){let e=n("#btnUpdatePass"),t=n("#setCurPass")?.value||"",i=n("#setNewPass")?.value||"",a=n("#setConfPass")?.value||"";if(!t||!i)return m("Enter your current and new password");if(i.length<8)return m("New password must be at least 8 characters");if(i!==a)return m("New passwords do not match");X(e,!0,"Updating\u2026");let o=await le("POST","/api/auth/change-password",{currentPassword:t,newPassword:i});if(X(e,!1),!o.ok)return m(he(o,"Failed to change password"));st(o.data.token,o.data.user),["#setCurPass","#setNewPass","#setConfPass"].forEach(s=>{n(s)&&(n(s).value="")});let r=o.data.otherSessionsSignedOut||0;m(`Password changed${r?` \xB7 ${r} other device${r===1?"":"s"} signed out`:""}`),hi()}async function zn(){let e=n("#set2faBlock"),t=await le("POST","/api/account/2fa/setup");if(!t.ok)return m(he(t,"Could not start 2FA setup"));e.dataset.mode="setup";let i="";try{let o=window.qrcode(0,"M");o.addData(t.data.otpauthUri),o.make(),i=o.createSvgTag(4,8)}catch{}let a=t.data.secret.replace(/(.{4})/g,"$1 ").trim();e.innerHTML=`
    <div style="${ye}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${i||'<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable \u2014 use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${pe}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${_(a)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`,n("#btnCopySecret").onclick=()=>Le(t.data.secret),n("#btn2faCancel").onclick=()=>{e.dataset.mode="",pi()},n("#btn2faEnable").onclick=async()=>{let o=(n("#set2faEnableCode")?.value||"").trim();if(!/^\d{6}$/.test(o))return m("Enter the 6-digit code from your app");let r=n("#btn2faEnable");X(r,!0,"Verifying\u2026");let s=await le("POST","/api/account/2fa/enable",{code:o});if(X(r,!1),!s.ok)return m(he(s,"That code did not work"));m("Two-factor authentication is on"),ka(s.data.recoveryCodes),je()}}function ka(e){let t=n("#set2faBlock");t.dataset.mode="codes",t.innerHTML=`
    <div style="${ye}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${e.map(a=>`<span>${_(a)}</span>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;let i=`HEA Link recovery codes for ${z.overview?.user?.email||""}
Generated ${new Date().toISOString()}

${e.join(`
`)}
`;n("#btnCopyCodes").onclick=()=>Le(e.join(`
`)),n("#btnDownloadCodes").onclick=()=>di(new Blob([i],{type:"text/plain"}),"hea-link-recovery-codes.txt"),n("#btnCodesDone").onclick=()=>{t.dataset.mode="",pi()}}async function Bn(){let e=(n("#set2faCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return m("Enter a current 6-digit code from your app");let t=await le("POST","/api/account/2fa/recovery-codes",{code:e});if(!t.ok)return m(he(t,"Could not generate new codes"));ka(t.data.recoveryCodes),je()}async function Un(){let e=(n("#set2faCode")?.value||"").trim(),t=n("#set2faPass")?.value||"";if(!e)return m("Enter an authenticator or recovery code");if(z.overview.user.hasPassword&&!t)return m("Enter your current password");if(!confirm("Turn off two-factor authentication? Your account will be protected by your password only."))return;let i=await le("POST","/api/account/2fa/disable",{code:e,password:t});if(!i.ok)return m(he(i,"Could not turn off 2FA"));m("Two-factor authentication turned off"),n("#set2faBlock").dataset.mode="",je()}async function Dn(e,t){X(t,!0,"\u2026");let i=await le("DELETE",`/api/account/sessions/${encodeURIComponent(e)}`);if(!i.ok)return X(t,!1),m(he(i,"Could not sign that device out"));m("Device signed out"),Dt(),je()}async function Rn(){if(!confirm("Sign out every other browser and device? You will stay signed in here."))return;let e=n("#btnRevokeOthers");X(e,!0,"Signing out\u2026");let t=await le("POST","/api/account/sessions/revoke-others");if(X(e,!1),!t.ok)return m(he(t,"Could not sign out other sessions"));t.data.token&&st(t.data.token,null),m(t.data.revoked?`Signed out ${t.data.revoked} other session${t.data.revoked===1?"":"s"}`:"No other active sessions"),Dt()}async function _n(){let e=n("#btnSendEmailCode"),t=(n("#setNewEmail")?.value||"").trim();if(!t)return m("Enter the new email address");X(e,!0,"Sending\u2026");let i=await le("POST","/api/account/email/change-request",{newEmail:t,password:n("#setEmailPass")?.value||void 0,code:(n("#setEmail2fa")?.value||"").trim()||void 0});if(X(e,!1),!i.ok)return m(he(i,"Could not start the email change"));m(`Code sent to ${i.data.pendingEmail}`),n("#setEmailBlock").dataset.mode="",await je(),n("#setEmailCode")&&n("#setEmailCode").focus()}async function Hn(){let e=(n("#setEmailCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return m("Enter the 6-digit code");let t=n("#btnConfirmEmail");X(t,!0,"Confirming\u2026");let i=await le("POST","/api/account/email/confirm",{code:e});if(X(t,!1),!i.ok)return m(he(i,"Could not confirm the new email"));st(i.data.token,i.data.user),m(`Sign-in email changed to ${i.data.user.email}`),hi()}async function jn(){let e=await le("DELETE","/api/account/email/change-request");if(!e.ok)return m(he(e,"Could not cancel"));m("Email change cancelled"),je()}async function qn(e){let t=e.dataset.key;e.disabled=!0;let i=await le("PATCH","/api/account/preferences",{emailPreferences:{[t]:e.checked}});if(e.disabled=!1,!i.ok)return e.checked=!e.checked,m(he(i,"Could not save preference"));z.overview.user=i.data.user,m("Notification preference saved")}async function Nn(){let e=(n("#setNewWsName")?.value||"").trim();if(!e)return m("Enter a workspace name");let t=n("#btnCreateWs");X(t,!0,"Creating\u2026");let i=await le("POST","/api/workspaces",{name:e});if(X(t,!1),!i.ok)return m(he(i,"Could not create workspace"));z.wsId=String(i.data.workspace?._id||i.data.workspace?.id||""),m("Workspace created"),wa(),je()}async function On(){let e=(n("#setInviteEmail")?.value||"").trim(),t=n("#setInviteRole")?.value||"viewer";if(!e)return m("Enter an email address to invite");let i=n("#btnInvite");X(i,!0,"Sending\u2026");let a=await le("POST",`/api/workspaces/${encodeURIComponent(z.wsId)}/invites`,{email:e,role:t});if(X(i,!1),!a.ok)return m(he(a,"Could not send the invite"));m(`Invite sent to ${e}`),Ke()}async function Fn(e){let t=(z.wsDetail.members.find(a=>String(a.userId)===e.dataset.uid)||{}).role;e.disabled=!0;let i=await le("PATCH",`/api/workspaces/${encodeURIComponent(z.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`,{role:e.value});if(e.disabled=!1,!i.ok)return t&&(e.value=t),m(he(i,"Could not change role"));m("Role updated"),Ke()}async function Vn(e){if(!confirm(`Remove ${e.dataset.email} from this workspace?`))return;X(e,!0,"\u2026");let t=await le("DELETE",`/api/workspaces/${encodeURIComponent(z.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`);if(!t.ok)return X(e,!1),m(he(t,"Could not remove member"));m("Member removed"),Ke()}async function Qn(e){X(e,!0,"\u2026");let t=await le("DELETE",`/api/workspaces/${encodeURIComponent(z.wsId)}/invites/${encodeURIComponent(e.dataset.id)}`);if(!t.ok)return X(e,!1),m(he(t,"Could not revoke invite"));m("Invitation revoked"),Ke()}async function Wn(){if(!z.wsId)return;let e=n("#btnExportAuditLogs");X(e,!0,"Exporting\u2026");try{let t=await fetch(`/api/workspaces/${encodeURIComponent(z.wsId)}/audit-logs?format=csv&limit=100`,{headers:{Authorization:"Bearer "+re()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error?.message||i.error||"Export failed")}di(await t.blob(),`audit-logs-${new Date().toISOString().slice(0,10)}.csv`),m("Audit log exported")}catch(t){m(t.message||"Export failed")}finally{X(e,!1)}}async function Gn(){let e=n("#btnExportData");X(e,!0,"Preparing\u2026");try{let t=await fetch("/api/account/export",{headers:{Authorization:"Bearer "+re()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error||"Export failed")}di(await t.blob(),`hea-link-data-${new Date().toISOString().slice(0,10)}.json`),m("Your data export has downloaded")}catch(t){m(t.message||"Export failed")}finally{X(e,!1)}}function Sa(){let e=z.overview;if(!e)return;let t=n("#setDeleteBlock");t.innerHTML=`
    <div style="${ye}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${_(e.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${Fe}"></div>
      ${e.user.hasPassword?`<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${Fe}"></div>`:""}
      ${e.security.twoFactorEnabled?'<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`,n("#btnCancelDelete").onclick=()=>{t.innerHTML='<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>',n("#btnStartDelete").onclick=Sa},n("#btnConfirmDelete").onclick=async()=>{let i=n("#btnConfirmDelete");X(i,!0,"Deleting\u2026");let a=await le("DELETE","/api/account",{confirmEmail:(n("#setDelEmail")?.value||"").trim(),password:n("#setDelPass")?.value||void 0,code:(n("#setDel2fa")?.value||"").trim()||void 0});if(X(i,!1),!a.ok)return m(he(a,"Could not delete the account"));li(),m("Your account has been deleted"),setTimeout(()=>{try{localStorage.clear(),sessionStorage.clear()}catch{}window.location.replace("/")},1200)}}function hi(){je(),Dt(),wa()}function li(){z.timer&&clearInterval(z.timer),z.timer=null}function Yn(){li(),z.timer=setInterval(()=>{if(!document.getElementById("setSectionProfile"))return li();document.hidden||(je(),Dt(),z.wsId&&Ke())},mn)}function Ca(e){ci("settings"),e.innerHTML=xn();let t=a=>{let o=document.getElementById(a);o&&o.scrollIntoView({behavior:"auto",block:"start"})};G(".settings-subnav-aside .settings-nav-btn").forEach(a=>{a.onclick=()=>{if(a.dataset.navTab)return window.appShell.navigate(a.dataset.navTab);G(".settings-subnav-aside .settings-nav-btn").forEach(o=>o.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}}),G("#settingsMobileTabs .settings-m-tab").forEach(a=>{a.onclick=()=>{G("#settingsMobileTabs .settings-m-tab").forEach(o=>o.classList.remove("active")),a.classList.add("active"),t(a.dataset.target)}});let i=document.getElementById("appMainPane");if(i){let a=G(".settings-content-section[id]"),o=()=>{let r=null;if(window.innerWidth<=767)a.forEach(s=>{s.getBoundingClientRect().top<=160&&(r=s.id)});else{let s=i.scrollTop+140;a.forEach(l=>{l.offsetTop<=s&&(r=l.id)})}!r&&a.length&&(r=a[0].id),r&&(G(".settings-subnav-aside .settings-nav-btn").forEach(s=>s.classList.toggle("active",s.dataset.target===r)),G("#settingsMobileTabs .settings-m-tab").forEach(s=>s.classList.toggle("active",s.dataset.target===r)))};i.onscroll=o,window.__heaSettingsWinScroll&&window.removeEventListener("scroll",window.__heaSettingsWinScroll),window.__heaSettingsWinScroll=()=>{document.getElementById("setSectionProfile")&&o()},window.addEventListener("scroll",window.__heaSettingsWinScroll,{passive:!0})}n("#btnSaveName").onclick=Mn,n("#btnSaveLanguage").onclick=Pn,n("#btnRevokeOthers").onclick=Rn,n("#btnExportAuditLogs").onclick=Wn,n("#btnExportData").onclick=Gn,n("#btnStartDelete").onclick=Sa,z.wsDetail=null,hi(),Yn()}var mn,va,vn,ba,yn,z,he,Ae,ot,ye,pe,Ut,Fe,ui=we(()=>{me();mn=3e4,va={auto:"Automatic (browser)",en:"English",ur:"\u0627\u0631\u062F\u0648 (Urdu)",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 (Arabic)"},vn=new Set(["ur","ar"]),ba=["free","pro","business","agency","enterprise"],yn=[["links","Short links"],["qrCodes","QR codes"],["bioPages","Bio pages"]],z={overview:null,sessions:[],workspaces:[],wsId:null,wsDetail:null,pendingSecret:null,timer:null};he=(e,t)=>e.data&&(e.data.error?.message||e.data.error||e.data.message)||t;Ae="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;",ot="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;",ye="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;",pe="font-size:12px;color:#64748b;margin-top:6px;",Ut="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;",Fe="width:100%;max-width:360px;"});async function $a(e){let t=[],i="all";function a(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function o(b){if(!b)return"";let v=new Date,d=new Date(b),g=Math.floor((v-d)/1e3);if(g<60)return"Just now";let L=Math.floor(g/60);if(L<60)return`${L}m ago`;let E=Math.floor(L/60);if(E<24)return`${E}h ago`;let B=Math.floor(E/24);return B<7?`${B}d ago`:d.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function r(){let b=t.filter(g=>g.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(g=>{g.textContent=b,g.style.display=b>0?"":"none"});let d=document.getElementById("notifCountBadge");d&&(d.textContent=b+" New",d.style.display=b>0?"":"none")}function s(){let b=document.getElementById("notifItemsList");if(!b)return;let v=t;if(i==="unread"?v=t.filter(d=>d.unread):i==="links"?v=t.filter(d=>d.category==="links"):i==="system"&&(v=t.filter(d=>d.category==="system"||d.category==="billing")),v.length===0){b.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon"><img src="/images/bell-3d.svg" alt="" width="56" height="56" style="width:56px;height:56px;object-fit:contain;vertical-align:middle;" /></div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}b.innerHTML=v.map(d=>`
      <div class="notif-item-card ${d.unread?"unread":""}" data-id="${d.id}">
        <div class="notif-item-icon-box" style="background:${d.iconBg};color:${d.iconColor};">
          ${d.icon}
        </div>
        <div class="notif-item-content">
          <div class="notif-item-header">
            <div style="display:flex;align-items:center;gap:6px;">
              <h4 class="notif-item-title">${d.title}</h4>
              ${d.unread?'<span class="notif-unread-dot" title="Unread"></span>':""}
            </div>
            <span class="notif-item-time">${d.time}</span>
          </div>
          <p class="notif-item-desc">${d.desc}</p>
          <div class="notif-item-footer">
            ${d.actionTab?`
              <button type="button" class="notif-item-cta-btn" data-tab="${d.actionTab}">
                ${d.actionLabel}
              </button>
            `:""}
            <button type="button" class="notif-dismiss-btn" data-dismiss="${d.id}" title="Remove notification" style="margin-left:auto;background:none;border:none;color:#94a3b8;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:4px;">
              \u2715 Dismiss
            </button>
          </div>
        </div>
      </div>
    `).join(""),b.querySelectorAll(".notif-item-cta-btn").forEach(d=>{d.onclick=()=>{let g=d.dataset.tab;g&&ne(g)}}),b.querySelectorAll(".notif-dismiss-btn").forEach(d=>{d.onclick=async()=>{let g=d.dataset.dismiss;t=t.filter(E=>E.id!==g),r(),s(),m("Notification dismissed");let L=a();if(L)try{await fetch(`/api/notifications/${encodeURIComponent(g)}`,{method:"DELETE",headers:{Authorization:"Bearer "+L}})}catch{}}})}e.innerHTML=`
    <div class="notif-page-wrap card-3d-reveal">
      <div class="notif-header-card">
        <div class="notif-header-info">
          <div class="notif-bell-icon-large"><img src="/images/bell-3d.svg" alt="" width="44" height="44" style="width:44px;height:44px;object-fit:contain;vertical-align:middle;" /></div>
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
            <i class="hi hi-trash" aria-hidden="true"></i> Clear all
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
  `;let l=a();if(l)try{let b=await fetch("/api/notifications",{headers:{Authorization:"Bearer "+l}});if(b.ok){let v=await b.json();Array.isArray(v.notifications)&&(t=v.notifications.map(d=>{let g=d.type.includes("link"),L=d.type.includes("domain"),E=d.type.includes("payment");return{id:d.id,category:g?"links":"system",icon:g?'<i class="hi hi-trending" aria-hidden="true"></i>':L?'<i class="hi hi-globe" aria-hidden="true"></i>':E?'<i class="hi hi-crown" aria-hidden="true"></i>':'<i class="hi hi-bell" aria-hidden="true"></i>',iconBg:g?"#e0f2fe":L?"#dcfce7":E?"#fef3c7":"#f1f5f9",iconColor:g?"#0A6CFF":L?"#10b981":E?"#d97706":"#64748b",title:d.title,desc:d.body,time:o(d.createdAt),unread:!d.read,actionTab:d.link?d.link.replace(/^#/,""):"",actionLabel:d.link?"View Details \u2192":""}}))}}catch(b){console.warn("Notifications fetch error:",b)}s(),r();let c=e.querySelector('.notif-filter-pill[data-filter="all"]');c&&(c.textContent=`All (${t.length})`);let u=e.querySelector('.notif-filter-pill[data-filter="unread"]');u&&(u.textContent=`Unread (${t.filter(b=>b.unread).length})`);let p=document.getElementById("markAllReadBtn");p&&(p.onclick=async()=>{if(t.forEach(b=>{b.unread=!1}),r(),s(),u&&(u.textContent="Unread (0)"),m("All notifications marked as read"),l)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+l},body:JSON.stringify({all:!0})})}catch{}});let k=document.getElementById("clearAllNotifsBtn");k&&(k.onclick=async()=>{if(confirm("Clear all notifications?")){let b=t.map(v=>v.id);if(t=[],r(),s(),c&&(c.textContent="All (0)"),u&&(u.textContent="Unread (0)"),m("All notifications cleared"),l)for(let v of b)fetch(`/api/notifications/${encodeURIComponent(v)}`,{method:"DELETE",headers:{Authorization:"Bearer "+l}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(b=>{b.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(v=>v.classList.remove("active")),b.classList.add("active"),i=b.dataset.filter,s()}})}var La=we(()=>{me();Be()});function Jn(e){let t=(e||"").toLowerCase(),i=Ce();if(/title|catchy|headline|name|subject/i.test(t))return`<i class="hi hi-bulb" aria-hidden="true"></i> <b>High-Converting Title Recommendations:</b><br><br>
1. <b>Curiosity Hook:</b> "The 1 Growth Strategy Top Brands Use in 2026"<br>
2. <b>VIP &amp; Urgency:</b> "Exclusive Access: Claim Your 40% Limited Drop"<br>
3. <b>Direct Value:</b> "Free Creator Resource Hub: Everything You Need"<br>
4. <b>Action-Oriented:</b> "Get Started in 60 Seconds \u2014 Instant Setup"<br>
5. <b>Social Proof:</b> "Join 10,000+ Teams Using HEA Link Daily"<br><br>
<small style="color:#94a3b8;"><i class="hi hi-sparkles" aria-hidden="true"></i> <b>Pro Tip:</b> Shorter titles with brackets like <i>[Free Resource]</i> achieve 31% higher click-through rates.</small>`;if(/qr|scan|camera|code|print/i.test(t))return`<i class="hi hi-phone" aria-hidden="true"></i> <b>How to Maximize Your QR Code Scans:</b><br><br>
1. <b>Clear Call to Action:</b> Never show a naked QR code. Always add an enticing prompt frame like <i>"Scan for 20% Off Menu"</i> or <i>"Scan to Connect WiFi"</i>.<br>
2. <b>High Contrast:</b> Always use a deep dark foreground on a bright light background (e.g. #090f22 on #ffffff). Inverted colors reduce scan rates on budget sensors.<br>
3. <b>Ideal Print Dimensions:</b> Minimum 2.5 \xD7 2.5 cm (1 \xD7 1 in) for tabletop menus, and 8 \xD7 8 cm for posters viewed from 2 meters away.<br>
4. <b>Dynamic Short Link:</b> By encoding a compact short link (e.g. <code>tinyurl.com/7xK9p2</code>), the QR pixel grid remains clean and scans 4\xD7 faster in low light!`;if(/bio|instagram|tiktok|profile|tree/i.test(t))return`<i class="hi hi-file" aria-hidden="true"></i> <b>Link-in-Bio High-Conversion Blueprint:</b><br><br>
1. <b>The Golden First 2 Slots:</b> 68% of total page clicks go to your first two links. Put your highest revenue driver or newsletter signup there.<br>
2. <b>Max 5 to 6 Links Total:</b> Giving visitors too many choices causes analysis paralysis and drops overall CTR by up to 25%.<br>
3. <b>Visual Badges &amp; Thumbnails:</b> Add clear icons (e.g. <i class="hi hi-bag" aria-hidden="true"></i> Shop, <i class="hi hi-mic" aria-hidden="true"></i> Podcast, <i class="hi hi-calendar" aria-hidden="true"></i> Book Call) to guide the eye in under 1 second.<br>
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let a=i.length,o=i.reduce((r,s)=>{let l=typeof s.clicks=="number"?s.clicks:Array.isArray(s.clicks)?s.clicks.length:0;return r+l},0);return`<i class="hi hi-chart" aria-hidden="true"></i> <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${a}</b><br>
\u2022 Total Recorded Clicks: <b>${o}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;"><i class="hi hi-bulb" aria-hidden="true"></i> <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`<i class="hi hi-sparkles" aria-hidden="true"></i> <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, QR scan tips, bio page tips, or click breakdowns!</small>`}function Ta(e){let t=Ce(),i=t.reduce((u,p)=>u+(parseInt(p.clicks,10)||0),0);i===0&&(i=24892),e.innerHTML=`
    <div class="assist-page-wrap card-3d-reveal">
      <!-- 1. Sticky Frosted Header (Hidden per user request) -->
      <div class="view-header assist-view-header" style="display:none !important;">
        <div class="header-title-col">
          <div style="display:flex;align-items:center;gap:10px;">
            <h2>HEA Assist AI Studio</h2>
            <span class="assist-core-badge">
              <span class="core-sparkle"><i class="hi hi-sparkles" aria-hidden="true"></i></span> Neural v2.5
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
            <span><i class="hi hi-refresh" aria-hidden="true"></i></span> Clear Chat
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
                <div class="agent-avatar-inner"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
              </div>
              <div class="agent-meta">
                <div class="agent-name">HEA Neural Assistant <span class="agent-badge">Pro Active <i class="hi hi-crown" aria-hidden="true"></i></span></div>
                <div class="agent-prompt-lead">What would you like to build or optimize across your links today?</div>
              </div>
            </div>
            <button type="button" class="assist-reset-btn" id="assistResetBtn" title="Reset chat session" style="margin-left:auto;padding:6px 14px;border-radius:10px;font-size:12px;display:inline-flex;align-items:center;gap:6px;background:#f1f5f9;border:1px solid #cbd5e1;cursor:pointer;font-weight:600;color:#0b132b;white-space:nowrap;">
              <span><i class="hi hi-refresh" aria-hidden="true"></i></span> Clear Chat
            </button>
          </div>

          <!-- Quick Starter Prompt Chips Carousel -->
          <div class="assist-prompts-scroll">
            <button type="button" class="assist-chip" data-prompt="Suggest 5 high-converting headlines for my links">
              <span><i class="hi hi-bulb" aria-hidden="true"></i></span> Catchy Titles
            </button>
            <button type="button" class="assist-chip" data-prompt="How do I maximize QR code scans on physical print?">
              <span>\u25A6</span> QR Tips
            </button>
            <button type="button" class="assist-chip" data-prompt="What is the highest-converting layout for my Bio Page?">
              <span><i class="hi hi-file" aria-hidden="true"></i></span> Bio Blueprint
            </button>
            <button type="button" class="assist-chip" data-prompt="Analyze my workspace performance and click velocity">
              <span><i class="hi hi-chart" aria-hidden="true"></i></span> Click Insights
            </button>
          </div>

          <!-- Chat Stream Log -->
          <div class="assist-messages-feed" id="assistPageLog" data-lenis-prevent="true">
            <!-- Initial Welcome Message from AI -->
            <div class="assist-msg ai">
              <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
              <div class="msg-body">
                <div class="msg-text">
                  Hello <b>${(y.appUser.name||"Fury").split(" ")[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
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
            <div class="input-glow-icon"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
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
              <div class="tool-icon-bubble" style="background:rgba(16,185,129,0.1);color:#10b981;"><i class="hi hi-chart" aria-hidden="true"></i></div>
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
              <div class="tool-icon-bubble" style="background:rgba(121,40,202,0.1);color:#7928ca;"><i class="hi hi-book" aria-hidden="true"></i></div>
              <div>
                <h4 class="tool-title">Prompt Templates</h4>
                <div class="tool-sub">1-Click high-converting questions</div>
              </div>
            </div>
            <div class="preset-prompts-list" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <button type="button" class="preset-prompt-btn" data-preset="Suggest 3 psychological hooks to increase short link CTR by 2x">
                <span><i class="hi hi-brain" aria-hidden="true"></i></span> 3 Psychological Hooks for 2x CTR
              </button>
              <button type="button" class="preset-prompt-btn" data-preset="What is the best structure for a creator Link-in-Bio page?">
                <span><i class="hi hi-phone" aria-hidden="true"></i></span> Creator Bio Page Blueprint
              </button>
              <button type="button" class="preset-prompt-btn" data-preset="How can I design a QR code that scans instantly in dim lighting?">
                <span><i class="hi hi-moon" aria-hidden="true"></i></span> High-Contrast Dim-Light QR Setup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;let a=n("#assistPageForm"),o=n("#assistPageInput"),r=n("#assistPageLog"),s=n("#assistResetBtn"),l=()=>{r&&(r.scrollTop=r.scrollHeight)};function c(u){if(!u||!r)return;let p=document.createElement("div");p.className="assist-msg user",p.innerHTML=`
      <div class="msg-avatar">${(y.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${u.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,r.appendChild(p),l();let k=document.createElement("div");k.className="assist-msg ai is-typing",k.innerHTML=`
      <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,r.appendChild(k),l(),setTimeout(()=>{k.parentNode&&k.parentNode.removeChild(k);let b=Jn(u),v=document.createElement("div");v.className="assist-msg ai",v.innerHTML=`
        <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
        <div class="msg-body">
          <div class="msg-text">${b}</div>
          <div class="msg-time">Just now \xB7 Neural Core v2.5</div>
        </div>
      `,r.appendChild(v),l()},420)}a&&o&&(a.onsubmit=u=>{u.preventDefault();let p=o.value.trim();p&&(o.value="",c(p))}),G(".assist-chip").forEach(u=>{u.onclick=()=>{let p=u.dataset.prompt;p&&c(p)}}),G(".preset-prompt-btn").forEach(u=>{u.onclick=()=>{let p=u.dataset.preset;p&&c(p)}}),s&&r&&(s.onclick=()=>{r.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,m("Chat session cleared")})}function Aa(){let e=n("#drawerChatForm"),t=n("#drawerChatInput"),i=n("#drawerChatLog");if(!e||!t||!i)return;let a=()=>{let l=i.closest(".drawer-body")||i;l.scrollTop=l.scrollHeight,i.scrollTop=i.scrollHeight},o=i.closest(".drawer-body");o&&(o.setAttribute("data-lenis-prevent","true"),o.addEventListener("wheel",l=>l.stopPropagation(),{passive:!0}));let r=n("#appSidebar");r&&(r.setAttribute("data-lenis-prevent","true"),r.addEventListener("wheel",l=>l.stopPropagation(),{passive:!0}));async function s(l){if(!l)return;let c=document.createElement("div");c.className="drawer-chat-bubble user",c.textContent=l,i.appendChild(c);let u=document.createElement("div");u.className="drawer-chat-bubble ai",u.innerHTML='<span style="opacity:0.7"><i class="hi hi-sparkles" aria-hidden="true"></i> Thinking with HEA Assist...</span>',i.appendChild(u),a(),t.value="";try{let p=re(),k=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...p?{Authorization:"Bearer "+p}:{}},body:JSON.stringify({message:l,conversationId:window.__assistConvId||void 0,stream:!1})}),b=await k.json();if(!k.ok){u.innerHTML=`<span style="color:#ef4444;"><i class="hi hi-warning" aria-hidden="true"></i> ${b.error||"Failed to communicate with HEA Assist."}</span>`,a();return}b.conversationId&&(window.__assistConvId=b.conversationId);let v=(b.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(u.innerHTML=v,b.pendingAction){let d=b.pendingAction,g=document.createElement("div");g.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",g.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;"><i class="hi hi-zap" aria-hidden="true"></i> Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${d.summary}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${d.actionId}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${d.actionId}">\u2715 Cancel</button>
          </div>
        `,u.appendChild(g);let L=g.querySelector(`#btnConf_${d.actionId}`),E=g.querySelector(`#btnCanc_${d.actionId}`);L.onclick=async()=>{L.disabled=!0,L.textContent="Executing...";try{let B=await fetch(`/api/assist/actions/${d.actionId}/confirm`,{method:"POST",headers:{...p?{Authorization:"Bearer "+p}:{}}}),H=await B.json();B.ok?(g.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;"><i class="hi hi-check-circle" aria-hidden="true"></i> Confirmed: ${H.summary}</div>`,Rt()):g.innerHTML=`<div style="color:#ef4444;font-size:12px;"><i class="hi hi-warning" aria-hidden="true"></i> ${H.error||"Failed"}</div>`}catch(B){g.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${B.message}</div>`}},E.onclick=async()=>{E.disabled=!0;try{await fetch(`/api/assist/actions/${d.actionId}/cancel`,{method:"POST",headers:{...p?{Authorization:"Bearer "+p}:{}}}),g.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{g.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}a()}catch(p){u.innerHTML=`<span style="color:#ef4444;">Network error: ${p.message}</span>`,a()}}e.onsubmit=l=>{l.preventDefault();let c=t.value.trim();c&&s(c)},G(".drawer-chip-btn").forEach(l=>{l.onclick=()=>{let c=l.getAttribute("data-prompt")||l.textContent.trim();s(c)}})}var Ea=we(()=>{me();Be()});function Rt(){return ne(y.activeTab||"home")}function ne(e,t){if(oi().catch(()=>{}),e==="domains"||e==="custom-domains"||e==="campaigns"||e==="integrations"||e==="keys"){e="dashboard";try{history.replaceState(null,"","#dashboard")}catch{}}if(!Xe()){document.body.classList.remove("app-mode");let u=n("#appShell");u&&(u.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let i=n("#appShell");i&&(i.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),y.activeTab=e;try{ci(e)}catch(u){console.warn("Error in updateDrawerForTab:",u)}G("#sidebarNav .sidebar-nav-item").forEach(u=>{u.classList.toggle("active",u.dataset.tab===e)}),G(".mobile-tab-item[data-tab]").forEach(u=>{let p=u.dataset.tab,k=p===e||p==="home"&&(e==="dashboard"||e==="app")||p==="links"&&e==="create-link"||p==="qr"&&e==="qr-detail";u.classList.toggle("active",k)});let a=n("#appSidebar")||n(".app-sidebar");a&&a.classList.remove("mobile-open","open");let o=n("#sidebarBackdrop");o&&(o.hidden=!0);let r=n("#topbarTitle"),s=n("#topbarSubtitle");if(r){let u={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",settings:"Settings",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};r.textContent=u[e]||"Dashboard"}s&&(e==="notifications"?(s.textContent="Stay updated with link clicks, domain verifications, and system alerts",s.style.display="block"):e==="home"?(s.textContent="Track, manage and grow your links",s.style.display="block"):s.style.display="none");let l=n("#topbarRangeWrap");l&&(l.style.display=e==="home"?"inline-flex":"none");let c=n("#appMainPane");if(c){c.scrollTop=0;try{switch(e){case"home":Et(c);break;case"create-link":Ci(c);break;case"links":Ot(c),wt().then(()=>{y.activeTab==="links"&&Ot(c)}).catch(()=>{});break;case"qr":ut(c),wt().then(()=>bi()).then(()=>{y.activeTab==="qr"&&ut(c)}).catch(()=>{});break;case"qr-detail":Ii(c,t||y.activeQrId);break;case"pages":vt(c,null,t),mi().then(()=>{y.activeTab==="pages"&&la(c)}).catch(()=>{});break;case"analytics":fa(c);break;case"settings":Ca(c);break;case"notifications":$a(c);break;case"assist":Ta(c);break;default:Et(c)}}catch(u){console.error("Error rendering dashboard view:",e,u);try{Et(c)}catch{}}try{vi()}catch{}e==="settings"?c&&(c.classList.remove("page-switching"),c.style.opacity="1",c.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&c?(c.classList.remove("page-switching"),c.offsetWidth,c.classList.add("page-switching"),setTimeout(()=>{c.classList.remove("page-switching"),c.style.opacity="1",c.style.transform="none"},250)):c&&(c.style.opacity="1",c.style.transform="none"),c&&!c._hasScrollShadowListener&&(c._hasScrollShadowListener=!0,c.addEventListener("scroll",()=>{let u=c.scrollTop>8,p=c.querySelector(".view-header");p&&p.classList.toggle("has-scroll-shadow",u)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let u=(window.scrollY||window.pageYOffset||0)>8,p=document.querySelector(".app-topbar");p&&p.classList.toggle("has-scroll-shadow",u)},{passive:!0}))}}function fi(){let e=n("#appSidebar")||n(".app-sidebar"),t=n("#sidebarToggleBtn"),i=n("#sidebarBackdrop");function a(f){if(!e)return;let S=typeof f=="boolean"?f:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",S),e.classList.toggle("open",S),i&&(i.hidden=!S)}i&&(i.onclick=()=>a(!1)),t&&e&&(t.onclick=f=>{f.stopPropagation(),a()},document.addEventListener("click",f=>{e.classList.contains("mobile-open")&&!e.contains(f.target)&&f.target!==t&&a(!1)}));let o=n("#mobileTabCreateBtn");o&&(o.onclick=()=>{a(!1),rt()});let r=n("#mobileTabMoreBtn");r&&(r.onclick=()=>{a()}),G(".mobile-tab-item[data-tab]").forEach(f=>{f.onclick=S=>{S.preventDefault(),a(!1);let x=f.dataset.tab;G(".mobile-tab-item").forEach($=>$.classList.remove("active")),f.classList.add("active"),location.hash=x==="home"?"#dashboard":"#"+x,ne(x)}}),G("#sidebarNav .sidebar-nav-item").forEach(f=>{f.onclick=S=>{S.preventDefault(),e&&e.classList.remove("open");let x=f.dataset.tab;if(x==="assist"){let $=n("#appAssistDrawer");$&&($.hidden=!0)}location.hash=x==="home"?"#dashboard":"#"+x,ne(x)}});let s=n("#sidebarCollapseBtn");s&&e&&(s.onclick=f=>{f&&f.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let S=e.classList.contains("expanded");s.textContent=S?"\u2039":"\u203A",s.title=S?"Collapse sidebar":"Expand sidebar"});let l=n("#sidebarCreateBtn");l&&(l.onclick=rt);let c=n("#whatModalClose");c&&(c.onclick=Me);let u=n("#whatModal");u&&(u.onclick=f=>{f.target===u&&Me()});let p=n("#optCreateLink");p&&(p.onclick=()=>{Me(),location.hash="#create-link",ne("create-link")});let k=n("#optCreateQR");k&&(k.onclick=()=>{Me(),location.hash="#qr",ne("qr")});let b=n("#optCreatePage");b&&(b.onclick=()=>{Me(),location.hash="#pages",ne("pages","create")}),window.addEventListener("keydown",f=>{f.target.tagName==="INPUT"||f.target.tagName==="TEXTAREA"||u&&!u.hidden&&((f.key==="l"||f.key==="L")&&(Me(),location.hash="#create-link",ne("create-link")),(f.key==="q"||f.key==="Q")&&(Me(),location.hash="#qr",ne("qr")))});let v=n("#topbarNotifBtn");v&&(v.onclick=f=>{f.preventDefault(),location.hash="#notifications",ne("notifications")});let d=n("#assistToggleBtn"),g=n("#appAssistDrawer"),L=n("#drawerCloseBtn");if(d&&g&&(d.onclick=()=>{if(y.activeTab==="settings"){let f=n("#drawerAiContent"),S=n("#drawerSettingsContent"),x=n("#drawerChatForm"),$=n("#drawerTitle");window.innerWidth<=768?g.hidden=!g.hidden:f&&f.hidden?(f.hidden=!1,x&&(x.style.display=""),S&&(S.hidden=!0),$&&($.innerHTML='<span><i class="hi hi-sparkles" aria-hidden="true"></i></span> HEA Assist')):(f&&(f.hidden=!0),x&&(x.style.display="none"),S&&(S.hidden=!1),$&&($.innerHTML='<span><i class="hi hi-settings" aria-hidden="true"></i></span> Settings'))}else g.hidden=!g.hidden;!g.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),L&&g){let f=()=>{g.hidden=!0,document.body.style.overflow="";let S=document.querySelector("#sidebarAssistItem");S&&S.classList.remove("active-drawer")};L.onclick=f,L.ontouchstart=S=>{S.preventDefault(),f()},window.addEventListener("keydown",S=>{S.key==="Escape"&&g&&!g.hidden&&f()}),document.addEventListener("click",S=>{!g.hidden&&window.innerWidth<=768&&(g.contains(S.target)||d&&d.contains(S.target)||f())})}if(Aa(),G(".topbar-upgrade-btn").forEach(f=>{f.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),y.appUser.isPro){let f=n("#sidebarOrgName");f&&(f.innerHTML=`${(y.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO <i class="hi hi-crown" aria-hidden="true"></i></span>`),G(".topbar-upgrade-btn").forEach(S=>{S.innerHTML='<i class="hi hi-crown" aria-hidden="true"></i> PRO Active',S.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let E=n("#sidebarLogoutBtn");E&&(E.onclick=async()=>{let f=re();try{await fetch("/api/auth/logout",{method:"POST",headers:f?{Authorization:"Bearer "+f}:{}})}catch{}lt(),Ti(null),m("Logged out successfully"),window.location.href="/"});let B=()=>{let f=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Xe()){f===""||f==="home"?window.location.replace("/"):f==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let S=["dashboard","create-link","links","qr","qr-detail","pages","analytics","settings","assist","notifications","app"];if(!f||f==="home"||f==="app"||f==="login"||f==="signup"){location.hash="#dashboard";return}if(f==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(S.includes(f)){document.body.classList.add("app-mode");let x=n("#appShell");x&&(x.hidden=!1),ne(f==="dashboard"||f==="app"?"home":f)}};window.addEventListener("hashchange",B);let H=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!Xe()){H===""||H==="home"?window.location.replace("/"):H==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let N=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let te=n("#appShell");te&&(te.hidden=!1),Ze(y.appUser),gi().then(f=>{f&&wt().catch(()=>{})});let J=null;try{J=sessionStorage.getItem("hea_pending_checkout"),J&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!H||H==="home"||H==="app"||H==="login"||H==="signup"||H==="checkout"?(location.hash="#dashboard",ne("home")):N.includes(H)?ne(H==="dashboard"?"home":H):(location.hash="#dashboard",ne("home")),(H==="checkout"||J)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(J||"pro")},250)}var Be=we(()=>{me();Pi();Ft();Mt();It();ga();ui();La();Ea();pt()});var si={};_a(si,{$:()=>n,$$:()=>G,cleanSafeStr:()=>et,clearStoredSession:()=>lt,closeWhatModal:()=>Me,copy:()=>Le,deleteLink:()=>Si,deletePage:()=>xi,deleteQr:()=>wi,escapeHtml:()=>_,exportAnalyticsCSV:()=>yt,fetchOnlineShortUrl:()=>Kn,formatNumber:()=>Pe,formatTrend:()=>De,formatWithCommas:()=>At,generateShortSlug:()=>ze,getAuthToken:()=>re,getJwtPayload:()=>Ma,getStoredLinks:()=>Ce,getStoredPages:()=>nt,handleUnauthorizedSession:()=>ve,initDashboard3DMotion:()=>vi,isJwtExpired:()=>yi,isUserAuthenticated:()=>Xe,isVipEmail:()=>_t,normalizeLinkItem:()=>Ve,openWhatModal:()=>rt,refreshAuthTokenIfNeeded:()=>gi,renderProLockScreen:()=>Xn,setAppUser:()=>Ze,setProStatus:()=>ht,state:()=>y,syncLinksFromServer:()=>wt,syncPagesFromServer:()=>mi,syncQrsFromServer:()=>bi,toast:()=>m,updateDisplayName:()=>ki});function _t(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:y.appUser&&(y.appUser.role==="admin"||!!y.appUser.isAdmin):!1}function ze(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",i="";for(let a=0;a<e;a++)i+=t.charAt(Math.floor(Math.random()*t.length));return i}async function Kn(e,t){if(!e)return null;let i=e.trim();/^https?:\/\//i.test(i)||(i="https://"+i);let a=t||ze(6);try{let o=new AbortController,r=setTimeout(()=>o.abort(),8e3),s=await fetch("/api/shorten-online",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:i,slug:a}),signal:o.signal});if(clearTimeout(r),s.ok){let l=await s.json();if(l.shortUrl&&/^https?:\/\//i.test(l.shortUrl)&&l.shortUrl!==i)return l.shortUrl}}catch{}return null}function lt(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}y.cachedLinks=[],y.cachedBios=[],y.appUser.name="",y.appUser.email="",y.appUser.isPro=!1,y.appUser.isAdmin=!1,y.appUser.plan="Free"}function yi(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let a=JSON.parse(atob(i));return!!(!a||a.exp&&Date.now()>=a.exp*1e3)}catch{return!0}}function Ma(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";return JSON.parse(atob(i))}catch{return null}}function ve(){lt(),window.location.replace("/#login")}function Xe(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||yi(i)?(lt(),!1):(Ze(t),!0)}catch{return lt(),!1}}function Ze(e){if(!e)return;let t=(y.appUser.email||"").toLowerCase().trim(),i=(e.email||"").toLowerCase().trim();if(i&&t&&t!==i){y.cachedLinks=[],y.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(y.appUser.name=e.name),e.email&&(y.appUser.email=e.email.toLowerCase().trim()),e.city&&(y.appUser.city=e.city),e.isp&&(y.appUser.isp=e.isp),e.email&&_t(e.email)?(y.appUser.isPro=!0,y.appUser.isAdmin=!0,y.appUser.plan="Unlimited"):e.isPro?(y.appUser.isPro=!0,y.appUser.isAdmin=!!e.isAdmin,y.appUser.plan=e.plan||"Core PRO"):(y.appUser.isPro=!1,y.appUser.isAdmin=!!e.isAdmin,y.appUser.plan=e.plan||"Free");let a=y.appUser.name||"Account",o=n("#sidebarUserName");o&&(o.textContent=a);let r=n("#sidebarUserEmail");r&&(r.textContent=y.appUser.email||"");let s=n("#topbarAvatar");if(s){let k=a.split(" ").map(b=>b[0]).join("").slice(0,2).toUpperCase()||"HA";s.textContent=k,s.title=a}let l=n("#sidebarAvatar");if(l){let k=a.split(" ").map(v=>v[0]).join("").slice(0,2).toUpperCase()||"HA";l.textContent=k,l.setAttribute("data-tooltip",`${a} \xB7 ${y.appUser.email||""}`);let b=n("#sidebarUserLink");b&&b.setAttribute("data-tooltip",`${a} \xB7 ${y.appUser.email||""}`)}let c=n("#sidebarUserOrg");if(c){let k=a.split(" ")[0],b=y.appUser.email&&_t(y.appUser.email),v=b?"UNLIMITED VIP":y.appUser.isPro?"PRO":"FREE",d=b?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";c.innerHTML=`${k}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${d}">${v}</span>`}let u=n("#homeGreetingUser");u&&(u.textContent=`Hi ${a.split(" ")[0]},`);let p=n("#topbarProBadge");p&&(y.appUser.isPro?(p.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${y.appUser.plan||"Pro Active"}`,p.onclick=null,p.style.cursor="default",p.style.background="",p.style.color="",p.style.borderColor=""):(p.innerHTML='<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade',p.style.background="linear-gradient(135deg, #0070f3, #0050d0)",p.style.color="#ffffff",p.style.borderColor="transparent",p.onclick=()=>window.openCheckoutModal&&window.openCheckoutModal("pro"),p.style.cursor="pointer"));try{let k=Date.now();if(!window.__heaNotifSyncAt||k-window.__heaNotifSyncAt>3e4){let v=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");v&&(window.__heaNotifSyncAt=k,fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+v}}).then(d=>d.json()).then(d=>{d&&typeof d.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(L=>{L.textContent=d.unreadCount,L.style.display=d.unreadCount>0?"":"none"})}).catch(()=>{}))}}catch{}}function et(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function Ve(e){if(!e||typeof e!="object")return null;let t=window.location.origin,i={...e};i.id=i._id||i.id||"lnk_"+Date.now(),i.title=et(i.title,"Untitled Link"),i.slug=et(i.slug,ze(6)),i.dest=et(i.dest,""),i.url=et(i.url,""),i.realShort=et(i.realShort,""),i.tag=et(i.tag,"Website"),!i.dest&&i.url&&(i.dest=i.url);let a=t+"/"+i.slug;if((!i.realShort||i.realShort===i.dest||i.realShort.includes("da.gd")||i.realShort.includes("tinyurl.com")||i.realShort.includes("is.gd")||i.realShort.length>60)&&(i.realShort=a),(!i.url||i.url===i.dest||i.url.length>60)&&(i.url=a),Array.isArray(i.clicks))i.clicks=i.clicks.length;else if(i.clicks&&typeof i.clicks=="object")i.clicks=Object.keys(i.clicks).length;else if(typeof i.clicks!="number"){let o=parseInt(i.clicks,10);i.clicks=isNaN(o)?0:o}if(typeof i.scans!="number"){let o=parseInt(i.scans,10);i.scans=isNaN(o)?0:o}return i}function Ce(){return y.cachedLinks}function re(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function gi(){try{let e=re();if(!e||yi(e))return ve(),!1;let t=Ma(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let a=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(a.status===401||a.status===404)return ve(),!1;if(a.ok){let o=await a.json();if(o&&o.token){let r=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),l={...r?JSON.parse(r):{},...o.user||{},isVerified:!0,token:o.token};localStorage.setItem("hea_session",JSON.stringify(l)),sessionStorage.setItem("hea_session",JSON.stringify(l)),localStorage.setItem("hea_token",o.token),sessionStorage.setItem("hea_token",o.token),Ze(l)}}return!0}catch{return!0}}async function wt(){try{let e=re();if(!e)return y.cachedLinks=[],y.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return ve(),y.cachedLinks;if(!t.ok)return y.cachedLinks;let i=await t.json();return i&&Array.isArray(i.links)&&(y.cachedLinks=i.links.map(Ve).filter(Boolean)),y.cachedLinks}catch{return y.cachedLinks}}async function bi(){try{localStorage.removeItem("hea_qrs");let e=re();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ve();return}if(!t.ok)return;await t.json()}catch{}}async function mi(){try{localStorage.removeItem("hea_bios");let e=re();if(!e){y.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ve();return}if(!t.ok)return;let i=await t.json();if(i&&Array.isArray(i.bios)){let a=window.location.origin;y.cachedBios=i.bios.map(o=>({...o,id:o._id||o.id||o.slug,url:o.url||`${a}/m/${o.slug}`}))}}catch{}}function nt(){return Array.isArray(y.cachedBios)?y.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function xi(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=re();if(!t){ve();return}let i=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(i.status===401){ve();return}if(!i.ok){let o=await i.json().catch(()=>({}));m(o.error||"Failed to delete bio page");return}y.cachedBios=y.cachedBios.filter(o=>o&&o.slug!==e),m("Page deleted successfully");let a=document.getElementById("appMainPane");a&&vt(a,"list")}catch(t){console.error(t),m("Unable to delete bio page")}}async function wi(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let i=re();i&&e&&await fetch("/api/qrs/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}}).catch(()=>{}),y.cachedLinks=y.cachedLinks.filter(o=>o.id!==e&&o._id!==e&&o.slug!==t),m("QR Code deleted successfully");let a=document.getElementById("appMainPane");a&&ut(a)}catch(i){console.error(i)}}function Xn(e,t,i){e.innerHTML=`

    <div class="pro-locked-screen" style="text-align:center;padding:60px 32px;max-width:560px;margin:40px auto;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:24px;box-shadow:0 20px 45px rgba(0,70,200,0.08);">

      <div style="width:76px;height:76px;border-radius:22px;background:#eff6ff;border:1.5px solid #bfdbfe;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;font-size:36px;box-shadow:0 8px 24px rgba(0,112,243,0.12);">

        <img src="/images/lock-3d.png" alt="" width="48" height="48" style="width:48px;height:48px;object-fit:contain;vertical-align:middle;" />

      </div>

      <span class="pill" style="background:#eff6ff;color:#0070f3;border:1px solid #bfdbfe;padding:5px 16px;border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">EXCLUSIVE PRO FEATURE</span>

      <h2 style="font-size:26px;font-weight:800;color:#0070f3;margin:16px 0 10px;">${t} is locked</h2>

      <p style="color:#334155;font-size:14px;line-height:1.6;margin-bottom:28px;">

        ${i}

      </p>

      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">

        <button type="button" class="btn" style="width:100%;max-width:320px;background:linear-gradient(135deg, #0050d0, #0070f3);color:#ffffff;font-weight:800;font-size:15.5px;padding:14px 32px;border-radius:99px;cursor:pointer;border:none;box-shadow:0 8px 24px rgba(0,112,243,0.35);transition:all 0.2s ease;display:inline-flex;align-items:center;justify-content:center;gap:8px;" onclick="window.openCheckoutModal('pro')">

          <i class="hi hi-zap" aria-hidden="true"></i> Upgrade to Pro Now

        </button>

        <button type="button" class="btn ghost" style="font-size:14px;padding:12px 22px;border-radius:12px;cursor:pointer;background:#f1f5f9;border:1.5px solid #cbd5e1;color:#0b132b;font-weight:700;" onclick="window.appShell.navigate('home')">

          \u2190 Back to Dashboard

        </button>

      </div>

    </div>

  `}function vi(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,a=e.querySelector(".view-header"),o=document.querySelector(".dashboard-ambient-orbs"),r=()=>{let k=e.scrollTop;if(a&&(k>18?a.classList.add("is-scrolled"):a.classList.remove("is-scrolled")),o&&!t&&!i){let b=o.querySelector(".orb-1"),v=o.querySelector(".orb-2"),d=o.querySelector(".orb-3");b&&(b.style.transform="translate3d(0, "+k*-.09+"px, 0)"),v&&(v.style.transform="translate3d(0, "+k*.07+"px, 0)"),d&&(d.style.transform="translate3d(0, "+k*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=r,e.addEventListener("scroll",r,{passive:!0}),r();let s=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),l=Array.from(e.querySelectorAll(s));if(!t&&"IntersectionObserver"in window){let k=new IntersectionObserver(b=>{b.forEach(v=>{v.isIntersecting&&(v.target.classList.add("is-revealed"),k.unobserve(v.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});l.forEach(b=>{b.classList.remove("card-3d-reveal"),b.classList.add("is-revealed")})}else l.forEach(k=>k.classList.add("is-revealed"));!i&&!t&&l.forEach(k=>{k.classList.add("card-3d-tilt")});let c=e.querySelectorAll(".stat-gauge-bar");c.length>0&&!t&&setTimeout(()=>{c.forEach(k=>{let b=k.style.getPropertyValue("--gauge-height")||"60%";k.style.height=b})},200);let u=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));u.length>0&&!t&&u.forEach(k=>{let b=k.dataset.countUp||k.textContent.trim().replace(/[^0-9.]/g,""),v=parseFloat(b);if(isNaN(v)||v<=0)return;let d=850,g=performance.now(),L=E=>{let B=E-g,H=Math.min(B/d,1),N=H===1?1:1-Math.pow(2,-10*H),te=Math.floor(N*v);k.textContent=te.toLocaleString(),H<1?requestAnimationFrame(L):k.textContent=v.toLocaleString()};requestAnimationFrame(L)}),e.querySelectorAll(".dash-white-card").forEach(k=>{let b=k.querySelector('div[style*="rgba(56,189,248"]');if(b&&!k.querySelector(".empty-state-shadow")){k.classList.add("empty-state-container"),b.classList.add("empty-state-floating-card");let v=document.createElement("div");v.className="empty-state-shadow",b.parentNode.insertBefore(v,b.nextSibling)}})}function Pe(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let i=Math.abs(t),a=t<0?"-":"";return i<1e3?a+String(Math.round(t)):i<1e6?`${a}${(i/1e3).toFixed(1).replace(/\.0$/,"")}K`:i<1e9?`${a}${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${a}${(i/1e9).toFixed(1).replace(/\.0$/,"")}B`}function At(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function De(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function rt(){let e=n("#whatModal");e&&(e.hidden=!1)}function Me(){let e=n("#whatModal");e&&(e.hidden=!0)}function m(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:9999999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;display:block !important;",t.classList.add("show"),clearTimeout(m._t),m._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Le(e){let t=()=>m("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()});else{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()}}async function ki(){let e=n("#setDisplayName")?.value.trim();if(e){let t=re();if(!t){ve();return}try{let i=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!i.ok){let c=await i.json().catch(()=>({}));m(c.error||"Failed to update display name");return}y.appUser.name=e;let a=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),r={...a?JSON.parse(a):{},name:e,email:y.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(r)),sessionStorage.setItem("hea_session",JSON.stringify(r));let s=n("#sidebarUserName");s&&(s.textContent=e);let l=n("#topbarAvatar");l&&(l.textContent=e.split(" ").map(c=>c[0]).join("").slice(0,2).toUpperCase()||"HA"),m("Display name updated: "+e)}catch{m("Unable to reach server to update display name")}}}async function Si(e,t){y.cachedLinks=y.cachedLinks.filter(i=>i.id!==e&&i._id!==e&&i.slug!==t);try{let i=re();i&&t&&await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}})}catch{}m("Link deleted from database"),ne("links")}function yt(){let e=Ce(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(r=>{let s=typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0,l=typeof r.scans=="number"?r.scans:parseInt(r.scans,10)||0,c=r.dest||r.url||"";t+=`"${r.slug}","${(r.title||"").replace(/"/g,'""')}","${c.replace(/"/g,'""')}",${s},${l},"${r.createdAt||""}"
`});let i=new Blob([t],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(i),o=document.createElement("a");o.href=a,o.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(o),o.click(),document.body.removeChild(o),m("Analytics CSV report downloaded!")}function _(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ht(e="Core PRO"){y.appUser.isPro=!0,y.appUser.plan=e;try{let a=JSON.parse(localStorage.getItem("hea_session")||"{}");a.isPro=!0,a.plan=e,localStorage.setItem("hea_session",JSON.stringify(a))}catch{}let t=n("#sidebarOrgName");t&&(t.innerHTML=`${(y.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO <i class="hi hi-crown" aria-hidden="true"></i></span>`);let i=n("#topbarProBadge");i&&(i.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${_(e)}`,i.onclick=null,i.style.background="",i.style.color="",i.style.borderColor="",i.style.cursor="default"),G(".topbar-upgrade-btn").forEach(a=>{a.innerHTML='<i class="hi hi-crown" aria-hidden="true"></i> PRO Active',a.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),Rt()}var n,G,y,me=we(()=>{Be();Mt();It();n=e=>document.querySelector(e),G=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});y={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(y.appUser.name=t.name),t.email&&(y.appUser.email=t.email),t.city&&(y.appUser.city=t.city),t.isp&&(y.appUser.isp=t.isp),t.email&&_t(t.email)?(y.appUser.isPro=!0,y.appUser.isAdmin=!0,y.appUser.plan="Unlimited"):t.isPro&&(y.appUser.isPro=!0,y.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Zn=jt(()=>{me();pt();Mt();Be();ui();It();window.state=y;window.isUserPro=Ge;window.canCreateLinkOrQr=Qt;window.recordFreeCreation=Wt;window.canChatWithAssist=Gt;window.recordFreeChat=Yt;window.lockModalScroll=$t;window.unlockModalScroll=Lt;window.openCheckoutModal=dt;window.closeCheckoutModal=Qe;window.drawQR=Ai;window.toast=m;window.copy=Le;window.appShell={navigate:ne,setAppUser:Ze,setProStatus:ht,isUserAuthenticated:Xe,openWhatModal:rt,closeWhatModal:Me,downloadQrPNG:Jt,downloadQrSVG:Bi,changeQrColor:zi,toast:m,copy:Le,updateDisplayName:ki,deleteLink:Si,deleteQr:wi,deletePage:xi,addLinkToPage:ca,exportAnalyticsCSV:yt};Ei();try{let e=JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}");xt(e.language||localStorage.getItem("hea_language")||"auto");let t=e.token||localStorage.getItem("hea_token");t&&fetch("/api/auth/me",{headers:{Authorization:"Bearer "+t}}).then(i=>i.ok?i.json():null).then(i=>{i&&i.user&&i.user.language&&xt(i.user.language)}).catch(()=>{})}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{fi()}):fi()});Zn();})();
