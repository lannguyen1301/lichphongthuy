// assets/js/sidebar.js
// Sidebar 6 trụ cột cố định + Thanh chuyển nhóm ngang (.pillar-nav) tự động cho toàn bộ trang độc lập:
// - Nhóm Lịch: Ngày, Giờ, Tuần, Năm, Lễ Tết, Ngày Tốt (dungsu.html)
// - Nhóm Mệnh lý: Bát Tự, Tử Vi
// - Nhóm Phong thủy: Huyền Không Phi Tinh, Hướng Nhà & Bát Trạch (battrach.html)
// - Nhóm Vận hạn & Lễ: Xem Sao Hạn, Tuổi Xông Đất (xongdat.html), Văn Khấn (vankhan.html)
(() => {
    let isSidebarGlobalBound = false;
    let layoutRafId = null;

    const NAV_GROUPS = [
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
                // { file: "xemtuoi.html", label: "Hợp Tuổi" },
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

    const getCurrentFile = () => {
        const raw = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        return raw || "index.html";
    };

    const resolveCurrentGroup = (file) => {
        for (const group of NAV_GROUPS) {
            for (const page of group.pages) {
                const matchList = (page.match || [page.file]).map((s) => s.toLowerCase());
                if (matchList.includes(file)) {
                    return { group, activePage: page };
                }
            }
        }
        return null;
    };

    const applyFallbackLock = (locked) => {
        if (typeof window.syncUiOverlayLock === "function") {
            window.syncUiOverlayLock();
            return;
        }
        document.documentElement.classList.toggle("is-mobile-overlay-open", locked);
    };

    const toggleSidebar = (forceClose = false, { restoreFocus = false } = {}) => {
        const sidebar = document.getElementById("calendar-sidebar");
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");
        if (!sidebar || !burgerBtn || !backdrop) return;

        const isOpen = sidebar.classList.contains("is-open");
        const nextState = forceClose ? false : !isOpen;
        if (nextState === isOpen) return;

        if (nextState) {
            window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "sidebar" } }));
        }

        sidebar.classList.toggle("is-open", nextState);
        burgerBtn.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burgerBtn.setAttribute("aria-expanded", String(nextState));

        applyFallbackLock(nextState);

        if (!nextState && restoreFocus) {
            burgerBtn.focus();
        }
    };

    const syncDesktopSidebarAndRails = () => {
        const root = document.documentElement;
        const vw = window.innerWidth;

        if (vw < 768) {
            root.classList.remove("has-sidebar-inset");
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

        root.classList.remove("has-sidebar-inset");
        const rect = refContainer.getBoundingClientRect();
        const sidebarEl = document.getElementById("calendar-sidebar");
        const sidebarWidth = sidebarEl ? Math.round(sidebarEl.getBoundingClientRect().width) || 56 : 56;
        const gapToMain = 14;

        const needsInset = rect.left < sidebarWidth + gapToMain + 12;
        root.classList.toggle("has-sidebar-inset", needsInset);

        const sidebarLeft = needsInset ? 12 : Math.round(rect.left - sidebarWidth - gapToMain);
        root.style.setProperty("--sidebar-left", `${sidebarLeft}px`);

        const adWidth = vw >= 1840 ? 164 : 148;
        const adGap = 16;

        const leftAdPos = sidebarLeft - adWidth - adGap;
        const canFitLeftAd = !needsInset && leftAdPos >= 12;
        root.dataset.adLeftFit = String(canFitLeftAd);
        if (canFitLeftAd) {
            root.style.setProperty("--ad-left-pos", `${leftAdPos}px`);
        }

        const updatedRect = needsInset ? refContainer.getBoundingClientRect() : rect;
        const rightAdPos = Math.round(updatedRect.right + adGap);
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
        const currentFile = getCurrentFile();
        const resolved = resolveCurrentGroup(currentFile);
        const activeGroupId = resolved?.group?.id || "";

        document.querySelectorAll(".sidebar__link").forEach((link) => {
            const isMatch = activeGroupId
                ? link.dataset.navGroup === activeGroupId
                : link.dataset.navPage === currentFile;
            link.classList.toggle("sidebar__link--active", isMatch);
            if (isMatch) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    };

    const mountPillarSubnav = () => {
        if (document.getElementById("pillar-subnav")) return;
        const resolved = resolveCurrentGroup(getCurrentFile());
        if (!resolved || !resolved.group.showBar || resolved.group.pages.length < 2) return;

        const host = document.querySelector("main .container") || document.querySelector("main");
        if (!host) return;

        const nav = document.createElement("nav");
        nav.id = "pillar-subnav";
        nav.className = "pillar-nav";
        nav.setAttribute("aria-label", `Điều hướng nhóm ${resolved.group.label}`);

        const itemsHtml = resolved.group.pages
            .map((p) => {
                const isAct = p.file === resolved.activePage.file;
                return `
                    <li>
                        <a
                            href="./${p.file}"
                            class="pillar-nav__link ${isAct ? "is-active" : ""}"
                            ${isAct ? 'aria-current="page"' : ""}
                        >${p.label}</a>
                    </li>
                `;
            })
            .join("");

        nav.innerHTML = `
            <span class="pillar-nav__group-label">${resolved.group.label}</span>
            <ul class="pillar-nav__list">${itemsHtml}</ul>
        `;

        host.prepend(nav);

        const activeEl = nav.querySelector(".pillar-nav__link.is-active");
        if (activeEl && window.innerWidth < 768) {
            activeEl.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
        }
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
        mountPillarSubnav();
        bindSidebarMobileTools();
        syncSidebarMobileState();
        scheduleLayoutSync();
    };

    if (!isSidebarGlobalBound) {
        isSidebarGlobalBound = true;

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "sidebar") {
                toggleSidebar(true);
            }
        });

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
