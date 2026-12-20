// sw.js (đặt tại thư mục gốc ngang hàng index.html)
// Service Worker chuẩn PWA: Network-first (luôn ưu tiên bản mới nhất khi có mạng)
// + Precache các tài nguyên cốt lõi (bao gồm Huyền Không Phi Tinh) để dùng được khi Offline
const CACHE_NAME = "lichphongthuy-v1.1";

const PRECACHE_ASSETS = [
    "./",
    "./index.html",
    "./phitinh.html",
    "./phitinh-detail.html",
    "./api/phitinh-data.json",
    "./assets/js/phitinh-engine.js",
    "./assets/js/phitinh-ui.js",
    "./assets/js/phitinh-detail.js",
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_ASSETS))
            .catch(() => undefined)
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);
    if (!url.protocol.startsWith("http") || url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response && response.ok && response.type === "basic") {
                    const cloned = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, cloned));
                }
                return response;
            })
            .catch(async () => {
                const cached = await caches.match(event.request);
                return cached || new Response("Offline", { status: 503, statusText: "Offline" });
            }),
    );
});
