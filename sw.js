"use strict";
/* Dice Knights service worker — makes the app work fully offline.
 * Caches the app shell on first load; cache-first for same-origin app
 * files only (the app makes no cross-origin requests at all).
 *
 * When index.html (or any cached file) changes, bump CACHE below to a new
 * version — the old cache is deleted on activate and the new shell is
 * cached the next time the app loads online.
 */
var CACHE = "dice-knights-v11";

var APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key !== CACHE;
      }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // nothing cross-origin
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(event.request).catch(function () {
        // Offline and not cached: fall back to the app shell for navigations.
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
        throw new Error("offline");
      });
    })
  );
});
