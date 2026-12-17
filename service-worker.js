// Cache a closed list of static files, never form data or navigation queries.
const prefix = 'claimnco-prototype-v';
const cacheName = `${prefix}23`;
const scope = self.registration.scope;
const entry = new URL('./index.html', scope).href;
const assets = [
  './index.html', './styles.css?v=23', './app.js?v=23', './manifest.webmanifest?v=23',
  './ridge.webp', './publicsans.woff2', './sourceserif4.woff2',
  './assets/icons/apple-touch-icon.png', './assets/icons/icon-192.png',
  './assets/icons/icon-512.png', './assets/icons/icon-maskable-512.png',
].map(file => new URL(file, scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith(prefix) && n !== cacheName)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  if (request.mode === 'navigate' && (url.href === scope || url.href === entry)) {
    event.respondWith(fetch(request, {cache: 'no-cache'})
      .catch(() => caches.match(entry, {cacheName})));
  } else if (assets.includes(request.url)) {
    event.respondWith(caches.match(request, {cacheName})
      .then(cached => cached || fetch(request)));
  }
});
