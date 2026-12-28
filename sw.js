/* Billy's HQ service worker: shows push notifications and opens the right tab when tapped. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || "Billy's HQ", {
    body: d.body || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: d.tag || undefined, data: { url: d.url || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    // HQ already open: tell it which tab to show (navigate() doesn't work in every browser, e.g. the iPhone home-screen app).
    const c = list.find(x => 'focus' in x && new URL(x.url).origin === self.location.origin);
    if (c) { c.postMessage({ bcOpen: url }); return c.focus().catch(() => {}); }
    return self.clients.openWindow(url);
  }));
});
