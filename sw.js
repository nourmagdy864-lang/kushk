// Minimal service worker: it makes the site installable as a standalone app
// on Android/Chrome without caching anything, so updates always come from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
