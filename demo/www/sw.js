const CACHE = 'mechlens-v25-android';
const ASSETS = [
  './', './index.html', './app.css', './occt-wasm.js', './worker.js',
  './main.js', './mobile-touch.js', './icon.svg', './manifest.webmanifest',
  './vendor/libredwg.wasm', './vendor/occt-import-js.js', './vendor/occt-import-js.wasm',
  './vendor/pdf.min.js', './vendor/pdf.worker.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
