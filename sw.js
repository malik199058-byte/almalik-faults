self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { caches.keys().then(keys => keys.forEach(k => caches.delete(k))); self.clients.claim(); });
self.addEventListener('fetch', e => {});
