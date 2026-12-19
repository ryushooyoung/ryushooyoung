const CACHE_NAME = 'solo-law-shield-v3.0.3';
const ASSETS = [
  './',
  './내편소송도우미_v3_바로실행.html',
  './manifest.json',
  './data/rules_manifest.json',
  './data/rules_v3.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
