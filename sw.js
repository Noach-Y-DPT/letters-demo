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
