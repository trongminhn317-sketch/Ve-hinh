import { loadFonts } from './ui/fonts.js';
import { App } from './ui/app.js';
import * as SC from './ui/screens.js';
const boot = async () => {
  await loadFonts('fonts/'); const app = new App(SC); window.app = app; const room = decodeURIComponent(location.hash.slice(1)).toUpperCase().replace(/[^A-Z0-9]/g, ''); await app.go('title', {}, { root: 1 }); document.getElementById('boot').classList.add('out'); setTimeout(() => document.getElementById('boot').remove(), 500); if (room.length === 5) app.go('online', { code: room });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
};
boot().catch((e) => { console.error(e); const b = document.getElementById('bootm'); if (b) b.textContent = 'Không mở được game: ' + (e && e.message ? e.message : e) + '. Hãy thử tải lại trang hoặc cập nhật trình duyệt.'; });
