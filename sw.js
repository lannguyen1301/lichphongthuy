// sw.js — Service Worker cho Lịch Phong Thủy (lichphongthuy.vn)
const CACHE_VERSION = "v2.0.0";
const STATIC_CACHE = `lichphongthuy-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `lichphongthuy-runtime-${CACHE_VERSION}`;
const IMAGE_CACHE = `lichphongthuy-images-${CACHE_VERSION}`;
const MAX_IMAGE_ENTRIES = 120;

// Trên máy dev (localhost / 127.0.0.1): vô hiệu hóa hoàn toàn SW & dọn sạch cache cũ
const IS_LOCAL_DEV = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(self.location.hostname);

const PRECACHE_ASSETS = [
    "./",
    "./index.html",
    "./day.html",
    "./detail.html",
    "./clock.html",
    "./week.html",
    "./year.html",
    "./festival.html",
    "./dungsu.html",
    "./bazi.html",
    "./tuvi.html",
    "./xemtuoi.html",
    "./phitinh.html",
    "./phitinh-detail.html",
    "./battrach.html",
    "./saohan.html",
    "./xongdat.html",
    "./vankhan.html",
    "./vankhan-detail.html",
    "./utilities.html",
    "./iching-detail.html",
    "./tarot-detail.html",
    "./numerology-detail.html",
    "./profile.html",

    "./templates/header.html",
    "./templates/sidebar.html",
    "./templates/footer.html",

    "./assets/fonts/stylesheet.css",
    "./assets/css/main.css",
    "./assets/favicon/site.webmanifest",

    "./assets/js/script.js",
    "./assets/js/bento-ui.js",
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
    "./assets/js/battrach-engine.js",
    "./assets/js/battrach-ui.js",
    "./assets/js/xemtuoi-engine.js",
    "./assets/js/xemtuoi-ui.js",

    "./assets/icons/bell.svg",
    "./assets/icons/arrow-up-right.svg",
    "./assets/icons/social/facebook.svg",
    "./assets/icons/social/zalo.svg",
    "./assets/icons/social/thread.svg",
    "./assets/icons/social/twitter.svg",
    "./assets/icons/ui/gender-male.svg",
    "./assets/icons/ui/gender-female.svg",
    "./assets/icons/ui/user.svg",
    "./assets/icons/ui/users.svg",
    "./assets/icons/ui/logout.svg",

    "./api/holidays/vietnam.json",
    "./api/holidays/buddhism.json",
    "./api/phitinh-data.json",
    "./api/iching-cards.json",
    "./api/tarot.json",
    "./api/numerology-cards.json",
    "./api/vankhan-data.json",
];

const isCacheableResponse = (res) => Boolean(res && res.ok && res.type === "basic");

const trimCache = async (cacheName, maxEntries) => {
    try {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        if (keys.length <= maxEntries) return;
        const overflow = keys.length - maxEntries;
        await Promise.all(keys.slice(0, overflow).map((req) => cache.delete(req)));
    } catch {
        // Bỏ qua lỗi dọn bộ nhớ tạm
    }
};

const matchFromCaches = async (request, options = {}) => {
    const rtCache = await caches.open(RUNTIME_CACHE);
    const rtHit = await rtCache.match(request, options);
    if (rtHit) return rtHit;

    const stCache = await caches.open(STATIC_CACHE);
    const stHit = await stCache.match(request, options);
    if (stHit) return stHit;

    return caches.match(request, options);
};

self.addEventListener("install", (event) => {
    if (IS_LOCAL_DEV) {
        self.skipWaiting();
        return;
    }

    event.waitUntil(
        caches
            .open(STATIC_CACHE)
            .then((cache) =>
                Promise.allSettled(
                    PRECACHE_ASSETS.map((url) =>
                        cache.add(new Request(url, { cache: "reload" })).catch(() => null),
                    ),
                ),
            )
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    if (IS_LOCAL_DEV) {
        event.waitUntil(
            caches
                .keys()
                .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
                .then(() => self.registration.unregister())
                .catch(() => {}),
        );
        return;
    }

    const validCaches = new Set([STATIC_CACHE, RUNTIME_CACHE, IMAGE_CACHE]);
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

self.addEventListener("fetch", (event) => {
    if (IS_LOCAL_DEV) return;

    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // Không tự cache chính file sw.js
    if (url.pathname.endsWith("/sw.js")) return;

    const isHtmlRequest =
        request.mode === "navigate" ||
        url.pathname === "/" ||
        url.pathname.endsWith(".html") ||
        Boolean(request.headers.get("accept")?.includes("text/html"));

    const isApiJsonRequest = url.pathname.includes("/api/") && url.pathname.endsWith(".json");

    // 1. Network-First cho mọi trang HTML, templates/*.html và JSON dữ liệu (/api/*.json)
    //    (Khắc phục lỗi fetch("./templates/header.html") gửi Accept: */* bị rơi vào cache cũ)
    if (isHtmlRequest || isApiJsonRequest) {
        event.respondWith(
            fetch(request)
                .then((networkRes) => {
                    if (isCacheableResponse(networkRes)) {
                        const clone = networkRes.clone();
                        event.waitUntil(caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone)));
                    }
                    return networkRes;
                })
                .catch(async () => {
                    const cachedExact = await matchFromCaches(request, { ignoreSearch: isHtmlRequest });
                    if (cachedExact) return cachedExact;
                    if (request.mode === "navigate") {
                        return (await matchFromCaches("./index.html")) || Response.error();
                    }
                    return Response.error();
                }),
        );
        return;
    }

    // 2. Cache ảnh riêng có giới hạn dung lượng (tránh ảnh bìa lịch WebP làm phình bộ nhớ máy)
    const isImageRequest =
        request.destination === "image" || /\.(?:webp|png|jpe?g|avif|gif)$/i.test(url.pathname);

    if (isImageRequest && url.pathname.includes("/assets/images/")) {
        event.respondWith(
            caches.open(IMAGE_CACHE).then(async (imgCache) => {
                const cachedImg = await imgCache.match(request);
                if (cachedImg) return cachedImg;

                try {
                    const networkRes = await fetch(request);
                    if (isCacheableResponse(networkRes)) {
                        event.waitUntil(
                            imgCache
                                .put(request, networkRes.clone())
                                .then(() => trimCache(IMAGE_CACHE, MAX_IMAGE_ENTRIES)),
                        );
                    }
                    return networkRes;
                } catch {
                    return Response.error();
                }
            }),
        );
        return;
    }

    // 3. Stale-While-Revalidate cho CSS, JS, Fonts và SVG icons
    event.respondWith(
        matchFromCaches(request).then((cachedRes) => {
            const networkFetch = fetch(request)
                .then((networkRes) => {
                    if (isCacheableResponse(networkRes)) {
                        const clone = networkRes.clone();
                        event.waitUntil(caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone)));
                    }
                    return networkRes;
                })
                .catch(() => null);

            if (cachedRes) {
                event.waitUntil(networkFetch);
                return cachedRes;
            }
            return networkFetch.then((res) => res || Response.error());
        }),
    );
});

self.addEventListener("message", (event) => {
    if (event.data && event.data.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});
