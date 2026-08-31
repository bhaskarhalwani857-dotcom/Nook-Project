const CACHE = 'nook-v8';
const FILES = ['./', './index.html', './styles.css', './helpers.js', './supabase-config.js', './supabase-client.js', './app.js', './crud-ui.js', './manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request))));
