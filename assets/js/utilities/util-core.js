// assets/js/utilities/util-core.js
// Lõi Utilities: Kế thừa window.AppUtils, Lazy-load template, Dual-Navbar trượt mượt,
// Shared Lightbox (800x1200 + chiều ngược), Singleton Modal, AudioContext tái sử dụng
// & ủy thác createBentoDatePicker sang window.BentoPicker (Hướng A)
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

    const getDefaultBirthDate = () => {
        const fallback = { day: 13, month: 1, year: 1987 };
        try {
            const user =
                window.ReminderEngine?.getStoredUser?.() ||
                JSON.parse(localStorage.getItem("feng_shui_user_session") || "null");
            const raw = String(user?.birthdate || "").trim();
            const m = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
            if (!m) return fallback;
            const year = Number(m[1]);
            const month = Number(m[2]);
            const day = Number(m[3]);
            if (year >= 1900 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
                return { day, month, year };
            }
        } catch (err) {
            // Dùng ngày mẫu mặc định nếu localStorage không đọc được
        }
        return fallback;
    };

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

    const buildBentoTooltipHtml = (title, desc, tagLabel) => {
        const cleanTag = String(tagLabel || "").replace(/^\s*✦\s*/, "");
        return `
            <span class="bento-tooltip" role="tooltip">
                <strong class="bento-tooltip__title">
                    <i class="util-ico util-ico--sm util-ico--sparkle" aria-hidden="true"></i>
                    <span>${title}</span>
                </strong>
                <span class="bento-tooltip__desc">${desc}</span>
                <span class="bento-tooltip__tag">
                    <span>${cleanTag}</span>
                    <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
                </span>
            </span>
        `;
    };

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

    const playDivinationSound = (type = "flip") => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
                sharedAudioCtx = new AudioCtx();
            }
            if (sharedAudioCtx.state === "suspended") {
                sharedAudioCtx.resume().catch(() => {});
            }

            const ctx = sharedAudioCtx;
            const now = ctx.currentTime;

            const makeNoiseBuffer = (sec) => {
                const len = Math.max(1, Math.floor(ctx.sampleRate * sec));
                const buf = ctx.createBuffer(1, len, ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
                return buf;
            };

            if (type === "coins") {
                // 3 đồng xu kim loại tung lệch nhịp + 2 tiếng nảy chạm bàn
                const hits = [
                    { t: 0.03, base: 2380, vol: 0.09 },
                    { t: 0.16, base: 2680, vol: 0.085 },
                    { t: 0.29, base: 2210, vol: 0.09 },
                    { t: 0.47, base: 2890, vol: 0.055 },
                    { t: 0.59, base: 2520, vol: 0.045 },
                ];
                hits.forEach(({ t, base, vol }) => {
                    [1, 1.54, 2.28].forEach((mult, idx) => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = idx === 0 ? "triangle" : "sine";
                        osc.frequency.setValueAtTime(base * mult, now + t);
                        gain.gain.setValueAtTime(vol / (idx + 1), now + t);
                        gain.gain.exponentialRampToValueAtTime(0.0008, now + t + 0.13);
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now + t);
                        osc.stop(now + t + 0.14);
                    });
                });
                return;
            }

            if (type === "hexagram") {
                // Chuông đồng ứng quẻ ấm và thanh
                [528, 1056, 1584].forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(freq, now);
                    gain.gain.setValueAtTime(0.11 / (idx + 1), now);
                    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85 - idx * 0.15);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.9);
                });
                return;
            }

            if (type === "shuffle") {
                // 2 nhịp xào bài sột soạt khớp đúng 2 pha chẻ đôi trên quạt Tarot
                [0.2, 0.54].forEach((offset) => {
                    const src = ctx.createBufferSource();
                    src.buffer = makeNoiseBuffer(0.24);
                    const filter = ctx.createBiquadFilter();
                    filter.type = "bandpass";
                    filter.frequency.setValueAtTime(950, now + offset);
                    filter.frequency.linearRampToValueAtTime(2100, now + offset + 0.2);
                    filter.Q.value = 1.6;
                    const gain = ctx.createGain();
                    gain.gain.setValueAtTime(0.001, now + offset);
                    gain.gain.linearRampToValueAtTime(0.13, now + offset + 0.05);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.23);
                    src.connect(filter);
                    filter.connect(gain);
                    gain.connect(ctx.destination);
                    src.start(now + offset);
                    src.stop(now + offset + 0.24);
                });
                return;
            }

            if (type === "flip") {
                // Tiếng vuốt lật lá giấy + âm chuông nhẹ
                const src = ctx.createBufferSource();
                src.buffer = makeNoiseBuffer(0.09);
                const filter = ctx.createBiquadFilter();
                filter.type = "bandpass";
                filter.frequency.setValueAtTime(1600, now);
                filter.Q.value = 1.2;
                const nGain = ctx.createGain();
                nGain.gain.setValueAtTime(0.1, now);
                nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
                src.connect(filter);
                filter.connect(nGain);
                nGain.connect(ctx.destination);
                src.start(now);
                src.stop(now + 0.09);

                [784, 1174.66].forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(freq, now + 0.04 + idx * 0.05);
                    gain.gain.setValueAtTime(0.055, now + 0.04 + idx * 0.05);
                    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.36 + idx * 0.05);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now + 0.04 + idx * 0.05);
                    osc.stop(now + 0.38 + idx * 0.05);
                });
            }
        } catch (err) {
            // Trình duyệt chặn autoplay
        }
    };

    // ==================== 2. SHARED CARD LIGHTBOX (KINH DỊCH, TAROT, THẦN SỐ HỌC) ====================
    let lastFocusedBeforeLightbox = null;

    const unlockUtilScrollIfIdle = () => {
        const lbOpen = Boolean(document.getElementById("util-card-lightbox")?.classList.contains("is-open"));
        const modal = document.getElementById("util-detail-modal");
        const modalOpen = Boolean(modal && !modal.hidden);
        if (!lbOpen && !modalOpen) {
            document.documentElement.classList.remove("is-util-modal-open");
            document.body.classList.remove("is-util-modal-open");
            document.body.style.overflow = "";
        }
    };

    const closeCardLightbox = ({ restoreFocus = true } = {}) => {
        const lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox || !lightbox.classList.contains("is-open")) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        unlockUtilScrollIfIdle();
        if (restoreFocus && lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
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

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "util-card-lightbox" } }));
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("is-util-modal-open");
        document.body.classList.add("is-util-modal-open");
        lightbox.querySelector(".util-card-lightbox__close")?.focus();
    };

    // ==================== 3. SINGLETON MODAL (#util-detail-modal) ====================
    let modalSlideUrls = [];
    let modalSlideIdx = 0;
    let lastFocusedBeforeModal = null;
    let lastModalPayload = null;

    const closeUtilModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        unlockUtilScrollIfIdle();
        const mediaStage = document.getElementById("util-modal-media-stage");
        if (mediaStage) {
            mediaStage.innerHTML = "";
            mediaStage.hidden = true;
        }
        if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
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
        lastModalPayload = { category, title, desc, advice, actionHref };

        const shareBtn = document.getElementById("util-modal-share-btn");
        if (shareBtn) shareBtn.hidden = typeof window.BentoUI?.openShareModal !== "function";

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
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-prev"><i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i> Ảnh trước</button>
                                <span class="util-modal-media__slide-btn">${modalSlideIdx + 1} / ${modalSlideUrls.length}</span>
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-next">Ảnh tiếp <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i></button>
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

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "util-detail-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-util-modal-open");
        document.body.classList.add("is-util-modal-open");
        document.getElementById("util-modal-close")?.focus();
    };

    // ==================== 4. ĐỒNG BỘ PICKER & ỦY THÁC SANG window.BentoPicker ====================
    const syncDetailsAriaExpanded = (scopeEl) => {
        if (!scopeEl) return;
        window.BentoPicker?.bind(scopeEl);
    };

    const createBentoDatePicker = (containerId, initialDate, onChangeCallback, options = {}) => {
        if (typeof window.BentoPicker?.createDatePicker === "function") {
            return window.BentoPicker.createDatePicker(containerId, initialDate, onChangeCallback, options);
        }
        console.warn("[UtilHub] Chưa nạp assets/js/bento-picker.js trước util-core.js.");
        return null;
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

    const updatePrimaryNavIndicator = ({ instant = false } = {}) => {
        const list = document.getElementById("util-primary-nav-list");
        if (!list) return;

        // Chỉ trượt viên thuốc khi ở chế độ thanh ngang (> 767px, khớp @include abs.screen(md))
        if (window.innerWidth <= 767) {
            list.classList.remove("has-indicator");
            return;
        }

        const activeLink = list.querySelector(".util-primary-nav__link.is-active");
        if (!activeLink) return;

        let indicator = document.getElementById("util-primary-nav-indicator");
        if (!indicator) {
            indicator = document.createElement("span");
            indicator.id = "util-primary-nav-indicator";
            indicator.className = "util-primary-nav__indicator";
            indicator.setAttribute("aria-hidden", "true");
            list.prepend(indicator);
        }

        const listRect = list.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        if (!linkRect.width) return;

        const left = linkRect.left - listRect.left + list.scrollLeft;
        const width = linkRect.width;

        if (instant || !indicator.classList.contains("is-ready")) {
            indicator.classList.add("is-instant");
            indicator.style.width = `${width}px`;
            indicator.style.transform = `translate3d(${left}px, 0, 0)`;
            indicator.classList.add("is-ready");
            list.classList.add("has-indicator");
            void indicator.offsetWidth;
            indicator.classList.remove("is-instant");
            return;
        }

        list.classList.add("has-indicator");
        indicator.style.width = `${width}px`;
        indicator.style.transform = `translate3d(${left}px, 0, 0)`;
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

        requestAnimationFrame(() => updatePrimaryNavIndicator());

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
            return { cat: "solarterm", sub: "", highlight: termParam || "", hasExplicitUrl: true };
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
        window.addEventListener("resize", () => updatePrimaryNavIndicator({ instant: true }));
        document.fonts?.ready?.then(() => updatePrimaryNavIndicator({ instant: true }));
        syncDetailsAriaExpanded(mainEl);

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
        document.getElementById("util-modal-share-btn")?.addEventListener("click", () => {
            if (!lastModalPayload || typeof window.BentoUI?.openShareModal !== "function") return;
            const shareUrl = lastModalPayload.actionHref
                ? new URL(lastModalPayload.actionHref, window.location.href).href
                : window.location.href;
            window.BentoUI.openShareModal({
                badge: lastModalPayload.category || "Tiện Ích Vạn Niên",
                title: lastModalPayload.title || document.title,
                text: lastModalPayload.desc || lastModalPayload.advice || "",
                url: shareUrl,
            });
        });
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

        window.addEventListener("ui:close-overlays", (e) => {
            const except = e.detail?.except || "";
            if (except !== "util-card-lightbox") closeCardLightbox({ restoreFocus: false });
            if (except !== "util-detail-modal") closeUtilModal({ restoreFocus: false });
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
        getDefaultBirthDate,
        getYearCanChi,
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        playSoundEffect,
        playDivinationSound,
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
