// Offline support. The app shell is network-first so a new deploy is picked up
// on the next load; heavy, never-changing files under lib/ and icons/ stay
// cache-first. The cache is only a fallback, so offline use still works.
const VERSION = 'pdf-editor-v2';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css',
  'js/app.js', 'js/annots.js', 'js/core.js', 'js/exporter.js', 'js/zip.js', 'js/icons.js',
];
const STATIC = [
  'lib/pdf-lib.min.js', 'lib/pdfjs/pdf.min.mjs', 'lib/pdfjs/pdf.worker.min.mjs',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];
const CORE = [...SHELL, ...STATIC];

// Vendored pdf.js/pdf-lib and the icons: same bytes for the life of a version.
const isStatic = (url) => /\/(lib|icons)\//.test(url.pathname);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Save a network response in the background, keeping the worker alive for it.
const cachePut = (e, req, res) => {
  if (!res || !res.ok) return;
  const copy = res.clone();
  e.waitUntil(caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {}));
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch { return; }
  if (url.origin !== location.origin) return;

  // lib/ and icons/ never change within a version, so serve them from the cache.
  if (isStatic(url)) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => { cachePut(e, req, res); return res; })
          .catch(() => caches.match('index.html'));
      }),
    );
    return;
  }

  // Everything else (the app shell) is network-first: a deploy is picked up on
  // the next load, and the cache keeps the app working offline.
  e.respondWith(
    fetch(req).then((res) => {
      cachePut(e, req, res);
      return res;
    }).catch(async () => {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      // Only a page navigation may fall back to the shell HTML; a script or
      // stylesheet must fail rather than be answered with HTML.
      return req.mode === 'navigate' ? caches.match('index.html') : Response.error();
    }),
  );
});
