// assets/js/tuvi-ui.js
// Điều phối Bento Tử Vi: Inline SVG Card (cache + auto-fit + 3D tilt), Glider Tabs,
// Animation 6 Trụ Cột & Ring, Micro-Bento 12 Cung, Chú thích Tam Hợp & Tooltip sao
(() => {
    const STORAGE_KEY = "lpt_tuvi_last_input_v1";

    const CENTER_ANCHORS = {
        5: [0, 0],
        6: [25, 0],
        7: [75, 0],
        8: [100, 0],
        9: [100, 25],
        10: [100, 75],
        11: [100, 100],
        0: [75, 100],
        1: [25, 100],
        2: [0, 100],
        3: [0, 75],
        4: [0, 25],
    };

    const CORE_STAR_IDS = new Set([
        "ta_phu",
        "huu_bat",
        "van_xuong",
        "van_khuc",
        "thien_khoi",
        "thien_viet",
        "loc_ton",
        "thien_ma",
        "hoa_loc",
        "hoa_quyen",
        "hoa_khoa",
        "hoa_ky",
        "kinh_duong",
        "da_la",
        "hoa_tinh",
        "linh_tinh",
        "dia_khong",
        "dia_kiep",
        "thien_hinh",
        "thien_rieu",
        "hong_loan",
        "dao_hoa",
        "thien_hy",
        "thai_tue",
        "tang_mon",
        "bach_ho",
        "co_than",
        "qua_tu",
        "dai_hao",
        "tieu_hao",
    ]);

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const now = new Date();
    const formState = {
        name: "Đương số",
        gender: "male",
        calendarMode: "solar",
        day: 13,
        month: 1,
        year: 1987,
        isLeap: false,
        hourChiIdx: 9,
        viewYear: now.getFullYear(),
    };

    const svgCache = new Map();
    let datePickerApi = null;
    let currentChart = null;
    let currentPlainReading = null;
    let currentHeroStars = [];
    let activeHeroStarIdx = 0;
    let heroRenderToken = 0;
    let selectedChiIdx = 0;
    let activeViewMode = "plain";
    let activeDetailTab = "core";
    let activeSideTab = "patterns";
    let activeModalStarText = "";
    let activePalaceModalText = "";
    let lastFocusedBeforeModal = null;
    const ARROW_RIGHT_ICO = '<i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>';
    let hasSavedOrShared = false;
    let ringAnimFrame = 0;
    let pillarsObserver = null;
    let pillarRafIds = [];
    let pillarTimers = [];

    const getPlainMeta = (key) => window.TuViNarrator?.getPalacePlainMeta(key) || { plain: key, theme: "" };
    const getPalaceIconHtml = (key, cls = "tuvi-ico-img") => {
        const src = window.TuViNarrator?.getPalaceIconSrc(key);
        return src ? window.TuViNarrator.renderIconImg(src, cls) : "";
    };
    const getZodiacIconHtml = (chiIdx) => {
        const src = window.TuViNarrator?.getZodiacIconSrc(chiIdx);
        return src ? window.TuViNarrator.renderIconImg(src, "") : "";
    };
    const getScoreClass = (score) => (score >= 76 ? "is-high" : score >= 62 ? "is-mid" : "is-low");
    const prefersReducedMotion = () => Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

    // ==================== 1. GLIDER TRƯỢT CHO CÁC CỤM TAB ====================
    const syncGlider = (containerId) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        const glider = container.querySelector(".tuvi-glider");
        const activeBtn = container.querySelector(".is-active");
        if (!glider || !activeBtn) return;

        const w = activeBtn.offsetWidth;
        if (w <= 0) return;

        glider.style.width = `${w}px`;
        glider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
        container.classList.add("has-glider");
    };

    const syncAllGliders = () => {
        syncGlider("tuvi-mode-tabs");
        syncGlider("tuvi-density-seg");
        syncGlider("tuvi-side-tabs");
    };

    // ==================== 2. INLINE SVG LOADER + AUTO-FIT + 3D TILT ====================
    const autoFitSvgText = (svgEl) => {
        if (!svgEl) return;
        svgEl.querySelectorAll(".fit-pill-text, .fit-stats-text").forEach((textEl) => {
            const maxW = Number(textEl.getAttribute("data-max-w")) || 0;
            if (maxW <= 0 || typeof textEl.getComputedTextLength !== "function") return;
            if (!textEl.dataset.baseFontSize) {
                textEl.dataset.baseFontSize = textEl.getAttribute("font-size") || "12";
            }
            const baseSize = Number(textEl.dataset.baseFontSize) || 12;
            textEl.setAttribute("font-size", String(baseSize));
            textEl.removeAttribute("textLength");
            textEl.removeAttribute("lengthAdjust");

            const measured = textEl.getComputedTextLength();
            if (measured > maxW) {
                const scaled = Math.max(7.2, baseSize * (maxW / measured));
                textEl.setAttribute("font-size", scaled.toFixed(2));
                if (textEl.getComputedTextLength() > maxW) {
                    textEl.setAttribute("textLength", String(maxW));
                    textEl.setAttribute("lengthAdjust", "spacingAndGlyphs");
                }
            }
        });
    };

    const fetchSanitizedSvg = (url) => {
        if (svgCache.has(url)) return svgCache.get(url);
        const promise = fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
            })
            .then((raw) => {
                // Bỏ @import Google Fonts lặp (đã nạp 1 lần trong <head> của tuvi.html)
                const cleaned = raw.replace(/@import\s+url\([^)]+\)\s*;?/gi, "");
                const doc = new DOMParser().parseFromString(cleaned, "image/svg+xml");
                if (doc.querySelector("parsererror")) throw new Error("SVG parse error");
                const root = doc.documentElement;
                if (!root || root.tagName.toLowerCase() !== "svg") throw new Error("Invalid SVG root");
                root.querySelectorAll("script").forEach((s) => s.remove());
                return root.outerHTML;
            })
            .catch((err) => {
                svgCache.delete(url);
                throw err;
            });
        svgCache.set(url, promise);
        return promise;
    };

    const renderHeroFallback = (tiltEl, starObj) => {
        const slug = window.TuViNarrator?.getCardSlug(starObj.id) || "vo-chinh-dieu";
        tiltEl.innerHTML = `
            <div class="tuvi-hero-card__fallback">
                <strong>${escapeHtml(String(starObj.name || "Chính Tinh").toUpperCase())}</strong>
                <span>${escapeHtml(starObj.brightnessLabel ? `Trạng thái: ${starObj.brightnessLabel}` : "Thẻ Sao Chủ Mệnh")}</span>
                <small>Đặt file SVG tại assets/images/tuvi-cards/${escapeHtml(slug)}.svg</small>
            </div>
        `;
    };

    const bindHeroTilt = (tiltEl) => {
        if (!tiltEl || tiltEl.dataset.tiltBound === "1") return;
        tiltEl.dataset.tiltBound = "1";

        const canHover = window.matchMedia?.("(hover: hover)")?.matches;
        if (canHover && !prefersReducedMotion()) {
            tiltEl.addEventListener("mousemove", (e) => {
                const rect = tiltEl.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                tiltEl.style.setProperty("--tilt-x", `${((0.5 - py) * 11).toFixed(2)}deg`);
                tiltEl.style.setProperty("--tilt-y", `${((px - 0.5) * 13).toFixed(2)}deg`);
                tiltEl.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
                tiltEl.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
            });
            tiltEl.addEventListener("mouseleave", () => {
                tiltEl.style.setProperty("--tilt-x", "0deg");
                tiltEl.style.setProperty("--tilt-y", "0deg");
                tiltEl.querySelector("svg.tuvi-svg")?.classList.remove("is-hovered");
            });
        }

        // Chạm trên màn hình cảm ứng (hoặc click) bật/tắt hiệu ứng astrolabe
        tiltEl.addEventListener("click", () => {
            tiltEl.querySelector("svg.tuvi-svg")?.classList.toggle("is-hovered");
        });
        tiltEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                tiltEl.querySelector("svg.tuvi-svg")?.classList.toggle("is-hovered");
            }
        });
    };

    const loadHeroCardSvg = async (starObj) => {
        const tiltEl = document.getElementById("tuvi-hero-card-tilt");
        if (!tiltEl || !starObj || !window.TuViNarrator) return;

        const token = ++heroRenderToken;
        bindHeroTilt(tiltEl);
        tiltEl.innerHTML = `<div class="tuvi-hero-card__skeleton" role="status" aria-label="Đang tải thẻ ${escapeHtml(starObj.name)}"></div>`;

        const src = window.TuViNarrator.getCardSvgSrc(starObj.id);
        try {
            const svgMarkup = await fetchSanitizedSvg(src);
            if (token !== heroRenderToken) return;
            const liveTilt = document.getElementById("tuvi-hero-card-tilt");
            if (!liveTilt) return;
            liveTilt.innerHTML = svgMarkup;
            const svgEl = liveTilt.querySelector("svg");
            if (svgEl) {
                svgEl.classList.add("tuvi-svg");
                autoFitSvgText(svgEl);
                document.fonts?.ready?.then(() => {
                    if (token === heroRenderToken) autoFitSvgText(svgEl);
                });
            }
        } catch {
            if (token !== heroRenderToken) return;
            const liveTilt = document.getElementById("tuvi-hero-card-tilt");
            if (liveTilt) renderHeroFallback(liveTilt, starObj);
        }
    };

    // ==================== 3. ANIMATION 6 TRỤ CỘT & VÒNG ĐIỂM ====================
    const cleanupPillarAnimations = () => {
        if (pillarsObserver) {
            pillarsObserver.disconnect();
            pillarsObserver = null;
        }
        pillarRafIds.forEach((id) => cancelAnimationFrame(id));
        pillarTimers.forEach((id) => clearTimeout(id));
        pillarRafIds = [];
        pillarTimers = [];
    };

    const animatePillars = () => {
        cleanupPillarAnimations();
        const container = document.querySelector(".tuvi-pillars");
        if (!container) return;

        const fills = [...container.querySelectorAll(".tuvi-pillars__fill")];
        const scores = [...container.querySelectorAll(".tuvi-pillars__score")];

        const run = () => {
            if (prefersReducedMotion()) {
                fills.forEach((el) => (el.style.width = `${el.dataset.targetWidth || 0}%`));
                scores.forEach((el) => (el.textContent = el.dataset.targetScore || "0"));
                return;
            }
            fills.forEach((el, idx) => {
                const target = Math.max(0, Math.min(100, Number(el.dataset.targetWidth) || 0));
                const tId = setTimeout(() => {
                    el.style.width = `${target}%`;
                }, idx * 65);
                pillarTimers.push(tId);
            });
            scores.forEach((el, idx) => {
                const target = Math.max(0, Math.min(100, Number(el.dataset.targetScore) || 0));
                const tId = setTimeout(() => {
                    const start = performance.now();
                    const dur = 700;
                    const tick = (ts) => {
                        const p = Math.min(1, (ts - start) / dur);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = String(Math.round(target * eased));
                        if (p < 1) {
                            const rId = requestAnimationFrame(tick);
                            pillarRafIds.push(rId);
                        }
                    };
                    pillarRafIds.push(requestAnimationFrame(tick));
                }, idx * 65);
                pillarTimers.push(tId);
            });
        };

        if ("IntersectionObserver" in window) {
            let triggered = false;
            pillarsObserver = new IntersectionObserver(
                (entries) => {
                    if (triggered) return;
                    if (entries.some((e) => e.isIntersecting)) {
                        triggered = true;
                        pillarsObserver?.disconnect();
                        run();
                    }
                },
                { threshold: 0.15 },
            );
            pillarsObserver.observe(container);
        } else {
            run();
        }
    };

    const animateSelectedRing = (targetScore) => {
        const circle = document.getElementById("tuvi-detail-ring-progress");
        const valEl = document.getElementById("tuvi-detail-ring-val");
        if (!circle || !valEl) return;

        cancelAnimationFrame(ringAnimFrame);
        const radius = Number(circle.getAttribute("r")) || 40;
        const circumference = 2 * Math.PI * radius;
        const target = Math.max(0, Math.min(100, Number(targetScore) || 0));

        if (prefersReducedMotion()) {
            circle.style.strokeDasharray = `${circumference.toFixed(1)}`;
            circle.style.strokeDashoffset = `${(circumference * (1 - target / 100)).toFixed(1)}`;
            valEl.textContent = String(target);
            return;
        }

        const duration = 680;
        const startTime = performance.now();
        circle.style.strokeDasharray = `${circumference.toFixed(1)}`;

        const tick = (nowTs) => {
            const elapsed = Math.min(1, (nowTs - startTime) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const currentVal = target * eased;
            circle.style.strokeDashoffset = `${(circumference * (1 - currentVal / 100)).toFixed(1)}`;
            valEl.textContent = String(Math.round(currentVal));
            if (elapsed < 1) ringAnimFrame = requestAnimationFrame(tick);
        };
        ringAnimFrame = requestAnimationFrame(tick);
    };

    // ==================== 4. TRẠNG THÁI & ĐIỀU HƯỚNG ====================
    const loadInitialState = () => {
        let loadedFromSaved = false;
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            if (saved && typeof saved === "object") loadedFromSaved = true;
            if (saved && typeof saved === "object") {
                hasSavedOrShared = true;
                Object.assign(formState, {
                    name: typeof saved.name === "string" ? saved.name : formState.name,
                    gender: saved.gender === "female" ? "female" : "male",
                    calendarMode: saved.calendarMode === "lunar" ? "lunar" : "solar",
                    day: Number(saved.day) || formState.day,
                    month: Number(saved.month) || formState.month,
                    year: Number(saved.year) || formState.year,
                    isLeap: Boolean(saved.isLeap),
                    hourChiIdx: Number.isFinite(Number(saved.hourChiIdx))
                        ? Number(saved.hourChiIdx)
                        : formState.hourChiIdx,
                    viewYear: Number(saved.viewYear) || formState.viewYear,
                });
            }
        } catch {
            // ignore
        }

        if (!loadedFromSaved) {
            try {
                const profileUser = JSON.parse(localStorage.getItem("feng_shui_user_session") || "null");
                if (profileUser && typeof profileUser === "object") {
                    if (profileUser.name) formState.name = String(profileUser.name).slice(0, 60);
                    if (profileUser.gender === "female" || profileUser.gender === "male") {
                        formState.gender = profileUser.gender;
                    }
                    if (profileUser.birthdate && /^\d{4}-\d{1,2}-\d{1,2}$/.test(profileUser.birthdate)) {
                        const [py, pm, pd] = profileUser.birthdate.split("-").map(Number);
                        if (py >= 1900 && py <= 2100 && pm >= 1 && pm <= 12 && pd >= 1 && pd <= 31) {
                            formState.calendarMode = "solar";
                            formState.year = py;
                            formState.month = pm;
                            formState.day = pd;
                        }
                    }
                    if (profileUser.birthHourKey && profileUser.birthHourKey !== "unknown" && window.TuViEngine) {
                        formState.hourChiIdx = window.TuViEngine.normalizeHourIndex(profileUser.birthHourKey);
                    }
                }
            } catch {
                // ignore
            }
        }

        const params = new URLSearchParams(window.location.search);
        if (params.has("date") || params.has("name")) hasSavedOrShared = true;
        if (params.has("name")) formState.name = params.get("name").slice(0, 60) || formState.name;
        if (params.get("gender") === "female" || params.get("gender") === "male")
            formState.gender = params.get("gender");
        if (params.get("mode") === "lunar" || params.get("mode") === "solar")
            formState.calendarMode = params.get("mode");
        if (params.has("leap")) formState.isLeap = params.get("leap") === "1";

        const dateParam = params.get("date");
        if (dateParam && /^\d{4}-\d{1,2}-\d{1,2}$/.test(dateParam)) {
            const [y, m, d] = dateParam.split("-").map(Number);
            if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
                formState.year = y;
                formState.month = m;
                formState.day = d;
            }
        }
        if (params.has("hour") && window.TuViEngine)
            formState.hourChiIdx = window.TuViEngine.normalizeHourIndex(params.get("hour"));
        if (params.has("view")) {
            const vy = Number(params.get("view"));
            if (vy >= 1900 && vy <= 2100) formState.viewYear = vy;
        }
    };

    const persistState = () => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
        } catch {
            // ignore
        }
    };

    const getYearCanChi = (y) => {
        if (window.BentoPicker?.getYearCanChi) return window.BentoPicker.getYearCanChi(y);
        const can = window.TuViEngine?.THIEN_CAN || [];
        const chi = window.TuViEngine?.DIA_CHI || [];
        return `${can[(((y + 6) % 10) + 10) % 10]} ${chi[(((y + 8) % 12) + 12) % 12]}`;
    };

    const setFormExpanded = (expanded) => {
        const panel = document.getElementById("tuvi-form-panel");
        const btn = document.getElementById("tuvi-btn-toggle-form");
        if (!panel || !btn) return;
        panel.hidden = !expanded;
        btn.setAttribute("aria-expanded", String(expanded));
        const span = btn.querySelector("span");
        if (span) span.textContent = expanded ? "Thu gọn bộ lọc" : "Đổi ngày sinh";
    };

    const switchViewMode = (mode) => {
        activeViewMode = mode === "board" ? "board" : "plain";
        const boardPane = document.getElementById("tuvi-view-board");
        const plainPane = document.getElementById("tuvi-view-plain");
        if (boardPane) boardPane.hidden = activeViewMode !== "board";
        if (plainPane) plainPane.hidden = activeViewMode !== "plain";

        document.querySelectorAll("[data-tuvi-view]").forEach((btn) => {
            const isAct = btn.dataset.tuviView === activeViewMode;
            btn.classList.toggle("is-active", isAct);
            btn.setAttribute("aria-selected", String(isAct));
        });

        hideStarTooltip();
        requestAnimationFrame(() => {
            syncAllGliders();
            if (activeViewMode === "board" && currentChart) {
                animateSelectedRing(currentChart.palaces[selectedChiIdx].score);
            }
        });
    };

    const switchSideTab = (tab) => {
        activeSideTab = tab === "luunien" ? "luunien" : "patterns";
        const pPane = document.getElementById("tuvi-side-pane-patterns");
        const lPane = document.getElementById("tuvi-side-pane-luunien");
        if (pPane) pPane.hidden = activeSideTab !== "patterns";
        if (lPane) lPane.hidden = activeSideTab !== "luunien";

        document.querySelectorAll("[data-tuvi-side-tab]").forEach((btn) => {
            const isAct = btn.dataset.tuviSideTab === activeSideTab;
            btn.classList.toggle("is-active", isAct);
            btn.setAttribute("aria-selected", String(isAct));
        });
        requestAnimationFrame(() => syncGlider("tuvi-side-tabs"));
    };

    const syncFormUI = () => {
        const nameInput = document.getElementById("tuvi-input-name");
        if (nameInput) nameInput.value = formState.name === "Đương số" ? "" : formState.name;
        window.BentoPicker?.syncSegmented("tuvi-gender-seg", formState.gender === "female" ? 1 : 0);
        window.BentoPicker?.syncSegmented("tuvi-calmode-seg", formState.calendarMode === "lunar" ? 1 : 0);

        const leapWrap = document.getElementById("tuvi-leap-wrap");
        const leapCheck = document.getElementById("tuvi-input-leap");
        if (leapWrap) leapWrap.hidden = formState.calendarMode !== "lunar";
        if (leapCheck) leapCheck.checked = Boolean(formState.isLeap);

        const viewLabel = document.getElementById("tuvi-view-year-label");
        if (viewLabel) viewLabel.textContent = `${formState.viewYear} • ${getYearCanChi(formState.viewYear)}`;

        renderHourPickerOptions();
        datePickerApi?.setState({
            day: formState.day,
            month: formState.month,
            year: formState.year,
            mode: formState.calendarMode,
            isLeap: formState.isLeap,
        });
    };

    const renderHourPickerOptions = () => {
        const listEl = document.getElementById("tuvi-hour-list");
        const textEl = document.getElementById("tuvi-hour-text");
        const eng = window.TuViEngine;
        if (!listEl || !eng) return;

        if (textEl)
            textEl.textContent = `Giờ ${eng.DIA_CHI[formState.hourChiIdx]} (${eng.HOUR_RANGES[formState.hourChiIdx]})`;
        listEl.innerHTML = eng.DIA_CHI.map((chi, idx) => {
            const isSel = idx === formState.hourChiIdx;
            return `
                <li>
                    <button type="button" role="option" aria-selected="${isSel}" data-tuvi-hour="${idx}"
                        class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}">
                        <span>Giờ ${chi}</span>
                        <small>${eng.HOUR_RANGES[idx]}</small>
                    </button>
                </li>
            `;
        }).join("");
    };

    // ==================== 5. TOOLTIP GIẢI NGHĨA SAO TỨC THỜI ====================
    const showStarTooltip = (anchorEl) => {
        const tip = document.getElementById("tuvi-star-tooltip");
        if (!tip || !anchorEl || !window.TuViData) return;

        const starId = anchorEl.dataset.tuviStar;
        const chiIdx = Number(anchorEl.dataset.tuviStarChi);
        const def = window.TuViData.STARS[starId];
        if (!def) return;

        const bArr = window.TuViData.STAR_BRIGHTNESS[starId];
        const bCode = bArr && Number.isFinite(chiIdx) ? bArr[chiIdx] : "";
        const bMeta = bCode ? window.TuViData.BRIGHTNESS_LABELS[bCode] : null;

        document.getElementById("tuvi-tooltip-name").textContent = def.name;
        document.getElementById("tuvi-tooltip-tag").textContent = bMeta ? `${bMeta.name} (${bMeta.code})` : def.group;

        const textEl = document.getElementById("tuvi-tooltip-text");
        if (textEl) {
            textEl.textContent =
                def.category === "truongsinh"
                    ? `Nhịp năng lượng Vòng Trường Sinh (không phải bệnh tật): ${def.short}.`
                    : def.short;
        }

        tip.hidden = false;
        const rect = anchorEl.getBoundingClientRect();
        const tipRect = tip.getBoundingClientRect();
        let top = rect.top - tipRect.height - 10;
        if (top < 12) top = rect.bottom + 10;
        let left = rect.left + rect.width / 2 - tipRect.width / 2;
        left = Math.max(12, Math.min(window.innerWidth - tipRect.width - 12, left));
        tip.style.top = `${Math.round(top)}px`;
        tip.style.left = `${Math.round(left)}px`;
    };

    const hideStarTooltip = () => {
        const tip = document.getElementById("tuvi-star-tooltip");
        if (tip && !tip.hidden) tip.hidden = true;
    };

    // ==================== 6. CHẾ ĐỘ 1: HERO THẺ SVG + 6 TRỤ CỘT + 5 CHƯƠNG ====================
    const renderPlainReadingView = (chart) => {
        const container = document.getElementById("tuvi-plain-container");
        if (!container || !window.TuViNarrator) return;

        currentPlainReading = window.TuViNarrator.buildPlainReading(chart);
        if (!currentPlainReading) return;

        const m = chart.meta;
        const menhPalace = chart.palaces[m.menhPos];
        currentHeroStars = menhPalace.chinhTinh.length
            ? menhPalace.chinhTinh
            : [{ id: "vo_chinh_dieu", name: "Vô Chính Diệu", brightnessLabel: "Đặc biệt" }];
        if (activeHeroStarIdx >= currentHeroStars.length) activeHeroStarIdx = 0;

        const activeHeroStar = currentHeroStars[activeHeroStarIdx];
        const thanPalace = chart.palaces[m.thanPos];
        const dvPalace = chart.palaces[m.activeDaiVanChi];
        const tvPalace = chart.palaces[m.activeTieuVanChi];
        const topPalace = [...chart.palaces].sort((a, b) => b.score - a.score)[0] || menhPalace;

        const thanPlain = getPlainMeta(thanPalace.key).plain;
        const dvPlain = getPlainMeta(dvPalace.key).plain;
        const tvPlain = getPlainMeta(tvPalace.key).plain;
        const topPlain = getPlainMeta(topPalace.key).plain;

        const switcherHtml =
            currentHeroStars.length > 1
                ? `<div class="tuvi-hero-card__switcher" role="group" aria-label="Chuyển giữa các Chính Tinh đồng cung tại Mệnh">
                    ${currentHeroStars
                        .map(
                            (st, i) => `
                            <button type="button" class="tuvi-hero-card__switch-btn${i === activeHeroStarIdx ? " is-active" : ""}"
                                data-tuvi-hero-star="${i}" aria-pressed="${i === activeHeroStarIdx}">
                                ${escapeHtml(st.name)}
                            </button>`,
                        )
                        .join("")}
                   </div>`
                : "";

        const heroChipsHtml = [
            ...currentHeroStars.map(
                (st) =>
                    `<span class="tuvi-plain__star-chip tuvi-plain__star-chip--accent">Chủ Mệnh: ${escapeHtml(st.name)}${
                        st.brightnessLabel ? ` (${escapeHtml(st.brightnessLabel)})` : ""
                    }</span>`,
            ),
            `<span class="tuvi-plain__star-chip">${escapeHtml(m.yinYangGender)}</span>`,
            `<span class="tuvi-plain__star-chip">${escapeHtml(m.cuc.name)}</span>`,
            `<span class="tuvi-plain__star-chip">ÂL ${escapeHtml(m.lunar.formatted)}</span>`,
        ].join("");

        const hoaPlainMap = window.TuViNarrator?.HOA_PLAIN || {};
        const heroTuHoaHtml = chart.tuHoa
            .map(
                (item) => `
                <button type="button" class="tuvi-plain__tuhoa-pill" data-tuvi-open-deep="${item.chiIdx}"
                    title="Xem phân tích mảng ${escapeHtml(getPlainMeta(chart.palaces[item.chiIdx].key).plain)}">
                    <strong class="${item.hoaId === "hoa_ky" ? "is-hoa" : "is-moc"}">${escapeHtml(hoaPlainMap[item.hoaId] || item.hoaName)}</strong>
                    <span>${escapeHtml(getPlainMeta(chart.palaces[item.chiIdx].key).plain)}</span>
                </button>`,
            )
            .join("");

        const heroBentoTilesHtml = `
            <div class="tuvi-plain__bento-grid" aria-label="4 điểm nhấn nhanh của lá số">
                <button type="button" class="tuvi-plain__bento-tile" data-tuvi-open-deep="${m.menhPos}">
                    <span class="tuvi-plain__bento-kicker">Bản Mệnh &amp; Hoàn Cảnh</span>
                    <strong class="tuvi-plain__bento-val">${escapeHtml(m.napAm)}</strong>
                    <span class="tuvi-plain__bento-sub">${escapeHtml(m.menhCucRelation.label)}</span>
                </button>
                <button type="button" class="tuvi-plain__bento-tile" data-tuvi-open-deep="${m.thanPos}">
                    <span class="tuvi-plain__bento-kicker">Trọng Tâm Sau Tuổi 30</span>
                    <strong class="tuvi-plain__bento-val">${escapeHtml(thanPlain)} <small>(${escapeHtml(m.thanCuPalace)})</small></strong>
                    <span class="tuvi-plain__bento-sub">Chủ tinh: ${escapeHtml(m.menhChu)} • ${escapeHtml(m.thanChu)}</span>
                </button>
                <button type="button" class="tuvi-plain__bento-tile tuvi-plain__bento-tile--good" data-tuvi-open-deep="${topPalace.chiIdx}">
                    <span class="tuvi-plain__bento-kicker">Mảng Vượng Nhất Lá Số</span>
                    <strong class="tuvi-plain__bento-val">${escapeHtml(topPlain)} <em>${topPalace.score}/100</em></strong>
                    <span class="tuvi-plain__bento-sub tuvi-inline-cta">${escapeHtml(topPalace.rating)} • Bấm đọc chi tiết ${ARROW_RIGHT_ICO}</span>
                </button>
                <button type="button" class="tuvi-plain__bento-tile tuvi-plain__bento-tile--accent" data-tuvi-open-deep="${m.activeTieuVanChi}">
                    <span class="tuvi-plain__bento-kicker">Hạn ${m.viewYear} (${m.tuoiMu} Tuổi Mụ)</span>
                    <strong class="tuvi-plain__bento-val">${escapeHtml(tvPlain)} <em>${tvPalace.score}/100</em></strong>
                    <span class="tuvi-plain__bento-sub">Chặng 10 năm: ${escapeHtml(dvPlain)} (${dvPalace.daiVanStart}–${dvPalace.daiVanEnd}t)</span>
                </button>
            </div>
        `;

        const pillarsHtml = currentPlainReading.pillars
            .map(
                (pil) => `
                <button type="button" class="tuvi-pillars__card" data-tuvi-open-deep="${pil.chiIdx}"
                    title="Xem phân tích chuyên sâu mảng ${escapeHtml(pil.plain)}">
                    <div class="tuvi-pillars__top">
                        <div class="tuvi-pillars__brand">
                            <span class="tuvi-pillars__icon-box">
                                ${window.TuViNarrator.renderIconImg(pil.iconSrc, "tuvi-ico-img")}
                            </span>
                            <div>
                                <strong class="tuvi-pillars__name">${escapeHtml(pil.plain)}</strong>
                                <span class="tuvi-pillars__sub">${escapeHtml(pil.classicalName)} • ${escapeHtml(pil.rating)}</span>
                            </div>
                        </div>
                        <span class="tuvi-pillars__score" data-target-score="${pil.score}">0</span>
                    </div>
                    <div class="tuvi-pillars__track">
                        <span class="tuvi-pillars__fill ${pil.levelClass}" data-target-width="${pil.score}"></span>
                    </div>
                    <p class="tuvi-pillars__desc">${escapeHtml(pil.oneLiner)}</p>
                    <span class="tuvi-pillars__cta tuvi-inline-cta"><span>Xem phân tích sâu</span> ${ARROW_RIGHT_ICO}</span>
                </button>`,
            )
            .join("");

        const chaptersHtml = currentPlainReading.chapters
            .map((ch, idx) => {
                const isWide = idx === 0 || idx === currentPlainReading.chapters.length - 1;
                return `
                    <article class="tuvi-chapter${isWide ? " tuvi-chapter--wide" : ""}">
                        <header class="tuvi-chapter__head">
                            <div class="tuvi-chapter__title-wrap">
                                <span class="tuvi-chapter__num">
                                    ${window.TuViNarrator.renderIconImg(ch.iconSrc, "tuvi-ico-img")}
                                </span>
                                <div>
                                    <span class="tuvi-chapter__tag">${escapeHtml(ch.tag)}</span>
                                    <h3 class="tuvi-chapter__title">${escapeHtml(ch.title)}</h3>
                                </div>
                            </div>
                            <span class="tuvi-chapter__score-pill">
                                <strong>${ch.score}/100</strong> • ${escapeHtml(ch.rating)}
                            </span>
                        </header>
                        <div class="tuvi-chapter__body">
                            ${ch.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
                        </div>
                        <div class="tuvi-chapter__takeaway">
                            <strong>Gợi ý thực tế:</strong> ${escapeHtml(ch.takeaway)}
                        </div>
                        <footer class="tuvi-chapter__foot">
                            <span class="tuvi-chapter__source">${escapeHtml(ch.palaceLabel)}</span>
                            <div class="tuvi-chapter__actions">
                                <button type="button" class="tuvi-btn tuvi-btn--ghost" data-tuvi-inspect-board="${ch.chiIdx}">
                                    <span>Soi trên bàn 12 cung</span>
                                </button>
                                <button type="button" class="tuvi-btn tuvi-btn--soft" data-tuvi-open-deep="${ch.chiIdx}">
                                    <span>Phân tích chuyên sâu</span> ${ARROW_RIGHT_ICO}
                                </button>
                            </div>
                        </footer>
                    </article>`;
            })
            .join("");

        container.innerHTML = `
            <header class="tuvi-plain__hero tuvi-anim-rise">
                <div class="tuvi-hero-card">
                    <div class="tuvi-hero-card__stage">
                        <div class="tuvi-hero-card__tilt" id="tuvi-hero-card-tilt" role="button" tabindex="0"
                            aria-label="Thẻ sao ${escapeHtml(activeHeroStar.name)}, rê chuột hoặc chạm để bật hiệu ứng"></div>
                    </div>
                    ${switcherHtml}
                    <span class="tuvi-hero-card__caption">
                        ${currentHeroStars.length > 1 ? "Song Tinh đồng cung • Bấm đổi thẻ • " : ""}Rê chuột hoặc chạm thẻ để xoay
                    </span>
                </div>

                <div class="tuvi-plain__hero-info">
                    <div class="tuvi-plain__hero-head">
                        <span class="tuvi-plain__eyebrow">Tóm Tắt 30 Giây • Dễ Hiểu Không Thuật Ngữ</span>
                        <h2 class="tuvi-plain__title">
                            ${escapeHtml(m.name)} — Tuổi ${escapeHtml(m.yearCanChi)}
                        </h2>
                        <div class="tuvi-plain__star-chips">${heroChipsHtml}</div>
                        <p class="tuvi-plain__lead">
                            ${escapeHtml(m.menhCucRelation.summary)}
                        </p>
                    </div>

                    ${heroBentoTilesHtml}

                    <div class="tuvi-plain__tuhoa-bar" aria-label="4 dấu ấn Tứ Hóa trong lá số">
                        <span class="tuvi-plain__tuhoa-label">Tứ Hóa:</span>
                        <div class="tuvi-plain__tuhoa-list">${heroTuHoaHtml}</div>
                    </div>

                    <div class="tuvi-plain__hero-actions">
                        <button type="button" class="tuvi-btn tuvi-btn--primary" id="tuvi-btn-speak-plain">
                            <span>Nghe trọn 5 phần</span>
                        </button>
                        <button type="button" class="tuvi-btn tuvi-btn--soft" data-tuvi-view="board">
                            <span>Mở Bàn 12 Cung</span>
                        </button>
                        <button type="button" class="tuvi-btn tuvi-btn--ghost" data-tuvi-open-share aria-haspopup="dialog">
                            <i class="ui-ico ui-ico--share" aria-hidden="true"></i>
                            <span>Chia sẻ lá số</span>
                        </button>
                    </div>
                </div>
            </header>

            <div class="tuvi-pillars">${pillarsHtml}</div>
            <div class="tuvi-plain__grid">${chaptersHtml}</div>
        `;

        loadHeroCardSvg(activeHeroStar);
        animatePillars();
    };

    // ==================== 7. CHẾ ĐỘ 2: BÀN 12 CUNG MICRO-BENTO & THIÊN BÀN ====================
    const renderStarButton = (star, palaceChi, roleClass) => {
        const elClass = star.category === "luu" ? "is-luu" : `is-${star.element}`;
        const bright = star.brightnessLabel ? `<span class="tuvi-star__bright">(${star.brightnessLabel})</span>` : "";
        const minorClass =
            roleClass === "sub" && !CORE_STAR_IDS.has(star.id) && star.category !== "luu" ? " tuvi-star--minor" : "";
        const luuClass = star.category === "luu" ? " tuvi-star--luu" : "";
        return `<button type="button" class="tuvi-star tuvi-star--${roleClass}${minorClass}${luuClass} ${elClass}" data-tuvi-star="${star.id}" data-tuvi-star-chi="${palaceChi}"><span>${escapeHtml(star.name)}</span>${bright}</button>`;
    };

    const renderCenterPanel = (chart) => {
        const m = chart.meta;
        const barSummary = document.getElementById("tuvi-bar-summary");
        if (barSummary) {
            barSummary.textContent = `${m.name} • ${m.yinYangGender} • DL ${m.solar.formatted} (ÂL ${m.lunar.formatted}) • ${m.hour.name} • Hạn ${m.viewYear}`;
        }

        const nameEl = document.getElementById("tuvi-meta-name");
        const chipsEl = document.getElementById("tuvi-meta-chips");
        const tuHoaEl = document.getElementById("tuvi-meta-tuhoa");
        const hanEl = document.getElementById("tuvi-meta-han");

        if (nameEl) nameEl.textContent = m.name;
        if (chipsEl) {
            chipsEl.innerHTML = `
                <span class="tuvi-center__chip tuvi-center__chip--accent">${escapeHtml(m.napAm)}</span>
                <span class="tuvi-center__chip">${escapeHtml(m.yinYangGender)} • ${escapeHtml(m.yearCanChi)}</span>
                <span class="tuvi-center__chip">Sau 30t: ${escapeHtml(getPlainMeta(chart.palaces[m.thanPos].key).plain)}</span>
            `;
        }
        if (tuHoaEl) {
            const hoaPlainMap = window.TuViNarrator?.HOA_PLAIN || {};
            tuHoaEl.innerHTML = chart.tuHoa
                .map(
                    (item) => `
                    <button type="button" class="tuvi-center__tuhoa-pill" data-tuvi-jump-chi="${item.chiIdx}" title="Chiếu cung ${escapeHtml(item.palaceName)}">
                        <span class="${item.hoaId === "hoa_ky" ? "is-hoa" : "is-moc"}">${escapeHtml(hoaPlainMap[item.hoaId] || item.hoaName)}:</span>
                        <span>${escapeHtml(getPlainMeta(chart.palaces[item.chiIdx].key).plain)}</span>
                    </button>`,
                )
                .join("");
        }
        if (hanEl) {
            const dvP = chart.palaces[m.activeDaiVanChi];
            const tvP = chart.palaces[m.activeTieuVanChi];
            hanEl.innerHTML = `
                Năm <strong>${m.viewYear} (${m.tuoiMu}t)</strong>:
                Chặng 10 năm <strong>${escapeHtml(getPlainMeta(dvP.key).plain)}</strong> (${dvP.daiVanStart}–${dvP.daiVanEnd})
                • Trọng tâm năm: <strong>${escapeHtml(getPlainMeta(tvP.key).plain)}</strong>
            `;
        }
    };

    const renderRayLegend = (chiIdx) => {
        const el = document.getElementById("tuvi-ray-legend");
        if (!el || !currentChart || !window.TuViEngine) return;
        const rel = window.TuViEngine.getRelatedPalaces(chiIdx);
        const oppPlain = getPlainMeta(currentChart.palaces[rel.opposite].key).plain;
        const t1Plain = getPlainMeta(currentChart.palaces[rel.triads[0]].key).plain;
        const t2Plain = getPlainMeta(currentChart.palaces[rel.triads[1]].key).plain;

        el.innerHTML = `
            <span class="tuvi-center__ray-item">
                <span class="tuvi-center__ray-swatch" aria-hidden="true"></span>
                Tam hợp: <strong>${escapeHtml(t1Plain)}, ${escapeHtml(t2Plain)}</strong>
            </span>
            <span class="tuvi-center__ray-item">
                <span class="tuvi-center__ray-swatch tuvi-center__ray-swatch--opp" aria-hidden="true"></span>
                Xung chiếu: <strong>${escapeHtml(oppPlain)}</strong>
            </span>
        `;
    };

    const renderCenterFocus = (chiIdx) => {
        const box = document.getElementById("tuvi-center-focus");
        if (!box || !currentChart || !window.TuViNarrator) return;

        const p = currentChart.palaces[chiIdx];
        const pm = getPlainMeta(p.key);
        const oneLiner = window.TuViNarrator.getPalaceOneLiner(currentChart, chiIdx);

        box.innerHTML = `
            <div class="tuvi-center__focus-head">
                <span class="tuvi-center__focus-title">
                    ${getPalaceIconHtml(p.key, "tuvi-ico-img")}
                    <span>${escapeHtml(pm.plain)} <small>(${escapeHtml(p.name)})</small></span>
                </span>
                <span class="tuvi-center__focus-score">${p.score}/100 • ${escapeHtml(p.rating)}</span>
            </div>
            <p class="tuvi-center__focus-desc">${escapeHtml(oneLiner)}</p>
            <div class="tuvi-center__focus-foot">
                <span class="tuvi-center__focus-meta">ĐV: ${p.daiVanStart}–${p.daiVanEnd} tuổi • ${escapeHtml(p.canChi)}</span>
                <button type="button" class="tuvi-center__focus-btn tuvi-inline-cta" data-tuvi-open-deep="${p.chiIdx}">
                    <span>Xem phân tích sâu</span> ${ARROW_RIGHT_ICO}
                </button>
            </div>
        `;
    };

    const renderBoard = (chart) => {
        const board = document.getElementById("tuvi-board-grid");
        const pillsEl = document.getElementById("tuvi-palace-pills");
        if (!board) return;

        board.querySelectorAll(".tuvi-palace").forEach((el) => el.remove());

        const frag = document.createDocumentFragment();
        const orderedPalaces = [...chart.palaces].sort((a, b) => a.palaceOffset - b.palaceOffset);

        orderedPalaces.forEach((p) => {
            const pm = getPlainMeta(p.key);
            const article = document.createElement("article");
            article.className = `tuvi-palace${p.isMenh ? " is-menh" : ""}`;
            article.dataset.tuviChi = String(p.chiIdx);
            article.setAttribute("tabindex", "0");
            article.setAttribute("role", "button");
            article.setAttribute("aria-label", `Mảng ${pm.plain}, cung ${p.name} tại ${p.canChi}`);

            const chinhHtml = p.chinhTinh.length
                ? p.chinhTinh.map((s) => renderStarButton(s, p.chiIdx, "chinh")).join("")
                : `<span class="tuvi-palace__vcd">Mượn sao đối diện</span>`;

            const leftStars = p.catTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")).join("");
            const rightStars = [
                ...p.satTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")),
                ...p.trungTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")),
                ...p.luuNien.map((s) => renderStarButton(s, p.chiIdx, "sub")),
            ].join("");

            const tags = [];
            if (p.hasTuan) {
                tags.push(
                    `<button type="button" class="tuvi-palace__tag tuvi-palace__tag--tuan" data-tuvi-star="tuan" data-tuvi-star-chi="${p.chiIdx}">Tuần</button>`,
                );
            }
            if (p.hasTriet) {
                tags.push(
                    `<button type="button" class="tuvi-palace__tag tuvi-palace__tag--triet" data-tuvi-star="triet" data-tuvi-star-chi="${p.chiIdx}">Triệt</button>`,
                );
            }
            if (p.chiIdx === chart.meta.activeDaiVanChi)
                tags.push(`<span class="tuvi-palace__tag tuvi-palace__tag--han">Chặng 10 năm</span>`);
            if (p.chiIdx === chart.meta.activeTieuVanChi)
                tags.push(`<span class="tuvi-palace__tag tuvi-palace__tag--han">Hạn ${chart.meta.viewYear}</span>`);

            const tsBtn = p.truongSinh
                ? `<button type="button" class="tuvi-palace__ts tuvi-star" data-tuvi-star="${p.truongSinh.id}" data-tuvi-star-chi="${p.chiIdx}">${escapeHtml(p.truongSinh.name)}</button>`
                : "";

            article.innerHTML = `
                <header class="tuvi-palace__head">
                    <div class="tuvi-palace__head-top">
                        <div class="tuvi-palace__title-line">
                            ${getPalaceIconHtml(p.key, "tuvi-palace__ico")}
                            <strong class="tuvi-palace__name" title="${escapeHtml(pm.plain)} - ${escapeHtml(p.name)}">
                                ${escapeHtml(pm.plain)} <span class="tuvi-palace__classical">- ${escapeHtml(p.name)}</span>
                            </strong>
                        </div>
                        <span class="tuvi-palace__zodiac" title="Địa Chi cung: ${escapeHtml(p.canChi)}">
                            ${getZodiacIconHtml(p.chiIdx)}
                            <span>${escapeHtml(p.chiName)}</span>
                        </span>
                    </div>
                    <div class="tuvi-palace__head-meta">
                        <span class="tuvi-palace__daivan" title="Giai đoạn Đại Vận 10 năm từ ${p.daiVanStart} đến ${p.daiVanEnd} tuổi">
                            ĐV: ${p.daiVanStart}–${p.daiVanEnd} tuổi
                        </span>
                        ${p.isThan ? `<span class="tuvi-palace__than-tag">THÂN</span>` : ""}
                    </div>
                </header>

                <div class="tuvi-palace__chinh">${chinhHtml}</div>

                <div class="tuvi-palace__body">
                    <div class="tuvi-palace__col tuvi-palace__col--good">
                        ${leftStars || `<span class="tuvi-palace__col-empty">—</span>`}
                    </div>
                    <div class="tuvi-palace__col tuvi-palace__col--challenge">
                        ${rightStars || `<span class="tuvi-palace__col-empty">—</span>`}
                    </div>
                </div>

                <footer class="tuvi-palace__foot">
                    ${tags.length ? `<div class="tuvi-palace__badges">${tags.join("")}</div>` : ""}
                    <div class="tuvi-palace__foot-row">
                        <span title="Tiểu Vận năm địa chi ${escapeHtml(p.tieuVanChi)}">Hạn ${escapeHtml(p.tieuVanChi)}</span>
                        ${tsBtn}
                        <span title="Lưu Nguyệt Tháng ${p.luuNguyet} Âm lịch">Th.${p.luuNguyet}</span>
                    </div>
                </footer>
            `;
            frag.appendChild(article);
        });

        board.appendChild(frag);

        if (pillsEl) {
            pillsEl.innerHTML = orderedPalaces
                .map((p) => {
                    const pm = getPlainMeta(p.key);
                    return `<button type="button" class="tuvi-palace-pills__btn" data-tuvi-jump-chi="${p.chiIdx}"><span>${escapeHtml(pm.plain)}</span>${p.isThan ? '<span class="tuvi-palace-pills__than">Thân</span>' : ""}</button>`;
                })
                .join("");
        }
    };

    const drawTamHopLines = (chiIdx) => {
        const svg = document.getElementById("tuvi-tamhop-svg");
        if (!svg || !window.TuViEngine) return;

        const rel = window.TuViEngine.getRelatedPalaces(chiIdx);
        const pSelf = CENTER_ANCHORS[rel.self];
        const pOpp = CENTER_ANCHORS[rel.opposite];
        const pT1 = CENTER_ANCHORS[rel.triads[0]];
        const pT2 = CENTER_ANCHORS[rel.triads[1]];

        svg.innerHTML = `
            <polygon
                points="${pSelf[0]},${pSelf[1]} ${pT1[0]},${pT1[1]} ${pT2[0]},${pT2[1]}"
                fill="var(--primary-color)" fill-opacity="0.06"
                stroke="var(--primary-color)" stroke-opacity="0.52"
                stroke-width="0.5" stroke-dasharray="2.4 1.6" class="tuvi-line-flow"
            />
            <line
                x1="${pSelf[0]}" y1="${pSelf[1]}" x2="${pOpp[0]}" y2="${pOpp[1]}"
                stroke="var(--color-danger)" stroke-opacity="0.58"
                stroke-width="0.55" stroke-dasharray="1.8 1.2" class="tuvi-line-flow"
            />
            <circle cx="${pSelf[0]}" cy="${pSelf[1]}" r="1.9" fill="var(--primary-color)" class="tuvi-node-beat" />
        `;
    };

    // ==================== 8. DASHBOARD (KPI + TIMELINE 4x3 + CHI TIẾT CUNG) ====================
    const renderKpiCards = (chart) => {
        const kpiEl = document.getElementById("tuvi-kpi-grid");
        if (!kpiEl) return;
        const m = chart.meta;
        const dvP = chart.palaces[m.activeDaiVanChi];
        const tvP = chart.palaces[m.activeTieuVanChi];
        const topPalace = [...chart.palaces].sort((a, b) => b.score - a.score)[0];
        const thanPlain = getPlainMeta(chart.palaces[m.thanPos].key).plain;

        kpiEl.innerHTML = `
            <article class="tuvi-kpi">
                <span class="tuvi-kpi__label">1. Khí Chất &amp; Nền Tảng</span>
                <strong class="tuvi-kpi__value">${escapeHtml(m.napAm)}</strong>
                <span class="tuvi-kpi__pill">${escapeHtml(m.menhCucRelation.label)}</span>
                <p class="tuvi-kpi__sub">${escapeHtml(m.menhCucRelation.summary)}</p>
            </article>
            <article class="tuvi-kpi">
                <span class="tuvi-kpi__label">2. Trọng Tâm Sau Tuổi 30</span>
                <strong class="tuvi-kpi__value">${escapeHtml(thanPlain)} (${escapeHtml(m.thanCuPalace)})</strong>
                <span class="tuvi-kpi__pill">Chủ tinh: ${escapeHtml(m.menhChu)} • ${escapeHtml(m.thanChu)}</span>
                <p class="tuvi-kpi__sub">${escapeHtml(m.thanCuNote)}</p>
            </article>
            <article class="tuvi-kpi">
                <span class="tuvi-kpi__label">3. Mảng Vượng Nhất Lá Số</span>
                <strong class="tuvi-kpi__value">${escapeHtml(getPlainMeta(topPalace.key).plain)} (${topPalace.score}/100)</strong>
                <div class="tuvi-kpi__pills-wrap">
                    <button type="button" class="tuvi-kpi__mini-btn" data-tuvi-jump-chi="${topPalace.chiIdx}">Soi cung ${escapeHtml(topPalace.name)}</button>
                    <button type="button" class="tuvi-kpi__mini-btn tuvi-inline-cta" data-tuvi-open-deep="${topPalace.chiIdx}"><span>Đọc phân tích sâu</span> ${ARROW_RIGHT_ICO}</button>
                </div>
                <p class="tuvi-kpi__sub">Lĩnh vực bạn dễ tạo lợi thế tự nhiên và đạt kết quả rõ rệt nhất.</p>
            </article>
            <article class="tuvi-kpi">
                <span class="tuvi-kpi__label">4. Từ Khóa Năm ${m.viewYear}</span>
                <strong class="tuvi-kpi__value">${escapeHtml(getPlainMeta(tvP.key).plain)} (${m.tuoiMu}t)</strong>
                <div class="tuvi-kpi__pills-wrap">
                    <button type="button" class="tuvi-kpi__mini-btn" data-tuvi-jump-chi="${dvP.chiIdx}">10 năm: ${escapeHtml(getPlainMeta(dvP.key).plain)}</button>
                    <button type="button" class="tuvi-kpi__mini-btn" data-tuvi-jump-chi="${tvP.chiIdx}">Năm ${m.viewYear}: ${tvP.score}/100</button>
                </div>
                <p class="tuvi-kpi__sub">Chặng 10 năm định hướng dài hạn, Tiểu Vận định rõ tâm điểm năm nay.</p>
            </article>
        `;
    };

    const renderDaiVanTimeline = (chart) => {
        const track = document.getElementById("tuvi-daivan-timeline");
        const badge = document.getElementById("tuvi-timeline-current-badge");
        if (!track) return;

        const m = chart.meta;
        const activeDv = chart.palaces[m.activeDaiVanChi];
        if (badge) {
            badge.textContent = `Hiện tại (${m.tuoiMu}t): ${getPlainMeta(activeDv.key).plain} (${activeDv.daiVanStart}–${activeDv.daiVanEnd})`;
        }

        const orderedByAge = [...chart.palaces].sort((a, b) => a.daiVanStart - b.daiVanStart);
        track.innerHTML = orderedByAge
            .map((p, idx) => {
                const pm = getPlainMeta(p.key);
                const isCurr = p.chiIdx === m.activeDaiVanChi;
                const scoreCls = getScoreClass(p.score);
                return `
                    <button type="button" class="tuvi-timeline__item tuvi-anim-rise${isCurr ? " is-current" : ""}"
                        style="animation-delay: ${(idx * 0.035).toFixed(3)}s"
                        data-tuvi-jump-chi="${p.chiIdx}" data-tuvi-timeline-chi="${p.chiIdx}" role="listitem">
                        <div class="tuvi-timeline__top">
                            <span class="tuvi-timeline__age">${p.daiVanStart}–${p.daiVanEnd} tuổi</span>
                            <span class="tuvi-timeline__score ${scoreCls}">${p.score}đ</span>
                        </div>
                        <div class="tuvi-timeline__main">
                            <span class="tuvi-timeline__ico-box">${getPalaceIconHtml(p.key, "")}</span>
                            <div>
                                <strong class="tuvi-timeline__palace">${escapeHtml(pm.plain)}</strong>
                                <span class="tuvi-timeline__meta">${escapeHtml(p.name)} • ${escapeHtml(p.chiName)}</span>
                            </div>
                        </div>
                        <div class="tuvi-timeline__bar"><span class="${scoreCls}" style="width: ${p.score}%"></span></div>
                    </button>`;
            })
            .join("");
    };

    const renderSelectedPalaceInsight = (chiIdx) => {
        const card = document.getElementById("tuvi-selected-palace-card");
        if (!card || !currentChart || !window.TuViEngine || !window.TuViData) return;

        const p = currentChart.palaces[chiIdx];
        const pm = getPlainMeta(p.key);
        const rel = window.TuViEngine.getRelatedPalaces(chiIdx);
        const opp = currentChart.palaces[rel.opposite];
        const t1 = currentChart.palaces[rel.triads[0]];
        const t2 = currentChart.palaces[rel.triads[1]];

        const coreList = [...p.chinhTinh, ...p.catTinh];
        const cautionList = [...p.satTinh, ...p.luuNien];
        const allList = [...p.chinhTinh, ...p.catTinh, ...p.satTinh, ...p.trungTinh, ...p.luuNien];
        const activeList = activeDetailTab === "caution" ? cautionList : activeDetailTab === "all" ? allList : coreList;

        const starCardsHtml = activeList.length
            ? activeList
                  .map((s) => {
                      const def = window.TuViData.STARS[s.id];
                      const bName = s.brightness ? window.TuViData.BRIGHTNESS_LABELS[s.brightness]?.name : "";
                      const elClass = s.category === "luu" ? "is-luu" : `is-${s.element}`;
                      return `
                        <button type="button" class="tuvi-detail__star-card" data-tuvi-star="${s.id}" data-tuvi-star-chi="${p.chiIdx}">
                            <div class="tuvi-detail__star-card-head">
                                <strong class="${elClass}">${escapeHtml(s.name)}</strong>
                                <span>${escapeHtml(bName || def?.group || "")}</span>
                            </div>
                            <p>${escapeHtml(def?.short || "")}</p>
                        </button>`;
                  })
                  .join("")
            : `<p class="tuvi-detail__role">Không có sao thuộc nhóm này tại mảng ${escapeHtml(pm.plain)}.</p>`;

        const oneLiner = window.TuViNarrator?.getPalaceOneLiner(currentChart, chiIdx) || p.role;
        const scoreCls = getScoreClass(p.score);
        const radius = 40;
        const circumference = (2 * Math.PI * radius).toFixed(1);

        card.innerHTML = `
            <header class="tuvi-card__head">
                <div>
                    <h2 class="tuvi-card__title">${escapeHtml(pm.plain)} - ${escapeHtml(p.name)} (${escapeHtml(p.canChi)})${p.isThan ? " • Thân Cư" : ""}</h2>
                    <p class="tuvi-card__sub">${escapeHtml(pm.theme)} • Lưu Nguyệt Tháng ${p.luuNguyet}</p>
                </div>
                <span class="tuvi-card__badge">ĐV: ${p.daiVanStart}–${p.daiVanEnd} tuổi</span>
            </header>
            <div class="tuvi-detail__hero">
                <div class="tuvi-detail__ring ${scoreCls}" aria-label="Điểm năng lượng ${p.score} trên 100">
                    <svg viewBox="0 0 100 100">
                        <circle class="tuvi-detail__ring-track" cx="50" cy="50" r="${radius}"></circle>
                        <circle class="tuvi-detail__ring-progress" id="tuvi-detail-ring-progress" cx="50" cy="50" r="${radius}"
                            stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"></circle>
                    </svg>
                    <div class="tuvi-detail__ring-center">
                        <span class="tuvi-detail__ring-val" id="tuvi-detail-ring-val">0</span>
                        <span class="tuvi-detail__ring-max">/100</span>
                    </div>
                </div>
                <div class="tuvi-detail__hero-info">
                    <span class="tuvi-detail__rating">${escapeHtml(p.rating)}</span>
                    <p class="tuvi-detail__role">${escapeHtml(oneLiner)}</p>
                </div>
            </div>
            <div class="tuvi-detail__deep-bar">
                <div class="tuvi-detail__rel-chips">
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${opp.chiIdx}">Đối diện: ${escapeHtml(getPlainMeta(opp.key).plain)}</button>
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${t1.chiIdx}">Bổ trợ: ${escapeHtml(getPlainMeta(t1.key).plain)}</button>
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${t2.chiIdx}">Bổ trợ: ${escapeHtml(getPlainMeta(t2.key).plain)}</button>
                </div>
                <button type="button" class="tuvi-btn tuvi-btn--soft" data-tuvi-open-deep="${p.chiIdx}">
                    <span>Phân tích chuyên sâu ${escapeHtml(pm.plain)}</span> ${ARROW_RIGHT_ICO}
                </button>
            </div>
            <div class="tuvi-detail__tabs" role="tablist" aria-label="Lọc danh sách sao trong cung">
                <button type="button" class="tuvi-detail__tab${activeDetailTab === "core" ? " is-active" : ""}" data-tuvi-detail-tab="core" role="tab" aria-selected="${activeDetailTab === "core"}">Sao Hỗ Trợ (${coreList.length})</button>
                <button type="button" class="tuvi-detail__tab${activeDetailTab === "caution" ? " is-active" : ""}" data-tuvi-detail-tab="caution" role="tab" aria-selected="${activeDetailTab === "caution"}">Thử Thách &amp; Năm (${cautionList.length})</button>
                <button type="button" class="tuvi-detail__tab${activeDetailTab === "all" ? " is-active" : ""}" data-tuvi-detail-tab="all" role="tab" aria-selected="${activeDetailTab === "all"}">Tất cả (${allList.length})</button>
            </div>
            <div class="tuvi-detail__star-grid">${starCardsHtml}</div>
        `;
        animateSelectedRing(p.score);
    };

    const renderPatternsAndHan = (chart) => {
        const countEl = document.getElementById("tuvi-pattern-count");
        const listEl = document.getElementById("tuvi-pattern-list");
        const yearTitleEl = document.getElementById("tuvi-year-summary-title");
        const yearAgeEl = document.getElementById("tuvi-year-summary-age");
        const hanBoxEl = document.getElementById("tuvi-han-summary");

        if (countEl) countEl.textContent = String(chart.patterns.length);
        if (listEl) {
            listEl.innerHTML = chart.patterns.length
                ? chart.patterns
                      .map(
                          (pat) => `
                        <div class="tuvi-pattern tuvi-pattern--${escapeHtml(pat.type)}">
                            <h3 class="tuvi-pattern__name">${escapeHtml(pat.name)}</h3>
                            <p class="tuvi-pattern__desc">${escapeHtml(pat.desc)}</p>
                        </div>`,
                      )
                      .join("")
                : `<p class="tuvi-detail__role">Lá số cân bằng ôn hòa, không thiên lệch cực đoan theo một cách cục đơn lẻ.</p>`;
        }

        const m = chart.meta;
        const tvP = chart.palaces[m.activeTieuVanChi];
        if (yearTitleEl) yearTitleEl.textContent = String(m.viewYear);
        if (yearAgeEl) yearAgeEl.textContent = `${m.tuoiMu} tuổi mụ • ${m.viewYearCanChi}`;

        if (hanBoxEl) {
            const luuItems = [];
            chart.palaces.forEach((p) => {
                p.luuNien.forEach((s) => {
                    luuItems.push({ starName: s.name, plainPalace: getPlainMeta(p.key).plain, chiIdx: p.chiIdx });
                });
            });
            hanBoxEl.innerHTML = `
                <p class="tuvi-han-summary__note">
                    Năm <strong>${m.viewYear}</strong>, trọng tâm biến động rơi vào mảng <strong>${escapeHtml(getPlainMeta(tvP.key).plain)}</strong> (cung ${escapeHtml(tvP.name)}). Bấm từng sao Lưu Niên để chiếu thẳng lên bàn:
                </p>
                <div class="tuvi-han-summary__luu-grid">
                    ${luuItems
                        .map(
                            (it) =>
                                `<button type="button" class="tuvi-han-summary__luu-btn" data-tuvi-jump-chi="${it.chiIdx}"><strong>${escapeHtml(it.starName)}</strong><span>${escapeHtml(it.plainPalace)}</span></button>`,
                        )
                        .join("")}
                </div>`;
        }
        requestAnimationFrame(() => syncGlider("tuvi-side-tabs"));
    };

    const selectPalace = (chiIdx, { scrollIntoView = false } = {}) => {
        if (!currentChart || !window.TuViEngine) return;
        selectedChiIdx = ((Number(chiIdx) % 12) + 12) % 12;
        const rel = window.TuViEngine.getRelatedPalaces(selectedChiIdx);

        document.querySelectorAll(".tuvi-palace").forEach((el) => {
            const c = Number(el.dataset.tuviChi);
            el.classList.toggle("is-selected", c === rel.self);
            el.classList.toggle("is-opposite", c === rel.opposite);
            el.classList.toggle("is-triad", rel.triads.includes(c));
        });
        document.querySelectorAll("[data-tuvi-jump-chi]").forEach((btn) => {
            if (btn.classList.contains("tuvi-palace-pills__btn")) {
                btn.classList.toggle("is-active", Number(btn.dataset.tuviJumpChi) === rel.self);
            }
        });
        document.querySelectorAll("[data-tuvi-timeline-chi]").forEach((btn) => {
            btn.classList.toggle("is-selected", Number(btn.dataset.tuviTimelineChi) === rel.self);
        });

        drawTamHopLines(selectedChiIdx);
        renderRayLegend(selectedChiIdx);
        renderCenterFocus(selectedChiIdx);
        renderSelectedPalaceInsight(selectedChiIdx);

        if (scrollIntoView) {
            const target =
                window.innerWidth < 992
                    ? document.querySelector(`.tuvi-palace[data-tuvi-chi="${selectedChiIdx}"]`)
                    : document.getElementById("tuvi-board-grid");
            target?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    };

    // ==================== 9. QUẢN LÝ 3 MODAL ====================
    const unlockTuViScroll = () => {
        document.documentElement.classList.remove("is-tuvi-modal-open");
        document.body.classList.remove("is-tuvi-modal-open");
        document.body.style.overflow = "";
    };
    const openModalById = (id) => {
        hideStarTooltip();
        const modal = document.getElementById(id);
        if (!modal) return;
        if (!lastFocusedBeforeModal) lastFocusedBeforeModal = document.activeElement;
        document.querySelectorAll(".tuvi-modal").forEach((m) => {
            if (m.id !== id) m.hidden = true;
        });
        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: id } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-tuvi-modal-open");
        document.body.classList.add("is-tuvi-modal-open");
        modal.querySelector(".tuvi-modal__close")?.focus();
    };
    const closeModalById = (id, { restoreFocus = true } = {}) => {
        const modal = document.getElementById(id);
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (!document.querySelector(".tuvi-modal:not([hidden])")) {
            unlockTuViScroll();
            if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
                lastFocusedBeforeModal.focus();
                lastFocusedBeforeModal = null;
            }
        }
    };
    const closeAllModals = ({ restoreFocus = true } = {}) => {
        const hadOpen = Boolean(document.querySelector(".tuvi-modal:not([hidden])"));
        document.querySelectorAll(".tuvi-modal").forEach((m) => (m.hidden = true));
        unlockTuViScroll();
        if (hadOpen && restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openStarModal = (starId, palaceChi) => {
        const def = window.TuViData?.STARS?.[starId];
        if (!def || !currentChart) return;
        const palace = currentChart.palaces[palaceChi];
        const pm = palace ? getPlainMeta(palace.key) : null;
        const elMeta = window.TuViData.ELEMENT_META[def.element];
        const bArr = window.TuViData.STAR_BRIGHTNESS[starId];
        const bCode = bArr ? bArr[palaceChi] : "";
        const bMeta = bCode ? window.TuViData.BRIGHTNESS_LABELS[bCode] : null;

        document.getElementById("tuvi-star-modal-group").textContent = def.group;
        const titleEl = document.getElementById("tuvi-star-modal-title");
        titleEl.textContent = def.name;
        titleEl.className = `tuvi-modal__title ${def.category === "luu" ? "is-luu" : `is-${def.element}`}`;

        document.getElementById("tuvi-star-modal-meta").innerHTML = [
            `<span class="tuvi-modal__pill">${escapeHtml(elMeta?.label || "Ngũ Hành")}</span>`,
            palace
                ? `<span class="tuvi-modal__pill">Tại mảng ${escapeHtml(pm.plain)} (${escapeHtml(palace.name)})</span>`
                : "",
            bMeta
                ? `<span class="tuvi-modal__pill">Độ sáng: ${escapeHtml(bMeta.name)} (${escapeHtml(bMeta.code)})</span>`
                : "",
        ]
            .filter(Boolean)
            .join("");

        const contextText = window.TuViNarrator?.getStarPalaceContext(def, palace, bCode) || "";
        document.getElementById("tuvi-star-modal-short").textContent = def.short;
        const ctxEl = document.getElementById("tuvi-star-modal-context");
        if (ctxEl) {
            ctxEl.textContent = contextText;
            ctxEl.hidden = !contextText;
        }
        document.getElementById("tuvi-star-modal-desc").textContent = def.desc;
        activeModalStarText = `Sao ${def.name}, thuộc ${def.group}, ${elMeta?.label || ""}${bMeta ? `, trạng thái ${bMeta.name}` : ""}. ${def.short}. ${contextText} ${def.desc}`;
        openModalById("tuvi-star-modal");
    };

    const openGuideModal = () => {
        const grid = document.getElementById("tuvi-guide-grid");
        const steps = window.TuViNarrator?.GUIDE_STEPS || [];
        if (grid && !grid.children.length) {
            grid.innerHTML = steps
                .map(
                    (item) => `
                    <article class="tuvi-guide__card">
                        <div class="tuvi-guide__head">
                            <span class="tuvi-guide__step">${escapeHtml(item.step)}</span>
                            <h4 class="tuvi-guide__title">${escapeHtml(item.title)}</h4>
                        </div>
                        <p class="tuvi-guide__summary">${escapeHtml(item.summary)}</p>
                        <ul class="tuvi-guide__list">${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
                    </article>`,
                )
                .join("");
        }
        openModalById("tuvi-guide-modal");
    };

    const openPalaceDeepModal = (chiIdx) => {
        if (!currentChart || !window.TuViNarrator) return;
        const deep = window.TuViNarrator.analyzePalaceDeep(currentChart, chiIdx);
        if (!deep) return;
        const p = deep.palace;
        const pm = deep.plainMeta;

        document.getElementById("tuvi-palace-modal-badge").textContent =
            `${p.score}/100 (${p.rating}) • ĐV: ${p.daiVanStart}–${p.daiVanEnd} tuổi`;
        document.getElementById("tuvi-palace-modal-title").textContent =
            `${pm.plain} - ${p.name} (${p.canChi})${p.isThan ? " • Thân Cư" : ""}`;

        const bodyEl = document.getElementById("tuvi-palace-modal-body");
        if (bodyEl) {
            bodyEl.innerHTML = `
                <div class="tuvi-deep">
                    <div class="tuvi-deep__box"><h4>1. Bức Tranh Tổng Thể</h4>${deep.overview.map((t) => `<p>${escapeHtml(t)}</p>`).join("")}</div>
                    <div class="tuvi-deep__cols">
                        <div class="tuvi-deep__box tuvi-deep__box--good"><h4>2. Điểm Mạnh &amp; Thuận Lợi</h4><ul>${deep.strengths.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul></div>
                        <div class="tuvi-deep__box tuvi-deep__box--caution"><h4>3. Rủi Ro &amp; Lưu Ý</h4><ul>${deep.cautions.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul></div>
                    </div>
                    <div class="tuvi-deep__box tuvi-deep__box--advice"><h4>4. Gợi Ý Hành Động Thực Tế</h4><ul>${deep.advice.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul></div>
                </div>`;
        }
        activePalaceModalText = deep.ttsText;
        openModalById("tuvi-palace-modal");
    };

    // ==================== 10. KHỞI TẠO & GẮN SỰ KIỆN ====================
    const rebuildChart = ({ keepSelected = false } = {}) => {
        if (!window.TuViEngine) return;
        persistState();

        const chart = window.TuViEngine.buildChart({
            name: formState.name,
            gender: formState.gender,
            calendarMode: formState.calendarMode,
            day: formState.day,
            month: formState.month,
            year: formState.year,
            isLeap: formState.isLeap,
            hourChiIdx: formState.hourChiIdx,
            viewYear: formState.viewYear,
        });
        if (!chart) return;

        currentChart = chart;
        if (!keepSelected) activeHeroStarIdx = 0;
        renderPlainReadingView(chart);
        renderCenterPanel(chart);
        renderBoard(chart);
        renderKpiCards(chart);
        renderDaiVanTimeline(chart);
        renderPatternsAndHan(chart);
        selectPalace(keepSelected ? selectedChiIdx : chart.meta.menhPos);
    };

    const initTuViPage = () => {
        if (!document.getElementById("tuvi-board-grid")) return;
        if (!window.LunarEngine || !window.TuViData || !window.TuViEngine) return;

        loadInitialState();

        if (window.BentoPicker?.createDatePicker) {
            datePickerApi = window.BentoPicker.createDatePicker(
                "tuvi-date-picker",
                {
                    day: formState.day,
                    month: formState.month,
                    year: formState.year,
                    mode: formState.calendarMode,
                    isLeap: formState.isLeap,
                },
                (next) => {
                    formState.day = next.day;
                    formState.month = next.month;
                    formState.year = next.year;
                    rebuildChart();
                },
                {
                    showLabels: true,
                    dayLabel: "Ngày sinh",
                    monthLabel: "Tháng sinh",
                    yearLabel: "Năm sinh",
                    alignYearRight: false,
                },
            );
        }

        syncFormUI();
        rebuildChart();

        window.TTS_PAGE_PROVIDER = () => {
            if (!currentChart) return null;
            const text =
                activeViewMode === "plain" && currentPlainReading
                    ? currentPlainReading.fullTtsText
                    : currentChart.overviewTtsText;
            return {
                title: `Lá số Tử Vi ${currentChart.meta.name}`,
                text,
                audioKey: "",
            };
        };

        switchViewMode("plain");
        switchSideTab("patterns");
        if (hasSavedOrShared) setFormExpanded(false);

        requestAnimationFrame(syncAllGliders);
        document.fonts?.ready?.then(syncAllGliders);
        window.addEventListener("resize", syncAllGliders);

        document.getElementById("tuvi-btn-guide")?.addEventListener("click", openGuideModal);
        document.getElementById("tuvi-guide-go-plain")?.addEventListener("click", () => {
            closeModalById("tuvi-guide-modal");
            switchViewMode("plain");
            document.getElementById("tuvi-view-plain")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        document.getElementById("tuvi-btn-toggle-form")?.addEventListener("click", () => {
            const panel = document.getElementById("tuvi-form-panel");
            if (panel) setFormExpanded(panel.hidden);
        });

        const formEl = document.getElementById("tuvi-form");
        const nameInput = document.getElementById("tuvi-input-name");
        const leapCheck = document.getElementById("tuvi-input-leap");

        formEl?.addEventListener("submit", (e) => {
            e.preventDefault();
            formState.name = nameInput?.value.trim() || "Đương số";
            rebuildChart();
            setFormExpanded(false);
            document
                .getElementById(activeViewMode === "plain" ? "tuvi-view-plain" : "tuvi-board-grid")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        nameInput?.addEventListener("input", () => {
            formState.name = nameInput.value.trim() || "Đương số";
            if (currentChart) {
                currentChart.meta.name = formState.name;
                renderCenterPanel(currentChart);
                const heroTitle = document.querySelector(".tuvi-plain__title");
                if (heroTitle) heroTitle.textContent = `${formState.name} — Tuổi ${currentChart.meta.yearCanChi}`;
            }
            persistState();
        });

        document.getElementById("tuvi-gender-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-gender]");
            if (!btn) return;
            formState.gender = btn.dataset.tuviGender === "female" ? "female" : "male";
            window.BentoPicker?.syncSegmented("tuvi-gender-seg", formState.gender === "female" ? 1 : 0);
            rebuildChart();
        });

        document.getElementById("tuvi-calmode-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-calmode]");
            if (!btn) return;
            const nextMode = btn.dataset.tuviCalmode === "lunar" ? "lunar" : "solar";
            if (nextMode === formState.calendarMode) return;
            formState.calendarMode = nextMode;
            if (nextMode === "solar") formState.isLeap = false;
            syncFormUI();
            rebuildChart();
        });

        leapCheck?.addEventListener("change", () => {
            formState.isLeap = Boolean(leapCheck.checked);
            datePickerApi?.setState({ isLeap: formState.isLeap });
            rebuildChart();
        });

        const hourPicker = document.getElementById("tuvi-hour-picker");
        hourPicker?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-hour]");
            if (!btn) return;
            e.stopPropagation();
            formState.hourChiIdx = Number(btn.dataset.tuviHour);
            window.BentoPicker?.closeAll ? window.BentoPicker.closeAll() : hourPicker.removeAttribute("open");
            renderHourPickerOptions();
            rebuildChart();
        });

        const stepViewYear = (delta) => {
            formState.viewYear = Math.max(1900, Math.min(2100, formState.viewYear + delta));
            const viewLabel = document.getElementById("tuvi-view-year-label");
            if (viewLabel) viewLabel.textContent = `${formState.viewYear} • ${getYearCanChi(formState.viewYear)}`;
            rebuildChart({ keepSelected: true });
        };
        document.getElementById("tuvi-view-year-prev")?.addEventListener("click", () => stepViewYear(-1));
        document.getElementById("tuvi-view-year-next")?.addEventListener("click", () => stepViewYear(1));

        const board = document.getElementById("tuvi-board-grid");
        document.getElementById("tuvi-density-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-density]");
            if (!btn) return;
            board?.classList.toggle("hide-phutinh", btn.dataset.tuviDensity !== "full");
            document.querySelectorAll("[data-tuvi-density]").forEach((b) => {
                const active = b === btn;
                b.classList.toggle("is-active", active);
                b.setAttribute("aria-checked", String(active));
            });
            syncGlider("tuvi-density-seg");
        });

        document.getElementById("tuvi-toggle-luunien")?.addEventListener("click", (e) => {
            const btn = e.currentTarget;
            const next = !btn.classList.contains("is-active");
            btn.classList.toggle("is-active", next);
            btn.setAttribute("aria-pressed", String(next));
            board?.classList.toggle("hide-luunien", !next);
        });

        document.getElementById("tuvi-toggle-lines")?.addEventListener("click", (e) => {
            const btn = e.currentTarget;
            const next = !btn.classList.contains("is-active");
            btn.classList.toggle("is-active", next);
            btn.setAttribute("aria-pressed", String(next));
            board?.classList.toggle("hide-lines", !next);
        });

        document.getElementById("tuvi-btn-today")?.addEventListener("click", () => {
            const d = new Date();
            const h = d.getHours();
            Object.assign(formState, {
                calendarMode: "solar",
                day: d.getDate(),
                month: d.getMonth() + 1,
                year: d.getFullYear(),
                isLeap: false,
                hourChiIdx: h === 23 ? 0 : Math.floor((h + 1) / 2),
                viewYear: d.getFullYear(),
            });
            syncFormUI();
            rebuildChart();
        });

        document.getElementById("tuvi-btn-print")?.addEventListener("click", () => window.print());
        document.getElementById("tuvi-btn-speak")?.addEventListener("click", () => {
            if (!currentChart || !window.TTSReader) return;
            const text =
                activeViewMode === "plain" && currentPlainReading
                    ? currentPlainReading.fullTtsText
                    : currentChart.overviewTtsText;
            window.TTSReader.speak(text, `Lá số Tử Vi ${currentChart.meta.name}`);
        });

        const openTuViShareDialog = async (triggerBtn = null) => {
            const url = new URL(window.location.href);
            url.searchParams.set("name", formState.name);
            url.searchParams.set(
                "date",
                `${formState.year}-${String(formState.month).padStart(2, "0")}-${String(formState.day).padStart(2, "0")}`,
            );
            url.searchParams.set("hour", window.TuViEngine.HOUR_KEYS[formState.hourChiIdx]);
            url.searchParams.set("gender", formState.gender);
            url.searchParams.set("mode", formState.calendarMode);
            url.searchParams.set("view", String(formState.viewYear));
            if (formState.calendarMode === "lunar" && formState.isLeap) url.searchParams.set("leap", "1");
            else url.searchParams.delete("leap");

            const shareUrl = url.toString();
            try {
                window.history.replaceState(null, "", shareUrl);
            } catch {
                // Bỏ qua khi mở qua file://
            }

            const m = currentChart?.meta;
            const mainStarsLabel = currentHeroStars.map((s) => s.name).join(" – ");
            const payload = {
                badge: m ? `Tử Vi Nam Phái • ${m.yinYangGender} • Hạn ${m.viewYear}` : "Tử Vi Nam Phái (110 Sao)",
                title: m ? `Lá số Tử Vi ${m.name} — Tuổi ${m.yearCanChi}` : "Lá số Tử Vi Nam Phái",
                text: m
                    ? `${m.napAm} • ${m.cuc.name}${mainStarsLabel ? ` • Chủ Mệnh: ${mainStarsLabel}` : ""}`
                    : "An lá số Tử Vi Nam Phái 110 sao và luận giải 6 trụ cột cuộc đời tại Lịch Phong Thủy.",
                url: shareUrl,
            };

            if (typeof window.BentoUI?.openShareModal === "function") {
                window.BentoUI.openShareModal(payload);
                return;
            }

            const copied =
                typeof window.BentoUI?.copyTextSafe === "function"
                    ? await window.BentoUI.copyTextSafe(shareUrl)
                    : await navigator.clipboard
                          .writeText(shareUrl)
                          .then(() => true)
                          .catch(() => false);
            const span = triggerBtn?.querySelector("span");
            if (span && copied) {
                const prev = span.textContent;
                span.textContent = "Đã sao chép link!";
                setTimeout(() => (span.textContent = prev), 2000);
            }
        };

        document.getElementById("tuvi-btn-share")?.addEventListener("click", (e) => {
            openTuViShareDialog(e.currentTarget);
        });

        if (window.matchMedia?.("(hover: hover)")?.matches) {
            document.addEventListener("mouseover", (e) => {
                const starBtn = e.target.closest(".tuvi-board [data-tuvi-star]");
                if (starBtn) showStarTooltip(starBtn);
            });
            document.addEventListener("mouseout", (e) => {
                const starBtn = e.target.closest(".tuvi-board [data-tuvi-star]");
                if (starBtn && !starBtn.contains(e.relatedTarget)) hideStarTooltip();
            });
            window.addEventListener("scroll", hideStarTooltip, { passive: true });
        }

        document.addEventListener("click", (e) => {
            const closeBtn = e.target.closest("[data-tuvi-close-modal]");
            if (closeBtn) {
                closeModalById(closeBtn.dataset.tuviCloseModal);
                return;
            }
            const heroStarBtn = e.target.closest("[data-tuvi-hero-star]");
            if (heroStarBtn) {
                const nextIdx = Number(heroStarBtn.dataset.tuviHeroStar);
                if (Number.isFinite(nextIdx) && currentHeroStars[nextIdx]) {
                    activeHeroStarIdx = nextIdx;
                    document.querySelectorAll("[data-tuvi-hero-star]").forEach((b, i) => {
                        const act = i === activeHeroStarIdx;
                        b.classList.toggle("is-active", act);
                        b.setAttribute("aria-pressed", String(act));
                    });
                    loadHeroCardSvg(currentHeroStars[activeHeroStarIdx]);
                }
                return;
            }
            const viewBtn = e.target.closest("[data-tuvi-view]");
            if (viewBtn) {
                switchViewMode(viewBtn.dataset.tuviView);
                return;
            }
            const sideTabBtn = e.target.closest("[data-tuvi-side-tab]");
            if (sideTabBtn) {
                switchSideTab(sideTabBtn.dataset.tuviSideTab);
                return;
            }
            const shareTrigger = e.target.closest("[data-tuvi-open-share]");
            if (shareTrigger) {
                openTuViShareDialog(shareTrigger);
                return;
            }
            if (e.target.closest("#tuvi-btn-speak-plain") && currentPlainReading && window.TTSReader) {
                window.TTSReader.speak(currentPlainReading.fullTtsText, `Luận giải Tử Vi ${currentChart.meta.name}`);
                return;
            }
            const deepBtn = e.target.closest("[data-tuvi-open-deep]");
            if (deepBtn) {
                openPalaceDeepModal(Number(deepBtn.dataset.tuviOpenDeep));
                return;
            }
            const inspectBtn = e.target.closest("[data-tuvi-inspect-board]");
            if (inspectBtn) {
                const chi = Number(inspectBtn.dataset.tuviInspectBoard);
                switchViewMode("board");
                selectPalace(chi, { scrollIntoView: true });
                return;
            }
            const starBtn = e.target.closest("[data-tuvi-star]");
            if (starBtn) {
                e.stopPropagation();
                openStarModal(starBtn.dataset.tuviStar, Number(starBtn.dataset.tuviStarChi));
                return;
            }
            const tabBtn = e.target.closest("[data-tuvi-detail-tab]");
            if (tabBtn) {
                activeDetailTab = tabBtn.dataset.tuviDetailTab || "core";
                renderSelectedPalaceInsight(selectedChiIdx);
                return;
            }
            const jumpBtn = e.target.closest("[data-tuvi-jump-chi]");
            if (jumpBtn) {
                const shouldScroll =
                    jumpBtn.classList.contains("tuvi-timeline__item") ||
                    jumpBtn.classList.contains("tuvi-han-summary__luu-btn") ||
                    jumpBtn.classList.contains("tuvi-kpi__mini-btn") ||
                    window.innerWidth < 992;
                selectPalace(Number(jumpBtn.dataset.tuviJumpChi), { scrollIntoView: shouldScroll });
                return;
            }
            const palaceEl = e.target.closest(".tuvi-palace[data-tuvi-chi]");
            if (palaceEl) selectPalace(Number(palaceEl.dataset.tuviChi));
        });

        board?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const palaceEl = e.target.closest(".tuvi-palace[data-tuvi-chi]");
            if (palaceEl && e.target === palaceEl) {
                e.preventDefault();
                selectPalace(Number(palaceEl.dataset.tuviChi));
            }
        });

        document.getElementById("tuvi-star-modal-speak")?.addEventListener("click", () => {
            if (activeModalStarText && window.TTSReader)
                window.TTSReader.speak(activeModalStarText, "Giải nghĩa sao Tử Vi");
        });
        document.getElementById("tuvi-palace-modal-speak")?.addEventListener("click", () => {
            if (activePalaceModalText && window.TTSReader)
                window.TTSReader.speak(activePalaceModalText, "Luận giải chuyên sâu Tử Vi");
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeAllModals();
        });
        window.addEventListener("ui:close-overlays", (e) => {
            const except = e.detail?.except || "";
            if (!["tuvi-star-modal", "tuvi-guide-modal", "tuvi-palace-modal"].includes(except)) {
                closeAllModals({ restoreFocus: false });
            }
        });
        window.addEventListener("converter-jump-to-date", (e) => {
            const d = e?.detail;
            if (!d) return;
            Object.assign(formState, {
                calendarMode: "solar",
                day: Number(d.day) || formState.day,
                month: Number(d.month) || formState.month,
                year: Number(d.year) || formState.year,
                isLeap: false,
            });
            syncFormUI();
            rebuildChart();
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTuViPage);
    } else {
        initTuViPage();
    }
})();
