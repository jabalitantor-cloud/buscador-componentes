// Guarda la aplicacion en el celular para usarla sin internet. La base no va aqui: se carga desde un archivo y queda en el telefono.
const VERSION = "buscador-v02";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icono-192.png", "icono-512.png", "icono-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
// red primero (para recibir versiones nuevas de la aplicacion), copia guardada si no hay internet
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
