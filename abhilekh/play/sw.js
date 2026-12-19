/* Service worker — the app must open with no network, and must not get stuck on an
 * old build. The first version of this file was cache-first for everything under a
 * fixed cache name, which meant anyone who opened the site once kept that build for
 * good: features added later never arrived. Hence the split below.
 *
 *   network-first   the app shell — html, js, css. Online you get the current build;
 *                   offline you get the last one that worked.
 *   cache-first     fonts and icons, which never change without changing their name.
 */
const CACHE = 'abhilekh-v11';

const SHELL = [
  "licence-pubkey.js",
  './', 'index.html', 'app.css',
  'web-kit.js', 'export-kit.js', 'print-css.js', 'abhilekh.js', 'repertory-kit.js',
  'manifest.webmanifest'
];

const PACKS = [
  "packs/repertory-boericke.pack.js",
  'packs/homoeopathy-nch.pack.js', 'packs/shco-3rd.pack.js', 'packs/nabh-6.pack.js',
  'packs/ayush-1.pack.js', 'packs/nabh-entry-2.pack.js', 'packs/ayush-entry-1.pack.js'
];

const FIXED = [
  "icons/icon-192.png",
  "icons/icon-512.png",
  'icons/icon.svg', 'fonts/noto-devanagari-regular.woff2', 'fonts/noto-devanagari-bold.woff2',
  'fonts/noto-gujarati-regular.woff2', 'fonts/noto-gujarati-bold.woff2'
];

const NETWORK_FIRST = /\.(html|js|css)$|\/$/;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.concat(PACKS, FIXED)))
      .then(() => self.skipWaiting())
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
  if (url.origin !== self.location.origin) return;

  if (NETWORK_FIRST.test(url.pathname) || e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }))
  );
});

// The page asks whether a newer build exists, and can tell the worker to take over.
self.addEventListener('message', e => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});
