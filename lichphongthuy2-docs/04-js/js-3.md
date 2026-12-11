### util-core.js

```js
// assets/js/utilities/util-core.js
// Lõi Utilities: Kế thừa window.AppUtils, Lazy-load template, Segmented Sub-navbar,
// Shared Lightbox (800x1200 + chiều ngược), Singleton Modal, AudioContext tái sử dụng
// & createBentoDatePicker chuẩn .bento-picker (Hướng A: tìm năm nhanh + Can Chi năm)
(() => {
    const App = window.AppUtils || {};

    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";
    const DEFAULT_CAT = "clock";
    const DEFAULT_SUB = "stopwatch";

    const CARD_IMG_EXT = "webp";
    const CARD_IMG_WIDTH = 800;
    const CARD_IMG_HEIGHT = 1200;
    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = CARD_IMG_EXT;
    const ICHING_IMG_DIR = "./assets/images/iching";
    const NUMEROLOGY_IMG_DIR = "./assets/images/numerology";
    const ICHING_ICON_DIR = "./assets/icons/iching";
    const HOROSCOPE_ICON_DIR = "./assets/icons/horoscope";

    const CAN_FALLBACK = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI_FALLBACK = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const SUB_NAV_MAP = {
        clock: [
            { id: "stopwatch", label: "Đồng hồ bấm giờ" },
            { id: "timer", label: "Đồng hồ đếm ngược" },
            { id: "alarm", label: "Đồng hồ báo thức" },
        ],
        converter: [],
        solarterm: [],
        divination: [
            { id: "iching", label: "Rút Quẻ Kinh Dịch" },
            { id: "tarot", label: "Rút Bài Tarot" },
        ],
        history: [],
        horoscope: [],
        datediff: [
            { id: "diff", label: "Đếm số ngày" },
            { id: "add", label: "+ Cộng thêm ngày" },
            { id: "sub", label: "− Trừ ngày" },
        ],
        numerology: [
            { id: "num-personal", label: "Con Số Chủ Đạo & Biểu Đồ 3x3" },
            { id: "num-calendar", label: "Tính Con Số Năng Lượng Của Ngày" },
        ],
        biorhythm: [],
        fengshui: [
            { id: "fs-all", label: "Tất cả Từ điển" },
            { id: "fs-napam", label: "Nạp Âm Ngũ Hành" },
            { id: "fs-lucdieu", label: "Khổng Minh Lục Diệu" },
            { id: "fs-bagua", label: "Bát Quái Hậu Thiên" },
        ],
    };

    const pad = App.pad || ((n, len = 2) => String(n ?? 0).padStart(len, "0"));

    const escapeHtml =
        App.escapeHtml ||
        ((str) =>
            String(str ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;"));

    const setText =
        App.setText ||
        ((target, text) => {
            const el = typeof target === "string" ? document.getElementById(target) : target;
            if (el) el.textContent = text ?? "";
        });

    const setHtml = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };

    const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
    };

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const getYearCanChi = (year) => {
        const can = window.LunarEngine?.THIEN_CAN || CAN_FALLBACK;
        const chi = window.LunarEngine?.DIA_CHI || CHI_FALLBACK;
        return `${can[(((year + 6) % 10) + 10) % 10]} ${chi[(((year + 8) % 12) + 12) % 12]}`;
    };

    const resolveCardImageUrl = (basePath, ext = CARD_IMG_EXT) => {
        if (typeof App.resolveAssetUrl === "function") return App.resolveAssetUrl(basePath, ext);
        if (!basePath) return "";
        const normalized = String(basePath).trim().startsWith("/")
            ? `.${String(basePath).trim()}`
            : String(basePath).trim();
        if (/\.svg$/i.test(normalized)) return normalized;
        return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
    };

    const extractArrayFromJson = (data) => {
        if (Array.isArray(data)) return data;
        if (data && typeof data === "object") {
            for (const key of ["cards", "hexagrams", "items", "data", "list", "results"]) {
                if (Array.isArray(data[key])) return data[key];
            }
            const firstArr = Object.values(data).find((v) => Array.isArray(v));
            if (firstArr) return firstArr;
        }
        return [];
    };

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${title}</strong>
            <span class="bento-tooltip__desc">${desc}</span>
            <span class="bento-tooltip__tag">${tagLabel} &#8594;</span>
        </span>
    `;

    const fetchJsonSafe = async (url, fallback) => {
        try {
            const res = await fetch(url);
            if (!res.ok) {
                console.warn(`[UtilHub] Không thể nạp ${url} (HTTP ${res.status}), dùng dữ liệu dự phòng.`);
                return fallback;
            }
            const data = await res.json();
            const list = extractArrayFromJson(data);
            return list.length ? list : fallback;
        } catch (err) {
            console.warn(`[UtilHub] Lỗi đọc/parse JSON tại ${url}:`, err.message);
            return fallback;
        }
    };

    const runSafe = (label, fn, ...args) => {
        try {
            return fn(...args);
        } catch (err) {
            console.error(`[UtilHub][${label}] Lỗi thực thi module:`, err);
            return undefined;
        }
    };

    // ==================== 1. HỆ THỐNG ÂM THANH (TÁI SỬ DỤNG AUDIOCONTEXT) ====================
    let activeAudioPlayer = null;
    let sharedAudioCtx = null;
    let bellPlayingUntil = 0;

    const isAudioPlaying = () =>
        Boolean(activeAudioPlayer && !activeAudioPlayer.paused) || Date.now() < bellPlayingUntil;

    const stopCurrentAudio = () => {
        bellPlayingUntil = 0;
        if (activeAudioPlayer) {
            activeAudioPlayer.pause();
            activeAudioPlayer.currentTime = 0;
            activeAudioPlayer = null;
        }
    };

    const playSynthesizedBell = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
                sharedAudioCtx = new AudioCtx();
            }
            if (sharedAudioCtx.state === "suspended") {
                sharedAudioCtx.resume().catch(() => {});
            }

            const now = sharedAudioCtx.currentTime;
            bellPlayingUntil = Date.now() + 950;
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
                const osc = sharedAudioCtx.createOscillator();
                const gain = sharedAudioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, now + idx * 0.14);
                gain.gain.setValueAtTime(0.2, now + idx * 0.14);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.48);
                osc.connect(gain);
                gain.connect(sharedAudioCtx.destination);
                osc.start(now + idx * 0.14);
                osc.stop(now + idx * 0.14 + 0.48);
            });
        } catch (e) {
            // Trình duyệt chặn autoplay
        }
    };

    const playSoundEffect = (customUrl = "", { onEnded } = {}) => {
        stopCurrentAudio();
        if (customUrl) {
            try {
                const player = new Audio(customUrl);
                activeAudioPlayer = player;
                player.addEventListener("ended", () => {
                    if (activeAudioPlayer === player) activeAudioPlayer = null;
                    if (typeof onEnded === "function") onEnded();
                });
                player.play().catch(() => {
                    if (activeAudioPlayer === player) activeAudioPlayer = null;
                    playSynthesizedBell();
                });
                return;
            } catch (e) {
                playSynthesizedBell();
                return;
            }
        }
        playSynthesizedBell();
    };

    // ==================== 2. SHARED CARD LIGHTBOX (KINH DỊCH, TAROT, THẦN SỐ HỌC) ====================
    let lastFocusedBeforeLightbox = null;

    const closeCardLightbox = () => {
        const lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox || !lightbox.classList.contains("is-open")) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
            lastFocusedBeforeLightbox.focus();
            lastFocusedBeforeLightbox = null;
        }
    };

    const openCardLightbox = (imgSrc, captionText = "", { reversed = false, alt = "" } = {}) => {
        if (!imgSrc) return;
        let lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.id = "util-card-lightbox";
            lightbox.className = "util-card-lightbox";
            lightbox.setAttribute("role", "dialog");
            lightbox.setAttribute("aria-modal", "true");
            lightbox.setAttribute("aria-hidden", "true");
            lightbox.innerHTML = `
                <div class="util-card-lightbox__backdrop" data-lightbox-close></div>
                <div class="util-card-lightbox__stage">
                    <button type="button" class="util-card-lightbox__close" data-lightbox-close aria-label="Đóng ảnh phóng to">&times;</button>
                    <img class="util-card-lightbox__img" alt="" width="${CARD_IMG_WIDTH}" height="${CARD_IMG_HEIGHT}" />
                    <p class="util-card-lightbox__caption"></p>
                </div>
            `;
            document.body.appendChild(lightbox);

            lightbox.addEventListener("click", (e) => {
                if (e.target.closest("[data-lightbox-close]")) closeCardLightbox();
            });
        }

        lastFocusedBeforeLightbox = document.activeElement;
        const img = lightbox.querySelector(".util-card-lightbox__img");
        const cap = lightbox.querySelector(".util-card-lightbox__caption");
        if (img) {
            img.src = imgSrc;
            img.alt = alt || captionText || "Ảnh phóng to lá bài";
            img.classList.toggle("is-reversed", Boolean(reversed));
        }
        if (cap) {
            cap.textContent = captionText;
            cap.hidden = !captionText;
        }

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightbox.querySelector(".util-card-lightbox__close")?.focus();
    };

    // ==================== 3. SINGLETON MODAL (#util-detail-modal) ====================
    let modalSlideUrls = [];
    let modalSlideIdx = 0;
    let lastFocusedBeforeModal = null;

    const closeUtilModal = () => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        const mediaStage = document.getElementById("util-modal-media-stage");
        if (mediaStage) {
            mediaStage.innerHTML = "";
            mediaStage.hidden = true;
        }
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openUtilModal = ({
        category = "Tiện Ích Vạn Niên",
        title = "",
        visualHtml = "",
        isFilteredVisual = false,
        pills = [],
        box1Title = "Ý nghĩa & Nội dung chi tiết",
        desc = "",
        box2Title = "Lời khuyên ứng dụng & Ghi chú",
        advice = "",
        actionHref = "./day.html",
        actionLabel = "Xem thêm trên Lịch Ngày",
        actionTarget = "_self",
        mediaSlides = [],
        videoUrl = "",
    }) => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal) return;

        lastFocusedBeforeModal = document.activeElement;

        setText("util-modal-category", category);
        setText("util-modal-title", title);
        setText("util-modal-box1-title", box1Title);
        setText("util-modal-desc", desc);
        setText("util-modal-box2-title", box2Title);
        setText("util-modal-advice", advice);
        setText("util-modal-action-label", actionLabel);

        const actionLink = document.getElementById("util-modal-action-link");
        if (actionLink) {
            actionLink.setAttribute("href", actionHref);
            actionLink.setAttribute("target", actionTarget);
            if (actionTarget === "_blank") actionLink.setAttribute("rel", "noopener noreferrer");
            else actionLink.removeAttribute("rel");
        }

        const visualEl = document.getElementById("util-modal-visual");
        if (visualEl) {
            visualEl.classList.toggle("is-zodiac-filtered", Boolean(isFilteredVisual));
            visualEl.innerHTML = visualHtml;
        }

        const pillsEl = document.getElementById("util-modal-pills");
        if (pillsEl) {
            pillsEl.innerHTML = pills
                .map(
                    (p, i) =>
                        `<span class="day-term-modal__pill ${i === 0 ? "day-term-modal__pill--highlight" : ""}">${p}</span>`,
                )
                .join("");
        }

        const mediaStage = document.getElementById("util-modal-media-stage");
        if (mediaStage) {
            if (videoUrl) {
                mediaStage.hidden = false;
                mediaStage.innerHTML = `<video src="${videoUrl}" controls autoplay muted playsinline></video>`;
            } else if (mediaSlides && mediaSlides.length > 0) {
                modalSlideUrls = mediaSlides;
                modalSlideIdx = 0;
                mediaStage.hidden = false;
                const renderSlide = () => {
                    mediaStage.innerHTML = `
                        <img src="${modalSlideUrls[modalSlideIdx]}" alt="${escapeHtml(title)}" onerror="this.src='${DEFAULT_COVER_IMG}'" />
                        ${
                            modalSlideUrls.length > 1
                                ? `
                            <div class="util-modal-media__controls">
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-prev">&#10094; Ảnh trước</button>
                                <span class="util-modal-media__slide-btn">${modalSlideIdx + 1} / ${modalSlideUrls.length}</span>
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-next">Ảnh tiếp &#10095;</button>
                            </div>
                        `
                                : ""
                        }
                    `;
                    document.getElementById("util-slide-prev")?.addEventListener("click", () => {
                        modalSlideIdx = (modalSlideIdx - 1 + modalSlideUrls.length) % modalSlideUrls.length;
                        renderSlide();
                    });
                    document.getElementById("util-slide-next")?.addEventListener("click", () => {
                        modalSlideIdx = (modalSlideIdx + 1) % modalSlideUrls.length;
                        renderSlide();
                    });
                };
                renderSlide();
            } else {
                mediaStage.hidden = true;
                mediaStage.innerHTML = "";
            }
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("util-modal-close")?.focus();
    };

    // ==================== 4. ĐỒNG BỘ ARIA-EXPANDED & BENTO DATE PICKER (CHUẨN HƯỚNG A) ====================
    const syncDetailsAriaExpanded = (scopeEl) => {
        if (!scopeEl) return;
        scopeEl.querySelectorAll("details.bento-picker, details.bazi-picker").forEach((dd) => {
            if (dd.dataset.ariaSynced === "true") return;
            dd.dataset.ariaSynced = "true";

            const summary = dd.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(dd.open));

            dd.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(dd.open));
                if (dd.open) {
                    document
                        .querySelectorAll("details.bento-picker[open], details.bazi-picker[open]")
                        .forEach((other) => {
                            if (other !== dd) other.removeAttribute("open");
                        });
                }
            });
        });
    };

    const createBentoDatePicker = (containerId, initialDate, onChangeCallback, options = {}) => {
        const container = document.getElementById(containerId);
        if (!container) return null;

        const { showLabels = false, minYear = 1900, maxYear = 2100, alignYearRight = true, size = "" } = options;

        const state = {
            day: Number(initialDate?.day) || 15,
            month: Number(initialDate?.month) || 11,
            year: Number(initialDate?.year) || new Date().getFullYear(),
            mode: initialDate?.mode === "lunar" ? "lunar" : "solar",
            isLeap: Boolean(initialDate?.isLeap),
            yearStart: Math.floor((Number(initialDate?.year) || new Date().getFullYear()) / 12) * 12,
        };

        const dayListId = `${containerId}-day-list`;
        const monthListId = `${containerId}-month-list`;
        const yearListId = `${containerId}-year-list`;
        const sizeClass = size === "sm" ? " bento-picker--sm" : "";

        const buildYearOptionsHtml = (searchRaw = "") => {
            const q = String(searchRaw || "").trim();
            const qSlug = toSlug(q);
            let years = [];

            if (q) {
                for (let y = minYear; y <= maxYear; y++) {
                    const cc = getYearCanChi(y);
                    if (String(y).includes(q) || (qSlug && toSlug(cc).includes(qSlug))) {
                        years.push(y);
                        if (years.length >= 12) break;
                    }
                }
                if (!years.length) {
                    return `<li class="bento-picker__full-row"><button type="button" class="bento-picker__option bento-picker__option--dashed" disabled>Không tìm thấy năm "${escapeHtml(q)}"</button></li>`;
                }
            } else {
                const start = Math.max(minYear, Math.min(maxYear - 11, state.yearStart));
                state.yearStart = start;
                for (let y = start; y < start + 12 && y <= maxYear; y++) {
                    years.push(y);
                }
            }

            return years
                .map((y) => {
                    const isSel = y === state.year;
                    const cc = getYearCanChi(y);
                    return `
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="${isSel}"
                                class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}"
                                data-bp-year="${y}"
                            >
                                <span>${y}</span>
                                <small>${escapeHtml(cc)}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");
        };

        const render = () => {
            const maxDays = state.mode === "lunar" ? 30 : new Date(state.year, state.month, 0).getDate();
            if (state.day > maxDays) state.day = maxDays;

            let daysHtml = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === state.day;
                daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option ${isSel ? "is-selected" : ""}" data-bp-day="${d}">${pad(d)}</button></li>`;
            }

            let monthsHtml = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === state.month;
                monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option ${isSel ? "is-selected" : ""}" data-bp-month="${m}">Tháng ${pad(m)}</button></li>`;
            }

            const monthLabelText = `Tháng ${pad(state.month)}${state.mode === "lunar" && state.isLeap ? " (Nhuận)" : ""}`;
            const yearsHtml = buildYearOptionsHtml("");
            const yearRangeText = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;

            const dayDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="day">
                    <summary class="bento-picker__summary" aria-label="Chọn ngày, hiện tại Ngày ${pad(state.day)}" aria-expanded="false" aria-controls="${dayListId}">
                        <span class="bento-picker__summary-text">Ngày ${pad(state.day)}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--days">
                        <div class="bento-picker__head">Chọn ngày trong tháng</div>
                        <ul class="bento-picker__grid bento-picker__grid--days" id="${dayListId}" role="listbox" aria-label="Danh sách ngày">${daysHtml}</ul>
                    </div>
                </details>
            `;

            const monthDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="month">
                    <summary class="bento-picker__summary" aria-label="Chọn tháng, hiện tại ${monthLabelText}" aria-expanded="false" aria-controls="${monthListId}">
                        <span class="bento-picker__summary-text">${monthLabelText}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--months">
                        <div class="bento-picker__head">Chọn tháng (1 – 12)</div>
                        <ul class="bento-picker__grid bento-picker__grid--months" id="${monthListId}" role="listbox" aria-label="Danh sách tháng">${monthsHtml}</ul>
                    </div>
                </details>
            `;

            const yearDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="year">
                    <summary class="bento-picker__summary" aria-label="Chọn năm, hiện tại Năm ${state.year}" aria-expanded="false" aria-controls="${yearListId}">
                        <span class="bento-picker__summary-text">Năm ${state.year}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--years${alignYearRight ? " bento-picker__popover--align-right" : ""}">
                        <div class="bento-picker__search-wrap">
                            <input
                                type="search"
                                class="bento-picker__search"
                                data-bp-year-search
                                placeholder="Gõ năm hoặc Can Chi (vd: 1987, Bính Ngọ)..."
                                aria-label="Tìm nhanh năm theo số hoặc Can Chi"
                            />
                        </div>
                        <div class="bento-picker__nav" data-bp-year-nav>
                            <button type="button" class="bento-picker__step" data-bp-yrange="-12" aria-label="Lùi 12 năm">&#10094;</button>
                            <span class="bento-picker__range" data-bp-year-range>${yearRangeText}</span>
                            <button type="button" class="bento-picker__step" data-bp-yrange="12" aria-label="Tiến 12 năm">&#10095;</button>
                        </div>
                        <ul class="bento-picker__grid bento-picker__grid--years" id="${yearListId}" data-bp-year-grid role="listbox" aria-label="Danh sách năm">${yearsHtml}</ul>
                    </div>
                </details>
            `;

            container.innerHTML = showLabels
                ? `
                    <div class="util-field"><span class="util-field__label">Chọn Ngày</span>${dayDetails}</div>
                    <div class="util-field"><span class="util-field__label">Chọn Tháng</span>${monthDetails}</div>
                    <div class="util-field"><span class="util-field__label">Chọn Năm</span>${yearDetails}</div>
                `
                : `${dayDetails}${monthDetails}${yearDetails}`;

            syncDetailsAriaExpanded(container);
        };

        const updateYearGridInPlace = (searchVal = "") => {
            const gridEl = container.querySelector("[data-bp-year-grid]");
            const rangeEl = container.querySelector("[data-bp-year-range]");
            const navEl = container.querySelector("[data-bp-year-nav]");
            if (gridEl) gridEl.innerHTML = buildYearOptionsHtml(searchVal);
            if (rangeEl) rangeEl.textContent = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;
            if (navEl) navEl.hidden = Boolean(String(searchVal || "").trim());
        };

        container.addEventListener("input", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput) return;
            updateYearGridInPlace(searchInput.value);
        });

        container.addEventListener("keydown", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput || e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = container.querySelector("[data-bp-year-grid] [data-bp-year]");
            if (firstMatch) firstMatch.click();
        });

        container.addEventListener("click", (e) => {
            if (e.target.closest("[data-bp-year-search]")) {
                e.stopPropagation();
                return;
            }

            const rBtn = e.target.closest("[data-bp-yrange]");
            if (rBtn) {
                e.stopPropagation();
                state.yearStart = Math.max(
                    minYear,
                    Math.min(maxYear - 11, state.yearStart + Number(rBtn.dataset.bpYrange)),
                );
                updateYearGridInPlace("");
                return;
            }

            const dBtn = e.target.closest("[data-bp-day]");
            const mBtn = e.target.closest("[data-bp-month]");
            const yBtn = e.target.closest("[data-bp-year]");

            if (dBtn) state.day = Number(dBtn.dataset.bpDay);
            else if (mBtn) state.month = Number(mBtn.dataset.bpMonth);
            else if (yBtn) {
                state.year = Number(yBtn.dataset.bpYear);
                state.yearStart = Math.floor(state.year / 12) * 12;
            } else {
                return;
            }

            e.stopPropagation();
            render();
            if (typeof onChangeCallback === "function") onChangeCallback({ ...state });
        });

        render();
        return {
            getState: () => ({ ...state }),
            setState: (next = {}) => {
                if (next.day !== undefined) state.day = Number(next.day);
                if (next.month !== undefined) state.month = Number(next.month);
                if (next.year !== undefined) {
                    state.year = Number(next.year);
                    state.yearStart = Math.floor(state.year / 12) * 12;
                }
                if (next.mode !== undefined) state.mode = next.mode === "lunar" ? "lunar" : "solar";
                if (next.isLeap !== undefined) state.isLeap = Boolean(next.isLeap);
                render();
            },
        };
    };

    // ==================== 5. LAZY-LOAD TEMPLATE & DUAL-NAVBAR ====================
    let isCoreBooted = false;
    let activeCat = DEFAULT_CAT;
    let activeSub = DEFAULT_SUB;
    let currentRouteState = { cat: DEFAULT_CAT, sub: DEFAULT_SUB, highlight: "" };

    const legacyModuleCallbacks = [];
    const keyedModules = new Map();
    const pendingTemplateFetches = new Map();
    const routeChangeListeners = [];
    const modalClickHandlers = [];

    const runKeyedModuleIfReady = (key, targetEl) => {
        const list = keyedModules.get(key);
        if (!list || !targetEl) return;
        list.forEach((entry, idx) => {
            if (entry.initialized) return;
            entry.initialized = true;
            runSafe(`module:${key}#${idx}`, entry.fn, targetEl);
        });
    };

    const loadTemplateIntoElement = async (el) => {
        if (!el) return false;
        const tplUrl = el.dataset.template;
        if (!tplUrl) return true;
        if (el.dataset.loaded === "true") return true;

        if (pendingTemplateFetches.has(tplUrl)) {
            return pendingTemplateFetches.get(tplUrl);
        }

        el.setAttribute("aria-busy", "true");
        const task = (async () => {
            try {
                const res = await fetch(tplUrl);
                if (!res.ok) throw new Error(`HTTP ${res.status} khi nạp ${tplUrl}`);
                const html = await res.text();
                el.innerHTML = html;
                el.dataset.loaded = "true";
                el.setAttribute("aria-busy", "false");
                syncDetailsAriaExpanded(el);
                return true;
            } catch (err) {
                console.error(`[UtilHub] Không nạp được template "${tplUrl}":`, err.message);
                el.setAttribute("aria-busy", "false");
                el.innerHTML = `<div class="util-card"><p class="util-data-table__empty">Không thể tải giao diện công cụ (<code>${escapeHtml(tplUrl)}</code>). Vui lòng kiểm tra lại đường dẫn file.</p></div>`;
                return false;
            } finally {
                pendingTemplateFetches.delete(tplUrl);
            }
        })();

        pendingTemplateFetches.set(tplUrl, task);
        return task;
    };

    const ensureActiveViewLoaded = async (catKey, subKey) => {
        const panel = document.querySelector(`.util-panel[data-panel-cat="${catKey}"]`);
        if (!panel) return;

        const panelReady = await loadTemplateIntoElement(panel);
        if (panelReady) {
            runKeyedModuleIfReady(catKey, panel);
        }

        if (subKey) {
            const subPanel = panel.querySelector(`.util-subpanel[data-subpanel="${subKey}"]`);
            if (subPanel) {
                const subReady = await loadTemplateIntoElement(subPanel);
                if (subReady) {
                    runKeyedModuleIfReady(subKey, subPanel);
                    runKeyedModuleIfReady(`${catKey}/${subKey}`, subPanel);
                }
            }
        }
    };

    const toggleMobileUtilMenu = (forceClose = false) => {
        const nav = document.getElementById("util-primary-nav");
        const burger = document.getElementById("util-burger-btn");
        const backdrop = document.getElementById("util-mobile-backdrop");
        if (!nav || !burger || !backdrop) return;

        const nextState = forceClose ? false : !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", nextState);
        burger.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burger.setAttribute("aria-expanded", String(nextState));
        document.body.style.overflow = nextState ? "hidden" : "";
    };

    const bindDragToScrollNav = () => {
        const slider = document.getElementById("util-primary-nav-list");
        const prevBtn = document.getElementById("util-nav-prev");
        const nextBtn = document.getElementById("util-nav-next");
        if (!slider) return;

        let isDown = false;
        let isDragged = false;
        let startX = 0;
        let scrollLeft = 0;

        slider.addEventListener("mousedown", (e) => {
            if (e.button !== 0) return;
            isDown = true;
            isDragged = false;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        const stopDrag = () => {
            isDown = false;
            setTimeout(() => slider.classList.remove("is-dragging"), 40);
        };

        slider.addEventListener("mouseleave", stopDrag);
        slider.addEventListener("mouseup", stopDrag);

        slider.addEventListener("mousemove", (e) => {
            if (!isDown) return;
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.6;
            if (Math.abs(walk) > 6) {
                isDragged = true;
                slider.classList.add("is-dragging");
                e.preventDefault();
                slider.scrollLeft = scrollLeft - walk;
            }
        });

        slider.addEventListener(
            "click",
            (e) => {
                if (isDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                    isDragged = false;
                }
            },
            true,
        );

        prevBtn?.addEventListener("click", () => slider.scrollBy({ left: -260, behavior: "smooth" }));
        nextBtn?.addEventListener("click", () => slider.scrollBy({ left: 260, behavior: "smooth" }));
    };

    const renderSubNavbar = (catKey, subItems, currentSub) => {
        const subBar = document.getElementById("util-subnav-bar");
        const subList = document.getElementById("util-subnav-list");
        if (!subBar || !subList) return;

        if (!subItems.length) {
            subBar.hidden = true;
            return;
        }

        subBar.hidden = false;
        const activeIndex = Math.max(
            0,
            subItems.findIndex((item) => item.id === currentSub),
        );

        if (subList.dataset.renderedCat === catKey) {
            subList.style.setProperty("--seg-index", String(activeIndex));
            subList.querySelectorAll("[data-util-sub]").forEach((el) => {
                const isMatch = el.dataset.utilSub === currentSub;
                el.classList.toggle("is-active", isMatch);
                if (isMatch) el.setAttribute("aria-current", "page");
                else el.removeAttribute("aria-current");
            });
            return;
        }

        subList.dataset.renderedCat = catKey;
        subList.style.setProperty("--seg-count", String(subItems.length));
        subList.style.setProperty("--seg-index", String(activeIndex));
        subList.innerHTML = subItems
            .map((item) => {
                const isMatch = item.id === currentSub;
                const href =
                    catKey === DEFAULT_CAT && item.id === DEFAULT_SUB ? "./utilities.html" : `#${catKey}/${item.id}`;
                return `
                    <a
                        href="${href}"
                        class="segmented-control__item util-sub-nav__link ${isMatch ? "is-active" : ""}"
                        ${isMatch ? 'aria-current="page"' : ""}
                        data-util-sub="${item.id}"
                    >
                        <span>${item.label}</span>
                    </a>
                `;
            })
            .join("");
    };

    const switchCategoryAndSub = async (
        catKey,
        subKey = "",
        { syncUrl = true, replace = false, highlight = "" } = {},
    ) => {
        activeCat = SUB_NAV_MAP[catKey] ? catKey : DEFAULT_CAT;
        const subItems = SUB_NAV_MAP[activeCat] || [];
        const hasValidSub = subItems.some((item) => item.id === subKey);
        activeSub = hasValidSub ? subKey : (subItems[0]?.id ?? "");
        currentRouteState = { cat: activeCat, sub: activeSub, highlight };

        const mainEl = document.getElementById("main");
        if (mainEl) {
            mainEl.dataset.activeCat = activeCat;
            mainEl.dataset.activeSub = activeSub;
        }

        if (syncUrl) {
            const isDefaultRoute = activeCat === DEFAULT_CAT && activeSub === DEFAULT_SUB && !highlight;
            const nextHash = isDefaultRoute ? "" : activeSub ? `#${activeCat}/${activeSub}` : `#${activeCat}`;
            if (window.location.hash !== nextHash) {
                const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
                if (replace) window.history.replaceState({ cat: activeCat, sub: activeSub }, "", nextUrl);
                else window.history.pushState({ cat: activeCat, sub: activeSub }, "", nextUrl);
            }
        }

        document.querySelectorAll("[data-util-cat]").forEach((link) => {
            const isMatch = link.dataset.utilCat === activeCat;
            link.classList.toggle("is-active", isMatch);
            if (isMatch) {
                link.setAttribute("aria-current", "page");
                link.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
            } else {
                link.removeAttribute("aria-current");
            }
        });

        renderSubNavbar(activeCat, subItems, activeSub);

        document.querySelectorAll(".util-panel").forEach((panel) => {
            panel.hidden = panel.dataset.panelCat !== activeCat;
        });

        await ensureActiveViewLoaded(activeCat, activeSub);

        const currentPanel = document.querySelector(`.util-panel[data-panel-cat="${activeCat}"]`);
        if (currentPanel && activeCat !== "datediff" && activeCat !== "fengshui") {
            currentPanel.querySelectorAll(".util-subpanel").forEach((sp) => {
                sp.hidden = sp.dataset.subpanel !== activeSub;
            });
        }

        routeChangeListeners.forEach((fn, idx) => runSafe(`routeListener#${idx}`, fn, currentRouteState));
        toggleMobileUtilMenu(true);
    };

    const resolveRouteFromUrl = () => {
        const rawHash = window.location.hash.replace(/^#/, "").trim();
        if (rawHash) {
            if (rawHash === "ic-catalog-section")
                return { cat: "divination", sub: "iching", highlight: "", hasExplicitUrl: true };
            if (rawHash === "tr-catalog-section")
                return { cat: "divination", sub: "tarot", highlight: "", hasExplicitUrl: true };

            const [hashCat, hashSub = ""] = rawHash.split("/");
            if (SUB_NAV_MAP[hashCat]) return { cat: hashCat, sub: hashSub, highlight: "", hasExplicitUrl: true };

            for (const [catKey, subs] of Object.entries(SUB_NAV_MAP)) {
                if (subs.some((s) => s.id === hashCat)) {
                    return { cat: catKey, sub: hashCat, highlight: "", hasExplicitUrl: true };
                }
            }
        }

        const params = new URLSearchParams(window.location.search);
        const napamParam = params.get("napam");
        const lucdieuParam = params.get("lucdieu") || params.get("direction");
        const baguaParam = params.get("bagua");
        const termParam = params.get("term");
        const tabParam = params.get("tab");

        if (napamParam) return { cat: "fengshui", sub: "fs-napam", highlight: napamParam, hasExplicitUrl: true };
        if (lucdieuParam) return { cat: "fengshui", sub: "fs-lucdieu", highlight: lucdieuParam, hasExplicitUrl: true };
        if (baguaParam) return { cat: "fengshui", sub: "fs-bagua", highlight: baguaParam, hasExplicitUrl: true };
        if (termParam || tabParam === "solarterm")
            return { cat: "solarterm", sub: "", highlight: "", hasExplicitUrl: true };
        if (tabParam === "tarot") return { cat: "divination", sub: "tarot", highlight: "", hasExplicitUrl: true };
        if (tabParam === "iching") return { cat: "divination", sub: "iching", highlight: "", hasExplicitUrl: true };
        if (tabParam === "horoscope") return { cat: "horoscope", sub: "", highlight: "", hasExplicitUrl: true };
        if (tabParam === "napam" || tabParam === "lucdieu" || tabParam === "truc-sao") {
            return { cat: "fengshui", sub: "fs-all", highlight: "", hasExplicitUrl: true };
        }
        if (tabParam && SUB_NAV_MAP[tabParam]) return { cat: tabParam, sub: "", highlight: "", hasExplicitUrl: true };

        return { cat: DEFAULT_CAT, sub: DEFAULT_SUB, highlight: "", hasExplicitUrl: false };
    };

    // ==================== 6. BOOTSTRAP TOÀN TRANG UTILITIES ====================
    const initUtilitiesCore = () => {
        const mainEl = document.getElementById("main");
        if (!mainEl || mainEl.dataset.utilBound === "true") return;
        mainEl.dataset.utilBound = "true";
        isCoreBooted = true;

        bindDragToScrollNav();
        syncDetailsAriaExpanded(mainEl);

        // Bấm ra ngoài bất kỳ vùng .bento-picker nào thì tự đóng popover
        document.addEventListener("click", (e) => {
            if (e.target.closest("details.bento-picker, details.bazi-picker")) return;
            document.querySelectorAll("details.bento-picker[open], details.bazi-picker[open]").forEach((dd) => {
                dd.removeAttribute("open");
            });
        });

        const stickyHeader = document.getElementById("util-sticky-header");
        if (stickyHeader) {
            const onScroll = () => stickyHeader.classList.toggle("util-header--scrolled", window.scrollY > 24);
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }

        legacyModuleCallbacks.forEach((initFn, idx) => runSafe(`legacyModule#${idx}`, initFn, mainEl));

        const initialRoute = resolveRouteFromUrl();
        switchCategoryAndSub(initialRoute.cat, initialRoute.sub, {
            syncUrl: initialRoute.hasExplicitUrl,
            replace: true,
            highlight: initialRoute.highlight,
        });

        const syncFromLocation = () => {
            const route = resolveRouteFromUrl();
            switchCategoryAndSub(route.cat, route.sub, { syncUrl: false, highlight: route.highlight });
        };
        window.addEventListener("popstate", syncFromLocation);
        window.addEventListener("hashchange", syncFromLocation);

        document.getElementById("util-burger-btn")?.addEventListener("click", () => toggleMobileUtilMenu());
        document.getElementById("util-mobile-backdrop")?.addEventListener("click", () => toggleMobileUtilMenu(true));

        document.getElementById("util-primary-nav-list")?.addEventListener("click", (e) => {
            const link = e.target.closest("[data-util-cat]");
            if (!link) return;
            e.preventDefault();
            switchCategoryAndSub(link.dataset.utilCat);
        });

        document.getElementById("util-subnav-list")?.addEventListener("click", (e) => {
            const subLink = e.target.closest("[data-util-sub]");
            if (!subLink) return;
            e.preventDefault();
            switchCategoryAndSub(activeCat, subLink.dataset.utilSub);
        });

        document.getElementById("util-open-modal-btn")?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") window.openConverterModal(true);
            else document.getElementById("widget-trigger-btn")?.click();
        });

        mainEl.addEventListener("click", (e) => {
            const stepBtn = e.target.closest("[data-step-target]");
            if (stepBtn) {
                const inputEl = document.getElementById(stepBtn.dataset.stepTarget);
                if (!inputEl) return;
                const step = Number(stepBtn.dataset.step || 1);
                const min = Number(inputEl.min || 0);
                const max = Number(inputEl.max || 9999);
                const nextVal = Math.min(max, Math.max(min, Number(inputEl.value || 0) + step));
                inputEl.value = String(nextVal);
                inputEl.dispatchEvent(new Event("input", { bubbles: true }));
                return;
            }

            for (let i = 0; i < modalClickHandlers.length; i++) {
                const handled = runSafe(`modalHandler#${i}`, modalClickHandlers[i], e);
                if (handled === true) return;
            }
        });

        mainEl.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const interactiveCard = e.target.closest(
                "#ic-catalog-grid [data-hex-num], [data-ic-modal='current'], [data-sign-key], [data-tarot-modal], [data-tarot-zoom], [data-conv-card], [data-st-idx], [data-st-slug], [data-hi-idx], [data-num-modal], [data-num-card-id], [data-bio-key], [data-fs-idx]",
            );
            if (!interactiveCard) return;
            e.preventDefault();
            interactiveCard.click();
        });

        document.getElementById("util-modal-close")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-cancel")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-backdrop")?.addEventListener("click", closeUtilModal);
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const lightbox = document.getElementById("util-card-lightbox");
            if (lightbox && lightbox.classList.contains("is-open")) {
                closeCardLightbox();
                return;
            }
            const modal = document.getElementById("util-detail-modal");
            if (modal && !modal.hidden) closeUtilModal();
        });
    };

    window.UtilHub = {
        DEFAULT_COVER_IMG,
        CARD_IMG_EXT,
        CARD_IMG_WIDTH,
        CARD_IMG_HEIGHT,
        TAROT_IMG_DIR,
        TAROT_IMG_EXT,
        ICHING_IMG_DIR,
        NUMEROLOGY_IMG_DIR,
        ICHING_ICON_DIR,
        HOROSCOPE_ICON_DIR,
        pad,
        escapeHtml,
        setText,
        setHtml,
        setAttr,
        toSlug,
        getYearCanChi,
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        playSoundEffect,
        stopCurrentAudio,
        isAudioPlaying,
        openCardLightbox,
        closeCardLightbox,
        openUtilModal,
        closeUtilModal,
        createBentoDatePicker,
        switchCategoryAndSub,
        registerModule: (keyOrFn, maybeFn) => {
            if (typeof keyOrFn === "string" && typeof maybeFn === "function") {
                if (!keyedModules.has(keyOrFn)) keyedModules.set(keyOrFn, []);
                keyedModules.get(keyOrFn).push({ fn: maybeFn, initialized: false });
                if (
                    isCoreBooted &&
                    (activeCat === keyOrFn || activeSub === keyOrFn || `${activeCat}/${activeSub}` === keyOrFn)
                ) {
                    ensureActiveViewLoaded(activeCat, activeSub);
                }
                return;
            }
            if (typeof keyOrFn === "function") {
                legacyModuleCallbacks.push(keyOrFn);
                if (isCoreBooted) {
                    const mainEl = document.getElementById("main");
                    if (mainEl) runSafe("lateLegacyModule", keyOrFn, mainEl);
                }
            }
        },
        onRouteChange: (fn) => {
            if (typeof fn !== "function") return;
            routeChangeListeners.push(fn);
            if (isCoreBooted) runSafe("lateRouteListener", fn, currentRouteState);
        },
        registerModalHandler: (fn) => {
            if (typeof fn === "function") modalClickHandlers.push(fn);
        },
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initUtilitiesCore);
    } else {
        initUtilitiesCore();
    }
})();
```

### util-calendar.js

```js
// assets/js/utilities/util-calendar.js
// Mục 2 (Đổi ngày Âm-Dương dùng chung createBentoDatePicker Hướng A + Tháng Nhuận + 6 Modal riêng),
// Mục 3 (24 Tiết khí nối SolarTermsShared + TermModal + Đếm ngược tiết kế tiếp),
// Mục 7 (Đếm số ngày phân rã Năm/Tháng/Ngày + Đảo mốc + Cộng/Trừ ngày với chip mốc nhanh)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        pad,
        escapeHtml,
        setText,
        setAttr,
        toSlug,
        getYearCanChi,
        buildBentoTooltipHtml,
        openUtilModal,
        createBentoDatePicker,
    } = Hub;

    const getElementKey = (elementInfo) => {
        if (!elementInfo) return "earth";
        if (elementInfo.key) return elementInfo.key;
        const iconName = String(elementInfo.icon || "").toLowerCase();
        const match = iconName.match(/(metal|wood|water|fire|earth)/);
        return match ? match[1] : "earth";
    };

    // ==================== MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG TẠI CHỖ ====================
    let ucDatePicker = null;
    let ucMode = "solar2lunar";
    let ucIsLeap = false;
    let lastConvertedContext = null;

    const syncUcModeControls = () => {
        const segEl = document.getElementById("uc-mode-segmented");
        const leapWrap = document.getElementById("uc-leap-wrap");
        const leapToggle = document.getElementById("uc-leap-toggle");
        const isLunarInput = ucMode === "lunar2solar";

        if (segEl) {
            segEl.style.setProperty("--seg-index", isLunarInput ? "1" : "0");
            segEl.querySelectorAll("[data-uc-mode]").forEach((btn) => {
                const isMatch = btn.dataset.ucMode === ucMode;
                btn.classList.toggle("is-active", isMatch);
                btn.setAttribute("aria-selected", String(isMatch));
            });
        }

        if (leapWrap) leapWrap.hidden = !isLunarInput;
        if (leapToggle) {
            leapToggle.classList.toggle("is-on", ucIsLeap);
            leapToggle.setAttribute("aria-checked", String(ucIsLeap));
        }
    };

    const renderInlineConverter = () => {
        const grid = document.getElementById("uc-result-grid");
        const noteEl = document.getElementById("uc-leap-note");
        if (!grid || !ucDatePicker || !window.LunarEngine) return;

        const { day: ucDay, month: ucMonth, year: ucYear } = ucDatePicker.getState();
        let sDay = ucDay;
        let sMonth = ucMonth;
        let sYear = ucYear;
        let warningMsg = "";

        if (ucMode === "lunar2solar") {
            const conv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, ucIsLeap ? 1 : 0);
            const isValid = conv && conv.sDay > 0 && conv.sMonth > 0 && conv.sYear > 0;

            if (isValid) {
                const verify = window.LunarEngine.getFullDayInfo(conv.sDay, conv.sMonth, conv.sYear);
                if (ucIsLeap && (!verify.lunarLeap || verify.lunarMonth !== ucMonth)) {
                    warningMsg = `Năm Âm lịch ${ucYear} không có tháng ${pad(ucMonth)} nhuận — đang hiển thị kết quả tháng ${pad(ucMonth)} thường.`;
                    const normalConv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, 0);
                    if (normalConv && normalConv.sDay > 0) {
                        sDay = normalConv.sDay;
                        sMonth = normalConv.sMonth;
                        sYear = normalConv.sYear;
                    }
                } else {
                    sDay = conv.sDay;
                    sMonth = conv.sMonth;
                    sYear = conv.sYear;
                }
            } else if (ucIsLeap) {
                warningMsg = `Năm Âm lịch ${ucYear} không có tháng ${pad(ucMonth)} nhuận — đang hiển thị kết quả tháng ${pad(ucMonth)} thường.`;
                const normalConv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, 0);
                if (normalConv && normalConv.sDay > 0) {
                    sDay = normalConv.sDay;
                    sMonth = normalConv.sMonth;
                    sYear = normalConv.sYear;
                }
            }
        }

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        if (!warningMsg && ucMode === "lunar2solar" && ucDay === 30 && info.lunarDay !== 30) {
            warningMsg = `Tháng ${pad(ucMonth)}/${ucYear} Âm lịch là tháng thiếu (29 ngày) — ngày 30 tự động chuyển sang ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)} Âm lịch.`;
        }

        if (noteEl) {
            noteEl.textContent = warningMsg;
            noteEl.hidden = !warningMsg;
        }

        const isoDate = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;
        const elemKey = getElementKey(info.elementInfo);
        const lunarLeapTag = info.lunarLeap ? " (Nhuận)" : "";
        lastConvertedContext = { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag };

        const cards = [
            {
                key: "solar",
                badge: "Dương Lịch",
                icon: "./assets/icons/calendar.svg",
                filtered: false,
                elementKey: "",
                title: `${pad(sDay)}/${pad(sMonth)}/${sYear}`,
                sub: info.bilingualWeekday,
                desc: `Tiết khí: ${info.solarTerm} • Trực: ${info.trucObj.name} (${info.trucObj.short}).`,
                foot: "Xem chi tiết Dương lịch",
            },
            {
                key: "lunar",
                badge: `Âm Lịch • ${info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu"}`,
                icon: `./assets/icons/zodiac/${info.yearZodiacFile}.svg`,
                filtered: true,
                elementKey: "",
                title: `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${lunarLeapTag}`,
                sub: `Năm ${info.yearCanChi} (${info.yearNapAm})`,
                desc: `Tháng ${info.monthCanChi} • Ngày ${info.dayCanChi} • Giờ đầu ngày: ${info.ratHourCanChi}.`,
                foot: "Xem giải nghĩa Âm lịch",
            },
            {
                key: "canchi",
                badge: info.fortuneStatus === "good" ? "Ngày Hoàng Đạo" : "Can Chi & Xung Hợp",
                icon: `./assets/icons/zodiac/${info.zodiacFile}.svg`,
                filtered: true,
                elementKey: "",
                title: `Ngày ${info.dayCanChi}`,
                sub: `Tuổi hợp: ${info.ageHarmony.good}`,
                desc: `Tuổi xung cần lưu ý: ${info.ageHarmony.bad}. ${info.trucObj.desc}`,
                foot: "Xem xung hợp 12 Con Giáp",
            },
            {
                key: "napam",
                badge: info.elementInfo.label,
                icon: `./assets/icons/${info.elementInfo.icon}`,
                filtered: false,
                elementKey: elemKey,
                title: info.dayNapAm,
                sub: `Nạp âm tháng: ${info.monthNapAm}`,
                desc: `Năng lượng Ngũ Hành chủ đạo của ngày ${info.dayCanChi} thuộc ${info.elementInfo.label}.`,
                foot: "Xem chi tiết Nạp Âm",
            },
            {
                key: "direction",
                badge: "Hướng Xuất Hành",
                icon: "./assets/icons/fengshui/tai-than.svg",
                filtered: true,
                elementKey: "",
                title: `Tài Thần: ${info.directions.tai}`,
                sub: `Hỷ Thần: ${info.directions.hy}`,
                desc: "Xuất hành theo hướng Tài Thần hoặc Hỷ Thần giúp công việc, giao thương và nhân duyên hanh thông.",
                foot: "Xem hướng tốt trong ngày",
            },
            {
                key: "hours",
                badge: "6 Giờ Hoàng Đạo",
                icon: "./assets/icons/fengshui/hoang-dao.svg",
                filtered: true,
                elementKey: "",
                title: "Khung Giờ Tốt",
                sub: "Chọn giờ lành khởi sự",
                desc: info.goodHoursStr,
                foot: "Xem bảng 12 canh giờ",
            },
        ];

        grid.innerHTML = `
            <div class="util-catalog-grid">
                ${cards
                    .map((c, idx) => {
                        const iconAttrs = c.elementKey
                            ? `class="el-icon" data-element="${escapeHtml(c.elementKey)}"`
                            : "";
                        const watermarkAttrs = c.elementKey
                            ? `class="util-bento-item__watermark el-icon" data-element="${escapeHtml(c.elementKey)}"`
                            : `class="util-bento-item__watermark"`;

                        return `
                            <article
                                class="util-bento-item ${idx < 2 ? "is-current-highlight" : ""} has-bento-tooltip"
                                data-conv-card="${c.key}"
                                role="button"
                                tabindex="0"
                                aria-label="${escapeHtml(c.badge)}: ${escapeHtml(c.title)}, ${escapeHtml(c.sub)}"
                            >
                                <span class="util-bento-item__bg-wrap" aria-hidden="true">
                                    <img src="${c.icon}" alt="" ${watermarkAttrs} />
                                </span>
                                <div class="util-bento-item__top">
                                    <span class="util-bento-item__icon-box ${c.filtered ? "util-bento-item__icon-box--filtered" : ""}">
                                        <img src="${c.icon}" alt="" aria-hidden="true" ${iconAttrs} />
                                    </span>
                                    <span class="util-bento-item__badge">${escapeHtml(c.badge)}</span>
                                </div>
                                <div class="util-bento-item__body">
                                    <strong class="util-bento-item__title">${escapeHtml(c.title)}</strong>
                                    <span class="util-bento-item__sub">${escapeHtml(c.sub)}</span>
                                </div>
                                <p class="util-bento-item__desc">${escapeHtml(c.desc)}</p>
                                <footer class="util-bento-item__foot">
                                    <span>${escapeHtml(c.foot)}</span>
                                    <span aria-hidden="true">&#8594;</span>
                                </footer>
                                ${buildBentoTooltipHtml(c.title, `${c.sub}. ${c.desc}`, `✦ Bấm để mở thẻ ${c.badge}`)}
                            </article>
                        `;
                    })
                    .join("")}
            </div>
        `;
    };

    const openConverterCardModal = (cardKey) => {
        if (!lastConvertedContext) return;
        const { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag } = lastConvertedContext;
        const solarStr = `${pad(sDay)}/${pad(sMonth)}/${sYear}`;
        const lunarStr = `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${lunarLeapTag}`;

        const modalMap = {
            solar: {
                category: "Đổi Ngày • Dương Lịch",
                title: `Dương lịch ${solarStr} (${info.bilingualWeekday})`,
                visualHtml: `<img src="./assets/icons/calendar.svg" alt="" /><strong>${solarStr}</strong>`,
                isFilteredVisual: true,
                pills: [info.bilingualWeekday, `Tiết ${info.solarTerm}`, `Trực ${info.trucObj.name}`],
                box1Title: "Thông tin lịch Dương & Tiết khí",
                desc: `Ngày ${solarStr} Dương lịch tương ứng ngày ${lunarStr} Âm lịch, nằm trong tiết khí ${info.solarTerm}. Trực ${info.trucObj.name} (${info.trucObj.short}): ${info.trucObj.desc}`,
                box2Title: "Gợi ý hành sự trong ngày",
                advice: `6 Giờ Hoàng Đạo thuận lợi: ${info.goodHoursStr}.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: `Mở tờ lịch ngày ${solarStr}`,
            },
            lunar: {
                category: "Đổi Ngày • Âm Lịch & Tứ Trụ",
                title: `Âm lịch ${lunarStr} • Năm ${info.yearCanChi}`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.yearZodiacFile}.svg" alt="" /><strong>Năm ${info.yearCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [
                    info.isFullMonth ? "Tháng Đủ (30 ngày)" : "Tháng Thiếu (29 ngày)",
                    `Năm ${info.yearCanChi}`,
                    info.yearNapAm,
                ],
                box1Title: "Hệ thống Can Chi theo ngày quy đổi",
                desc: `Năm ${info.yearCanChi} (${info.yearNapAm}) • Tháng ${info.monthCanChi} (${info.monthNapAm}) • Ngày ${info.dayCanChi} (${info.dayNapAm}) • Giờ đầu ngày: ${info.ratHourCanChi}.`,
                box2Title: "Ứng dụng tra cứu âm lịch",
                advice: `Bạn có thể mở thẳng trang Lịch Ngày để xem đủ Sao Nhị Thập Bát Tú, Lục Diệu và 12 canh giờ của ngày ${lunarStr} Âm lịch.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: "Xem chi tiết Lịch Ngày",
            },
            canchi: {
                category: "Can Chi & Xung Hợp 12 Con Giáp",
                title: `Ngày ${info.dayCanChi} (${info.fortuneStatus === "good" ? "Hoàng Đạo" : "Hắc Đạo"})`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.zodiacFile}.svg" alt="" /><strong>Ngày ${info.dayCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [`Trực ${info.trucObj.name}`, `Hợp: ${info.ageHarmony.good}`, `Xung: ${info.ageHarmony.bad}`],
                box1Title: "Tuổi Hợp & Tuổi Xung trong ngày",
                desc: `Ngày ${info.dayCanChi} hòa hợp với các tuổi ${info.ageHarmony.good}. Những người thuộc tuổi ${info.ageHarmony.bad} nên cân nhắc kỹ trước khi khởi sự việc trọng đại.`,
                box2Title: "Luận giải Trực trong ngày",
                advice: `Trực ${info.trucObj.name} (${info.trucObj.short}): ${info.trucObj.desc}`,
                actionHref: "./bazi.html",
                actionLabel: "Đối chiếu thêm trên Bàn Bát Tự",
            },
            napam: {
                category: "Ngũ Hành Nạp Âm Ngày",
                title: `${info.dayNapAm} • ${info.elementInfo.label}`,
                visualHtml: `<img src="./assets/icons/${info.elementInfo.icon}" alt="" class="el-icon" data-element="${escapeHtml(elemKey)}" /><strong>${escapeHtml(info.elementInfo.label)}</strong>`,
                isFilteredVisual: false,
                pills: [info.elementInfo.label, `Ngày ${info.dayCanChi}`, `Tháng ${info.monthNapAm}`],
                box1Title: "Bản chất Nạp Âm của ngày",
                desc: `Ngày ${info.dayCanChi} mang nạp âm ${info.dayNapAm} (${info.elementInfo.label}), phối cùng tháng ${info.monthCanChi} (${info.monthNapAm}) và năm ${info.yearCanChi} (${info.yearNapAm}).`,
                box2Title: "Gợi ý tra cứu Ngũ Hành",
                advice: "Bạn có thể mở Từ điển Cổ học để tra chi tiết tương sinh, tương khắc, màu sắc và phương vị cát lợi của nạp âm này.",
                actionHref: `./utilities.html?napam=${encodeURIComponent(toSlug(info.dayNapAm))}`,
                actionLabel: "Tra Nạp Âm trong Từ điển",
            },
            direction: {
                category: "Hướng Xuất Hành Cát Lợi",
                title: `Tài Thần: ${info.directions.tai} • Hỷ Thần: ${info.directions.hy}`,
                visualHtml: `<img src="./assets/icons/fengshui/tai-than.svg" alt="" /><strong>Tài Thần: ${escapeHtml(info.directions.tai)}</strong>`,
                isFilteredVisual: true,
                pills: [`Tài Thần: ${info.directions.tai}`, `Hỷ Thần: ${info.directions.hy}`, `Ngày ${info.dayCanChi}`],
                box1Title: "Ý nghĩa 2 phương vị cát thần",
                desc: `Hướng Tài Thần (${info.directions.tai}) chủ về cầu tài lộc, giao dịch, ký kết và công việc. Hướng Hỷ Thần (${info.directions.hy}) chủ về hỷ sự, gặp gỡ đối tác, nhân duyên và tin vui.`,
                box2Title: "Cách kết hợp giờ đẹp xuất hành",
                advice: `Nên xuất hành theo hướng tốt kết hợp trong 6 khung giờ Hoàng Đạo: ${info.goodHoursStr}.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: "Xem hướng xuất hành đầy đủ",
            },
            hours: {
                category: "12 Canh Giờ • Giờ Hoàng Đạo",
                title: `6 Khung Giờ Tốt Ngày ${solarStr}`,
                visualHtml: `<img src="./assets/icons/fengshui/hoang-dao.svg" alt="" /><strong>Giờ Hoàng Đạo</strong>`,
                isFilteredVisual: true,
                pills: [`Ngày ${info.dayCanChi}`, `Giờ đầu ngày: ${info.ratHourCanChi}`],
                box1Title: "Danh sách 6 giờ Hoàng Đạo trong ngày",
                desc: info.goodHoursStr,
                box2Title: "Khuyên dùng theo canh giờ",
                advice: "Ưu tiên bố trí các đầu việc quan trọng như khai trương, ký kết, xuất hành hoặc gặp gỡ trong các khung giờ Hoàng Đạo kể trên.",
                actionHref: "./clock.html",
                actionLabel: "Mở Đồng Hồ 12 Canh Giờ",
            },
        };

        openUtilModal(modalMap[cardKey] || modalMap.solar);
    };

    // ==================== MỤC 3: TRA CỨU 24 TIẾT KHÍ (DÙNG CHUNG SolarTermsShared) ====================
    let stViewingYear = new Date().getFullYear();
    let stSeasonFilter = "all";

    const buildSolarTermCountdownNote = (termsList) => {
        const now = new Date();
        const currentYear = now.getFullYear();
        const todayStart = new Date(currentYear, now.getMonth(), now.getDate());
        const yearCC = getYearCanChi(stViewingYear);

        if (stViewingYear !== currentYear || !window.SolarTermsShared?.getTermRangeForDate) {
            return yearCC
                ? `Năm ${stViewingYear} (${yearCC}) • Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`
                : `Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`;
        }

        const activeRange = window.SolarTermsShared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, currentYear);

        const upcoming = termsList
            .map((t) => {
                let startObj = new Date(currentYear, t.m1 - 1, t.d1);
                if (startObj <= todayStart) {
                    startObj = new Date(currentYear + 1, t.m1 - 1, t.d1);
                }
                const diffDays = Math.round((startObj - todayStart) / 86400000);
                return { term: t, startObj, diffDays };
            })
            .sort((a, b) => a.diffDays - b.diffDays)[0];

        if (activeRange && upcoming) {
            const nextDateStr = `${pad(upcoming.startObj.getDate())}/${pad(upcoming.startObj.getMonth() + 1)}/${upcoming.startObj.getFullYear()}`;
            return `Đang trong Tiết ${activeRange.name} (${activeRange.start} – ${activeRange.end}) • Còn ${upcoming.diffDays} ngày tới Tiết ${upcoming.term.name} (${nextDateStr})`;
        }

        return `Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`;
    };

    const renderSolarTermsPanel = () => {
        const Shared = window.SolarTermsShared;
        const grid = document.getElementById("st-cards-grid");
        setText("st-year-title", String(stViewingYear));
        setText("st-year-badge", `Năm ${stViewingYear}`);
        if (!grid || !Shared?.TERMS_24) return;

        const termsAll = Shared.TERMS_24;
        setText("st-countdown-note", buildSolarTermCountdownNote(termsAll));

        const now = new Date();
        const activeTermObj =
            stViewingYear === now.getFullYear() && Shared.getTermRangeForDate
                ? Shared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, stViewingYear)
                : null;
        const activeSlug = activeTermObj?.slug || "";

        const filtered = termsAll.filter((t) => stSeasonFilter === "all" || t.seasonKey === stSeasonFilter);

        grid.innerHTML = filtered
            .map((t) => {
                const isCur = Boolean(activeSlug && t.slug === activeSlug);
                const iconPath = `./assets/icons/weather/${t.icon}`;
                const startDateStr = `${pad(t.d1)}/${pad(t.m1)}/${stViewingYear}`;
                const endYear = t.m2 < t.m1 ? stViewingYear + 1 : stViewingYear;
                const endDateStr = `${pad(t.d2)}/${pad(t.m2)}/${endYear}`;
                const idx = termsAll.findIndex((x) => x.slug === t.slug);

                return `
                    <article
                        class="util-bento-item ${isCur ? "is-current-highlight" : ""} has-bento-tooltip"
                        data-term-anim="${escapeHtml(t.animGroup || "wind")}"
                        data-st-idx="${idx}"
                        data-st-slug="${escapeHtml(t.slug)}"
                        role="button"
                        tabindex="0"
                        aria-label="Tiết ${escapeHtml(t.name)}, ${startDateStr}, ${escapeHtml(t.season)}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            <img src="${iconPath}" alt="" class="util-bento-item__watermark" />
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered">
                                <img src="${iconPath}" alt="" aria-hidden="true" />
                            </span>
                            <span class="util-bento-item__badge">${pad(t.d1)}/${pad(t.m1)} – ${pad(t.d2)}/${pad(t.m2)}</span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">Tiết ${escapeHtml(t.name)}${isCur ? " • Hiện tại" : ""}</strong>
                            <span class="util-bento-item__sub">${escapeHtml(t.season)}</span>
                        </div>
                        <p class="util-bento-item__desc">${escapeHtml(t.meaning)}</p>
                        <footer class="util-bento-item__foot">
                            <span>Xem dưỡng sinh &amp; hành sự</span>
                            <span aria-hidden="true">&#8594;</span>
                        </footer>
                        ${Shared.buildTooltipHtml(t, {
                            title: `Tiết ${t.name} (${startDateStr} – ${endDateStr})`,
                            desc: `${t.meaning} ${t.advice}`,
                            tagLabel: `✦ Bấm để mở thẻ chi tiết Tiết ${t.name}`,
                        })}
                    </article>
                `;
            })
            .join("");
    };

    // ==================== MỤC 7: TÍNH KHOẢNG CÁCH & CỘNG / TRỪ NGÀY ====================
    let dateCalcMode = "add";
    let ddStartPicker = null;
    let ddEndPicker = null;
    let asBasePicker = null;

    const calcCalendarBreakdown = (startDate, endDate) => {
        let a = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        let b = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        let direction = 0;

        if (b > a) {
            direction = 1;
        } else if (b < a) {
            direction = -1;
            [a, b] = [b, a];
        }

        let years = b.getFullYear() - a.getFullYear();
        let months = b.getMonth() - a.getMonth();
        if (b.getDate() < a.getDate()) months -= 1;
        if (months < 0) {
            years -= 1;
            months += 12;
        }

        const anchorYear = a.getFullYear() + years;
        const anchorMonth = a.getMonth() + months;
        const anchorMaxDay = new Date(anchorYear, anchorMonth + 1, 0).getDate();
        const anchorDate = new Date(anchorYear, anchorMonth, Math.min(a.getDate(), anchorMaxDay));
        const days = Math.max(0, Math.round((b - anchorDate) / 86400000));

        return { years, months, days, direction };
    };

    const computeDateDiff = () => {
        if (!ddStartPicker || !ddEndPicker) return;
        const s = ddStartPicker.getState();
        const e = ddEndPicker.getState();

        const d1 = new Date(s.year, s.month - 1, s.day);
        const d2 = new Date(e.year, e.month - 1, e.day);
        const totalDays = Math.round(Math.abs(d2 - d1) / 86400000);
        const totalHours = totalDays * 24;
        const totalMins = totalHours * 60;
        const weeks = Math.floor(totalDays / 7);
        const months = Math.floor(totalDays / 30.4375);
        const years = Math.floor(totalDays / 365.25);

        const bd = calcCalendarBreakdown(d1, d2);
        const parts = [];
        if (bd.years > 0) parts.push(`${bd.years} năm`);
        if (bd.months > 0) parts.push(`${bd.months} tháng`);
        if (bd.days > 0 || !parts.length) parts.push(`${bd.days} ngày`);

        const dirTag =
            bd.direction > 0
                ? "Mốc kết thúc sau mốc bắt đầu"
                : bd.direction < 0
                  ? "Mốc kết thúc trước mốc bắt đầu"
                  : "Hai mốc trùng nhau";

        setText("dd-breakdown-tag", dirTag);
        setText("dd-breakdown-text", parts.join(" "));
        setText("dd-val-years", String(years));
        setText("dd-val-months", String(months));
        setText("dd-val-weeks", weeks.toLocaleString("vi-VN"));
        setText("dd-val-days", totalDays.toLocaleString("vi-VN"));
        setText("dd-val-hours", totalHours.toLocaleString("vi-VN"));
        setText("dd-val-minutes", totalMins.toLocaleString("vi-VN"));
        setText("dd-total-days-badge", `Tổng cộng: ${totalDays.toLocaleString("vi-VN")} ngày`);

        if (window.LunarEngine) {
            const l1 = window.LunarEngine.getFullDayInfo(s.day, s.month, s.year);
            const l2 = window.LunarEngine.getFullDayInfo(e.day, e.month, e.year);
            setText(
                "dd-start-lunar-hint",
                `Âm lịch: ${pad(l1.lunarDay)}/${pad(l1.lunarMonth)}/${l1.lunarYear}${l1.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l1.dayCanChi} (${l1.dayNapAm})`,
            );
            setText(
                "dd-end-lunar-hint",
                `Âm lịch: ${pad(l2.lunarDay)}/${pad(l2.lunarMonth)}/${l2.lunarYear}${l2.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l2.dayCanChi} (${l2.dayNapAm})`,
            );
        }
    };

    const sanitizeStepperInt = (id, maxVal) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const parsed = Math.floor(Number(el.value));
        const safe = Number.isFinite(parsed) ? Math.min(maxVal, Math.max(0, parsed)) : 0;
        if (String(safe) !== el.value && el.value !== "") el.value = String(safe);
        return safe;
    };

    const syncAddSubPresetActive = (yOff, mOff, wOff, dOff) => {
        document.querySelectorAll("#as-presets-bar [data-as-d]").forEach((btn) => {
            const isMatch =
                Number(btn.dataset.asY) === yOff &&
                Number(btn.dataset.asM) === mOff &&
                Number(btn.dataset.asW) === wOff &&
                Number(btn.dataset.asD) === dOff;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const computeDateAddSub = () => {
        if (!asBasePicker) return;
        const b = asBasePicker.getState();
        const yOff = sanitizeStepperInt("as-years", 100);
        const mOff = sanitizeStepperInt("as-months", 120);
        const wOff = sanitizeStepperInt("as-weeks", 500);
        const dOff = sanitizeStepperInt("as-days", 10000);

        syncAddSubPresetActive(yOff, mOff, wOff, dOff);

        const dir = dateCalcMode === "sub" ? -1 : 1;
        const target = new Date(b.year + dir * yOff, b.month - 1 + dir * mOff, b.day + dir * (wOff * 7 + dOff));
        const ty = target.getFullYear();
        const tm = target.getMonth() + 1;
        const td = target.getDate();

        const fullVi = new Intl.DateTimeFormat("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(target);

        setText(
            "as-res-mode-tag",
            dateCalcMode === "sub" ? "Kết quả sau khi trừ thời gian" : "Kết quả sau khi cộng thêm thời gian",
        );
        setText("as-res-solar", `${fullVi} Dương lịch`);
        setAttr("as-res-link", "href", `./day.html?date=${ty}-${pad(tm)}-${pad(td)}`);

        if (window.LunarEngine) {
            const baseInfo = window.LunarEngine.getFullDayInfo(b.day, b.month, b.year);
            setText(
                "as-base-lunar-hint",
                `Âm lịch mốc bắt đầu: ${pad(baseInfo.lunarDay)}/${pad(baseInfo.lunarMonth)}/${baseInfo.lunarYear}${baseInfo.lunarLeap ? " (Nhuận)" : ""} • Ngày ${baseInfo.dayCanChi}`,
            );

            const info = window.LunarEngine.getFullDayInfo(td, tm, ty);
            const fortuneText = info.fortuneStatus === "good" ? "Ngày Hoàng Đạo" : "Ngày Hắc Đạo";
            setText(
                "as-res-lunar",
                `Nhằm ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${info.lunarLeap ? " (Nhuận)" : ""} Âm lịch • Năm ${info.yearCanChi} • Ngày ${info.dayCanChi} (${info.dayNapAm}) • ${fortuneText}`,
            );
        }
    };

    Hub.onRouteChange(({ cat, sub }) => {
        if (cat !== "datediff") return;
        const panel = document.querySelector('.util-panel[data-panel-cat="datediff"]');
        if (!panel) return;

        dateCalcMode = sub === "sub" ? "sub" : "add";
        const diffSub = panel.querySelector('[data-subpanel="diff"]');
        const addSub = panel.querySelector('[data-subpanel="add-sub"]');
        if (diffSub) diffSub.hidden = sub !== "diff";
        if (addSub) addSub.hidden = sub === "diff";

        const actionWord = dateCalcMode === "sub" ? "trừ" : "cộng";
        setText(
            "as-panel-title",
            dateCalcMode === "sub"
                ? "Trừ Ngày & Tra Cứu Âm Lịch Ngày Đích"
                : "Cộng Thêm Ngày & Tra Cứu Âm Lịch Ngày Đích",
        );
        setText("as-label-years", `Số năm ${actionWord}`);
        setText("as-label-months", `Số tháng ${actionWord}`);
        setText("as-label-weeks", `Số tuần ${actionWord}`);
        setText("as-label-days", `Số ngày ${actionWord}`);
        computeDateAddSub();
    });

    Hub.registerModalHandler((e) => {
        const convCard = e.target.closest("[data-conv-card]");
        if (convCard) {
            openConverterCardModal(convCard.dataset.convCard);
            return true;
        }

        const stCard = e.target.closest("[data-st-slug], [data-st-idx]");
        if (stCard && window.SolarTermsShared) {
            const Shared = window.SolarTermsShared;
            const term = stCard.dataset.stSlug
                ? Shared.getTerm(stCard.dataset.stSlug)
                : Shared.TERMS_24[Number(stCard.dataset.stIdx)];
            if (!term) return true;

            const startDate = `${pad(term.d1)}/${pad(term.m1)}/${stViewingYear}`;
            const endYear = term.m2 < term.m1 ? stViewingYear + 1 : stViewingYear;
            const endDate = `${pad(term.d2)}/${pad(term.m2)}/${endYear}`;

            if (window.TermModal) {
                Shared.openTermModal(term, {
                    year: stViewingYear,
                    startDate,
                    endDate,
                    yearCanChi: getYearCanChi(stViewingYear),
                });
            } else {
                openUtilModal({
                    category: `Nhị Thập Tứ Tiết Khí • Năm ${stViewingYear}`,
                    title: `Tiết ${term.name} (${startDate})`,
                    visualHtml: `<img src="./assets/icons/weather/${term.icon}" alt="" /><strong>${escapeHtml(term.season)}</strong>`,
                    isFilteredVisual: true,
                    pills: [term.season, `Bắt đầu: ${startDate}`, `Kết thúc: ${endDate}`],
                    desc: term.meaning,
                    advice: term.advice,
                    actionHref: `./day.html?date=${stViewingYear}-${pad(term.m1)}-${pad(term.d1)}`,
                    actionLabel: `Xem lịch ngày ${startDate}`,
                });
            }
            return true;
        }

        return false;
    });

    Hub.registerModule(() => {
        const now = new Date();
        const todayObj = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
        stViewingYear = now.getFullYear();

        // Tab 2 dùng chung createBentoDatePicker (chuẩn .bento-picker Hướng A + có label)
        ucDatePicker = createBentoDatePicker(
            "uc-date-pickers",
            { ...todayObj, mode: "solar", isLeap: false },
            renderInlineConverter,
            { showLabels: true, alignYearRight: true },
        );

        // Tab 7 dùng chung createBentoDatePicker (chuẩn .bento-picker Hướng A)
        ddStartPicker = createBentoDatePicker("dd-start-pickers", todayObj, computeDateDiff, { alignYearRight: false });
        ddEndPicker = createBentoDatePicker("dd-end-pickers", { day: 17, month: 2, year: 2027 }, computeDateDiff, {
            alignYearRight: true,
        });
        asBasePicker = createBentoDatePicker("as-base-pickers", todayObj, computeDateAddSub, { alignYearRight: false });

        syncUcModeControls();
        renderInlineConverter();
        renderSolarTermsPanel();
        computeDateDiff();
        computeDateAddSub();

        // Sự kiện Mục 2: Đổi ngày
        document.getElementById("uc-mode-segmented")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-mode]");
            if (!btn) return;
            ucMode = btn.dataset.ucMode || "solar2lunar";
            if (ucMode === "solar2lunar") ucIsLeap = false;
            syncUcModeControls();
            ucDatePicker?.setState({ mode: ucMode === "lunar2solar" ? "lunar" : "solar", isLeap: ucIsLeap });
            renderInlineConverter();
        });

        document.getElementById("uc-leap-toggle")?.addEventListener("click", () => {
            ucIsLeap = !ucIsLeap;
            syncUcModeControls();
            ucDatePicker?.setState({ isLeap: ucIsLeap });
            renderInlineConverter();
        });

        document.getElementById("uc-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            ucMode = "solar2lunar";
            ucIsLeap = false;
            syncUcModeControls();
            ucDatePicker?.setState({
                day: t.getDate(),
                month: t.getMonth() + 1,
                year: t.getFullYear(),
                mode: "solar",
                isLeap: false,
            });
            renderInlineConverter();
        });

        // Sự kiện Mục 3: 24 Tiết khí
        document.getElementById("st-prev-year")?.addEventListener("click", () => {
            stViewingYear--;
            renderSolarTermsPanel();
        });
        document.getElementById("st-next-year")?.addEventListener("click", () => {
            stViewingYear++;
            renderSolarTermsPanel();
        });
        document.getElementById("st-current-year")?.addEventListener("click", () => {
            stViewingYear = new Date().getFullYear();
            renderSolarTermsPanel();
        });
        document.getElementById("st-season-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-st-season]");
            if (!btn) return;
            stSeasonFilter = btn.dataset.stSeason || "all";
            document.querySelectorAll("#st-season-filters [data-st-season]").forEach((b) => {
                const isMatch = b === btn;
                b.classList.toggle("is-active", isMatch);
                b.setAttribute("aria-pressed", String(isMatch));
            });
            renderSolarTermsPanel();
        });

        // Sự kiện Mục 7: Đếm số ngày & Cộng / Trừ ngày
        document.getElementById("dd-swap-btn")?.addEventListener("click", () => {
            if (!ddStartPicker || !ddEndPicker) return;
            const sState = ddStartPicker.getState();
            const eState = ddEndPicker.getState();
            ddStartPicker.setState(eState);
            ddEndPicker.setState(sState);
            computeDateDiff();
        });

        ["as-years", "as-months", "as-weeks", "as-days"].forEach((id) => {
            const el = document.getElementById(id);
            el?.addEventListener("input", computeDateAddSub);
            el?.addEventListener("blur", () => {
                if (el.value === "") el.value = "0";
                computeDateAddSub();
            });
        });

        document.getElementById("as-presets-bar")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-as-d]");
            if (!btn) return;
            const setVal = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.value = String(val);
            };
            setVal("as-years", Number(btn.dataset.asY || 0));
            setVal("as-months", Number(btn.dataset.asM || 0));
            setVal("as-weeks", Number(btn.dataset.asW || 0));
            setVal("as-days", Number(btn.dataset.asD || 0));
            computeDateAddSub();
        });

        document.getElementById("as-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            asBasePicker?.setState({ day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() });
            computeDateAddSub();
        });
    });
})();
```
