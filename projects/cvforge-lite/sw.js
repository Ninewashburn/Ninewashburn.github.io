// CVForge hors ligne : une copie du site est gardée sur l'appareil.
// VERSION et FILES sont remplis par backend/build_web.py.
const VERSION = 'cvforge-d3e6eafc3b40';
const FILES = ["apercu-lien.png", "chunk-27RTYBQ5.js", "chunk-2GXCVEZT.js", "chunk-3J2MB7M7.js", "chunk-AYRB7P2G.js", "chunk-BEEDABUN.js", "chunk-D66KGNKN.js", "chunk-KCZ4IIOW.js", "chunk-MSJEEMJR.js", "chunk-UMRUOQ2O.js", "chunk-YB5WJT3L.js", "chunk-ZSUY6ZGT.js", "engine/manifest.json", "engine/pyodide-lock.json", "engine/pyodide.asm.mjs", "engine/pyodide.asm.wasm", "engine/pyodide.mjs", "engine/python-64da21967b34.zip", "engine/python_stdlib.zip", "icon-192.png", "icon-512.png", "index.html", "main-Z7NJCLFS.js", "manifest.webmanifest", "media/bricolage-latin-GC7CJEID.woff2", "media/bricolage-latin-ext-KFPK326Q.woff2", "media/figtree-latin-P4GXDL2C.woff2", "media/figtree-latin-ext-QXWX5N4U.woff2", "styles-TCCI3XCT.css", "worker-F6YQ5GA4.js"];
const PREFIX = 'cvforge-';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' })))),
  );
});

// La nouvelle version ne prend la main qu'une fois l'ancienne fermée : jamais
// une page d'une version avec le moteur d'une autre.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith(PREFIX) && name !== VERSION)
            .map((name) => caches.delete(name)),
        ),
      ),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const page = event.request.mode === 'navigate';
  event.respondWith(
    caches
      .open(VERSION)
      .then((cache) => cache.match(page ? 'index.html' : event.request, { ignoreSearch: true }))
      .then((saved) => saved ?? fetch(event.request)),
  );
});
