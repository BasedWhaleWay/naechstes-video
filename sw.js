// Offline-Cache: App-Dateien werden gespeichert, damit die App in der Garage ohne Netz startet.
const C = "naechstes-video-v8";
const FILES = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./icon-180.png", "./icon-512.png", "./board/", "./board/index.html", "./board/manifest.webmanifest", "./board/icon-180.png", "./board/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // Google-Anfragen nie cachen
  // Erst Netz (damit Updates ankommen), sonst Cache
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r => {
    const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("./index.html"))));
});
