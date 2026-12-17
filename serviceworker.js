const CACHE = "mu-dormcare-v1";
const ASSETS = [
  "dashboard2.html",
  "reportissue.html",
  "schedule.html",
  "emergency.html",
  "profile.html",
  "login.html",
  "register.html",
  "ticket.html",
  "admin.html",
  "app.js",
  "style.css",
  "manifest.json",
  "unnamed.png",
  "OIP.webp",
  "photo_2025-11-23_11-41-30.jpg",
  "photo_2025-11-23_11-41-46.jpg",
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(function (cache) {
        return Promise.allSettled(
          ASSETS.map(function (url) {
            return cache.add(url).catch(function () {});
          }),
        );
      })
      .then(function () {
        return self.skipWaiting();
      }),
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) {
              return k !== CACHE;
            })
            .map(function (k) {
              return caches.delete(k);
            }),
        );
      })
      .then(function () {
        return self.clients.claim();
      }),
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      const fetchPromise = fetch(e.request)
        .then(function (res) {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(function (c) {
              c.put(e.request, copy);
            });
          }
          return res;
        })
        .catch(function () {
          return cached;
        });
      return cached || fetchPromise;
    }),
  );
});
