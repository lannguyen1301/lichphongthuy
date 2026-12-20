// sw.js (đặt tại thư mục gốc ngang hàng index.html)
// Service Worker chuẩn PWA: chỉ bắt request same-origin GET, ưu tiên mạng (Network-first)
// và tự dọn cache cũ mỗi lần kích hoạt để thiết bị thật nhận bản cập nhật ngay lập tức
self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);
    if (!url.protocol.startsWith("http") || url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request).catch(async () => {
            const cached = await caches.match(event.request);
            return cached || new Response("Offline", { status: 503, statusText: "Offline" });
        }),
    );
});
