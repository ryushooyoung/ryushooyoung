// 내 편 계약방패 서비스워커: 오프라인 동작 + 자동업데이트
// 새 버전을 배포할 때는 CACHE_NAME의 버전을 올린다. (예: contract-shield-v1.0.1)
const CACHE_NAME = 'contract-shield-v1.1.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/rules_manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // OCR/PDF 프로그램 파일(CDN)은 처음 받은 뒤 캐시해 오프라인에서도 쓸 수 있게 한다.
  // 사용자의 사진·PDF·계약서 내용은 이 경로로 오가지 않는다.
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
      return res;
    })));
    return;
  }
  if (url.origin !== self.location.origin) return;
  const isPageOrManifest = e.request.mode === 'navigate' || e.request.url.includes('rules_manifest.json');
  if (isPageOrManifest) {
    // 페이지와 버전 파일은 네트워크 우선: 새 버전이 있으면 바로 받고, 오프라인이면 캐시 사용
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
