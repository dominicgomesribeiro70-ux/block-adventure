const CACHE_NAME = 'block-adventure-pwa-v40';
const CORE_FILES = [
  './',
  './index.html',
  './style.css?v=39-voxel-ui',
  './main.bundle.js?v=40-combat-textures',
  './account.js',
  './lan.js',
  './feedback.js',
  './supabase-feedback-rate-limit.sql',
  './FEEDBACK_SETUP.md',
  './GOOGLE_AUTH_SETUP.md',
  './supabase/config.toml',
  './supabase/functions/send-feedback/index.ts',
  './account-config.js',
  './supabase-setup.sql',
  './pwa.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('block-adventure-pwa-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
