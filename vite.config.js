import { defineConfig } from 'vite';

// Lightweight zero-dependency PWA Service Worker generator
// Precaches every built file in dist/ so the game runs 100% offline on iPad!
function pwaOfflinePlugin() {
  return {
    name: 'pwa-offline-sw',
    generateBundle(_options, bundle) {
      const cacheName = `lego-studio-v${Date.now()}`;
      const precacheFiles = new Set([
        './',
        './index.html',
        './manifest.json',
        './icon.svg',
        './apple-touch-icon.png',
        './icon-512.png',
      ]);

      for (const fileName of Object.keys(bundle)) {
        precacheFiles.add(`./${fileName}`);
      }

      const swSource = `
const CACHE_NAME = ${JSON.stringify(cacheName)};
const PRECACHE_URLS = ${JSON.stringify(Array.from(precacheFiles), null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
`.trimStart();

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: swSource,
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [pwaOfflinePlugin()],
});
