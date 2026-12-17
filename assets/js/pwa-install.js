// assets/js/pwa-install.js
// Đăng ký Service Worker & hiển thị thanh mời cài App tự động cho cả Android (1 chạm) và iPhone (hướng dẫn Chia sẻ)
(() => {
    const DISMISS_KEY = "lpt_pwa_install_dismissed_until";
    const DISMISS_DAYS = 7;

    let deferredPrompt = window.__deferredPwaPrompt || null;
    let bannerEl = null;

    const isStandaloneMode = () =>
        window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;

    const isDismissedRecently = () => {
        try {
            const until = Number(localStorage.getItem(DISMISS_KEY) || 0);
            return until > Date.now();
        } catch {
            return false;
        }
    };

    const markDismissed = () => {
        try {
            localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000));
        } catch {
            // ignore
        }
    };

    const isIosDevice = () =>
        /iphone|ipad|ipod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    const isIosSafari = () =>
        isIosDevice() &&
        /safari/i.test(navigator.userAgent) &&
        !/crios|fxios|edgios|opios|chrome|android/i.test(navigator.userAgent);

    const registerServiceWorker = () => {
        if (!("serviceWorker" in navigator)) return;
        const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
        if (window.location.protocol !== "https:" && !isLocalhost) return;

        const doRegister = () => {
            navigator.serviceWorker.register("./sw.js").catch(() => {
                // Bỏ qua nếu mở trực tiếp qua file://
            });
        };

        if (document.readyState === "complete") {
            doRegister();
        } else {
            window.addEventListener("load", doRegister, { once: true });
        }
    };

    const removeBanner = () => {
        if (!bannerEl) return;
        bannerEl.classList.remove("is-visible");
        setTimeout(() => {
            bannerEl?.remove();
            bannerEl = null;
        }, 240);
    };

    const mountInstallBanner = (mode) => {
        if (bannerEl) removeBanner();

        const isIos = mode === "ios";
        const iosLocationHint = isIosSafari() ? "ở cạnh dưới màn hình" : "trên thanh địa chỉ";

        const iosShareSvg = `
            <svg class="pwa-banner__share-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12" />
                <polyline points="7 8 12 3 17 8" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
            </svg>
        `;

        const wrap = document.createElement("div");
        wrap.innerHTML = `
            <aside class="pwa-banner" id="pwa-install-banner" role="dialog" aria-label="Cài đặt ứng dụng Lịch Vạn Niên">
                <div class="pwa-banner__head">
                    <img
                        src="./assets/favicon/apple-touch-icon.png"
                        alt=""
                        aria-hidden="true"
                        class="pwa-banner__icon"
                    />
                    <div class="pwa-banner__info">
                        <strong class="pwa-banner__title">Cài ứng dụng Lịch Vạn Niên</strong>
                        <p class="pwa-banner__desc">
                            ${
                                isIos
                                    ? `Chạm nút Chia sẻ ${iosShareSvg} ${iosLocationHint}, sau đó chọn <strong>Thêm vào MH chính</strong>.`
                                    : "Mở nhanh toàn màn hình từ màn hình chính, mượt và gọn như app thật."
                            }
                        </p>
                    </div>
                    <button
                        type="button"
                        class="pwa-banner__close"
                        id="pwa-banner-close"
                        aria-label="Đóng gợi ý cài ứng dụng"
                        title="Để sau"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </div>

                ${
                    isIos
                        ? `
                        <div class="pwa-banner__actions">
                            <button type="button" class="pwa-banner__btn pwa-banner__btn--primary" id="pwa-banner-ack">
                                Đã hiểu
                            </button>
                        </div>
                        `
                        : `
                        <div class="pwa-banner__actions">
                            <button type="button" class="pwa-banner__btn pwa-banner__btn--ghost" id="pwa-banner-later">
                                Để sau
                            </button>
                            <button type="button" class="pwa-banner__btn pwa-banner__btn--primary" id="pwa-banner-install">
                                Cài đặt ngay
                            </button>
                        </div>
                        `
                }
            </aside>
        `.trim();

        bannerEl = wrap.firstElementChild;
        document.body.appendChild(bannerEl);
        requestAnimationFrame(() => bannerEl?.classList.add("is-visible"));

        const handleDismiss = () => {
            markDismissed();
            removeBanner();
        };

        bannerEl.querySelector("#pwa-banner-close")?.addEventListener("click", handleDismiss);
        bannerEl.querySelector("#pwa-banner-later")?.addEventListener("click", handleDismiss);
        bannerEl.querySelector("#pwa-banner-ack")?.addEventListener("click", handleDismiss);

        bannerEl.querySelector("#pwa-banner-install")?.addEventListener("click", async () => {
            if (!deferredPrompt) {
                removeBanner();
                return;
            }
            deferredPrompt.prompt();
            try {
                const choice = await deferredPrompt.userChoice;
                if (choice?.outcome !== "accepted") markDismissed();
            } catch {
                // ignore
            }
            deferredPrompt = null;
            window.__deferredPwaPrompt = null;
            removeBanner();
        });
    };

    const scheduleAndroidBanner = () => {
        if (isDismissedRecently() || isStandaloneMode()) return;
        setTimeout(() => {
            if (deferredPrompt && !isStandaloneMode()) {
                mountInstallBanner("android");
            }
        }, 1200);
    };

    const initPwaInstall = () => {
        registerServiceWorker();

        if (isStandaloneMode()) return;

        // 1. Nếu script.js đã hứng sớm beforeinstallprompt từ trước thì bật luôn
        if (deferredPrompt) {
            scheduleAndroidBanner();
        }

        // 2. Vẫn lắng nghe phòng trường hợp sự kiện bắn muộn hơn
        window.addEventListener("beforeinstallprompt", (e) => {
            e.preventDefault();
            deferredPrompt = e;
            window.__deferredPwaPrompt = e;
            scheduleAndroidBanner();
        });

        window.addEventListener("appinstalled", () => {
            deferredPrompt = null;
            window.__deferredPwaPrompt = null;
            removeBanner();
        });

        // 3. Luồng iPhone / iPad
        if (isIosDevice() && !isDismissedRecently()) {
            setTimeout(() => {
                if (!isStandaloneMode()) mountInstallBanner("ios");
            }, 2200);
        }
    };

    window.PWAInstall = {
        showDemo: (mode = "android") => mountInstallBanner(mode),
        resetCooldown: () => {
            try {
                localStorage.removeItem(DISMISS_KEY);
            } catch {
                // ignore
            }
        },
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPwaInstall);
    } else {
        initPwaInstall();
    }
})();
