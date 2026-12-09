/* Service worker do Fênix | Gestor de Aplicativos — versão do cache: 2.5
   O Fênix Core NÃO passa por aqui: o carregador oficial guarda a própria cópia em 'fenix-core-cache'. */
const CACHE = "fenix-inventario-2.5";
const ARQUIVOS = ["./", "./index.html", "./manifest.json", "./icone/icon-192.png", "./icone/icon-512.png", "./icone/icon-maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("fenix-inventario-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
