// ============================================================================
// FILE START: 2026-12-19T21:57:31Z
// sw.js — service worker for offline use (brief 3.12)
// Version 1.0.6
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.6 (2026-12-19T21:57:31Z) New cache name for v1.0.6; v1.0.5 baseline keeps its own cache.
// - 1.0.5 (2026-12-19T21:26:43Z) New cache name for v1.0.5; v1.0.4 baseline keeps its own cache.
// - 1.0.4 (2026-12-16T17:21:27Z) New cache name for v1.0.4.
// - 1.0.3 (2026-12-14T17:18:55Z) New cache name; leaves the v1.0.2 baseline's cache
//         (spt-baseline-*) alone so both versions work offline.
// - 1.0.2 (2026-12-08T11:25:00Z) First version: caches the app shell; network first
//         for the app page so updates arrive, cache fallback when offline.
// ============================================================================
const CACHE = 'spt-1.0.6';
const SHELL = ['shopping_price_checker.html', 'index.html', 'manifest.webmanifest', 'icon.svg'];

// Install: store the app shell
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
// Activate: remove caches from older versions of this app (not the baseline's)
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('spt-') && !k.startsWith('spt-baseline-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
// FILE END: 2026-12-19T21:57:31Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
