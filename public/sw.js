const CACHE_NAME = "toeic-word-journey-v2";
const APP_ROOT = new URL("./", self.registration.scope).href;
const CORE = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"]
  .map((path) => new URL(path, APP_ROOT).href);

async function cacheAppShell() {
  const cache = await caches.open(CACHE_NAME);
  const response = await fetch(APP_ROOT, { cache: "reload" });
  if (!response.ok) throw new Error("Unable to cache app shell");
  const html = await response.clone().text();
  await cache.put(APP_ROOT, response);
  const assets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
    .map((match) => match[1])
    .map((url) => new URL(url, APP_ROOT))
    .filter((url) => url.origin === self.location.origin)
    .map((url) => url.href);
  await Promise.allSettled([...new Set([...CORE.slice(1), ...assets])].map((url) => cache.add(url)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(APP_ROOT, copy));
          return response;
        })
        .catch(() => caches.match(APP_ROOT)),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    })),
  );
});
