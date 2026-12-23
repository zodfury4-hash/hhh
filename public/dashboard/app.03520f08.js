(()=>{var an=Object.create;var ni=Object.defineProperty;var nn=Object.getOwnPropertyDescriptor;var on=Object.getOwnPropertyNames;var sn=Object.getPrototypeOf,rn=Object.prototype.hasOwnProperty;var we=(e,t)=>()=>(e&&(t=e(e=0)),t);var oi=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),ln=(e,t)=>{for(var i in t)ni(e,i,{get:t[i],enumerable:!0})},cn=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of on(t))!rn.call(e,o)&&o!==i&&ni(e,o,{get:()=>t[o],enumerable:!(n=nn(t,o))||n.enumerable});return e};var si=(e,t,i)=>(i=e!=null?an(sn(e)):{},cn(t||!e||!e.__esModule?ni(i,"default",{value:e,enumerable:!0}):i,e));function _e(e){return!e||!dn.has(e.code)?!1:(typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),600),!0)}function Oi(e){e.innerHTML=`

    <div class="create-link-wrap">

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:20px;">

        <h2 style="font-size:24px;font-weight:800;color:#0070f3;margin:0;">Create a new link</h2>

        <a href="#" style="color:#38bdf8;font-size:13px;font-weight:600;text-decoration:none;" onclick="event.preventDefault(); window.appShell.toast('Bulk upload is available on the Pro plan'); if (typeof window.openCheckoutModal === 'function') window.openCheckoutModal('pro');">Bulk upload <i class="hi hi-upload" aria-hidden="true"></i></a>

      </div>

      <!-- 1. Link details card -->

      <div class="create-link-card">

        <div style="display:flex;justify-content:space-between;align-items:center;">

          <h3 style="margin:0;">Link details</h3>

          <span style="color:#94a3b8;font-size:16px;">\u2303</span>

        </div>

        <div class="create-link-sub" style="margin-top:4px;">

          ${k.appUser.isPro?'<span style="color:#10b981;font-weight:700;"><i class="hi hi-crown" aria-hidden="true"></i> Core PRO Active: Unlimited short links &amp; custom back-halves</span>':`You have <b>4 links</b> and <b>3 custom back-halves</b> remaining this month. <a href="#" style="color:#38bdf8;" onclick="window.openCheckoutModal('pro'); return false;">Upgrade for more</a>.`}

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

  `,a("#btnGenerateSlug").onclick=()=>{a("#newBackHalf").value=De(6)},a("#btnSubmitNewLink").onclick=async()=>{let t=et(a("#newDestUrl").value);if(!t){alert("Please enter a destination URL");return}let i=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!i.allowed){window.appShell.toast(i.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let n=a("#newBackHalf").value.trim()||De(6),o=a("#newTitle").value.trim()||"Untitled "+new Date().toISOString().slice(0,10),s=a("#newTagsSelect").value||"Website",r=a("#chkGenerateQR").checked,l=a("#btnSubmitNewLink");l&&(l.disabled=!0,l.textContent="Creating link...");let c=window.location.origin,v=oe();if(!v){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast("Please log in to create links");return}let p=null;try{let f={dest:t,slug:n,title:o,tag:s,qr:r},b=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+v},body:JSON.stringify(f)}),g=await b.json().catch(()=>({error:"Server error ("+b.status+"). Please try again."}));if(!b.ok){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast(g.error||"Failed to create link"),_e(g);return}g.link&&(p=Ze(g.link))}catch(f){l&&(l.disabled=!1,l.textContent="Create your link"),window.appShell.toast(f.message||"Unable to reach server");return}p&&k.cachedLinks.unshift(p);let y=p&&p.url||`${c}/${n}`;typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Created link: ${y}`),navigator.clipboard.writeText(y).catch(()=>{}),ne("links")}}async function ri(e,t,i,n={}){let o=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!o.allowed)return window.appShell.toast(o.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),null;let s=t||De(6),r=window.location.origin,l=oe();if(!l)return window.appShell.toast("Please log in to create links"),null;let c=n.title||"Untitled "+new Date().toISOString().slice(0,10),v=n.tag||"Website",p={dest:e,slug:s,title:c,tag:v,qr:!0};n.utm&&(p.utm=n.utm);try{let y=await fetch("/api/links",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+l},body:JSON.stringify(p)}),f=await y.json().catch(()=>({error:"Server error ("+y.status+"). Please try again."}));if(!y.ok||!f.link)return window.appShell.toast(f.error||"Failed to create link"),_e(f),null;let b=Ze(f.link),g=b&&b.url||`${r}/${b.slug}`;return k.cachedLinks.unshift(b),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast(`Link shortened: ${g}`),navigator.clipboard.writeText(g).catch(()=>{}),k.activeTab!=="home"&&window.location.hash!=="#dashboard"&&window.location.hash!==""&&ne("links"),b}catch(y){return window.appShell.toast(y.message||"Unable to reach server"),null}}function li(e){let t=Le(),i=window.location.origin;e.innerHTML=`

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

    ${t.length>0?`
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
    `:""}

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
          <button class="auth-submit-btn" onclick="window.appShell.navigate('create-link')" style="width:auto;display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font-size:14px;font-weight:700;border-radius:9999px;background:#0070f3;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border:none;cursor:pointer;box-shadow:0 4px 14px rgba(0,112,243,0.3);margin:0 auto;">
            <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">+ Create your first link</span>
          </button>
        </div>
      `:t.map(r=>{let l=r.realShort&&r.realShort!==r.dest&&r.realShort.length<60?r.realShort:`${i}/${r.slug||"lnk"}`,c=l.replace(/^https?:\/\//,"");return`
        <div class="qr-card-item">
          <div style="flex:1;min-width:0;overflow:hidden;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);">${E(r.tag||"Website")}</span>
              <span style="font-size:12px;color:#64748b;">${E(r.createdAt||"Recent")}</span>
            </div>
            <h4 style="margin:0 0 4px;font-size:16px;color:#0070f3 !important;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${E(r.title||"Untitled Link")}</h4>
            <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">
              <a href="${qt(l)}" target="_blank" rel="noopener" style="color:#0070f3;font-weight:700;font-size:14px;text-decoration:none;" title="Click to open short link">${E(c)} \u2197</a>
            </div>
            ${r.dest?`<div style="font-size:13px;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" title="${E(r.dest)}">\u21B3 <a href="${qt(r.dest)}" target="_blank" rel="noopener" style="color:#64748b;text-decoration:none;">${E(r.dest)}</a></div>`:""}
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">
            <span style="display:none !important;">${typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0} clicks</span>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.copy('${l}')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" title="Add this link to a Bio Page" data-url="${String(l).replace(/"/g,"&quot;")}" data-title="${String(r.title||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}" onclick="window.appShell.addLinkToPage(this.dataset.url, this.dataset.title)"><img src="/images/bio-page-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> Add to page</button>
            <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;" onclick="window.appShell.navigate('qr-detail', '${r.id||r.slug}')"><img src="/images/qr-3d.png" alt="" width="15" height="15" style="width:15px;height:15px;object-fit:contain;" /> QR</button>
            <button style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#ef4444;cursor:pointer;border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;" onclick="window.appShell.deleteLink('${r.id}', '${r.slug}')" title="Delete link" aria-label="Delete link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
          </div>
        </div>
        `}).join("")}

    </div>

  `;let n=a("#linksSearchInput"),o=a("#linksTagSelect"),s=()=>{let r=(n?n.value:"").toLowerCase().trim(),l=(o?o.value:"").toLowerCase().trim();Z(".qr-card-item").forEach(c=>{let v=c.textContent.toLowerCase(),p=!r||v.includes(r),y=!l||v.includes(l);c.style.display=p&&y?"flex":"none"})};n&&(n.oninput=s),o&&(o.onchange=s)}var dn,St=we(()=>{ye();Re();dn=new Set(["PLAN_LIMIT_REACHED","FEATURE_NOT_IN_PLAN","AI_QUOTA_EXCEEDED"])});function Wi(e){Ft=e}function Fi(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}function un(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let n=JSON.parse(atob(i));return!!(!n||n.exp&&Date.now()>=n.exp*1e3)}catch{return!0}}function ht(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return null;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||un(i)?(Fi(),null):t}catch{return Fi(),null}}function fn(e){let t=typeof e=="object"&&e||Ft||ht();return t?t.role==="admin"||!!t.isAdmin:!1}function Ge(){try{let e=Ft||ht();return!e||!e.email?!1:!!(fn(e)||e.isPro||e.isAdmin||e.plan==="Unlimited"||e.plan==="Core PRO"||e.plan==="pro"||e.plan==="enterprise")}catch{return!1}}function ci(){if(Ge())return{allowed:!0};if(typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_creations")||"0",10);return e>=100?{allowed:!1,count:e,message:"Free plan limit reached. Upgrade to Pro for unlimited creation!"}:{allowed:!0,count:e,remaining:100-e}}function di(){if(Ge())return;let t=parseInt(localStorage.getItem("hea_free_creations")||"0",10)+1;localStorage.setItem("hea_free_creations",t.toString()),t>=100&&setTimeout(()=>{w("Free limit reached. Upgrade to Pro for unlimited creation!"),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1500)}function pi(){if(Ge())return{allowed:!0};let e=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10);return e>=5?{allowed:!1,count:e,message:"Free plan limit reached (5/5 AI messages). Upgrade to Pro for unlimited HEA Assist AI messages!"}:{allowed:!0,count:e}}function hi(){if(Ge())return;let t=parseInt(localStorage.getItem("hea_free_chat_count")||"0",10)+1;localStorage.setItem("hea_free_chat_count",t.toString()),t>=5&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro")},1200)}function Gi(e,t,i="#0e1a33",n="#ffffff",o=256){if(typeof qrcode!="function"||!e)return;let s=qrcode(0,"M");s.addData(t),s.make();let r=s.getModuleCount(),l=2,c=o/(r+2*l);e.width=e.height=o;let v=e.getContext("2d");v.fillStyle=n,v.fillRect(0,0,o,o),v.fillStyle=i;for(let p=0;p<r;p++)for(let y=0;y<r;y++)s.isDark(p,y)&&v.fillRect(Math.floor((l+y)*c),Math.floor((l+p)*c),Math.ceil(c),Math.ceil(c))}function Vt(){document.body.classList.add("modal-scroll-lock"),document.documentElement.classList.add("modal-scroll-lock")}function Qt(){document.body.classList.remove("modal-scroll-lock"),document.documentElement.classList.remove("modal-scroll-lock")}function jt(e={}){let t=ht(),i=t&&t.token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||"";return i?{...e,Authorization:"Bearer "+i}:e}async function bn(){if(We)return We;try{let t=await(await fetch("/api/plans")).json();We={},(t.plans||[]).forEach(i=>{We[i.planKey]=i})}catch{We=null}return We}function tt(){if(!a("#checkoutModal"))return;let t=$t==="annual",i=Lt==="USD",n=a("#paywallCurrencySwitch"),o=a("#paywallCurrencyKnob"),s=a("#paywallCurPkrLabel"),r=a("#paywallCurUsdLabel");n&&n.setAttribute("aria-checked",String(i)),o&&o.classList.toggle("is-usd",i),s&&s.classList.toggle("is-active",!i),r&&r.classList.toggle("is-active",i),a("#cycleMonthly")?.classList.toggle("active",!t),a("#cycleAnnual")?.classList.toggle("active",t);let l=We&&We.pro||{name:"Pro Creator",priceMonthly:1499,priceAnnual:14990,currency:"PKR"},c=a("#priceFree");c&&(c.textContent=i?Ct.free.monthly:"Rs 0");let v=a("#pricePro");if(v)if(i)v.textContent=t?Ct.pro.annual:Ct.pro.monthly;else{let q=t?l.priceAnnual:l.priceMonthly;v.textContent=Vi(q,l.currency||"PKR")}let p=a("#periodPro");p&&(p.textContent=t?"/ per year":"/ per month");let y=a("#priceEnterprise");y&&(y.textContent="Custom");let f=17;l.priceMonthly>0&&l.priceAnnual>0&&(f=Math.max(0,Math.round((1-l.priceAnnual/(l.priceMonthly*12))*100)));let b=a("#annualSaveBadge");b&&(b.textContent=f>0?`Save ${f}%`:"");let g=Ge()||!!(window.state&&window.state.appUser&&window.state.appUser.isPro),x=a("#btnPaywallFree"),I=a("#btnPaywallFreeLabel"),z=a("#btnStripeCheckout"),C=a("#btnStripeCheckoutLabel");x&&I&&(x.disabled=!0,I.textContent=g?"Included in Pro":"Current Plan"),z&&C&&(g?C.textContent=t?"Extend Pro (1 Year)":"Extend Pro (1 Month)":C.textContent=t?"Upgrade to Pro (Annual)":"Upgrade to Pro");let D=a("#checkoutSummary");if(D){let q=Vi(t?l.priceAnnual:l.priceMonthly,l.currency||"PKR"),B=i?` (charged in PKR: ${q})`:"";D.textContent=`Pro Plan: ${i?t?Ct.pro.annual:Ct.pro.monthly:q}${B} \u2014 one-time payment for ${t?"1 full year":"1 month"} of access.`}}function Tt(e="pro"){let t=(e||"pro").toLowerCase();Ot=["pro","business","agency","enterprise"].includes(t)?t:"pro";let i=a("#checkoutModal");if(!i)return;Z('input[name="checkoutPlan"]',i).forEach(s=>{s.checked=s.value===Ot});let n=a("#btnSandboxPay");n&&(n.hidden=!0);let o=a("#paywallStatusNotice");o&&(o.hidden=!0),i.removeAttribute("hidden"),i.hidden=!1,i.style.setProperty("display","flex","important"),i.style.setProperty("opacity","1","important"),i.style.setProperty("pointer-events","auto","important"),Vt(),tt(),bn().then(tt)}function it(){let e=a("#checkoutModal");e&&(e.hidden=!0,e.setAttribute("hidden",""),e.style.removeProperty("display"),e.style.removeProperty("opacity"),e.style.removeProperty("pointer-events"),Qt())}async function Qi(e){try{let i=await fetch("/api/auth/refresh",{method:"POST",headers:jt()}),n=i.ok?await i.json():null,s={...ht()||{},...n&&n.user?n.user:{},isPro:!0,plan:e.plan,isVerified:!0};n&&n.token&&(s.token=n.token,localStorage.setItem("hea_token",n.token),sessionStorage.setItem("hea_token",n.token)),pn.set("hea_session",s),hn.set("hea_session",s)}catch{}try{window.state&&window.state.appUser&&Object.assign(window.state.appUser,{isPro:!0,plan:e.plan})}catch{}Et(e.plan);let t=e.planExpiresAt?` until ${new Date(e.planExpiresAt).toLocaleDateString()}`:"";w(`Payment confirmed \u2014 ${e.plan} is active${t}.`)}function Yi(){document.addEventListener("click",c=>{c.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")&&(c.preventDefault(),c.stopPropagation(),Tt("pro"))}),document.addEventListener("keydown",c=>{if(c.key!=="Enter"&&c.key!==" ")return;c.target.closest("#topbarProBadge, #homePlanBadge, .topbar-upgrade-btn")&&(c.preventDefault(),Tt("pro"))});let e=a("#checkoutModal");if(!e)return;a("#checkoutCloseBtn")?.addEventListener("click",it),e.addEventListener("click",c=>{c.target===e&&it()}),window.addEventListener("keydown",c=>{c.key==="Escape"&&!e.hidden&&it()}),e.addEventListener("wheel",c=>c.stopPropagation(),{passive:!0}),e.addEventListener("touchmove",c=>c.stopPropagation(),{passive:!0});let t=a("#paywallCurrencySwitch"),i=a("#paywallCurPkrLabel"),n=a("#paywallCurUsdLabel");t?.addEventListener("click",()=>{Lt=Lt==="PKR"?"USD":"PKR",tt()}),i?.addEventListener("click",()=>{Lt="PKR",tt()}),n?.addEventListener("click",()=>{Lt="USD",tt()});let o=a("#cycleMonthly"),s=a("#cycleAnnual");o?.addEventListener("click",()=>{$t="monthly",tt()}),s?.addEventListener("click",()=>{$t="annual",tt()});let r=a("#btnStripeCheckout");r?.addEventListener("click",async()=>{let c=r.innerHTML;r.disabled=!0,r.innerHTML='<span><i class="hi hi-hourglass" aria-hidden="true"></i> Opening secure payment\u2026</span>';let v=a("#paywallStatusNotice");v&&(v.hidden=!0);try{let p=await fetch("/api/stripe/create-checkout-session",{method:"POST",headers:jt({"Content-Type":"application/json"}),body:JSON.stringify({plan:Ot||"pro",billingCycle:$t})}),y=await p.json().catch(()=>({}));if(p.status===401){w("Please log in again to upgrade.");return}if(y.url){window.location.href=y.url;return}if(y.demoMode){let f=a("#btnSandboxPay");f&&(f.hidden=!1),w(y.message||"Sandbox mode ready \u2014 click Simulate payment below to complete upgrade.");return}if((p.status===503||y.code==="STRIPE_NOT_CONFIGURED")&&v){let f=a("#paywallStatusText");f&&(f.textContent="Live card checkout is being activated on this server. Contact our billing team below for instant Pro plan activation."),v.hidden=!1}w(y.message||y.error||"Unable to open payment. Please try again.")}catch{w("Connection error. Please try again.")}finally{r.disabled=!1,r.innerHTML=c}}),a("#btnSandboxPay")?.addEventListener("click",async()=>{let c=`sandbox_${Date.now().toString(36)}`,v=await fetch(`/api/stripe/verify-session/${c}?plan=${encodeURIComponent(Ot)}&cycle=${$t}`,{headers:jt()}),p=await v.json().catch(()=>({}));if(!v.ok||!p.verified){w(p.error||"Sandbox upgrade failed");return}it(),await Qi(p)}),setTimeout(async()=>{let c=window.location.hash||"",v=c.includes("checkout-success")?c:gn;if(!v.includes("checkout-success"))return;let p=new URLSearchParams(v.split("?")[1]||"").get("session_id");if(p){try{let y=await fetch(`/api/stripe/verify-session/${encodeURIComponent(p)}`,{headers:jt()}),f=await y.json().catch(()=>({}));y.ok&&f.verified?await Qi(f):w(f.error||"We could not confirm the payment yet. Refresh in a minute or contact support.")}catch{w("Could not confirm the payment. Refresh the page to try again.")}(window.location.hash||"").includes("checkout-success")&&(window.location.hash="#dashboard")}},150)}var Ft,pn,hn,$t,Lt,Ot,We,gn,Ct,Vi,At=we(()=>{ye();Ft=null;pn={get(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}},set(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},hn={get(e,t){try{return JSON.parse(sessionStorage.getItem(e))??t}catch{return t}},set(e,t){try{t===null?(sessionStorage.removeItem(e),localStorage.removeItem(e)):sessionStorage.setItem(e,JSON.stringify(t))}catch{}}};Ft=ht();window.isUserPro=Ge;window.canCreateLinkOrQr=ci;window.recordFreeCreation=di;window.canChatWithAssist=pi;window.recordFreeChat=hi;window.lockModalScroll=Vt;window.unlockModalScroll=Qt;$t="monthly",Lt="PKR",Ot="pro",We=null,gn=typeof window<"u"&&window.location&&window.location.hash||"",Ct={free:{monthly:"$0",annual:"$0"},pro:{monthly:"$9",annual:"$90"}},Vi=(e,t)=>(String(t||"PKR").toUpperCase()==="PKR"?"Rs ":`${String(t).toUpperCase()} `)+Number(e||0).toLocaleString("en-US");window.openCheckoutModal=Tt;window.closeCheckoutModal=it});function mn(){if(document.getElementById(Ji))return;let e=document.createElement("style");e.id=Ji,e.textContent=`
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
  `,document.head.appendChild(e)}function Ce(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Gt(e){let t="link",i="7d",n=typeof Intl<"u"&&Intl.DateTimeFormat&&Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";window.__heaLivePollTimer&&(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null);let o=new Date().getHours(),s=o<12?"Good morning":o<18?"Good afternoon":"Good evening",r=Ce((k.appUser.name||"Account").split(" ")[0]);e.innerHTML=`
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
              <span class="live-text" id="homeLiveText">Live Activity \xB7 Real-time telemetry</span>
              <div class="live-avatars" id="homeLiveAvatars" style="display:none;"></div>
              <span class="live-more-text" id="homeLiveMoreText" style="display:none;"></span>
            </div>
            <div class="core-pro-badge" id="homePlanBadge" role="button" tabindex="0" style="cursor:pointer;">
              <span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade
            </div>
          </div>

          <div class="hero-main-row">
            <div class="hero-text-block">
              <h2 class="hero-greeting-title">${s}, ${r}! <i class="hi hi-rocket" aria-hidden="true"></i></h2>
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
                  <button type="button" class="widget-dropdown-btn" id="homeCalFilterBtn" aria-haspopup="true" aria-expanded="false">Current Week \u02C7</button>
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
  `,mn();let l=!1,c=!1,v=0,p=S=>e.querySelector("#"+S);function y(){c=!0,Wt.forEach(({card:S,val:d,trend:h})=>{let A=p(S);A&&(A.classList.add("is-loading"),A.setAttribute("aria-busy","true"));let P=p(d);P&&(P.innerHTML='<span class="hea-skel" role="img" aria-label="Loading" style="width:2.6em;height:0.85em;"></span>');let $=p(h);$&&($.innerHTML='<span class="hea-skel" style="width:2.6em;height:1em;"></span>')})}function f(){c=!1,Wt.forEach(({card:S})=>{let d=p(S);d&&(d.classList.remove("is-loading"),d.setAttribute("aria-busy","false"))})}function b(){f(),Wt.forEach(({card:S,val:d,trend:h})=>{let A=p(d);A&&(A.textContent="\u2014");let P=p(h);P&&(P.textContent="");let $=p(S);$&&($.title="Couldn't load data. Retrying automatically\u2026")})}y();let g=e.querySelector(".dashboard-v2-container");g&&g.addEventListener("click",S=>{let d=S.target.closest("[data-copy]");if(!d||!g.contains(d))return;S.preventDefault();let h=d.getAttribute("data-copy")||"";window.appShell&&typeof window.appShell.copy=="function"?window.appShell.copy(h):Te(h)});async function x(S=i,{showLoader:d=!1}={}){i=S;let h=++v;d&&y();let A=function(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}(),P={"Content-Type":"application/json"};A&&(P.Authorization="Bearer "+A);try{let $=await fetch(`/api/dashboard/summary?range=${encodeURIComponent(S)}&tz=${encodeURIComponent(n)}`,{headers:P});if(h!==v)return;if(!$.ok)throw new Error("HTTP "+$.status);let W=await $.json();if(h!==v)return;f(),Wt.forEach(({card:V})=>{let K=p(V);K&&K.removeAttribute("title")}),I(W),l=!0}catch($){if(h!==v)return;console.warn("[Dashboard] Summary fetch error:",$),(c||!l)&&b()}}function I(S){if(!S)return;let d=S.totals||{},h=S.trends||{},A=a("#kpiTotalLinksVal");A&&(A.textContent=ut(d.links||0));let P=a("#kpiTotalLinksTrend");P&&(P.textContent=He(h.linksPct));let $=a("#kpiTotalClicksVal");$&&($.textContent=Me(d.humanClicks||0));let W=a("#kpiTotalClicksTrend");W&&(W.textContent=He(h.clicksPct));let V=a("#kpiUniqueVisitorsVal");V&&(V.textContent=Me(d.uniqueVisitors||0));let K=a("#kpiUniqueVisitorsTrend");K&&(K.textContent=He(h.visitorsPct));let N=a("#kpiTopPerformerVal");if(N)if(S.topPerformer&&S.topPerformer.clicks>0){N.textContent=Me(S.topPerformer.clicks);let ge=N.closest(".kpi-card");ge&&(ge.title=`${S.topPerformer.title||S.topPerformer.slug} (${S.topPerformer.clicks} clicks)`)}else N.textContent="0";let R=a("#kpiTopPerformerTrend");if(R){let ge=S.topPerformer,Qe=a("#kpiTopPerformerSlug");ge&&ge.clicks>0?(R.textContent=ge.clicks===1?"click":"clicks",Qe&&(Qe.textContent=`/${ge.slug||""}`,Qe.title=ge.title?`${ge.title} (/${ge.slug})`:`/${ge.slug}`)):(R.textContent="\u2014",Qe&&(Qe.textContent="",Qe.title=""))}let O=a("#homePlanBadge"),U=a("#topbarProBadge");S.plan&&(k.appUser.isPro=!!S.plan.isPaid,k.appUser.plan=S.plan.name||(S.plan.isPaid?"Pro Creator":"Free"),O&&(S.plan.isPaid?(O.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${Ce(S.plan.badge||S.plan.name)}`,O.dataset.planState="pro",O.style.background="",O.style.color="",O.style.borderColor=""):(O.innerHTML='<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade',O.dataset.planState="free",O.style.background="linear-gradient(135deg, #0070f3, #0050d0)",O.style.color="#ffffff",O.style.borderColor="transparent",O.style.cursor="pointer")),U&&(S.plan.isPaid?(U.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${Ce(S.plan.name||"Pro Active")}`,U.dataset.planState="pro",U.style.background="linear-gradient(135deg, #eab308, #ca8a04)",U.style.color="#ffffff",U.style.borderColor="transparent"):(U.innerHTML='<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade',U.dataset.planState="free",U.style.background="linear-gradient(135deg, #0070f3, #0050d0)",U.style.color="#ffffff",U.style.borderColor="transparent")));let re=S.activeNow&&S.activeNow.visitors?S.activeNow.visitors:0,le=a("#homeLiveDot"),Se=a("#homeLiveText"),Ue=a("#homeLiveAvatars"),ce=a("#homeLiveMoreText");Se&&(re>0?(Se.textContent=`Live Activity \xB7 ${re} visitor${re===1?"":"s"} right now`,le&&(le.style.background="#10b981"),Ue&&(Ue.style.display="flex",Ue.innerHTML=`
            <div class="live-avatar-item" style="background:#0A6CFF;">V1</div>
            ${re>1?'<div class="live-avatar-item" style="background:#7928ca;">V2</div>':""}
            ${re>2?'<div class="live-avatar-item" style="background:#10b981;">V3</div>':""}
          `),ce&&re>3?(ce.style.display="inline",ce.textContent=`+${re-3} more`):ce&&(ce.style.display="none")):(Se.textContent="Live Activity \xB7 No active visitors right now",le&&(le.style.background="#94a3b8"),Ue&&(Ue.style.display="none"),ce&&(ce.style.display="none"))),j(),se(S.timeseries||[],S.peak,h.clicksPct);let Ve=a("#overviewVisitorsNum");Ve&&(Ve.textContent=Me(d.uniqueVisitors||0));let Ht=a("#overviewVisitorsPct");Ht&&(Ht.textContent=He(h.visitorsPct));let Nt=a("#overviewClicksNum");Nt&&(Nt.textContent=Me(d.humanClicks||0));let kt=a("#overviewClicksPct");kt&&(kt.textContent=He(h.clicksPct));let ae=a("#overviewLinksNum");ae&&(ae.textContent=ut(d.links||0));let be=a("#overviewLinksPct");be&&(be.textContent=He(h.linksPct));let fe=a("#overviewAvgClicksNum");fe&&(fe.textContent=String(d.avgClicksPerLink||0));let Be=a("#overviewAvgClicksPct");Be&&(Be.textContent=d.links>0?"avg/link":"\u2014"),ee(S.recentLinks||[]),X(S.referrers||[],d.humanClicks||0)}let z=["MON","TUE","WED","THU","FRI","SAT","SUN"],C={offset:0,selected:null,data:null,seq:0,oldest:null,wired:!1};function D(S){return`${S.getFullYear()}-${String(S.getMonth()+1).padStart(2,"0")}-${String(S.getDate()).padStart(2,"0")}`}function q(S){let d=new Date;return d.setHours(12,0,0,0),d.setDate(d.getDate()-(d.getDay()+6)%7+S*7),d}function B(S){let d=q(S);return z.map((h,A)=>{let P=new Date(d);return P.setDate(d.getDate()+A),P})}function H(S){return S===0?"Current Week":S===-1?"Last Week":`${-S} Weeks Ago`}function u(S){let d=S[0],h=S[6],A=P=>P.toLocaleString("en-US",{month:"short"});return C.offset===0?"This Week":d.getMonth()===h.getMonth()?`${A(d)} ${d.getDate()} \u2013 ${h.getDate()}, ${h.getFullYear()}`:`${A(d)} ${d.getDate()} \u2013 ${A(h)} ${h.getDate()}, ${h.getFullYear()}`}function L(){let S=a("#homeCalGrid");if(!S)return;let d=B(C.offset),h=D(new Date),A=new Map((C.data&&C.data.days||[]).map(K=>[K.date,K]));S.innerHTML=d.map((K,N)=>{let R=D(K),O=A.get(R),U=R===h,re=R>h,le=O?O.locked:!1,Se=O?O.clicks:null,Ue=C.selected?C.selected===R:U,ce=re?"\xB7":le?"\u{1F512}":Se===null?"\u2026":Me(Se),Ve=re?"Upcoming day":le?"Older than your plan's analytics history":Se===null?"Loading\u2026":`${Se} click${Se===1?"":"s"}`;return`<div class="cal-day-col ${Ue?"active":""} ${re||le?"cal-day-muted":""}" data-date="${R}" title="${Ve}" role="button" tabindex="-1">
          <span class="cal-day-name">${z[N]}</span>
          <span class="cal-day-number">${K.getDate()}</span>
          <span class="cal-day-count">${ce}</span>
        </div>`}).join("");let P=a("#homeCalTitleText");P&&(P.textContent=u(d));let $=a("#homeCalFilterBtn");$&&($.textContent=`${H(C.offset)} \u02C7`);let W=a("#homeCalNext");W&&(W.disabled=C.offset>=0);let V=a("#homeCalPrev");V&&(V.disabled=!!(C.oldest&&D(d[6])<C.oldest)),m()}function m(){let S=a("#homeCalFoot");if(!S)return;if(!C.data){S.textContent="Loading clicks\u2026";return}if(C.data.error){S.textContent="Could not load clicks for this week.";return}if(C.selected){let h=C.data.days.find($=>$.date===C.selected),P=new Date(`${C.selected}T12:00:00`).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});if(h&&h.locked){S.textContent=`${P}: outside your plan's ${C.data.retentionDays}-day history`;return}if(h&&h.future){S.textContent=`${P}: upcoming`;return}S.textContent=`${P}: ${ut(h?h.clicks:0)} click${h&&h.clicks===1?"":"s"}`;return}let d=C.data.days.every(h=>h.locked);S.textContent=d?`This week is older than your plan's ${C.data.retentionDays}-day history`:`${ut(C.data.total)} click${C.data.total===1?"":"s"} this week \xB7 scroll or swipe to change week`}async function T({quiet:S=!1}={}){let d=++C.seq,h=D(B(C.offset)[0]);S||(C.data=null,L());try{let A=oe(),P=await fetch(`/api/dashboard/calendar?start=${h}&days=7&tz=${encodeURIComponent(n)}`,{headers:A?{Authorization:"Bearer "+A}:{}});if(d!==C.seq)return;if(!P.ok)throw new Error("HTTP "+P.status);let $=await P.json();if(d!==C.seq)return;C.data=$,C.oldest=$.oldestAvailable||null}catch{if(d!==C.seq)return;S||(C.data={error:!0,days:[]})}L()}function Y(S,d=null){let h=Math.min(0,Math.round(S));h===C.offset&&!d||h===C.offset-1&&C.oldest&&D(B(C.offset)[6])<C.oldest||(C.offset=h,C.selected=d,T())}function M(){let S=a("#homeCalGrid");if(!S||S.dataset.wired)return;S.dataset.wired="1";let d=0,h=0;S.addEventListener("wheel",N=>{let R=Math.abs(N.deltaX)>Math.abs(N.deltaY)?N.deltaX:N.deltaY;if(N.preventDefault(),Date.now()<h||(d+=R,Math.abs(d)<40))return;let O=d>0?1:-1;d=0,h=Date.now()+350,Y(C.offset+O)},{passive:!1});let A=null;S.addEventListener("touchstart",N=>{A=N.touches[0].clientX},{passive:!0}),S.addEventListener("touchend",N=>{if(A===null)return;let R=N.changedTouches[0].clientX-A;A=null,Math.abs(R)>40&&Y(C.offset+(R<0?1:-1))}),S.addEventListener("keydown",N=>{N.key==="ArrowLeft"&&(N.preventDefault(),Y(C.offset-1)),N.key==="ArrowRight"&&(N.preventDefault(),Y(C.offset+1))}),S.addEventListener("click",N=>{let R=N.target.closest(".cal-day-col");R&&(C.selected=R.dataset.date,L())}),a("#homeCalPrev")?.addEventListener("click",()=>Y(C.offset-1)),a("#homeCalNext")?.addEventListener("click",()=>Y(C.offset+1));let P=a("#homeCalFilterBtn"),$=a("#homeCalFilterMenu"),W=()=>{$&&($.hidden=!0),P?.setAttribute("aria-expanded","false")};P?.addEventListener("click",N=>{if(N.stopPropagation(),!$)return;$.hidden=!$.hidden,P.setAttribute("aria-expanded",String(!$.hidden));let R=a("#homeCalDateInput");R&&(R.max=D(new Date),C.oldest&&(R.min=C.oldest))}),$?.addEventListener("click",N=>{N.stopPropagation();let R=N.target.closest("button[data-offset]");R&&(W(),Y(Number(R.dataset.offset)))}),a("#homeCalDateInput")?.addEventListener("change",N=>{let R=N.target.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(R))return;let O=new Date(`${R}T12:00:00`);O.setDate(O.getDate()-(O.getDay()+6)%7);let U=Math.round((O-q(0))/(7*864e5));W(),Y(U,R>D(new Date)?null:R)}),window.__heaCalDocHandlers&&(document.removeEventListener("click",window.__heaCalDocHandlers.click),document.removeEventListener("keydown",window.__heaCalDocHandlers.key));let V=N=>{$&&$.isConnected&&!$.hidden&&!N.target.closest(".cal-filter-wrap")&&W()},K=N=>{N.key==="Escape"&&$&&$.isConnected&&W()};document.addEventListener("click",V),document.addEventListener("keydown",K),window.__heaCalDocHandlers={click:V,key:K}}function j(){if(M(),!C.wired){C.wired=!0,T();return}C.offset===0&&T({quiet:!0})}function se(S,d,h){let A=a("#homeVelocityTrendBadge");if(A){let ae=He(h);A.textContent=ae,h!=null&&!isNaN(h)?(A.style.background=h>=0?"#dcfce7":"#fee2e2",A.style.color=h>=0?"#16a34a":"#dc2626"):(A.style.background="#e2e8f0",A.style.color="#64748b")}let P=a("#homeVelocityArea"),$=a("#homeVelocityLine"),W=a("#homeVelocityDots"),V=a("#homeVelocityXAxis"),K=a("#homeVelocityTooltip");if(!S||S.length===0){$&&$.setAttribute("d","M 38 80 L 325 80"),P&&P.setAttribute("d",""),W&&(W.innerHTML=""),V&&(V.innerHTML='<span style="font-size:9.5px;color:#94a3b8;">No data for period</span>'),K&&(K.style.display="none");return}let N=d&&d.clicks>0?S.findIndex(ae=>(ae.t||ae.date)===d.t):-1,R=Math.max(d?d.clicks:0,5),O=38,U=325,re=18,le=80,Se=U-O,Ue=le-re,ce=S.map((ae,be)=>{let fe=O+be/Math.max(S.length-1,1)*Se,Be=ae.clicks||0,ge=le-Be/R*Ue;return{x:fe,y:ge,label:ae.label||ae.date||ae.t||"",clicks:Be}}),Ve=`M ${ce[0].x.toFixed(1)} ${ce[0].y.toFixed(1)}`;for(let ae=1;ae<ce.length;ae++){let be=ce[ae-1],fe=ce[ae],Be=be.x+(fe.x-be.x)/2,ge=be.y,Qe=be.x+(fe.x-be.x)/2,tn=fe.y;Ve+=` C ${Be.toFixed(1)} ${ge.toFixed(1)}, ${Qe.toFixed(1)} ${tn.toFixed(1)}, ${fe.x.toFixed(1)} ${fe.y.toFixed(1)}`}let Ht=ce[ce.length-1],Nt=`${Ve} L ${Ht.x.toFixed(1)} ${le} L ${ce[0].x.toFixed(1)} ${le} Z`;$&&$.setAttribute("d",Ve),P&&P.setAttribute("d",Nt);let kt="";if(ce.forEach((ae,be)=>{let fe=be===N;kt+=`
        <circle cx="${ae.x.toFixed(1)}" cy="${ae.y.toFixed(1)}" r="${fe?"4.5":"3"}" fill="#0A6CFF" stroke="#ffffff" stroke-width="${fe?"2":"1.5"}">
          <title>${Ce(ae.label)}: ${ae.clicks} clicks</title>
        </circle>
      `}),W&&(W.innerHTML=kt),K)if(N>=0&&ce[N]){let ae=ce[N],be=(ae.x/340*100).toFixed(1);K.style.left=`${be}%`,K.style.top=`${Math.max(ae.y-20,2).toFixed(1)}px`,K.textContent=Me(d.clicks),K.style.display="block"}else K.style.display="none";if(V){let ae="",be=Math.ceil(ce.length/7);for(let fe=0;fe<ce.length;fe+=be){let Be=ce[fe],ge=fe===N;ae+=`<span style="font-size:9px;color:${ge?"#0A6CFF":"#94a3b8"};font-weight:${ge?"800":"600"};">${Ce(Be.label)}</span>`}V.innerHTML=ae}}function ee(S){let d=a("#homeRecentLinksList");if(!d)return;if(!S||S.length===0){d.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/link-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No links created yet</b>
          <p style="margin:4px 0 12px;font-size:12px;">Create your first link using the shortener above.</p>
        </div>
      `;return}let h="";S.slice(0,5).forEach(A=>{let P=A.dest||"",$=A.shortUrl||`/${A.slug}`,W=$.replace(/^https?:\/\//,""),V=A.clicks||0,K="M 2 14 L 40 14";if(Array.isArray(A.sparkline)&&A.sparkline.length>1){let N=Math.max(...A.sparkline,1);K="M "+A.sparkline.map((O,U)=>{let re=2+U/(A.sparkline.length-1)*38,le=16-O/N*12;return`${re.toFixed(1)} ${le.toFixed(1)}`}).join(" L ")}h+=`
        <div class="recent-link-row-item">
          <div class="recent-left-meta">
            <div class="recent-link-icon-box"><i class="hi hi-link" aria-hidden="true"></i></div>
            <div class="recent-link-titles">
              <span class="recent-dest-title" title="${Ce(P)}">${Ce(P)}</span>
              <a href="${Ce($)}" target="_blank" rel="noopener" class="recent-short-slug">${Ce(W)}</a>
            </div>
          </div>
          <div class="recent-right-telemetry">
            <span class="recent-click-count">${Me(V)} click${V===1?"":"s"}</span>
            <svg width="42" height="18" viewBox="0 0 42 18" fill="none">
              <path d="${K}" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <button type="button" class="recent-more-btn" title="Copy Link" data-copy="${Ce($)}"><i class="hi hi-copy" aria-hidden="true"></i></button>
          </div>
        </div>
      `}),d.innerHTML=h}function X(S,d){let h=a("#homeReferrersBody");if(!h)return;if(!S||S.length===0||d===0){h.innerHTML=`
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;width:100%;">
          <div style="margin-bottom:8px;display:flex;justify-content:center;"><img src="/images/overview-visitors-3d.png" alt="" width="34" height="34" style="width:34px;height:34px;object-fit:contain;" /></div>
          <b>No referrer telemetry yet</b>
          <p style="margin:4px 0;font-size:12px;">Share your short links to start tracking traffic channels.</p>
        </div>
      `;return}let A=["#0A6CFF","#a855f7","#10b981","#f59e0b","#64748b"],P=2*Math.PI*36,$=0,W="",V="";S.forEach((R,O)=>{let U=A[O%A.length],re=Math.max(0,Math.min(100,Number(R.percent)||0)),le=re/100*P,Se=P-le;W+=`
        <circle cx="50" cy="50" r="36" stroke="${U}" stroke-width="14" fill="none"
                stroke-dasharray="${le.toFixed(1)} ${Se.toFixed(1)}" stroke-dashoffset="${(-$).toFixed(1)}"/>
      `,$+=le,V+=`
        <div class="legend-item">
          <div class="legend-left">
            <span class="legend-dot" style="background:${U};"></span>
            <span>${Ce(R.name||"Direct")}</span>
          </div>
          <span class="legend-val">${re}%</span>
        </div>
      `});let K=S[0]||{name:"Direct",percent:100},N=Math.max(0,Math.min(100,Number(K.percent)||0));h.innerHTML=`
      <div class="donut-chart-box">
        <svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg);">
          <circle cx="50" cy="50" r="36" stroke="#f1f5f9" stroke-width="14" fill="none"/>
          ${W}
        </svg>
        <div class="donut-center-info">
          <span class="donut-pct-bold">${N}%</span>
          <span class="donut-pct-label">${Ce(K.name||"Direct")}</span>
        </div>
      </div>

      <div class="referrers-legend-list">
        ${V}
      </div>
    `}let J=a("#homeOverviewRangeSelect"),ke=a("#topbarRangeSelect"),Rt=S=>{J&&(J.value=S),ke&&(ke.value=S),x(S,{showLoader:!0})};J&&(J.value=i,J.onchange=S=>Rt(S.target.value)),ke&&(ke.value=i,ke.onchange=S=>Rt(S.target.value)),x(i),window.__heaLivePollTimer&&clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=setInterval(()=>{document.getElementById("homeShortenForm")?document.hidden||x(i):(clearInterval(window.__heaLivePollTimer),window.__heaLivePollTimer=null)},2e4);let dt=a("#tabShortLinkOpt"),Fe=a("#tabQrCodeOpt"),wt=a("#homeShortenInput"),pt=a("#homeInputIcon"),ze=a("#homeHeroGraphicImg");dt&&Fe&&wt&&(dt.onclick=()=>{t="link",dt.classList.add("active"),Fe.classList.remove("active"),wt.placeholder="Paste destination URL to generate a short link...",pt&&(pt.innerHTML='<img src="/images/link-3d.png" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;display:block;" />'),ze&&(ze.src="/images/link-3d.png")},Fe.onclick=()=>{t="qr",Fe.classList.add("active"),dt.classList.remove("active"),wt.placeholder="Enter a URL to create a Vector QR Code...",pt&&(pt.innerHTML='<img src="/images/qr-3d.jpg" alt="" width="18" height="18" style="width:18px;height:18px;object-fit:contain;border-radius:3px;display:block;" />'),ze&&(ze.src="/images/qr-3d.jpg")});let me=a("#homeShortenForm");me&&(me.onsubmit=async S=>{S.preventDefault();let d=et(a("#homeShortenInput").value),h=typeof window<"u"&&window.location?window.location.host:"healink.store";if(!d)return;let A=a("#homeSubmitBtn");A&&(A.disabled=!0,A.innerHTML="<span>Creating...</span>");try{if(t==="qr"){let P=await ri(d,"",h),$=P&&P.id||"lnk_"+Date.now();ne("qr-detail",$)}else{let P=await ri(d,"",h),$=a("#homeShortenResult");if($&&P){let W=P.realShort&&P.realShort!==d?P.realShort:P.url&&P.url!==d?P.url:`${window.location.protocol}//${h}/${P.slug}`,V=Ce(W);$.innerHTML=`
              <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(10,108,255,0.08);">
                <div style="min-width:0;flex:1 1 180px;">
                  <div style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;">Live Short Link Ready</div>
                  <a href="${V}" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:700;color:#0A6CFF;text-decoration:none;word-break:break-all;">${V}</a>
                </div>
                <div style="display:flex;gap:8px;flex-shrink:0;">
                  <button type="button" data-copy="${V}" style="background:#0A6CFF;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;">Copy</button>
                  <a href="${V}" target="_blank" rel="noopener" style="background:#f1f5f9;color:#334155;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;text-decoration:none;display:inline-block;">Visit \u2197</a>
                </div>
              </div>
            `,$.style.display="block",a("#homeShortenInput")&&(a("#homeShortenInput").value=""),x(i)}}}finally{A&&(A.disabled=!1,A.innerHTML="<span>Create Now</span> \u2192")}})}var Ji,Wt,Ki=we(()=>{ye();Re();St();At();Ji="hea-kpi-loading-style";Wt=[{card:"kpiCardLinks",val:"kpiTotalLinksVal",trend:"kpiTotalLinksTrend"},{card:"kpiCardClicks",val:"kpiTotalClicksVal",trend:"kpiTotalClicksTrend"},{card:"kpiCardVisitors",val:"kpiUniqueVisitorsVal",trend:"kpiUniqueVisitorsTrend"},{card:"kpiCardTopPerformer",val:"kpiTopPerformerVal",trend:"kpiTopPerformerTrend"}]});function Pt(e,t){let i=window.location.origin,n=Le(),o=t||(n.length===0?"empty":"list");function s(){if(o==="empty"){e.innerHTML=`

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
              View All Codes (${n.length})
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

      `,a("#btnLaunchQrForm").onclick=()=>{o="create",s()};let g=a("#btnViewAllQr");g&&(g.onclick=()=>{o="list",s()});return}if(o==="create"){e.innerHTML=`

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

      `,setTimeout(()=>{let g=a("#qrCreatePreviewCanvas");g&&typeof window.drawQR=="function"&&window.drawQR(g,window.location.origin,"#00d2ff","#ffffff",180)},30),a("#btnBackToQrList").onclick=()=>{o="list",s()},a("#btnCancelQrCreate").onclick=()=>{o="list",s()},a("#btnDesignYourCode").onclick=async()=>{let g=typeof window.canCreateLinkOrQr=="function"?window.canCreateLinkOrQr():{allowed:!0};if(!g.allowed){window.appShell.toast(g.message),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro");return}let x=et(a("#qrInputDest").value),I=a("#qrInputTitle").value.trim()||"Custom QR Code";if(!x){alert("Please enter destination URL");return}let z=De(6),C=`${i}/${z}`,D=oe();if(!D){window.appShell.toast("Please log in to create QR codes");return}let q={id:"lnk_"+Date.now(),title:I,dest:x,slug:z,url:C,realShort:C,tag:"QR Campaign",createdAt:"Just now",clicks:0,scans:0,qr:!0};try{let B={"Content-Type":"application/json",Authorization:"Bearer "+D},H=await fetch("/api/links",{method:"POST",headers:B,body:JSON.stringify({dest:x,slug:z,title:I,tag:"QR Campaign",qr:!0,realShort:C})}),u=await H.json().catch(()=>({}));if(!H.ok){window.appShell.toast(u.error||"Failed to create QR code"),_e(u);return}u&&u.link&&(q=Ze(u.link));let L=await fetch("/api/qrs",{method:"POST",headers:B,body:JSON.stringify({title:I,dest:x,color:k.appUser&&k.appUser.selectedQrColor||"#0070f3"})}),m=await L.json().catch(()=>({}));if(!L.ok){let T=u.link&&u.link.slug||z;await fetch("/api/links/"+encodeURIComponent(T),{method:"DELETE",headers:{Authorization:"Bearer "+D}}).catch(()=>{}),window.appShell.toast(m.error||"Failed to create QR code"),_e(m);return}m&&m.qr&&(m.qr._id||m.qr.id)&&(q.qrId=m.qr._id||m.qr.id,q.id=q.qrId)}catch(B){window.appShell.toast(B.message||"Unable to reach server");return}k.cachedLinks.unshift(q),typeof window.recordFreeCreation=="function"&&window.recordFreeCreation(),window.appShell.toast("QR Code created! Welcome to the Studio."),ne("qr-detail",q.id)};return}e.innerHTML=`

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

          <span class="qr-count-pill">${n.length} total code${n.length===1?"":"s"}</span>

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

        ${(()=>{let g=window.location.origin;return n.map((x,I)=>{let C=(x.realShort&&x.realShort!==x.dest&&x.realShort.length<60?x.realShort:`${g}/${x.slug||"lnk"}`).replace(/^https?:\/\//,"");return`
            <div class="qr-card-item" data-created="${x.createdAt||""}" data-scans="${x.scans||0}">
              <div class="qr-card-left">
                <div class="qr-framed-thumbnail" style="cursor:pointer;" onclick="window.appShell.navigate('qr-detail', '${x.id}')">
                  <canvas id="qrCardCanvas_${I}" width="160" height="160"></canvas>
                  <div class="qr-thumb-label">SCAN ME</div>
                </div>
                <div class="qr-details" style="min-width:0;flex:1;">
                  <span style="background:rgba(0,112,243,0.08);color:#0070f3;font-weight:700;font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid rgba(0,112,243,0.18);"><i class="hi hi-globe" aria-hidden="true"></i> ${E(x.tag||"Website")}</span>
                  <h4 style="cursor:pointer;color:#0070f3 !important;margin:6px 0 4px;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;" onclick="window.appShell.navigate('qr-detail', '${E(x.id)}')">${E(x.title)}</h4>
                  <div class="qr-dest-text" title="${E(x.dest)}">\u21B3 ${E(x.dest)}</div>
                  <div class="qr-meta-row">
                    <span><i class="hi hi-qr" aria-hidden="true"></i> ${x.scans||0} scans</span>
                    <span><i class="hi hi-calendar" aria-hidden="true"></i> ${x.createdAt}</span>
                    <span title="${C}"><i class="hi hi-link" aria-hidden="true"></i> ${C}</span>
                    <span><i class="hi hi-tag" aria-hidden="true"></i> No tags</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;color:#64748b;">
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Edit & Customize" onclick="window.appShell.navigate('qr-detail', '${x.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Download" onclick="window.appShell.downloadQrPNG('${x.slug}', ${I})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0070f3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></button>
                <button type="button" class="topbar-icon-btn" style="color:#0070f3;background:rgba(0,112,243,0.08);border:1px solid rgba(0,112,243,0.2);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Stats" onclick="window.appShell.navigate('analytics')"><img src="/images/overview-3d.png" alt="Stats" width="16" height="16" style="width:16px;height:16px;object-fit:contain;" /></button>
                <button type="button" class="topbar-icon-btn" style="color:#ef4444;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:6px 8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;" title="Delete QR" aria-label="Delete QR" onclick="window.appShell.deleteQr('${x.qrId||x.id||""}', '${x.slug||""}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </div>
            `}).join("")})()}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">

        \u2014 You've reached the end of your QR codes \u2014

      </div>

    `,a("#btnNewQrHero").onclick=()=>{o="create",s()};let r=a("#qrSearchInput"),l=a("#btnQrDateFilter"),c=a("#btnQrExtraFilter"),v=0,p=0,y=()=>{let g=(r?r.value:"").toLowerCase(),x=Date.now();Z(".qr-card-item").forEach(I=>{let z=!g||I.textContent.toLowerCase().includes(g),C=!0;if(v>0){let B=Date.parse(I.dataset.created||"");isNaN(B)||(C=x-B<=v*864e5)}let D=!0,q=parseInt(I.dataset.scans||"0",10)||0;p===1&&(D=q>0),p===2&&(D=q===0),I.style.display=z&&C&&D?"flex":"none"})};if(r&&(r.oninput=y),l){let g=[0,1,7,30],x={0:"Filter by created date",1:"Date: Last 24h",7:"Date: Last 7 days",30:"Date: Last 30 days"};l.onclick=()=>{v=g[(g.indexOf(v)+1)%g.length];let I=l.querySelector("span");I&&(I.textContent=x[v]),l.style.borderColor=v>0?"#0070f3":"",l.style.color=v>0?"#0070f3":"",y()}}if(c){let g=["Add filters","Filter: Has scans","Filter: 0 scans"];c.onclick=()=>{p=(p+1)%3;let x=c.querySelector("span");x&&(x.textContent=g[p]),c.style.borderColor=p>0?"#0070f3":"",c.style.color=p>0?"#0070f3":"",y()}}let f=a("#btnQrToolbarHide");if(f){let g=!1;f.onclick=()=>{g=!g,f.classList.toggle("is-active",g),p=g?1:0,y(),w(g?"Hiding QR codes with 0 scans":"Showing all active QR codes")}}let b=a("#btnQrToolbarTag");if(b){let g=["","website","marketing","qr campaign","social"],x=0;b.onclick=()=>{x=(x+1)%g.length;let I=g[x];b.classList.toggle("is-active",!!I);let z=b.querySelector("span");z&&(z.textContent=I?`Tag: ${I[0].toUpperCase()+I.slice(1)}`:"Tag"),r&&(r.value=I,y())}}setTimeout(()=>{n.forEach((g,x)=>{let I=a(`#qrCardCanvas_${x}`);I&&typeof window.drawQR=="function"&&window.drawQR(I,Zi(g,i),k.appUser.selectedQrColor||"#ff007f","#ffffff",160)})},50)}s()}function Xi(e,t){let i=window.location.origin;k.activeQrId=t||"";let n=Le(),o=n.find(s=>s.id===k.activeQrId||s.qrId===k.activeQrId||s.slug===k.activeQrId)||(t?null:n[0]);if(!o){ne("qr",t?void 0:"create");return}e.innerHTML=`

    <!-- Header row matching Screenshot 12.02.39 AM 2 -->

    <div class="qr-detail-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">

      <div class="qr-detail-title-grp" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto;">

        <button class="sso-btn" style="width:auto;padding:6px 12px;font-size:14px;flex-shrink:0;" onclick="window.appShell.navigate('qr')">\u2190</button>

        <h2 style="font-size:22px;font-weight:800;color:#0070f3;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${E(o.title)}</h2>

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

          <div style="color:#0070f3;font-size:13px;word-break:break-all;">\u21B3 ${E(o.dest)}</div>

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

          <div style="color:#64748b;font-size:13px;"><i class="hi hi-tag" aria-hidden="true"></i> ${E(o.tag||"No tags")}</div>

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

          ${["#ff007f","#0070f3","#10b981","#0b132b","#ff9900"].map(s=>`

            <button class="color-dot" style="width:20px;height:20px;border-radius:50%;background:${s};border:2px solid ${k.appUser.selectedQrColor===s?"#0070f3":"transparent"};cursor:pointer;" onclick="window.appShell.changeQrColor('${s}')"></button>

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

          <h3 style="font-size:18px;font-weight:700;color:#0070f3;margin:0 0 4px;word-break:break-word;">Code analytics \u2014 ${E(String(o.dest||"").slice(0,45))}...</h3>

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

  `,setTimeout(()=>{let s=a("#qrDetailCanvas");s&&typeof window.drawQR=="function"&&(ui=Zi(o,i),window.drawQR(s,ui,k.appUser.selectedQrColor||"#ff007f","#ffffff",200))},50)}function Zi(e,t){let n=(e.realShort&&e.realShort!==e.dest?e.realShort:"")||(e.slug?`${t}/${e.slug}`:"");return n&&/^https?:\/\//i.test(n)?n+(n.includes("?")?"&":"?")+"qr=1":e.dest||e.url||t}function ea(e){k.appUser.selectedQrColor=e;let t=a("#qrDetailCanvas");t&&typeof window.drawQR=="function"&&window.drawQR(t,ui||window.location.origin,e,"#ffffff",200),w(`QR code color updated to ${e}`)}function fi(e,t){let i=(typeof t=="number"?a(`#qrCardCanvas_${t}`):null)||a("#qrDetailCanvas")||a("#qrCardCanvas_0")||a("#qrScanMeCanvas");if(i){let n=document.createElement("a");n.href=i.toDataURL("image/png"),n.download=`healink-qr-${e||"code"}.png`,n.click(),w("Downloaded high-resolution SCAN ME QR code (PNG)!")}else w("Downloaded high-resolution SCAN ME QR code (PNG)!")}function ta(e){let t=a("#qrDetailCanvas")||a("#qrCardCanvas_0")||a("#qrScanMeCanvas");if(!t){w("Downloaded QR vector SVG!");return}try{let i=t.width||200,n=t.height||200,r=t.getContext("2d").getImageData(0,0,i,n).data,l="",c=Math.max(1,Math.floor(i/35));for(let b=0;b<n;b+=c)for(let g=0;g<i;g+=c){let x=(b*i+g)*4,I=r[x],z=r[x+1],C=r[x+2];if(r[x+3]>100&&(I<240||z<240||C<240)){let q="#"+(16777216+(I<<16)+(z<<8)+C).toString(16).slice(1);l+=`<rect x="${g}" y="${b}" width="${c}" height="${c}" fill="${q}"/>
`}}let v=`<?xml version="1.0" encoding="utf-8"?>

<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${i}" height="${n}" viewBox="0 0 ${i} ${n}">

<rect width="100%" height="100%" fill="#ffffff" rx="12"/>

${l}

</svg>`,p=new Blob([v],{type:"image/svg+xml;charset=utf-8"}),y=URL.createObjectURL(p),f=document.createElement("a");f.href=y,f.download=`healink-qr-${e||"vector"}.svg`,document.body.appendChild(f),f.click(),document.body.removeChild(f),URL.revokeObjectURL(y),w("Downloaded print-ready Vector QR Code (SVG)!")}catch{fi(e)}}var ui,Yt=we(()=>{ye();Re();At();St();ui=""});var gi=oi((ds,aa)=>{"use strict";var ia={edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',click:'<path d="M9 9l5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5.1M5.1 8 2.2 7.2M14 4.1 12 6.2M6.2 12l-2.1 2"/>',pin:'<path d="M12 17v5"/><path d="M9 10.76V6h6v4.76a2 2 0 0 0 .55 1.38L18 15H6l2.45-2.86A2 2 0 0 0 9 10.76z"/><path d="M8 6h8"/>',up:'<polyline points="18 15 12 9 6 15"/>',down:'<polyline points="6 9 12 15 18 9"/>',grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',check:'<polyline points="20 6 9 17 4 12"/>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',xCircle:'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',back:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/>',tablet:'<rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/>',monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',alert:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',warning:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',chart:'<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',trending:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',crown:'<path d="M2 18h20"/><path d="M3 18 2 7l5.5 4L12 4l4.5 7L22 7l-1 11z"/>',sparkles:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.26A7 7 0 0 0 12 2z"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',brain:'<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a3 3 0 0 0-3 3v1a3 3 0 0 0 0 6v1a3 3 0 0 0 3 3h.5A2.5 2.5 0 0 0 12 21V4.5A2.5 2.5 0 0 0 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3h-.5A2.5 2.5 0 0 1 12 21"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',hourglass:'<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',sprout:'<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c0-3.5-2.5-6-7-6 0 4 2.5 6 7 6z"/><path d="M12 10c0-3 2-5.5 6-5.5 0 3.5-2 5.5-6 5.5z"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',flask:'<path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/>',menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',tag:'<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',shuffle:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',vector:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.59 7.59"/><circle cx="11" cy="11" r="2"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',card:'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',thumbsUp:'<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',thumbsDown:'<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',github:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',puzzle:'<path d="M19.44 13.1A2 2 0 1 0 20 9.5h-1V6a1 1 0 0 0-1-1h-3.5v-.5a2 2 0 1 0-4 0V5H7a1 1 0 0 0-1 1v3.5h.5a2 2 0 1 1 0 4H6V17a1 1 0 0 0 1 1h3.5v-.5a2 2 0 1 1 4 0v.5H18a1 1 0 0 0 1-1v-3.5h.44z"/>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',gamepad:'<line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',notebook:'<path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M16 2v20"/>',smartphoneAdd:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'};function yn(e,t=16,i=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;vertical-align:middle;${i}">${ia[e]||""}</svg>`}function vn(e,t=8){return`<span aria-hidden="true" style="display:inline-block;width:${t}px;height:${t}px;border-radius:50%;background:${e};vertical-align:middle;flex-shrink:0;"></span>`}function xn(e,t=32){return`<img src="/images/${e}" alt="" width="${t}" height="${t}" style="width:${t}px;height:${t}px;object-fit:contain;flex-shrink:0;vertical-align:middle;" />`}aa.exports={ico:yn,dot:vn,img3d:xn,ICON_PATHS:ia}});var vi=oi((ps,ma)=>{"use strict";var wn=gi(),sa=["link","social","header","text","image","youtube"],ra=["pill","rounded","square","outline","shadow"],la=50,kn=400*1024,ft={jakarta:{label:"Plus Jakarta Sans",family:"'Plus Jakarta Sans', system-ui, sans-serif",google:"Plus+Jakarta+Sans:wght@400;600;700;800"},inter:{label:"Inter",family:"'Inter', system-ui, sans-serif",google:"Inter:wght@400;600;700;800"},poppins:{label:"Poppins",family:"'Poppins', system-ui, sans-serif",google:"Poppins:wght@400;600;700;800"},playfair:{label:"Playfair Display",family:"'Playfair Display', Georgia, serif",google:"Playfair+Display:wght@400;600;700;800"},mono:{label:"Space Mono",family:"'Space Mono', ui-monospace, monospace",google:"Space+Mono:wght@400;700"}},$e={templateId:null,bgColor:"#030712",textColor:"#f8fafc",accent:"#38bdf8",btnBg:"#0d172e",btnColor:"#ffffff",btnStyle:"rounded",font:"jakarta"},mi={instagram:{label:"Instagram",placeholder:"https://instagram.com/yourname"},tiktok:{label:"TikTok",placeholder:"https://tiktok.com/@yourname"},youtube:{label:"YouTube",placeholder:"https://youtube.com/@yourchannel"},x:{label:"X (Twitter)",placeholder:"https://x.com/yourname"},facebook:{label:"Facebook",placeholder:"https://facebook.com/yourpage"},linkedin:{label:"LinkedIn",placeholder:"https://linkedin.com/in/yourname"},whatsapp:{label:"WhatsApp",placeholder:"https://wa.me/923001234567"},telegram:{label:"Telegram",placeholder:"https://t.me/yourname"},spotify:{label:"Spotify",placeholder:"https://open.spotify.com/artist/\u2026"},github:{label:"GitHub",placeholder:"https://github.com/yourname"},pinterest:{label:"Pinterest",placeholder:"https://pinterest.com/yourname"},mail:{label:"Email",placeholder:"mailto:you@example.com"},website:{label:"Website",placeholder:"https://example.com"}};function pe(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ye(e,t){return e==null?"":String(e).trim().slice(0,t)}function Mt(e,t){let i=String(e||"").trim();return/^#[0-9a-fA-F]{6}$/.test(i)||/^#[0-9a-fA-F]{3}$/.test(i)?i.toLowerCase():t}function It(e,{allowMailTel:t=!1}={}){let i=Ye(e,2048);if(!i)return"";if(t&&/^(mailto:|tel:)/i.test(i))return/^(mailto:|tel:)[^\s<>"']+$/i.test(i)?i:"";if(!/^https?:\/\//i.test(i))if(/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(i))i="https://"+i;else return"";return/^https?:\/\/[^\s<>"']+$/i.test(i)?i:""}function bi(e){let t=String(e||"").trim();return t?/^\/templates\/[a-z0-9_-]+\/[a-z0-9_-]+\.(svg|png|jpe?g|webp)$/i.test(t)?t:/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(t)?t.length<=kn?t:"":It(t):""}function Ee(){return(Date.now().toString(36)+Math.random().toString(36).slice(2,8)).slice(-12)}function Sn(e){return String(e||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,16)||Ee()}function ca(e){let t=String(e||""),i=t.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)||t.match(/[?&]v=([a-zA-Z0-9_-]{11})/)||t.match(/youtube\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);return i?i[1]:""}function yi(e){let t=e&&typeof e=="object"?e:{};return{templateId:t.templateId&&Ye(t.templateId,60).replace(/[^a-zA-Z0-9_-]/g,"")||null,bgColor:Mt(t.bgColor,$e.bgColor),textColor:Mt(t.textColor,$e.textColor),accent:Mt(t.accent,$e.accent),btnBg:Mt(t.btnBg,$e.btnBg),btnColor:Mt(t.btnColor,$e.btnColor),btnStyle:ra.includes(t.btnStyle)?t.btnStyle:$e.btnStyle,font:Object.prototype.hasOwnProperty.call(ft,t.font)?t.font:$e.font}}function da(e){if(!e||typeof e!="object"||!sa.includes(e.type))return null;let t={id:Sn(e.id),type:e.type,pinned:!!e.pinned};switch(e.type){case"link":return{...t,label:Ye(e.label,100),url:It(e.url,{allowMailTel:!0})};case"social":{let i=(Array.isArray(e.items)?e.items:[]).filter(n=>n&&Object.prototype.hasOwnProperty.call(mi,n.network)).slice(0,12).map(n=>({network:n.network,url:It(n.url,{allowMailTel:!0})}));return{...t,items:i}}case"header":return{...t,text:Ye(e.text,80)};case"text":return{...t,text:Ye(e.text,1e3)};case"image":return{...t,src:bi(e.src),url:It(e.url),alt:Ye(e.alt,140)};case"youtube":return{...t,url:It(e.url)};default:return null}}function Ne(e){let t=e&&typeof e=="object"?e:{},i=new Set,n=(Array.isArray(t.blocks)?t.blocks:[]).map(da).filter(Boolean).filter(o=>(i.has(o.id)&&(o.id=Ee()),i.add(o.id),!0)).slice(0,la);return{title:Ye(t.title,100),tagline:Ye(t.tagline,250),avatar:bi(t.avatar),cover:bi(t.cover),blocks:n,design:yi(t.design)}}function Cn(e){let t=e||{},i=Array.isArray(t.blocks)&&t.blocks.length?t.blocks:(Array.isArray(t.links)?t.links:[]).map((n,o)=>({id:`legacy${o}`,type:"link",label:n&&(n.label||n.url),url:n&&n.url}));return Ne({title:t.title,tagline:t.tagline,avatar:t.avatar,cover:t.cover,blocks:i,design:t.design||$e})}var pa={grand_hotel:{header:"Stay with us",promoAlt:"Infinity pool at sunset",text:"Seaside suites, a rooftop pool and a full spa \u2014 five minutes from the beach."},hearth_home:{header:"New collection",promoAlt:"Living room with the Hearth armchair",text:"Handmade furniture and decor for warm, calm spaces. Free delivery on orders over $150."},the_brew:{header:"This season",promoAlt:"Orange cold brew over ice",text:"Small-batch roasts, cold brew on tap and fresh pastries every morning."},cyberpulse_music:{header:"Out now",promoAlt:"Echoes EP on vinyl",text:"The new EP \u201CEchoes\u201D \u2014 six tracks of late-night synthwave. Out everywhere now."},glow_skincare:{header:"Bestseller",promoAlt:"Glow vitamin C serum",text:"Clean, botanical formulas \u2014 dermatologist tested and cruelty-free."},devforge_hub:{header:"How it works",promoAlt:"DevForge build pipeline",text:"Ship from your terminal in seconds. Open source and MIT licensed."},fitapex_coach:{header:"Your progress",promoAlt:"Weekly training goals",text:"12-week programs with weekly check-ins, custom macros and form reviews."},atelier_bistro:{header:"Signature cocktails",promoAlt:"Blood orange negroni",text:"Seasonal tasting menu Tuesday to Sunday from 6 pm. Walk-ins welcome at the bar."},aura_photography:{header:"Latest stories",promoAlt:"Recent wedding portraits",text:"Now booking 2026\u201327 weddings and portrait sessions worldwide."},nexus_web3:{header:"Fund performance",promoAlt:"Portfolio growth chart",text:"Research-driven investments in open, decentralized AI infrastructure."},elena_books:{header:"The Silent Isle trilogy",promoAlt:"The Silent Isle book series",text:"Book three arrives this autumn. Pre-order now for a signed copy."},nova_agency:{header:"Selected work",promoAlt:"3D brand identity showcase",text:"We design 3D brand worlds and digital products for ambitious teams."}};function Jt(e,t){let i=String(e||"").match(/#[0-9a-fA-F]{6}/);return i?i[0]:t}function na(e){return String(e||"").replace(/[↗→]/g,"").trim()}function $n(e,t){if(!e)return Ne({title:t?t.replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase()):"My Page",tagline:"Welcome to my page",blocks:[{id:Ee(),type:"link",label:"My website",url:""},{id:Ee(),type:"social",items:[{network:"instagram",url:""}]}],design:{...$e,bgColor:"#ffffff",textColor:"#0b132b",accent:"#0070f3",btnBg:"#0070f3",btnColor:"#ffffff",btnStyle:"pill"}});let i=Array.isArray(e.socials)?e.socials:[],n=String(e.id||"").replace(/[^a-z0-9_-]/gi,""),o=pa[n],s=r=>o?`/templates/${n}/${r}.svg`:"";return Ne({title:e.title,tagline:e.tagline,cover:s("cover"),avatar:s("logo"),blocks:[i.length?{id:Ee(),type:"social",items:i.map(r=>({network:r==="globe"?"website":r,url:""}))}:null,e.btn1Text?{id:Ee(),type:"link",label:na(e.btn1Text),url:e.btn1Url}:null,e.btn2Text?{id:Ee(),type:"link",label:na(e.btn2Text),url:e.btn2Url}:null,o?{id:Ee(),type:"header",text:o.header}:null,o?{id:Ee(),type:"image",src:s("promo"),url:"",alt:o.promoAlt}:null,o?{id:Ee(),type:"text",text:o.text}:null].filter(Boolean),design:{templateId:e.id,bgColor:Jt(e.bgColor,$e.bgColor),textColor:e.textColor||"#ffffff",accent:Jt(e.accent,$e.accent),btnBg:Jt(e.btnBg,$e.btnBg),btnColor:Jt(e.btnColor,"#ffffff"),btnStyle:/0 4px 0 /.test(e.btnShadow||"")?"shadow":"pill",font:"jakarta"}})}function ha(e){let t=Array.isArray(e)?e:[];return[...t.filter(i=>i.pinned),...t.filter(i=>!i.pinned)]}function Ln(e,t){return JSON.stringify(Ne(e))===JSON.stringify(Ne(t))}function ua(e,t){let i=pe(t||"currentColor");switch(e){case"instagram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;case"mail":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;case"youtube":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${i}"/></svg>`;case"x":return`<svg width="18" height="18" viewBox="0 0 24 24" fill="${i}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;case"facebook":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>`;case"whatsapp":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48zm8.06-17.54A11.32 11.32 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z"/></svg>`;case"spotify":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;case"tiktok":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;case"github":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;case"linkedin":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;case"pinterest":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>`;case"telegram":return`<svg width="20" height="20" viewBox="0 0 24 24" fill="${i}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;default:return`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${i}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`}}function oa(e){let t=String(e||"").replace("#",""),i=t.length===3?t.split("").map(r=>r+r).join(""):t;if(i.length!==6)return!1;let n=parseInt(i.slice(0,2),16),o=parseInt(i.slice(2,4),16),s=parseInt(i.slice(4,6),16);return(n*299+o*587+s*114)/1e3>150}function fa(e){return`https://fonts.googleapis.com/css2?family=${(ft[e]||ft.jakarta).google}&display=swap`}function ga(e){let t=yi(e),i=ft[t.font]||ft.jakarta,n={pill:"999px",rounded:"14px",square:"4px",outline:"999px",shadow:"12px"}[t.btnStyle],o=t.btnStyle==="outline",s=o?"transparent":t.btnBg,r=o?t.textColor:t.btnColor,l=o?`2px solid ${t.textColor}`:"1px solid rgba(127,127,127,0.18)",c=t.btnStyle==="shadow"?`0 4px 0 ${t.accent}`:"0 4px 14px rgba(0,0,0,0.12)",v=oa(t.bgColor)?"rgba(15,23,42,0.62)":"rgba(248,250,252,0.68)";return`
.hb-page{--hb-bg:${t.bgColor};--hb-text:${t.textColor};--hb-accent:${t.accent};background:${t.bgColor};color:${t.textColor};font-family:${i.family};min-height:100%;box-sizing:border-box;padding:40px 18px 28px;text-align:center;-webkit-font-smoothing:antialiased}
.hb-page *{box-sizing:border-box}
.hb-wrap{max-width:520px;margin:0 auto}
.hb-cover{margin:-22px -4px 0;border-radius:22px;overflow:hidden;aspect-ratio:12/5;background:rgba(127,127,127,.15)}
.hb-cover img{display:block;width:100%;height:100%;object-fit:cover}
.hb-has-cover .hb-avatar,.hb-has-cover .hb-avatar-fallback{position:relative;margin-top:-52px;border:4px solid ${t.bgColor};box-shadow:0 6px 18px rgba(0,0,0,.18)}
.hb-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;border:3px solid ${t.accent}}
.hb-avatar-fallback{width:96px;height:96px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;font-size:32px;font-weight:800;background:${t.accent};color:${oa(t.accent)?"#0b132b":"#ffffff"}}
.hb-title{font-size:24px;font-weight:800;letter-spacing:-0.4px;margin:0 0 6px;line-height:1.25;word-wrap:break-word}
.hb-tagline{font-size:14.5px;line-height:1.55;margin:0 0 24px;color:${v};word-wrap:break-word}
.hb-blocks{display:flex;flex-direction:column;gap:14px}
.hb-btn{display:block;width:100%;padding:16px 20px;border-radius:${n};background:${s};color:${r};border:${l};box-shadow:${c};text-decoration:none;font-weight:700;font-size:15px;line-height:1.3;transition:transform .15s ease,opacity .15s ease;word-wrap:break-word}
.hb-btn:hover{transform:translateY(-2px);opacity:.94}
.hb-btn.hb-empty{opacity:.45;border-style:dashed}
.hb-social{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding:2px 0}
.hb-social a,.hb-social span{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;color:${t.textColor};text-decoration:none;transition:transform .15s ease}
.hb-social a:hover{transform:scale(1.1)}
.hb-social .hb-empty{opacity:.35}
.hb-header{font-size:13px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:10px 0 0;color:${t.accent}}
.hb-text{font-size:14.5px;line-height:1.6;margin:0;color:${v};white-space:normal;word-wrap:break-word}
.hb-image{display:block;width:100%;border-radius:16px;overflow:hidden}
.hb-image img{display:block;width:100%;height:auto}
.hb-video{position:relative;width:100%;padding-top:56.25%;border-radius:16px;overflow:hidden;background:#000}
.hb-video iframe,.hb-video img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.hb-video .hb-play{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.hb-placeholder{padding:14px;border:1.5px dashed rgba(127,127,127,.45);border-radius:14px;font-size:13px;color:${v}}
.hb-brand{margin-top:34px;font-size:12px;color:${v}}
.hb-brand a{color:${t.accent};text-decoration:none;font-weight:700}
`}function ba(e,t){let i=t||{},n=i.mode==="preview",o=encodeURIComponent(String(i.slug||"")),s=Ne(e),r=s.design,l=(b,g)=>{if(n)return"#";let x=g!==void 0?`?i=${g}`:"";return`/m/${o}/b/${encodeURIComponent(b.id)}${x}`},c=b=>n?'onclick="return false"':/^(mailto:|tel:)/i.test(b)?"":'target="_blank" rel="noopener noreferrer"',v=ha(s.blocks).map(b=>{switch(b.type){case"link":return b.url?`<a class="hb-btn" href="${pe(l(b))}" ${c(b.url)}>${pe(b.label||b.url)}</a>`:n?`<span class="hb-btn hb-empty">${pe(b.label||"New link")}</span>`:"";case"social":{let g=b.items.map((x,I)=>{let z=pe((mi[x.network]||{}).label||x.network),C=ua(x.network,r.textColor);return x.url?`<a href="${pe(l(b,I))}" ${c(x.url)} title="${z}" aria-label="${z}">${C}</a>`:n?`<span class="hb-empty" title="${z}">${C}</span>`:""}).join("");return g?`<div class="hb-social">${g}</div>`:""}case"header":return b.text?`<h2 class="hb-header">${pe(b.text)}</h2>`:n?'<div class="hb-placeholder">Header</div>':"";case"text":return b.text?`<p class="hb-text">${pe(b.text).replace(/\n/g,"<br>")}</p>`:n?'<div class="hb-placeholder">Text</div>':"";case"image":{if(!b.src)return n?'<div class="hb-placeholder">'+wn.ico("image",22)+" Image</div>":"";let g=`<img src="${pe(b.src)}" alt="${pe(b.alt)}" loading="lazy">`;return b.url&&!n?`<a class="hb-image" href="${pe(l(b))}" ${c(b.url)}>${g}</a>`:`<div class="hb-image">${g}</div>`}case"youtube":{let g=ca(b.url);return g?n?`<div class="hb-video"><img src="https://i.ytimg.com/vi/${g}/hqdefault.jpg" alt=""><span class="hb-play">\u25B6</span></div>`:`<div class="hb-video"><iframe src="https://www.youtube-nocookie.com/embed/${g}" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`:n?'<div class="hb-placeholder">\u25B6 YouTube video</div>':""}default:return""}}),p=pe((s.title||"HL").trim().slice(0,2).toUpperCase()),y=s.avatar?`<img class="hb-avatar" src="${pe(s.avatar)}" alt="">`:`<div class="hb-avatar-fallback">${p}</div>`,f=s.cover?`<div class="hb-cover"><img src="${pe(s.cover)}" alt=""></div>`:"";return`<div class="hb-page${s.cover?" hb-has-cover":""}"><div class="hb-wrap">
${f}
${y}
<h1 class="hb-title">${pe(s.title||"My Page")}</h1>
${s.tagline?`<p class="hb-tagline">${pe(s.tagline)}</p>`:'<div style="height:18px"></div>'}
<div class="hb-blocks">${v.filter(Boolean).join(`
`)}</div>
<div class="hb-brand">Powered by <a href="/" ${n?'onclick="return false"':""}>HEA Link</a></div>
</div></div>`}function Tn(e,{slug:t}={}){let i=Ne(e),n=pe(i.title||"HEA Link Bio"),o=pe(i.tagline||"Links, socials and more \u2014 powered by HEA Link");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${n}</title>
<meta name="description" content="${o}">
<meta property="og:title" content="${n}">
<meta property="og:description" content="${o}">
${i.avatar&&/^https?:/i.test(i.avatar)?`<meta property="og:image" content="${pe(i.avatar)}">`:""}
<meta name="theme-color" content="${pe(i.design.bgColor)}">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${pe(fa(i.design.font))}" rel="stylesheet">
<style>html,body{margin:0;padding:0;min-height:100%;background:${pe(i.design.bgColor)}}${ga(i.design)}</style>
</head>
<body>
${ba(i,{mode:"public",slug:t})}
</body>
</html>`}function An(e,t,i){let o=Ne(e).blocks.find(s=>s.id===String(t||"").toLowerCase());if(!o)return"";if(o.type==="link"||o.type==="image")return o.url||"";if(o.type==="social"){let s=o.items[parseInt(i,10)||0];return s&&s.url||""}return""}ma.exports={BLOCK_TYPES:sa,BUTTON_STYLES:ra,FONTS:ft,SOCIAL_NETWORKS:mi,DEFAULT_DESIGN:$e,MAX_BLOCKS:la,TEMPLATE_EXTRAS:pa,escapeHtml:pe,newBlockId:Ee,youtubeId:ca,sanitizeContent:Ne,sanitizeBlock:da,sanitizeDesign:yi,legacyToContent:Cn,contentFromTemplate:$n,contentEquals:Ln,orderedBlocks:ha,renderCss:ga,renderBodyHtml:ba,renderPublicPage:Tn,resolveBlockTarget:An,fontStylesheetUrl:fa,socialIconSvg:ua}});var ya,Q,hs,Je,va=we(()=>{ya=si(gi()),{ico:Q,dot:hs,img3d:Je}=ya.default});var xi=we(()=>{va()});async function qe(e,t,i,n){let o=oe();if(!o)throw ve(),new Error("Please log in again.");let s=await fetch(t,{method:e,headers:{"Content-Type":"application/json",Authorization:"Bearer "+o},body:i!==void 0?JSON.stringify(i):void 0,...n||{}});if(s.status===401)throw ve(),new Error("Your session expired. Please log in again.");if(s.status===413)throw new Error("Page is too large. Use smaller images.");let r=await s.json().catch(()=>({}));if(!s.ok){let l=new Error(r.error||"Request failed");throw l.status=s.status,l.data=r,l}return r}function Bn(){if(document.getElementById("hbe-editor-css"))return;let e=document.createElement("style");e.id="hbe-editor-css",e.textContent=Un,document.head.appendChild(e)}function Dn(e){if(!Ut[e]||ka.has(e))return;ka.add(e);let t=document.createElement("link");t.rel="stylesheet",t.href=$a(e),document.head.appendChild(t)}function wi(e){return new Promise((t,i)=>{let n=document.createElement("input");n.type="file",n.accept="image/png,image/jpeg,image/webp,image/gif",n.onchange=()=>{let o=n.files&&n.files[0];if(!o)return t(null);if(o.size>15*1024*1024)return i(new Error("Image is too large (max 15 MB)."));let s=new FileReader;s.onerror=()=>i(new Error("Could not read the image.")),s.onload=()=>{let r=new Image;r.onerror=()=>i(new Error("This file is not a supported image.")),r.onload=()=>{let l=Math.min(1,e/Math.max(r.width,r.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(r.width*l)),c.height=Math.max(1,Math.round(r.height*l)),c.getContext("2d").drawImage(r,0,0,c.width,c.height);let p=c.toDataURL("image/webp",.82);if(/^data:image\/webp/.test(p)||(p=c.toDataURL("image/jpeg",.82)),p.length>380*1024&&(p=c.toDataURL("image/jpeg",.6)),p.length>380*1024)return i(new Error("Image is still too large after resizing. Try a smaller one."));t(p)},r.src=s.result},s.readAsDataURL(o)},n.click()})}function _n(e){let t=zn();switch(e){case"link":return{id:t,type:e,label:"",url:"",pinned:!1};case"social":return{id:t,type:e,items:[{network:"instagram",url:""}],pinned:!1};case"header":return{id:t,type:e,text:"New section",pinned:!1};case"text":return{id:t,type:e,text:"",pinned:!1};case"image":return{id:t,type:e,src:"",url:"",alt:"",pinned:!1};case"youtube":return{id:t,type:e,url:"",pinned:!1};default:return null}}function Sa(e){switch(e.type){case"link":return{main:e.label||"Untitled link",sub:e.url||"Add a URL"};case"social":return{main:"Social icons",sub:(e.items||[]).map(i=>(gt[i.network]||{}).label||i.network).join(", ")||"No icons yet"};case"header":return{main:e.text||"Header",sub:"Header"};case"text":return{main:(e.text||"Text").split(`
`)[0].slice(0,60),sub:"Text"};case"image":return{main:e.alt||"Image",sub:e.src?e.url||"Image":"Upload an image"};case"youtube":return{main:"YouTube video",sub:e.url||"Paste a YouTube link"};default:return{main:e.type,sub:""}}}function ki(e,t){let i=String(e||"").trim();return i?Mn({type:"link",url:i}).url?"":t?"Enter a full link like https://example.com (or mailto: / tel:).":"Enter a full link like https://example.com":""}function Si(){return Ke?Ke.flush():Promise.resolve()}async function La(e,t,i={}){Bn(),Ke&&Ke.dispose();let n=Array.isArray(i.themes)?i.themes:[],o=typeof i.onExit=="function"?i.onExit:()=>{};e.innerHTML='<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:60px 20px;color:#64748b;">Loading your page\u2026</div></div>';let s;try{s=(await qe("GET","/api/bios/"+encodeURIComponent(t))).page}catch(d){e.innerHTML=`<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:50px 20px;">
      <p style="color:#dc2626;font-weight:700;margin:0 0 14px;">${G(d.message||"Could not open this page.")}</p>
      <button class="hbe-btn" id="hbeBackErr">\u2190 Back to Pages</button></div></div>`;let h=e.querySelector("#hbeBackErr");h&&(h.onclick=()=>o());return}let r=JSON.parse(JSON.stringify(s.draft));r.design={...wa,...r.design||{}};let l=s.status,c=!!s.hasUnpublishedChanges,v=s.blockClicks||{},p=s.url||`${window.location.origin}/m/${s.slug}`,y=i.initialTab==="design"?"design":"build",f=i.openBlockId||null,b=null,g=!1,x=Promise.resolve(),I="saved",z=!1,C=!1;e.innerHTML=`
    <div class="hbe" id="hbeRoot">
      <div class="hbe-top">
        <button class="hbe-btn small" id="hbeBack">${Q("back",14)} Pages</button>
        <div class="hbe-grow">
          <span class="hbe-url" title="${G(p)}">${G(p.replace(/^https?:\/\//,""))}</span>
          <div class="hbe-sub"><span id="hbeStatus"></span><span id="hbeSaveState"></span></div>
        </div>
        <button class="hbe-btn small" id="hbeCopy" title="Copy page link">${Q("copy",14)} Copy link</button>
        <a class="hbe-btn small" id="hbeViewLive" href="${G(p)}" target="_blank" rel="noopener">View live ${Q("external",13)}</a>
        <button class="hbe-btn small danger" id="hbeDiscard" title="Throw away unpublished changes">Discard changes</button>
        <button class="hbe-btn primary" id="hbePublish">Publish</button>
      </div>
      <div id="hbeShare"></div>
      <div class="hbe-mobile-toggle">
        <button class="hbe-tab active" data-mview="edit" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${Q("edit",15)} Edit</button>
        <button class="hbe-tab" data-mview="preview" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${Q("phone",15)} Preview</button>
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
    </div>`;let D=e.querySelector("#hbeRoot"),q=d=>D.querySelector(d),B=d=>Array.from(D.querySelectorAll(d));function H(){let d=q("#hbeStatus");l==="draft"?d.innerHTML='<span class="hbe-pill draft">\u25CF Draft \xB7 not published yet</span>':c?d.innerHTML='<span class="hbe-pill changes">\u25CF Live \xB7 unpublished changes</span>':d.innerHTML='<span class="hbe-pill live">\u25CF Live</span>';let h=q("#hbeSaveState");h.innerHTML=I==="saving"?"Saving\u2026":I==="error"?`${Q("alert",13)} Not saved \u2014 will retry`:g?"Unsaved\u2026":`${Q("check",13)} All changes saved`,h.style.color=I==="error"?"#dc2626":"";let A=q("#hbePublish");A.textContent=l==="draft"?"Publish page":"Publish changes",A.disabled=!(l==="draft"||c||g),q("#hbeDiscard").style.display=l==="published"&&(c||g)?"":"none",q("#hbeViewLive").style.display=l==="published"?"":"none",q("#hbeShare").innerHTML=z?`<div class="hbe-share"><b style="display:inline-flex;align-items:center;gap:6px;">${Q("checkCircle",17)} Your page is live!</b><span style="flex:1;min-width:160px;overflow:hidden;text-overflow:ellipsis;">${G(p)}</span>
         <button class="hbe-btn small" data-share="copy">${Q("copy",14)} Copy</button>
         <a class="hbe-btn small" href="${G(p)}" target="_blank" rel="noopener">Open ${Q("external",13)}</a>
         <button class="hbe-btn small" data-share="qr">${Q("qr",14)} QR Code</button>
         <button class="hbe-ibtn" data-share="close" title="Close">${Q("x",15)}</button></div>`:""}let u=950*1024;function L(d){if(!g)return Promise.resolve();if(JSON.stringify(r).length>u)return I="error",H(),w("Your page is too large to save. Remove an image or use smaller images."),Promise.resolve();g=!1,I="saving",H();let h=JSON.parse(JSON.stringify(r));return qe("PUT","/api/bios/"+encodeURIComponent(s.slug)+"/draft",{content:h},d?{keepalive:!0}:void 0).then(A=>{c=!!A.hasUnpublishedChanges,I="saved",C||H()}).catch(A=>{g=!0,I="error",C||(H(),w(A.message||"Could not save your changes"),clearTimeout(b),b=setTimeout(m,4e3))})}function m(d){return clearTimeout(b),b=null,x=x.then(()=>L(d)),x}function T({blocks:d=!1,panel:h=!1}={}){g=!0,z=!1,J(),d&&Fe(),h&&ze(),H(),clearTimeout(b),b=setTimeout(m,700)}function Y(){return g?m():x}let M=()=>{g&&m(!0)};window.addEventListener("beforeunload",M);function j(){C=!0,window.removeEventListener("beforeunload",M),clearTimeout(b),Ke&&Ke.slug===s.slug&&(Ke=null)}Ke={slug:s.slug,flush:()=>Y().then(j),dispose:j};let se=q("#hbeFrame"),ee=null,X="";function J(){if(!ee)return;let d=r.design.font;d!==X&&(X=d,ee.getElementById("hbFont").href=$a(d)),ee.getElementById("hbCss").textContent="html,body{margin:0;padding:0;min-height:100%;background:"+r.design.bgColor+";scrollbar-width:none}body::-webkit-scrollbar{display:none}"+Pn(r.design),ee.getElementById("hbBody").innerHTML=En(r,{mode:"preview",slug:s.slug})}se.addEventListener("load",()=>{ee=se.contentDocument,ee&&(ee.addEventListener("click",d=>{d.target.closest&&d.target.closest("a")&&d.preventDefault()}),X="",J())}),se.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link id="hbFont" rel="stylesheet" href=""><style id="hbCss"></style></head><body><div id="hbBody"></div></body></html>';function ke(d){return r.blocks.find(h=>h.id===d)}function Rt(d){switch(d.type){case"link":{let h=ki(d.url,!0);return`
          <div class="hbe-field"><label>Button text</label><input type="text" maxlength="100" data-k="label" value="${G(d.label)}" placeholder="e.g. Shop my store"></div>
          <div class="hbe-field"><label>Link URL</label><input type="url" data-k="url" value="${G(d.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${G(h)}</div></div>`}case"social":return`
          ${(d.items||[]).map((h,A)=>`
            <div class="hbe-social-row">
              <select data-k="network" data-i="${A}">
                ${Object.keys(gt).map(P=>`<option value="${P}" ${P===h.network?"selected":""}>${G(gt[P].label)}</option>`).join("")}
              </select>
              <input type="url" data-k="itemUrl" data-i="${A}" value="${G(h.url)}" placeholder="${G((gt[h.network]||{}).placeholder||"https://")}">
              <button class="hbe-ibtn del" data-act="removeItem" data-i="${A}" title="Remove">${Q("x",15)}</button>
            </div>`).join("")}
          <button class="hbe-btn small" data-act="addItem" ${(d.items||[]).length>=12?"disabled":""}>+ Add icon</button>`;case"header":return`<div class="hbe-field"><label>Header text</label><input type="text" maxlength="80" data-k="text" value="${G(d.text)}"></div>`;case"text":return`<div class="hbe-field"><label>Text</label><textarea maxlength="1000" data-k="text" placeholder="Tell visitors something about you\u2026">${G(d.text)}</textarea></div>`;case"image":return`
          <div class="hbe-img-row" style="margin-top:12px;">
            ${d.src?`<img src="${G(d.src)}" alt="">`:""}
            <button class="hbe-btn small" data-act="uploadImage">${Q("upload",14)} ${d.src?"Replace image":"Upload image"}</button>
            ${d.src?'<button class="hbe-btn small danger" data-act="removeImage">Remove</button>':""}
          </div>
          <div class="hbe-field"><label>\u2026or image URL</label><input type="url" data-k="src" value="${G(/^data:/.test(d.src)?"":d.src)}" placeholder="https://\u2026/photo.jpg"></div>
          <div class="hbe-field"><label>Link when tapped (optional)</label><input type="url" data-k="url" value="${G(d.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${G(ki(d.url,!1))}</div></div>
          <div class="hbe-field"><label>Description (alt text)</label><input type="text" maxlength="140" data-k="alt" value="${G(d.alt)}" placeholder="What is in the image?"></div>`;case"youtube":{let h=xa(d.url);return`<div class="hbe-field"><label>YouTube link</label><input type="url" data-k="url" value="${G(d.url)}" placeholder="https://youtu.be/\u2026">
          <div class="${h?"hbe-ok":"hbe-warn"}" data-warn="yt">${d.url?h?"Video found \u2713":"This does not look like a YouTube video link.":""}</div></div>`}default:return""}}function dt(d){let h=zt[d.type]||{icon:""},A=Sa(d),P=f===d.id,$=v[d.id];return`
      <div class="hbe-block ${P?"open":""}" data-bid="${G(d.id)}" draggable="true">
        <div class="hbe-block-head" data-act="toggle">
          <span class="hbe-drag" title="Drag to reorder">${Q("grip",16)}</span>
          <span class="hbe-type">${h.icon?Je(h.icon,24):""}</span>
          <div class="hbe-summary" data-summary><span>${G(A.main)}</span><small>${G(A.sub)}</small></div>
          ${$?`<span class="hbe-clicks" title="Clicks on the live page">${$} click${$===1?"":"s"}</span>`:""}
          <button class="hbe-ibtn ${d.pinned?"on":""}" data-act="pin" title="${d.pinned?"Unpin":"Pin to top"}">${Q("pin",16)}</button>
          <button class="hbe-ibtn" data-act="up" title="Move up">${Q("up",16)}</button>
          <button class="hbe-ibtn" data-act="down" title="Move down">${Q("down",16)}</button>
          <button class="hbe-ibtn del" data-act="delete" title="Delete">${Q("trash",16)}</button>
        </div>
        ${P?`<div class="hbe-block-body">${Rt(d)}</div>`:""}
      </div>`}function Fe(){let d=q("#hbeBlocks");d&&(d.innerHTML=r.blocks.length?r.blocks.map(dt).join(""):'<div class="hbe-empty">Nothing here yet. Use <b>+ Add</b> to add links, social icons, images and more.</div>')}function wt(){let d=r.avatar?`<img src="${G(r.avatar)}" alt="">`:`<span style="display:flex;flex-direction:column;align-items:center;gap:3px;">${Q("upload",18)}Logo</span>`;q("#hbePanel").innerHTML=`
      <div class="hbe-section">
        <p class="hbe-h">Profile</p>
        <div class="hbe-cover-edit" data-act="uploadCover" title="Upload a cover image">
          ${r.cover?`<img src="${G(r.cover)}" alt=""><span class="hbe-cover-hint" style="display:inline-flex;align-items:center;gap:6px;">${Q("upload",14)} Change cover</span>`:`<span style="display:inline-flex;align-items:center;gap:8px;">${Je("image-3d.svg",28)} Add a cover image (optional)</span>`}
        </div>
        ${r.cover?'<div style="display:flex;justify-content:flex-end;margin:-2px 0 12px;"><button class="hbe-btn small danger" data-act="removeCover">Remove cover</button></div>':""}
        <div class="hbe-profile">
          <div>
            <div class="hbe-avatar" data-act="uploadAvatar" title="Upload a logo or profile photo">${d}</div>
            ${r.avatar?'<div class="hbe-avatar-actions"><button class="hbe-btn small danger" data-act="removeAvatar">Remove</button></div>':""}
          </div>
          <div style="flex:1;min-width:0;">
            <div class="hbe-field"><label>Title</label><input type="text" maxlength="100" data-p="title" value="${G(r.title)}" placeholder="Your name or brand"></div>
            <div class="hbe-field"><label>Bio</label><textarea maxlength="250" data-p="tagline" placeholder="A short description">${G(r.tagline)}</textarea></div>
          </div>
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Content</p>
        <div class="hbe-add-wrap">
          <button class="hbe-add-btn" data-act="openAdd">${Q("plus",18)} Add content</button>
          <div class="hbe-add-menu" id="hbeAddMenu" hidden>
            ${Object.keys(zt).map(h=>`
              <button data-add="${h}"><span class="ico">${Je(zt[h].icon,30)}</span><span><b>${zt[h].name}</b><small>${zt[h].desc}</small></span></button>`).join("")}
          </div>
        </div>
        <div class="hbe-blocks" id="hbeBlocks"></div>
      </div>`,Fe()}function pt(){let d=r.design,h=($,W)=>`
      <div class="hbe-color"><input type="color" data-d="${$}" value="${G(d[$])}"><span>${W}</span>
        <input type="text" data-dhex="${$}" value="${G(d[$])}" maxlength="7"></div>`,A=$=>`<span class="demo" style="border-radius:${{pill:"99px",rounded:"7px",square:"2px",outline:"99px",shadow:"6px"}[$]};background:${$==="outline"?"transparent":"#0b132b"};border:${$==="outline"?"2px solid #0b132b":"0"};${$==="shadow"?"box-shadow:0 3px 0 #0070f3;":""}"></span>`,P={pill:"Pill",rounded:"Rounded",square:"Square",outline:"Outline",shadow:"Hard shadow"};Object.keys(Ut).forEach(Dn),q("#hbePanel").innerHTML=`
      ${n.length?`
      <div class="hbe-section">
        <p class="hbe-h">Themes</p>
        <div class="hbe-themes">
          ${n.map($=>`
            <button class="hbe-theme ${d.templateId===$.id?"active":""}" data-theme="${G($.id)}">
              <div class="sw" style="background:${G($.bgColor)};"><i style="background:${G($.btnBg)};"></i><i style="background:${G($.accent)};width:40%;"></i></div>
              ${G($.title)}
            </button>`).join("")}
        </div>
      </div>`:""}
      <div class="hbe-section">
        <p class="hbe-h">Colors</p>
        <div class="hbe-colors">
          ${h("bgColor","Background")}
          ${h("textColor","Text")}
          ${h("btnBg","Button")}
          ${h("btnColor","Button text")}
          ${h("accent","Accent")}
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Buttons</p>
        <div class="hbe-options">
          ${In.map($=>`<button class="hbe-opt ${d.btnStyle===$?"active":""}" data-btnstyle="${$}">${A($)}${P[$]}</button>`).join("")}
        </div>
      </div>
      <div class="hbe-section" style="margin-bottom:0;">
        <p class="hbe-h">Font</p>
        <div class="hbe-options">
          ${Object.keys(Ut).map($=>`<button class="hbe-opt ${d.font===$?"active":""}" data-font="${$}" style="font-family:${G(Ut[$].family)};font-size:14px;">Aa<br><small style="font-size:11px;">${G(Ut[$].label)}</small></button>`).join("")}
        </div>
      </div>`}function ze(){B("[data-tab]").forEach(d=>d.classList.toggle("active",d.dataset.tab===y)),y==="design"?pt():wt()}let me=q("#hbePanel");me.addEventListener("input",d=>{let h=d.target;if(h.dataset.p)return r[h.dataset.p]=h.value,T();if(h.dataset.d){r.design[h.dataset.d]=h.value;let R=me.querySelector(`[data-dhex="${h.dataset.d}"]`);return R&&(R.value=h.value),r.design.templateId=null,me.querySelectorAll(".hbe-theme.active").forEach(O=>O.classList.remove("active")),T()}if(h.dataset.dhex){if(/^#[0-9a-fA-F]{6}$/.test(h.value)){r.design[h.dataset.dhex]=h.value.toLowerCase();let R=me.querySelector(`[data-d="${h.dataset.dhex}"]`);R&&(R.value=h.value.toLowerCase()),r.design.templateId=null,T()}return}let A=h.closest("[data-bid]");if(!A||!h.dataset.k)return;let P=ke(A.dataset.bid);if(!P)return;let $=h.dataset.k;$==="itemUrl"?P.items[parseInt(h.dataset.i,10)].url=h.value:$==="network"?P.items[parseInt(h.dataset.i,10)].network=h.value:P[$]=h.value;let W=Sa(P),V=A.querySelector("[data-summary]");V&&(V.innerHTML=`<span>${G(W.main)}</span><small>${G(W.sub)}</small>`);let K=A.querySelector(`[data-warn="${$==="url"?"url":""}"]`);K&&$==="url"&&P.type!=="youtube"&&(K.textContent=ki(P.url,P.type==="link"));let N=A.querySelector('[data-warn="yt"]');if(N&&P.type==="youtube"){let R=xa(P.url);N.className=R?"hbe-ok":"hbe-warn",N.textContent=P.url?R?"Video found \u2713":"This does not look like a YouTube video link.":""}if($==="network"){let R=A.querySelector(`[data-k="itemUrl"][data-i="${h.dataset.i}"]`);R&&(R.placeholder=(gt[h.value]||{}).placeholder||"https://")}return T()}),me.addEventListener("click",async d=>{let h=d.target.closest("[data-add]");if(h){let U=_n(h.dataset.add);if(!U)return;if(r.blocks.length>=50)return w("A page can have at most 50 items.");r.blocks.push(U),f=U.id,q("#hbeAddMenu").hidden=!0,T({blocks:!0});let re=me.querySelector(`[data-bid="${U.id}"]`);if(re){re.scrollIntoView({behavior:"smooth",block:"center"});let le=re.querySelector("input,textarea");le&&setTimeout(()=>le.focus(),250)}return}let A=d.target.closest("[data-theme]");if(A){let U=n.find(re=>re.id===A.dataset.theme);return U?(r.design={...r.design,templateId:U.id,bgColor:U.bgColor,textColor:U.textColor||"#ffffff",accent:U.accent,btnBg:U.btnBg,btnColor:U.btnColor,btnStyle:/0 4px 0 /.test(U.btnShadow||"")?"shadow":r.design.btnStyle},T({panel:!0})):void 0}let P=d.target.closest("[data-btnstyle]");if(P)return r.design.btnStyle=P.dataset.btnstyle,T({panel:!0});let $=d.target.closest("[data-font]");if($)return r.design.font=$.dataset.font,T({panel:!0});let W=d.target.closest("[data-act]");if(!W){let U=q("#hbeAddMenu");U&&!d.target.closest(".hbe-add-wrap")&&(U.hidden=!0);return}let V=W.dataset.act;if(V==="openAdd"){let U=q("#hbeAddMenu");U.hidden=!U.hidden;return}if(V==="uploadAvatar"){try{let U=await wi(400);U&&(r.avatar=U,T({panel:!0}))}catch(U){w(U.message)}return}if(V==="uploadCover"){try{let U=await wi(1200);U&&(r.cover=U,T({panel:!0}))}catch(U){w(U.message)}return}if(V==="removeCover")return r.cover="",T({panel:!0});if(V==="removeAvatar")return r.avatar="",T({panel:!0});let K=W.closest("[data-bid]");if(!K)return;let N=K.dataset.bid,R=r.blocks.findIndex(U=>U.id===N),O=r.blocks[R];if(O)switch(V){case"toggle":if(d.target.closest("button")&&d.target.closest("button")!==W)return;f=f===N?null:N,Fe();return;case"pin":return O.pinned=!O.pinned,w(O.pinned?"Pinned to the top of your page":"Unpinned"),T({blocks:!0});case"up":R>0&&(r.blocks.splice(R-1,0,r.blocks.splice(R,1)[0]),T({blocks:!0}));return;case"down":R<r.blocks.length-1&&(r.blocks.splice(R+1,0,r.blocks.splice(R,1)[0]),T({blocks:!0}));return;case"delete":return confirm("Delete this item from your page?")?(r.blocks.splice(R,1),T({blocks:!0})):void 0;case"addItem":{let U=new Set(O.items.map(le=>le.network)),re=Object.keys(gt).find(le=>!U.has(le))||"website";return O.items.push({network:re,url:""}),T({blocks:!0})}case"removeItem":return O.items.splice(parseInt(W.dataset.i,10),1),T({blocks:!0});case"uploadImage":try{let U=await wi(900);U&&(O.src=U,T({blocks:!0}))}catch(U){w(U.message)}return;case"removeImage":return O.src="",T({blocks:!0});default:}});let S=null;me.addEventListener("dragstart",d=>{let h=d.target.closest&&d.target.closest("[data-bid]");if(!(!h||/INPUT|TEXTAREA|SELECT/.test(d.target.tagName))){S=h.dataset.bid,h.classList.add("dragging"),d.dataTransfer.effectAllowed="move";try{d.dataTransfer.setData("text/plain",S)}catch{}}}),me.addEventListener("dragover",d=>{if(!S)return;let h=d.target.closest("[data-bid]");if(!h||h.dataset.bid===S)return;d.preventDefault();let A=h.getBoundingClientRect(),P=d.clientY>A.top+A.height/2;me.querySelectorAll(".drop-before,.drop-after").forEach($=>$.classList.remove("drop-before","drop-after")),h.classList.add(P?"drop-after":"drop-before")}),me.addEventListener("drop",d=>{if(!S)return;let h=d.target.closest("[data-bid]");if(d.preventDefault(),h&&h.dataset.bid!==S){let A=h.classList.contains("drop-after"),P=r.blocks.findIndex(V=>V.id===S),$=r.blocks.splice(P,1)[0],W=r.blocks.findIndex(V=>V.id===h.dataset.bid);A&&(W+=1),r.blocks.splice(W,0,$),S=null,T({blocks:!0})}}),me.addEventListener("dragend",()=>{S=null,me.querySelectorAll(".dragging,.drop-before,.drop-after").forEach(d=>d.classList.remove("dragging","drop-before","drop-after"))}),B("[data-tab]").forEach(d=>{d.onclick=()=>{y=d.dataset.tab,ze()}}),B("[data-mview]").forEach(d=>{d.onclick=()=>{B("[data-mview]").forEach(h=>h.classList.toggle("active",h===d)),D.classList.toggle("show-preview",d.dataset.mview==="preview")}}),q("#hbeBack").onclick=async()=>{await Y(),j(),o()},q("#hbeCopy").onclick=()=>Te(p),q("#hbeShare").addEventListener("click",d=>{let h=d.target.closest("[data-share]");h&&(h.dataset.share==="copy"&&Te(p),h.dataset.share==="qr"&&window.appShell&&Y().then(()=>{j(),window.appShell.navigate("qr-detail",s.slug)}),h.dataset.share==="close"&&(z=!1,H()))}),q("#hbePublish").onclick=async()=>{let d=q("#hbePublish");d.disabled=!0,d.textContent="Publishing\u2026";try{clearTimeout(b),await x,g=!1;let h=await qe("POST","/api/bios/"+encodeURIComponent(s.slug)+"/publish",{content:r});l="published",c=!1,I="saved",z=!0,h.page&&typeof i.onPublished=="function"&&i.onPublished(h.page),w("Published! Your page is live.")}catch(h){g=!0,w(h.message||"Could not publish your page")}H()},q("#hbeDiscard").onclick=async()=>{if(confirm("Discard all changes since the last publish?"))try{clearTimeout(b),await x,g=!1;let d=await qe("POST","/api/bios/"+encodeURIComponent(s.slug)+"/discard");r=JSON.parse(JSON.stringify(d.page.draft)),r.design={...wa,...r.design||{}},c=!1,f=null,ze(),J(),H(),w("Changes discarded")}catch(d){w(d.message||"Could not discard changes")}},ze(),J(),H()}var Ca,En,Pn,Mn,gt,Ut,In,zn,$a,xa,G,wa,Un,ka,zt,Ke,Ta=we(()=>{Ca=si(vi());ye();xi();({renderBodyHtml:En,renderCss:Pn,sanitizeBlock:Mn,SOCIAL_NETWORKS:gt,FONTS:Ut,BUTTON_STYLES:In,newBlockId:zn,fontStylesheetUrl:$a,youtubeId:xa,escapeHtml:G,DEFAULT_DESIGN:wa}=Ca.default);Un=`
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
`;ka=new Set;zt={link:{icon:"link-3d.png",name:"Link",desc:"A button to any URL"},social:{icon:"team-3d.png",name:"Social icons",desc:"Instagram, TikTok, WhatsApp\u2026"},header:{icon:"heading-3d.svg",name:"Header",desc:"Section title"},text:{icon:"text-3d.svg",name:"Text",desc:"A short paragraph"},image:{icon:"image-3d.svg",name:"Image",desc:"Upload a photo or banner"},youtube:{icon:"media-3d.png",name:"YouTube video",desc:"Embed a video"}};Ke=null});function Ea(e){F.mode==="list"&&Bt(e,"list")}function Bt(e,t,i){t==="edit"&&i?(F.mode="editor",F.slug=String(i)):t?F.mode=t==="catalog"&&!F.slug?"claim":t:i==="create"?(F.mode="claim",F.slug=null,F.goal=""):typeof i=="string"&&i.indexOf("edit:")===0?(F.mode="editor",F.slug=i.slice(5)):F.mode="list";function n(u){if(!u||typeof u!="string")return!1;let L=u.replace("#","").trim();if(L.length<6)return!1;let m=parseInt(L.substring(0,2),16),T=parseInt(L.substring(2,4),16),Y=parseInt(L.substring(4,6),16);return(m*299+T*587+Y*114)/1e3>140}function o(u){return u.textColor&&u.textColor!=="#ffffff"&&u.textColor!=="#fff"?!0:n(u.bgColor)}let s=bt(),r=window.location.origin,l=F.category||"All templates",c=[{id:"grand_hotel",category:"Business & Hospitality",badge:"HOSPITALITY",title:"The Grand Hotel",tagline:"Your new escape awaits",accent:"#c5a059",bgColor:"#161b26",textColor:"#ffffff",cardBg:"#1f2737",btnBg:"#e2d5c3",btnColor:"#181e29",btnShadow:"0 4px 12px rgba(0, 0, 0, 0.3)",btn1Text:"Website",btn1Url:"https://thegrandhotel.example.com",btn2Text:"Book your stay",btn2Url:"https://thegrandhotel.example.com/book",socials:["instagram","mail","youtube"],avatarType:"hotel",cardType:"hotel_sunset",desc:"Dark luxury hospitality aesthetic with champagne gold accents and direct booking actions."},{id:"hearth_home",category:"Retail & Ecommerce",badge:"INTERIOR & DECOR",title:"Hearth & Home",tagline:"Create a space you love",accent:"#0d9488",bgColor:"#f7f4ee",textColor:"#1a202c",cardBg:"#ffffff",btnBg:"#0f766e",btnColor:"#ffffff",btnShadow:"0 4px 0 #094e49",btn1Text:"Shop our website",btn1Url:"https://hearthhome.example.com",btn2Text:"Find a store",btn2Url:"https://hearthhome.example.com/locations",socials:["instagram","mail","x"],avatarType:"hh_monogram",cardType:"armchair",desc:"Warm editorial cream layout with retro-drop shadow buttons and Scandinavian lookbook."},{id:"the_brew",category:"Food & Drink",badge:"CAFE & ROASTERY",title:"The Brew Co.",tagline:"Fresh roasts & seasonal cold brews",accent:"#ea580c",bgColor:"#faf6f0",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#ea580c",btnColor:"#ffffff",btnShadow:"0 4px 0 #9a3412",btn1Text:"New drinks",btn1Url:"https://thebrew.example.com/menu",btn2Text:"Order whole beans",btn2Url:"https://thebrew.example.com/beans",socials:["instagram","mail","tiktok"],avatarType:"brew_badge",cardType:"coffee_bag",desc:"Warm terracotta artisan cafe theme with coffee roast pouch and vibrant menu buttons."},{id:"cyberpulse_music",category:"Creator & Music",badge:"MUSIC & ARTIST",title:"CyberPulse",tagline:"New EP 'Echoes' Streaming Now",accent:"#00c6ff",bgColor:"#060919",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"linear-gradient(135deg, #0070f3, #00c6ff)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(0, 198, 255, 0.4)",btn1Text:"Stream on Spotify \u2197",btn1Url:"https://spotify.com/cyberpulse",btn2Text:"World Tour Tickets \u2197",btn2Url:"https://cyberpulse.live/tour",socials:["spotify","youtube","instagram","x"],avatarType:"cyber_headphones",cardType:"music_player",desc:"High-energy cyber cyan & violet theme for DJs, producers, and electronic artists."},{id:"glow_skincare",category:"Retail & Ecommerce",badge:"BEAUTY & WELLNESS",title:"Glow Beauty Lab",tagline:"Clean botanical skincare formulas",accent:"#f43f5e",bgColor:"#fff5f7",textColor:"#27272a",cardBg:"#ffffff",btnBg:"#f43f5e",btnColor:"#ffffff",btnShadow:"0 4px 12px rgba(244, 63, 94, 0.3)",btn1Text:"Shop Bestseller Serums",btn1Url:"https://glowbeauty.example.com/shop",btn2Text:"Take the 60s Skin Quiz",btn2Url:"https://glowbeauty.example.com/quiz",socials:["instagram","tiktok","mail"],avatarType:"beauty_dropper",cardType:"skincare_bottle",desc:"Soft blush rose aesthetic with botanical serum highlights for beauty and cosmetic brands."},{id:"devforge_hub",category:"Tech & Web3",badge:"DEVELOPER & SAAS",title:"DevForge CLI",tagline:"Lightning-fast cloud developer workflows",accent:"#D4FF24",bgColor:"#080d1a",textColor:"#ffffff",cardBg:"#0f172a",btnBg:"#D4FF24",btnColor:"#050914",btnShadow:"0 4px 18px rgba(212, 255, 36, 0.35)",btn1Text:"GitHub Repository \xB7 18.4k stars",btn1Url:"https://github.com/devforge",btn2Text:"Read the Documentation",btn2Url:"https://docs.devforge.example.com",socials:["github","x","mail"],avatarType:"terminal_code",cardType:"code_terminal",desc:"Dark matrix terminal theme tailored for open-source engineers, SDKs, and dev tools."},{id:"fitapex_coach",category:"Health & Fitness",badge:"FITNESS & TRAINING",title:"FitApex Coaching",tagline:"Elite 1-on-1 strength & nutrition plans",accent:"#10b981",bgColor:"#09101d",textColor:"#ffffff",cardBg:"#131e33",btnBg:"#10b981",btnColor:"#ffffff",btnShadow:"0 4px 14px rgba(16, 185, 129, 0.35)",btn1Text:"Apply for 1-on-1 Coaching",btn1Url:"https://fitapex.example.com/apply",btn2Text:"Download Free Workout Plan",btn2Url:"https://fitapex.example.com/guide",socials:["instagram","youtube","tiktok"],avatarType:"fitness_apex",cardType:"fitness_stats",desc:"High-contrast athletic theme with transformation proof for trainers and fitness creators."},{id:"atelier_bistro",category:"Food & Drink",badge:"FINE DINING",title:"Atelier Bistro & Bar",tagline:"Seasonal gastronomy & craft cocktails",accent:"#fbbf24",bgColor:"#0a0d14",textColor:"#ffffff",cardBg:"#141a29",btnBg:"#fbbf24",btnColor:"#0a0d14",btnShadow:"0 4px 16px rgba(251, 191, 36, 0.35)",btn1Text:"Reserve a Table Online",btn1Url:"https://atelierbistro.example.com/reserve",btn2Text:"View Chef's Tasting Menu",btn2Url:"https://atelierbistro.example.com/menu",socials:["instagram","mail","x"],avatarType:"chef_crest",cardType:"gourmet_dish",desc:"Midnight black & champagne gold palette for luxury restaurants, bistros, and lounges."},{id:"aura_photography",category:"Creator & Music",badge:"PHOTOGRAPHY",title:"Aura Visuals",tagline:"Timeless editorial wedding & portrait stories",accent:"#a855f7",bgColor:"#111216",textColor:"#ffffff",cardBg:"#1a1c23",btnBg:"#f4f4f5",btnColor:"#09090b",btnShadow:"none",btn1Text:"View Portfolio Galleries",btn1Url:"https://auravisuals.example.com/portfolio",btn2Text:"2026 Wedding Date Inquiries",btn2Url:"https://auravisuals.example.com/contact",socials:["instagram","mail","pinterest"],avatarType:"camera_aperture",cardType:"photo_frame",desc:"Monochrome editorial layout highlighting visual storytelling and client inquiries."},{id:"nexus_web3",category:"Tech & Web3",badge:"FINANCE & WEB3",title:"Nexus Capital",tagline:"Investing in decentralized intelligence",accent:"#38bdf8",bgColor:"#050716",textColor:"#ffffff",cardBg:"#0c122b",btnBg:"linear-gradient(135deg, #0ea5e9, #6366f1)",btnColor:"#ffffff",btnShadow:"0 4px 16px rgba(14, 165, 233, 0.4)",btn1Text:"Read Q1 Research Paper",btn1Url:"https://nexuscapital.example.com/research",btn2Text:"Join Governance Community",btn2Url:"https://t.me/nexusweb3",socials:["x","telegram","github"],avatarType:"web3_cube",cardType:"web3_stats",desc:"Futuristic blockchain and DeFi hub layout with live protocol analytics tickers."},{id:"elena_books",category:"Creator & Music",badge:"AUTHOR & PODCAST",title:"Elena Vance Books",tagline:"Bestselling dark fantasy author & podcaster",accent:"#d97706",bgColor:"#fbf9f4",textColor:"#1c1917",cardBg:"#ffffff",btnBg:"#1e293b",btnColor:"#ffffff",btnShadow:"0 4px 0 #0f172a",btn1Text:"Order The Silent Isle",btn1Url:"https://elenavance.example.com/books",btn2Text:"Listen to Writer Podcast",btn2Url:"https://elenavance.example.com/podcast",socials:["instagram","spotify","mail"],avatarType:"quill_book",cardType:"book_jacket",desc:"Warm parchment paper aesthetic designed for authors, poets, journalists, and book clubs."},{id:"nova_agency",category:"Business & Hospitality",badge:"DIGITAL AGENCY",title:"Nova Creative Studio",tagline:"Award-winning 3D branding & digital products",accent:"#8b5cf6",bgColor:"#080c1d",textColor:"#ffffff",cardBg:"#111836",btnBg:"linear-gradient(135deg, #8b5cf6, #06b6d4)",btnColor:"#ffffff",btnShadow:"0 4px 18px rgba(139, 92, 246, 0.4)",btn1Text:"Explore Case Studies",btn1Url:"https://novastudio.example.com/work",btn2Text:"Schedule Discovery Call",btn2Url:"https://novastudio.example.com/contact",socials:["linkedin","x","instagram"],avatarType:"prism_3d",cardType:"agency_showcase",desc:"Ultra-modern glassmorphic agency portfolio with high-contrast gradients and case studies."}],v=["Claim URL","Your goal","Template","Build & publish"];function p(u){return`
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px;">
        ${v.map((L,m)=>`
          <span style="display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font-size:12.5px;font-weight:700;
            background:${m===u?"#0070f3":m<u?"#e0f2fe":"#f1f5f9"};
            color:${m===u?"#ffffff !important":m<u?"#0369a1 !important":"#64748b !important"};
            -webkit-text-fill-color:${m===u?"#ffffff !important":m<u?"#0369a1 !important":"#64748b !important"};">
            <b style="display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;font-size:11px;background:${m===u?"rgba(255,255,255,.25)":"rgba(0,0,0,.06)"};color:${m===u?"#ffffff !important":m<u?"#0369a1 !important":"#64748b !important"};-webkit-text-fill-color:${m===u?"#ffffff !important":m<u?"#0369a1 !important":"#64748b !important"};">${m<u?Q("check",11):m+1}</b>${L}
          </span>`).join("")}
      </div>`}function y(u,L,m){return`
      <div style="display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap;margin:0 0 16px;">
        ${m?`<button class="sso-btn" id="btnFlowBack" style="width:auto;padding:8px 16px;flex-shrink:0;display:inline-flex;align-items:center;gap:6px;">${Q("back",15)}${m.replace(/^←\s*/,"")}</button>`:""}
        <div style="min-width:0;">
          <h2 style="margin:0 0 4px;font-size:22px;color:#0b132b;">${u}</h2>
          <p style="color:#64748b;font-size:14px;margin:0;">${L}</p>
        </div>
      </div>`}function f(){F.mode="list",F.slug=null,F.goal="",F.category=null,H()}function b(u,L={}){F.mode="editor",F.slug=u,La(e,u,{themes:c,...L,onExit:()=>{f(),Promise.resolve().then(()=>(ye(),Ci)).then(m=>m.syncPagesFromServer()).then(()=>{F.mode==="list"&&H()}).catch(()=>{})},onPublished:m=>{let T=k.cachedBios.findIndex(M=>M&&M.slug===m.slug),Y={...m,id:m.id||m._id||m.slug};T>=0&&(k.cachedBios[T]={...k.cachedBios[T],...Y})}})}function g(){let u=k.appUser||{},L=(u.name||(u.email||"").split("@")[0]||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40);return L.length>=3?L:""}function x(){let u=window.location.host||"healink.store";e.innerHTML=`
      ${y("Create a new page","First, claim the link people will use to visit your page.","\u2190 My Pages")}
      ${p(0)}
      <div style="max-width:620px;background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;padding:26px;box-shadow:0 10px 30px rgba(15,23,42,0.05);">
        <h3 style="margin:0 0 6px;font-size:18px;color:#0b132b;">Claim your page URL</h3>
        <p style="margin:0 0 18px;color:#64748b;font-size:13.5px;line-height:1.6;">Pick something short and easy to remember \u2014 like your name or brand. You can share it in your social bios, QR codes and anywhere else.</p>
        <label for="claimSlugInput" style="display:block;font-size:12.5px;font-weight:600;color:#475569;margin-bottom:6px;">Page URL</label>
        <div style="display:flex;align-items:stretch;border:1.5px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;" id="claimBox">
          <span style="display:flex;align-items:center;padding:0 12px;background:#f8fafc;color:#64748b;font-size:14px;font-weight:600;border-right:1px solid #e2e8f0;white-space:nowrap;">${te(u)}/m/</span>
          <input id="claimSlugInput" type="text" maxlength="60" autocomplete="off" spellcheck="false" value="${te(g())}" placeholder="your-name"
            style="flex:1;min-width:0;border:0;outline:none;padding:13px 12px;font-size:15px;font-weight:600;color:#0b132b;background:transparent;font-family:inherit;">
        </div>
        <div id="claimStatus" style="min-height:22px;font-size:13px;margin-top:8px;"></div>
        <button class="auth-submit-btn" id="btnClaimCreate" style="width:auto;margin:14px 0 0;padding:12px 28px;" disabled>Create your page</button>
      </div>
    `;let L=a("#claimSlugInput"),m=a("#claimStatus"),T=a("#btnClaimCreate"),Y=null,M="",j=!1,se=(X,J)=>{m.innerHTML=X,m.style.color=J||"#64748b"},ee=async()=>{let X=L.value.trim().toLowerCase();if(M=X,!X)return j=!1,T.disabled=!0,se("");se("Checking\u2026");try{let J=await qe("GET","/api/bios/check-slug?slug="+encodeURIComponent(X));return M!==X?void 0:(j=!!J.available,T.disabled=!j,se(j?`${Q("check",14)} <b>${te(window.location.host)}/m/${te(X)}</b> is available`:`${Q("x",14)} ${te(J.reason||"Not available")}`,j?"#15803d":"#dc2626"))}catch(J){return j=!1,T.disabled=!0,se(te(J.message),"#dc2626")}};L.oninput=()=>{let X=L.value.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9_-]/g,"");X!==L.value&&(L.value=X),j=!1,T.disabled=!0,clearTimeout(Y),Y=setTimeout(ee,350)},L.onkeydown=X=>{X.key==="Enter"&&j&&T.click()},L.value&&ee(),setTimeout(()=>L.focus(),50),a("#btnFlowBack").onclick=f,T.onclick=async()=>{let X=L.value.trim().toLowerCase();T.disabled=!0,T.textContent="Creating\u2026";try{let J=await qe("POST","/api/bios/new",{slug:X});F.slug=J.page.slug,k.cachedBios.unshift({...J.page,id:J.page.id||J.page.slug}),F.mode="goal",H()}catch(J){if(T.textContent="Create your page",J.data&&J.data.code==="PLAN_LIMIT_REACHED"){w(J.message||"Page limit reached for your plan."),typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"),T.disabled=!1;return}se(Q("alert",14)+" "+te(J.message||"Could not create the page"),"#dc2626"),T.disabled=!1}}}function I(){e.innerHTML=`
      ${y("What's the main goal of your page?","We'll show you the templates that fit best. Your page is saved as a draft.","\u2190 My Pages")}
      ${p(1)}
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;max-width:900px;">
        ${Aa.map(L=>`
          <button class="goal-card" data-goal="${L.id}" style="text-align:left;padding:18px;border-radius:16px;border:2px solid ${F.goal===L.id?"#0070f3":"#e2e8f0"};background:${F.goal===L.id?"#eff6ff":"#ffffff"};cursor:pointer;font-family:inherit;">
            <div style="margin-bottom:10px;">${Je(L.icon,40)}</div>
            <div style="font-weight:800;color:#0b132b;font-size:15px;margin-bottom:3px;">${L.title}</div>
            <div style="color:#64748b;font-size:12.5px;">${L.desc}</div>
          </button>`).join("")}
      </div>
      <div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap;">
        <button class="auth-submit-btn" id="btnGoalContinue" style="width:auto;margin:0;padding:12px 28px;" ${F.goal?"":"disabled"}>Continue</button>
        <button class="sso-btn" id="btnGoalSkip" style="width:auto;padding:10px 20px;">Skip</button>
      </div>
    `,a("#btnFlowBack").onclick=f,Z(".goal-card").forEach(L=>{L.onclick=()=>{F.goal=L.dataset.goal,I()}});let u=()=>{let L=Aa.find(m=>m.id===F.goal);F.category=L?L.category:"All templates",l=F.category,F.mode="catalog",H()};a("#btnGoalContinue").onclick=u,a("#btnGoalSkip").onclick=()=>{F.goal="",u()}}async function z(u){let L=F.slug,m=at.default.contentFromTemplate(u||null,L);try{u&&await qe("PUT","/api/bios/"+encodeURIComponent(L)+"/draft",{content:m}),b(L)}catch(T){w(T.message||"Could not apply the template")}}function C(){let u=["All templates","Business & Hospitality","Food & Drink","Creator & Music","Retail & Ecommerce","Health & Fitness","Tech & Web3"],L=l==="All templates"?c:c.filter(m=>m.category===l);e.innerHTML=`
      ${y("Choose a template","Start with a design you like \u2014 you can change everything later \u2014 or start from scratch.","\u2190 Back")}
      ${p(2)}
      <div class="bio-cat-pills-bar" style="display:flex;gap:10px;overflow-x:auto;padding-bottom:12px;margin:0 0 20px;align-items:center;-webkit-overflow-scrolling:touch;scrollbar-width:none;">
        ${u.map(m=>`
          <button class="home-type-tab ${l===m?"active":""} filter-cat-btn" style="white-space:nowrap;padding:7px 18px;font-size:13px;" data-cat="${m}">
            ${m} ${m==="All templates"?`(${c.length})`:""}
          </button>`).join("")}
      </div>
      <div class="template-grid" id="templateGrid">
        <div class="template-card template-card-light" id="btnStartScratch" style="border:2px dashed #93c5fd;background:#f8fbff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:320px;padding:24px;cursor:pointer;">
          <div style="width:64px;height:64px;border-radius:50%;background:#e0f2fe;display:grid;place-items:center;color:#0070f3;margin-bottom:14px;">${Q("plus",30)}</div>
          <h4 style="margin:0 0 6px;color:#0b132b;font-size:16px;font-weight:800;">Start from scratch</h4>
          <p style="font-size:12.5px;color:#64748b;line-height:1.5;margin:0 0 16px;">A clean page \u2014 add your own links, socials, images and videos.</p>
          <span class="auth-submit-btn" style="width:auto;margin:0;padding:10px 20px;font-size:13px;">Start blank \u2192</span>
        </div>
        ${L.map(m=>{let T=o(m),Y=m.bgColor||(T?"#ffffff":"#0f172a"),M=T?`linear-gradient(180deg, ${m.bgColor} 0%, ${m.cardBg||"#ffffff"} 100%)`:`linear-gradient(180deg, ${m.bgColor} 0%, ${m.cardBg||"#111827"} 100%)`,j=T?m.textColor||"#1e293b":"#ffffff",se=T?"#64748b":"#94a3b8",ee=T?`${m.accent}14`:`${m.accent}1a`,X=T?`${m.accent}30`:`${m.accent}38`,J=T?`${m.accent}30`:`${m.accent}33`,ke=m.btnShadow&&m.btnShadow!=="none"?m.btnShadow:`0 4px 16px ${m.accent}35`;return`
          <div class="template-card ${T?"template-card-light":"template-card-dark"}" data-id="${m.id}" style="--tmpl-accent:${m.accent}; --tmpl-border:${J}; --tmpl-hover-shadow:${m.accent}38; --tmpl-footer-bg:${M}; --tmpl-card-bg:${Y}; --tmpl-divider:${T?m.accent+"20":"rgba(255,255,255,0.08)"}; border:1.5px solid ${J}; background:${Y}; box-shadow: 0 10px 28px ${m.accent}12, 0 2px 6px rgba(0,0,0,0.04);">
            <div class="tpl-live" data-tpl="${m.id}" style="position:relative;height:360px;overflow:hidden;background:${m.bgColor};border-radius:inherit;"></div>
            <div class="template-card-footer" style="background:${M} !important; border-top: 1px solid ${T?m.accent+"20":"rgba(255,255,255,0.08)"};">
              <div>
                <span class="template-badge-pill" style="font-size:10px;font-weight:800;color:${m.accent};background:${ee};border:1px solid ${X};padding:3px 8px;border-radius:6px;letter-spacing:1px;text-transform:uppercase;display:inline-block;margin-bottom:6px;">${m.badge}</span>
                <h4 style="margin:4px 0 6px;color:${j};font-size:16px;font-weight:700;letter-spacing:-0.01em;">${m.title}</h4>
                <p style="font-size:12px;color:${se};line-height:1.45;margin:0 0 14px;">${m.desc}</p>
              </div>
              <button class="auth-submit-btn btn-use-template" data-id="${m.id}" style="width:100%;margin:0;padding:10px 14px;font-size:13px;font-weight:700;background:${m.btnBg};color:${m.btnColor};box-shadow:${ke};border:none;border-radius:9999px;cursor:pointer;">
                Use this template \u2192
              </button>
            </div>
          </div>`}).join("")}
      </div>
    `,Z(".tpl-live").forEach(m=>{let T=c.find(j=>j.id===m.dataset.tpl);if(!T)return;let Y=at.default.contentFromTemplate(T,T.id),M=document.createElement("iframe");M.setAttribute("aria-hidden","true"),M.tabIndex=-1,M.loading="lazy",M.style.cssText="position:absolute;top:0;left:50%;width:390px;height:820px;border:0;transform:translateX(-50%) scale(0.66);transform-origin:top center;pointer-events:none;",M.srcdoc='<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="'+te(at.default.fontStylesheetUrl(Y.design.font))+'"><style>html,body{margin:0;overflow:hidden;background:'+Y.design.bgColor+"}"+at.default.renderCss(Y.design)+"</style></head><body>"+at.default.renderBodyHtml(Y,{mode:"preview",slug:T.id})+"</body></html>",m.appendChild(M)}),a("#btnFlowBack").onclick=()=>{F.mode="goal",H()},Z(".filter-cat-btn").forEach(m=>{m.onclick=()=>{l=m.dataset.cat,F.category=l,C()}}),a("#btnStartScratch").onclick=()=>z(null),Z(".template-card[data-id]").forEach(m=>{m.onclick=()=>{let T=c.find(Y=>Y.id===m.dataset.id);T&&z(T)}})}function D(u){return u.status==="draft"?'<span style="background:#fef3c7;color:#b45309;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Draft \xB7 not published</span>':u.hasUnpublishedChanges?'<span style="background:#e0f2fe;color:#0369a1;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">Live \xB7 unpublished changes</span>':'<span style="background:#dcfce7;color:#15803d;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;">\u25CF Live</span>'}function q(u){if(!u)return"Recently";let L=new Date(u);return isNaN(L.getTime())?String(u):L.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}function B(){let u=`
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
      </div>`,L=()=>{F.mode="claim",F.slug=null,F.goal="",H()};if(s.length===0){e.innerHTML=`${u}
        <div style="text-align:center;padding:50px 24px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:16px;max-width:560px;margin:32px auto;">
          <div style="margin-bottom:12px;">${Je("bio-page-3d.png",64)}</div>
          <h3 style="color:#0070f3;font-size:18px;font-weight:800;margin:0 0 8px;">No bio pages created yet</h3>
          <p style="color:#64748b;font-size:14px;margin:0 0 20px;line-height:1.6;">Build one mobile page for all your links, social profiles, images, videos and offers \u2014 then share it everywhere.</p>
          <button class="auth-submit-btn" id="btnEmptyCreateBio" style="width:auto;margin:0 auto;padding:12px 28px;display:inline-flex;align-items:center;gap:6px;">${Q("plus",16)} Create your first page</button>
        </div>`,a("#btnCreatePage").onclick=L,a("#btnEmptyCreateBio").onclick=L;return}let m=s.filter(M=>M.status!=="draft").length;e.innerHTML=`${u}
      <div class="page-search-bar-row">
        <div class="dash-search-box" style="max-width:380px;">
          <svg class="search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" class="dash-search-input page-search-input" id="pageSearchInput" placeholder="Search bio pages by title or URL..." autocomplete="off">
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-left:auto;">
          <span class="page-count-badge">${s.length} page${s.length===1?"":"s"} \xB7 ${m} live</span>
          <button class="auth-submit-btn" id="btnCreatePageVisible" style="width:auto;margin:0;padding:10px 20px;font-size:13.5px;display:inline-flex;align-items:center;gap:6px;">${Q("plus",16)} Create page</button>
        </div>
      </div>
      <div id="pagesListContainer">
        ${s.map(M=>{let j=M.url||`${r}/m/${M.slug}`,se=M.design||{},ee=se.bgColor||"#030712",X=se.accent||"#38bdf8",J=se.btnBg||"#0d172e",ke=M.status!=="draft";return`
          <div class="page-row-card" data-slug="${te(M.slug)}" data-title="${te((M.title||"").toLowerCase())}">
            <div class="page-row-main" style="cursor:pointer;" data-edit="${te(M.slug)}">
              <div class="page-wireframe-thumb" style="background:${te(ee)};border-color:${te(X)}55;">
                <span style="display:block;width:18px;height:18px;border-radius:50%;background:${te(X)};margin:0 auto 5px;"></span>
                <div class="wireframe-bar" style="background:${te(J)};opacity:1;"></div>
                <div class="wireframe-bar" style="background:${te(J)};opacity:.8;"></div>
                <div class="wireframe-bar" style="background:${te(J)};opacity:.6;"></div>
              </div>
              <div class="page-row-info">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
                  <b style="font-size:15px;color:#0b132b;">${te(M.title||M.slug)}</b>
                  ${D(M)}
                </div>
                <h3 class="page-row-title" style="margin:0;">
                  ${ke?`<a href="${te(j)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${te(j.replace(/^https?:\/\//,""))} \u2197</a>`:`<span style="color:#94a3b8;">${te(j.replace(/^https?:\/\//,""))}</span>`}
                </h3>
                <div class="page-row-tagline">Created ${te(q(M.createdAt))}${M.publishedAt?" \xB7 Published "+te(q(M.publishedAt)):""}</div>
                <div class="page-row-stats">
                  <span style="display:inline-flex;align-items:center;gap:5px;">${Q("eye",15)} <b>${M.views||0}</b> views</span>
                  <span style="display:inline-flex;align-items:center;gap:5px;">${Q("click",15)} <b>${M.engagements||0}</b> clicks</span>
                </div>
              </div>
            </div>
            <div class="page-row-actions">
              <button class="auth-submit-btn page-live-btn" data-edit="${te(M.slug)}" style="border:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;">${Q("edit",15)} Edit page</button>
              ${ke?`<a class="sso-btn" style="width:auto;padding:8px 14px;text-decoration:none;" href="${te(j)}" target="_blank" rel="noopener"><span style="display:inline-flex;align-items:center;gap:6px;">View ${Q("external",14)}</span></a>`:""}
              <button class="topbar-icon-btn" title="Copy page link" data-copy="${te(j)}" style="color:#0070f3;">${Q("copy",17)}</button>
              ${ke?`<button class="topbar-icon-btn" title="Share QR" data-qr="${te(M.slug)}" style="color:#0070f3;">${Q("qr",17)}</button>`:""}
              <button class="topbar-icon-btn" style="color:#ef4444;" title="Delete Page" data-delete="${te(M.slug)}">${Q("trash",17)}</button>
            </div>
          </div>`}).join("")}
      </div>
      <div style="text-align:center;color:#64748b;font-size:13px;margin:40px 0;">\u2022 You've reached the end of your Pages \u2022</div>
    `;let T=a("#pageSearchInput");T&&(T.oninput=()=>{let M=T.value.toLowerCase().trim();Z(".page-row-card").forEach(j=>{let se=!M||j.dataset.slug.includes(M)||j.dataset.title.includes(M);j.style.display=se?"flex":"none"})}),a("#btnCreatePage").onclick=L,a("#btnCreatePageVisible").onclick=L;let Y=a("#pagesListContainer");Y.onclick=M=>{let j=M.target.closest("[data-delete]");if(j)return window.appShell.deletePage(j.dataset.delete);let se=M.target.closest("[data-copy]");if(se)return window.appShell.copy(se.dataset.copy);let ee=M.target.closest("[data-qr]");if(ee)return window.appShell.navigate("qr-detail",ee.dataset.qr);let X=M.target.closest("[data-edit]");if(X&&!M.target.closest("a"))return b(X.dataset.edit)}}function H(){switch(s=bt(),F.mode){case"claim":return x();case"goal":return F.slug?I():x();case"catalog":return F.slug?C():x();case"editor":return F.slug?b(F.slug):B();default:return F.mode="list",B()}}H()}async function Pa(e,t){let i=bt();if(!i.length)try{let{syncPagesFromServer:s}=await Promise.resolve().then(()=>(ye(),Ci));await s(),i=bt()}catch{}if(!i.length){if(w("Create a Bio Page first, then add links to it."),window.appShell){try{history.replaceState(null,"","#pages")}catch{}window.appShell.navigate("pages","create")}return}let n=document.createElement("div");n.style.cssText="position:fixed;inset:0;background:rgba(11,19,43,.45);z-index:9999;display:grid;place-items:center;padding:16px;",n.innerHTML=`
    <div style="background:#fff;border-radius:18px;max-width:440px;width:100%;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.25);font-family:inherit;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <h3 style="margin:0;font-size:18px;color:#0b132b;">Add to a page</h3>
        <button data-close style="border:0;background:transparent;font-size:18px;cursor:pointer;color:#64748b;">${Q("x",18)}</button>
      </div>
      <p style="margin:0 0 14px;color:#64748b;font-size:13px;line-height:1.5;">\u201C${te(t||e)}\u201D will be added as a button. Open the page and publish to make it live.</p>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:50vh;overflow:auto;">
        ${i.map(s=>`
          <button data-page="${te(s.slug)}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;cursor:pointer;text-align:left;font-family:inherit;">
            <span><b style="color:#0b132b;font-size:14px;">${te(s.title||s.slug)}</b><br><small style="color:#64748b;">/m/${te(s.slug)}</small></span>
            <span style="color:#0070f3;font-weight:700;font-size:13px;">Add</span>
          </button>`).join("")}
      </div>
    </div>`;let o=()=>n.remove();n.onclick=async s=>{if(s.target===n||s.target.closest("[data-close]"))return o();let r=s.target.closest("[data-page]");if(r){r.disabled=!0;try{await qe("POST","/api/bios/"+encodeURIComponent(r.dataset.page)+"/blocks",{type:"link",label:t||e,url:e}),o(),w("Added! Open the page and click \u201CPublish changes\u201D to make it live.")}catch(l){r.disabled=!1,w(l.message||"Could not add the link")}}},(document.querySelector("main")||document.body).appendChild(n)}var at,te,F,Aa,Kt=we(()=>{ye();at=si(vi());Ta();xi();te=at.default.escapeHtml,F={mode:"list",slug:null,goal:"",category:null},Aa=[{id:"audience",icon:"growth-3d.png",title:"Grow my audience",desc:"Creators, artists and influencers",category:"Creator & Music"},{id:"sell",icon:"retail-3d.png",title:"Sell products",desc:"Shops, brands and ecommerce",category:"Retail & Ecommerce"},{id:"business",icon:"enterprise-3d.png",title:"Promote my business",desc:"Services, hotels, agencies",category:"Business & Hospitality"},{id:"food",icon:"food-3d.svg",title:"Restaurant or caf\xE9",desc:"Menus, orders and bookings",category:"Food & Drink"},{id:"fitness",icon:"health-3d.png",title:"Health & fitness",desc:"Coaches, gyms and wellness",category:"Health & Fitness"},{id:"tech",icon:"laptop-3d.png",title:"Tech or product launch",desc:"Apps, startups and Web3",category:"Tech & Web3"},{id:"other",icon:"sparkles-3d.png",title:"Something else",desc:"Show me all templates",category:"All templates"}]});function Rn(){if(document.getElementById(Ma))return;let e=document.createElement("style");e.id=Ma,e.textContent=`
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
  `,document.head.appendChild(e)}function je(e,t,i=""){return`<span class="hea-skel" role="img" aria-label="Loading" style="width:${e};height:${t};${i}"></span>`}function Xt(e){return Array.from({length:e},()=>`
    <div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        ${je("40%","14px")}
        ${je("15%","14px")}
      </div>
      ${je("100%","6px","display:block;border-radius:99px;")}
    </div>
  `).join("")}function Hn(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Zt(e){return Math.min(Math.max(Number(e)||0,0),100)}function Ie(e){return Number(e||0).toLocaleString()}function Nn(e){return{totalClicks:e.reduce((t,i)=>{let n=typeof i.clicks=="number"?i.clicks:Array.isArray(i.clicks)?i.clicks.length:0;return t+n},0),totalScans:e.reduce((t,i)=>{let n=typeof i.scans=="number"?i.scans:parseInt(i.scans,10)||0;return t+n},0)}}function Ia(e){return!Array.isArray(e)||e.length===0?`
      <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
        <div style="margin-bottom:6px;"><img src="/images/overview-3d.png" alt="" width="40" height="40" style="width:40px;height:40px;object-fit:contain;vertical-align:middle;" /></div>
        <b>No traffic channels yet</b>
        <p style="margin:4px 0 0;font-size:12px;color:#94a3b8;">Share your short links across social, email or QR to begin tracking channel telemetry.</p>
      </div>
    `:e.map(t=>{let i=Zt(t.percent);return`
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="color:#0b132b;font-weight:600;">${Hn(t.name||"Direct")}</span>
          <span style="color:#0070f3;font-weight:700;">${i}% <span style="font-size:11px;color:#64748b;font-weight:500;">(${Ie(t.count)})</span></span>
        </div>
        <div style="height:6px;background:#e2e8f0;border-radius:99px;overflow:hidden;">
          <div style="width:${i}%;height:100%;background:#0070f3;border-radius:99px;transition:width 0.4s ease;"></div>
        </div>
      </div>
    `}).join("")}function za(e){let t=[{label:"Mobile (iOS &amp; Android)",value:Zt(e?.mobile),color:"#059669"},{label:"Desktop (Windows &amp; Mac)",value:Zt(e?.desktop),color:"#0070f3"},{label:"Tablet",value:Zt(e?.tablet),color:"#8b5cf6"}];return t.some(i=>i.value>0)?t.map(i=>`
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
    `}function Ua(e){return`
    <div style="text-align:center;padding:24px 12px;color:#64748b;font-size:13px;">
      <b>Couldn't load ${e}</b>
      <p style="margin:4px 0 10px;font-size:12px;color:#94a3b8;">Check your connection and try again.</p>
      <button type="button" data-analytics-retry style="padding:6px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:12px;font-weight:700;cursor:pointer;">
        Retry
      </button>
    </div>
  `}async function Ba(e){Rn();let t=e._analyticsRenderId=(e._analyticsRenderId||0)+1,i=()=>e._analyticsRenderId===t,n=Le(),o=Nn(n),s=JSON.parse(localStorage.getItem("hea_session")||"{}"),r=!!(s&&s.token),l={totalClicks:o.totalClicks,totalScans:o.totalScans,uniqueVisitors:0},c=!r,v=!1;e.innerHTML=`
    <div class="analytics-actions-bar" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div class="assist-status-pill" style="padding:6px 14px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:99px;display:inline-flex;align-items:center;gap:8px;">
        <span class="status-pulse-dot" style="width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981;"></span>
        <span style="font-size:12.5px;font-weight:700;color:#059669;">Live Telemetry</span>
        <span id="analyticsLastUpdated" aria-live="polite" style="font-size:11.5px;color:#64748b;font-weight:500;">${r?"\xB7 Loading live data\u2026":"\xB7 Updated just now"}</span>
      </div>
      <button class="header-secondary-btn" id="btnExportCSV" style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0b132b;font-size:13px;font-weight:700;cursor:pointer;">
        <span><i class="hi hi-download" aria-hidden="true"></i></span> Export CSV Report
      </button>
    </div>

    <!-- 3 Metrics Top Cards -->
    <div class="analytics-kpi-grid" id="analyticsKpiGrid" aria-busy="${r}" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL SHORTENED LINKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;">${Ie(n.length)}</div>
        <div style="font-size:12px;color:#10b981;margin-top:6px;"><i class="hi-dot" style="color:#10b981" aria-hidden="true"></i> Active &amp; tracked in MongoDB</div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL LIVE CLICKS</div>
        <div style="font-size:32px;font-weight:800;color:#0070f3;min-height:40px;" id="analyticsLiveClicks">
          ${r?je("110px","34px"):Ie(l.totalClicks)}
        </div>
        <div style="font-size:12px;color:#0070f3;margin-top:6px;">\u2197 Unique Visitors: <b id="analyticsUniqueVisitors">${r?je("36px","12px"):"0"}</b></div>
      </div>
      <div class="dash-white-card">
        <div style="font-size:13px;color:#64748b;margin-bottom:6px;">TOTAL QR SCANS</div>
        <div style="font-size:32px;font-weight:800;color:#ff007f;min-height:40px;" id="analyticsTotalScans">
          ${r?je("90px","34px"):Ie(l.totalScans)}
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
        <button class="sso-btn" style="width:100%;padding:8px;font-size:12px;color:#059669;" onclick="window.open('/help/getting-started/drive-engagement', '_blank', 'noopener')">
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
          ${r?Xt(4):Ia([])}
        </div>
      </div>
      <div class="dash-white-card">
        <h4 style="font-size:16px;font-weight:800;color:#0070f3;margin:0 0 16px;">Device &amp; Platform Split</h4>
        <div id="analyticsDevices" style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${r?Xt(3):za(null)}
        </div>
      </div>
    </div>
  `;let p=z=>e.querySelector("#"+z),y=(z,C)=>{let D=p(z);D&&(D.innerHTML=C)},f=(z,C)=>{let D=p(z);D&&(D.textContent=C)};function b(){y("analyticsLiveClicks",je("110px","34px")),y("analyticsUniqueVisitors",je("36px","12px")),y("analyticsTotalScans",je("90px","34px")),y("analyticsChannels",Xt(4)),y("analyticsDevices",Xt(3)),f("analyticsLastUpdated","\xB7 Loading live data\u2026"),p("analyticsKpiGrid")?.setAttribute("aria-busy","true")}async function g(){if(!v){v=!0;try{let z=await fetch("/api/analytics/overview?range=7d",{headers:{Authorization:"Bearer "+s.token}});if(!i())return;if(!z.ok)throw new Error("HTTP "+z.status);let C=await z.json();if(!i())return;C.totalClicks!==void 0&&(l.totalClicks=C.totalClicks),C.totalScans!==void 0&&(l.totalScans=C.totalScans),C.uniqueVisitors!==void 0&&(l.uniqueVisitors=C.uniqueVisitors),f("analyticsLiveClicks",Ie(l.totalClicks)),f("analyticsUniqueVisitors",Ie(l.uniqueVisitors)),f("analyticsTotalScans",Ie(l.totalScans)),y("analyticsChannels",Ia(C.topReferrers)),y("analyticsDevices",za(C.deviceBreakdown)),f("analyticsLastUpdated","\xB7 Updated just now"),c=!0}catch{if(!i())return;f("analyticsLiveClicks",Ie(o.totalClicks)),f("analyticsUniqueVisitors","\u2014"),f("analyticsTotalScans",Ie(o.totalScans)),y("analyticsChannels",Ua("traffic channels")),y("analyticsDevices",Ua("device data")),f("analyticsLastUpdated","\xB7 Couldn't load live data"),e.querySelectorAll("[data-analytics-retry]").forEach(C=>{C.onclick=()=>{b(),g()}})}finally{v=!1,i()&&p("analyticsKpiGrid")?.setAttribute("aria-busy","false")}}}if(window.EventSource&&r){if(window._analyticsEventSource)try{window._analyticsEventSource.close()}catch{}try{let z=new EventSource("/api/analytics/stream?token="+encodeURIComponent(s.token));window._analyticsEventSource=z,z.addEventListener("click",()=>{!c||!i()||(l.totalClicks+=1,f("analyticsLiveClicks",Ie(l.totalClicks)),f("analyticsLastUpdated","\xB7 Click recorded just now!"))})}catch{}}let x=a("#btnExportCSV");x&&(x.onclick=Dt);let I=a("#btnAIAnalyze");I&&(I.onclick=()=>{let z=a("#appAssistDrawer");z&&(z.hidden=!1);let C=a("#drawerChatInput");C&&(C.value=`Analyze my click analytics: I have ${n.length} links and ${l.totalClicks} total clicks. How can I increase conversion?`,a("#drawerChatForm")?.dispatchEvent(new Event("submit")))}),r&&await g()}var Ma,Da=we(()=>{ye();Re();Ma="hea-skeleton-style"});function Ti(e){let t=a("#appAssistDrawer"),i=a("#drawerAiContent"),n=a("#drawerSettingsContent"),o=a("#drawerChatForm"),s=a("#drawerTitle"),r=a("#drawerCloseBtn"),l=a(".drawer-drag-handle");if(l&&t&&!l._bound){l._bound=!0;let c=0;l.addEventListener("touchstart",v=>{c=v.touches[0].clientY},{passive:!0}),l.addEventListener("touchmove",v=>{v.touches[0].clientY-c>60&&(t.hidden=!0,document.body.style.overflow="")},{passive:!0})}e==="settings"?(i&&(i.hidden=!0),o&&(o.style.display="none"),n&&(n.hidden=!0),t&&(t.hidden=!0)):e==="notifications"||e==="assist"?(i&&(i.hidden=!0),o&&(o.style.display="none"),n&&(n.hidden=!0),t&&(t.hidden=!0,document.body.style.overflow="")):(i&&(i.hidden=!1),o&&(o.style.display=""),n&&(n.hidden=!0),s&&(s.innerHTML='<span><i class="hi hi-sparkles" aria-hidden="true"></i></span> HEA Assist'),r&&(r.style.display=""),t&&(t.hidden=!0,document.body.style.overflow=""))}function _t(e){let t=!e||e==="auto"?(navigator.language||"en").split("-")[0]:e;document.documentElement.lang=t,document.documentElement.dir=jn.has(t)?"rtl":"ltr";try{localStorage.setItem("hea_language",e||"auto")}catch{}}async function de(e,t,i){let n=oe();if(!n)return ve(),{ok:!1,status:401,data:{}};let o={Authorization:"Bearer "+n};i!==void 0&&(o["Content-Type"]="application/json");let s;try{s=await fetch(t,{method:e,headers:o,body:i!==void 0?JSON.stringify(i):void 0})}catch{return{ok:!1,status:0,data:{error:"Unable to reach the server. Check your connection."}}}let r=await s.json().catch(()=>({}));return s.status===401&&!t.startsWith("/api/auth/change-password")&&(w("Your session ended. Please log in again."),setTimeout(ve,900)),{ok:s.ok,status:s.status,data:r}}function yt(e,t){try{let i=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),o={...i?JSON.parse(i):{},...t||{},isVerified:!0};e&&(o.token=e,localStorage.setItem("hea_token",e),sessionStorage.setItem("hea_token",e)),localStorage.setItem("hea_session",JSON.stringify(o)),sessionStorage.setItem("hea_session",JSON.stringify(o))}catch{}if(t){t.name&&(k.appUser.name=t.name),t.email&&(k.appUser.email=t.email);let i=a("#sidebarUserName");i&&t.name&&(i.textContent=t.name);let n=a("#topbarAvatar");n&&t.name&&(n.textContent=t.name.split(" ").map(o=>o[0]).join("").slice(0,2).toUpperCase())}}function nt(e,t=!1){if(!e)return"\u2014";let i=new Date(e);return isNaN(i)?"\u2014":t?i.toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function Ra(e){if(!e)return"";let t=Math.max(0,Math.round((Date.now()-new Date(e).getTime())/1e3));return t<90?"just now":t<3600?`${Math.round(t/60)} min ago`:t<86400?`${Math.round(t/3600)} h ago`:`${Math.round(t/86400)} days ago`}function ie(e,t,i){e&&(t?(e.dataset.label=e.textContent,e.textContent=i||"Saving\u2026",e.disabled=!0):(e.textContent=e.dataset.label||e.textContent,e.disabled=!1))}function Ai(e,t){let i=URL.createObjectURL(e),n=document.createElement("a");n.href=i,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3)}function Fn(){return`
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
              <input type="text" id="setDisplayName" maxlength="80" value="${E(k.appUser.name||"")}" style="${Xe}">
            </div>
            <button type="button" class="sso-btn" id="btnSaveName" style="width:auto;padding:8px 18px;margin-bottom:28px;">Update display name</button>
            <div class="create-link-field">
              <label for="setLanguage">Language</label>
              <div style="${he}margin:0 0 8px;">Sets the page language and text direction for your dashboard. "Automatic" follows your browser.</div>
              <select id="setLanguage" class="settings-select" style="max-width:320px;">
                ${Object.entries(qa).map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}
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
            <p style="${mt}">Require a 6-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy) every time you sign in.</p>
            <div id="set2faBlock"><div style="${he}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSessions" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${Ae}margin:0;">Active sessions</h3>
              <button type="button" class="auth-submit-btn" id="btnRevokeOthers" style="margin:0;padding:8px 16px;font-size:13px;width:auto;">Sign out all other sessions</button>
            </div>
            <p style="${mt}">Every browser or device signed in to your account. Signing a device out takes effect on its next request.</p>
            <div id="setSessionsList"><div style="${he}">Loading sessions\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionEmails" class="settings-content-section">
            <h3 style="${Ae}">Sign-in email</h3>
            <div id="setEmailBlock"><div style="${he}">Loading\u2026</div></div>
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
            <div id="setBillingBlock"><div style="${he}">Loading usage\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionUsers" class="settings-content-section">
            <h3 style="${Ae}">Users &amp; team</h3>
            <p style="${mt}">Invite collaborators to a workspace and manage their roles (Admin, Editor, Viewer).</p>
            <div id="setTeamBlock"><div style="${he}">Loading workspaces\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionAuditLogs" class="settings-content-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px;">
              <h3 style="${Ae}margin:0;">Workspace audit logs</h3>
              <button type="button" id="btnExportAuditLogs" class="sso-btn" style="width:auto;font-size:12px;padding:6px 14px;"><i class="hi hi-download" aria-hidden="true"></i> Export CSV</button>
            </div>
            <p style="${mt}">Member, role and security events in the selected workspace.</p>
            <div id="auditLogsContainer" style="${xe}"><div style="${he}">Loading\u2026</div></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionSso" class="settings-content-section">
            <h3 style="${Ae}">Single sign-on &amp; mobile deep links</h3>
            <div id="setSsoBlock"></div>
          </div>

          <div class="settings-section-divider"></div>

          <div id="setSectionPrivacy" class="settings-content-section">
            <h3 style="${Ae}">Download your data (SAR)</h3>
            <p style="${mt}">Get a JSON copy of all personal data HEA Link holds about you: profile, links, QR codes, bio pages, analytics, sessions and notifications. Secrets such as password hashes are never included.</p>
            <button type="button" class="auth-submit-btn" id="btnExportData" style="width:max-content;padding:10px 24px;margin-bottom:28px;">Download my data</button>

            <div class="settings-section-divider"></div>
            <h3 style="${Ae}color:#b91c1c;">Delete account</h3>
            <p style="${mt}">Permanently deletes your account and every link, QR code, bio page and analytics record. Active subscriptions are cancelled. This cannot be undone.</p>
            <div id="setDeleteBlock">
              <button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>
            </div>
          </div>
        </div>
      </div>
    </div>`}function Vn(){let e=a("#setPlanPill"),t=_.overview;if(!e||!t)return;let i=t.entitlements.planKey==="free"&&!t.user.isAdmin;e.innerHTML=t.user.isAdmin?'<span><i class="hi hi-shield" aria-hidden="true"></i></span> Admin \xB7 Unlimited':`<span>${i?'<i class="hi hi-sprout" aria-hidden="true"></i>':'<i class="hi hi-crown" aria-hidden="true"></i>'}</span> ${E(t.entitlements.name)} plan`,e.style.background=i?"rgba(100,116,139,0.1)":"rgba(245,158,11,0.1)",e.style.color=i?"#475569":"#b45309"}function Qn(){let e=_.overview;if(!e)return;let t=a("#setDisplayName");t&&document.activeElement!==t&&(t.value=e.user.name||"");let i=a("#setLanguage");i&&document.activeElement!==i&&(i.value=e.user.language||"auto")}function Wn(){let e=a("#setPasswordBlock"),t=_.overview;if(!e||!t||e.dataset.rendered===String(t.user.hasPassword))return;if(e.dataset.rendered=String(t.user.hasPassword),!t.user.hasPassword){let n=t.user.authProviders.filter(o=>o!=="password").map(o=>o[0].toUpperCase()+o.slice(1)).join(" / ")||"social sign-in";e.innerHTML=`<h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Password</h4>
      <div style="${xe}margin-bottom:24px;font-size:13px;color:#334155;">You sign in with <b>${E(n)}</b>, so there is no password to change. To add one, log out and use <b>Forgot password</b> on the login screen with ${E(t.user.email)}.</div>`;return}let i=t.security.passwordChangedAt?`Last changed ${nt(t.security.passwordChangedAt)}.`:"";e.innerHTML=`
    <h4 style="font-size:16px;font-weight:700;color:#0b132b;margin:16px 0 6px;">Change password</h4>
    <div style="font-size:13px;color:#64748b;margin-bottom:14px;">You stay signed in here; all other devices are signed out. ${i}</div>
    <div class="create-link-field"><label for="setCurPass">Current password</label><input type="password" id="setCurPass" autocomplete="current-password" style="${Xe}"></div>
    <div class="create-link-field"><label for="setNewPass">New password</label><input type="password" id="setNewPass" autocomplete="new-password" placeholder="At least 8 characters" style="${Xe}"></div>
    <div class="create-link-field"><label for="setConfPass">Confirm new password</label><input type="password" id="setConfPass" autocomplete="new-password" style="${Xe}"></div>
    <button type="button" class="auth-submit-btn" id="btnUpdatePass" style="width:max-content;padding:10px 24px;margin-bottom:24px;">Change password</button>`,a("#btnUpdatePass").onclick=io}function Ei(){let e=a("#set2faBlock"),t=_.overview;if(!(!e||!t)&&!(e.dataset.mode==="setup"||e.dataset.mode==="codes"))if(t.security.twoFactorEnabled){let i=t.security.recoveryCodesRemaining;e.dataset.mode="on",e.innerHTML=`
      <div style="${xe}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div><div style="font-weight:700;color:#047857;">\u2713 Two-factor authentication is on</div>
          <div style="${he}">${i} of 8 recovery codes left${i<=2?' \u2014 <b style="color:#b45309;">generate new ones soon</b>':""}.</div></div>
      </div>
      <div class="create-link-field"><label for="set2faCode">Authenticator code</label><input id="set2faCode" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123456 or recovery code" style="max-width:220px;"></div>
      <div class="create-link-field" id="set2faPassWrap" ${t.user.hasPassword?"":"hidden"}><label for="set2faPass">Current password (to turn off)</label><input id="set2faPass" type="password" autocomplete="current-password" style="max-width:260px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="sso-btn" id="btn2faNewCodes" style="width:auto;padding:8px 16px;">Generate new recovery codes</button>
        <button type="button" id="btn2faDisable" style="${ei}padding:9px 16px;">Turn off 2FA</button>
      </div>`,a("#btn2faNewCodes").onclick=no,a("#btn2faDisable").onclick=oo}else e.dataset.mode="off",e.innerHTML=`
      <div style="${xe}display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#b45309;">Two-factor authentication is off</div><div style="${he}">Anyone with your password can sign in.</div></div>
        <button type="button" class="auth-submit-btn" id="btn2faSetup" style="margin:0;padding:8px 18px;width:auto;">Set up 2FA</button>
      </div>`,a("#btn2faSetup").onclick=ao}function Gn(){let e=a("#setSessionsList");if(!e)return;if(!_.sessions.length){e.innerHTML=`<div style="${he}">No sessions recorded yet. Sessions appear after your next sign-in.</div>`;return}let t=c=>c==="mobile"?'<i class="hi hi-phone" aria-hidden="true"></i>':c==="tablet"?'<i class="hi hi-tablet" aria-hidden="true"></i>':'<i class="hi hi-monitor" aria-hidden="true"></i>',i={signed_out:"Signed out",revoked_by_user:"Signed out from Settings",signed_out_elsewhere:"Signed out from another device",password_changed:"Ended by password change",password_reset:"Ended by password reset",email_changed:"Ended by email change"},n=_.sessions.filter(c=>!c.revokedAt),o=_.sessions.filter(c=>c.revokedAt).slice(0,5),s=c=>{let v=[c.city,c.country].filter(Boolean).join(", ")||"Location unknown",p=c.revokedAt?`<span style="font-size:12px;color:#94a3b8;">${E(i[c.revokedReason]||"Ended")} \xB7 ${Ra(c.revokedAt)}</span>`:c.current?'<span style="font-size:11px;font-weight:700;color:#047857;background:#dcfce7;padding:3px 8px;border-radius:99px;">This device</span>':`<button type="button" class="btn-revoke-session" data-sid="${E(c.sid)}" style="${ei}">Sign out</button>`;return`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;${c.revokedAt?"opacity:.6;":""}">
      <div style="display:flex;gap:10px;align-items:center;min-width:0;flex:1 1 200px;">
        <div style="font-size:20px;flex-shrink:0;">${t(c.deviceType)}</div>
        <div style="min-width:0;"><div style="font-weight:700;color:#0b132b;font-size:14px;word-break:break-word;">${E(c.browser||"Browser")} on ${E(c.os||"Unknown OS")}</div>
          <div style="font-size:12px;color:#64748b;word-break:break-word;">${E(v)} \xB7 signed in ${nt(c.createdAt,!0)} via ${E((c.method||"password").replace("_"," "))}${c.revokedAt?"":` \xB7 active ${Ra(c.lastSeenAt)}`}</div></div>
      </div>${p}</div>`};e.innerHTML=n.map(s).join("")+(o.length?`<div style="font-size:12px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:16px 0 0;">Recently ended</div>${o.map(s).join("")}`:""),e.querySelectorAll(".btn-revoke-session").forEach(c=>c.onclick=()=>so(c.dataset.sid,c));let r=n.filter(c=>!c.current).length,l=a("#btnRevokeOthers");l&&(l.disabled=r===0)}function Yn(){let e=a("#setEmailBlock"),t=_.overview;if(!e||!t||e.dataset.mode==="editing")return;let i=t.user,n=t.security.twoFactorEnabled,o=`
    <table class="settings-email-table"><thead><tr><th>Email address</th><th>Status</th><th>Use</th></tr></thead>
      <tbody><tr><td data-label="Email"><b style="word-break:break-all;">${E(i.email)}</b></td><td data-label="Status"><span style="color:#10b981;font-size:13px;font-weight:700;">${i.isVerified?"\u2713 Verified":"Unverified"}</span></td><td data-label="Use" style="font-size:13px;color:#475569;">Sign-in &amp; notifications</td></tr></tbody></table>`;i.pendingEmail?o+=`<div style="${xe}margin:14px 0;background:#eff6ff;border-color:#bfdbfe;">
      <div style="font-size:13px;color:#1e3a8a;">We sent a 6-digit code to <b>${E(i.pendingEmail)}</b>. Enter it to switch your sign-in email.</div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <input id="setEmailCode" inputmode="numeric" maxlength="6" placeholder="123456" style="max-width:140px;">
        <button type="button" class="auth-submit-btn" id="btnConfirmEmail" style="margin:0;padding:8px 16px;width:auto;">Confirm</button>
        <button type="button" class="sso-btn" id="btnCancelEmail" style="width:auto;padding:8px 14px;">Cancel change</button>
      </div></div>`:o+=`<button type="button" class="sso-btn" id="btnStartEmail" style="width:auto;padding:8px 16px;margin:14px 0 24px;">Change email address</button>
      <div id="setEmailForm" hidden style="${xe}margin-bottom:24px;">
        <div class="create-link-field"><label for="setNewEmail">New email address</label><input id="setNewEmail" type="email" autocomplete="email" style="${Xe}"></div>
        ${i.hasPassword?`<div class="create-link-field"><label for="setEmailPass">Current password</label><input id="setEmailPass" type="password" autocomplete="current-password" style="${Xe}"></div>`:""}
        ${n?'<div class="create-link-field"><label for="setEmail2fa">Authenticator code</label><input id="setEmail2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
        <div style="${he}margin-bottom:10px;">Your links, QR codes, pages, domains and analytics move with you. Other devices will be signed out.</div>
        <button type="button" class="auth-submit-btn" id="btnSendEmailCode" style="margin:0;padding:8px 16px;width:auto;">Send confirmation code</button>
      </div>`,e.innerHTML=o,a("#btnStartEmail")&&(a("#btnStartEmail").onclick=()=>{a("#setEmailForm").hidden=!1,a("#btnStartEmail").hidden=!0,e.dataset.mode="editing"}),a("#btnSendEmailCode")&&(a("#btnSendEmailCode").onclick=lo),a("#btnConfirmEmail")&&(a("#btnConfirmEmail").onclick=co),a("#btnCancelEmail")&&(a("#btnCancelEmail").onclick=po)}function Jn(){let e=a("#setEmailPrefs"),t=_.overview;if(!e||!t)return;let i=a("#setMailWarning");i&&(i.innerHTML=t.emailServiceConfigured?"":`<div style="${xe}background:#fffbeb;border-color:#fde68a;color:#92400e;font-size:13px;margin-bottom:12px;"><i class="hi hi-warning" aria-hidden="true"></i> Email delivery is not configured on this server (SMTP / EMAIL_PROVIDER), so emails are not being sent. Your choices are still saved.</div>`);let n=t.user.emailPreferences,o=[["securityAlerts","Security alerts","New sign-ins, password, email and 2FA changes. Strongly recommended."],["linkMilestones","Link milestones","Notify me when a link reaches 10, 50, 100, 500, 1,000+ clicks."],["productUpdates","Product updates","Occasional news about new HEA Link features."]];e.innerHTML=o.map(([s,r,l])=>`
      <label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f1f5f9;cursor:pointer;">
        <input type="checkbox" class="set-pref" data-key="${s}" ${n[s]?"checked":""} style="margin-top:3px;width:18px;height:18px;accent-color:#0070f3;">
        <span><span style="font-weight:700;color:#0b132b;font-size:14px;">${r}</span><br><span style="font-size:12px;color:#64748b;">${l}</span></span>
      </label>`).join(""),e.querySelectorAll(".set-pref").forEach(s=>s.onchange=()=>ho(s))}function ja(){let e=a("#setAccountDetails"),t=_.overview;if(!e||!t)return;let i=t.user,n=(i.authProviders.length?i.authProviders:["password"]).map(s=>s[0].toUpperCase()+s.slice(1)).join(", "),o=(s,r,l="#0b132b")=>`<div style="${xe}"><div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">${s}</div><div style="font-size:14px;font-weight:700;color:${l};margin-top:4px;word-break:break-all;">${r}</div></div>`;e.innerHTML=[o("Account ID",E(i.id||"\u2014")),o("Member since",nt(i.createdAt)),o("Sign-in methods",E(n)),o("Plan",E(i.isAdmin?"Admin (Unlimited)":t.entitlements.name),"#0070f3"),o("Account status",i.isVerified?"Active \xB7 email verified":"Email not verified",i.isVerified?"#10b981":"#b45309"),o("Workspaces",String(t.usage.workspaces))].join("")}function Kn(){let e=a("#setBillingBlock"),t=_.overview;if(!e||!t)return;let i=t.entitlements,n=t.user.isAdmin||_a.indexOf(i.planKey)>=_a.length-1,o=String(i.currency||"PKR").toUpperCase()==="PKR"?"Rs ":`${String(i.currency||"USD").toUpperCase()} `,s=i.priceMonthly?`${o}${Number(i.priceMonthly).toLocaleString("en-US")}/month`:"Free",r=(l,c)=>{let v=t.usage[l]||0,p=i[l],y=t.user.isAdmin||p===null||p===void 0||p<0||p>=1e6,f=y||p===0?0:Math.min(100,Math.round(v/p*100)),b=f>=90?"#dc2626":f>=70?"#f59e0b":"#0070f3",g=y?`${v.toLocaleString()} \xB7 unlimited`:p===0?'<span style="color:#94a3b8;font-weight:600;">Not in your plan</span>':`${v.toLocaleString()} / ${p.toLocaleString()}`;return`<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;font-size:13px;color:#334155;margin-bottom:4px;"><span>${c}</span><span style="font-weight:700;">${g}</span></div>
      <div style="height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:${y?0:f}%;background:${b};"></div></div></div>`};e.innerHTML=`
    <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:18px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><div style="font-size:15px;font-weight:800;color:#0070f3;">Current plan: ${E(t.user.isAdmin?"Admin (Unlimited)":i.name)}</div>
        <div style="font-size:13px;color:#475569;margin-top:3px;">${E(s)}${t.user.subscriptionDate?` \xB7 since ${nt(t.user.subscriptionDate)}`:""} \xB7 ${t.usage.clicksThisMonth.toLocaleString()} clicks this month \xB7 analytics kept ${i.analyticsRetentionDays} days</div></div>
      ${n?"":'<button type="button" class="auth-submit-btn" id="btnUpgradePlan" style="margin:0;padding:8px 18px;width:auto;">Upgrade plan</button>'}
    </div>
    ${On.map(([l,c])=>r(l,c)).join("")}
    <div style="${he}">Usage updates live. Limits come from your plan.</div>`,a("#btnUpgradePlan")&&(a("#btnUpgradePlan").onclick=()=>typeof window.openCheckoutModal=="function"&&window.openCheckoutModal("pro"))}function Xn(){let e=a("#setSsoBlock"),t=_.overview;if(!e||!t)return;let i=!!t.entitlements.sso||t.user.isAdmin;e.innerHTML=`
    <div style="${xe}margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div><div style="font-weight:700;color:#0b132b;font-size:14px;">SAML 2.0 single sign-on (Okta, Azure AD, Google Workspace)</div>
        <div style="${he}">${i?"Included in your plan. SSO is connected by our team \u2014 email us your IdP metadata to set it up.":`Not included in the ${E(t.entitlements.name)} plan. Available on Enterprise.`}</div></div>
      <a class="sso-btn" style="width:auto;padding:8px 16px;text-decoration:none;" href="mailto:support@healink.store?subject=${encodeURIComponent(i?"Set up SAML SSO":"Enterprise SSO enquiry")}&body=${encodeURIComponent("Account: "+t.user.email)}">${i?"Request setup":"Contact sales"}</a>
    </div>
    <div style="${xe}">
      <div style="font-weight:700;color:#0b132b;font-size:14px;">Mobile deep links (iOS Universal Links / Android App Links)</div>
      <div style="${he}">Not available yet. Short links currently open in the browser, which then hands off to an installed app if the destination site supports it.</div>
    </div>`}function Ha(e){let t=e.entitlements.workspaces>0?e.entitlements.workspaces+1:1,i=_.workspaces.filter(s=>s.userRole==="owner"||s.ownerEmail===e.user.email).length,n=!e.user.isAdmin&&i>=t,o=e.user.isAdmin?"":`${i} of ${t} workspace${t===1?"":"s"} used on the ${E(e.entitlements.name)} plan.`;return`
    <div style="display:flex;gap:8px;flex-wrap:wrap;"><input id="setNewWsName" maxlength="60" placeholder="Workspace name, e.g. Acme Marketing" style="max-width:280px;" ${n?"disabled":""}><button type="button" class="auth-submit-btn" id="btnCreateWs" style="margin:0;padding:8px 16px;width:auto;" ${n?"disabled":""}>Create workspace</button></div>
    ${o||n?`<div style="${he}">${o}${n?" Upgrade to Agency or Enterprise to add client workspaces.":""}</div>`:""}`}function Oa(){let e=a("#setTeamBlock");if(!e||!_.overview)return;let t=_.overview;if(!_.workspaces.length){let l=t.user.isAdmin?"unlimited":t.entitlements.seats;e.innerHTML=`
      <div style="${xe}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${E(t.user.name||t.user.email)} <span style="font-size:11px;color:#10b981;font-weight:700;background:#dcfce7;padding:2px 6px;border-radius:4px;margin-left:6px;">Owner</span></div>
          <div style="font-size:12px;color:#64748b;">${E(t.user.email)} \xB7 personal account</div></div>
      </div>
      ${Ha(t)}
      <div style="${he}">Your ${E(t.user.isAdmin?"admin":t.entitlements.name)} plan includes ${l} seat${l===1?"":"s"} per workspace${l===1?' \u2014 <a href="#" id="lnkTeamUpgrade">upgrade</a> to invite teammates':""}.</div>`,a("#btnCreateWs")&&(a("#btnCreateWs").onclick=Na),a("#lnkTeamUpgrade")&&(a("#lnkTeamUpgrade").onclick=c=>{c.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")});return}let i=_.workspaces.find(l=>String(l._id||l.id)===String(_.wsId))||_.workspaces[0],n=i.userRole||(t.user.isAdmin?"owner":"viewer"),o=n==="owner"||n==="admin"||t.user.isAdmin,s=_.wsDetail||{members:[],pendingInvites:[],seatUsage:null},r=l=>!o||l.role==="owner"||l.userEmail===t.user.email?`<span style="font-size:12px;font-weight:700;color:#475569;text-transform:capitalize;">${E(l.role)}</span>`:`<select class="settings-select set-role" data-uid="${E(String(l.userId))}" style="max-width:120px;padding:4px 8px;">${["admin","editor","viewer"].map(c=>`<option value="${c}" ${l.role===c?"selected":""}>${c[0].toUpperCase()+c.slice(1)}</option>`).join("")}</select>`;e.innerHTML=`
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
      <select id="setWsSelect" class="settings-select" style="max-width:300px;">${_.workspaces.map(l=>`<option value="${E(String(l._id||l.id))}" ${String(l._id||l.id)===String(i._id||i.id)?"selected":""}>${E(l.name)}</option>`).join("")}</select>
      ${s.seatUsage?`<span style="background:#e0f2fe;color:#0284c7;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:700;">${s.seatUsage.used} of ${s.seatUsage.limit} seats used</span>`:""}
      <span style="font-size:12px;color:#64748b;">Your role: <b style="text-transform:capitalize;">${E(n)}</b></span>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${s.members.map(l=>`
        <div style="${xe}display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;${l.status!=="active"?"opacity:.6;":""}">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:#0070f3;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">${E((l.userEmail||"?").slice(0,2).toUpperCase())}</div>
            <div><div style="font-weight:700;color:#0b132b;font-size:14px;">${E(l.userEmail)}${l.userEmail===t.user.email?' <span style="font-size:11px;color:#64748b;">(you)</span>':""}</div>
              <div style="font-size:12px;color:#64748b;">${l.status==="active"?"Active":E(l.status)} \xB7 joined ${nt(l.joinedAt||l.createdAt)}</div></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">${r(l)}
            ${o&&l.role!=="owner"&&l.userEmail!==t.user.email?`<button type="button" class="set-remove-member" data-uid="${E(String(l.userId))}" data-email="${E(l.userEmail)}" style="${ei}">Remove</button>`:""}</div>
        </div>`).join("")}
    </div>
    ${o?`
      ${s.pendingInvites.length?`<h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:0 0 8px;">Pending invitations</h4>
        ${s.pendingInvites.map(l=>`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;">
          <span style="word-break:break-word;"><b style="word-break:break-all;">${E(l.email)}</b> \xB7 ${E(l.role)} \xB7 expires ${nt(l.expiresAt)}</span>
          <button type="button" class="set-revoke-invite" data-id="${E(String(l._id||l.id))}" style="${ei}">Revoke</button></div>`).join("")}`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <input id="setInviteEmail" type="email" placeholder="teammate@company.com" style="max-width:260px;">
        <select id="setInviteRole" class="settings-select" style="max-width:130px;"><option value="viewer">Viewer</option><option value="editor">Editor</option><option value="admin">Admin</option></select>
        <button type="button" class="auth-submit-btn" id="btnInvite" style="margin:0;padding:8px 16px;width:auto;">Send invite</button>
      </div>`:`<div style="${he}">Only owners and admins can invite or change members.</div>`}
    <h4 style="font-size:13px;font-weight:700;color:#475569;text-transform:uppercase;margin:20px 0 8px;">New workspace</h4>
    ${Ha(t)}`,a("#setWsSelect").onchange=l=>{_.wsId=l.target.value;try{localStorage.setItem("hea_settings_ws",_.wsId)}catch{}ot()},e.querySelectorAll(".set-role").forEach(l=>l.onchange=()=>fo(l)),e.querySelectorAll(".set-remove-member").forEach(l=>l.onclick=()=>go(l)),e.querySelectorAll(".set-revoke-invite").forEach(l=>l.onclick=()=>bo(l)),a("#btnInvite")&&(a("#btnInvite").onclick=uo),a("#btnCreateWs")&&(a("#btnCreateWs").onclick=Na)}async function Oe(){let e=await de("GET","/api/account/overview");if(!e.ok){e.status!==401&&w(ue(e,"Could not load your settings"));return}_.overview=e.data,yt(null,{name:e.data.user.name,email:e.data.user.email,plan:e.data.user.plan,isPro:e.data.user.isPro,language:e.data.user.language}),document.documentElement.lang!==(e.data.user.language==="auto"?(navigator.language||"en").split("-")[0]:e.data.user.language)&&_t(e.data.user.language),Vn(),Qn(),Wn(),Ei(),Yn(),Jn(),ja(),Kn(),Xn()}async function ti(){let e=await de("GET","/api/account/sessions");e.ok&&(_.sessions=e.data.sessions||[],Gn())}async function Fa(){let e=await de("GET","/api/workspaces");if(_.workspaces=e.ok?e.data.workspaces||[]:[],_.workspaces.length){let t=null;try{t=localStorage.getItem("hea_settings_ws")}catch{}let i=_.workspaces.map(n=>String(n._id||n.id));_.wsId=i.includes(String(_.wsId))?_.wsId:i.includes(t)?t:i[0],await ot()}else _.wsDetail=null,Oa(),$i(null)}async function ot(){if(!_.wsId)return;let e=await de("GET",`/api/workspaces/${encodeURIComponent(_.wsId)}/members`);_.wsDetail=e.ok?e.data:{members:[],pendingInvites:[],seatUsage:null},Oa(),Zn()}async function Zn(){if(!_.wsId)return $i(null);let e=await de("GET",`/api/workspaces/${encodeURIComponent(_.wsId)}/audit-logs?limit=20`);$i(e)}function $i(e){let t=a("#auditLogsContainer"),i=a("#btnExportAuditLogs");if(!t)return;if(!e){t.innerHTML=`<div style="${he}text-align:center;padding:12px 0;">Audit logs are recorded per team workspace. Create or join a workspace to see them.</div>`,i&&(i.disabled=!0);return}if(!e.ok){t.innerHTML=`<div style="${he}text-align:center;padding:12px 0;">${E(ue(e,"Audit logs are unavailable."))}${e.status===403?' <a href="#" id="lnkAuditUpgrade">See plans</a>':""}</div>`,a("#lnkAuditUpgrade")&&(a("#lnkAuditUpgrade").onclick=o=>{o.preventDefault(),window.openCheckoutModal&&window.openCheckoutModal("pro")}),i&&(i.disabled=!0);return}let n=e.data.logs||[];i&&(i.disabled=n.length===0),t.innerHTML=n.length?n.map(o=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;">
        <span><b>${E(o.actorEmail||"system")}</b> \xB7 ${E(String(o.action).replace(/[._]/g," "))} <span style="color:#64748b;">${E(o.targetType||"")}</span></span>
        <span style="color:#64748b;white-space:nowrap;">${nt(o.createdAt,!0)}</span></div>`).join("")+(e.data.total>n.length?`<div style="${he}">Showing latest ${n.length} of ${e.data.total}. Export CSV for the full page.</div>`:""):`<div style="${he}text-align:center;padding:12px 0;">No events yet.</div>`}async function eo(){let e=a("#btnSaveName"),t=(a("#setDisplayName")?.value||"").trim();if(!t)return w("Display name cannot be empty");ie(e,!0);let i=await de("POST","/api/auth/update-profile",{name:t});if(ie(e,!1),!i.ok)return w(ue(i,"Could not update display name"));yt(null,i.data.user),_.overview.user=i.data.user,ja(),w("Display name updated")}async function to(){let e=a("#btnSaveLanguage"),t=a("#setLanguage")?.value||"auto";ie(e,!0);let i=await de("POST","/api/auth/update-profile",{language:t});if(ie(e,!1),!i.ok)return w(ue(i,"Could not update language"));_.overview.user=i.data.user,yt(null,{language:t}),_t(t),w(`Language set to ${qa[t]}`)}async function io(){let e=a("#btnUpdatePass"),t=a("#setCurPass")?.value||"",i=a("#setNewPass")?.value||"",n=a("#setConfPass")?.value||"";if(!t||!i)return w("Enter your current and new password");if(i.length<8)return w("New password must be at least 8 characters");if(i!==n)return w("New passwords do not match");ie(e,!0,"Updating\u2026");let o=await de("POST","/api/auth/change-password",{currentPassword:t,newPassword:i});if(ie(e,!1),!o.ok)return w(ue(o,"Failed to change password"));yt(o.data.token,o.data.user),["#setCurPass","#setNewPass","#setConfPass"].forEach(r=>{a(r)&&(a(r).value="")});let s=o.data.otherSessionsSignedOut||0;w(`Password changed${s?` \xB7 ${s} other device${s===1?"":"s"} signed out`:""}`),Pi()}async function ao(){let e=a("#set2faBlock"),t=await de("POST","/api/account/2fa/setup");if(!t.ok)return w(ue(t,"Could not start 2FA setup"));e.dataset.mode="setup";let i="";try{let o=window.qrcode(0,"M");o.addData(t.data.otpauthUri),o.make(),i=o.createSvgTag(4,8)}catch{}let n=t.data.secret.replace(/(.{4})/g,"$1 ").trim();e.innerHTML=`
    <div style="${xe}display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
      <div style="background:#fff;border-radius:8px;padding:6px;line-height:0;">${i||'<div style="width:160px;padding:20px;line-height:1.4;font-size:12px;">QR unavailable \u2014 use the key</div>'}</div>
      <div style="flex:1;min-width:220px;">
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin-bottom:6px;">1. Scan with your authenticator app</div>
        <div style="${he}">Can't scan? Enter this key manually:</div>
        <code id="set2faSecret" style="display:inline-block;margin:6px 0 14px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-size:13px;letter-spacing:1px;">${E(n)}</code>
        <button type="button" class="sso-btn" id="btnCopySecret" style="width:auto;padding:4px 10px;font-size:12px;margin-left:6px;">Copy</button>
        <div style="font-weight:700;color:#0b132b;font-size:14px;margin:6px 0;">2. Enter the 6-digit code it shows</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="set2faEnableCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="max-width:140px;">
          <button type="button" class="auth-submit-btn" id="btn2faEnable" style="margin:0;padding:8px 16px;width:auto;">Turn on 2FA</button>
          <button type="button" class="sso-btn" id="btn2faCancel" style="width:auto;padding:8px 14px;">Cancel</button>
        </div>
      </div>
    </div>`,a("#btnCopySecret").onclick=()=>Te(t.data.secret),a("#btn2faCancel").onclick=()=>{e.dataset.mode="",Ei()},a("#btn2faEnable").onclick=async()=>{let o=(a("#set2faEnableCode")?.value||"").trim();if(!/^\d{6}$/.test(o))return w("Enter the 6-digit code from your app");let s=a("#btn2faEnable");ie(s,!0,"Verifying\u2026");let r=await de("POST","/api/account/2fa/enable",{code:o});if(ie(s,!1),!r.ok)return w(ue(r,"That code did not work"));w("Two-factor authentication is on"),Va(r.data.recoveryCodes),Oe()}}function Va(e){let t=a("#set2faBlock");t.dataset.mode="codes",t.innerHTML=`
    <div style="${xe}background:#ecfdf5;border-color:#a7f3d0;">
      <div style="font-weight:800;color:#065f46;font-size:14px;margin-bottom:6px;">Save your recovery codes</div>
      <div style="font-size:13px;color:#065f46;margin-bottom:10px;">Each code works once if you lose your phone. They won't be shown again.</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(120px,max-content));gap:6px 24px;font-family:monospace;font-size:15px;margin-bottom:12px;">${e.map(n=>`<span>${E(n)}</span>`).join("")}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sso-btn" id="btnCopyCodes" style="width:auto;padding:6px 14px;">Copy</button>
        <button type="button" class="sso-btn" id="btnDownloadCodes" style="width:auto;padding:6px 14px;">Download .txt</button>
        <button type="button" class="auth-submit-btn" id="btnCodesDone" style="margin:0;padding:6px 16px;width:auto;">I've saved them</button>
      </div>
    </div>`;let i=`HEA Link recovery codes for ${_.overview?.user?.email||""}
Generated ${new Date().toISOString()}

${e.join(`
`)}
`;a("#btnCopyCodes").onclick=()=>Te(e.join(`
`)),a("#btnDownloadCodes").onclick=()=>Ai(new Blob([i],{type:"text/plain"}),"hea-link-recovery-codes.txt"),a("#btnCodesDone").onclick=()=>{t.dataset.mode="",Ei()}}async function no(){let e=(a("#set2faCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return w("Enter a current 6-digit code from your app");let t=await de("POST","/api/account/2fa/recovery-codes",{code:e});if(!t.ok)return w(ue(t,"Could not generate new codes"));Va(t.data.recoveryCodes),Oe()}async function oo(){let e=(a("#set2faCode")?.value||"").trim(),t=a("#set2faPass")?.value||"";if(!e)return w("Enter an authenticator or recovery code");if(_.overview.user.hasPassword&&!t)return w("Enter your current password");if(!confirm("Turn off two-factor authentication? Your account will be protected by your password only."))return;let i=await de("POST","/api/account/2fa/disable",{code:e,password:t});if(!i.ok)return w(ue(i,"Could not turn off 2FA"));w("Two-factor authentication turned off"),a("#set2faBlock").dataset.mode="",Oe()}async function so(e,t){ie(t,!0,"\u2026");let i=await de("DELETE",`/api/account/sessions/${encodeURIComponent(e)}`);if(!i.ok)return ie(t,!1),w(ue(i,"Could not sign that device out"));w("Device signed out"),ti(),Oe()}async function ro(){if(!confirm("Sign out every other browser and device? You will stay signed in here."))return;let e=a("#btnRevokeOthers");ie(e,!0,"Signing out\u2026");let t=await de("POST","/api/account/sessions/revoke-others");if(ie(e,!1),!t.ok)return w(ue(t,"Could not sign out other sessions"));t.data.token&&yt(t.data.token,null),w(t.data.revoked?`Signed out ${t.data.revoked} other session${t.data.revoked===1?"":"s"}`:"No other active sessions"),ti()}async function lo(){let e=a("#btnSendEmailCode"),t=(a("#setNewEmail")?.value||"").trim();if(!t)return w("Enter the new email address");ie(e,!0,"Sending\u2026");let i=await de("POST","/api/account/email/change-request",{newEmail:t,password:a("#setEmailPass")?.value||void 0,code:(a("#setEmail2fa")?.value||"").trim()||void 0});if(ie(e,!1),!i.ok)return w(ue(i,"Could not start the email change"));w(`Code sent to ${i.data.pendingEmail}`),a("#setEmailBlock").dataset.mode="",await Oe(),a("#setEmailCode")&&a("#setEmailCode").focus()}async function co(){let e=(a("#setEmailCode")?.value||"").trim();if(!/^\d{6}$/.test(e))return w("Enter the 6-digit code");let t=a("#btnConfirmEmail");ie(t,!0,"Confirming\u2026");let i=await de("POST","/api/account/email/confirm",{code:e});if(ie(t,!1),!i.ok)return w(ue(i,"Could not confirm the new email"));yt(i.data.token,i.data.user),w(`Sign-in email changed to ${i.data.user.email}`),Pi()}async function po(){let e=await de("DELETE","/api/account/email/change-request");if(!e.ok)return w(ue(e,"Could not cancel"));w("Email change cancelled"),Oe()}async function ho(e){let t=e.dataset.key;e.disabled=!0;let i=await de("PATCH","/api/account/preferences",{emailPreferences:{[t]:e.checked}});if(e.disabled=!1,!i.ok)return e.checked=!e.checked,w(ue(i,"Could not save preference"));_.overview.user=i.data.user,w("Notification preference saved")}async function Na(){let e=(a("#setNewWsName")?.value||"").trim();if(!e)return w("Enter a workspace name");let t=a("#btnCreateWs");ie(t,!0,"Creating\u2026");let i=await de("POST","/api/workspaces",{name:e});if(ie(t,!1),!i.ok)return w(ue(i,"Could not create workspace"));_.wsId=String(i.data.workspace?._id||i.data.workspace?.id||"");try{localStorage.setItem("hea_settings_ws",_.wsId)}catch{}w("Workspace created"),Fa(),Oe()}async function uo(){let e=(a("#setInviteEmail")?.value||"").trim(),t=a("#setInviteRole")?.value||"viewer";if(!e)return w("Enter an email address to invite");let i=a("#btnInvite");ie(i,!0,"Sending\u2026");let n=await de("POST",`/api/workspaces/${encodeURIComponent(_.wsId)}/invites`,{email:e,role:t});if(ie(i,!1),!n.ok)return w(ue(n,"Could not send the invite"));w(`Invite sent to ${e}`),ot()}async function fo(e){let t=(_.wsDetail.members.find(n=>String(n.userId)===e.dataset.uid)||{}).role;e.disabled=!0;let i=await de("PATCH",`/api/workspaces/${encodeURIComponent(_.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`,{role:e.value});if(e.disabled=!1,!i.ok)return t&&(e.value=t),w(ue(i,"Could not change role"));w("Role updated"),ot()}async function go(e){if(!confirm(`Remove ${e.dataset.email} from this workspace?`))return;ie(e,!0,"\u2026");let t=await de("DELETE",`/api/workspaces/${encodeURIComponent(_.wsId)}/members/${encodeURIComponent(e.dataset.uid)}`);if(!t.ok)return ie(e,!1),w(ue(t,"Could not remove member"));w("Member removed"),ot()}async function bo(e){ie(e,!0,"\u2026");let t=await de("DELETE",`/api/workspaces/${encodeURIComponent(_.wsId)}/invites/${encodeURIComponent(e.dataset.id)}`);if(!t.ok)return ie(e,!1),w(ue(t,"Could not revoke invite"));w("Invitation revoked"),ot()}async function mo(){if(!_.wsId)return;let e=a("#btnExportAuditLogs");ie(e,!0,"Exporting\u2026");try{let t=await fetch(`/api/workspaces/${encodeURIComponent(_.wsId)}/audit-logs?format=csv&limit=100`,{headers:{Authorization:"Bearer "+oe()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error?.message||i.error||"Export failed")}Ai(await t.blob(),`audit-logs-${new Date().toISOString().slice(0,10)}.csv`),w("Audit log exported")}catch(t){w(t.message||"Export failed")}finally{ie(e,!1)}}async function yo(){let e=a("#btnExportData");ie(e,!0,"Preparing\u2026");try{let t=await fetch("/api/account/export",{headers:{Authorization:"Bearer "+oe()}});if(!t.ok){let i=await t.json().catch(()=>({}));throw new Error(i.error||"Export failed")}Ai(await t.blob(),`hea-link-data-${new Date().toISOString().slice(0,10)}.json`),w("Your data export has downloaded")}catch(t){w(t.message||"Export failed")}finally{ie(e,!1)}}function Qa(){let e=_.overview;if(!e)return;let t=a("#setDeleteBlock");t.innerHTML=`
    <div style="${xe}background:#fef2f2;border-color:#fecaca;">
      <div class="create-link-field"><label for="setDelEmail">Type <b>${E(e.user.email)}</b> to confirm</label><input id="setDelEmail" autocomplete="off" style="${Xe}"></div>
      ${e.user.hasPassword?`<div class="create-link-field"><label for="setDelPass">Current password</label><input id="setDelPass" type="password" autocomplete="current-password" style="${Xe}"></div>`:""}
      ${e.security.twoFactorEnabled?'<div class="create-link-field"><label for="setDel2fa">Authenticator code</label><input id="setDel2fa" inputmode="numeric" maxlength="11" style="max-width:200px;"></div>':""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="auth-submit-btn" id="btnConfirmDelete" style="background:#dc2626 !important;margin:0;padding:8px 18px;width:auto;">Permanently delete my account</button>
        <button type="button" class="sso-btn" id="btnCancelDelete" style="width:auto;padding:8px 14px;">Cancel</button>
      </div>
    </div>`,a("#btnCancelDelete").onclick=()=>{t.innerHTML='<button type="button" class="auth-submit-btn" id="btnStartDelete" style="background:#dc2626 !important;width:max-content;padding:10px 24px;">Delete account\u2026</button>',a("#btnStartDelete").onclick=Qa},a("#btnConfirmDelete").onclick=async()=>{let i=a("#btnConfirmDelete");ie(i,!0,"Deleting\u2026");let n=await de("DELETE","/api/account",{confirmEmail:(a("#setDelEmail")?.value||"").trim(),password:a("#setDelPass")?.value||void 0,code:(a("#setDel2fa")?.value||"").trim()||void 0});if(ie(i,!1),!n.ok)return w(ue(n,"Could not delete the account"));Li(),w("Your account has been deleted"),setTimeout(()=>{try{localStorage.clear(),sessionStorage.clear()}catch{}window.location.replace("/")},1200)}}function Pi(){Oe(),ti(),Fa()}function Li(){_.timer&&clearInterval(_.timer),_.timer=null}function vo(){Li(),_.timer=setInterval(()=>{if(!document.getElementById("setSectionProfile"))return Li();document.hidden||(Oe(),ti(),_.wsId&&ot())},qn)}function Wa(e){Ti("settings"),e.innerHTML=Fn();let t=n=>{let o=document.getElementById(n);o&&o.scrollIntoView({behavior:"auto",block:"start"})};Z(".settings-subnav-aside .settings-nav-btn").forEach(n=>{n.onclick=()=>{if(n.dataset.navTab)return window.appShell.navigate(n.dataset.navTab);Z(".settings-subnav-aside .settings-nav-btn").forEach(o=>o.classList.remove("active")),n.classList.add("active"),t(n.dataset.target)}}),Z("#settingsMobileTabs .settings-m-tab").forEach(n=>{n.onclick=()=>{Z("#settingsMobileTabs .settings-m-tab").forEach(o=>o.classList.remove("active")),n.classList.add("active"),t(n.dataset.target)}});let i=document.getElementById("appMainPane");if(i){let n=Z(".settings-content-section[id]"),o=()=>{let s=null;if(window.innerWidth<=767)n.forEach(r=>{r.getBoundingClientRect().top<=160&&(s=r.id)});else{let r=i.scrollTop+140;n.forEach(l=>{l.offsetTop<=r&&(s=l.id)})}!s&&n.length&&(s=n[0].id),s&&(Z(".settings-subnav-aside .settings-nav-btn").forEach(r=>r.classList.toggle("active",r.dataset.target===s)),Z("#settingsMobileTabs .settings-m-tab").forEach(r=>r.classList.toggle("active",r.dataset.target===s)))};i.onscroll=o,window.__heaSettingsWinScroll&&window.removeEventListener("scroll",window.__heaSettingsWinScroll),window.__heaSettingsWinScroll=()=>{document.getElementById("setSectionProfile")&&o()},window.addEventListener("scroll",window.__heaSettingsWinScroll,{passive:!0})}a("#btnSaveName").onclick=eo,a("#btnSaveLanguage").onclick=to,a("#btnRevokeOthers").onclick=ro,a("#btnExportAuditLogs").onclick=mo,a("#btnExportData").onclick=yo,a("#btnStartDelete").onclick=Qa,_.wsDetail=null,Pi(),vo()}var qn,qa,jn,_a,On,_,ue,Ae,mt,xe,he,ei,Xe,Mi=we(()=>{ye();qn=3e4,qa={auto:"Automatic (browser)",en:"English",ur:"\u0627\u0631\u062F\u0648 (Urdu)",ar:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629 (Arabic)"},jn=new Set(["ur","ar"]),_a=["free","pro","business","agency","enterprise"],On=[["links","Short links"],["qrCodes","QR codes"],["bioPages","Bio pages"]],_={overview:null,sessions:[],workspaces:[],wsId:null,wsDetail:null,pendingSecret:null,timer:null};ue=(e,t)=>e.data&&(e.data.error?.message||e.data.error||e.data.message)||t;Ae="font-size:20px;font-weight:800;color:#0b132b;margin:0 0 8px;",mt="color:#64748b;font-size:13px;margin:0 0 16px;line-height:1.5;",xe="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;",he="font-size:12px;color:#64748b;margin-top:6px;",ei="background:#fee2e2;color:#b91c1c;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;",Xe="width:100%;max-width:360px;"});async function Ga(e){let t=[],i="all";function n(){try{return JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token")||""}catch{return""}}function o(p){if(!p)return"";let y=new Date,f=new Date(p),b=Math.floor((y-f)/1e3);if(b<60)return"Just now";let g=Math.floor(b/60);if(g<60)return`${g}m ago`;let x=Math.floor(g/60);if(x<24)return`${x}h ago`;let I=Math.floor(x/24);return I<7?`${I}d ago`:f.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function s(){let p=t.filter(x=>x.unread).length;document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(x=>{x.textContent=p,x.style.display=p>0?"":"none"});let f=document.querySelector('.notif-filter-pill[data-filter="all"]');f&&(f.textContent=`All (${t.length})`);let b=document.querySelector('.notif-filter-pill[data-filter="unread"]');b&&(b.textContent=`Unread (${p})`);let g=document.getElementById("notifCountBadge");g&&(g.textContent=p+" New",g.style.display=p>0?"":"none")}function r(){let p=document.getElementById("notifItemsList");if(!p)return;let y=t;if(i==="unread"?y=t.filter(f=>f.unread):i==="links"?y=t.filter(f=>f.category==="links"):i==="system"&&(y=t.filter(f=>f.category==="system"||f.category==="billing")),y.length===0){p.innerHTML=`
        <div class="notif-empty-state">
          <div class="notif-empty-icon"><img src="/images/bell-3d.svg" alt="" width="56" height="56" style="width:56px;height:56px;object-fit:contain;vertical-align:middle;" /></div>
          <h3 style="font-size:16px;color:#0f172a;margin:0 0 6px 0;">No notifications found</h3>
          <p style="font-size:13px;color:#64748b;margin:0;">You are completely caught up! We will notify you when new clicks or alerts occur.</p>
        </div>
      `;return}p.innerHTML=y.map(f=>`
      <div class="notif-item-card ${f.unread?"unread":""}" data-id="${E(f.id)}">
        <div class="notif-item-icon-box" style="background:${f.iconBg};color:${f.iconColor};">
          ${f.icon}
        </div>
        <div class="notif-item-content">
          <div class="notif-item-header">
            <div style="display:flex;align-items:center;gap:6px;">
              <h4 class="notif-item-title">${E(f.title)}</h4>
              ${f.unread?'<span class="notif-unread-dot" title="Unread"></span>':""}
            </div>
            <span class="notif-item-time">${E(f.time)}</span>
          </div>
          <p class="notif-item-desc">${E(f.desc)}</p>
          <div class="notif-item-footer">
            ${f.actionTab?`
              <button type="button" class="notif-item-cta-btn" data-tab="${E(f.actionTab)}">
                ${E(f.actionLabel)}
              </button>
            `:""}
            <button type="button" class="notif-dismiss-btn" data-dismiss="${E(f.id)}" title="Remove notification" style="margin-left:auto;background:none;border:none;color:#94a3b8;cursor:pointer;font-size:12px;display:flex;align-items:center;gap:4px;">
              \u2715 Dismiss
            </button>
          </div>
        </div>
      </div>
    `).join(""),p.querySelectorAll(".notif-item-cta-btn").forEach(f=>{f.onclick=()=>{let b=f.dataset.tab;b&&ne(b)}}),p.querySelectorAll(".notif-dismiss-btn").forEach(f=>{f.onclick=async()=>{let b=f.dataset.dismiss;t=t.filter(x=>x.id!==b),s(),r(),w("Notification dismissed");let g=n();if(g)try{await fetch(`/api/notifications/${encodeURIComponent(b)}`,{method:"DELETE",headers:{Authorization:"Bearer "+g}})}catch{}}})}e.innerHTML=`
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
        <button type="button" class="notif-filter-pill" data-filter="links">Links, Scans &amp; Visits</button>
        <button type="button" class="notif-filter-pill" data-filter="system">Security &amp; System</button>
      </div>

      <div class="notif-list-container" id="notifItemsList">
        <div style="text-align:center;padding:32px 16px;color:#64748b;font-size:13px;">
          Loading notifications...
        </div>
      </div>
    </div>
  `;let l=n();if(l)try{let p=await fetch("/api/notifications?limit=100",{headers:{Authorization:"Bearer "+l}});if(p.ok){let y=await p.json();Array.isArray(y.notifications)&&(t=y.notifications.map(f=>{let b=String(f.type||""),g=b==="link.click"?{icon:"hi-click",bg:"#e0f2fe",color:"#0A6CFF"}:b==="qr.scan"?{icon:"hi-qr",bg:"#ede9fe",color:"#7c3aed"}:b==="bio.view"?{icon:"hi-eye",bg:"#fce7f3",color:"#db2777"}:null,x=!!g||b.includes("link"),I=b.includes("domain"),z=b.includes("payment");return{id:f.id,category:x?"links":"system",icon:g?`<i class="hi ${g.icon}" aria-hidden="true"></i>`:x?'<i class="hi hi-trending" aria-hidden="true"></i>':I?'<i class="hi hi-globe" aria-hidden="true"></i>':z?'<i class="hi hi-crown" aria-hidden="true"></i>':'<i class="hi hi-bell" aria-hidden="true"></i>',iconBg:g?g.bg:x?"#e0f2fe":I?"#dcfce7":z?"#fef3c7":"#f1f5f9",iconColor:g?g.color:x?"#0A6CFF":I?"#10b981":z?"#d97706":"#64748b",title:f.title,desc:f.body,time:o(f.createdAt),unread:!f.read,actionTab:f.link?f.link.replace(/^#/,""):"",actionLabel:f.link?"View Details \u2192":""}}))}}catch(p){console.warn("Notifications fetch error:",p)}r(),s();let c=document.getElementById("markAllReadBtn");c&&(c.onclick=async()=>{if(t.forEach(p=>{p.unread=!1}),s(),r(),w("All notifications marked as read"),l)try{await fetch("/api/notifications/read",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+l},body:JSON.stringify({all:!0})})}catch{}});let v=document.getElementById("clearAllNotifsBtn");v&&(v.onclick=async()=>{if(confirm("Clear all notifications?")){let p=t.map(y=>y.id);if(t=[],s(),r(),w("All notifications cleared"),l)for(let y of p)fetch(`/api/notifications/${encodeURIComponent(y)}`,{method:"DELETE",headers:{Authorization:"Bearer "+l}}).catch(()=>{})}}),e.querySelectorAll(".notif-filter-pill").forEach(p=>{p.onclick=()=>{e.querySelectorAll(".notif-filter-pill").forEach(y=>y.classList.remove("active")),p.classList.add("active"),i=p.dataset.filter,r()}})}var Ya=we(()=>{ye();Re()});function Ja(e){let t=(e||"").toLowerCase(),i=Le();if(/title|catchy|headline|name|subject/i.test(t))return`<i class="hi hi-bulb" aria-hidden="true"></i> <b>High-Converting Title Recommendations:</b><br><br>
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
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;if(/analytic|click|traffic|conversion|stat|how are/i.test(t)){let n=i.length,o=i.reduce((s,r)=>{let l=typeof r.clicks=="number"?r.clicks:Array.isArray(r.clicks)?r.clicks.length:0;return s+l},0);return`<i class="hi hi-chart" aria-hidden="true"></i> <b>Your Live Workspace Performance:</b><br><br>
\u2022 Total Active Links: <b>${n}</b><br>
\u2022 Total Recorded Clicks: <b>${o}</b><br>
\u2022 Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
\u2022 Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;"><i class="hi hi-bulb" aria-hidden="true"></i> <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`}return`<i class="hi hi-sparkles" aria-hidden="true"></i> <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(e||"").replace(/[<>&"]/g,"")}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, QR scan tips, bio page tips, or click breakdowns!</small>`}function xo(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.08);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#0070f3;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>")}function wo(e,t,i){let n=oe(),o=n?{Authorization:"Bearer "+n}:{},s=document.createElement("div");s.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:12px;padding:12px;margin-top:10px;",s.innerHTML=`
    <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;"><i class="hi hi-zap" aria-hidden="true"></i> Action Confirmation</div>
    <div style="font-size:13px;margin-bottom:10px;line-height:1.45;">${E(t.summary)}</div>
    <div style="display:flex;gap:6px;">
      <button type="button" class="sso-btn" data-act="confirm" style="width:auto;padding:5px 14px;font-size:12px;background:#10b981;color:#ffffff;border:none;">\u2713 Confirm</button>
      <button type="button" class="sso-btn" data-act="cancel" style="width:auto;padding:5px 12px;font-size:12px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;">\u2715 Cancel</button>
    </div>`,e.appendChild(s);let r=l=>{s.innerHTML=l,typeof i=="function"&&i(s.innerHTML)};s.querySelector('[data-act="confirm"]').onclick=async l=>{l.target.disabled=!0,l.target.textContent="Working...";try{let c=await fetch(`/api/assist/actions/${encodeURIComponent(t.actionId)}/confirm`,{method:"POST",headers:o}),v=await c.json().catch(()=>({}));c.ok?(r(`<div style="color:#10b981;font-size:12px;font-weight:700;"><i class="hi hi-check-circle" aria-hidden="true"></i> Done: ${E(v.summary||t.summary)}</div>`),st().catch(()=>{})):(r(`<div style="color:#ef4444;font-size:12px;"><i class="hi hi-warning" aria-hidden="true"></i> ${E(v.error||"Failed")}</div>`),_e(v))}catch(c){r(`<div style="color:#ef4444;font-size:12px;">Error: ${E(c.message)}</div>`)}},s.querySelector('[data-act="cancel"]').onclick=async()=>{await fetch(`/api/assist/actions/${encodeURIComponent(t.actionId)}/cancel`,{method:"POST",headers:o}).catch(()=>{}),r('<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>')}}function Ka(e){let i=Le().reduce((B,H)=>B+(parseInt(H.clicks,10)||0),0);i===0&&(i=24892),e.innerHTML=`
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
                <div class="agent-name">HEA Neural Assistant</div>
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
                  Hello <b>${(k.appUser.name||"Fury").split(" ")[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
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
              <button type="submit" class="assist-send-btn header-primary-btn" id="assistPageSubmit" title="Send message" style="background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border-radius:99px !important;padding:8px 18px !important;border:none !important;font-weight:700 !important;font-size:13px !important;cursor:pointer !important;display:inline-flex !important;align-items:center !important;gap:4px !important;">
                <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">Send</span> \u2197
              </button>
            </div>
          </form>
        </div>

        <!-- RIGHT: Gemini-style White Recent Chats Sidebar -->
        <aside class="assist-tools-col assist-recent-sidebar bento-card">
          <div class="recent-sidebar-top">
            <div class="recent-sidebar-brand">
              <span class="recent-brand-spark"><i class="hi hi-sparkles" aria-hidden="true"></i></span>
              <span>Recent Chats</span>
            </div>
            <button type="button" class="recent-new-chat-btn" id="assistNewChatBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span>New chat</span>
            </button>
            <div class="recent-search-wrap">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" id="assistRecentSearch" class="recent-search-input" placeholder="Search chats..." autocomplete="off">
            </div>
          </div>

          <div class="recent-chats-section-label">All</div>
          <div class="recent-chats-list" id="assistRecentChatsList"></div>
        </aside>
      </div>
    </div>
  `;let n=a("#assistPageForm"),o=a("#assistPageInput"),s=a("#assistPageLog"),r=a("#assistResetBtn"),l=a("#assistNewChatBtn"),c=a("#assistRecentChatsList"),v=a("#assistRecentSearch"),p="hea_assist_recent_chats_v1",y=()=>{try{let B=localStorage.getItem(p),H=B?JSON.parse(B):[];return Array.isArray(H)?H:[]}catch{return[]}},f=B=>{try{localStorage.setItem(p,JSON.stringify(B.slice(0,30)))}catch{}},b=y(),g=b[0]?.id||null,x="",I=s?s.innerHTML:"",z=B=>{if(s){if(!B||!Array.isArray(B.messages)||B.messages.length===0){s.innerHTML=I;return}s.innerHTML=B.messages.map(H=>H.role==="user"?`
      <div class="assist-msg user">
        <div class="msg-avatar">${(k.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
        <div class="msg-body">
          <div class="msg-text">${H.html}</div>
          <div class="msg-time">${H.time||"Just now"} \xB7 You</div>
        </div>
      </div>`:`
      <div class="assist-msg ai">
        <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
        <div class="msg-body">
          <div class="msg-text">${H.html}</div>
          <div class="msg-time">${H.time||"Just now"} \xB7 Neural Core v2.5</div>
        </div>
      </div>`).join(""),s&&(s.scrollTop=s.scrollHeight)}},C=()=>{if(!c)return;let B=x.trim().toLowerCase(),H=B?b.filter(u=>(u.title||"").toLowerCase().includes(B)):b;if(H.length===0){c.innerHTML=`<div class="recent-chats-empty">${B?"No matching chats":"No recent chats yet.<br>Ask HEA Assist to start one!"}</div>`;return}c.innerHTML=H.map(u=>`
      <div class="recent-chat-item ${u.id===g?"active":""}" data-chat-id="${u.id}">
        <span class="recent-chat-title">${(u.title||"New chat").replace(/[<>&"]/g,"")}</span>
        <button type="button" class="recent-chat-del" data-del-id="${u.id}" title="Delete chat" aria-label="Delete chat">\u2715</button>
      </div>
    `).join(""),c.querySelectorAll(".recent-chat-item").forEach(u=>{u.onclick=L=>{L.target.closest(".recent-chat-del")||(g=u.dataset.chatId,z(b.find(m=>m.id===g)),C())}}),c.querySelectorAll(".recent-chat-del").forEach(u=>{u.onclick=L=>{L.stopPropagation();let m=u.dataset.delId;b=b.filter(T=>T.id!==m),f(b),g===m&&(g=b[0]?.id||null,z(b[0]||null)),C(),w("Chat removed")}})};g&&z(b.find(B=>B.id===g)),C(),v&&(v.oninput=()=>{x=v.value||"",C()}),l&&(l.onclick=()=>{g=null,z(null),C(),o&&o.focus()});let D=()=>{s&&(s.scrollTop=s.scrollHeight)};function q(B){if(!B||!s)return;let H=B.replace(/[<>&"]/g,""),u=b.find(M=>M.id===g);if(!u){let M=H.trim();u={id:"chat_"+Date.now(),title:M.length>36?M.slice(0,36)+"\u2026":M,messages:[]},b.unshift(u),g=u.id}u.messages.length===0&&(s.innerHTML=""),u.messages.push({role:"user",html:H,time:"Just now"}),f(b),C();let L=document.createElement("div");L.className="assist-msg user",L.innerHTML=`
      <div class="msg-avatar">${(k.appUser.name||"FZ").slice(0,2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${B.replace(/[<>&"]/g,"")}</div>
        <div class="msg-time">Just now \xB7 You</div>
      </div>
    `,s.appendChild(L),D();let m=document.createElement("div");m.className="assist-msg ai is-typing",m.innerHTML=`
      <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `,s.appendChild(m),D();let T=M=>{let j=document.createElement("div");return j.className="assist-msg ai",j.innerHTML=`
        <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
        <div class="msg-body">
          <div class="msg-text">${M}</div>
          <div class="msg-time">Just now \xB7 HEA Assist</div>
        </div>
      `,s.appendChild(j),D(),j.querySelector(".msg-text")},Y=M=>{let j=b.find(se=>se.id===u.id);j&&(j.messages.push({role:"ai",html:M,time:"Just now"}),f(b))};(async()=>{let M=null,j=!1;try{let ee=oe(),X=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...ee?{Authorization:"Bearer "+ee}:{}},body:JSON.stringify({message:B,conversationId:u.convId||void 0,stream:!1})});M=await X.json().catch(()=>({})),j=X.ok}catch{M=null}if(m.parentNode&&m.parentNode.removeChild(m),j&&M&&M.isFallback&&M.generic){let ee=Ja(B);T(ee),Y(ee);return}if(j&&M){M.conversationId&&(u.convId=M.conversationId,f(b));let ee=xo(M.reply||"Done."),X=T(ee);Y(ee),M.pendingAction&&X&&wo(X,M.pendingAction,J=>Y(J)),D();return}if(M&&M.error){let ee=`<span style="color:#ef4444;"><i class="hi hi-warning" aria-hidden="true"></i> ${E(M.error)}</span>`;T(ee),Y(ee),_e(M);return}let se=Ja(B);T(se),Y(se)})()}n&&o&&(n.onsubmit=B=>{B.preventDefault();let H=o.value.trim();H&&(o.value="",q(H))}),Z(".assist-chip").forEach(B=>{B.onclick=()=>{let H=B.dataset.prompt;H&&q(H)}}),Z(".preset-prompt-btn").forEach(B=>{B.onclick=()=>{let H=B.dataset.preset;H&&q(H)}}),r&&s&&(r.onclick=()=>{s.innerHTML=`
        <div class="assist-msg ai">
          <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now \xB7 Neural Core</div>
          </div>
        </div>
      `,w("Chat session cleared")})}function Xa(){let e=a("#drawerChatForm"),t=a("#drawerChatInput"),i=a("#drawerChatLog");if(!e||!t||!i)return;let n=()=>{let l=i.closest(".drawer-body")||i;l.scrollTop=l.scrollHeight,i.scrollTop=i.scrollHeight},o=i.closest(".drawer-body");o&&(o.setAttribute("data-lenis-prevent","true"),o.addEventListener("wheel",l=>l.stopPropagation(),{passive:!0}));let s=a("#appSidebar");s&&(s.setAttribute("data-lenis-prevent","true"),s.addEventListener("wheel",l=>l.stopPropagation(),{passive:!0}));async function r(l){if(!l)return;let c=document.createElement("div");c.className="drawer-chat-bubble user",c.textContent=l,i.appendChild(c);let v=document.createElement("div");v.className="drawer-chat-bubble ai",v.innerHTML='<span style="opacity:0.7"><i class="hi hi-sparkles" aria-hidden="true"></i> Thinking with HEA Assist...</span>',i.appendChild(v),n(),t.value="";try{let p=oe(),y=await fetch("/api/assist/chat",{method:"POST",headers:{"Content-Type":"application/json",...p?{Authorization:"Bearer "+p}:{}},body:JSON.stringify({message:l,conversationId:window.__assistConvId||void 0,stream:!1})}),f=await y.json();if(!y.ok){let g=String(f.error||"Failed to communicate with HEA Assist.").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");v.innerHTML=`<span style="color:#ef4444;"><i class="hi hi-warning" aria-hidden="true"></i> ${g}</span>`,_e(f),n();return}f.conversationId&&(window.__assistConvId=f.conversationId);let b=(f.reply||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*(.*?)\*/g,"<i>$1</i>").replace(/`([^`]+)`/g,'<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">$1</a>').replace(/\n/g,"<br>");if(v.innerHTML=b,f.pendingAction){let g=f.pendingAction,x=document.createElement("div");x.style.cssText="background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);",x.innerHTML=`
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;"><i class="hi hi-zap" aria-hidden="true"></i> Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${E(g.summary)}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${E(g.actionId)}">\u2713 Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${E(g.actionId)}">\u2715 Cancel</button>
          </div>
        `,v.appendChild(x);let I=x.querySelector('[id^="btnConf_"]'),z=x.querySelector('[id^="btnCanc_"]');I.onclick=async()=>{I.disabled=!0,I.textContent="Executing...";try{let C=await fetch(`/api/assist/actions/${encodeURIComponent(g.actionId)}/confirm`,{method:"POST",headers:{...p?{Authorization:"Bearer "+p}:{}}}),D=await C.json();C.ok?(x.innerHTML=`<div style="color:#10b981;font-size:12px;font-weight:700;"><i class="hi hi-check-circle" aria-hidden="true"></i> Confirmed: ${E(D.summary)}</div>`,ii()):x.innerHTML=`<div style="color:#ef4444;font-size:12px;"><i class="hi hi-warning" aria-hidden="true"></i> ${E(D.error||"Failed")}</div>`}catch(C){x.innerHTML=`<div style="color:#ef4444;font-size:12px;">Error: ${E(C.message)}</div>`}},z.onclick=async()=>{z.disabled=!0;try{await fetch(`/api/assist/actions/${encodeURIComponent(g.actionId)}/cancel`,{method:"POST",headers:{...p?{Authorization:"Bearer "+p}:{}}}),x.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Action cancelled</div>'}catch{x.innerHTML='<div style="color:#64748b;font-size:12px;">\u2715 Cancelled</div>'}}}n()}catch(p){v.innerHTML=`<span style="color:#ef4444;">Network error: ${E(p.message)}</span>`,n()}}e.onsubmit=l=>{l.preventDefault();let c=t.value.trim();c&&r(c)},Z(".drawer-chip-btn").forEach(l=>{l.onclick=()=>{let c=l.getAttribute("data-prompt")||l.textContent.trim();r(c)}})}var Za=we(()=>{ye();Re();St()});function ii(){return ne(k.activeTab||"home")}function ne(e,t){if(Si().catch(()=>{}),e==="domains"||e==="custom-domains"||e==="campaigns"||e==="integrations"||e==="keys"){e="dashboard";try{history.replaceState(null,"","#dashboard")}catch{}}if(!rt()){document.body.classList.remove("app-mode");let v=a("#appShell");v&&(v.hidden=!0),window.location.href="/#login";return}document.body.classList.add("app-mode");let i=a("#appShell");i&&(i.hidden=!1),e||(e="home"),(e==="dashboard"||e==="app")&&(e="home"),Ii={tab:e,at:Date.now()},k.activeTab=e;try{Ti(e)}catch(v){console.warn("Error in updateDrawerForTab:",v)}Z("#sidebarNav .sidebar-nav-item").forEach(v=>{v.classList.toggle("active",v.dataset.tab===e)}),Z(".mobile-tab-item[data-tab]").forEach(v=>{let p=v.dataset.tab,y=p===e||p==="home"&&(e==="dashboard"||e==="app")||p==="links"&&e==="create-link"||p==="qr"&&e==="qr-detail";v.classList.toggle("active",y)});let n=a("#appSidebar")||a(".app-sidebar");n&&n.classList.remove("mobile-open","open");let o=a("#sidebarBackdrop");o&&(o.hidden=!0);let s=a("#topbarTitle"),r=a("#topbarSubtitle");if(s){let v={home:"Dashboard",links:"Links","create-link":"Create Link",qr:"QR Codes","qr-detail":"QR Code Details",pages:"Bio Pages",analytics:"Analytics",settings:"Settings",assist:"HEA Assist AI",notifications:"Notifications",resources:"Help & Resources"};s.textContent=v[e]||"Dashboard"}r&&(e==="notifications"?(r.textContent="Stay updated with link clicks, domain verifications, and system alerts",r.style.display="block"):e==="home"?(r.textContent="Track, manage and grow your links",r.style.display="block"):r.style.display="none");let l=a("#topbarRangeWrap");l&&(l.style.display=e==="home"?"inline-flex":"none");let c=a("#appMainPane");if(c){c.scrollTop=0;try{switch(e){case"home":Gt(c);break;case"create-link":Oi(c);break;case"links":li(c),st().then(()=>{k.activeTab==="links"&&li(c)}).catch(()=>{});break;case"qr":Pt(c),st().then(()=>Bi()).then(()=>{k.activeTab==="qr"&&Pt(c)}).catch(()=>{});break;case"qr-detail":Xi(c,t||k.activeQrId);break;case"pages":Bt(c,null,t),Di().then(()=>{k.activeTab==="pages"&&Ea(c)}).catch(()=>{});break;case"analytics":Ba(c);break;case"settings":Wa(c);break;case"notifications":Ga(c);break;case"assist":Ka(c);break;default:Gt(c)}}catch(v){console.error("Error rendering dashboard view:",e,v);try{Gt(c)}catch{}}try{_i()}catch{}e==="settings"?c&&(c.classList.remove("page-switching"),c.style.opacity="1",c.style.transform="none"):!(typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)")?.matches)&&c?(c.classList.remove("page-switching"),c.offsetWidth,c.classList.add("page-switching"),setTimeout(()=>{c.classList.remove("page-switching"),c.style.opacity="1",c.style.transform="none"},250)):c&&(c.style.opacity="1",c.style.transform="none"),c&&!c._hasScrollShadowListener&&(c._hasScrollShadowListener=!0,c.addEventListener("scroll",()=>{let v=c.scrollTop>8,p=c.querySelector(".view-header");p&&p.classList.toggle("has-scroll-shadow",v)},{passive:!0})),window._hasDashScrollShadowListener||(window._hasDashScrollShadowListener=!0,window.addEventListener("scroll",()=>{let v=(window.scrollY||window.pageYOffset||0)>8,p=document.querySelector(".app-topbar");p&&p.classList.toggle("has-scroll-shadow",v)},{passive:!0}))}}function zi(){let e=a("#appSidebar")||a(".app-sidebar"),t=a("#sidebarToggleBtn"),i=a("#sidebarBackdrop");function n(u){if(!e)return;let L=typeof u=="boolean"?u:!e.classList.contains("mobile-open");e.classList.toggle("mobile-open",L),e.classList.toggle("open",L),i&&(i.hidden=!L)}i&&(i.onclick=()=>n(!1)),t&&e&&(t.onclick=u=>{u.stopPropagation(),n()},document.addEventListener("click",u=>{e.classList.contains("mobile-open")&&!e.contains(u.target)&&u.target!==t&&n(!1)}));let o=a("#mobileTabCreateBtn");o&&(o.onclick=()=>{n(!1),vt()});let s=a("#mobileTabMoreBtn");s&&(s.onclick=()=>{n()}),Z(".mobile-tab-item[data-tab]").forEach(u=>{u.onclick=L=>{L.preventDefault(),n(!1);let m=u.dataset.tab;Z(".mobile-tab-item").forEach(T=>T.classList.remove("active")),u.classList.add("active"),location.hash=m==="home"?"#dashboard":"#"+m,ne(m)}}),Z("#sidebarNav .sidebar-nav-item").forEach(u=>{u.onclick=L=>{L.preventDefault(),e&&e.classList.remove("open");let m=u.dataset.tab;if(m==="assist"){let T=a("#appAssistDrawer");T&&(T.hidden=!0)}location.hash=m==="home"?"#dashboard":"#"+m,ne(m)}});let r=a("#sidebarCollapseBtn");r&&e&&(r.onclick=u=>{u&&u.stopPropagation(),e.classList.toggle("expanded"),e.classList.toggle("collapsed",!e.classList.contains("expanded"));let L=e.classList.contains("expanded");r.textContent=L?"\u2039":"\u203A",r.title=L?"Collapse sidebar":"Expand sidebar"});let l=a("#sidebarCreateBtn");l&&(l.onclick=vt);let c=a("#whatModalClose");c&&(c.onclick=Pe);let v=a("#whatModal");v&&(v.onclick=u=>{u.target===v&&Pe()});let p=a("#optCreateLink");p&&(p.onclick=()=>{Pe(),location.hash="#create-link",ne("create-link")});let y=a("#optCreateQR");y&&(y.onclick=()=>{Pe(),location.hash="#qr",ne("qr")});let f=a("#optCreatePage");f&&(f.onclick=()=>{Pe(),location.hash="#pages",ne("pages","create")}),window.addEventListener("keydown",u=>{u.target.tagName==="INPUT"||u.target.tagName==="TEXTAREA"||v&&!v.hidden&&((u.key==="l"||u.key==="L")&&(Pe(),location.hash="#create-link",ne("create-link")),(u.key==="q"||u.key==="Q")&&(Pe(),location.hash="#qr",ne("qr")))});let b=a("#topbarNotifBtn");b&&(b.onclick=u=>{u.preventDefault(),location.hash="#notifications",ne("notifications")});let g=a("#assistToggleBtn"),x=a("#appAssistDrawer"),I=a("#drawerCloseBtn");if(g&&x&&(g.onclick=()=>{if(k.activeTab==="settings"){let u=a("#drawerAiContent"),L=a("#drawerSettingsContent"),m=a("#drawerChatForm"),T=a("#drawerTitle");window.innerWidth<=768?x.hidden=!x.hidden:u&&u.hidden?(u.hidden=!1,m&&(m.style.display=""),L&&(L.hidden=!0),T&&(T.innerHTML='<span><i class="hi hi-sparkles" aria-hidden="true"></i></span> HEA Assist')):(u&&(u.hidden=!0),m&&(m.style.display="none"),L&&(L.hidden=!1),T&&(T.innerHTML='<span><i class="hi hi-settings" aria-hidden="true"></i></span> Settings'))}else x.hidden=!x.hidden;!x.hidden&&window.innerWidth<=768?document.body.style.overflow="hidden":document.body.style.overflow=""}),I&&x){let u=()=>{x.hidden=!0,document.body.style.overflow="";let L=document.querySelector("#sidebarAssistItem");L&&L.classList.remove("active-drawer")};I.onclick=u,I.ontouchstart=L=>{L.preventDefault(),u()},window.addEventListener("keydown",L=>{L.key==="Escape"&&x&&!x.hidden&&u()}),document.addEventListener("click",L=>{!x.hidden&&window.innerWidth<=768&&(x.contains(L.target)||g&&g.contains(L.target)||u())})}if(Xa(),Z(".topbar-upgrade-btn").forEach(u=>{u.onclick=()=>{typeof window.openCheckoutModal=="function"?window.openCheckoutModal("pro"):location.hash="#pricing"}}),k.appUser.isPro){let u=a("#sidebarOrgName");u&&(u.innerHTML=`${(k.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO <i class="hi hi-crown" aria-hidden="true"></i></span>`),Z(".topbar-upgrade-btn").forEach(L=>{L.innerHTML='<i class="hi hi-crown" aria-hidden="true"></i> PRO Active',L.style.background="linear-gradient(135deg, #eab308, #ca8a04)"})}let z=a("#sidebarLogoutBtn");z&&(z.onclick=async()=>{let u=oe();try{await fetch("/api/auth/logout",{method:"POST",headers:u?{Authorization:"Bearer "+u}:{}})}catch{}xt(),Wi(null),w("Logged out successfully"),window.location.href="/"});let C=()=>{let u=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!rt()){u===""||u==="home"?window.location.replace("/"):u==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let L=["dashboard","create-link","links","qr","qr-detail","pages","analytics","settings","assist","notifications","app"];if(!u||u==="home"||u==="app"||u==="login"||u==="signup"){location.hash="#dashboard";return}if(u==="checkout"){location.hash="#dashboard",typeof window.openCheckoutModal=="function"&&setTimeout(()=>window.openCheckoutModal("pro"),150);return}if(L.includes(u)){document.body.classList.add("app-mode");let m=a("#appShell");m&&(m.hidden=!1);let T=u==="dashboard"||u==="app"?"home":u;if(Ii.tab===T&&Date.now()-Ii.at<1e3)return;ne(T)}};window.addEventListener("hashchange",C);let D=(location.hash.slice(1)||"").split("?")[0].toLowerCase();if(!rt()){D===""||D==="home"?window.location.replace("/"):D==="signup"?window.location.replace("/#signup"):window.location.replace("/#login");return}let q=["dashboard","create-link","links","qr","qr-detail","pages","analytics","campaigns","domains","integrations","settings","keys","assist","notifications","app"];document.body.classList.add("app-mode");let B=a("#appShell");B&&(B.hidden=!1),lt(k.appUser),Ui().then(u=>{u&&st().catch(()=>{})});let H=null;try{H=sessionStorage.getItem("hea_pending_checkout"),H&&sessionStorage.removeItem("hea_pending_checkout")}catch{}!D||D==="home"||D==="app"||D==="login"||D==="signup"||D==="checkout"?(location.hash="#dashboard",ne("home")):D==="checkout-success"?ne("home"):q.includes(D)?ne(D==="dashboard"?"home":D):(location.hash="#dashboard",ne("home")),(D==="checkout"||H)&&setTimeout(()=>{typeof window.openCheckoutModal=="function"&&window.openCheckoutModal(H||"pro")},250)}var Ii,Re=we(()=>{ye();Ki();St();Yt();Kt();Da();Mi();Ya();Za();At();Ii={tab:"",at:0}});var Ci={};ln(Ci,{$:()=>a,$$:()=>Z,cleanSafeStr:()=>ct,clearStoredSession:()=>xt,closeWhatModal:()=>Pe,copy:()=>Te,deleteLink:()=>ji,deletePage:()=>Hi,deleteQr:()=>Ni,escapeHtml:()=>E,exportAnalyticsCSV:()=>Dt,fetchOnlineShortUrl:()=>ko,formatNumber:()=>Me,formatTrend:()=>He,formatWithCommas:()=>ut,generateShortSlug:()=>De,getAuthToken:()=>oe,getJwtPayload:()=>en,getStoredLinks:()=>Le,getStoredPages:()=>bt,handleUnauthorizedSession:()=>ve,initDashboard3DMotion:()=>_i,isJwtExpired:()=>Ri,isUserAuthenticated:()=>rt,isVipEmail:()=>ai,normalizeLinkItem:()=>Ze,openWhatModal:()=>vt,refreshAuthTokenIfNeeded:()=>Ui,renderProLockScreen:()=>So,safeHref:()=>qt,setAppUser:()=>lt,setProStatus:()=>Et,state:()=>k,syncLinksFromServer:()=>st,syncPagesFromServer:()=>Di,syncQrsFromServer:()=>Bi,toast:()=>w,updateDisplayName:()=>qi,withScheme:()=>et});function ai(e){return e?typeof e=="object"?e.role==="admin"||!!e.isAdmin:k.appUser&&(k.appUser.role==="admin"||!!k.appUser.isAdmin):!1}function De(e=6){let t="23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ",i="";for(let n=0;n<e;n++)i+=t.charAt(Math.floor(Math.random()*t.length));return i}async function ko(e,t){if(!e)return null;let i=e.trim();/^https?:\/\//i.test(i)||(i="https://"+i);let n=t||De(6);try{let o=new AbortController,s=setTimeout(()=>o.abort(),8e3),r=await fetch("/api/shorten-online",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:i,slug:n}),signal:o.signal});if(clearTimeout(s),r.ok){let l=await r.json();if(l.shortUrl&&/^https?:\/\//i.test(l.shortUrl)&&l.shortUrl!==i)return l.shortUrl}}catch{}return null}function xt(){try{sessionStorage.removeItem("hea_session"),localStorage.removeItem("hea_session"),sessionStorage.removeItem("hea_token"),localStorage.removeItem("hea_token"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain"),localStorage.removeItem("hea_assist_recent_chats_v1"),localStorage.removeItem("hea_settings_ws"),localStorage.removeItem("hea_free_chat_count")}catch{}k.cachedLinks=[],k.cachedBios=[],k.appUser.name="",k.appUser.email="",k.appUser.isPro=!1,k.appUser.isAdmin=!1,k.appUser.plan="Free"}function Ri(e){try{if(!e||typeof e!="string")return!0;let t=e.split(".");if(t.length!==3)return!0;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";let n=JSON.parse(atob(i));return!!(!n||n.exp&&Date.now()>=n.exp*1e3)}catch{return!0}}function en(e){try{if(!e||typeof e!="string")return null;let t=e.split(".");if(t.length!==3)return null;let i=t[1].replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";return JSON.parse(atob(i))}catch{return null}}function ve(){xt(),window.location.replace("/#login")}function rt(){try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(!e)return!1;let t=JSON.parse(e),i=t&&t.token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||"";return!t||!t.isVerified||!t.email||t.email==="john@example.com"||!i||Ri(i)?(xt(),!1):(lt(t),!0)}catch{return xt(),!1}}function lt(e){if(!e)return;let t=(k.appUser.email||"").toLowerCase().trim(),i=(e.email||"").toLowerCase().trim();if(i&&t&&t!==i){k.cachedLinks=[],k.cachedBios=[];try{localStorage.removeItem("hea_qrs"),localStorage.removeItem("hea_bios"),localStorage.removeItem("hea_custom_domain")}catch{}}e.name&&(k.appUser.name=e.name),e.email&&(k.appUser.email=e.email.toLowerCase().trim()),e.city&&(k.appUser.city=e.city),e.isp&&(k.appUser.isp=e.isp),e.email&&ai(e.email)?(k.appUser.isPro=!0,k.appUser.isAdmin=!0,k.appUser.plan="Unlimited"):e.isPro?(k.appUser.isPro=!0,k.appUser.isAdmin=!!e.isAdmin,k.appUser.plan=e.plan||"Core PRO"):(k.appUser.isPro=!1,k.appUser.isAdmin=!!e.isAdmin,k.appUser.plan=e.plan||"Free");let n=k.appUser.name||"Account",o=a("#sidebarUserName");o&&(o.textContent=n);let s=a("#sidebarUserEmail");s&&(s.textContent=k.appUser.email||"");let r=a("#topbarAvatar");if(r){let y=n.split(" ").map(f=>f[0]).join("").slice(0,2).toUpperCase()||"HA";r.textContent=y,r.title=n}let l=a("#sidebarAvatar");if(l){let y=n.split(" ").map(b=>b[0]).join("").slice(0,2).toUpperCase()||"HA";l.textContent=y,l.setAttribute("data-tooltip",`${n} \xB7 ${k.appUser.email||""}`);let f=a("#sidebarUserLink");f&&f.setAttribute("data-tooltip",`${n} \xB7 ${k.appUser.email||""}`)}let c=a("#sidebarUserOrg");if(c){let y=n.split(" ")[0],f=k.appUser.email&&ai(k.appUser.email),b=f?"UNLIMITED VIP":k.appUser.isPro?"PRO":"FREE",g=f?"background:linear-gradient(135deg,#D4FF24,#10b981);color:#060b18;font-weight:800;":"";c.innerHTML=`${y}'s Workspace <span class="verified-tag" style="font-size:9px;padding:2px 6px;${g}">${b}</span>`}let v=a("#homeGreetingUser");v&&(v.textContent=`Hi ${n.split(" ")[0]},`);let p=a("#topbarProBadge");p&&(p.setAttribute("role","button"),p.setAttribute("tabindex","0"),p.style.cursor="pointer",k.appUser.isPro?(p.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${E(k.appUser.plan||"Pro Active")}`,p.dataset.planState="pro",p.style.background="linear-gradient(135deg, #eab308, #ca8a04)",p.style.color="#ffffff",p.style.borderColor="transparent"):(p.innerHTML='<span><i class="hi hi-crown" aria-hidden="true"></i></span> Free Plan \xB7 Upgrade',p.dataset.planState="free",p.style.background="linear-gradient(135deg, #0070f3, #0050d0)",p.style.color="#ffffff",p.style.borderColor="transparent"));try{let y=Date.now();if(!window.__heaNotifSyncAt||y-window.__heaNotifSyncAt>3e4){let b=JSON.parse(localStorage.getItem("hea_session")||"{}").token||localStorage.getItem("hea_token")||sessionStorage.getItem("hea_token");b&&(window.__heaNotifSyncAt=y,fetch("/api/notifications/unread-count",{headers:{Authorization:"Bearer "+b}}).then(g=>g.json()).then(g=>{g&&typeof g.unreadCount=="number"&&document.querySelectorAll(".topbar-notif-badge, #topbarNotifBadge").forEach(I=>{I.textContent=g.unreadCount,I.style.display=g.unreadCount>0?"":"none"})}).catch(()=>{}))}}catch{}}function ct(e,t=""){return typeof e!="string"?t:e.replace(/\[object\s+Object\],?/gi,"").replace(/\bundefined\b/gi,"").trim()||t}function Ze(e){if(!e||typeof e!="object")return null;let t=window.location.origin,i={...e};i.id=i._id||i.id||"lnk_"+Date.now(),i.title=ct(i.title,"Untitled Link"),i.slug=ct(i.slug,De(6)),i.dest=ct(i.dest,""),i.url=ct(i.url,""),i.realShort=ct(i.realShort,""),i.tag=ct(i.tag,"Website"),!i.dest&&i.url&&(i.dest=i.url);let n=t+"/"+i.slug;if((!i.realShort||i.realShort===i.dest||i.realShort.includes("da.gd")||i.realShort.includes("tinyurl.com")||i.realShort.includes("is.gd")||i.realShort.length>60)&&(i.realShort=n),(!i.url||i.url===i.dest||i.url.length>60)&&(i.url=n),Array.isArray(i.clicks))i.clicks=i.clicks.length;else if(i.clicks&&typeof i.clicks=="object")i.clicks=Object.keys(i.clicks).length;else if(typeof i.clicks!="number"){let o=parseInt(i.clicks,10);i.clicks=isNaN(o)?0:o}if(typeof i.scans!="number"){let o=parseInt(i.scans,10);i.scans=isNaN(o)?0:o}return i}function Le(){return k.cachedLinks}function oe(){try{return JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}").token||sessionStorage.getItem("hea_token")||localStorage.getItem("hea_token")||""}catch{return""}}async function Ui(){try{let e=oe();if(!e||Ri(e))return ve(),!1;let t=en(e);if((t&&t.exp?t.exp*1e3-Date.now():0)>24*60*60*1e3)return!0;let n=await fetch("/api/auth/refresh",{method:"POST",headers:{Authorization:"Bearer "+e}});if(n.status===401||n.status===404)return ve(),!1;if(n.ok){let o=await n.json();if(o&&o.token){let s=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),l={...s?JSON.parse(s):{},...o.user||{},isVerified:!0,token:o.token};localStorage.setItem("hea_session",JSON.stringify(l)),sessionStorage.setItem("hea_session",JSON.stringify(l)),localStorage.setItem("hea_token",o.token),sessionStorage.setItem("hea_token",o.token),lt(l)}}return!0}catch{return!0}}async function st(){try{let e=oe();if(!e)return k.cachedLinks=[],k.cachedLinks;let t=await fetch("/api/links",{headers:{Authorization:"Bearer "+e}});if(t.status===401)return ve(),k.cachedLinks;if(!t.ok)return k.cachedLinks;let i=await t.json();return i&&Array.isArray(i.links)&&(k.cachedLinks=i.links.map(Ze).filter(Boolean)),k.cachedLinks}catch{return k.cachedLinks}}async function Bi(){try{localStorage.removeItem("hea_qrs");let e=oe();if(!e)return;let t=await fetch("/api/qrs",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ve();return}if(!t.ok)return;await t.json()}catch{}}async function Di(){try{localStorage.removeItem("hea_bios");let e=oe();if(!e){k.cachedBios=[];return}let t=await fetch("/api/bios",{headers:{Authorization:"Bearer "+e}});if(t.status===401){ve();return}if(!t.ok)return;let i=await t.json();if(i&&Array.isArray(i.bios)){let n=window.location.origin;k.cachedBios=i.bios.map(o=>({...o,id:o._id||o.id||o.slug,url:o.url||`${n}/m/${o.slug}`}))}}catch{}}function bt(){return Array.isArray(k.cachedBios)?k.cachedBios.filter(e=>e&&e.slug!=="hgrgferf"&&e.slug!=="john"&&e.slug!=="sample"&&!(e.slug&&e.slug.toLowerCase().includes("hgrgferf"))&&!(e.url&&e.url.includes("hgrgferf"))&&!(e.title&&e.title.toLowerCase()==="john"&&(e.views||0)===0)):[]}async function Hi(e){if(e&&confirm("Are you sure you want to delete this Bio Page?"))try{let t=oe();if(!t){ve();return}let i=await fetch("/api/bios/"+encodeURIComponent(e),{method:"DELETE",headers:{Authorization:"Bearer "+t}});if(i.status===401){ve();return}if(!i.ok){let o=await i.json().catch(()=>({}));w(o.error||"Failed to delete bio page");return}k.cachedBios=k.cachedBios.filter(o=>o&&o.slug!==e),w("Page deleted successfully");let n=document.getElementById("appMainPane");n&&Bt(n,"list")}catch(t){console.error(t),w("Unable to delete bio page")}}async function Ni(e,t){if(!(!e&&!t)&&confirm("Are you sure you want to delete this QR Code?"))try{let i=oe(),n=async s=>{let r=await fetch(s,{method:"DELETE",headers:{Authorization:"Bearer "+i}});return r.ok||r.status===404};if(i){let s=e?await n("/api/qrs/"+encodeURIComponent(e)).catch(()=>!1):!0,r=t?await n("/api/links/"+encodeURIComponent(t)).catch(()=>!1):!0;if(!s||!r){w("Could not delete this QR code. Please try again.");return}}k.cachedLinks=k.cachedLinks.filter(s=>s.id!==e&&s._id!==e&&s.slug!==t),w("QR Code deleted successfully");let o=document.getElementById("appMainPane");o&&Pt(o)}catch(i){console.error(i)}}function So(e,t,i){e.innerHTML=`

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

  `}function _i(){let e=document.getElementById("appMainPane");if(!e)return;let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<768,n=e.querySelector(".view-header"),o=document.querySelector(".dashboard-ambient-orbs"),s=()=>{let y=e.scrollTop;if(n&&(y>18?n.classList.add("is-scrolled"):n.classList.remove("is-scrolled")),o&&!t&&!i){let f=o.querySelector(".orb-1"),b=o.querySelector(".orb-2"),g=o.querySelector(".orb-3");f&&(f.style.transform="translate3d(0, "+y*-.09+"px, 0)"),b&&(b.style.transform="translate3d(0, "+y*.07+"px, 0)"),g&&(g.style.transform="translate3d(0, "+y*-.04+"px, 0)")}};e._motionScrollHandler&&e.removeEventListener("scroll",e._motionScrollHandler),e._motionScrollHandler=s,e.addEventListener("scroll",s,{passive:!0}),s();let r=[".bento-card",".bento-welcome-hero",".bento-calendar-card",".bento-stat-card",".bento-recent-card",".bento-activity-card",".dash-white-card",".home-create-card",".qr-card-item",".page-row-card",".campaigns-hero-wrap",".integration-card-white",".analytics-metric-box",".stat-tile",".links-list-item"].join(", "),l=Array.from(e.querySelectorAll(r));if(!t&&"IntersectionObserver"in window){let y=new IntersectionObserver(f=>{f.forEach(b=>{b.isIntersecting&&(b.target.classList.add("is-revealed"),y.unobserve(b.target))})},{root:e,threshold:.05,rootMargin:"0px 0px -20px 0px"});l.forEach(f=>{f.classList.remove("card-3d-reveal"),f.classList.add("is-revealed")})}else l.forEach(y=>y.classList.add("is-revealed"));!i&&!t&&l.forEach(y=>{y.classList.add("card-3d-tilt")});let c=e.querySelectorAll(".stat-gauge-bar");c.length>0&&!t&&setTimeout(()=>{c.forEach(y=>{let f=y.style.getPropertyValue("--gauge-height")||"60%";y.style.height=f})},200);let v=Array.from(e.querySelectorAll(".count-up, [data-count-up]"));v.length>0&&!t&&v.forEach(y=>{let f=y.dataset.countUp||y.textContent.trim().replace(/[^0-9.]/g,""),b=parseFloat(f);if(isNaN(b)||b<=0)return;let g=850,x=performance.now(),I=z=>{let C=z-x,D=Math.min(C/g,1),q=D===1?1:1-Math.pow(2,-10*D),B=Math.floor(q*b);y.textContent=B.toLocaleString(),D<1?requestAnimationFrame(I):y.textContent=b.toLocaleString()};requestAnimationFrame(I)}),e.querySelectorAll(".dash-white-card").forEach(y=>{let f=y.querySelector('div[style*="rgba(56,189,248"]');if(f&&!y.querySelector(".empty-state-shadow")){y.classList.add("empty-state-container"),f.classList.add("empty-state-floating-card");let b=document.createElement("div");b.className="empty-state-shadow",f.parentNode.insertBefore(b,f.nextSibling)}})}function Me(e){if(e==null||isNaN(e))return"0";let t=Number(e);if(t===0)return"0";let i=Math.abs(t),n=t<0?"-":"";return i<1e3?n+String(Math.round(t)):i<1e6?`${n}${(i/1e3).toFixed(1).replace(/\.0$/,"")}K`:i<1e9?`${n}${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${n}${(i/1e9).toFixed(1).replace(/\.0$/,"")}B`}function ut(e){return e==null||isNaN(e)?"0":Number(e).toLocaleString("en-US")}function He(e){if(e==null||isNaN(e))return"\u2014";let t=Number(e);return t===0?"0%":t>0?`\u2191 +${t}%`:`\u2193 ${t}%`}function vt(){let e=a("#whatModal");e&&(e.hidden=!1)}function Pe(){let e=a("#whatModal");e&&(e.hidden=!0)}function w(e){let t=document.querySelector("#toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translate(-50%, 0);background:#0f172a;color:#ffffff;padding:11px 22px;border-radius:9999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);border:1px solid rgba(56,189,248,0.45);z-index:9999999;opacity:1;pointer-events:none;transition:opacity 0.22s ease, transform 0.22s ease;display:block !important;",t.classList.add("show"),clearTimeout(w._t),w._t=setTimeout(()=>{t.classList.remove("show"),t.style.opacity="0",t.style.transform="translate(-50%, 16px)"},2400)}function Te(e){let t=()=>w("\u2713 Link copied!");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(t).catch(()=>{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()});else{try{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}catch{}t()}}async function qi(){let e=a("#setDisplayName")?.value.trim();if(e){let t=oe();if(!t){ve();return}try{let i=await fetch("/api/auth/update-profile",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify({name:e})});if(!i.ok){let c=await i.json().catch(()=>({}));w(c.error||"Failed to update display name");return}k.appUser.name=e;let n=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session"),s={...n?JSON.parse(n):{},name:e,email:k.appUser.email,isVerified:!0,token:t};localStorage.setItem("hea_session",JSON.stringify(s)),sessionStorage.setItem("hea_session",JSON.stringify(s));let r=a("#sidebarUserName");r&&(r.textContent=e);let l=a("#topbarAvatar");l&&(l.textContent=e.split(" ").map(c=>c[0]).join("").slice(0,2).toUpperCase()||"HA"),w("Display name updated: "+e)}catch{w("Unable to reach server to update display name")}}}async function ji(e,t){if(!confirm("Delete this link? Its short URL will stop working."))return;let i=oe();if(i&&t)try{let n=await fetch("/api/links/"+encodeURIComponent(t),{method:"DELETE",headers:{Authorization:"Bearer "+i}});if(!n.ok&&n.status!==404){let o=await n.json().catch(()=>({}));w(o.error||"Could not delete the link. Please try again.");return}}catch{w("Could not reach the server. The link was not deleted.");return}k.cachedLinks=k.cachedLinks.filter(n=>n.id!==e&&n._id!==e&&n.slug!==t),w("Link deleted"),ne("links")}function Dt(){let e=Le(),t=`Slug,Title,Destination,Clicks,Scans,Created
`;e.forEach(s=>{let r=typeof s.clicks=="number"?s.clicks:Array.isArray(s.clicks)?s.clicks.length:0,l=typeof s.scans=="number"?s.scans:parseInt(s.scans,10)||0,c=s.dest||s.url||"";t+=`"${s.slug}","${(s.title||"").replace(/"/g,'""')}","${c.replace(/"/g,'""')}",${r},${l},"${s.createdAt||""}"
`});let i=new Blob([t],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(i),o=document.createElement("a");o.href=n,o.download=`hea_analytics_report_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(o),o.click(),document.body.removeChild(o),w("Analytics CSV report downloaded!")}function E(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function et(e){let t=String(e||"").trim();return t?/^[a-z][a-z0-9+.-]*:/i.test(t)?t:"https://"+t.replace(/^\/+/,""):""}function qt(e){let t=String(e||"").trim();return/^https?:\/\//i.test(t)?E(t):"#"}function Et(e="Core PRO"){k.appUser.isPro=!0,k.appUser.plan=e;try{let n=JSON.parse(localStorage.getItem("hea_session")||"{}");n.isPro=!0,n.plan=e,localStorage.setItem("hea_session",JSON.stringify(n))}catch{}let t=a("#sidebarOrgName");t&&(t.innerHTML=`${(k.appUser.name||"User").split(" ")[0]}'s Workspace <span style="background:linear-gradient(135deg,#eab308,#f59e0b);color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:4px;">PRO <i class="hi hi-crown" aria-hidden="true"></i></span>`);let i=a("#topbarProBadge");i&&(i.innerHTML=`<span><i class="hi hi-crown" aria-hidden="true"></i></span> ${E(e)}`,i.dataset.planState="pro",i.style.background="linear-gradient(135deg, #eab308, #ca8a04)",i.style.color="#ffffff",i.style.borderColor="transparent",i.style.cursor="pointer"),Z(".topbar-upgrade-btn").forEach(n=>{n.innerHTML='<i class="hi hi-crown" aria-hidden="true"></i> PRO Active',n.style.background="linear-gradient(135deg, #eab308, #ca8a04)"}),ii()}var a,Z,k,ye=we(()=>{Re();Yt();Kt();a=e=>document.querySelector(e),Z=e=>document.querySelectorAll(e);typeof window.canCreateLinkOrQr!="function"&&(window.canCreateLinkOrQr=function(){return typeof window<"u"&&window.location&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")?{allowed:!0}:parseInt(localStorage.getItem("hea_free_creations")||"0",10)>=100?{allowed:!1,message:"Free limit reached. Upgrade to Pro!"}:{allowed:!0}});k={appUser:{name:"Account",email:"",orgId:"",city:"",isp:"",avatar:"HA",selectedQrColor:"#00d2ff",isPro:!1,plan:"Free"},cachedLinks:[],cachedBios:[],activeTab:"home",activeQrId:""};try{let e=sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session");if(e){let t=JSON.parse(e);t&&t.isVerified&&(t.name&&(k.appUser.name=t.name),t.email&&(k.appUser.email=t.email),t.city&&(k.appUser.city=t.city),t.isp&&(k.appUser.isp=t.isp),t.email&&ai(t.email)?(k.appUser.isPro=!0,k.appUser.isAdmin=!0,k.appUser.plan="Unlimited"):t.isPro&&(k.appUser.isPro=!0,k.appUser.plan=t.plan||"Core PRO"))}}catch{}});var Co=oi(()=>{ye();At();Yt();Re();Mi();Kt();window.state=k;window.isUserPro=Ge;window.canCreateLinkOrQr=ci;window.recordFreeCreation=di;window.canChatWithAssist=pi;window.recordFreeChat=hi;window.lockModalScroll=Vt;window.unlockModalScroll=Qt;window.openCheckoutModal=Tt;window.closeCheckoutModal=it;window.drawQR=Gi;window.toast=w;window.copy=Te;window.appShell={navigate:ne,setAppUser:lt,setProStatus:Et,isUserAuthenticated:rt,openWhatModal:vt,closeWhatModal:Pe,downloadQrPNG:fi,downloadQrSVG:ta,changeQrColor:ea,toast:w,copy:Te,updateDisplayName:qi,deleteLink:ji,deleteQr:Ni,deletePage:Hi,addLinkToPage:Pa,exportAnalyticsCSV:Dt};Yi();try{let e=JSON.parse(sessionStorage.getItem("hea_session")||localStorage.getItem("hea_session")||"{}");_t(e.language||localStorage.getItem("hea_language")||"auto");let t=e.token||localStorage.getItem("hea_token");t&&fetch("/api/auth/me",{headers:{Authorization:"Bearer "+t}}).then(i=>i.ok?i.json():null).then(i=>{i&&i.user&&i.user.language&&_t(i.user.language)}).catch(()=>{})}catch{}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{zi()}):zi()});Co();})();
