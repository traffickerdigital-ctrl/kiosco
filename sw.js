/* Service worker: funciona sin conexión.
   Estrategia "primero la red": con internet siempre carga la versión más nueva;
   sin internet usa la copia guardada. Suba VERSION cuando cambie archivos. */
const VERSION = 'kiosco-v6';
const APP = ['./', './index.html', './config.js', './data.js', './qr.js', './lib/fuse.basic.min.js',
  './img/logo-blue.png', './img/logo-white.png', './img/aguila.png', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  /* cache:'reload' evita copiar archivos viejos de la caché del navegador */
  e.waitUntil(caches.open(VERSION)
    .then(c => Promise.all(APP.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && c.put(u, r)))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    /* Primero la red (sin caché del navegador), si falla usa la copia guardada */
    e.respondWith(fetch(e.request, { cache: 'no-cache' })
      .then(r => { if (r.ok) { const cl = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cl)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(e.request);
      const net = fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
