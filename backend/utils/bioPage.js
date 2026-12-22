'use strict';

/**
 * Bio Pages — shared model helpers + renderer.
 *
 * Used by BOTH the server (public page at /m/:slug) and the dashboard editor (live phone
 * preview, bundled by esbuild), so what the user sees while editing is exactly what gets
 * published. Pure JavaScript: no Node or browser APIs.
 *
 * Content shape (draft and published are identical):
 * {
 *   title, tagline, avatar,                       // profile
 *   blocks: [                                     // order = display order (pinned first)
 *     { id, type: 'link',    label, url, pinned }
 *     { id, type: 'social',  items: [{ network, url }], pinned }
 *     { id, type: 'header',  text, pinned }
 *     { id, type: 'text',    text, pinned }
 *     { id, type: 'image',   src, url, alt, pinned }
 *     { id, type: 'youtube', url, pinned }
 *   ],
 *   design: { templateId, bgColor, textColor, accent, btnBg, btnColor, btnStyle, font }
 * }
 */

const icons = require('./icons');

const BLOCK_TYPES = ['link', 'social', 'header', 'text', 'image', 'youtube'];
const BUTTON_STYLES = ['pill', 'rounded', 'square', 'outline', 'shadow'];
const MAX_BLOCKS = 50;
const MAX_IMAGE_CHARS = 400 * 1024; // uploaded images are resized in the browser; ~300KB binary max

const FONTS = {
  jakarta: { label: 'Plus Jakarta Sans', family: "'Plus Jakarta Sans', system-ui, sans-serif", google: 'Plus+Jakarta+Sans:wght@400;600;700;800' },
  inter: { label: 'Inter', family: "'Inter', system-ui, sans-serif", google: 'Inter:wght@400;600;700;800' },
  poppins: { label: 'Poppins', family: "'Poppins', system-ui, sans-serif", google: 'Poppins:wght@400;600;700;800' },
  playfair: { label: 'Playfair Display', family: "'Playfair Display', Georgia, serif", google: 'Playfair+Display:wght@400;600;700;800' },
  mono: { label: 'Space Mono', family: "'Space Mono', ui-monospace, monospace", google: 'Space+Mono:wght@400;700' }
};

// The look every page had before the editor existed (old hardcoded dark page).
const DEFAULT_DESIGN = {
  templateId: null,
  bgColor: '#030712',
  textColor: '#f8fafc',
  accent: '#38bdf8',
  btnBg: '#0d172e',
  btnColor: '#ffffff',
  btnStyle: 'rounded',
  font: 'jakarta'
};

const SOCIAL_NETWORKS = {
  instagram: { label: 'Instagram', placeholder: 'https://instagram.com/yourname' },
  tiktok: { label: 'TikTok', placeholder: 'https://tiktok.com/@yourname' },
  youtube: { label: 'YouTube', placeholder: 'https://youtube.com/@yourchannel' },
  x: { label: 'X (Twitter)', placeholder: 'https://x.com/yourname' },
  facebook: { label: 'Facebook', placeholder: 'https://facebook.com/yourpage' },
  linkedin: { label: 'LinkedIn', placeholder: 'https://linkedin.com/in/yourname' },
  whatsapp: { label: 'WhatsApp', placeholder: 'https://wa.me/923001234567' },
  telegram: { label: 'Telegram', placeholder: 'https://t.me/yourname' },
  spotify: { label: 'Spotify', placeholder: 'https://open.spotify.com/artist/…' },
  github: { label: 'GitHub', placeholder: 'https://github.com/yourname' },
  pinterest: { label: 'Pinterest', placeholder: 'https://pinterest.com/yourname' },
  mail: { label: 'Email', placeholder: 'mailto:you@example.com' },
  website: { label: 'Website', placeholder: 'https://example.com' }
};

/* ------------------------------------------------------------------ */
/* Small utilities                                                     */
/* ------------------------------------------------------------------ */

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function str(val, max) {
  if (val === null || val === undefined) return '';
  return String(val).trim().slice(0, max);
}

function cleanColor(val, fallback) {
  const v = String(val || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(v) || /^#[0-9a-fA-F]{3}$/.test(v) ? v.toLowerCase() : fallback;
}

/** http(s) links only; mailto:/tel: allowed where noted. Returns '' when unsafe. */
function cleanUrl(val, { allowMailTel = false } = {}) {
  let v = str(val, 2048);
  if (!v) return '';
  if (allowMailTel && /^(mailto:|tel:)/i.test(v)) {
    return /^(mailto:|tel:)[^\s<>"']+$/i.test(v) ? v : '';
  }
  if (!/^https?:\/\//i.test(v)) {
    // Users often type "instagram.com/me" — assume https.
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(v)) v = 'https://' + v;
    else return '';
  }
  return /^https?:\/\/[^\s<>"']+$/i.test(v) ? v : '';
}

function cleanImageSrc(val) {
  const v = String(val || '').trim();
  if (!v) return '';
  // Built-in template artwork served by this app (public/templates/<template>/<name>.svg)
  if (/^\/templates\/[a-z0-9_-]+\/[a-z0-9_-]+\.(svg|png|jpe?g|webp)$/i.test(v)) return v;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(v)) {
    return v.length <= MAX_IMAGE_CHARS ? v : '';
  }
  return cleanUrl(v);
}

function newBlockId() {
  return (Date.now().toString(36) + Math.random().toString(36).slice(2, 8)).slice(-12);
}

function cleanId(val) {
  const v = String(val || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);
  return v || newBlockId();
}

function youtubeId(url) {
  const v = String(url || '');
  const m =
    v.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/) ||
    v.match(/[?&]v=([a-zA-Z0-9_-]{11})/) ||
    v.match(/youtube\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : '';
}

/* ------------------------------------------------------------------ */
/* Sanitizing / normalizing content                                    */
/* ------------------------------------------------------------------ */

function sanitizeDesign(input) {
  const d = input && typeof input === 'object' ? input : {};
  return {
    templateId: d.templateId ? str(d.templateId, 60).replace(/[^a-zA-Z0-9_-]/g, '') || null : null,
    bgColor: cleanColor(d.bgColor, DEFAULT_DESIGN.bgColor),
    textColor: cleanColor(d.textColor, DEFAULT_DESIGN.textColor),
    accent: cleanColor(d.accent, DEFAULT_DESIGN.accent),
    btnBg: cleanColor(d.btnBg, DEFAULT_DESIGN.btnBg),
    btnColor: cleanColor(d.btnColor, DEFAULT_DESIGN.btnColor),
    btnStyle: BUTTON_STYLES.includes(d.btnStyle) ? d.btnStyle : DEFAULT_DESIGN.btnStyle,
    font: Object.prototype.hasOwnProperty.call(FONTS, d.font) ? d.font : DEFAULT_DESIGN.font
  };
}

/**
 * Whitelists everything a client sends. Invalid URLs are kept as '' (so a half-typed link
 * stays in the editor) — the renderer simply skips blocks without a usable URL.
 */
function sanitizeBlock(input) {
  if (!input || typeof input !== 'object' || !BLOCK_TYPES.includes(input.type)) return null;
  const base = { id: cleanId(input.id), type: input.type, pinned: !!input.pinned };
  switch (input.type) {
    case 'link':
      return { ...base, label: str(input.label, 100), url: cleanUrl(input.url, { allowMailTel: true }) };
    case 'social': {
      const items = (Array.isArray(input.items) ? input.items : [])
        .filter((it) => it && Object.prototype.hasOwnProperty.call(SOCIAL_NETWORKS, it.network))
        .slice(0, 12)
        .map((it) => ({ network: it.network, url: cleanUrl(it.url, { allowMailTel: true }) }));
      return { ...base, items };
    }
    case 'header':
      return { ...base, text: str(input.text, 80) };
    case 'text':
      return { ...base, text: str(input.text, 1000) };
    case 'image':
      return { ...base, src: cleanImageSrc(input.src), url: cleanUrl(input.url), alt: str(input.alt, 140) };
    case 'youtube':
      return { ...base, url: cleanUrl(input.url) };
    default:
      return null;
  }
}

function sanitizeContent(input) {
  const c = input && typeof input === 'object' ? input : {};
  const seen = new Set();
  const blocks = (Array.isArray(c.blocks) ? c.blocks : [])
    .map(sanitizeBlock)
    .filter(Boolean)
    .filter((b) => {
      if (seen.has(b.id)) b.id = newBlockId();
      seen.add(b.id);
      return true;
    })
    .slice(0, MAX_BLOCKS);
  return {
    title: str(c.title, 100),
    tagline: str(c.tagline, 250),
    avatar: cleanImageSrc(c.avatar),
    cover: cleanImageSrc(c.cover),
    blocks,
    design: sanitizeDesign(c.design)
  };
}

/** Old pages only have `links` + `theme`: turn them into link blocks + the old dark design. */
function legacyToContent(doc) {
  const d = doc || {};
  const blocks = Array.isArray(d.blocks) && d.blocks.length
    ? d.blocks
    : (Array.isArray(d.links) ? d.links : []).map((l, i) => ({
        // Stable ids: the tracked-click URL /m/<slug>/b/<id> is resolved against a fresh conversion,
        // so random ids made every legacy link bounce back to the page.
        id: `legacy${i}`,
        type: 'link',
        label: l && (l.label || l.url),
        url: l && l.url
      }));
  return sanitizeContent({
    title: d.title,
    tagline: d.tagline,
    avatar: d.avatar,
    cover: d.cover,
    blocks,
    design: d.design || DEFAULT_DESIGN
  });
}

/**
 * Artwork + starter copy for the built-in templates. Images live in public/templates/<id>/
 * (cover banner, logo, promo picture) and are ordinary content: users can replace or remove
 * every one of them in the editor.
 */
const TEMPLATE_EXTRAS = {
  grand_hotel: { header: 'Stay with us', promoAlt: 'Infinity pool at sunset', text: 'Seaside suites, a rooftop pool and a full spa — five minutes from the beach.' },
  hearth_home: { header: 'New collection', promoAlt: 'Living room with the Hearth armchair', text: 'Handmade furniture and decor for warm, calm spaces. Free delivery on orders over $150.' },
  the_brew: { header: 'This season', promoAlt: 'Orange cold brew over ice', text: 'Small-batch roasts, cold brew on tap and fresh pastries every morning.' },
  cyberpulse_music: { header: 'Out now', promoAlt: 'Echoes EP on vinyl', text: 'The new EP “Echoes” — six tracks of late-night synthwave. Out everywhere now.' },
  glow_skincare: { header: 'Bestseller', promoAlt: 'Glow vitamin C serum', text: 'Clean, botanical formulas — dermatologist tested and cruelty-free.' },
  devforge_hub: { header: 'How it works', promoAlt: 'DevForge build pipeline', text: 'Ship from your terminal in seconds. Open source and MIT licensed.' },
  fitapex_coach: { header: 'Your progress', promoAlt: 'Weekly training goals', text: '12-week programs with weekly check-ins, custom macros and form reviews.' },
  atelier_bistro: { header: 'Signature cocktails', promoAlt: 'Blood orange negroni', text: 'Seasonal tasting menu Tuesday to Sunday from 6 pm. Walk-ins welcome at the bar.' },
  aura_photography: { header: 'Latest stories', promoAlt: 'Recent wedding portraits', text: 'Now booking 2026–27 weddings and portrait sessions worldwide.' },
  nexus_web3: { header: 'Fund performance', promoAlt: 'Portfolio growth chart', text: 'Research-driven investments in open, decentralized AI infrastructure.' },
  elena_books: { header: 'The Silent Isle trilogy', promoAlt: 'The Silent Isle book series', text: 'Book three arrives this autumn. Pre-order now for a signed copy.' },
  nova_agency: { header: 'Selected work', promoAlt: '3D brand identity showcase', text: 'We design 3D brand worlds and digital products for ambitious teams.' }
};

function firstHex(val, fallback) {
  const m = String(val || '').match(/#[0-9a-fA-F]{6}/);
  return m ? m[0] : fallback;
}

function cleanLabel(val) {
  return String(val || '').replace(/[↗→]/g, '').trim();
}

/** Template (dashboard catalog entry) → starting content for a new page. */
function contentFromTemplate(t, slug) {
  if (!t) {
    return sanitizeContent({
      title: slug ? slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()) : 'My Page',
      tagline: 'Welcome to my page',
      blocks: [
        { id: newBlockId(), type: 'link', label: 'My website', url: '' },
        { id: newBlockId(), type: 'social', items: [{ network: 'instagram', url: '' }] }
      ],
      design: { ...DEFAULT_DESIGN, bgColor: '#ffffff', textColor: '#0b132b', accent: '#0070f3', btnBg: '#0070f3', btnColor: '#ffffff', btnStyle: 'pill' }
    });
  }
  const socials = Array.isArray(t.socials) ? t.socials : [];
  const id = String(t.id || '').replace(/[^a-z0-9_-]/gi, '');
  const extra = TEMPLATE_EXTRAS[id];
  const art = (name) => (extra ? `/templates/${id}/${name}.svg` : '');
  return sanitizeContent({
    title: t.title,
    tagline: t.tagline,
    cover: art('cover'),
    avatar: art('logo'),
    blocks: [
      socials.length ? { id: newBlockId(), type: 'social', items: socials.map((n) => ({ network: n === 'globe' ? 'website' : n, url: '' })) } : null,
      t.btn1Text ? { id: newBlockId(), type: 'link', label: cleanLabel(t.btn1Text), url: t.btn1Url } : null,
      t.btn2Text ? { id: newBlockId(), type: 'link', label: cleanLabel(t.btn2Text), url: t.btn2Url } : null,
      extra ? { id: newBlockId(), type: 'header', text: extra.header } : null,
      extra ? { id: newBlockId(), type: 'image', src: art('promo'), url: '', alt: extra.promoAlt } : null,
      extra ? { id: newBlockId(), type: 'text', text: extra.text } : null
    ].filter(Boolean),
    design: {
      templateId: t.id,
      bgColor: firstHex(t.bgColor, DEFAULT_DESIGN.bgColor),
      textColor: t.textColor || '#ffffff',
      accent: firstHex(t.accent, DEFAULT_DESIGN.accent),
      btnBg: firstHex(t.btnBg, DEFAULT_DESIGN.btnBg),
      btnColor: firstHex(t.btnColor, '#ffffff'),
      btnStyle: /0 4px 0 /.test(t.btnShadow || '') ? 'shadow' : 'pill',
      font: 'jakarta'
    }
  });
}

function orderedBlocks(blocks) {
  const list = Array.isArray(blocks) ? blocks : [];
  return [...list.filter((b) => b.pinned), ...list.filter((b) => !b.pinned)];
}

function contentEquals(a, b) {
  return JSON.stringify(sanitizeContent(a)) === JSON.stringify(sanitizeContent(b));
}

/* ------------------------------------------------------------------ */
/* Rendering                                                            */
/* ------------------------------------------------------------------ */

function socialIconSvg(name, color) {
  const c = escapeHtml(color || 'currentColor');
  switch (name) {
    case 'instagram':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
    case 'mail':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;
    case 'youtube':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="${c}"/></svg>`;
    case 'x':
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="${c}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
    case 'facebook':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>`;
    case 'whatsapp':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48zm8.06-17.54A11.32 11.32 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z"/></svg>`;
    case 'spotify':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;
    case 'tiktok':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.47V8.65a8.27 8.27 0 0 0 4.9 1.6V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>`;
    case 'github':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
    case 'linkedin':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`;
    case 'pinterest':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>`;
    case 'telegram':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${c}"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.56 8.16l-1.92 9.07c-.14.65-.53.81-1.08.5l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.03 5.51-4.98c.24-.21-.05-.33-.37-.12l-6.81 4.29-2.94-.92c-.64-.2-.65-.64.13-.95l11.48-4.42c.53-.2 1 .12.8 1.08z"/></svg>`;
    default:
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
  }
}

function isLight(hex) {
  const h = String(hex || '').replace('#', '');
  const full = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

function fontStylesheetUrl(fontKey) {
  const f = FONTS[fontKey] || FONTS.jakarta;
  return `https://fonts.googleapis.com/css2?family=${f.google}&display=swap`;
}

/** CSS scoped to `.hb-page` so it can sit inside the dashboard preview without leaking. */
function renderCss(design) {
  const d = sanitizeDesign(design);
  const f = FONTS[d.font] || FONTS.jakarta;
  const radius = { pill: '999px', rounded: '14px', square: '4px', outline: '999px', shadow: '12px' }[d.btnStyle];
  const outline = d.btnStyle === 'outline';
  const btnBg = outline ? 'transparent' : d.btnBg;
  const btnColor = outline ? d.textColor : d.btnColor;
  const btnBorder = outline ? `2px solid ${d.textColor}` : '1px solid rgba(127,127,127,0.18)';
  const btnShadow = d.btnStyle === 'shadow' ? `0 4px 0 ${d.accent}` : '0 4px 14px rgba(0,0,0,0.12)';
  const muted = isLight(d.bgColor) ? 'rgba(15,23,42,0.62)' : 'rgba(248,250,252,0.68)';
  return `
.hb-page{--hb-bg:${d.bgColor};--hb-text:${d.textColor};--hb-accent:${d.accent};background:${d.bgColor};color:${d.textColor};font-family:${f.family};min-height:100%;box-sizing:border-box;padding:40px 18px 28px;text-align:center;-webkit-font-smoothing:antialiased}
.hb-page *{box-sizing:border-box}
.hb-wrap{max-width:520px;margin:0 auto}
.hb-cover{margin:-22px -4px 0;border-radius:22px;overflow:hidden;aspect-ratio:12/5;background:rgba(127,127,127,.15)}
.hb-cover img{display:block;width:100%;height:100%;object-fit:cover}
.hb-has-cover .hb-avatar,.hb-has-cover .hb-avatar-fallback{position:relative;margin-top:-52px;border:4px solid ${d.bgColor};box-shadow:0 6px 18px rgba(0,0,0,.18)}
.hb-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;border:3px solid ${d.accent}}
.hb-avatar-fallback{width:96px;height:96px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;font-size:32px;font-weight:800;background:${d.accent};color:${isLight(d.accent) ? '#0b132b' : '#ffffff'}}
.hb-title{font-size:24px;font-weight:800;letter-spacing:-0.4px;margin:0 0 6px;line-height:1.25;word-wrap:break-word}
.hb-tagline{font-size:14.5px;line-height:1.55;margin:0 0 24px;color:${muted};word-wrap:break-word}
.hb-blocks{display:flex;flex-direction:column;gap:14px}
.hb-btn{display:block;width:100%;padding:16px 20px;border-radius:${radius};background:${btnBg};color:${btnColor};border:${btnBorder};box-shadow:${btnShadow};text-decoration:none;font-weight:700;font-size:15px;line-height:1.3;transition:transform .15s ease,opacity .15s ease;word-wrap:break-word}
.hb-btn:hover{transform:translateY(-2px);opacity:.94}
.hb-btn.hb-empty{opacity:.45;border-style:dashed}
.hb-social{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;padding:2px 0}
.hb-social a,.hb-social span{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;color:${d.textColor};text-decoration:none;transition:transform .15s ease}
.hb-social a:hover{transform:scale(1.1)}
.hb-social .hb-empty{opacity:.35}
.hb-header{font-size:13px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;margin:10px 0 0;color:${d.accent}}
.hb-text{font-size:14.5px;line-height:1.6;margin:0;color:${muted};white-space:normal;word-wrap:break-word}
.hb-image{display:block;width:100%;border-radius:16px;overflow:hidden}
.hb-image img{display:block;width:100%;height:auto}
.hb-video{position:relative;width:100%;padding-top:56.25%;border-radius:16px;overflow:hidden;background:#000}
.hb-video iframe,.hb-video img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}
.hb-video .hb-play{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.hb-placeholder{padding:14px;border:1.5px dashed rgba(127,127,127,.45);border-radius:14px;font-size:13px;color:${muted}}
.hb-brand{margin-top:34px;font-size:12px;color:${muted}}
.hb-brand a{color:${d.accent};text-decoration:none;font-weight:700}
`;
}

/**
 * HTML for the page body.
 * opts.mode: 'public' → real links go through /m/:slug/b/:blockId (click tracking), YouTube embeds.
 *            'preview' → editor phone preview: no navigation, empty blocks shown as placeholders,
 *                        YouTube shown as a thumbnail (the dashboard CSP does not allow embeds).
 */
function renderBodyHtml(content, opts) {
  const o = opts || {};
  const preview = o.mode === 'preview';
  const slug = encodeURIComponent(String(o.slug || ''));
  const c = sanitizeContent(content);
  const d = c.design;

  const href = (block, index) => {
    if (preview) return '#';
    const q = index !== undefined ? `?i=${index}` : '';
    return `/m/${slug}/b/${encodeURIComponent(block.id)}${q}`;
  };
  const linkAttrs = (url) =>
    preview ? 'onclick="return false"' : /^(mailto:|tel:)/i.test(url) ? '' : 'target="_blank" rel="noopener noreferrer"';

  const parts = orderedBlocks(c.blocks).map((b) => {
    switch (b.type) {
      case 'link': {
        if (!b.url) {
          return preview ? `<span class="hb-btn hb-empty">${escapeHtml(b.label || 'New link')}</span>` : '';
        }
        return `<a class="hb-btn" href="${escapeHtml(href(b))}" ${linkAttrs(b.url)}>${escapeHtml(b.label || b.url)}</a>`;
      }
      case 'social': {
        const icons = b.items
          .map((it, i) => {
            const label = escapeHtml((SOCIAL_NETWORKS[it.network] || {}).label || it.network);
            const icon = socialIconSvg(it.network, d.textColor);
            if (!it.url) return preview ? `<span class="hb-empty" title="${label}">${icon}</span>` : '';
            return `<a href="${escapeHtml(href(b, i))}" ${linkAttrs(it.url)} title="${label}" aria-label="${label}">${icon}</a>`;
          })
          .join('');
        return icons ? `<div class="hb-social">${icons}</div>` : '';
      }
      case 'header':
        return b.text ? `<h2 class="hb-header">${escapeHtml(b.text)}</h2>` : preview ? '<div class="hb-placeholder">Header</div>' : '';
      case 'text':
        return b.text
          ? `<p class="hb-text">${escapeHtml(b.text).replace(/\n/g, '<br>')}</p>`
          : preview ? '<div class="hb-placeholder">Text</div>' : '';
      case 'image': {
        if (!b.src) return preview ? '<div class="hb-placeholder">' + icons.ico('image', 22) + ' Image</div>' : '';
        const img = `<img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.alt)}" loading="lazy">`;
        return b.url && !preview
          ? `<a class="hb-image" href="${escapeHtml(href(b))}" ${linkAttrs(b.url)}>${img}</a>`
          : `<div class="hb-image">${img}</div>`;
      }
      case 'youtube': {
        const vid = youtubeId(b.url);
        if (!vid) return preview ? '<div class="hb-placeholder">▶ YouTube video</div>' : '';
        if (preview) {
          return `<div class="hb-video"><img src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt=""><span class="hb-play">▶</span></div>`;
        }
        return `<div class="hb-video"><iframe src="https://www.youtube-nocookie.com/embed/${vid}" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
      }
      default:
        return '';
    }
  });

  const initials = escapeHtml((c.title || 'HL').trim().slice(0, 2).toUpperCase());
  const avatar = c.avatar
    ? `<img class="hb-avatar" src="${escapeHtml(c.avatar)}" alt="">`
    : `<div class="hb-avatar-fallback">${initials}</div>`;

  const cover = c.cover ? `<div class="hb-cover"><img src="${escapeHtml(c.cover)}" alt=""></div>` : '';

  return `<div class="hb-page${c.cover ? ' hb-has-cover' : ''}"><div class="hb-wrap">
${cover}
${avatar}
<h1 class="hb-title">${escapeHtml(c.title || 'My Page')}</h1>
${c.tagline ? `<p class="hb-tagline">${escapeHtml(c.tagline)}</p>` : '<div style="height:18px"></div>'}
<div class="hb-blocks">${parts.filter(Boolean).join('\n')}</div>
<div class="hb-brand">Powered by <a href="/" ${preview ? 'onclick="return false"' : ''}>HEA Link</a></div>
</div></div>`;
}

/** Full standalone HTML document for the public page. */
function renderPublicPage(content, { slug } = {}) {
  const c = sanitizeContent(content);
  const title = escapeHtml(c.title || 'HEA Link Bio');
  const desc = escapeHtml(c.tagline || 'Links, socials and more — powered by HEA Link');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
${c.avatar && /^https?:/i.test(c.avatar) ? `<meta property="og:image" content="${escapeHtml(c.avatar)}">` : ''}
<meta name="theme-color" content="${escapeHtml(c.design.bgColor)}">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${escapeHtml(fontStylesheetUrl(c.design.font))}" rel="stylesheet">
<style>html,body{margin:0;padding:0;min-height:100%;background:${escapeHtml(c.design.bgColor)}}${renderCss(c.design)}</style>
</head>
<body>
${renderBodyHtml(c, { mode: 'public', slug })}
</body>
</html>`;
}

/** The URL a tracked click (/m/:slug/b/:blockId?i=n) should go to, or '' if none. */
function resolveBlockTarget(content, blockId, index) {
  const c = sanitizeContent(content);
  const b = c.blocks.find((x) => x.id === String(blockId || '').toLowerCase());
  if (!b) return '';
  if (b.type === 'link' || b.type === 'image') return b.url || '';
  if (b.type === 'social') {
    const it = b.items[parseInt(index, 10) || 0];
    return (it && it.url) || '';
  }
  return '';
}

module.exports = {
  BLOCK_TYPES,
  BUTTON_STYLES,
  FONTS,
  SOCIAL_NETWORKS,
  DEFAULT_DESIGN,
  MAX_BLOCKS,
  TEMPLATE_EXTRAS,
  escapeHtml,
  newBlockId,
  youtubeId,
  sanitizeContent,
  sanitizeBlock,
  sanitizeDesign,
  legacyToContent,
  contentFromTemplate,
  contentEquals,
  orderedBlocks,
  renderCss,
  renderBodyHtml,
  renderPublicPage,
  resolveBlockTarget,
  fontStylesheetUrl,
  socialIconSvg
};
