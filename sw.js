// Keeps a copy of the app on the device so it opens without internet.
// Your flights are not here: they stay in the browser's own storage.
const VERSION = 'logbook-v2.0';
const FILES = ['./', 'index.html', 'app.css', 'core.js', 'strings.js', 'calc.js', 'ui.js', 'ui2.js', 'airports.txt', 'land.json', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('logbook') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  const big = /airports\.txt|land\.json|\.png$/.test(q.url), saved = () => caches.open(VERSION).then((c) => c.match(q, { ignoreSearch: true })).then((h) => h || (q.mode === 'navigate' ? caches.open(VERSION).then((c) => c.match('index.html')) : undefined));
  const net = () => fetch(q, { cache: 'no-cache' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then((k) => k.put(q, c)); } return r; });
  e.respondWith(big ? saved().then((h) => h || net()) : Promise.race([net(), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => saved().then((h) => h || net())));
});
