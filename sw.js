const CACHE = 'cypress-siah-v15';
const CORE_ASSETS = [
  './',
  './index.html',
  './kmap.css?v=15',
  './app.js?v=15',
  './manifest.webmanifest',
  './icon.png',
  './assets/art-paranoia.svg',
  './assets/art-power.svg',
  './assets/art-midnight.svg',
  './assets/art-archive.svg',
  './assets/album-placeholder.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.destination === 'audio') return;

  const isCodeOrDoc =
    e.request.mode === 'navigate' ||
    ['document', 'style', 'script'].includes(e.request.destination) ||
    /\.(html|css|js|webmanifest)(\?.*)?$/i.test(url.pathname + url.search);

  if (isCodeOrDoc) {
    // Network-first so deploys never mix new HTML with old CSS/JS
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(e.request).then((hit) => hit || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Cache-first for static images/icons with network fallback + cache update
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      });
    })
  );
});
