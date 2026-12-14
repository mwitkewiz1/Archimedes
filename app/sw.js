// sw.js — caches the app so it opens with no signal. Bump VERSION whenever
// any file below changes, or phones keep the old copy.
const VERSION = 'archimedes-v33';
// Other apps on this web address share the browser's cache store: clear only ours.
const CACHE_PREFIX = 'archimedes-';
const FILES = [
  './',
  'index.html',
  'style.css',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'js/app.js',
  'js/ui/el.js',
  'js/ui/frac.js',
  'js/ui/store.js',
  'js/ui/calc.js',
  'js/ui/cut.js',
  'js/ui/draw.js',
  'js/ui/help.js',
  'js/ui/menu.js',
  'js/ui/fusion.js',
  'js/ui/pipes.js',
  'js/ui/ohm.js',
  'js/ui/wire.js',
  'js/ui/motor.js',
  'js/ui/plate.js',
  'js/ui/phase.js',
  'js/ui/resistor.js',
  'js/ui/diode.js',
  'js/ui/diodeart.js',
  'js/ui/valve.js',
  'js/ui/valveart.js',
  'js/ui/control.js',
  'js/ui/adjust.js',
  'js/ui/vtrouble.js',
  'js/ui/subnav.js',
  'js/ui/symbols.js',
  'js/ui/pump.js',
  'js/ui/curve.js',
  'js/ui/kinds.js',
  'js/ui/pumpart.js',
  'js/ui/trouble.js',
  'js/ui/catalog.js',
  'js/ui/lift.js',
  'js/ui/liftart.js',
  'js/core/measure.js',
  'js/core/expr.js',
  'js/core/entry.js',
  'js/core/cut.js',
  'js/core/fusion.js',
  'js/core/ohm.js',
  'js/core/wire.js',
  'js/core/motor.js',
  'js/core/plate.js',
  'js/core/phase.js',
  'js/core/resistor.js',
  'js/core/diode.js',
  'js/core/valve.js',
  'js/core/control.js',
  'js/core/adjust.js',
  'js/core/vtrouble.js',
  'js/core/symbols.js',
  'js/core/pump.js',
  'js/core/kinds.js',
  'js/core/choose.js',
  'js/core/trouble.js',
  'js/core/catalog.js',
  'js/core/backup.js',
  'js/core/lift.js',
  'js/core/catalog-data.js',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's own HTTP cache, so a new VERSION never stores a stale file.
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// Cache first: the app opens at once on a weak signal or none, instead of waiting
// on a network that may never answer. Updates arrive as a new VERSION: the browser
// checks sw.js in the background, installs the new files, and the next open shows them.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const page = e.request.mode === 'navigate';
  e.respondWith(
    caches.match(page ? 'index.html' : e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))
  );
});
