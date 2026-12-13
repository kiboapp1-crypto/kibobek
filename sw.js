// Minimal service worker: makes the parent app installable and shows a friendly page when offline.
// API calls are never cached (live data, private); only the app shell is.
const SHELL = "sg-shell-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(SHELL).then(c => c.add("./"))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return; // assets/API go straight to the network
  e.respondWith(fetch(e.request).then(r => { caches.open(SHELL).then(c => c.put("./", r.clone())); return r; }).catch(() => caches.match("./")));
});
