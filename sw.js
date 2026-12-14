// Guarda la página en el dispositivo para que abra sin internet.
// Al publicar una versión nueva, cambie VERSION: las tablets la reciben la próxima vez que tengan internet.
const VERSION = 'evidencias-5.12.0';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icono-180.png', './icono-192.png', './icono-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Primero intenta la red (para recibir actualizaciones); si no hay, usa lo guardado.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Si la red no responde en 4 s (red de tienda lenta o bloqueada), se usa lo guardado.
  const red = Promise.race([fetch(e.request), new Promise((_, no) => setTimeout(() => no(new Error('lenta')), 4000))]);
  e.respondWith(
    red.then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
