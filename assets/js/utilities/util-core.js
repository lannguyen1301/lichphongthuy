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
