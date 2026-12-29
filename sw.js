/* SHADOWSCROLL service worker — versioned, network-first for code/data so
   updates always land; cache-first for immutable covers/pages. */
var VERSION = 'shadowscroll-v5';
var SHELL = ['./', 'index.html', 'css/style.css', 'css/features.css', 'js/app.js', 'js/features.js', 'manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  var immutable = /\/(series|assets)\//.test(url.pathname) && /\.(webp|png|jpg)$/.test(url.pathname);
  if (immutable) {
    e.respondWith(caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        if (res.ok) caches.open(VERSION).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    }));
  } else {
    e.respondWith(fetch(e.request).then(function (res) {
      var copy = res.clone();
      if (res.ok) caches.open(VERSION).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); }));
  }
});
