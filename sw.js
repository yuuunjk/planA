/* planA · 스터디 플래너 v1.0.0
   앱 껍데기(HTML·아이콘·글꼴)만 캐시하고, 화면(navigation)은 항상 네트워크를 먼저 본다.
   → 새 버전을 올리면 다음에 열 때 바로 반영되고, 오프라인에서는 마지막 화면이 열린다. */
const CACHE = 'plana-v1.0.0-r4';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png?v=1',
  './icons/icon-192.png?v=1',
  './icons/icon-512.png?v=1',
  './icons/icon-maskable-192.png?v=1',
  './icons/icon-maskable-512.png?v=1',
  './fonts/busanM.woff2',
  './fonts/busanB.woff2',
  './paper.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !req.url.includes('script.google.com')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
