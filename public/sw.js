const CACHE_VERSION = '__SW_CACHE_VERSION__';
const IS_DEV_MODE = CACHE_VERSION === '__SW_CACHE_VERSION__';
const APP_CACHE = `syntaxis-app-${CACHE_VERSION}`;
const LEXICON_CACHE = `syntaxis-lexicon-${CACHE_VERSION}`;
const FONT_CACHE = 'syntaxis-fonts-v1';

// Injected automatically at build time by vite.config.ts (empty in dev)
const PRECACHE_CORE = /*__SW_PRECACHE_CORE__*/ [];
const PRECACHE_LEXICON = /*__SW_PRECACHE_LEXICON__*/ [];

function resolveScopedUrl(relativePath) {
  return new URL(relativePath, self.registration.scope).href;
}

function isHtmlResponse(response) {
  const ct = (response.headers.get('content-type') || '').toLowerCase();
  return ct.includes('text/html');
}

function expectsNonHtmlAsset(pathname) {
  return /\.(?:js|mjs|css|json|png|svg|ico|woff2?)$/i.test(pathname);
}

function isViteDevPath(pathname) {
  return (
    pathname.startsWith('/src/') ||
    pathname.startsWith('/@vite/') ||
    pathname.startsWith('/@react-refresh') ||
    pathname.startsWith('/@fs/') ||
    pathname.startsWith('/@id/') ||
    pathname.startsWith('/node_modules/')
  );
}

async function cacheUrlsSafely(cacheName, relativePaths, batchSize = 6) {
  if (!Array.isArray(relativePaths) || relativePaths.length === 0) return;
  const cache = await caches.open(cacheName);
  const urls = relativePaths.map(resolveScopedUrl);

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (existing) return;
          const response = await fetch(new Request(url, { cache: 'reload' }));
          if (!response || !response.ok) return;
          const parsed = new URL(url);
          if (expectsNonHtmlAsset(parsed.pathname) && isHtmlResponse(response)) {
            return;
          }
          await cache.put(url, response.clone());
        } catch {
          // Skip individual failures gracefully so install/activate never breaks
        }
      })
    );
  }
}

self.addEventListener('install', (event) => {
  if (IS_DEV_MODE) {
    event.waitUntil(self.skipWaiting());
    return;
  }

  const coreAssets =
    Array.isArray(PRECACHE_CORE) && PRECACHE_CORE.length > 0
      ? PRECACHE_CORE
      : ['./', './index.html', './manifest.json', './offline.html', './lexicon-data/index.json'];

  event.waitUntil(
    cacheUrlsSafely(APP_CACHE, coreAssets, 6).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  if (IS_DEV_MODE) {
    // Purge any stale caches left by earlier dev SW versions, unregister this dev SW,
    // and refresh open windows once so they immediately drop cached old modules.
    event.waitUntil(
      (async () => {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
        await self.clients.claim();
        const windowClients = await self.clients.matchAll({ type: 'window' });
        await self.registration.unregister().catch(() => false);
        if (cacheNames.length > 0) {
          await Promise.all(
            windowClients.map((client) => client.navigate(client.url).catch(() => null))
          );
        }
      })()
    );
    return;
  }

  const validCaches = new Set([APP_CACHE, LEXICON_CACHE, FONT_CACHE]);

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => !validCaches.has(name))
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
      .then(() => {
        // Warm up all 26 lexicon definition shards in background so airplane mode has 100% of definitions
        if (Array.isArray(PRECACHE_LEXICON) && PRECACHE_LEXICON.length > 0) {
          void cacheUrlsSafely(LEXICON_CACHE, PRECACHE_LEXICON, 4);
        }
      })
  );
});

async function fetchWithTimeout(request, timeoutMs = 3500, cacheMode) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, {
      signal: controller.signal,
      ...(cacheMode ? { cache: cacheMode } : {}),
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

self.addEventListener('fetch', (event) => {
  if (IS_DEV_MODE) {
    return;
  }

  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // Cache Google Fonts (Cache-First) so offline typography stays sharp
  if (
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === 'opaque')) {
            await cache.put(request, response.clone());
          }
          return response;
        } catch {
          return new Response('', { status: 204 });
        }
      })
    );
    return;
  }

  // Leave cross-origin requests, Vite dev paths, /api/* routes, health.json, and sw.js strictly network-only
  if (
    url.origin !== self.location.origin ||
    isViteDevPath(url.pathname) ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('/health.json') ||
    url.pathname.endsWith('/sw.js')
  ) {
    return;
  }

  // Navigation requests: Network-First (revalidating HTTP cache) with cached app shell fallback for instant offline launch
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const appCache = await caches.open(APP_CACHE);
        try {
          const networkResponse = await fetchWithTimeout(request, 3500, 'no-cache');
          if (networkResponse && networkResponse.ok && isHtmlResponse(networkResponse)) {
            await appCache.put(resolveScopedUrl('./index.html'), networkResponse.clone());
            return networkResponse;
          }
        } catch {
          // Offline or timed out — serve cached app shell below
        }

        const cachedApp =
          (await appCache.match(request)) ||
          (await appCache.match(resolveScopedUrl('./index.html'))) ||
          (await appCache.match(resolveScopedUrl('./')));
        if (cachedApp) {
          return cachedApp;
        }

        const cachedOffline = await appCache.match(resolveScopedUrl('./offline.html'));
        if (cachedOffline) {
          return cachedOffline;
        }

        return new Response('Offline — please reconnect once to finish loading Syntaxis.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      })()
    );
    return;
  }

  // Static Lexicon JSON shards: Cache-First so all words & definitions work instantaneously offline
  if (url.pathname.includes('/lexicon-data/')) {
    const targetCacheName = url.pathname.endsWith('/index.json') ? APP_CACHE : LEXICON_CACHE;
    event.respondWith(
      caches.open(targetCacheName).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok && !isHtmlResponse(networkResponse)) {
          await cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })
    );
    return;
  }

  // Same-origin static assets (JS bundles, CSS, icons, manifest): Cache-First with MIME safety check
  event.respondWith(
    caches.open(APP_CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) {
        return cached;
      }
      const networkResponse = await fetch(request);
      if (
        networkResponse &&
        networkResponse.ok &&
        !(expectsNonHtmlAsset(url.pathname) && isHtmlResponse(networkResponse))
      ) {
        await cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
  );
});
