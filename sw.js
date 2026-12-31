/* sw.js: Interview Prep service worker.
   - Same-origin GETs: NETWORK-FIRST. Online you always get the fresh file (revalidated past the
     HTTP cache); the cached copy is used only when the network fails (offline).
   - Pinned CDN files (cdn.jsdelivr.net, exact versions, SRI-checked by the page): CACHE-FIRST.
   - One versioned cache. Activating a new version deletes every older interview-prep-* cache.
   Bump VERSION whenever this file or the precache list changes. */

const VERSION = '2026-12-31.6';
const CACHE = 'interview-prep-' + VERSION;
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/app.css',
  './assets/app.js',
  './assets/content.js',
  './assets/plan.js',
  './assets/companies.js',
  './assets/search.js',
  './assets/lint.js',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './content/site.json',
  './content/plan.json',
  './content/companies.json'
];
const CDN_PRECACHE = ['https://cdn.jsdelivr.net/npm/marked@18.4.5/lib/marked.umd.js'];
const CDN_HOST = 'cdn.jsdelivr.net';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // allSettled: one missing optional file must not block the install.
    await Promise.allSettled(PRECACHE.map((u) => cache.add(new Request(u, { cache: 'reload' }))));
    await Promise.allSettled(CDN_PRECACHE.map((u) => cache.add(new Request(u, { mode: 'cors', credentials: 'omit' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('interview-prep-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    // Navigations can't be re-created with an init object, so fetch them by URL.
    const fresh = request.mode === 'navigate'
      ? await fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' })
      : await fetch(request, { cache: 'no-cache' });
    if (fresh && fresh.ok && fresh.type === 'basic') {
      // One copy per path: pages are fetched with ?v=<checked>, so drop older versions first.
      const copy = fresh.clone();
      cache.delete(request, { ignoreSearch: true }).then(() => cache.put(request, copy)).catch(() => {});
    }
    return fresh;
  } catch (err) {
    const hit = await cache.match(request) || await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const shell = await cache.match('./') || await cache.match('./index.html');
      if (shell) return shell;
    }
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
    event.respondWith(networkFirst(req));
    return;
  }
  // Only exact-version CDN files are immutable, so only those are cache-first.
  if (url.hostname === CDN_HOST && /@\d+\.\d+\.\d+\//.test(url.pathname)) {
    event.respondWith(cacheFirst(req));
  }
});
