// ponytail: bump V whenever any app file changes, or installed copies keep the old version.
const V = 'skyreader-v3';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...['ci','halo','mack','fair','tcu','anvil','shelf','mamma','lent','red','dew'].map(k => `img/${k}.jpg`),
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];

self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.endsWith('tile.openstreetmap.org')) return; // map tiles: always live
  if (u.hostname.endsWith('open-meteo.com')) { // forecasts: fresh when online, last saved copy when offline
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })
      .catch(() => caches.match(r).then(m => m || Response.error())));
    return;
  }
  e.respondWith(caches.match(r, {ignoreSearch: r.mode === 'navigate'}).then(m => m || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
    return res;
  })).catch(() => r.mode === 'navigate' ? caches.match('index.html') : Response.error()));
});
