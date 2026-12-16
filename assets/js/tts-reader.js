// assets/js/tts-reader.js
// Module Đọc Luận Giải Bằng Giọng Nói (Web Speech API - thuần JS, không thư viện ngoài):
// - Tự ưu tiên giọng Tiếng Việt (vi-VN), tự chia câu tránh lỗi Chrome ngắt tiếng giữa chừng
// - Ưu tiên đọc Modal giải nghĩa nếu đang mở; nếu không sẽ tự tổng hợp kịch bản đọc theo từng trang
// - Lưu tốc độ đọc vào localStorage & expose window.TTSReader để các module khác gọi trực tiếp
(() => {
    const RATE_STORAGE_KEY = "lpt_tts_rate_v1";
    const RATES = [0.9, 1.0, 1.15, 1.3];

    const isSupported =
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        typeof window.SpeechSynthesisUtterance !== "undefined";

    let savedRate = 1.0;
    try {
        const parsed = Number(localStorage.getItem(RATE_STORAGE_KEY));
        if (RATES.includes(parsed)) savedRate = parsed;
    } catch (e) {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }

    let state = {
        status: "idle", // "idle" | "speaking" | "paused"
        chunks: [],
        chunkIdx: 0,
        rate: savedRate,
        voice: null,
        hasViVoice: false,
        title: "",
    };

    let dockEl = null;
    let statusHideTimer = null;
    let speakSessionId = 0;

    // ==================== 1. CHỌN GIỌNG TIẾNG VIỆT TỐT NHẤT ====================
    const pickVietnameseVoice = () => {
        if (!isSupported) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;

        const viVoices = voices.filter((v) => /^vi([-_]|$)/i.test(v.lang || ""));
        if (!viVoices.length) {
            state.hasViVoice = false;
            state.voice = null;
            return null;
        }

        state.hasViVoice = true;
        // Ưu tiên giọng Neural tự nhiên trên Edge/Windows hoặc Google Tiếng Việt trên Chrome
        const preferred =
            viVoices.find((v) => /hoaimy|namminh|natural|online/i.test(v.name)) ||
            viVoices.find((v) => /google/i.test(v.name)) ||
            viVoices[0];

        state.voice = preferred || viVoices[0];
        return state.voice;
    };

    // ==================== 2. CHUẨN HÓA & TÁCH ĐOẠN VĂN BẢN ĐỌC ====================
    const cleanText = (str) =>
        String(str || "")
            .replace(/[✦•▪▸►→←⇄↗✕✓⚠]/g, ", ")
            .replace(/\s*\|\s*/g, ", ")
            .replace(/(\d{1,2})\/(\d{1,2})\/(\d{4})/g, "ngày $1 tháng $2 năm $3")
            .replace(/\bÂL\b/g, "Âm lịch")
            .replace(/\bDL\b/g, "Dương lịch")
            .replace(/\s+/g, " ")
            .replace(/,\s*,+/g, ", ")
            .trim();

    const getTextById = (id) => {
        const el = document.getElementById(id);
        return el ? cleanText(el.textContent) : "";
    };

    const getListTextById = (id) => {
        const el = document.getElementById(id);
        if (!el) return "";
        return Array.from(el.querySelectorAll("li"))
            .map((li) => cleanText(li.textContent))
            .filter(Boolean)
            .join(", ");
    };

    const splitIntoChunks = (fullText, maxLen = 200) => {
        const cleaned = cleanText(fullText);
        if (!cleaned) return [];

        const rawParts = cleaned
            .split(/(?<=[.!?;:\n])\s+/)
            .map((s) => s.trim())
            .filter(Boolean);

        const chunks = [];
        let buffer = "";

        const flush = () => {
            if (buffer.trim()) chunks.push(buffer.trim());
            buffer = "";
        };

        rawParts.forEach((part) => {
            if (part.length > maxLen) {
                flush();
                const subParts = part.split(/,\s+/);
                subParts.forEach((sp) => {
                    if ((buffer + ", " + sp).length > maxLen) flush();
                    buffer = buffer ? `${buffer}, ${sp}` : sp;
                });
                flush();
                return;
            }
            if ((buffer + " " + part).length > maxLen) {
                flush();
                buffer = part;
            } else {
                buffer = buffer ? `${buffer} ${part}` : part;
            }
        });

        flush();
        return chunks;
    };

    // ==================== 3. TRÍCH XUẤT KỊCH BẢN ĐỌC THEO TỪNG TRANG / MODAL ====================
    const extractOpenModalScript = () => {
        const modalConfigs = [
            {
                id: "shared-term-modal",
                title: "shared-term-modal-title",
                desc: "shared-term-modal-desc",
                advice: "shared-term-modal-advice",
            },
            {
                id: "day-term-modal",
                title: "day-term-modal-title",
                desc: "day-term-modal-desc",
                advice: "day-term-modal-advice",
            },
            {
                id: "bazi-term-modal",
                title: "bazi-term-modal-title",
                desc: "bazi-term-modal-desc",
                advice: "bazi-term-modal-advice",
            },
            {
                id: "week-term-modal",
                title: "week-term-modal-title",
                desc: "week-term-modal-desc",
                advice: "week-term-modal-advice",
            },
            {
                id: "clock-pillar-modal",
                title: "clock-pillar-modal-title",
                desc: "clock-pillar-modal-desc",
                advice: "clock-pillar-modal-advice",
            },
            {
                id: "festival-guide-modal",
                title: "festival-guide-title",
                desc: "festival-guide-origin",
                advice: "festival-guide-customs",
            },
        ];

        for (const cfg of modalConfigs) {
            const modal = document.getElementById(cfg.id);
            if (modal && !modal.hidden) {
                const title = getTextById(cfg.title);
                const desc = getTextById(cfg.desc);
                const advice = getTextById(cfg.advice);
                const combined = [title, desc, advice].filter(Boolean).join(". ");
                if (combined) {
                    return { title: title || "Giải nghĩa chi tiết", text: combined };
                }
            }
        }
        return null;
    };

    const extractPageReadingScript = () => {
        // Ưu tiên 1: Nếu người dùng đang mở hộp thoại giải nghĩa -> đọc luôn hộp thoại đó
        const modalScript = extractOpenModalScript();
        if (modalScript) return modalScript;

        // Ưu tiên 2: Vùng đánh dấu chủ động data-tts-content (dành cho các trang detail / tiện ích)
        const markedEls = Array.from(document.querySelectorAll("[data-tts-content]")).filter(
            (el) => !el.closest("[hidden]") && window.getComputedStyle(el).display !== "none",
        );
        if (markedEls.length) {
            const text = markedEls.map((el) => cleanText(el.innerText || el.textContent)).join(". ");
            if (text) return { title: "Nội dung luận giải", text };
        }

        // Ưu tiên 3: Kịch bản đọc tự nhiên theo từng trang lịch cốt lõi
        // 3A. Trang Bát Tự (bazi.html)
        if (document.getElementById("bazi-pillars-grid")) {
            const parts = [
                `Luận giải lá số Bát Tự. Nhật Chủ ${getTextById("bazi-daymaster-name")}.`,
                getTextById("bazi-daymaster-archetype"),
                getTextById("bazi-daymaster-desc"),
                `Trạng thái mệnh cục: ${getTextById("bazi-strength-badge")}.`,
                getTextById("bazi-strength-subtitle"),
                getTextById("bazi-wuxing-summary-note"),
            ].filter(Boolean);
            return { title: "Luận giải Bát Tự", text: parts.join(" ") };
        }

        // 3B. Trang Chi Tiết Ngày (day.html)
        if (document.getElementById("day-lucdieu-grid")) {
            const doList = getListTextById("detail-do-list");
            const dontList = getListTextById("detail-dont-list");
            const parts = [
                `Thông tin chi tiết ${getTextById("day-toolbar-heading")}.`,
                `Âm lịch ngày ${getTextById("detail-lunar-day")} ${getTextById("detail-lunar-month")}, ${getTextById("detail-canchi-day")}, mệnh ${getTextById("detail-element")}.`,
                `Trạng thái: ${getTextById("detail-day-status")}.`,
                getTextById("day-term-summary-sub"),
                getTextById("day-lucdieu-summary"),
                `Trực ${getTextById("detail-truc-title")}: ${getTextById("detail-truc-desc")}`,
                `${getTextById("detail-star-title")}: ${getTextById("detail-star-desc")}`,
                doList ? `Việc nên làm: ${doList}.` : "",
                dontList ? `Việc nên tránh: ${dontList}.` : "",
            ].filter(Boolean);
            return { title: "Luận giải ngày đang xem", text: parts.join(" ") };
        }

        // 3C. Trang Chủ / Lịch Tháng (index.html)
        if (document.getElementById("month-cal-grid")) {
            const doList = getListTextById("detail-do-list");
            const dontList = getListTextById("detail-dont-list");
            const parts = [
                `Lịch ngày ${getTextById("detail-solar-day")} ${getTextById("detail-solar-month-vn")} năm ${getTextById("detail-solar-year")}.`,
                `Âm lịch ngày ${getTextById("detail-lunar-day")} ${getTextById("detail-lunar-month")}, ${getTextById("detail-canchi-day")}, mệnh ${getTextById("detail-element")}.`,
                `${getTextById("detail-day-status")}.`,
                `Trực ${getTextById("detail-truc-title")}: ${getTextById("detail-truc-desc")}`,
                `${getTextById("detail-star-title")}: ${getTextById("detail-star-desc")}`,
                doList ? `Việc nên làm: ${doList}.` : "",
                dontList ? `Việc nên tránh: ${dontList}.` : "",
                getTextById("detail-quote-text"),
            ].filter(Boolean);
            return { title: "Tờ Lịch Bloc đang chọn", text: parts.join(" ") };
        }

        // 3D. Trang Lịch Tuần (week.html)
        if (document.getElementById("week-cal-app")) {
            const doList = getListTextById("hero-do-list");
            const dontList = getListTextById("hero-dont-list");
            const parts = [
                `${getTextById("hero-weekday-display")} ngày ${getTextById("hero-solar-display")}, ${getTextById("hero-day-fortune-text")}.`,
                getTextById("hero-lunar-display"),
                getTextById("hero-direction-line"),
                doList ? `Việc nên làm: ${doList}.` : "",
                dontList ? `Việc nên tránh: ${dontList}.` : "",
                `${getTextById("week-advice-headline")}. ${getTextById("week-advice-text")}`,
            ].filter(Boolean);
            return { title: "Tiêu điểm ngày trong tuần", text: parts.join(" ") };
        }

        // 3E. Trang Đồng Hồ (clock.html)
        if (document.getElementById("clock-bento-app")) {
            const parts = [
                `${getTextById("clock-branch-status-text")}.`,
                getTextById("clock-energy-desc"),
                `${getTextById("clock-advice-verdict")}.`,
                getTextById("clock-advice-personal"),
                `Nên làm: ${getTextById("clock-advice-do")}.`,
                `Nên tránh: ${getTextById("clock-advice-dont")}.`,
                `Phương vị giờ: ${getTextById("clock-advice-dir")}.`,
            ].filter(Boolean);
            return { title: "Gợi ý canh giờ hiện tại", text: parts.join(" ") };
        }

        // 3F. Trang Lễ Tết (festival.html)
        if (document.getElementById("festival-cal-app")) {
            const parts = [
                `${getTextById("festival-hero-title")}.`,
                `Diễn ra vào ${getTextById("festival-hero-weekday")} ngày ${getTextById("festival-hero-solar")} ${getTextById("festival-hero-year")}.`,
                getTextById("festival-hero-lunar"),
                getTextById("festival-hero-desc"),
                `Giờ Hoàng Đạo trong ngày: ${getTextById("festival-hero-hours")}.`,
            ].filter(Boolean);
            return { title: getTextById("festival-hero-title") || "Sự kiện lễ Tết", text: parts.join(" ") };
        }

        // Ưu tiên 4: Dự phòng tự động cho các trang chi tiết (Kinh Dịch, Tarot, Thần Số Học, Lịch sử...)
        const mainRoot = document.querySelector("main") || document.getElementById("main");
        if (mainRoot) {
            const nodes = Array.from(mainRoot.querySelectorAll("h1, h2, h3, p, blockquote")).filter((el) => {
                if (el.closest("[hidden], nav, footer, .bento-tooltip, [aria-hidden='true']")) return false;
                if (window.getComputedStyle(el).display === "none") return false;
                return el.textContent.trim().length > 8;
            });
            const text = nodes
                .slice(0, 18)
                .map((el) => cleanText(el.textContent))
                .join(". ");
            if (text) return { title: "Nội dung trang hiện tại", text };
        }

        return null;
    };

    // ==================== 4. ĐỘNG CƠ ĐỌC CHIA ĐOẠN (SPEAK / PAUSE / RESUME / STOP) ====================
    const showNotice = (msg, autoHideMs = 3500) => {
        if (!dockEl) return;
        const statusEl = dockEl.querySelector("#tts-dock-status");
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.hidden = !msg;
        clearTimeout(statusHideTimer);
        if (msg && autoHideMs > 0) {
            statusHideTimer = setTimeout(() => {
                if (state.status === "idle") statusEl.hidden = true;
            }, autoHideMs);
        }
    };

    const syncDockUI = () => {
        if (!dockEl) return;
        const playBtn = dockEl.querySelector("#tts-btn-play");
        const playLabel = dockEl.querySelector("#tts-btn-play-label");
        const stopBtn = dockEl.querySelector("#tts-btn-stop");
        const rateBtn = dockEl.querySelector("#tts-btn-rate");
        const statusEl = dockEl.querySelector("#tts-dock-status");

        dockEl.dataset.ttsStatus = state.status;

        if (playBtn && playLabel) {
            if (state.status === "speaking") {
                playLabel.textContent = "Tạm dừng";
                playBtn.setAttribute("aria-pressed", "true");
                playBtn.setAttribute("aria-label", "Tạm dừng đọc giọng nói");
            } else if (state.status === "paused") {
                playLabel.textContent = "Tiếp tục";
                playBtn.setAttribute("aria-pressed", "false");
                playBtn.setAttribute("aria-label", "Tiếp tục đọc giọng nói");
            } else {
                playLabel.textContent = "Nghe luận giải";
                playBtn.setAttribute("aria-pressed", "false");
                playBtn.setAttribute("aria-label", "Nghe đọc luận giải bằng giọng nói");
            }
        }

        if (stopBtn) stopBtn.hidden = state.status === "idle";
        if (rateBtn) {
            rateBtn.textContent = `${state.rate}x`;
            rateBtn.title = `Tốc độ đọc: ${state.rate}x (bấm để đổi)`;
        }

        if (statusEl && state.status !== "idle" && state.chunks.length) {
            const prefix = state.status === "paused" ? "Đang tạm dừng" : "Đang đọc";
            statusEl.textContent = `${prefix} (${Math.min(state.chunkIdx + 1, state.chunks.length)}/${state.chunks.length})${state.title ? ` • ${state.title}` : ""}`;
            statusEl.hidden = false;
        }
    };

    const stopSpeaking = ({ clearNotice = true } = {}) => {
        speakSessionId += 1;
        if (isSupported) {
            try {
                window.speechSynthesis.cancel();
            } catch (e) {
                // ignore
            }
        }
        state.status = "idle";
        state.chunks = [];
        state.chunkIdx = 0;
        if (clearNotice && dockEl) {
            const statusEl = dockEl.querySelector("#tts-dock-status");
            if (statusEl) statusEl.hidden = true;
        }
        syncDockUI();
    };

    const speakChunkAt = (index, sessionId) => {
        if (sessionId !== speakSessionId) return;
        if (index >= state.chunks.length) {
            stopSpeaking({ clearNotice: false });
            showNotice("Đã đọc xong nội dung.", 2200);
            return;
        }

        state.chunkIdx = index;
        state.status = "speaking";
        syncDockUI();

        const utter = new SpeechSynthesisUtterance(state.chunks[index]);
        utter.lang = "vi-VN";
        utter.rate = state.rate;
        utter.pitch = 1.0;

        if (!state.voice) pickVietnameseVoice();
        if (state.voice) utter.voice = state.voice;

        utter.onend = () => {
            if (sessionId !== speakSessionId) return;
            speakChunkAt(index + 1, sessionId);
        };

        utter.onerror = (ev) => {
            if (sessionId !== speakSessionId) return;
            if (ev?.error === "interrupted" || ev?.error === "canceled") return;
            stopSpeaking({ clearNotice: false });
            showNotice("Không thể phát giọng đọc trên trình duyệt này.", 3500);
        };

        window.speechSynthesis.speak(utter);
    };

    const speakText = (rawText, title = "") => {
        if (!isSupported) {
            showNotice("Trình duyệt chưa hỗ trợ đọc giọng nói.", 3500);
            return;
        }

        const chunks = splitIntoChunks(rawText);
        if (!chunks.length) {
            showNotice("Chưa có nội dung luận giải để đọc.", 2800);
            return;
        }

        pickVietnameseVoice();
        stopSpeaking({ clearNotice: true });

        const sessionId = ++speakSessionId;
        state.chunks = chunks;
        state.chunkIdx = 0;
        state.title = title;

        if (!state.hasViVoice) {
            showNotice("Máy chưa có giọng Tiếng Việt — đang đọc bằng giọng mặc định.", 4000);
        }

        speakChunkAt(0, sessionId);
    };

    const togglePlayPause = () => {
        if (!isSupported) {
            showNotice("Trình duyệt không hỗ trợ đọc giọng nói.", 3500);
            return;
        }

        if (state.status === "speaking") {
            try {
                window.speechSynthesis.pause();
                state.status = "paused";
                syncDockUI();
            } catch (e) {
                stopSpeaking();
            }
            return;
        }

        if (state.status === "paused") {
            try {
                window.speechSynthesis.resume();
                state.status = "speaking";
                syncDockUI();
            } catch (e) {
                const sid = speakSessionId;
                speakChunkAt(state.chunkIdx, sid);
            }
            return;
        }

        const extracted = extractPageReadingScript();
        if (!extracted) {
            showNotice("Chưa tìm thấy phần luận giải trên trang này.", 3000);
            return;
        }
        speakText(extracted.text, extracted.title);
    };

    const cycleSpeed = () => {
        const curIdx = RATES.indexOf(state.rate);
        state.rate = RATES[(curIdx + 1) % RATES.length];
        try {
            localStorage.setItem(RATE_STORAGE_KEY, String(state.rate));
        } catch (e) {
            // ignore
        }

        // Nếu đang đọc -> áp tốc độ mới ngay từ đoạn hiện tại
        if (state.status === "speaking" && state.chunks.length) {
            const resumeIdx = state.chunkIdx;
            const resumeChunks = [...state.chunks];
            const resumeTitle = state.title;
            stopSpeaking({ clearNotice: true });
            const sid = ++speakSessionId;
            state.chunks = resumeChunks;
            state.title = resumeTitle;
            speakChunkAt(resumeIdx, sid);
            return;
        }

        syncDockUI();
    };

    // ==================== 5. DỰNG DOCK BENTO GỌN GÓC PHẢI DƯỚI ====================
    const mountTtsDock = () => {
        if (!isSupported) return;
        // Không gắn dock trên trang đăng nhập / đăng ký để giữ giao diện tối giản
        const pageName = window.location.pathname.split("/").pop() || "";
        if (pageName === "sign-in.html" || pageName === "sign-up.html") return;

        if (document.getElementById("tts-reader-dock")) return;

        const wrap = document.createElement("div");
        wrap.innerHTML = `
            <aside class="tts-dock" id="tts-reader-dock" data-tts-status="idle" aria-label="Trình đọc luận giải bằng giọng nói">
                <p class="tts-dock__status" id="tts-dock-status" role="status" aria-live="polite" hidden></p>
                <div class="tts-dock__bar">
                    <button
                        type="button"
                        class="tts-dock__btn tts-dock__btn--play"
                        id="tts-btn-play"
                        aria-pressed="false"
                        aria-label="Nghe đọc luận giải bằng giọng nói"
                        title="Nghe đọc nội dung luận giải (tự ưu tiên Modal đang mở)"
                    >
                        <span class="tts-dock__wave" aria-hidden="true">
                            <i></i><i></i><i></i>
                        </span>
                        <span id="tts-btn-play-label">Nghe luận giải</span>
                    </button>

                    <button
                        type="button"
                        class="tts-dock__btn tts-dock__btn--rate"
                        id="tts-btn-rate"
                        aria-label="Đổi tốc độ đọc"
                        title="Đổi tốc độ đọc"
                    >
                        ${state.rate}x
                    </button>

                    <button
                        type="button"
                        class="tts-dock__btn tts-dock__btn--stop"
                        id="tts-btn-stop"
                        aria-label="Dừng đọc giọng nói"
                        title="Dừng đọc"
                        hidden
                    >
                        <i class="tts-dock__stop-ico" aria-hidden="true"></i>
                    </button>
                </div>
            </aside>
        `.trim();

        dockEl = wrap.firstElementChild;
        document.body.appendChild(dockEl);

        dockEl.querySelector("#tts-btn-play")?.addEventListener("click", togglePlayPause);
        dockEl.querySelector("#tts-btn-stop")?.addEventListener("click", () => stopSpeaking());
        dockEl.querySelector("#tts-btn-rate")?.addEventListener("click", cycleSpeed);

        syncDockUI();
    };

    // ==================== 6. KHỞI TẠO & EXPOSE API ====================
    const initTtsReader = () => {
        if (!isSupported) return;
        pickVietnameseVoice();
        if (typeof window.speechSynthesis.addEventListener === "function") {
            window.speechSynthesis.addEventListener("voiceschanged", pickVietnameseVoice);
        }
        mountTtsDock();
    };

    window.addEventListener("pagehide", () => stopSpeaking());
    window.addEventListener("beforeunload", () => stopSpeaking());

    window.TTSReader = {
        isSupported,
        speak: speakText,
        toggle: togglePlayPause,
        stop: () => stopSpeaking(),
        setRate: (r) => {
            if (RATES.includes(Number(r))) {
                state.rate = Number(r);
                syncDockUI();
            }
        },
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTtsReader);
    } else {
        initTtsReader();
    }
})();
