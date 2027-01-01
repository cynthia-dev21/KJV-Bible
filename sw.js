const CACHE = "kjv-bible";
const FILES = [
  "./", "index.html", "style.css", "script.js", "kjv.js",
  "cika-logo.svg", "favicon.svg", "manifest.json",
  "icon-180.png", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES.map(function (file) {
      return new Request(file, { cache: "reload" });
    }));
  }));
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.location.origin)) {
    return;
  }
  event.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(event.request).then(function (saved) {
      const fresh = fetch(event.request).then(function (response) {
        if (response.ok) {
          cache.put(event.request, response.clone());
        }
        return response;
      });
      event.waitUntil(fresh.catch(function () {}));
      return saved || fresh;
    });
  }));
});