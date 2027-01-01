// Minimal service worker so the site can be installed as an app.
// It does not cache anything: every request goes to the network, so students always get the latest version.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
