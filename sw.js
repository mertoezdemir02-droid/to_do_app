// Erst aus dem Netz laden, ohne Netz die zuletzt geladene Version zeigen
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request)
    .then(async response => {
      const cache = await caches.open('tagesplan');
      cache.put(e.request, response.clone());
      return response;
    })
    .catch(() => caches.match(e.request))
));
