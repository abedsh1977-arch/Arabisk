const CACHE_NAME = 'arabisk-v6.3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './version.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './css/style.css?v=6.3',
  './js/data-letters.js?v=6.3',
  './js/data-harakat.js?v=6.3',
  './js/data-stages.js?v=6.3',
  './js/data-stage5.js?v=6.3',
  './js/data-stage6.js?v=6.3',
  './js/data-stage7.js?v=6.3',
  './js/data-stage8.js?v=6.3',
  './js/cartoons.js?v=6.3',
  './js/sound.js?v=6.3',
  './js/app.js?v=6.3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  if (req.url.includes('/audio/') || /\.(mp3|wav|ogg|m4a)(\?|$)/i.test(req.url)) return;
  if (req.url.endsWith('/version.json') || req.url.endsWith('version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});
