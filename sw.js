// Marea 77: guarda la app en el teléfono para que abra rápido y sin señal.
const CACHE = 'marea77-v2';
const FILES = ['./', './index.html', './manifest.webmanifest',
  './img/hero_orilla.jpg', './img/orilla.jpg', './img/m77_mono_trim.png', './img/muelle77_icono_color-fondo-oscuro.png',
  './img/M77_pose_saluda_sandalias.png', './img/M77_pose_presenta_sandalias.png', './img/M77_pose_caminando_sandalias.png',
  './img/icon-192.png', './img/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
