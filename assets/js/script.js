const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const TEMPLATE_CACHE_PREFIX = "lpt_tpl_v2:";

/**
 * Hàm tải template (luôn fetch bản mới ưu tiên mạng, tự dọn cache cũ lỗi UTF-8)
 *
 * Cách dùng:
 * <div id="parent"></div>
 * <script>
 *  load("#parent", "./path-to-template.html");
 * </script>
 */
function load(selector, path) {
    const targetEl = $(selector);
    if (!targetEl) {
        console.warn(`[load] Không tìm thấy thẻ "${selector}" trong tài liệu!`);
        return;
    }

    // Dọn dẹp khóa cache cũ (không có prefix) từng gây lỗi cụt nội dung Footer
    try {
        if (localStorage.getItem(path) !== null) {
            localStorage.removeItem(path);
        }
    } catch (e) {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }

    const cacheKey = `${TEMPLATE_CACHE_PREFIX}${path}`;
    let cached = "";
    try {
        const rawCached = localStorage.getItem(cacheKey) || "";
        if (rawCached.trim() !== "" && !rawCached.includes("\uFFFD")) {
            cached = rawCached;
            targetEl.innerHTML = cached;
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
            if (html.includes("\uFFFD")) {
                console.warn(
                    `[load] Phát hiện ký tự lỗi mã hóa UTF-8 trong "${path}" (${buffer.byteLength} bytes). Hãy kiểm tra encoding UTF-8 của file hoặc server local.`,
                );
            }
            if (html !== cached) {
                targetEl.innerHTML = html;
                if (!html.includes("\uFFFD")) {
                    try {
                        localStorage.setItem(cacheKey, html);
                    } catch (e) {
                        // Bỏ qua nếu bộ nhớ đầy
                    }
                }
            }
        })
        .catch((err) => {
            console.error(`[load] Lỗi khi nạp "${path}":`, err.message);
        })
        .finally(() => {
            window.dispatchEvent(new Event("template-loaded"));
        });
}

/**
 * Hàm kiểm tra một phần tử có bị ẩn bởi display: none không
 */
function isHidden(element) {
    if (!element) return true;

    if (window.getComputedStyle(element).display === "none") {
        return true;
    }

    let parent = element.parentElement;
    while (parent) {
        if (window.getComputedStyle(parent).display === "none") {
            return true;
        }
        parent = parent.parentElement;
    }

    return false;
}

/**
 * Hàm buộc một hành động phải đợi sau một khoảng thời gian mới được thực thi
 */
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
 * Đồng bộ thẻ <meta name="theme-color"> trên thanh địa chỉ Mobile theo 5 Theme Ngũ Hành & Dark Mode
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
 * Đăng ký Service Worker (PWA) an toàn trên toàn bộ trang
 */
window.addEventListener("load", () => {
    if (window.__lptSwRegistered) return;
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/i.test(window.location.protocol)) return;

    window.__lptSwRegistered = true;
    navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("[PWA] Không thể đăng ký sw.js:", err?.message || err);
    });
});

/**
 * Hàm tính toán vị trí arrow cho dropdown
 */
const calArrowPos = debounce(() => {
    if (isHidden($(".js-dropdown-list"))) return;

    const items = $$(".js-dropdown-list > li");

    items.forEach((item) => {
        const arrowPos = item.offsetLeft + item.offsetWidth / 2;
        item.style.setProperty("--arrow-left-pos", `${arrowPos}px`);
    });
});

window.addEventListener("resize", calArrowPos);
window.addEventListener("template-loaded", calArrowPos);

/**
 * Giữ active menu khi hover
 */
window.addEventListener("template-loaded", handleActiveMenu);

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

/**
 * JS toggle
 */
window.addEventListener("template-loaded", initJsToggle);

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

window.addEventListener("template-loaded", () => {
    const links = $$(".js-dropdown-list > li > a");

    links.forEach((link) => {
        link.onclick = () => {
            if (window.innerWidth > 991) return;
            const item = link.closest("li");
            item.classList.toggle("navbar__item--active");
        };
    });
});

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    window.__deferredPwaPrompt = e;
});
