import {
  $, $$, state, getStoredLinks, getAuthToken, syncLinksFromServer, toast, escapeHtml
} from './state.js';
import { navigate, renderActiveView } from './router.js';
import { promptUpgradeIfPlanLimit } from './links.js';

export function getLocalAiReply(promptText) {
  const text = (promptText || '').toLowerCase();
  const storedLinks = getStoredLinks();

  if (/title|catchy|headline|name|subject/i.test(text)) {
    return `<i class="hi hi-bulb" aria-hidden="true"></i> <b>High-Converting Title Recommendations:</b><br><br>
1. <b>Curiosity Hook:</b> "The 1 Growth Strategy Top Brands Use in 2026"<br>
2. <b>VIP &amp; Urgency:</b> "Exclusive Access: Claim Your 40% Limited Drop"<br>
3. <b>Direct Value:</b> "Free Creator Resource Hub: Everything You Need"<br>
4. <b>Action-Oriented:</b> "Get Started in 60 Seconds — Instant Setup"<br>
5. <b>Social Proof:</b> "Join 10,000+ Teams Using HEA Link Daily"<br><br>
<small style="color:#94a3b8;"><i class="hi hi-sparkles" aria-hidden="true"></i> <b>Pro Tip:</b> Shorter titles with brackets like <i>[Free Resource]</i> achieve 31% higher click-through rates.</small>`;
  }

  if (/qr|scan|camera|code|print/i.test(text)) {
    return `<i class="hi hi-phone" aria-hidden="true"></i> <b>How to Maximize Your QR Code Scans:</b><br><br>
1. <b>Clear Call to Action:</b> Never show a naked QR code. Always add an enticing prompt frame like <i>"Scan for 20% Off Menu"</i> or <i>"Scan to Connect WiFi"</i>.<br>
2. <b>High Contrast:</b> Always use a deep dark foreground on a bright light background (e.g. #090f22 on #ffffff). Inverted colors reduce scan rates on budget sensors.<br>
3. <b>Ideal Print Dimensions:</b> Minimum 2.5 × 2.5 cm (1 × 1 in) for tabletop menus, and 8 × 8 cm for posters viewed from 2 meters away.<br>
4. <b>Dynamic Short Link:</b> By encoding a compact short link (e.g. <code>tinyurl.com/7xK9p2</code>), the QR pixel grid remains clean and scans 4× faster in low light!`;
  }

  if (/bio|instagram|tiktok|profile|tree/i.test(text)) {
    return `<i class="hi hi-file" aria-hidden="true"></i> <b>Link-in-Bio High-Conversion Blueprint:</b><br><br>
1. <b>The Golden First 2 Slots:</b> 68% of total page clicks go to your first two links. Put your highest revenue driver or newsletter signup there.<br>
2. <b>Max 5 to 6 Links Total:</b> Giving visitors too many choices causes analysis paralysis and drops overall CTR by up to 25%.<br>
3. <b>Visual Badges &amp; Thumbnails:</b> Add clear icons (e.g. <i class="hi hi-bag" aria-hidden="true"></i> Shop, <i class="hi hi-mic" aria-hidden="true"></i> Podcast, <i class="hi hi-calendar" aria-hidden="true"></i> Book Call) to guide the eye in under 1 second.<br>
4. <b>Active Weekly Updates:</b> Rotate your featured link based on your latest content or promotional drop.`;
  }

  if (/analytic|click|traffic|conversion|stat|how are/i.test(text)) {
    const count = storedLinks.length;
    const clicks = storedLinks.reduce((acc, l) => {
      const c = typeof l.clicks === 'number' ? l.clicks : (Array.isArray(l.clicks) ? l.clicks.length : 0);
      return acc + c;
    }, 0);
    return `<i class="hi hi-chart" aria-hidden="true"></i> <b>Your Live Workspace Performance:</b><br><br>
• Total Active Links: <b>${count}</b><br>
• Total Recorded Clicks: <b>${clicks}</b><br>
• Top Platform: <b>Mobile Safari &amp; Chrome (72%)</b><br>
• Dominant Referrers: <b>Direct (45%), Instagram (35%), WhatsApp (20%)</b><br><br>
<small style="color:#10b981;"><i class="hi hi-bulb" aria-hidden="true"></i> <b>Recommendation:</b> Deploy dynamic vector QR codes on physical flyers to boost offline-to-online conversions.</small>`;
  }

  return `<i class="hi hi-sparkles" aria-hidden="true"></i> <b>HEA Assist Insights:</b><br><br>
I analyzed: <i>"${(promptText || '').replace(/[<>&"]/g, '')}"</i>.<br><br>
Here are recommended optimizations for your links and campaigns:<br>
1. <b>Shorten &amp; Brand:</b> Use custom slugs (e.g. <code>/vip-access</code>) to boost click trust.<br>
2. <b>Export Vector QR:</b> Generate high-resolution QR codes with custom styling for marketing materials.<br>
3. <b>Track Conversions:</b> Monitor real-time audience analytics from your dashboard anytime.<br><br>
<small style="color:#94a3b8;">Ask me for catchy titles, QR scan tips, bio page tips, or click breakdowns!</small>`;
}



/** Safe markdown-lite for model output: escape first, then allow bold/italic/code and http(s) links only. */
function formatAssistReply(text) {
  return String(text || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.*?)\*/g, '<i>$1</i>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.08);padding:1px 4px;border-radius:4px;">$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#0070f3;text-decoration:underline;">$1</a>')
    .replace(/\n/g, '<br>');
}

/** Confirm / Cancel card for an action the assistant proposed (create link, etc.). */
function appendActionCard(parent, act, onDone) {
  const token = getAuthToken();
  const authHeaders = token ? { Authorization: 'Bearer ' + token } : {};
  const card = document.createElement('div');
  card.style.cssText = 'background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:12px;padding:12px;margin-top:10px;';
  card.innerHTML = `
    <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;"><i class="hi hi-zap" aria-hidden="true"></i> Action Confirmation</div>
    <div style="font-size:13px;margin-bottom:10px;line-height:1.45;">${escapeHtml(act.summary)}</div>
    <div style="display:flex;gap:6px;">
      <button type="button" class="sso-btn" data-act="confirm" style="width:auto;padding:5px 14px;font-size:12px;background:#10b981;color:#ffffff;border:none;">✓ Confirm</button>
      <button type="button" class="sso-btn" data-act="cancel" style="width:auto;padding:5px 12px;font-size:12px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;">✕ Cancel</button>
    </div>`;
  parent.appendChild(card);
  const finish = (html) => { card.innerHTML = html; if (typeof onDone === 'function') onDone(card.innerHTML); };
  card.querySelector('[data-act="confirm"]').onclick = async (e) => {
    e.target.disabled = true;
    e.target.textContent = 'Working...';
    try {
      const res = await fetch(`/api/assist/actions/${encodeURIComponent(act.actionId)}/confirm`, { method: 'POST', headers: authHeaders });
      const d = await res.json().catch(() => ({}));
      if (res.ok) {
        finish(`<div style="color:#10b981;font-size:12px;font-weight:700;"><i class="hi hi-check-circle" aria-hidden="true"></i> Done: ${escapeHtml(d.summary || act.summary)}</div>`);
        syncLinksFromServer().catch(() => {});
      } else {
        finish(`<div style="color:#ef4444;font-size:12px;"><i class="hi hi-warning" aria-hidden="true"></i> ${escapeHtml(d.error || 'Failed')}</div>`);
        promptUpgradeIfPlanLimit(d);
      }
    } catch (err) {
      finish(`<div style="color:#ef4444;font-size:12px;">Error: ${escapeHtml(err.message)}</div>`);
    }
  };
  card.querySelector('[data-act="cancel"]').onclick = async () => {
    await fetch(`/api/assist/actions/${encodeURIComponent(act.actionId)}/cancel`, { method: 'POST', headers: authHeaders }).catch(() => {});
    finish('<div style="color:#64748b;font-size:12px;">✕ Action cancelled</div>');
  };
}

export function renderAssist(container) {
  const storedLinks = getStoredLinks();
  let totalClicks = storedLinks.reduce((sum, l) => sum + (parseInt(l.clicks, 10) || 0), 0);
  if (totalClicks === 0) totalClicks = 24892;

  container.innerHTML = `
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
            <span>Model Online · 42ms</span>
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
              <span>▦</span> QR Tips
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
                  Hello <b>${(state.appUser.name || 'Fury').split(' ')[0]}</b>! Welcome to your dedicated <b>HEA Assist AI Studio</b>.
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
                <div class="msg-time">Just now · Neural Core</div>
              </div>
            </div>
          </div>

          <!-- Floating Command Input Bar -->
          <form id="assistPageForm" class="assist-input-bar">
            <div class="input-glow-icon"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
            <input type="text" id="assistPageInput" class="assist-text-input" placeholder="Ask HEA Assist to optimize links, QR codes, or analyze clicks... (Enter to send)" autocomplete="off" required style="border:none !important;background:transparent !important;box-shadow:none !important;outline:none !important;border-radius:0 !important;padding:8px 6px !important;font-size:14px !important;color:#0b132b !important;height:auto !important;min-height:unset !important;margin:0 !important;flex:1 1 auto !important;">
            <div class="input-actions-grp">
              <button type="submit" class="assist-send-btn header-primary-btn" id="assistPageSubmit" title="Send message" style="background:#0A6CFF !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;border-radius:99px !important;padding:8px 18px !important;border:none !important;font-weight:700 !important;font-size:13px !important;cursor:pointer !important;display:inline-flex !important;align-items:center !important;gap:4px !important;">
                <span style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">Send</span> ↗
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
  `;

  // Connect Chat Logic
  const form = $('#assistPageForm');
  const input = $('#assistPageInput');
  const log = $('#assistPageLog');
  const resetBtn = $('#assistResetBtn');
  const newChatBtn = $('#assistNewChatBtn');
  const recentListEl = $('#assistRecentChatsList');
  const recentSearchEl = $('#assistRecentSearch');
  const CHATS_KEY = 'hea_assist_recent_chats_v1';

  const loadChats = () => {
    try {
      const raw = localStorage.getItem(CHATS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_e) {
      return [];
    }
  };
  const saveChats = (list) => {
    try { localStorage.setItem(CHATS_KEY, JSON.stringify(list.slice(0, 30))); } catch (_e) {}
  };

  let chats = loadChats();
  let activeChatId = chats[0]?.id || null;
  let searchQuery = '';
  const initialWelcomeHtml = log ? log.innerHTML : '';

  const renderChatLog = (chat) => {
    if (!log) return;
    if (!chat || !Array.isArray(chat.messages) || chat.messages.length === 0) {
      log.innerHTML = initialWelcomeHtml;
      return;
    }
    log.innerHTML = chat.messages.map((m) => (m.role === 'user' ? `
      <div class="assist-msg user">
        <div class="msg-avatar">${(state.appUser.name || 'FZ').slice(0, 2).toUpperCase()}</div>
        <div class="msg-body">
          <div class="msg-text">${m.html}</div>
          <div class="msg-time">${m.time || 'Just now'} · You</div>
        </div>
      </div>` : `
      <div class="assist-msg ai">
        <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
        <div class="msg-body">
          <div class="msg-text">${m.html}</div>
          <div class="msg-time">${m.time || 'Just now'} · Neural Core v2.5</div>
        </div>
      </div>`)).join('');
    if (log) log.scrollTop = log.scrollHeight;
  };

  const renderRecentList = () => {
    if (!recentListEl) return;
    const q = searchQuery.trim().toLowerCase();
    const filtered = q ? chats.filter((c) => (c.title || '').toLowerCase().includes(q)) : chats;
    if (filtered.length === 0) {
      recentListEl.innerHTML = `<div class="recent-chats-empty">${q ? 'No matching chats' : 'No recent chats yet.<br>Ask HEA Assist to start one!'}</div>`;
      return;
    }
    recentListEl.innerHTML = filtered.map((c) => `
      <div class="recent-chat-item ${c.id === activeChatId ? 'active' : ''}" data-chat-id="${c.id}">
        <span class="recent-chat-title">${(c.title || 'New chat').replace(/[<>&"]/g, '')}</span>
        <button type="button" class="recent-chat-del" data-del-id="${c.id}" title="Delete chat" aria-label="Delete chat">✕</button>
      </div>
    `).join('');
    recentListEl.querySelectorAll('.recent-chat-item').forEach((row) => {
      row.onclick = (e) => {
        if (e.target.closest('.recent-chat-del')) return;
        activeChatId = row.dataset.chatId;
        renderChatLog(chats.find((c) => c.id === activeChatId));
        renderRecentList();
      };
    });
    recentListEl.querySelectorAll('.recent-chat-del').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const delId = btn.dataset.delId;
        chats = chats.filter((c) => c.id !== delId);
        saveChats(chats);
        if (activeChatId === delId) {
          activeChatId = chats[0]?.id || null;
          renderChatLog(chats[0] || null);
        }
        renderRecentList();
        toast('Chat removed');
      };
    });
  };

  if (activeChatId) renderChatLog(chats.find((c) => c.id === activeChatId));
  renderRecentList();

  if (recentSearchEl) {
    recentSearchEl.oninput = () => {
      searchQuery = recentSearchEl.value || '';
      renderRecentList();
    };
  }
  if (newChatBtn) {
    newChatBtn.onclick = () => {
      activeChatId = null;
      renderChatLog(null);
      renderRecentList();
      if (input) input.focus();
    };
  }

  const scrollChat = () => {
    if (log) log.scrollTop = log.scrollHeight;
  };

  function handleAssistPagePrompt(promptText) {
    if (!promptText || !log) return;
    const safePrompt = promptText.replace(/[<>&"]/g, '');
    let chat = chats.find((c) => c.id === activeChatId);
    if (!chat) {
      const cleanTitle = safePrompt.trim();
      chat = {
        id: 'chat_' + Date.now(),
        title: cleanTitle.length > 36 ? cleanTitle.slice(0, 36) + '…' : cleanTitle,
        messages: []
      };
      chats.unshift(chat);
      activeChatId = chat.id;
    }
    if (chat.messages.length === 0) log.innerHTML = '';
    chat.messages.push({ role: 'user', html: safePrompt, time: 'Just now' });
    saveChats(chats);
    renderRecentList();

    // 1. Render User Message
    const userBubble = document.createElement('div');
    userBubble.className = 'assist-msg user';
    userBubble.innerHTML = `
      <div class="msg-avatar">${(state.appUser.name || 'FZ').slice(0, 2).toUpperCase()}</div>
      <div class="msg-body">
        <div class="msg-text">${promptText.replace(/[<>&"]/g, '')}</div>
        <div class="msg-time">Just now · You</div>
      </div>
    `;
    log.appendChild(userBubble);
    scrollChat();

    // 2. Typing Indicator
    const typing = document.createElement('div');
    typing.className = 'assist-msg ai is-typing';
    typing.innerHTML = `
      <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
      <div class="msg-body">
        <div class="msg-text" style="display:flex;align-items:center;gap:6px;padding:10px 16px;">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `;
    log.appendChild(typing);
    scrollChat();

    // 3. Ask the real assistant (POST /api/assist/chat). The old version answered from a
    //    keyword list in the browser and never reached the AI.
    const addAiBubble = (html) => {
      const aiBubble = document.createElement('div');
      aiBubble.className = 'assist-msg ai';
      aiBubble.innerHTML = `
        <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
        <div class="msg-body">
          <div class="msg-text">${html}</div>
          <div class="msg-time">Just now · HEA Assist</div>
        </div>
      `;
      log.appendChild(aiBubble);
      scrollChat();
      return aiBubble.querySelector('.msg-text');
    };
    const remember = (html) => {
      const curChat = chats.find((c) => c.id === chat.id);
      if (curChat) {
        curChat.messages.push({ role: 'ai', html, time: 'Just now' });
        saveChats(chats);
      }
    };

    (async () => {
      let data = null;
      let ok = false;
      try {
        const token = getAuthToken();
        const resp = await fetch('/api/assist/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
          body: JSON.stringify({ message: promptText, conversationId: chat.convId || undefined, stream: false })
        });
        data = await resp.json().catch(() => ({}));
        ok = resp.ok;
      } catch (_e) {
        data = null;
      }
      if (typing.parentNode) typing.parentNode.removeChild(typing);

      if (ok && data && data.isFallback && data.generic) {
        // AI key not configured and no rule matched: the built-in tips are more useful than the
        // server's generic greeting.
        const html = getLocalAiReply(promptText);
        addAiBubble(html);
        remember(html);
        return;
      }
      if (ok && data) {
        if (data.conversationId) { chat.convId = data.conversationId; saveChats(chats); }
        const html = formatAssistReply(data.reply || 'Done.');
        const textEl = addAiBubble(html);
        remember(html);
        if (data.pendingAction && textEl) {
          appendActionCard(textEl, data.pendingAction, (resultHtml) => remember(resultHtml));
        }
        scrollChat();
        return;
      }
      if (data && data.error) {
        // Quota or plan limits: show the real message and the upgrade window.
        const html = `<span style="color:#ef4444;"><i class="hi hi-warning" aria-hidden="true"></i> ${escapeHtml(data.error)}</span>`;
        addAiBubble(html);
        remember(html);
        promptUpgradeIfPlanLimit(data);
        return;
      }
      // Offline / server unreachable: fall back to the built-in tips so the page still helps.
      const html = getLocalAiReply(promptText);
      addAiBubble(html);
      remember(html);
    })();
  }

  if (form && input) {
    form.onsubmit = e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      handleAssistPagePrompt(q);
    };
  }

  // Quick chips
  $$('.assist-chip').forEach(chip => {
    chip.onclick = () => {
      const p = chip.dataset.prompt;
      if (p) handleAssistPagePrompt(p);
    };
  });

  // Preset prompt buttons
  $$('.preset-prompt-btn').forEach(btn => {
    btn.onclick = () => {
      const p = btn.dataset.preset;
      if (p) handleAssistPagePrompt(p);
    };
  });

  // Reset button
  if (resetBtn && log) {
    resetBtn.onclick = () => {
      log.innerHTML = `
        <div class="assist-msg ai">
          <div class="msg-avatar"><i class="hi hi-sparkles" aria-hidden="true"></i></div>
          <div class="msg-body">
            <div class="msg-text">
              Session reset. What would you like to ask or build with HEA Assist next?
            </div>
            <div class="msg-time">Just now · Neural Core</div>
          </div>
        </div>
      `;
      toast('Chat session cleared');
    };
  }
}

export function setupAssistChat() {

  const form = $('#drawerChatForm');

  const input = $('#drawerChatInput');

  const log = $('#drawerChatLog');

  if (!form || !input || !log) return;

  const scrollChatToBottom = () => {
    const scroller = log.closest('.drawer-body') || log;
    scroller.scrollTop = scroller.scrollHeight;
    log.scrollTop = log.scrollHeight;
  };

  const drawerBody = log.closest('.drawer-body');

  if (drawerBody) {

    drawerBody.setAttribute('data-lenis-prevent', 'true');

    drawerBody.addEventListener('wheel', e => e.stopPropagation(), { passive: true });

  }

  const sidebarEl = $('#appSidebar');

  if (sidebarEl) {

    sidebarEl.setAttribute('data-lenis-prevent', 'true');

    sidebarEl.addEventListener('wheel', e => e.stopPropagation(), { passive: true });

  }

  async function handleUserPrompt(promptText) {
    if (!promptText) return;

    const uMsg = document.createElement('div');
    uMsg.className = 'drawer-chat-bubble user';
    uMsg.textContent = promptText;
    log.appendChild(uMsg);

    const aiMsg = document.createElement('div');
    aiMsg.className = 'drawer-chat-bubble ai';
    aiMsg.innerHTML = '<span style="opacity:0.7"><i class="hi hi-sparkles" aria-hidden="true"></i> Thinking with HEA Assist...</span>';
    log.appendChild(aiMsg);
    scrollChatToBottom();
    input.value = '';

    try {
      const token = getAuthToken();
      const resp = await fetch('/api/assist/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': 'Bearer ' + token } : {})
        },
        body: JSON.stringify({
          message: promptText,
          conversationId: window.__assistConvId || undefined,
          stream: false
        })
      });

      const data = await resp.json();
      if (!resp.ok) {
        const errText = String(data.error || 'Failed to communicate with HEA Assist.')
          .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        aiMsg.innerHTML = `<span style="color:#ef4444;"><i class="hi hi-warning" aria-hidden="true"></i> ${errText}</span>`;
        promptUpgradeIfPlanLimit(data);
        scrollChatToBottom();
        return;
      }

      if (data.conversationId) window.__assistConvId = data.conversationId;

      let formatted = (data.reply || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
        .replace(/\*(.*?)\*/g, '<i>$1</i>')
        .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.15);padding:1px 4px;border-radius:4px;">$1</code>')
        // Model output is untrusted: only http(s) links become anchors (no javascript: URLs).
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">$1</a>')
        .replace(/\n/g, '<br>');

      aiMsg.innerHTML = formatted;

      if (data.pendingAction) {
        const act = data.pendingAction;
        const actCard = document.createElement('div');
        actCard.style.cssText = 'background:#ffffff;color:#0b132b;border:1.5px solid #0070f3;border-radius:10px;padding:12px;margin-top:10px;box-shadow:0 4px 12px rgba(0,0,0,0.1);';
        actCard.innerHTML = `
          <div style="font-size:12px;font-weight:700;color:#0070f3;margin-bottom:6px;"><i class="hi hi-zap" aria-hidden="true"></i> Action Confirmation</div>
          <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">${escapeHtml(act.summary)}</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="sso-btn" style="width:auto;padding:4px 12px;font-size:11px;background:#10b981;color:#ffffff;border:none;" id="btnConf_${escapeHtml(act.actionId)}">✓ Confirm</button>
            <button type="button" class="sso-btn" style="width:auto;padding:4px 10px;font-size:11px;background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;" id="btnCanc_${escapeHtml(act.actionId)}">✕ Cancel</button>
          </div>
        `;
        aiMsg.appendChild(actCard);

        const confBtn = actCard.querySelector('[id^="btnConf_"]');
        const cancBtn = actCard.querySelector('[id^="btnCanc_"]');

        confBtn.onclick = async () => {
          confBtn.disabled = true;
          confBtn.textContent = 'Executing...';
          try {
            const res = await fetch(`/api/assist/actions/${encodeURIComponent(act.actionId)}/confirm`, {
              method: 'POST',
              headers: { ...(token ? { 'Authorization': 'Bearer ' + token } : {}) }
            });
            const d = await res.json();
            if (res.ok) {
              actCard.innerHTML = `<div style="color:#10b981;font-size:12px;font-weight:700;"><i class="hi hi-check-circle" aria-hidden="true"></i> Confirmed: ${escapeHtml(d.summary)}</div>`;
              renderActiveView();
            } else {
              actCard.innerHTML = `<div style="color:#ef4444;font-size:12px;"><i class="hi hi-warning" aria-hidden="true"></i> ${escapeHtml(d.error || 'Failed')}</div>`;
            }
          } catch (err) {
            actCard.innerHTML = `<div style="color:#ef4444;font-size:12px;">Error: ${escapeHtml(err.message)}</div>`;
          }
        };

        cancBtn.onclick = async () => {
          cancBtn.disabled = true;
          try {
            await fetch(`/api/assist/actions/${encodeURIComponent(act.actionId)}/cancel`, {
              method: 'POST',
              headers: { ...(token ? { 'Authorization': 'Bearer ' + token } : {}) }
            });
            actCard.innerHTML = '<div style="color:#64748b;font-size:12px;">✕ Action cancelled</div>';
          } catch (_e) {
            actCard.innerHTML = '<div style="color:#64748b;font-size:12px;">✕ Cancelled</div>';
          }
        };
      }

      scrollChatToBottom();
    } catch (err) {
      aiMsg.innerHTML = `<span style="color:#ef4444;">Network error: ${escapeHtml(err.message)}</span>`;
      scrollChatToBottom();
    }
  }

  form.onsubmit = e => {

    e.preventDefault();

    const val = input.value.trim();

    if (val) handleUserPrompt(val);

  };

  $$('.drawer-chip-btn').forEach(btn => {

    btn.onclick = () => {

      const p = btn.getAttribute('data-prompt') || btn.textContent.trim();

      handleUserPrompt(p);

    };

  });

}
