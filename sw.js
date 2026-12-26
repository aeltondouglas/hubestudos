/* Mesa de Estudos — service worker (offline básico, cache-first para assets estáticos) */
const CACHE = 'mesa-estudos-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // Chamadas de API (Firebase Auth/Firestore, Google): sempre rede, sem cache.
  if (/googleapis\.com$|firebaseio\.com$|firestore\.google\.com$|identitytoolkit\.googleapis\.com$|securetoken\.googleapis\.com$/.test(url.host)) return;

  if (url.origin === location.origin) {
    // App shell: rede primeiro (para pegar versão nova), caindo no cache offline.
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const clone = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return r;
        })
        .catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // CDNs estáticos (Font Awesome, Chart.js, firebasejs): cache primeiro.
  if (/cdnjs\.cloudflare\.com$|cdn\.jsdelivr\.net$|www\.gstatic\.com$/.test(url.host)) {
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
        const clone = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return r;
      }))
    );
  }
});
