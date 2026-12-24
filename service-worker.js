const CACHE_NAME = "17-months-of-us-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./main.css",
  "./main.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./images/photo_1_2026-12-23_20-09-02.jpg",
  "./images/photo_2_2026-12-23_20-09-02.jpg",
  "./images/photo_3_2026-12-23_20-09-02.jpg",
  "./images/photo_4_2026-12-23_20-09-02.jpg",
  "./images/photo_5_2026-12-23_20-09-02.jpg",
  "./images/photo_6_2026-12-23_20-09-02.jpg",
  "./images/photo_7_2026-12-23_20-09-02.jpg",
  "./images/photo_8_2026-12-23_20-09-02.jpg",
  "./images/photo_9_2026-12-23_20-09-02.jpg",
  "./images/photo_10_2026-12-23_20-09-02.jpg",
  "./images/photo_11_2026-12-23_20-09-02.jpg",
  "./images/photo_12_2026-12-23_20-09-02.jpg",
  "./images/photo_13_2026-12-23_20-09-02.jpg",
  "./images/photo_14_2026-12-23_20-09-02.jpg",
  "./images/photo_15_2026-12-23_20-09-02.jpg",
  "./images/photo_16_2026-12-23_20-09-02.jpg",
  "./images/photo_17_2026-12-23_20-09-02.jpg",
  "./images/photo_18_2026-12-23_20-09-02.jpg",
  "./music/our-song.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((asset) => cache.add(asset)))
    ).then(() => self.skipWaiting())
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
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
