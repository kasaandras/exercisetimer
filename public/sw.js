/*
 * Offline support. The timer has to keep working in airplane mode once it has
 * been loaded, so the app shell is cached on install and hashed build assets
 * are cached as they are requested.
 *
 * Bump CACHE when the shell changes so old entries are evicted on activate.
 */
const CACHE = 'cue-timer-v3'
const SHELL = ['/', '/programs/', '/cues/', '/vers/', '/vers-manifest.json', '/vers-icon-192.png', '/manifest.json', '/icon-192.png', '/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // Individually, so one missing entry cannot fail the whole install.
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Only content-hashed build assets (and the icons) can be served from the cache
  // without asking: their name changes whenever their content does. Everything else
  // — pages, and the router payloads Next fetches on client-side navigation
  // (index.txt, __next.*.txt), which keep the same name across builds — goes to the
  // network first. Serving those cache-first once left the Run screen on a stale
  // build after a deploy, falling back to the wrong program.
  const immutable = url.pathname.startsWith('/_next/static/') || /^\/icon-\d+\.png$/.test(url.pathname)

  if (request.mode === 'navigate' || !immutable) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() =>
          caches.match(request).then((hit) => hit || (request.mode === 'navigate' ? caches.match('/') : Response.error())),
        ),
    )
    return
  }

  // Content-hashed, so a cache hit is always correct.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        }),
    ),
  )
})
