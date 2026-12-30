// Service worker of the web version. vite.config.ts fills in the version and the files.
const CACHE = 'marafone-2d84032b7141'
const FILES = ["./","assets/index-CQ8oTurl.js","assets/marafone-engine-C5wcqnt1.js","assets/web-CWDw1VHj.js","assets/web-D1ltlJed.js","assets/web-DaZWMfnB.js","assets/index-DLylFhHf.css","assets/inter-latin-wght-normal-CYcOjjCb.woff2","apple-touch-icon.png","icon-192.png","icon-512.png","icon.svg","manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((key) => key.startsWith('marafone-') && key !== CACHE).map((key) => caches.delete(key)))))
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(request.mode === 'navigate' ? './' : request))
      .then((found) => found ?? fetch(request)),
  )
})
