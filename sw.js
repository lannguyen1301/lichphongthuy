// sw.js (đặt tại thư mục gốc ngang hàng index.html)
// Service Worker tối giản đạt chuẩn cài PWA, ưu tiên mạng để không dính cache cũ khi đang phát triển
self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        fetch(event.request).catch(async () => {
            const cached = await caches.match(event.request);
            return cached || new Response("Offline", { status: 503, statusText: "Offline" });
        }),
    );
});
