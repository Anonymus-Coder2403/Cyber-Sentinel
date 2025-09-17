// public/sw.js
const CACHE = "scamshield-v1";
const OFFLINE_URL = "/offline";

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll([ "/", "/offline" ]))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  // HTML: network first, fallback to cache/offline
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).catch(async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(req);
        return cached || cache.match(OFFLINE_URL);
      })
    );
    return;
  }
  // others: cache-first
  e.respondWith(
    caches.match(req).then((res) => res || fetch(req).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return r;
    }))
  );
});
