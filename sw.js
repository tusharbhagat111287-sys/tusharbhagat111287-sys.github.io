const CACHE_NAME = 'sarvopari-light-v7';
const ASSETS_TO_CACHE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS_TO_CACHE)));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)))));
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || url.includes('/status') || url.includes('/toggle') ||
      url.includes('/auto') || url.includes('/master') || url.includes('/save_settings') ||
      url.includes('/settings_json') || url.includes('/sync_time') || url.includes('/logs') ||
      url.includes('firebaseio.com')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : null)))
  );
});
