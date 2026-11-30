// STAR Library moved to https://starlibrary.pages.dev/.
// This replaces the old service worker: it removes the old app's saved files, unregisters itself and
// reloads open pages, so they show the "moved" page. localStorage is not touched.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return /^starlib-production-/.test(k); }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (list) { list.forEach(function (c) { c.navigate(c.url); }); })
  );
});
