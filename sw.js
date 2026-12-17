/* Version 3.0 Phase 4: Offline-First PWA Service Worker for The Anatomy of Fear Engine.
   Pre-caches the full app shell so the GitHub Pages app opens and saves cleanly even offline. */
const CACHE_NAME = 'aof-reliquary-v5.2.0';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './css/print.css',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-64.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './js/core.js',
  './js/sound.js',
  './js/storage/memory.js',
  './js/storage/indexeddb.js',
  './js/storage/claude-db.js',
  './js/storage/repo.js',
  './js/storage/backup.js',
  './js/storage/sync.js',
  './js/domain/story.js',
  './js/ui.js',
  './js/views/views.js',
  './js/views/bible.js',
  './js/domain/questions.js',
  './js/data/q-core.js',
  './js/data/q-religious.js',
  './js/data/q-body.js',
  './js/data/q-historical.js',
  './js/data/q-domestic.js',
  './js/data/q-psych.js',
  './js/data/q-cosmic.js',
  './js/data/q-packs-v2.js',
  './js/data/q-packs-v3.js',
  './js/domain/wildcards.js',
  './js/data/w-pools.js',
  './js/data/w-templates.js',
  './js/views/wild.js',
  './js/views/build.js',
  './js/domain/manuscript.js',
  './js/domain/prompts.js',
  './js/domain/forge.js',
  './js/views/forge.js',
  './js/data/scaffolds.js',
  './js/views/write.js',
  './js/views/frag.js',
  './js/domain/lexicon.js',
  './js/data/lex-fear-verbs.js',
  './js/data/lex-body-sacred.js',
  './js/data/lex-place.js',
  './js/data/lex-ii.js',
  './js/data/lex-v5.js',
  './js/views/lexicon.js',
  './js/data/lessons.js',
  './js/data/sample.js',
  './js/views/lessons.js',
  './js/domain/microscope.js',
  './js/domain/mutate.js',
  './js/views/microscope.js',
  './js/views/mutate.js',
  './js/views/corkboard.js',
  './js/domain/craftlab.js',
  './js/views/craftlab.js',
  './js/views/setting.js',
  './js/domain/export-pro.js',
  './js/views/beta.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first with cache fallback for same-origin app files (keeps updates fresh while guaranteeing offline boot)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
