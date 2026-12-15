var CACHE = "bdp-v9";
var SHELL = ["./", "index.html", "legal.html", "confirmacion.html", "confirmacion.js", "styles.css", "estilo-pro.css", "tema-oscuro.css", "extras.css", "datos.js", "textos.js", "app.js", "calculadora.js", "legal.js", "reservados.js", "trabajos.js", "galeria.js", "cursor.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Páginas y archivos propios: red primero (para ver cambios), caché si no hay internet.
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
    return res;
  }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match("index.html"); }); }));
});
