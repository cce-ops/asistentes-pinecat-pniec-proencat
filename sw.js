/* =========================================================================
   sw.js — Service worker del Cuaderno técnico energético (PINECCAT · PNIEC · PROENCAT)
   Solo se activa en http:// o https://.
   ========================================================================= */
"use strict";

const CACHE_NAME = "cuaderno-energetico-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./pinecat.html",
  "./pniec.html",
  "./proencat.html",
  "./assets/css/app.css",
  "./assets/js/core.js",
  "./assets/js/pinecat-config.js",
  "./assets/js/pinecat-engine.js",
  "./assets/js/pinecat-data.js",
  "./assets/js/pinecat-app.js",
  "./assets/js/pniec-config.js",
  "./assets/js/pniec-engine.js",
  "./assets/js/pniec-data.js",
  "./assets/js/pniec-app.js",
  "./assets/js/proencat-config.js",
  "./assets/js/proencat-engine.js",
  "./assets/js/proencat-data.js",
  "./assets/js/proencat-app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== "basic") return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return response;
      });
    })
  );
});
