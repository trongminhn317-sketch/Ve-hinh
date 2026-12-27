// Giữ một bản game trong máy để mở được cả khi mất mạng.
// Luôn hỏi mạng trước rồi mới dùng bản đã giữ, nên hai người chơi cùng nhau luôn có cùng một phiên bản.
const KEEP = 'mathkombat-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('mathkombat-') && k !== KEEP) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const box = await caches.open(KEEP), key = u.origin + u.pathname;
    try {
      const r = await fetch(q.mode === 'navigate' ? q : new Request(q, { cache: 'no-cache' })); if (r.ok && r.type === 'basic') box.put(key, r.clone()).catch(() => {}); return r;
    } catch (err) { const old = (await box.match(key)) || (q.mode === 'navigate' && ((await box.match(new URL('index.html', self.registration.scope).href)) || (await box.match(self.registration.scope)))); if (old) return old; throw err; }
  })());
});
