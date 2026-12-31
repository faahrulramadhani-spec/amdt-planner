// Service worker minimal: hanya agar aplikasi dapat diinstal. Tidak menyimpan cache.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* langsung ke jaringan */ });
