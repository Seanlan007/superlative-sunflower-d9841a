const CACHE_NAME = "number-guess-app-v1";
const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.webmanifest",
    "./icons/icon.svg",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => Promise.all(
                cacheNames
                    .filter((cacheName) => cacheName.startsWith("number-guess-app-") && cacheName !== CACHE_NAME)
                    .map((cacheName) => caches.delete(cacheName))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    const requestUrl = new URL(request.url);

    if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        fetch(request).then((response) => {
            if (!response.ok) {
                return response;
            }

            const cacheKey = request.mode === "navigate" ? "./index.html" : request;
            return caches.open(CACHE_NAME)
                .then((cache) => cache.put(cacheKey, response.clone()))
                .then(() => response);
        }).catch(() => {
            const cacheKey = request.mode === "navigate" ? "./index.html" : request;
            return caches.match(cacheKey);
        })
    );
});
