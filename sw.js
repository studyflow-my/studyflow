/* ======================================================
   StudyFlow – Service Worker
   - Fail aplikasi: "rangkaian dahulu" → sentiasa versi terkini bila online,
     guna salinan cache bila offline.
   - Fon Google: guna cache dahulu (jarang berubah).
   - Data pelajar (tugasan, lencana) TIDAK di sini; ia kekal dalam localStorage.
   - Permintaan ke pelayan akaun (Supabase) tidak disentuh (domain lain).
   Tukar VERSION setiap kali senarai fail di bawah berubah.
   ====================================================== */
const VERSION = "studyflow-v10";
const APP_CACHE = `${VERSION}-app`;
const FONT_CACHE = `${VERSION}-fonts`;

const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./config.js",
  "./script.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-48.png"
];

const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_CACHE).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Fon Google: cache dahulu
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(req, FONT_CACHE));
    return;
  }

  // Hanya fail dari laman sendiri; abaikan yang lain (contoh: blob: untuk eksport .ics)
  if (url.origin !== self.location.origin) return;

  // Audio lo-fi: biar pelayar urus terus (dimuat sedikit demi sedikit dengan "Range",
  // yang tidak boleh disimpan dalam cache). Muzik memerlukan sambungan internet.
  if (req.headers.has("range") || url.pathname.includes("/audio/")) return;

  event.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(APP_CACHE);
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic") cache.put(req, res.clone());
    return res;
  } catch (err) {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    // Navigasi offline ke laluan lain → papar aplikasi utama
    if (req.mode === "navigate") return cache.match("./index.html");
    throw err;
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") cache.put(req, res.clone());
    return res;
  } catch (err) {
    return new Response("", { status: 504 });   // tanpa fon: pelayar guna fon sandaran
  }
}
