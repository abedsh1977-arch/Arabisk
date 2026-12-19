const CACHE_NAME = 'arabisk-v3.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=3.0',
  './js/data-letters.js?v=3.0',
  './js/data-harakat.js?v=3.0',
  './js/data-stages.js?v=3.0',
  './js/cartoons.js?v=3.0',
  './js/sound.js?v=3.0',
  './js/app.js?v=3.0'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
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
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});
