// ============================================================================
// FILE START: 2026-12-13T15:48:00Z
// Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)
// sw.js — service worker for offline use (brief 3.12)
// Version 1.0.3
// VERSION HISTORY
// - 1.0.3 (2026-12-13T15:48:00Z) New cache name so phones pick up app 1.0.3; copyright comments (6.2).
// - 1.0.2 (2026-12-08T11:25:00Z) First version: caches the app shell; network first
//         for the app page so updates arrive, cache fallback when offline.
// ============================================================================
const CACHE = 'spt-1.0.3';
const SHELL = ['shopping_price_checker.html', 'index.html', 'manifest.webmanifest', 'icon.svg'];

// Install: store the app shell
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
// Activate: remove caches from older versions
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Fetch: same-origin GETs only; network first, fall back to cache when offline
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// ============================================================================
// FILE END: 2026-12-13T15:48:00Z
// Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)
// ============================================================================
