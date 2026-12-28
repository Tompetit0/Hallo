const CACHE_NAME = "hallo-4e-v2.2.2";
const APP_SHELL = [
  "/",
  "/index.html",
  "/styles.css?v=2.2.2",
  "/app.js?v=2.2.2",
  "/course4e.js?v=2.2.2",
  "/grammar-plus.js?v=2.2.2",
  "/grammar-extra.js?v=2.2.2",
  "/course-chapters.js?v=2.2.2",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/icons/icon-192.png?v=2.2.2",
  "/icons/icon-512.png?v=2.2.2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname === "/api.php" || url.pathname.startsWith("/api.php")) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match("/index.html"));
    })
  );
});
