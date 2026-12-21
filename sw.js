// sw.js — Service Worker cho Lịch Phong Thủy (lichphongthuy.vn)
// Chiến lược:
// - HTML (navigate): Network-First (luôn ưu tiên bản mới, mất mạng tự lấy cache theo ignoreSearch)
// - Templates / CSS / JS / API JSON / Icons: Stale-While-Revalidate (mở tức thì + tự cập nhật nền)
const CACHE_VERSION = "v1.6";
const STATIC_CACHE = `lichphongthuy-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lichphongthuy-runtime-${CACHE_VERSION}`;

const PRECACHE_ASSETS = [
    "./",
    "./index.html",
    "./day.html",
    "./clock.html",
    "./week.html",
    "./year.html",
    "./festival.html",
    "./dungsu.html",
    "./bazi.html",
    "./tuvi.html",
    "./phitinh.html",
    "./phitinh-detail.html",
    "./saohan.html",
    "./xongdat.html",
    "./vankhan.html",
    "./vankhan-detail.html",
    "./utilities.html",
    "./profile.html",

    // Templates dùng chung
    "./templates/header.html",
    "./templates/sidebar.html",
    "./templates/footer.html",

    // Styles & Manifest
    "./assets/fonts/stylesheet.css",
    "./assets/css/main.css",
    "./assets/favicon/site.webmanifest",

    // Core & Module Scripts
    "./assets/js/script.js",
    "./assets/js/lunar-engine.js",
    "./assets/js/reminder-engine.js",
    "./assets/js/bento-picker.js",
    "./assets/js/bento-select.js",
    "./assets/js/header.js",
    "./assets/js/sidebar.js",
    "./assets/js/footer.js",
    "./assets/js/auth.js",
    "./assets/js/profile.js",
    "./assets/js/converter-modal.js",
    "./assets/js/ad-rails.js",
    "./assets/js/tts-reader.js",
    "./assets/js/saohan-engine.js",
    "./assets/js/saohan-ui.js",
    "./assets/js/xongdat-engine.js",
    "./assets/js/xongdat-ui.js",
    "./assets/js/dungsu-engine.js",
    "./assets/js/dungsu-ui.js",
    "./assets/js/vankhan-ui.js",

    // Dữ liệu JSON cốt lõi
    "./api/holidays/vietnam.json",
    "./api/holidays/buddhism.json",
    "./api/phitinh-data.json",
    "./api/iching-cards.json",
    "./api/tarot.json",
    "./api/numerology-cards.json",
    "./api/vankhan-data.json",
];

// 1. INSTALL — Precache an toàn từng file (không gãy cả SW nếu thiếu 1 file)
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(STATIC_CACHE)
            .then((cache) =>
                Promise.allSettled(
                    PRECACHE_ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => null)),
                ),
            )
            .then(() => self.skipWaiting()),
    );
});

// 2. ACTIVATE — Dọn sạch các bản cache cũ
self.addEventListener("activate", (event) => {
    const validCaches = new Set([STATIC_CACHE, RUNTIME_CACHE]);
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys.map((key) => {
                        if (!validCaches.has(key)) return caches.delete(key);
                        return null;
                    }),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

// 3. FETCH — Định tuyến cache theo loại tài nguyên
self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // A. Điều hướng trang HTML: Network-First + fallback offline bỏ qua query string
    if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
        event.respondWith(
            fetch(request)
                .then((networkRes) => {
                    if (networkRes && networkRes.status === 200) {
                        const clone = networkRes.clone();
                        caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
                    }
                    return networkRes;
                })
                .catch(async () => {
                    const cachedExact = await caches.match(request, { ignoreSearch: true });
                    if (cachedExact) return cachedExact;
                    return caches.match("./index.html");
                }),
        );
        return;
    }

    // B. Tài nguyên tĩnh & API JSON: Stale-While-Revalidate
    event.respondWith(
        caches.match(request).then((cachedRes) => {
            const fetchPromise = fetch(request)
                .then((networkRes) => {
                    if (networkRes && networkRes.status === 200) {
                        const clone = networkRes.clone();
                        caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
                    }
                    return networkRes;
                })
                .catch(() => cachedRes);

            return cachedRes || fetchPromise;
        }),
    );
});

// Hỗ trợ ép kích hoạt bản mới ngay khi client gửi SKIP_WAITING
self.addEventListener("message", (event) => {
    if (event.data && event.data.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});
