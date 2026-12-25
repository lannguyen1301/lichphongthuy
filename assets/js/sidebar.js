// assets/js/sidebar.js
// Đợt 1: Sidebar 6 trụ cột 0ms chống nháy/nhảy ngang (fix dứt điểm utilities.html)
// + Sliding Pill mượt cho .pillar-nav + Prefetch link cùng nhóm + Chặn reload khi bấm lại trang hiện tại
(() => {
    const LAYOUT_CACHE_KEY = "lpt_sidebar_layout_v1";
    const LAYOUT_PAGE_CACHE_KEY = "lpt_sidebar_layout_pages_v2";
    const PILL_HANDOFF_KEY = "lpt_pillar_pill_handoff_v1";

    let isSidebarGlobalBound = false;
    let layoutRafId = null;
    let sidebarObserver = null;
    let isReadyScheduled = false;
    const prefetchedUrls = new Set();

    const ensurePhongThuyExtensions = (groups) => {
        if (!Array.isArray(groups)) return groups;
        const pt = groups.find((g) => g && g.id === "phongthuy");
        if (pt && Array.isArray(pt.pages)) {
            const hasPage = (file) => pt.pages.some((p) => String(p.file || "").toLowerCase() === file);
            if (!hasPage("kymon.html")) {
                pt.pages.push({ file: "kymon.html", label: "Kỳ Môn Độn Giáp" });
            }
            if (!hasPage("tra-cuu-phong-thuy-sim.html")) {
                pt.pages.push({ file: "tra-cuu-phong-thuy-sim.html", label: "Phong Thủy SIM" });
            }
        }
        return groups;
    };

    const getNavGroups = () =>
        ensurePhongThuyExtensions(
            window.__LPT_NAV_GROUPS || [
                {
                    id: "home",
                    label: "Trang chủ",
                    showBar: false,
                    pages: [{ file: "index.html", label: "Tổng quan", match: ["index.html", "detail.html", "legal.html", ""] }],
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
                        { file: "kymon.html", label: "Kỳ Môn Độn Giáp" },
                        { file: "tra-cuu-phong-thuy-sim.html", label: "Phong Thủy SIM" },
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
            ],
        );

    const getCurrentFile = () => {
        const raw = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        return raw || "index.html";
    };

    const resolveCurrentGroup = (file) => {
        for (const group of getNavGroups()) {
            for (const page of group.pages) {
                const matchList = (page.match || [page.file]).map((s) => s.toLowerCase());
                if (matchList.includes(file)) {
                    return { group, activePage: page };
                }
            }
        }
        return null;
    };

    // ==================== 1. KHÔI PHỤC TỌA ĐỘ TỨC THÌ (0MS CHỐNG NHÁY / NHẢY NGANG) ====================
    const applyLayoutValues = (data) => {
        const root = document.documentElement;
        if (!data || typeof data !== "object") return false;
        if (window.innerWidth < 768) return false;
        if (Math.abs((data.vw || 0) - window.innerWidth) > 24) return false;

        root.classList.toggle("has-sidebar-inset", Boolean(data.needsInset));
        if (Number.isFinite(data.sidebarLeft)) {
            root.style.setProperty("--sidebar-left", `${Math.max(12, Math.round(data.sidebarLeft))}px`);
        }
        root.dataset.adLeftFit = String(Boolean(data.canFitLeftAd));
        if (data.canFitLeftAd && Number.isFinite(data.leftAdPos)) {
            root.style.setProperty("--ad-left-pos", `${Math.round(data.leftAdPos)}px`);
        }
        root.dataset.adRightFit = String(Boolean(data.canFitRightAd));
        if (data.canFitRightAd && Number.isFinite(data.rightAdPos)) {
            root.style.setProperty("--ad-right-pos", `${Math.round(data.rightAdPos)}px`);
        }
        return true;
    };

    const restoreCachedLayoutImmediate = () => {
        if (window.innerWidth < 768) return false;
        const pageKey = getCurrentFile();
        try {
            const perPageRaw = sessionStorage.getItem(LAYOUT_PAGE_CACHE_KEY);
            if (perPageRaw) {
                const map = JSON.parse(perPageRaw);
                if (map && map[pageKey] && applyLayoutValues(map[pageKey])) {
                    return true;
                }
            }
            const legacyRaw = sessionStorage.getItem(LAYOUT_CACHE_KEY);
            if (legacyRaw) {
                const legacy = JSON.parse(legacyRaw);
                if (legacy && applyLayoutValues(legacy)) {
                    return true;
                }
            }
        } catch (err) {
            // Bỏ qua lỗi Storage
        }
        return false;
    };

    const markSidebarReady = () => {
        const root = document.documentElement;
        root.classList.remove("is-sidebar-booting");
        if (isReadyScheduled) return;
        isReadyScheduled = true;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                root.classList.add("is-sidebar-ready");
            });
        });
    };

    // Chạy ngay lúc parse script (trước DOMContentLoaded) để giữ ổn định từ frame 0
    const hadCachedLayout = restoreCachedLayoutImmediate();
    if (!hadCachedLayout && window.innerWidth >= 768) {
        document.documentElement.classList.add("is-sidebar-booting");
    }

    // ==================== 2. ĐO ĐẠC AN TOÀN (KHÔNG BAO GIỜ ĐẨY SIDEBAR VÀO TRONG BODY) ====================
    const collectLayoutContainers = () => {
        const selectors = [
            "main > .container",
            ".header > .container",
            ".header__container",
            "main .container",
            ".footer > .container",
        ];
        const found = [];
        const seen = new Set();

        for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (!el || seen.has(el)) continue;
            const style = window.getComputedStyle(el);
            if (style.display === "none" || style.visibility === "hidden") continue;
            const rect = el.getBoundingClientRect();
            if (rect.width < 320) continue;
            seen.add(el);
            found.push({ el, style, rect });
        }
        return found;
    };

    const estimateNaturalWidth = (entry, vw, insetPx) => {
        const rawMaxW = String(entry.style.maxWidth || "").trim();
        const isPxMaxW = /^\d+(?:\.\d+)?px$/i.test(rawMaxW);
        if (isPxMaxW) {
            const maxW = parseFloat(rawMaxW);
            if (Number.isFinite(maxW) && maxW > 320) {
                return Math.min(maxW, vw);
            }
        }
        if (/%$/i.test(rawMaxW)) {
            const pct = parseFloat(rawMaxW);
            if (Number.isFinite(pct) && pct > 0) {
                return Math.min((vw * pct) / 100, vw);
            }
        }
        // Fallback: dùng kích thước thực đã cộng lại inset nếu đang bật padding-left
        return Math.min(Math.round(entry.rect.width) + insetPx, vw);
    };

    const syncDesktopSidebarAndRails = () => {
        const root = document.documentElement;
        const vw = window.innerWidth;

        if (vw < 768) {
            root.classList.remove("has-sidebar-inset", "is-sidebar-booting");
            root.style.removeProperty("--sidebar-left");
            root.style.removeProperty("--ad-left-pos");
            root.style.removeProperty("--ad-right-pos");
            root.dataset.adLeftFit = "false";
            root.dataset.adRightFit = "false";
            markSidebarReady();
            return;
        }

        const containers = collectLayoutContainers();
        if (!containers.length) {
            markSidebarReady();
            return;
        }

        const sidebarEl = document.getElementById("calendar-sidebar");
        const sidebarWidth = sidebarEl ? Math.round(sidebarEl.getBoundingClientRect().width) || 56 : 56;
        const gapToMain = 14;
        const hasInsetNow = root.classList.contains("has-sidebar-inset");
        const insetPx = hasInsetNow ? 74 : 0; // Khớp padding-left: 7.4rem trong _sidebar.scss

        // Lấy container rộng nhất giữa Header & Main để sidebar KHÔNG BAO GIỜ nhảy ngang vào trong body (fix utilities.html)
        let widestNaturalW = 0;
        let primaryEntry = containers[0];
        for (const item of containers) {
            const w = estimateNaturalWidth(item, vw, insetPx);
            if (w > widestNaturalW) {
                widestNaturalW = w;
                primaryEntry = item;
            }
        }

        const naturalLeft = Math.max(0, (vw - widestNaturalW) / 2);
        let needsInset = naturalLeft < sidebarWidth + gapToMain + 12;

        if (root.classList.contains("has-sidebar-inset") !== needsInset) {
            root.classList.toggle("has-sidebar-inset", needsInset);
        }

        // Đo lại tọa độ thật của TẤT CẢ container chính và kẹp sidebar ở mép ngoài cùng bên trái
        const freshLefts = [];
        const freshRights = [];
        for (const item of containers) {
            const r = item.el.getBoundingClientRect();
            if (r.width >= 320) {
                freshLefts.push(r.left);
                freshRights.push(r.right);
            }
        }

        const minContainerLeft = freshLefts.length ? Math.min(...freshLefts) : primaryEntry.el.getBoundingClientRect().left;
        const maxContainerRight = freshRights.length ? Math.max(...freshRights) : primaryEntry.el.getBoundingClientRect().right;

        let sidebarLeft = needsInset ? 12 : Math.round(naturalLeft - sidebarWidth - gapToMain);

        if (!needsInset) {
            const maxSafeLeft = Math.round(minContainerLeft - sidebarWidth - gapToMain);
            if (maxSafeLeft < 12) {
                needsInset = true;
                root.classList.add("has-sidebar-inset");
                sidebarLeft = 12;
            } else {
                sidebarLeft = Math.min(sidebarLeft, maxSafeLeft);
            }
        }

        sidebarLeft = Math.max(12, sidebarLeft);
        root.style.setProperty("--sidebar-left", `${sidebarLeft}px`);

        const adWidth = vw >= 1840 ? 164 : 148;
        const adGap = 16;

        const leftAdPos = sidebarLeft - adWidth - adGap;
        const canFitLeftAd = !needsInset && leftAdPos >= 12;
        root.dataset.adLeftFit = String(canFitLeftAd);
        if (canFitLeftAd) {
            root.style.setProperty("--ad-left-pos", `${leftAdPos}px`);
        }

        const rightAdPos = Math.round(maxContainerRight + adGap);
        const canFitRightAd = rightAdPos + adWidth <= vw - 12;
        root.dataset.adRightFit = String(canFitRightAd);
        if (canFitRightAd) {
            root.style.setProperty("--ad-right-pos", `${rightAdPos}px`);
        }

        const payload = {
            vw,
            needsInset,
            sidebarLeft,
            canFitLeftAd,
            leftAdPos,
            canFitRightAd,
            rightAdPos,
        };

        try {
            const pageKey = getCurrentFile();
            const map = JSON.parse(sessionStorage.getItem(LAYOUT_PAGE_CACHE_KEY) || "{}");
            map[pageKey] = payload;
            sessionStorage.setItem(LAYOUT_PAGE_CACHE_KEY, JSON.stringify(map));
            sessionStorage.setItem(LAYOUT_CACHE_KEY, JSON.stringify(payload));
        } catch (err) {
            // Bỏ qua
        }

        markSidebarReady();
    };

    const scheduleLayoutSync = () => {
        if (layoutRafId) cancelAnimationFrame(layoutRafId);
        layoutRafId = requestAnimationFrame(() => {
            layoutRafId = null;
            syncDesktopSidebarAndRails();
        });
    };

    // ==================== 3. ĐỒNG BỘ ACTIVE LINK & PREFETCH MƯỢT ====================
    const prefetchPageUrl = (href) => {
        if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;
        let url;
        try {
            url = new URL(href, window.location.href);
        } catch {
            return;
        }
        if (url.origin !== window.location.origin) return;
        const key = url.pathname + url.search;
        if (prefetchedUrls.has(key) || url.pathname === window.location.pathname) return;
        prefetchedUrls.add(key);

        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "document";
        link.href = url.href;
        document.head.appendChild(link);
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

    const syncActiveSidebarLink = () => {
        const currentFile = getCurrentFile();
        if (
            typeof window.__lptSyncSidebarActive === "function" &&
            currentFile !== "kymon.html" &&
            currentFile !== "tra-cuu-phong-thuy-sim.html"
        ) {
            window.__lptSyncSidebarActive(document);
            return;
        }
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

    const bindSidebarNavEnhancements = () => {
        const sidebar = document.getElementById("calendar-sidebar");
        if (!sidebar || sidebar.dataset.navEnhanced === "true") return;
        sidebar.dataset.navEnhanced = "true";

        // Prefetch trang ngay khi rê chuột/focus để chuyển trang gần như tức thì
        sidebar.addEventListener("pointerenter", (e) => {
            const link = e.target.closest(".sidebar__link[href]");
            if (link) prefetchPageUrl(link.getAttribute("href"));
        }, true);

        sidebar.addEventListener("click", (e) => {
            const link = e.target.closest(".sidebar__link[href]");
            if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

            const targetFile = (link.dataset.navPage || "").toLowerCase();
            const currentFile = getCurrentFile();
            // Nếu đang ở chính trang đó -> không reload thừa gây nháy, chỉ cuộn lên đầu trang
            if (targetFile && targetFile === currentFile) {
                e.preventDefault();
                toggleSidebar(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            // Đổi trạng thái active tức thì khi bấm sang nhóm mới để phản hồi mượt hơn
            sidebar.querySelectorAll(".sidebar__link--active").forEach((el) => {
                el.classList.remove("sidebar__link--active");
                el.removeAttribute("aria-current");
            });
            link.classList.add("sidebar__link--active");
            link.setAttribute("aria-current", "page");
        });
    };

    // ==================== 4. THANH CHUYỂN NHÓM NGANG (.pillar-nav) + SLIDING PILL ====================
    const positionPillarIndicator = (listEl, targetLink, { animate = false } = {}) => {
        if (!listEl || !targetLink) return;
        const indicator = listEl.querySelector(".pillar-nav__indicator");
        if (!indicator) return;

        const x = targetLink.offsetLeft;
        const w = targetLink.offsetWidth;
        if (w <= 0) return;

        if (!animate) {
            indicator.classList.remove("is-animated");
        }
        indicator.style.setProperty("--pill-x", `${x}px`);
        indicator.style.setProperty("--pill-w", `${w}px`);
        indicator.classList.add("is-visible");

        if (animate) {
            indicator.classList.add("is-animated");
        }
    };

    const readPillHandoff = (groupId) => {
        try {
            const raw = sessionStorage.getItem(PILL_HANDOFF_KEY);
            if (!raw) return null;
            sessionStorage.removeItem(PILL_HANDOFF_KEY);
            const data = JSON.parse(raw);
            if (!data || data.groupId !== groupId) return null;
            if (Date.now() - (data.ts || 0) > 4000) return null;
            return data;
        } catch {
            return null;
        }
    };

    const mountPillarSubnav = () => {
        if (document.getElementById("pillar-subnav")) return;
        const resolved = resolveCurrentGroup(getCurrentFile());
        if (!resolved || !resolved.group.showBar || resolved.group.pages.length < 2) return;

        const host = document.querySelector("main > .container") || document.querySelector("main .container") || document.querySelector("main");
        if (!host) return;

        const nav = document.createElement("nav");
        nav.id = "pillar-subnav";
        nav.className = "pillar-nav";
        nav.dataset.pillarGroup = resolved.group.id;
        nav.setAttribute("aria-label", `Điều hướng nhóm ${resolved.group.label}`);

        const itemsHtml = resolved.group.pages
            .map((p) => {
                const isAct = p.file === resolved.activePage.file;
                return `
                    <li>
                        <a
                            href="./${p.file}"
                            class="pillar-nav__link ${isAct ? "is-active" : ""}"
                            data-pillar-file="${p.file}"
                            ${isAct ? 'aria-current="page"' : ""}
                        >${p.label}</a>
                    </li>
                `;
            })
            .join("");

        nav.innerHTML = `
            <span class="pillar-nav__group-label">${resolved.group.label}</span>
            <ul class="pillar-nav__list has-pill-indicator">
                <span class="pillar-nav__indicator" aria-hidden="true"></span>
                ${itemsHtml}
            </ul>
        `;

        host.prepend(nav);

        const listEl = nav.querySelector(".pillar-nav__list");
        const activeEl = nav.querySelector(".pillar-nav__link.is-active");
        const indicator = nav.querySelector(".pillar-nav__indicator");

        // Nếu vừa điều hướng trong cùng nhóm mà chưa kịp chạy hiệu ứng (vd: Back/Forward), trượt mượt từ vị trí cũ sang mới
        const handoff = readPillHandoff(resolved.group.id);
        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        if (activeEl && listEl && indicator) {
            if (handoff && !handoff.alreadySlid && !prefersReduced && Number.isFinite(handoff.fromX) && handoff.fromW > 0) {
                indicator.classList.remove("is-animated");
                indicator.style.setProperty("--pill-x", `${handoff.fromX}px`);
                indicator.style.setProperty("--pill-w", `${handoff.fromW}px`);
                indicator.classList.add("is-visible");
                requestAnimationFrame(() => {
                    positionPillarIndicator(listEl, activeEl, { animate: true });
                });
            } else {
                positionPillarIndicator(listEl, activeEl, { animate: false });
                requestAnimationFrame(() => {
                    indicator.classList.add("is-animated");
                });
            }
        }

        if (activeEl && window.innerWidth < 768) {
            activeEl.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
        }

        // Cập nhật lại chiều rộng pill sau khi font web tải xong hoặc resize
        const resyncActivePill = () => {
            const cur = listEl?.querySelector(".pillar-nav__link.is-active");
            if (cur) positionPillarIndicator(listEl, cur, { animate: false });
        };
        document.fonts?.ready?.then(resyncActivePill);
        window.addEventListener("resize", resyncActivePill);

        // Prefetch toàn bộ link cùng nhóm khi rê chuột
        nav.addEventListener("pointerenter", (e) => {
            const link = e.target.closest(".pillar-nav__link[href]");
            if (link) prefetchPageUrl(link.getAttribute("href"));
        }, true);

        // Hiệu ứng Sliding Pill mượt khi click chuyển tab trong nhóm
        nav.addEventListener("click", (e) => {
            const link = e.target.closest(".pillar-nav__link[href]");
            if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

            const currentActive = listEl.querySelector(".pillar-nav__link.is-active");
            if (link === currentActive) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            e.preventDefault();
            const targetHref = link.getAttribute("href");
            prefetchPageUrl(targetHref);

            const fromX = currentActive ? currentActive.offsetLeft : 0;
            const fromW = currentActive ? currentActive.offsetWidth : 0;

            // Trượt pill ngay lập tức sang nút vừa bấm
            if (currentActive) {
                currentActive.classList.remove("is-active");
                currentActive.removeAttribute("aria-current");
            }
            link.classList.add("is-active");
            link.setAttribute("aria-current", "page");
            positionPillarIndicator(listEl, link, { animate: !prefersReduced });

            try {
                sessionStorage.setItem(
                    PILL_HANDOFF_KEY,
                    JSON.stringify({
                        groupId: resolved.group.id,
                        fromX,
                        fromW,
                        alreadySlid: true,
                        ts: Date.now(),
                    }),
                );
            } catch {
                // Bỏ qua
            }

            // Đợi nhịp trượt ngắn (170ms) rồi chuyển trang mượt
            const delay = prefersReduced ? 0 : 170;
            setTimeout(() => {
                window.location.href = targetHref;
            }, delay);
        });
    };

    // ==================== 5. TIỆN ÍCH MOBILE DRAWER ====================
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

    // ==================== 6. KHỞI TẠO + MUTATION OBSERVER BẮT NGAY KHI TEMPLATE CHÈN VÀO DOM ====================
    const initSidebar = () => {
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");

        if (burgerBtn) burgerBtn.onclick = () => toggleSidebar();
        if (backdrop) backdrop.onclick = () => toggleSidebar(true);

        syncActiveSidebarLink();
        bindSidebarNavEnhancements();
        mountPillarSubnav();
        bindSidebarMobileTools();
        syncSidebarMobileState();
        syncDesktopSidebarAndRails();
    };

    const observeSidebarInjection = () => {
        const rootEl = document.getElementById("sidebar-root");
        if (!rootEl || sidebarObserver) return;
        sidebarObserver = new MutationObserver(() => {
            if (document.getElementById("calendar-sidebar")) {
                initSidebar();
            }
        });
        sidebarObserver.observe(rootEl, { childList: true, subtree: true });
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

        window.addEventListener("load", scheduleLayoutSync);
        document.fonts?.ready?.then(scheduleLayoutSync);

        if (typeof ResizeObserver === "function") {
            const rootResizeObserver = new ResizeObserver(scheduleLayoutSync);
            rootResizeObserver.observe(document.documentElement);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        observeSidebarInjection();
        initSidebar();
    });
    window.addEventListener("template-loaded", initSidebar);
})();

