// CVForge hors ligne : une copie du site est gardée sur l'appareil.
// VERSION et FILES sont remplis par backend/build_web.py.
const VERSION = 'cvforge-88f52a13fe7d';
const FILES = ["apercu-lien.png", "chunk-2JHBFQBR.js", "chunk-3B72OTRT.js", "chunk-6QIVF7LX.js", "chunk-ARJZRDNT.js", "chunk-JDBCZ4UQ.js", "chunk-UNJ3BFRI.js", "chunk-VGYUA5MW.js", "chunk-W6LQWVOY.js", "engine/manifest.json", "engine/pyodide-lock.json", "engine/pyodide.asm.mjs", "engine/pyodide.asm.wasm", "engine/pyodide.mjs", "engine/python-ff86c81ae425.zip", "engine/python_stdlib.zip", "icon-192.png", "icon-512.png", "index.html", "main-35GTKU6F.js", "manifest.webmanifest", "media/archivo-latin-ext-standard-normal-QADDBRIR.woff2", "media/archivo-latin-standard-normal-JFHIDIPY.woff2", "styles-ZEL33W7C.css", "worker-F6YQ5GA4.js"];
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
