const CACHE_NAME = "baloot-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./images.png",
  "./back card.jpg","./avatar1.png",
"./avatar2.png",
"./avatar3.png",
"./avatar4.png",
"./avatar5.png",
"./avatar6.png",
"./avatar7.png",
"./avatar8.png",
"./avatar9.png",
"./avatar10.png",
"./avatar11.png",
"./avatar12.png",
"./avatar13.png",
"./avatar14.png",
"./avatar15.png",
"./avatar16.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});
