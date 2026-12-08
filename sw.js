const CACHE = "quecocino-v3";
const ARCHIVOS = ["./", "index.html", "manifest.json", "img/i0.jpg", "img/i1.jpg", "img/i10.jpg", "img/i11.jpg", "img/i12.jpg", "img/i13.jpg", "img/i14.jpg", "img/i15.jpg", "img/i16.jpg", "img/i17.jpg", "img/i18.jpg", "img/i19.jpg", "img/i2.jpg", "img/i20.jpg", "img/i21.jpg", "img/i22.jpg", "img/i23.jpg", "img/i3.jpg", "img/i4.jpg", "img/i5.jpg", "img/i6.jpg", "img/i7.jpg", "img/i8.jpg", "img/i9.jpg", "fuentes/f0.woff2", "fuentes/f1.woff2", "fuentes/f2.woff2", "fuentes/f3.woff2", "fuentes/fuentes.css", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512-adaptable.png", "iconos/icono-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
