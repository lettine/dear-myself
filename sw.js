/* Keeps the app working offline. Bump VERSION whenever you change any file. */
const VERSION = 'dear-myself-v1';
const FILES = ['./', './index.html', './config.js', './content.js', './manifest.webmanifest',
  './fonts/CormorantGaramond.woff2', './fonts/CormorantGaramond-Italic.woff2', './fonts/GreatVibes-Regular.woff2', './fonts/PinyonScript-Regular.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
