const CACHE_NAME = 'syntaxis-offline-v2';

function getOfflineUrl() {
  return new URL('offline.html', self.registration.scope).href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.add(new Request(getOfflineUrl(), { cache: 'reload' })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // Leave cross-origin requests, /api/* routes, health.json, and sw.js completely untouched
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('/health.json') ||
    url.pathname.endsWith('/sw.js')
  ) {
    return;
  }

  // Navigation requests: strictly network-only with offline.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => {
        const cachedOffline = await caches.match(getOfflineUrl());
        if (cachedOffline) {
          return cachedOffline;
        }
        return new Response('Offline — an active internet connection is required.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      })
    );
    return;
  }

  // All other same-origin requests: strictly network-only (no stale bundles or responses)
  event.respondWith(fetch(request));
});
