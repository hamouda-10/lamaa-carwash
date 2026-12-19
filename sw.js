// service worker: بيخلي الموقع يتثبت على الشاشة الرئيسية، وبيفضل شبكة الأول
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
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
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
