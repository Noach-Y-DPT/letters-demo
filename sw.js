// Minimal service worker so the app can be installed.
// Page loads always bypass the HTTP cache, so a new version shows up on the next open.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate' || /version\.json/.test(r.url)) {
    e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => fetch(r)));
  }
});

// התראות קופצות בטלפון (נשלחות משירות letters-push ב-Cloudflare)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {} } catch (x) { d = { body: e.data ? e.data.text() : '' } }
  e.waitUntil(self.registration.showNotification(d.title || 'מכתבים משותפים', {
    body: d.body || 'יש התראה חדשה', icon: 'icon-192.png', badge: 'badge-96.png',
    tag: d.id || undefined, lang: 'he', dir: 'rtl', data: { url: './?open=notifs' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) { c.postMessage({ open: 'notifs' }); return c.focus() }
    return self.clients.openWindow(url);
  }));
});
