// 소도운명 — 인터넷 없이도 열리게 하는 파일 (앱을 고치면 VERSION 숫자를 올립니다)
const VERSION = 'sodo-unmyeong-v45';
const FILES = ['./', './index.html', './engine.js', './en_names.js', './luck.js', './explain.js', './taegil.js', './lunar.js', './hanja.json', './manifest.json',
  './icon-192.png', './icon-512.png', './maskable-512.png', './apple-180.png', './fav-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {           // 글꼴 등 바깥 파일: 받아 두었다가 인터넷 없을 때 사용
    e.respondWith(caches.open(VERSION).then(c => fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request))));
    return;
  }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
