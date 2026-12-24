// assets/js/script.js
// Core toàn site: Gán Theme Ngũ Hành 0ms & Khôi phục tọa độ Sidebar 0ms ngay tại <head>,
// đồng bộ active Sidebar tức thì cho mọi container (#sidebar-root, #sidebar...), tự dọn SW local dev & Shared UI
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const THEME_STORAGE_KEY_CORE = "feng_shui_theme";
const TEMPLATE_CACHE_PREFIX = "lpt_tpl_v3:";
const SIDEBAR_LAYOUT_CACHE_KEY = "lpt_sidebar_layout_v1";

/**
 * 0A. Áp dụng ngay Theme Ngũ Hành trong 0ms tại <head>
 */
(() => {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY_CORE) || "earth";
        document.documentElement.setAttribute("data-theme", savedTheme);
    } catch (e) {
        document.documentElement.setAttribute("data-theme", "earth");
    }
})();

/**
 * 0B. Khôi phục tức thì vị trí Sidebar & lề inset trước lần vẽ đầu tiên (0ms)
 */
(() => {
    try {
        const vw = window.innerWidth;
        if (vw < 768) return;
        const raw = sessionStorage.getItem(SIDEBAR_LAYOUT_CACHE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (!saved || Math.abs(Number(saved.vw) - vw) > 40) return;

        const root = document.documentElement;
        if (saved.needsInset) root.classList.add("has-sidebar-inset");
        if (typeof saved.sidebarLeft === "number") {
            root.style.setProperty("--sidebar-left", `${saved.sidebarLeft}px`);
        }
        if (saved.canFitLeftAd && typeof saved.leftAdPos === "number") {
            root.dataset.adLeftFit = "true";
            root.style.setProperty("--ad-left-pos", `${saved.leftAdPos}px`);
        }
        if (saved.canFitRightAd && typeof saved.rightAdPos === "number") {
            root.dataset.adRightFit = "true";
            root.style.setProperty("--ad-right-pos", `${saved.rightAdPos}px`);
        }
    } catch (e) {
        // Bỏ qua
    }
})();

const LPT_NAV_GROUPS = [
    {
        id: "home",
        label: "Trang chủ",
        showBar: false,
        pages: [{ file: "index.html", label: "Tổng quan", match: ["index.html", "detail.html", ""] }],
    },
    {
        id: "calendar",
        label: "Lịch",
        showBar: true,
        pages: [
            { file: "day.html", label: "Lịch Ngày" },
            { file: "clock.html", label: "12 Canh Giờ" },
            { file: "week.html", label: "Lịch Tuần" },
            { file: "year.html", label: "Lịch Năm" },
            { file: "festival.html", label: "Lễ Tết" },
            { file: "dungsu.html", label: "Ngày Tốt" },
        ],
    },
    {
        id: "menhly",
        label: "Mệnh lý",
        showBar: true,
        pages: [
            { file: "bazi.html", label: "Lá Số Bát Tự" },
            { file: "tuvi.html", label: "Tử Vi Nam Phái" },
            { file: "xemtuoi.html", label: "Hợp Tuổi" },
        ],
    },
    {
        id: "phongthuy",
        label: "Phong thủy",
        showBar: true,
        pages: [
            {
                file: "phitinh.html",
                label: "Huyền Không Phi Tinh",
                match: ["phitinh.html", "phitinh-detail.html"],
            },
            { file: "battrach.html", label: "Hướng Nhà & Bát Trạch" },
        ],
    },
    {
        id: "vanhan",
        label: "Vận hạn & Lễ",
        showBar: true,
        pages: [
            { file: "saohan.html", label: "Xem Sao Hạn" },
            { file: "xongdat.html", label: "Tuổi Xông Đất" },
            { file: "vankhan.html", label: "Văn Khấn", match: ["vankhan.html", "vankhan-detail.html"] },
        ],
    },
    {
        id: "utilities",
        label: "Tiện ích",
        showBar: false,
        pages: [
            {
                file: "utilities.html",
                label: "Tiện ích",
                match: ["utilities.html", "iching-detail.html", "tarot-detail.html", "numerology-detail.html"],
            },
        ],
    },
];

window.__LPT_NAV_GROUPS = LPT_NAV_GROUPS;

const syncSidebarActiveImmediate = (rootEl = document) => {
    const file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase() || "index.html";
    let activeGroupId = "";

    for (const group of LPT_NAV_GROUPS) {
        for (const page of group.pages) {
            const matchList = (page.match || [page.file]).map((s) => s.toLowerCase());
            if (matchList.includes(file)) {
                activeGroupId = group.id;
                break;
            }
        }
        if (activeGroupId) break;
    }

    rootEl.querySelectorAll(".sidebar__link").forEach((link) => {
        const isMatch = activeGroupId ? link.dataset.navGroup === activeGroupId : link.dataset.navPage === file;
        link.classList.toggle("sidebar__link--active", isMatch);
        if (isMatch) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
};

window.__lptSyncSidebarActive = syncSidebarActiveImmediate;

/**
 * 1. Hàm tải template (chèn đồng bộ từ cache trong 0ms + khóa active Sidebar cho mọi trang kể cả #sidebar)
 */
function load(selector, path) {
    const targetEl = $(selector);
    if (!targetEl) {
        console.warn(`[load] Không tìm thấy thẻ "${selector}" trong tài liệu!`);
        return;
    }

    const isSidebarTarget =
        selector === "#sidebar-root" ||
        selector === "#sidebar" ||
        targetEl.id === "sidebar-root" ||
        targetEl.id === "sidebar" ||
        String(path || "").includes("sidebar.html");

    // Dọn khóa cache v2 cũ khi nâng cấp lên v3 (inline SVG)
    try {
        localStorage.removeItem(path);
        localStorage.removeItem(`lpt_tpl_v2:${path}`);
    } catch (e) {
        // Bỏ qua
    }

    const cacheKey = `${TEMPLATE_CACHE_PREFIX}${path}`;
    let cached = "";
    try {
        const rawCached = localStorage.getItem(cacheKey) || "";
        if (rawCached.trim() !== "" && !rawCached.includes("\uFFFD")) {
            cached = rawCached;
            targetEl.innerHTML = cached;
            if (isSidebarTarget) syncSidebarActiveImmediate(targetEl);
        } else if (rawCached) {
            localStorage.removeItem(cacheKey);
        }
    } catch (e) {
        cached = "";
    }

    fetch(path, { cache: "no-store" })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status} - Không tìm thấy file tại đường dẫn: ${path}`);
            }
            return res.arrayBuffer();
        })
        .then((buffer) => {
            const html = new TextDecoder("utf-8").decode(buffer);
            if (html.trim() === "") {
                console.warn(`[load] File "${path}" đang RỖNG (0 ký tự). Hãy kiểm tra và bấm Ctrl+S trong VS Code!`);
                return;
            }
            if (html !== cached) {
                targetEl.innerHTML = html;
                if (isSidebarTarget) syncSidebarActiveImmediate(targetEl);
                if (!html.includes("\uFFFD")) {
                    try {
                        localStorage.setItem(cacheKey, html);
                    } catch (e) {
                        // Bỏ qua
                    }
                }
                window.dispatchEvent(new Event("template-loaded"));
            } else if (!cached) {
                window.dispatchEvent(new Event("template-loaded"));
            }
        })
        .catch((err) => {
            console.error(`[load] Lỗi khi nạp "${path}":`, err.message);
        });
}

function isHidden(element) {
    if (!element) return true;
    if (window.getComputedStyle(element).display === "none") return true;

    let parent = element.parentElement;
    while (parent) {
        if (window.getComputedStyle(parent).display === "none") return true;
        parent = parent.parentElement;
    }
    return false;
}

function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, timeout);
    };
}

/**
 * 2. Đồng bộ màu thanh địa chỉ Mobile theo Theme Ngũ Hành & Dark Mode
 */
const syncBrowserThemeColor = () => {
    const rootStyle = window.getComputedStyle(document.documentElement);
    const isDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    const rawColor = (rootStyle.getPropertyValue(isDark ? "--body-bg" : "--primary-color") || "").trim();
    if (!rawColor) return;

    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", rawColor);
};

(() => {
    if (typeof MutationObserver !== "undefined") {
        const observer = new MutationObserver(() => requestAnimationFrame(syncBrowserThemeColor));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    const darkMq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (darkMq) {
        const onSchemeChange = () => requestAnimationFrame(syncBrowserThemeColor);
        if (typeof darkMq.addEventListener === "function") darkMq.addEventListener("change", onSchemeChange);
        else if (typeof darkMq.addListener === "function") darkMq.addListener(onSchemeChange);
    }

    document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(syncBrowserThemeColor));
    window.addEventListener("load", syncBrowserThemeColor);
})();

/**
 * 3. Service Worker (PWA): tự hủy & dọn sạch cache trên localhost/127.0.0.1
 */
(() => {
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/i.test(window.location.protocol)) return;

    const isLocalDev = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(window.location.hostname);
    if (isLocalDev) {
        navigator.serviceWorker
            .getRegistrations()
            .then((regs) => Promise.all(regs.map((r) => r.unregister())))
            .catch(() => {});
        if ("caches" in window) {
            caches
                .keys()
                .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
                .catch(() => {});
        }
        return;
    }

    window.addEventListener("load", () => {
        if (window.__lptSwRegistered) return;
        window.__lptSwRegistered = true;
        navigator.serviceWorker.register("./sw.js").catch((err) => {
            console.warn("[PWA] Không thể đăng ký sw.js:", err?.message || err);
        });
    });
})();

/**
 * 4. SHARED UI BRIDGE (window.BentoUI)
 *    - Toàn bộ Modal Chia sẻ (.bento-share-modal) & Sliding Pill chuẩn đặt tập trung tại assets/js/bento-ui.js
 *    - Giữ tương thích nhẹ cho [data-sliding-tabs] / renderGenderControl và tự nạp lười bento-ui.js
 *      khi trang (như index.html) bấm chia sẻ mà chưa gắn sẵn thẻ <script src="./assets/js/bento-ui.js">
 */
(() => {
    const slidingInstances = new WeakMap();
    let bentoUiLoadPromise = null;

    const copyTextSafe = async (text) => {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (err) {
                // Fallback textarea bên dưới
            }
        }
        try {
            const temp = document.createElement("textarea");
            temp.value = text;
            temp.setAttribute("readonly", "");
            temp.style.position = "fixed";
            temp.style.opacity = "0";
            document.body.appendChild(temp);
            temp.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(temp);
            return ok;
        } catch (err) {
            return false;
        }
    };

    const esc = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const ensureBentoUiLoaded = () => {
        if (window.__lptBentoUiReady) return Promise.resolve(true);
        if (bentoUiLoadPromise) return bentoUiLoadPromise;

        bentoUiLoadPromise = new Promise((resolve) => {
            const existing = document.querySelector('script[src*="bento-ui.js"]');
            if (existing) {
                if (window.__lptBentoUiReady) return resolve(true);
                existing.addEventListener("load", () => resolve(true), { once: true });
                existing.addEventListener("error", () => resolve(false), { once: true });
                return;
            }
            const s = document.createElement("script");
            s.src = "./assets/js/bento-ui.js";
            s.onload = () => resolve(true);
            s.onerror = () => resolve(false);
            document.head.appendChild(s);
        });
        return bentoUiLoadPromise;
    };

    const attachSlidingPill = (container, options = {}) => {
        if (!container || !(container instanceof HTMLElement)) return null;
        if (slidingInstances.has(container)) {
            const inst = slidingInstances.get(container);
            inst.update(false);
            return inst;
        }

        const itemSelector =
            options.itemSelector || container.dataset.slidingItem || ":scope > button, :scope > a, :scope > li > a";
        const activeSelector =
            options.activeSelector ||
            ".is-active, [aria-selected='true'], [aria-pressed='true'], [aria-current='page']";

        container.classList.add("bento-slide-track");
        if (options.variant === "pill" || container.dataset.slidingVariant === "pill") {
            container.classList.add("bento-slide-track--pill");
        }

        let pill = container.querySelector(":scope > .bento-slide-pill");
        if (!pill) {
            pill = document.createElement("span");
            pill.className = "bento-slide-pill is-no-anim";
            pill.setAttribute("aria-hidden", "true");
            container.prepend(pill);
        }

        let hasPositionedOnce = false;
        let rafId = null;

        const findActiveEl = () => {
            const items = Array.from(container.querySelectorAll(itemSelector));
            return (
                items.find((el) => el.matches(activeSelector) && !el.hidden && el.offsetWidth > 0) ||
                items.find((el) => el.classList.contains("is-active") && el.offsetWidth > 0) ||
                null
            );
        };

        const positionTo = (targetEl, { animate = true } = {}) => {
            if (!targetEl || targetEl.offsetWidth === 0 || targetEl.offsetHeight === 0) {
                pill.style.opacity = "0";
                return;
            }

            let left = 0;
            let top = 0;
            let node = targetEl;
            while (node && node !== container && node instanceof HTMLElement) {
                left += node.offsetLeft;
                top += node.offsetTop;
                node = node.offsetParent;
            }

            if (node !== container) {
                const cRect = container.getBoundingClientRect();
                const tRect = targetEl.getBoundingClientRect();
                left = tRect.left - cRect.left + container.scrollLeft;
                top = tRect.top - cRect.top + container.scrollTop;
            }

            const width = targetEl.offsetWidth;
            const height = targetEl.offsetHeight;
            const targetRadius = window.getComputedStyle(targetEl).borderRadius;

            const shouldAnimate = animate && hasPositionedOnce;
            pill.classList.toggle("is-no-anim", !shouldAnimate);
            if (targetRadius && targetRadius !== "0px") {
                pill.style.borderRadius = targetRadius;
            }
            pill.style.width = `${width}px`;
            pill.style.height = `${height}px`;
            pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
            pill.style.opacity = "1";

            if (!shouldAnimate) {
                void pill.offsetWidth;
                pill.classList.remove("is-no-anim");
            }
            hasPositionedOnce = true;
        };

        const update = (animate = true) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                rafId = null;
                positionTo(findActiveEl(), { animate });
            });
        };

        const mo = new MutationObserver(() => update(true));
        mo.observe(container, {
            subtree: true,
            attributes: true,
            attributeFilter: ["class", "aria-selected", "aria-pressed", "aria-current"],
            childList: true,
        });

        if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => update(false));
            ro.observe(container);
        } else {
            window.addEventListener("resize", () => update(false));
        }

        update(false);
        if (document.fonts && typeof document.fonts.ready?.then === "function") {
            document.fonts.ready.then(() => update(false));
        }

        const api = { update, positionTo, pill };
        slidingInstances.set(container, api);
        return api;
    };

    const scanSlidingTracks = (root = document) => {
        root.querySelectorAll("[data-sliding-tabs]").forEach((el) => attachSlidingPill(el));
    };

    const openShareModalProxy = (payload = {}) => {
        ensureBentoUiLoaded().then((ok) => {
            if (ok && window.__lptBentoUiReady && typeof window.BentoUI?.openShareModal === "function") {
                window.BentoUI.openShareModal(payload);
            } else {
                copyTextSafe(payload.url || window.location.href);
            }
        });
    };

    const closeShareModalProxy = (opts) => {
        if (window.__lptBentoUiReady && typeof window.BentoUI?.closeShareModal === "function") {
            window.BentoUI.closeShareModal(opts);
        }
    };

    const renderGenderControl = ({
        dataAttr = "data-gender",
        active = "male",
        maleLabel = "Nam mạng",
        femaleLabel = "Nữ mạng",
        ariaLabel = "Chọn giới tính",
    } = {}) => `
        <div class="bento-gender-seg" data-sliding-tabs role="group" aria-label="${esc(ariaLabel)}">
            <button type="button" class="bento-gender-seg__btn ${active !== "female" ? "is-active" : ""}" ${dataAttr}="male" aria-pressed="${active !== "female"}">
                <i class="bento-ico bento-ico--male" aria-hidden="true"></i>
                <span>${esc(maleLabel)}</span>
            </button>
            <button type="button" class="bento-gender-seg__btn ${active === "female" ? "is-active" : ""}" ${dataAttr}="female" aria-pressed="${active === "female"}">
                <i class="bento-ico bento-ico--female" aria-hidden="true"></i>
                <span>${esc(femaleLabel)}</span>
            </button>
        </div>
    `;

    document.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-bento-share]");
        if (!trigger) return;
        e.preventDefault();
        window.BentoUI.openShareModal({
            badge: trigger.dataset.shareBadge || "Chia sẻ nhanh",
            title: trigger.dataset.shareTitle || document.title,
            text: trigger.dataset.shareText || document.title,
            url: trigger.dataset.shareUrl || window.location.href,
        });
    });

    document.addEventListener("DOMContentLoaded", () => scanSlidingTracks(document));
    window.addEventListener("template-loaded", () => scanSlidingTracks(document));

    window.BentoUI = {
        ...(window.BentoUI || {}),
        attachSlidingPill,
        scanSlidingTracks,
        openShareModal: openShareModalProxy,
        closeShareModal: closeShareModalProxy,
        copyTextSafe,
        renderGenderControl,
    };
})();

/**
 * 5. Các tiện ích DOM cũ giữ nguyên tương thích
 */
const calArrowPos = debounce(() => {
    if (isHidden($(".js-dropdown-list"))) return;

    const items = $$(".js-dropdown-list > li");
    items.forEach((item) => {
        const arrowPos = item.offsetLeft + item.offsetWidth / 2;
        item.style.setProperty("--arrow-left-pos", `${arrowPos}px`);
    });
});

function handleActiveMenu() {
    const dropdowns = $$(".js-dropdown");
    const menus = $$(".js-menu-list");
    const activeClass = "menu-column__item--active";

    const removeActive = (menu) => {
        menu.querySelector(`.${activeClass}`)?.classList.remove(activeClass);
    };

    const init = () => {
        menus.forEach((menu) => {
            const items = menu.children;
            if (!items.length) return;

            removeActive(menu);
            if (window.innerWidth > 991) items[0].classList.add(activeClass);

            Array.from(items).forEach((item) => {
                item.onmouseenter = () => {
                    if (window.innerWidth <= 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                };
                item.onclick = () => {
                    if (window.innerWidth > 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                    item.scrollIntoView();
                };
            });
        });
    };

    init();

    dropdowns.forEach((dropdown) => {
        dropdown.onmouseleave = () => init();
    });
}

function initJsToggle() {
    $$(".js-toggle").forEach((button) => {
        const target = button.dataset.toggleTarget || button.getAttribute("toggle-target");
        if (!target) return;

        button.onclick = (e) => {
            e.preventDefault();
            const targetEl = $(target);
            if (!targetEl) return;

            const isHiddenState = targetEl.classList.contains("hide");
            requestAnimationFrame(() => {
                targetEl.classList.toggle("hide", !isHiddenState);
                targetEl.classList.toggle("show", isHiddenState);
                button.setAttribute("aria-expanded", String(isHiddenState));
            });
        };
    });
}

const initLegacyHelpers = () => {
    calArrowPos();
    handleActiveMenu();
    initJsToggle();

    $$(".js-dropdown-list > li > a").forEach((link) => {
        link.onclick = () => {
            if (window.innerWidth > 991) return;
            const item = link.closest("li");
            item.classList.toggle("navbar__item--active");
        };
    });
};

window.addEventListener("resize", calArrowPos);
document.addEventListener("DOMContentLoaded", initLegacyHelpers);
window.addEventListener("template-loaded", initLegacyHelpers);

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    window.__deferredPwaPrompt = e;
});
