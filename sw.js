// Offline support: keep a copy of the page, icons and fonts on the phone.
// Bump VERSION whenever index.html or es/index.html changes so phones pick up the new copy.
const VERSION = 'novena-v12';
const CORE = ['/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Never cache the visit counter.
  if (new URL(req.url).pathname.startsWith('/_vercel/')) return;

  // The page itself: try the network first so edits show up, fall back to the saved copy offline.
  // English and Spanish are saved separately, so one never replaces the other.
  if (req.mode === 'navigate') {
    const key = new URL(req.url).pathname.startsWith('/es') ? '/es/' : '/';
    e.respondWith(
      fetch(req)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(key, copy)); } return res; })
        .catch(() => caches.match(key).then(hit => hit || caches.match('/')))
    );
    return;
  }

  // Everything else (icons, Google Fonts): use the saved copy if there is one.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
