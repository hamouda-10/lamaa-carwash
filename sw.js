// service worker — نسخة الكاش و التحديث
// القاعدة: الشبكة الأول دايماً، والكاش للطوارئ بس. أي نسخة قديمة بتتمسح مع التحديث.
const VERSION = 'lamaa-2026-12-19-3';
const ADMIN = /^(?:[a-z0-9-]+\.)?(?:lamaa-admin|admin-lamaa|lamaa-adm)\.pages\.dev$/.test(location.hostname);
const CACHE = ADMIN ? 'lamaa-admin-v1' : VERSION;
const OFFLINE = ADMIN ? '/admin-offline.html' : '/offline.html';

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    try { const c = await caches.open(CACHE); await c.addAll([OFFLINE]); } catch (err) { }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('lamaa-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach((c) => { try { c.postMessage({ type: 'sw-updated', version: VERSION }); } catch (err) { } });
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let t = 'لمعة مدينتي', b = 'فيه تحديث على الحجوزات';
    try {
      const r = await fetch('/api/admin/pending');
      const j = await r.json();
      if (j.count) { t = 'تحويلات مستنية: ' + j.count; b = j.items.slice(0, 2).map((i) => i.name + ' — ' + i.price + ' جنيه').join(' · '); }
    } catch (err) { }
    await self.registration.showNotification(t, { body: b, icon: '/img/icon-192.png', badge: '/img/icon-192.png', dir: 'rtl', lang: 'ar', data: { url: '/admin' } });
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('/admin'));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return; // الـAPI دايماً من الشبكة

  e.respondWith((async () => {
    try {
      const fresh = await fetch(req, req.mode === 'navigate' ? { cache: 'no-store' } : undefined);
      if (fresh && fresh.ok && ((!ADMIN && req.mode === 'navigate') || /\.(js|css|png|webp|jpg|svg|woff2|ico)$/.test(url.pathname))) {
        try { const c = await caches.open(CACHE); c.put(req, fresh.clone()); } catch (err) { }
      }
      return fresh;
    } catch (err) {
      const hit = await caches.match(req);
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const off = await caches.match(OFFLINE);
        if (off) return off;
      }
      throw err;
    }
  })());
});
