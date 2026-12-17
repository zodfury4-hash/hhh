// Bio Page editor: Build / Design tabs, live phone preview, autosaved draft, Publish changes.
// The preview uses the same renderer as the public page (backend/utils/bioPage.js), so what
// you see here is exactly what visitors get after publishing.
import bioLib from '../../../backend/utils/bioPage.js';
import { getAuthToken, handleUnauthorizedSession, toast, copy } from './state.js';
import { ico, img3d } from './bioIcons.js';

const {
  renderBodyHtml,
  renderCss,
  sanitizeBlock,
  SOCIAL_NETWORKS,
  FONTS,
  BUTTON_STYLES,
  newBlockId,
  fontStylesheetUrl,
  youtubeId,
  escapeHtml: esc,
  DEFAULT_DESIGN
} = bioLib;

/* ------------------------------------------------------------------ */
/* API                                                                 */
/* ------------------------------------------------------------------ */

export async function bioApi(method, url, body, extra) {
  const token = getAuthToken();
  if (!token) {
    handleUnauthorizedSession();
    throw new Error('Please log in again.');
  }
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...(extra || {})
  });
  if (res.status === 401) {
    handleUnauthorizedSession();
    throw new Error('Your session expired. Please log in again.');
  }
  if (res.status === 413) throw new Error('Page is too large. Use smaller images.');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/* ------------------------------------------------------------------ */
/* Styles (scoped to .hbe-)                                            */
/* ------------------------------------------------------------------ */

const EDITOR_CSS = `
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
`;

function injectEditorCss() {
  if (document.getElementById('hbe-editor-css')) return;
  const style = document.createElement('style');
  style.id = 'hbe-editor-css';
  style.textContent = EDITOR_CSS;
  document.head.appendChild(style);
}

const loadedFonts = new Set();
function ensureFont(key) {
  if (!FONTS[key] || loadedFonts.has(key)) return;
  loadedFonts.add(key);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = fontStylesheetUrl(key);
  document.head.appendChild(link);
}

/* ------------------------------------------------------------------ */
/* Image upload: resized in the browser, stored as a small data URL    */
/* ------------------------------------------------------------------ */

function pickImage(maxSide) {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/gif';
    input.onchange = () => {
      const file = input.files && input.files[0];
      if (!file) return resolve(null);
      if (file.size > 15 * 1024 * 1024) return reject(new Error('Image is too large (max 15 MB).'));
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the image.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('This file is not a supported image.'));
        img.onload = () => {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let out = canvas.toDataURL('image/webp', 0.82);
          if (!/^data:image\/webp/.test(out)) out = canvas.toDataURL('image/jpeg', 0.82);
          if (out.length > 380 * 1024) out = canvas.toDataURL('image/jpeg', 0.6);
          if (out.length > 380 * 1024) return reject(new Error('Image is still too large after resizing. Try a smaller one.'));
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    };
    input.click();
  });
}

/* ------------------------------------------------------------------ */
/* Block metadata                                                      */
/* ------------------------------------------------------------------ */

const BLOCK_META = {
  link: { icon: 'link-3d.png', name: 'Link', desc: 'A button to any URL' },
  social: { icon: 'team-3d.png', name: 'Social icons', desc: 'Instagram, TikTok, WhatsApp…' },
  header: { icon: 'heading-3d.svg', name: 'Header', desc: 'Section title' },
  text: { icon: 'text-3d.svg', name: 'Text', desc: 'A short paragraph' },
  image: { icon: 'image-3d.svg', name: 'Image', desc: 'Upload a photo or banner' },
  youtube: { icon: 'media-3d.png', name: 'YouTube video', desc: 'Embed a video' }
};

function newBlock(type) {
  const id = newBlockId();
  switch (type) {
    case 'link':
      return { id, type, label: '', url: '', pinned: false };
    case 'social':
      return { id, type, items: [{ network: 'instagram', url: '' }], pinned: false };
    case 'header':
      return { id, type, text: 'New section', pinned: false };
    case 'text':
      return { id, type, text: '', pinned: false };
    case 'image':
      return { id, type, src: '', url: '', alt: '', pinned: false };
    case 'youtube':
      return { id, type, url: '', pinned: false };
    default:
      return null;
  }
}

function blockSummary(b) {
  switch (b.type) {
    case 'link':
      return { main: b.label || 'Untitled link', sub: b.url || 'Add a URL' };
    case 'social': {
      const names = (b.items || []).map((i) => (SOCIAL_NETWORKS[i.network] || {}).label || i.network);
      return { main: 'Social icons', sub: names.join(', ') || 'No icons yet' };
    }
    case 'header':
      return { main: b.text || 'Header', sub: 'Header' };
    case 'text':
      return { main: (b.text || 'Text').split('\n')[0].slice(0, 60), sub: 'Text' };
    case 'image':
      return { main: b.alt || 'Image', sub: b.src ? (b.url || 'Image') : 'Upload an image' };
    case 'youtube':
      return { main: 'YouTube video', sub: b.url || 'Paste a YouTube link' };
    default:
      return { main: b.type, sub: '' };
  }
}

function urlWarning(raw, allowMailTel) {
  const v = String(raw || '').trim();
  if (!v) return '';
  const cleaned = sanitizeBlock({ type: 'link', url: v }).url;
  if (!cleaned) {
    return allowMailTel
      ? 'Enter a full link like https://example.com (or mailto: / tel:).'
      : 'Enter a full link like https://example.com';
  }
  return '';
}

/* ------------------------------------------------------------------ */
/* Editor                                                              */
/* ------------------------------------------------------------------ */

let activeEditor = null;

/** Save any pending edits (called by the router before leaving the Pages view). */
export function flushActiveBioEditor() {
  if (activeEditor) return activeEditor.flush();
  return Promise.resolve();
}

export async function openBioEditor(container, slug, opts = {}) {
  injectEditorCss();
  if (activeEditor) activeEditor.dispose();

  const themes = Array.isArray(opts.themes) ? opts.themes : [];
  const onExit = typeof opts.onExit === 'function' ? opts.onExit : () => {};

  container.innerHTML = `<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:60px 20px;color:#64748b;">Loading your page…</div></div>`;

  let page;
  try {
    page = (await bioApi('GET', '/api/bios/' + encodeURIComponent(slug))).page;
  } catch (err) {
    container.innerHTML = `<div class="hbe"><div class="hbe-panel" style="text-align:center;padding:50px 20px;">
      <p style="color:#dc2626;font-weight:700;margin:0 0 14px;">${esc(err.message || 'Could not open this page.')}</p>
      <button class="hbe-btn" id="hbeBackErr">← Back to Pages</button></div></div>`;
    const b = container.querySelector('#hbeBackErr');
    if (b) b.onclick = () => onExit();
    return;
  }

  let content = JSON.parse(JSON.stringify(page.draft));
  content.design = { ...DEFAULT_DESIGN, ...(content.design || {}) };
  let status = page.status;
  let hasUnpublished = !!page.hasUnpublishedChanges;
  const blockClicks = page.blockClicks || {};
  const liveUrl = page.url || `${window.location.origin}/m/${page.slug}`;
  let tab = opts.initialTab === 'design' ? 'design' : 'build';
  let openId = opts.openBlockId || null;
  let saveTimer = null;
  let dirty = false;
  let saveChain = Promise.resolve();
  let saveState = 'saved'; // saved | saving | error
  let justPublished = false;
  let disposed = false;

  container.innerHTML = `
    <div class="hbe" id="hbeRoot">
      <div class="hbe-top">
        <button class="hbe-btn small" id="hbeBack">${ico('back', 14)} Pages</button>
        <div class="hbe-grow">
          <span class="hbe-url" title="${esc(liveUrl)}">${esc(liveUrl.replace(/^https?:\/\//, ''))}</span>
          <div class="hbe-sub"><span id="hbeStatus"></span><span id="hbeSaveState"></span></div>
        </div>
        <button class="hbe-btn small" id="hbeCopy" title="Copy page link">${ico('copy', 14)} Copy link</button>
        <a class="hbe-btn small" id="hbeViewLive" href="${esc(liveUrl)}" target="_blank" rel="noopener">View live ${ico('external', 13)}</a>
        <button class="hbe-btn small danger" id="hbeDiscard" title="Throw away unpublished changes">Discard changes</button>
        <button class="hbe-btn primary" id="hbePublish">Publish</button>
      </div>
      <div id="hbeShare"></div>
      <div class="hbe-mobile-toggle">
        <button class="hbe-tab active" data-mview="edit" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${ico('edit', 15)} Edit</button>
        <button class="hbe-tab" data-mview="preview" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${ico('phone', 15)} Preview</button>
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
          <div class="hbe-preview-note">Live preview · changes save automatically as a draft</div>
        </div>
      </div>
    </div>`;

  const root = container.querySelector('#hbeRoot');
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  /* ---------- status / save ---------- */

  function renderStatus() {
    const st = q('#hbeStatus');
    if (status === 'draft') st.innerHTML = '<span class="hbe-pill draft">● Draft · not published yet</span>';
    else if (hasUnpublished) st.innerHTML = '<span class="hbe-pill changes">● Live · unpublished changes</span>';
    else st.innerHTML = '<span class="hbe-pill live">● Live</span>';

    const ss = q('#hbeSaveState');
    ss.innerHTML = saveState === 'saving' ? 'Saving…' : saveState === 'error' ? `${ico('alert', 13)} Not saved — will retry` : dirty ? 'Unsaved…' : `${ico('check', 13)} All changes saved`;
    ss.style.color = saveState === 'error' ? '#dc2626' : '';

    const pub = q('#hbePublish');
    pub.textContent = status === 'draft' ? 'Publish page' : 'Publish changes';
    pub.disabled = !(status === 'draft' || hasUnpublished || dirty);
    q('#hbeDiscard').style.display = status === 'published' && (hasUnpublished || dirty) ? '' : 'none';
    q('#hbeViewLive').style.display = status === 'published' ? '' : 'none';

    q('#hbeShare').innerHTML = justPublished
      ? `<div class="hbe-share"><b style="display:inline-flex;align-items:center;gap:6px;">${ico('checkCircle', 17)} Your page is live!</b><span style="flex:1;min-width:160px;overflow:hidden;text-overflow:ellipsis;">${esc(liveUrl)}</span>
         <button class="hbe-btn small" data-share="copy">${ico('copy', 14)} Copy</button>
         <a class="hbe-btn small" href="${esc(liveUrl)}" target="_blank" rel="noopener">Open ${ico('external', 13)}</a>
         <button class="hbe-btn small" data-share="qr">${ico('qr', 14)} QR Code</button>
         <button class="hbe-ibtn" data-share="close" title="Close">${ico('x', 15)}</button></div>`
      : '';
  }

  const MAX_PAYLOAD = 950 * 1024; // server accepts ~1 MB per request

  function doSave(keepalive) {
    if (!dirty) return Promise.resolve();
    if (JSON.stringify(content).length > MAX_PAYLOAD) {
      saveState = 'error';
      renderStatus();
      toast('Your page is too large to save. Remove an image or use smaller images.');
      return Promise.resolve();
    }
    dirty = false;
    saveState = 'saving';
    renderStatus();
    const snapshot = JSON.parse(JSON.stringify(content));
    return bioApi('PUT', '/api/bios/' + encodeURIComponent(page.slug) + '/draft', { content: snapshot }, keepalive ? { keepalive: true } : undefined)
      .then((r) => {
        hasUnpublished = !!r.hasUnpublishedChanges;
        saveState = 'saved';
        if (!disposed) renderStatus();
      })
      .catch((err) => {
        dirty = true;
        saveState = 'error';
        if (!disposed) {
          renderStatus();
          toast(err.message || 'Could not save your changes');
          clearTimeout(saveTimer);
          saveTimer = setTimeout(save, 4000);
        }
      });
  }

  function save(keepalive) {
    clearTimeout(saveTimer);
    saveTimer = null;
    saveChain = saveChain.then(() => doSave(keepalive));
    return saveChain;
  }

  function changed({ blocks = false, panel = false } = {}) {
    dirty = true;
    justPublished = false;
    renderPreview();
    if (blocks) renderBlocks();
    if (panel) renderPanel();
    renderStatus();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 700);
  }

  function flush() {
    if (dirty) return save();
    return saveChain;
  }

  const onBeforeUnload = () => {
    if (dirty) save(true);
  };
  window.addEventListener('beforeunload', onBeforeUnload);

  function dispose() {
    disposed = true;
    window.removeEventListener('beforeunload', onBeforeUnload);
    clearTimeout(saveTimer);
    if (activeEditor && activeEditor.slug === page.slug) activeEditor = null;
  }

  activeEditor = { slug: page.slug, flush: () => flush().then(dispose), dispose };

  /* ---------- preview ---------- */

  // The preview lives in a same-origin iframe so the dashboard's CSS can't leak into it —
  // it renders exactly like the public page.
  const frame = q('#hbeFrame');
  let frameDoc = null;
  let frameFont = '';

  function renderPreview() {
    if (!frameDoc) return;
    const font = content.design.font;
    if (font !== frameFont) {
      frameFont = font;
      frameDoc.getElementById('hbFont').href = fontStylesheetUrl(font);
    }
    frameDoc.getElementById('hbCss').textContent =
      'html,body{margin:0;padding:0;min-height:100%;background:' + content.design.bgColor + ';scrollbar-width:none}' +
      'body::-webkit-scrollbar{display:none}' + renderCss(content.design);
    frameDoc.getElementById('hbBody').innerHTML = renderBodyHtml(content, { mode: 'preview', slug: page.slug });
  }

  frame.addEventListener('load', () => {
    frameDoc = frame.contentDocument;
    if (!frameDoc) return;
    frameDoc.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('a')) e.preventDefault();
    });
    frameFont = '';
    renderPreview();
  });
  frame.srcdoc = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<link id="hbFont" rel="stylesheet" href=""><style id="hbCss"></style></head><body><div id="hbBody"></div></body></html>';

  /* ---------- panel: build ---------- */

  function findBlock(id) {
    return content.blocks.find((b) => b.id === id);
  }

  function blockBodyHtml(b) {
    switch (b.type) {
      case 'link': {
        const warn = urlWarning(b.url, true);
        return `
          <div class="hbe-field"><label>Button text</label><input type="text" maxlength="100" data-k="label" value="${esc(b.label)}" placeholder="e.g. Shop my store"></div>
          <div class="hbe-field"><label>Link URL</label><input type="url" data-k="url" value="${esc(b.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${esc(warn)}</div></div>`;
      }
      case 'social':
        return `
          ${(b.items || []).map((it, i) => `
            <div class="hbe-social-row">
              <select data-k="network" data-i="${i}">
                ${Object.keys(SOCIAL_NETWORKS).map((n) => `<option value="${n}" ${n === it.network ? 'selected' : ''}>${esc(SOCIAL_NETWORKS[n].label)}</option>`).join('')}
              </select>
              <input type="url" data-k="itemUrl" data-i="${i}" value="${esc(it.url)}" placeholder="${esc((SOCIAL_NETWORKS[it.network] || {}).placeholder || 'https://')}">
              <button class="hbe-ibtn del" data-act="removeItem" data-i="${i}" title="Remove">${ico('x', 15)}</button>
            </div>`).join('')}
          <button class="hbe-btn small" data-act="addItem" ${(b.items || []).length >= 12 ? 'disabled' : ''}>+ Add icon</button>`;
      case 'header':
        return `<div class="hbe-field"><label>Header text</label><input type="text" maxlength="80" data-k="text" value="${esc(b.text)}"></div>`;
      case 'text':
        return `<div class="hbe-field"><label>Text</label><textarea maxlength="1000" data-k="text" placeholder="Tell visitors something about you…">${esc(b.text)}</textarea></div>`;
      case 'image':
        return `
          <div class="hbe-img-row" style="margin-top:12px;">
            ${b.src ? `<img src="${esc(b.src)}" alt="">` : ''}
            <button class="hbe-btn small" data-act="uploadImage">${ico('upload', 14)} ${b.src ? 'Replace image' : 'Upload image'}</button>
            ${b.src ? '<button class="hbe-btn small danger" data-act="removeImage">Remove</button>' : ''}
          </div>
          <div class="hbe-field"><label>…or image URL</label><input type="url" data-k="src" value="${esc(/^data:/.test(b.src) ? '' : b.src)}" placeholder="https://…/photo.jpg"></div>
          <div class="hbe-field"><label>Link when tapped (optional)</label><input type="url" data-k="url" value="${esc(b.url)}" placeholder="https://example.com">
            <div class="hbe-warn" data-warn="url">${esc(urlWarning(b.url, false))}</div></div>
          <div class="hbe-field"><label>Description (alt text)</label><input type="text" maxlength="140" data-k="alt" value="${esc(b.alt)}" placeholder="What is in the image?"></div>`;
      case 'youtube': {
        const ok = youtubeId(b.url);
        return `<div class="hbe-field"><label>YouTube link</label><input type="url" data-k="url" value="${esc(b.url)}" placeholder="https://youtu.be/…">
          <div class="${ok ? 'hbe-ok' : 'hbe-warn'}" data-warn="yt">${b.url ? (ok ? 'Video found ✓' : 'This does not look like a YouTube video link.') : ''}</div></div>`;
      }
      default:
        return '';
    }
  }

  function blockCardHtml(b) {
    const meta = BLOCK_META[b.type] || { icon: '' };
    const s = blockSummary(b);
    const open = openId === b.id;
    const clicks = blockClicks[b.id];
    return `
      <div class="hbe-block ${open ? 'open' : ''}" data-bid="${esc(b.id)}" draggable="true">
        <div class="hbe-block-head" data-act="toggle">
          <span class="hbe-drag" title="Drag to reorder">${ico('grip', 16)}</span>
          <span class="hbe-type">${meta.icon ? img3d(meta.icon, 24) : ''}</span>
          <div class="hbe-summary" data-summary><span>${esc(s.main)}</span><small>${esc(s.sub)}</small></div>
          ${clicks ? `<span class="hbe-clicks" title="Clicks on the live page">${clicks} click${clicks === 1 ? '' : 's'}</span>` : ''}
          <button class="hbe-ibtn ${b.pinned ? 'on' : ''}" data-act="pin" title="${b.pinned ? 'Unpin' : 'Pin to top'}">${ico('pin', 16)}</button>
          <button class="hbe-ibtn" data-act="up" title="Move up">${ico('up', 16)}</button>
          <button class="hbe-ibtn" data-act="down" title="Move down">${ico('down', 16)}</button>
          <button class="hbe-ibtn del" data-act="delete" title="Delete">${ico('trash', 16)}</button>
        </div>
        ${open ? `<div class="hbe-block-body">${blockBodyHtml(b)}</div>` : ''}
      </div>`;
  }

  function renderBlocks() {
    const list = q('#hbeBlocks');
    if (!list) return;
    list.innerHTML = content.blocks.length
      ? content.blocks.map(blockCardHtml).join('')
      : '<div class="hbe-empty">Nothing here yet. Use <b>+ Add</b> to add links, social icons, images and more.</div>';
  }

  function renderBuild() {
    const avatar = content.avatar
      ? `<img src="${esc(content.avatar)}" alt="">`
      : `<span style="display:flex;flex-direction:column;align-items:center;gap:3px;">${ico('upload', 18)}Logo</span>`;
    q('#hbePanel').innerHTML = `
      <div class="hbe-section">
        <p class="hbe-h">Profile</p>
        <div class="hbe-cover-edit" data-act="uploadCover" title="Upload a cover image">
          ${content.cover ? `<img src="${esc(content.cover)}" alt=""><span class="hbe-cover-hint" style="display:inline-flex;align-items:center;gap:6px;">${ico('upload', 14)} Change cover</span>` : `<span style="display:inline-flex;align-items:center;gap:8px;">${img3d('image-3d.svg', 28)} Add a cover image (optional)</span>`}
        </div>
        ${content.cover ? '<div style="display:flex;justify-content:flex-end;margin:-2px 0 12px;"><button class="hbe-btn small danger" data-act="removeCover">Remove cover</button></div>' : ''}
        <div class="hbe-profile">
          <div>
            <div class="hbe-avatar" data-act="uploadAvatar" title="Upload a logo or profile photo">${avatar}</div>
            ${content.avatar ? '<div class="hbe-avatar-actions"><button class="hbe-btn small danger" data-act="removeAvatar">Remove</button></div>' : ''}
          </div>
          <div style="flex:1;min-width:0;">
            <div class="hbe-field"><label>Title</label><input type="text" maxlength="100" data-p="title" value="${esc(content.title)}" placeholder="Your name or brand"></div>
            <div class="hbe-field"><label>Bio</label><textarea maxlength="250" data-p="tagline" placeholder="A short description">${esc(content.tagline)}</textarea></div>
          </div>
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Content</p>
        <div class="hbe-add-wrap">
          <button class="hbe-add-btn" data-act="openAdd">${ico('plus', 18)} Add content</button>
          <div class="hbe-add-menu" id="hbeAddMenu" hidden>
            ${Object.keys(BLOCK_META).map((t) => `
              <button data-add="${t}"><span class="ico">${img3d(BLOCK_META[t].icon, 30)}</span><span><b>${BLOCK_META[t].name}</b><small>${BLOCK_META[t].desc}</small></span></button>`).join('')}
          </div>
        </div>
        <div class="hbe-blocks" id="hbeBlocks"></div>
      </div>`;
    renderBlocks();
  }

  /* ---------- panel: design ---------- */

  function renderDesign() {
    const d = content.design;
    const colorRow = (key, label) => `
      <div class="hbe-color"><input type="color" data-d="${key}" value="${esc(d[key])}"><span>${label}</span>
        <input type="text" data-dhex="${key}" value="${esc(d[key])}" maxlength="7"></div>`;
    const styleDemo = (s) => {
      const r = { pill: '99px', rounded: '7px', square: '2px', outline: '99px', shadow: '6px' }[s];
      const bg = s === 'outline' ? 'transparent' : '#0b132b';
      const border = s === 'outline' ? '2px solid #0b132b' : '0';
      const sh = s === 'shadow' ? 'box-shadow:0 3px 0 #0070f3;' : '';
      return `<span class="demo" style="border-radius:${r};background:${bg};border:${border};${sh}"></span>`;
    };
    const styleNames = { pill: 'Pill', rounded: 'Rounded', square: 'Square', outline: 'Outline', shadow: 'Hard shadow' };
    Object.keys(FONTS).forEach(ensureFont);
    q('#hbePanel').innerHTML = `
      ${themes.length ? `
      <div class="hbe-section">
        <p class="hbe-h">Themes</p>
        <div class="hbe-themes">
          ${themes.map((t) => `
            <button class="hbe-theme ${d.templateId === t.id ? 'active' : ''}" data-theme="${esc(t.id)}">
              <div class="sw" style="background:${esc(t.bgColor)};"><i style="background:${esc(t.btnBg)};"></i><i style="background:${esc(t.accent)};width:40%;"></i></div>
              ${esc(t.title)}
            </button>`).join('')}
        </div>
      </div>` : ''}
      <div class="hbe-section">
        <p class="hbe-h">Colors</p>
        <div class="hbe-colors">
          ${colorRow('bgColor', 'Background')}
          ${colorRow('textColor', 'Text')}
          ${colorRow('btnBg', 'Button')}
          ${colorRow('btnColor', 'Button text')}
          ${colorRow('accent', 'Accent')}
        </div>
      </div>
      <div class="hbe-section">
        <p class="hbe-h">Buttons</p>
        <div class="hbe-options">
          ${BUTTON_STYLES.map((s) => `<button class="hbe-opt ${d.btnStyle === s ? 'active' : ''}" data-btnstyle="${s}">${styleDemo(s)}${styleNames[s]}</button>`).join('')}
        </div>
      </div>
      <div class="hbe-section" style="margin-bottom:0;">
        <p class="hbe-h">Font</p>
        <div class="hbe-options">
          ${Object.keys(FONTS).map((k) => `<button class="hbe-opt ${d.font === k ? 'active' : ''}" data-font="${k}" style="font-family:${esc(FONTS[k].family)};font-size:14px;">Aa<br><small style="font-size:11px;">${esc(FONTS[k].label)}</small></button>`).join('')}
        </div>
      </div>`;
  }

  function renderPanel() {
    qa('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    if (tab === 'design') renderDesign();
    else renderBuild();
  }

  /* ---------- events ---------- */

  const panel = q('#hbePanel');

  panel.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.p) {
      content[el.dataset.p] = el.value;
      return changed();
    }
    if (el.dataset.d) {
      content.design[el.dataset.d] = el.value;
      const hex = panel.querySelector(`[data-dhex="${el.dataset.d}"]`);
      if (hex) hex.value = el.value;
      content.design.templateId = null;
      panel.querySelectorAll('.hbe-theme.active').forEach((x) => x.classList.remove('active'));
      return changed();
    }
    if (el.dataset.dhex) {
      if (/^#[0-9a-fA-F]{6}$/.test(el.value)) {
        content.design[el.dataset.dhex] = el.value.toLowerCase();
        const picker = panel.querySelector(`[data-d="${el.dataset.dhex}"]`);
        if (picker) picker.value = el.value.toLowerCase();
        content.design.templateId = null;
        changed();
      }
      return undefined;
    }
    const card = el.closest('[data-bid]');
    if (!card || !el.dataset.k) return undefined;
    const b = findBlock(card.dataset.bid);
    if (!b) return undefined;
    const k = el.dataset.k;
    if (k === 'itemUrl') {
      b.items[parseInt(el.dataset.i, 10)].url = el.value;
    } else if (k === 'network') {
      b.items[parseInt(el.dataset.i, 10)].network = el.value;
    } else {
      b[k] = el.value;
    }
    // Update the card header + warnings in place (keeps focus while typing).
    const s = blockSummary(b);
    const sum = card.querySelector('[data-summary]');
    if (sum) sum.innerHTML = `<span>${esc(s.main)}</span><small>${esc(s.sub)}</small>`;
    const warn = card.querySelector(`[data-warn="${k === 'url' ? 'url' : ''}"]`);
    if (warn && k === 'url' && b.type !== 'youtube') warn.textContent = urlWarning(b.url, b.type === 'link');
    const yt = card.querySelector('[data-warn="yt"]');
    if (yt && b.type === 'youtube') {
      const ok = youtubeId(b.url);
      yt.className = ok ? 'hbe-ok' : 'hbe-warn';
      yt.textContent = b.url ? (ok ? 'Video found ✓' : 'This does not look like a YouTube video link.') : '';
    }
    if (k === 'network') {
      const urlIn = card.querySelector(`[data-k="itemUrl"][data-i="${el.dataset.i}"]`);
      if (urlIn) urlIn.placeholder = (SOCIAL_NETWORKS[el.value] || {}).placeholder || 'https://';
    }
    return changed();
  });

  panel.addEventListener('click', async (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const b = newBlock(addBtn.dataset.add);
      if (!b) return;
      if (content.blocks.length >= 50) return toast('A page can have at most 50 items.');
      content.blocks.push(b);
      openId = b.id;
      q('#hbeAddMenu').hidden = true;
      changed({ blocks: true });
      const card = panel.querySelector(`[data-bid="${b.id}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const first = card.querySelector('input,textarea');
        if (first) setTimeout(() => first.focus(), 250);
      }
      return;
    }

    const themeBtn = e.target.closest('[data-theme]');
    if (themeBtn) {
      const t = themes.find((x) => x.id === themeBtn.dataset.theme);
      if (!t) return;
      content.design = {
        ...content.design,
        templateId: t.id,
        bgColor: t.bgColor,
        textColor: t.textColor || '#ffffff',
        accent: t.accent,
        btnBg: t.btnBg,
        btnColor: t.btnColor,
        btnStyle: /0 4px 0 /.test(t.btnShadow || '') ? 'shadow' : content.design.btnStyle
      };
      return changed({ panel: true });
    }
    const styleBtn = e.target.closest('[data-btnstyle]');
    if (styleBtn) {
      content.design.btnStyle = styleBtn.dataset.btnstyle;
      return changed({ panel: true });
    }
    const fontBtn = e.target.closest('[data-font]');
    if (fontBtn) {
      content.design.font = fontBtn.dataset.font;
      return changed({ panel: true });
    }

    const actEl = e.target.closest('[data-act]');
    if (!actEl) {
      const menu = q('#hbeAddMenu');
      if (menu && !e.target.closest('.hbe-add-wrap')) menu.hidden = true;
      return;
    }
    const act = actEl.dataset.act;

    if (act === 'openAdd') {
      const menu = q('#hbeAddMenu');
      menu.hidden = !menu.hidden;
      return;
    }
    if (act === 'uploadAvatar') {
      try {
        const src = await pickImage(400);
        if (src) {
          content.avatar = src;
          changed({ panel: true });
        }
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    if (act === 'uploadCover') {
      try {
        const src = await pickImage(1200);
        if (src) {
          content.cover = src;
          changed({ panel: true });
        }
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    if (act === 'removeCover') {
      content.cover = '';
      return changed({ panel: true });
    }
    if (act === 'removeAvatar') {
      content.avatar = '';
      return changed({ panel: true });
    }

    const card = actEl.closest('[data-bid]');
    if (!card) return;
    const id = card.dataset.bid;
    const idx = content.blocks.findIndex((b) => b.id === id);
    const b = content.blocks[idx];
    if (!b) return;

    switch (act) {
      case 'toggle':
        if (e.target.closest('button') && e.target.closest('button') !== actEl) return;
        openId = openId === id ? null : id;
        renderBlocks();
        return;
      case 'pin':
        b.pinned = !b.pinned;
        toast(b.pinned ? 'Pinned to the top of your page' : 'Unpinned');
        return changed({ blocks: true });
      case 'up':
        if (idx > 0) {
          content.blocks.splice(idx - 1, 0, content.blocks.splice(idx, 1)[0]);
          changed({ blocks: true });
        }
        return;
      case 'down':
        if (idx < content.blocks.length - 1) {
          content.blocks.splice(idx + 1, 0, content.blocks.splice(idx, 1)[0]);
          changed({ blocks: true });
        }
        return;
      case 'delete':
        if (!confirm('Delete this item from your page?')) return;
        content.blocks.splice(idx, 1);
        return changed({ blocks: true });
      case 'addItem': {
        const used = new Set(b.items.map((i) => i.network));
        const next = Object.keys(SOCIAL_NETWORKS).find((n) => !used.has(n)) || 'website';
        b.items.push({ network: next, url: '' });
        return changed({ blocks: true });
      }
      case 'removeItem':
        b.items.splice(parseInt(actEl.dataset.i, 10), 1);
        return changed({ blocks: true });
      case 'uploadImage':
        try {
          const src = await pickImage(900);
          if (src) {
            b.src = src;
            changed({ blocks: true });
          }
        } catch (err) {
          toast(err.message);
        }
        return;
      case 'removeImage':
        b.src = '';
        return changed({ blocks: true });
      default:
    }
  });

  // Drag & drop reordering (desktop). ↑ / ↓ buttons cover touch screens.
  let dragId = null;
  panel.addEventListener('dragstart', (e) => {
    const card = e.target.closest && e.target.closest('[data-bid]');
    if (!card || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    dragId = card.dataset.bid;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', dragId); } catch (_e) {}
  });
  panel.addEventListener('dragover', (e) => {
    if (!dragId) return;
    const card = e.target.closest('[data-bid]');
    if (!card || card.dataset.bid === dragId) return;
    e.preventDefault();
    const rect = card.getBoundingClientRect();
    const after = e.clientY > rect.top + rect.height / 2;
    panel.querySelectorAll('.drop-before,.drop-after').forEach((x) => x.classList.remove('drop-before', 'drop-after'));
    card.classList.add(after ? 'drop-after' : 'drop-before');
  });
  panel.addEventListener('drop', (e) => {
    if (!dragId) return;
    const card = e.target.closest('[data-bid]');
    e.preventDefault();
    if (card && card.dataset.bid !== dragId) {
      const after = card.classList.contains('drop-after');
      const from = content.blocks.findIndex((b) => b.id === dragId);
      const moved = content.blocks.splice(from, 1)[0];
      let to = content.blocks.findIndex((b) => b.id === card.dataset.bid);
      if (after) to += 1;
      content.blocks.splice(to, 0, moved);
      dragId = null;
      changed({ blocks: true });
    }
  });
  panel.addEventListener('dragend', () => {
    dragId = null;
    panel.querySelectorAll('.dragging,.drop-before,.drop-after').forEach((x) => x.classList.remove('dragging', 'drop-before', 'drop-after'));
  });

  qa('[data-tab]').forEach((btn) => {
    btn.onclick = () => {
      tab = btn.dataset.tab;
      renderPanel();
    };
  });
  qa('[data-mview]').forEach((btn) => {
    btn.onclick = () => {
      qa('[data-mview]').forEach((x) => x.classList.toggle('active', x === btn));
      root.classList.toggle('show-preview', btn.dataset.mview === 'preview');
    };
  });

  q('#hbeBack').onclick = async () => {
    await flush();
    dispose();
    onExit();
  };
  q('#hbeCopy').onclick = () => copy(liveUrl);
  q('#hbeShare').addEventListener('click', (e) => {
    const b = e.target.closest('[data-share]');
    if (!b) return;
    if (b.dataset.share === 'copy') copy(liveUrl);
    if (b.dataset.share === 'qr' && window.appShell) {
      flush().then(() => { dispose(); window.appShell.navigate('qr-detail', page.slug); });
    }
    if (b.dataset.share === 'close') {
      justPublished = false;
      renderStatus();
    }
  });

  q('#hbePublish').onclick = async () => {
    const btn = q('#hbePublish');
    btn.disabled = true;
    btn.textContent = 'Publishing…';
    try {
      clearTimeout(saveTimer);
      await saveChain;
      dirty = false;
      const r = await bioApi('POST', '/api/bios/' + encodeURIComponent(page.slug) + '/publish', { content });
      status = 'published';
      hasUnpublished = false;
      saveState = 'saved';
      justPublished = true;
      if (r.page && typeof opts.onPublished === 'function') opts.onPublished(r.page);
      toast('Published! Your page is live.');
    } catch (err) {
      dirty = true;
      toast(err.message || 'Could not publish your page');
    }
    renderStatus();
  };

  q('#hbeDiscard').onclick = async () => {
    if (!confirm('Discard all changes since the last publish?')) return;
    try {
      clearTimeout(saveTimer);
      await saveChain;
      dirty = false;
      const r = await bioApi('POST', '/api/bios/' + encodeURIComponent(page.slug) + '/discard');
      content = JSON.parse(JSON.stringify(r.page.draft));
      content.design = { ...DEFAULT_DESIGN, ...(content.design || {}) };
      hasUnpublished = false;
      openId = null;
      renderPanel();
      renderPreview();
      renderStatus();
      toast('Changes discarded');
    } catch (err) {
      toast(err.message || 'Could not discard changes');
    }
  };

  renderPanel();
  renderPreview();
  renderStatus();
}
