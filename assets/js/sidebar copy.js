// assets/js/sidebar.js
// Chuyên trách Sidebar: Mobile Drawer, Khóa cuộn, Đồng bộ Active Link,
// Tự định vị Sidebar bám sát khung main & đẩy Ad Rail trái ra ngoài cùng trên Desktop,
// Đồng bộ cụm tiện ích nhanh (Đổi Âm/Dương, 5 Theme Ngũ Hành, Ngôn ngữ) trong Mobile Drawer
(() => {
    let isSidebarGlobalBound = false;
    let layoutRafId = null;

    const toggleSidebar = (forceClose = false, { restoreFocus = false } = {}) => {
        const sidebar = document.getElementById("calendar-sidebar");
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");
        if (!sidebar || !burgerBtn || !backdrop) return;

        const isOpen = sidebar.classList.contains("is-open");
        const nextState = forceClose ? false : !isOpen;
        if (nextState === isOpen) return;

        sidebar.classList.toggle("is-open", nextState);
        burgerBtn.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burgerBtn.setAttribute("aria-expanded", String(nextState));

        document.body.style.overflow = nextState ? "hidden" : "";

        if (!nextState && restoreFocus) {
            burgerBtn.focus();
        }
    };

    const syncDesktopSidebarAndRails = () => {
        const root = document.documentElement;
        const vw = window.innerWidth;

        if (vw < 768) {
            root.style.removeProperty("--sidebar-left");
            root.style.removeProperty("--ad-left-pos");
            root.style.removeProperty("--ad-right-pos");
            root.dataset.adLeftFit = "false";
            root.dataset.adRightFit = "false";
            return;
        }

        const refContainer =
            document.querySelector(".header__container") ||
            document.querySelector("main .container") ||
            document.querySelector(".container");

        if (!refContainer) return;

        const rect = refContainer.getBoundingClientRect();
        const sidebarEl = document.getElementById("calendar-sidebar");
        const sidebarWidth = sidebarEl ? Math.round(sidebarEl.getBoundingClientRect().width) || 64 : 64;
        const gapToMain = 16;

        // Sidebar luôn bám sát mép trái khung main (cách đúng 16px, không tràn khỏi mép trái màn hình)
        const sidebarLeft = Math.max(12, Math.round(rect.left - sidebarWidth - gapToMain));
        root.style.setProperty("--sidebar-left", `${sidebarLeft}px`);

        const adWidth = vw >= 1840 ? 164 : 148;
        const adGap = 16;

        // Ad Rail trái nằm NGOÀI cùng bên trái Sidebar, chỉ hiện khi đủ không gian thực tế
        const leftAdPos = sidebarLeft - adWidth - adGap;
        const canFitLeftAd = leftAdPos >= 12;
        root.dataset.adLeftFit = String(canFitLeftAd);
        if (canFitLeftAd) {
            root.style.setProperty("--ad-left-pos", `${leftAdPos}px`);
        }

        // Ad Rail phải bám sát mép phải khung main, chỉ hiện khi đủ không gian bên phải
        const rightAdPos = Math.round(rect.right + adGap);
        const canFitRightAd = rightAdPos + adWidth <= vw - 12;
        root.dataset.adRightFit = String(canFitRightAd);
        if (canFitRightAd) {
            root.style.setProperty("--ad-right-pos", `${rightAdPos}px`);
        }
    };

    const scheduleLayoutSync = () => {
        if (layoutRafId) cancelAnimationFrame(layoutRafId);
        layoutRafId = requestAnimationFrame(() => {
            layoutRafId = null;
            syncDesktopSidebarAndRails();
        });
    };

    const syncActiveSidebarLink = () => {
        const rawPage = window.location.pathname.split("/").pop() || "index.html";
        let targetNavPage = rawPage;
        if (rawPage === "detail.html") {
            targetNavPage = "index.html";
        } else if (
            rawPage === "iching-detail.html" ||
            rawPage === "tarot-detail.html" ||
            rawPage === "numerology-detail.html"
        ) {
            targetNavPage = "utilities.html";
        }

        document.querySelectorAll(".sidebar__link[data-nav-page]").forEach((link) => {
            const isMatch = link.dataset.navPage === targetNavPage;
            link.classList.toggle("sidebar__link--active", isMatch);
            if (isMatch) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    };

    const syncSidebarMobileState = () => {
        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        document.querySelectorAll("[data-sidebar-theme]").forEach((btn) => {
            const isMatch = btn.dataset.sidebarTheme === activeTheme;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });

        const activeLang = (document.documentElement.lang || "vi").toLowerCase().slice(0, 2);
        document.querySelectorAll("[data-sidebar-lang]").forEach((btn) => {
            const isMatch = btn.dataset.sidebarLang === activeLang;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const bindSidebarMobileTools = () => {
        const sidebar = document.getElementById("calendar-sidebar");
        if (!sidebar || sidebar.dataset.mobileToolsBound === "true") return;
        sidebar.dataset.mobileToolsBound = "true";

        sidebar.addEventListener("click", (e) => {
            const converterBtn = e.target.closest('[data-sidebar-action="open-converter"]');
            if (converterBtn) {
                toggleSidebar(true);
                if (typeof window.openConverterModal === "function") {
                    window.openConverterModal(true);
                } else {
                    document.getElementById("widget-trigger-btn")?.click();
                }
                return;
            }

            const themeBtn = e.target.closest("[data-sidebar-theme]");
            if (themeBtn) {
                const chosen = themeBtn.dataset.sidebarTheme;
                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(chosen);
                } else {
                    document.documentElement.setAttribute("data-theme", chosen);
                }
                syncSidebarMobileState();
                return;
            }

            const langBtn = e.target.closest("[data-sidebar-lang]");
            if (langBtn) {
                const code = langBtn.dataset.sidebarLang || "vi";
                const headerLangLink = document.querySelector(`.header__lang-link[data-lang="${code}"]`);
                if (headerLangLink) {
                    headerLangLink.click();
                } else {
                    document.documentElement.lang = code;
                    window.dispatchEvent(new CustomEvent("lang-changed", { detail: { lang: code } }));
                }
                syncSidebarMobileState();
            }
        });
    };

    const initSidebar = () => {
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");

        if (burgerBtn) burgerBtn.onclick = () => toggleSidebar();
        if (backdrop) backdrop.onclick = () => toggleSidebar(true);

        syncActiveSidebarLink();
        bindSidebarMobileTools();
        syncSidebarMobileState();
        scheduleLayoutSync();
    };

    if (!isSidebarGlobalBound) {
        isSidebarGlobalBound = true;

        window.addEventListener("resize", () => {
            const sidebar = document.getElementById("calendar-sidebar");
            if (window.innerWidth >= 768 && sidebar?.classList.contains("is-open")) {
                toggleSidebar(true);
            }
            scheduleLayoutSync();
        });

        window.addEventListener("theme-changed", syncSidebarMobileState);
        window.addEventListener("lang-changed", syncSidebarMobileState);

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") toggleSidebar(true, { restoreFocus: true });
        });
    }

    document.addEventListener("DOMContentLoaded", initSidebar);
    window.addEventListener("template-loaded", initSidebar);
})();