// Keeps the game working offline. Uses the newest copy when there is internet.
var C = 'dino-school-4', F = ['./', 'icon.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F).then(function () { return c.add('voice.js').catch(function () {}); }); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return n !== C && n.indexOf('dino-school') === 0 ? caches.delete(n) : 0; })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || e.request.url.indexOf(self.registration.scope) !== 0) return;
  if (/voice\.js$/.test(e.request.url)) return e.respondWith(caches.match('voice.js').then(function (r) { return r || fetch(e.request); }));
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var k = r.clone(); e.waitUntil(caches.open(C).then(function (c) { return c.put(e.request, k); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); }); }));
});
