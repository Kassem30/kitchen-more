self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('kitchen-v1').then(cache => {
      return cache.addAll(['/kitchen-more/', '/kitchen-more/index.html', '/kitchen-more/manifest.json']);
    })
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});