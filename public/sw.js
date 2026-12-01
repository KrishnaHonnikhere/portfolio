const CACHE_NAME = "krishna-portfolio-v1"
const OFFLINE_PAGE = "/offline.html"
const APP_ICONS = ["/icons/icon-192.png", "/icons/icon-512.png"]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([OFFLINE_PAGE, ...APP_ICONS]))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("krishna-portfolio-") && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener("fetch", (event) => {
  const request = event.request
  if (request.method !== "GET") return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) await (await caches.open(CACHE_NAME)).put(request, response.clone())
          return response
        })
        .catch(async () => (await caches.match(request)) || (await caches.match(OFFLINE_PAGE)),
      ),
    )
    return
  }

  const isAppAsset = url.pathname.startsWith("/_next/static/")
    || url.pathname.startsWith("/_next/image")
    || url.pathname.startsWith("/icons/")
    || url.pathname.startsWith("/brand/")

  if (isAppAsset) {
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request).then(async (response) => {
        if (response.ok && response.type === "basic") {
          await (await caches.open(CACHE_NAME)).put(request, response.clone())
        }
        return response
      })
    }),
  )
    return
  }

  event.respondWith(
    fetch(request)
      .then(async (response) => {
        if (response.ok && response.type === "basic") {
          await (await caches.open(CACHE_NAME)).put(request, response.clone())
        }
        return response
      })
      .catch(() => caches.match(request)),
  )
})
