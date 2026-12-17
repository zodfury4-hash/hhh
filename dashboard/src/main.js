import {
  state, setAppUser, setProStatus, isUserAuthenticated, openWhatModal, closeWhatModal,
  toast, copy, updateDisplayName, deleteLink, deleteQr, deletePage, exportAnalyticsCSV
} from './modules/state.js';
import {
  isUserPro, canCreateLinkOrQr, recordFreeCreation, canChatWithAssist, recordFreeChat,
  drawQR, lockModalScroll, unlockModalScroll, openCheckoutModal, closeCheckoutModal, setupCheckoutModal
} from './modules/billing.js';
import { downloadQrPNG, downloadQrSVG, changeQrColor } from './modules/qr.js';
import { navigate, init } from './modules/router.js';
import { applyLanguagePreference } from './modules/settings.js';
import { addLinkToPage } from './modules/bio.js';

window.state = state;
window.isUserPro = isUserPro;
window.canCreateLinkOrQr = canCreateLinkOrQr;
window.recordFreeCreation = recordFreeCreation;
window.canChatWithAssist = canChatWithAssist;
window.recordFreeChat = recordFreeChat;
window.lockModalScroll = lockModalScroll;
window.unlockModalScroll = unlockModalScroll;
window.openCheckoutModal = openCheckoutModal;
window.closeCheckoutModal = closeCheckoutModal;
window.drawQR = drawQR;
window.toast = toast;
window.copy = copy;

window.appShell = {
  navigate,
  setAppUser,
  setProStatus,
  isUserAuthenticated,
  openWhatModal,
  closeWhatModal,
  downloadQrPNG,
  downloadQrSVG,
  changeQrColor,
  toast,
  copy,
  updateDisplayName,
  deleteLink,
  deleteQr,
  deletePage,
  addLinkToPage,
  exportAnalyticsCSV
};

setupCheckoutModal();

// Apply the user's saved language (Settings → Profile → Language) on every dashboard load,
// then re-sync it from the server so a change on another device is picked up.
try {
  const sess = JSON.parse(sessionStorage.getItem('hea_session') || localStorage.getItem('hea_session') || '{}');
  applyLanguagePreference(sess.language || localStorage.getItem('hea_language') || 'auto');
  const tok = sess.token || localStorage.getItem('hea_token');
  if (tok) {
    fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + tok } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.user && d.user.language) applyLanguagePreference(d.user.language);
      })
      .catch(() => {});
  }
} catch (_e) {}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { init(); });
} else {
  init();
}
