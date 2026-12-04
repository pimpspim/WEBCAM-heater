// Service worker: simpan halaman kamera + model supaya bisa dibuka tanpa internet
const CACHE = 'kamera-heater-v1';
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const FILES = [
  './',
  './index.html',
  CDN + '/vision_bundle.mjs',
  CDN + '/wasm/vision_wasm_internal.js',
  CDN + '/wasm/vision_wasm_internal.wasm',
  CDN + '/wasm/vision_wasm_nosimd_internal.js',
  CDN + '/wasm/vision_wasm_nosimd_internal.wasm',
  'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('kamera-heater-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ambil dari cache dulu, kalau belum ada baru dari internet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
