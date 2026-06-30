const CACHE_NAME = "armenianflow-cache-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./characters.html",
  "./characters.js",
  "./viewer.html",
  "./calligraphy.html",
  "./calligraphy.js",
  "./sentence.html",
  "./sentence.js",
  "./flashcards.html",
  "./flashcards.js",
  "./quiz.html",
  "./quiz.js",
  "./stories.html",
  "./stories.js",
  "./storyViewer.html",
  "./storyViewer.js",
  "./vocabulary.html",
  "./contact.html",
  "./contact.js",
  "./style.css",
  "./layout.js",
  "./progress.js",
  "./config.js",
  "./manifest.json",
  "./data/armenian.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg"
];

// INSTALL: Pre-cache all assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[SW] Pre-caching all ArmenianFlow assets");
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// ACTIVATE: Clear old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[SW] Clearing old cache:", key);
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// FETCH: Cache-first with network update fallback
self.addEventListener("fetch", (event) => {
  if (
    !event.request.url.startsWith("http") ||
    event.request.url.includes("translate.google.com") ||
    event.request.url.includes("cdn.jsdelivr.net") ||
    event.request.url.includes("emailjs")
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch fresh copy in the background
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) =>
                cache.put(event.request, networkResponse)
              );
            }
          })
          .catch(() => {});
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (
          !networkResponse ||
          networkResponse.status !== 200 ||
          networkResponse.type !== "basic"
        ) {
          return networkResponse;
        }
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) =>
          cache.put(event.request, responseClone)
        );
        return networkResponse;
      });
    })
  );
});
