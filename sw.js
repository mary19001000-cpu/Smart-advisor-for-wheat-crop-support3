const CACHE_NAME = 'forest-shield-toxins-v4';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './images/oleander.svg',
  './images/hemlock.svg',
  './images/datura.svg',
  './images/ricinus.svg',
  './images/belladonna.svg',
  './images/henbane.svg',
  './images/colocynth.svg',
  './images/cyclamen.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
