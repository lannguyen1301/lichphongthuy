# tts-reader.js

```js
// assets/js/tts-reader.js
// Trình Đọc Luận Giải Bằng Giọng Nói (2 Giọng Nữ: Hoài My / Nam: Nam Minh — Lai 2 Tầng):
// - Tầng 1: Phát file MP3/Opus giọng Neural tạo sẵn (qua api/audio-manifest.json, không gây 404 khi chưa có file)
// - Tầng 2: Web Speech API nâng cấp (lọc giọng Nam/Nữ, chuẩn hóa số La Mã & ngày tháng, ngắt câu tự nhiên)
// - Mobile (<= 767.98px): Gom gọn thành nút tròn sóng âm, chạm để bung bộ điều khiển
(() => {
    const RATE_STORAGE_KEY = "lpt_tts_rate_v1";
    const GENDER_STORAGE_KEY = "lpt_tts_voice_gender_v1";
    const RATES = [0.9, 1.0, 1.15, 1.3];

    const isSpeechSupported =
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        typeof window.SpeechSynthesisUtterance !== "undefined";

    let savedRate = 1.0;
    let savedGender = "female"; // "female" (Hoài My) | "male" (Nam Minh)
    try {
        const parsedRate = Number(localStorage.getItem(RATE_STORAGE_KEY));
        if (RATES.includes(parsedRate)) savedRate = parsedRate;
        const parsedGender = localStorage.getItem(GENDER_STORAGE_KEY);
        if (parsedGender === "male" || parsedGender === "female") savedGender = parsedGender;
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }

    let state = {
        mode: "idle", // "idle" | "audio" | "speech"
        status: "idle", // "idle" | "speaking" | "paused"
        chunks: [],
        chunkIdx: 0,
        rate: savedRate,
        gender: savedGender,
        voice: null,
        hasViVoice: false,
        hasMatchedGenderVoice: false,
        title: "",
        mobileExpanded: false,
    };

    let dockEl = null;
    let statusHideTimer = null;
    let speakSessionId = 0;

    // Tài nguyên tầng 1 (HTML5 Audio + Manifest)
    let audioPlayer = null;
    let audioManifestCache = null;
    let audioManifestPromise = null;
    let activeDetailContext = null;

    const isCompactViewport = () => window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

    const formatSeconds = (sec) => {
        if (!Number.isFinite(sec) || sec < 0) return "00:00";
        const total = Math.floor(sec);
        const m = String(Math.floor(total / 60)).padStart(2, "0");
        const s = String(total % 60).padStart(2, "0");
        return `${m}:${s}`;
    };

    const loadAudioManifest = async () => {
        if (audioManifestCache) return audioManifestCache;
        if (window.TTS_AUDIO_MANIFEST && typeof window.TTS_AUDIO_MANIFEST === "object") {
            audioManifestCache = window.TTS_AUDIO_MANIFEST;
            return audioManifestCache;
        }
        if (audioManifestPromise) return audioManifestPromise;

        audioManifestPromise = fetch("./api/audio-manifest.json")
            .then((res) => (res.ok ? res.json() : {}))
            .then((data) => {
                audioManifestCache = data && typeof data === "object" ? data : {};
                return audioManifestCache;
            })
            .catch(() => {
                audioManifestCache = {};
                return audioManifestCache;
            });

        return audioManifestPromise;
    };

    const resolvePrebuiltAudioUrl = async (audioKey, gender) => {
        if (!audioKey) return "";
        const manifest = await loadAudioManifest();
        const entry = manifest?.[audioKey];
        if (!entry) return "";

        if (typeof entry === "object" && !Array.isArray(entry)) {
            const directPath = entry[gender];
            if (typeof directPath === "string" && directPath.trim()) {
                return directPath.startsWith("./") || /^https?:\/\//i.test(directPath)
                    ? directPath
                    : `./assets/audio/${directPath.replace(/^\/+/, "")}`;
            }
        }

        const supportedGenders = Array.isArray(entry) ? entry : entry === true ? ["female", "male"] : [];
        if (supportedGenders.includes(gender)) {
            return `./assets/audio/${audioKey}/${gender}.mp3`;
        }
        return "";
    };

    // ==================== 1. CHỌN GIỌNG TIẾNG VIỆT (NỮ HOÀI MY / NAM MINH) ====================
    const pickVietnameseVoice = (gender = state.gender) => {
        if (!isSpeechSupported) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;

        const viVoices = voices.filter((v) => /^vi([-_]|$)/i.test(v.lang || ""));
        if (!viVoices.length) {
            state.hasViVoice = false;
            state.hasMatchedGenderVoice = false;
            state.voice = null;
            return null;
        }

        state.hasViVoice = true;

        if (gender === "male") {
            const maleVoice =
                viVoices.find((v) => /namminh|nam minh/i.test(v.name)) ||
                viVoices.find((v) => /\b(an|minh|nam|male|man)\b/i.test(v.name));

            if (maleVoice) {
                state.hasMatchedGenderVoice = true;
                state.voice = maleVoice;
                return maleVoice;
            }
            state.hasMatchedGenderVoice = false;
            state.voice = viVoices[0];
            return state.voice;
        }

        const femaleVoice =
            viVoices.find((v) => /hoaimy|hoai my/i.test(v.name)) ||
            viVoices.find((v) => /\b(linh|mai|lan|huong|female|woman|nu)\b/i.test(v.name)) ||
            viVoices.find((v) => /google/i.test(v.name));

        state.hasMatchedGenderVoice = Boolean(femaleVoice);
        state.voice = femaleVoice || viVoices[0];
        return state.voice;
    };

    // ==================== 2. CHUẨN HÓA VĂN BẢN TIẾNG VIỆT TỰ NHIÊN ====================
    const ROMAN_MAP = {
        I: 1,
        II: 2,
        III: 3,
        IV: 4,
        V: 5,
        VI: 6,
        VII: 7,
        VIII: 8,
        IX: 9,
        X: 10,
        XI: 11,
        XII: 12,
        XIII: 13,
        XIV: 14,
        XV: 15,
        XVI: 16,
        XVII: 17,
        XVIII: 18,
        XIX: 19,
        XX: 20,
        XXI: 21,
    };

    const cleanText = (str) =>
        String(str || "")
            .replace(/[✦•▪▸►→←⇄↗✕✓⚠]/g, ", ")
            .replace(/\s*\|\s*/g, ", ")
            .replace(/\(\s*(\d{3,4})\s*[-–—]\s*(\d{3,4})\s*\)/g, ", từ năm $1 đến năm $2,")
            .replace(/(\d{1,2})\/(\d{1,2})\/(\d{4})/g, "ngày $1 tháng $2 năm $3")
            .replace(/(^|\s|\()(\d{1,2})\/(\d{1,2})(?=$|\s|\)|[.,;!?])/g, "$1ngày $2 tháng $3")
            .replace(
                /\b(thế kỷ|thế chiến|lần thứ|giai đoạn|chương|phần|tập|đại hội|quốc tế thứ)\s+(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\b/gi,
                (_, prefix, roman) => {
                    const num = ROMAN_MAP[roman.toUpperCase()];
                    return num ? `${prefix} ${num}` : `${prefix} ${roman}`;
                },
            )
            .replace(/\bTP\.?\s*HCM\b/gi, "Thành phố Hồ Chí Minh")
            .replace(/\bÂL\b/g, "Âm lịch")
            .replace(/\bDL\b/g, "Dương lịch")
            .replace(/\bDNA\b/g, "D N A")
            .replace(/\s+/g, " ")
            .replace(/,\s*,+/g, ", ")
            .replace(/\.\s*\.+/g, ".")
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

    const splitIntoChunks = (fullText, maxLen = 320) => {
        const cleaned = cleanText(fullText);
        if (!cleaned) return [];

        const rawSentences = cleaned
            .split(/(?<=[.!?;:\n])\s+/)
            .map((s) => s.trim())
            .filter(Boolean);

        const chunks = [];
        let buffer = "";

        const flush = () => {
            if (buffer.trim()) chunks.push(buffer.trim());
            buffer = "";
        };

        rawSentences.forEach((sentence) => {
            if (sentence.length > maxLen) {
                flush();
                const clauses = sentence.split(/,\s+/);
                clauses.forEach((cl) => {
                    if ((buffer + ", " + cl).length > maxLen) flush();
                    buffer = buffer ? `${buffer}, ${cl}` : cl;
                });
                flush();
                return;
            }
            if ((buffer + " " + sentence).length > maxLen) {
                flush();
                buffer = sentence;
            } else {
                buffer = buffer ? `${buffer} ${sentence}` : sentence;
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
                    return { title: title || "Giải nghĩa chi tiết", text: combined, audioKey: "" };
                }
            }
        }
        return null;
    };

    const extractPageReadingScript = () => {
        const modalScript = extractOpenModalScript();
        if (modalScript) return modalScript;

        if (document.getElementById("article-body-content")) {
            const mainTitle = getTextById("article-main-title");
            const occasion = getTextById("article-occasion-text");
            const quote = getTextById("article-quote-text");
            const bodyEl = document.getElementById("article-body-content");
            const bodyParagraphs = bodyEl
                ? Array.from(bodyEl.querySelectorAll("p"))
                      .map((p) => cleanText(p.textContent))
                      .filter(Boolean)
                      .join(" ")
                : "";

            const parts = [
                mainTitle ? `${mainTitle}.` : "",
                occasion && occasion !== mainTitle ? occasion : "",
                quote ? `Danh ngôn tiêu biểu: ${quote}.` : "",
                bodyParagraphs,
            ].filter(Boolean);

            return {
                title: mainTitle || "Tư liệu lịch sử",
                text: parts.join(" "),
                audioKey: activeDetailContext?.audioKey || "",
            };
        }

        const markedEls = Array.from(document.querySelectorAll("[data-tts-content]")).filter(
            (el) => !el.closest("[hidden]") && window.getComputedStyle(el).display !== "none",
        );
        if (markedEls.length) {
            const text = markedEls.map((el) => cleanText(el.innerText || el.textContent)).join(". ");
            if (text) return { title: "Nội dung luận giải", text, audioKey: "" };
        }

        if (document.getElementById("bazi-pillars-grid")) {
            const parts = [
                `Luận giải lá số Bát Tự. Nhật Chủ ${getTextById("bazi-daymaster-name")}.`,
                getTextById("bazi-daymaster-archetype"),
                getTextById("bazi-daymaster-desc"),
                `Trạng thái mệnh cục: ${getTextById("bazi-strength-badge")}.`,
                getTextById("bazi-strength-subtitle"),
                getTextById("bazi-wuxing-summary-note"),
            ].filter(Boolean);
            return { title: "Luận giải Bát Tự", text: parts.join(" "), audioKey: "" };
        }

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
            return { title: "Luận giải ngày đang xem", text: parts.join(" "), audioKey: "" };
        }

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
            return { title: "Tờ Lịch Bloc đang chọn", text: parts.join(" "), audioKey: "" };
        }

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
            return { title: "Tiêu điểm ngày trong tuần", text: parts.join(" "), audioKey: "" };
        }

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
            return { title: "Gợi ý canh giờ hiện tại", text: parts.join(" "), audioKey: "" };
        }

        if (document.getElementById("festival-cal-app")) {
            const parts = [
                `${getTextById("festival-hero-title")}.`,
                `Diễn ra vào ${getTextById("festival-hero-weekday")} ngày ${getTextById("festival-hero-solar")} ${getTextById("festival-hero-year")}.`,
                getTextById("festival-hero-lunar"),
                getTextById("festival-hero-desc"),
                `Giờ Hoàng Đạo trong ngày: ${getTextById("festival-hero-hours")}.`,
            ].filter(Boolean);
            return {
                title: getTextById("festival-hero-title") || "Sự kiện lễ Tết",
                text: parts.join(" "),
                audioKey: "",
            };
        }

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
            if (text) return { title: "Nội dung trang hiện tại", text, audioKey: "" };
        }

        return null;
    };

    // ==================== 4. ĐỘNG CƠ PHÁT (TẦNG 1: AUDIO FILE -> TẦNG 2: WEB SPEECH) ====================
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
        const voiceBtn = dockEl.querySelector("#tts-btn-voice");
        const statusEl = dockEl.querySelector("#tts-dock-status");

        const effectiveExpanded = state.status !== "idle" || state.mobileExpanded;
        dockEl.dataset.ttsStatus = state.status;
        dockEl.dataset.ttsGender = state.gender;
        dockEl.dataset.ttsExpanded = String(effectiveExpanded);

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
                playBtn.setAttribute(
                    "aria-label",
                    isCompactViewport() && !state.mobileExpanded
                        ? "Mở bộ điều khiển nghe luận giải"
                        : "Nghe đọc luận giải bằng giọng nói",
                );
            }
        }

        if (voiceBtn) {
            const isMale = state.gender === "male";
            voiceBtn.textContent = isMale ? "Nam" : "Nữ";
            voiceBtn.title = isMale
                ? "Giọng đọc: Nam (Nam Minh) — Bấm để đổi sang giọng Nữ"
                : "Giọng đọc: Nữ (Hoài My) — Bấm để đổi sang giọng Nam";
            voiceBtn.setAttribute("aria-label", voiceBtn.title);
        }

        if (stopBtn) stopBtn.hidden = state.status === "idle";
        if (rateBtn) {
            rateBtn.textContent = `${state.rate}x`;
            rateBtn.title = `Tốc độ đọc: ${state.rate}x (bấm để đổi)`;
        }

        if (statusEl && state.status !== "idle") {
            const genderTag = state.gender === "male" ? "Giọng Nam" : "Giọng Nữ";
            const prefix = state.status === "paused" ? "Tạm dừng" : "Đang đọc";

            if (state.mode === "audio" && audioPlayer) {
                const cur = formatSeconds(audioPlayer.currentTime);
                const dur = Number.isFinite(audioPlayer.duration) ? ` / ${formatSeconds(audioPlayer.duration)}` : "";
                statusEl.textContent = `${prefix} (${genderTag} • ${cur}${dur})${state.title ? ` • ${state.title}` : ""}`;
                statusEl.hidden = false;
            } else if (state.chunks.length) {
                statusEl.textContent = `${prefix} (${genderTag} • ${Math.min(state.chunkIdx + 1, state.chunks.length)}/${state.chunks.length})${state.title ? ` • ${state.title}` : ""}`;
                statusEl.hidden = false;
            }
        }
    };

    const stopAudioPlayer = () => {
        if (!audioPlayer) return;
        try {
            audioPlayer.pause();
            audioPlayer.onended = null;
            audioPlayer.onerror = null;
            audioPlayer.ontimeupdate = null;
            audioPlayer.removeAttribute("src");
            audioPlayer.load();
        } catch {
            // ignore
        }
    };

    const stopSpeaking = ({ clearNotice = true, collapseMobile = false } = {}) => {
        speakSessionId += 1;
        stopAudioPlayer();

        if (isSpeechSupported) {
            try {
                window.speechSynthesis.cancel();
            } catch {
                // ignore
            }
        }

        state.mode = "idle";
        state.status = "idle";
        state.chunks = [];
        state.chunkIdx = 0;
        if (collapseMobile) state.mobileExpanded = false;

        if (clearNotice && dockEl) {
            const statusEl = dockEl.querySelector("#tts-dock-status");
            if (statusEl) statusEl.hidden = true;
        }
        syncDockUI();
    };

    const playAudioUrl = (audioUrl, title, sessionId, onFallbackSpeech) => {
        if (!audioPlayer) audioPlayer = new Audio();
        stopAudioPlayer();

        state.mode = "audio";
        state.status = "speaking";
        state.title = title;
        syncDockUI();

        audioPlayer.src = audioUrl;
        audioPlayer.playbackRate = state.rate;

        audioPlayer.ontimeupdate = () => {
            if (sessionId === speakSessionId && state.status === "speaking") syncDockUI();
        };

        audioPlayer.onended = () => {
            if (sessionId !== speakSessionId) return;
            stopSpeaking({ clearNotice: false });
            showNotice("Đã đọc xong nội dung.", 2200);
        };

        audioPlayer.onerror = () => {
            if (sessionId !== speakSessionId) return;
            stopAudioPlayer();
            if (typeof onFallbackSpeech === "function") onFallbackSpeech();
        };

        audioPlayer.play().catch(() => {
            if (sessionId !== speakSessionId) return;
            stopAudioPlayer();
            if (typeof onFallbackSpeech === "function") onFallbackSpeech();
        });
    };

    const speakChunkAt = (index, sessionId) => {
        if (sessionId !== speakSessionId) return;
        if (index >= state.chunks.length) {
            stopSpeaking({ clearNotice: false });
            showNotice("Đã đọc xong nội dung.", 2200);
            return;
        }

        state.mode = "speech";
        state.chunkIdx = index;
        state.status = "speaking";
        syncDockUI();

        const utter = new SpeechSynthesisUtterance(state.chunks[index]);
        utter.lang = "vi-VN";
        utter.rate = state.rate;
        utter.pitch = state.gender === "male" && !state.hasMatchedGenderVoice ? 0.92 : 1.0;

        if (!state.voice) pickVietnameseVoice(state.gender);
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

    const startSpeechFallback = (rawText, title, sessionId) => {
        if (!isSpeechSupported) {
            stopSpeaking({ clearNotice: false });
            showNotice("Trình duyệt chưa hỗ trợ đọc giọng nói.", 3500);
            return;
        }

        const chunks = splitIntoChunks(rawText);
        if (!chunks.length) {
            stopSpeaking({ clearNotice: false });
            showNotice("Chưa có nội dung luận giải để đọc.", 2800);
            return;
        }

        pickVietnameseVoice(state.gender);
        state.chunks = chunks;
        state.chunkIdx = 0;
        state.title = title;

        if (!state.hasViVoice) {
            showNotice("Máy chưa cài giọng Tiếng Việt — đang đọc bằng giọng mặc định.", 4000);
        }

        speakChunkAt(0, sessionId);
    };

    const speakScript = async ({ text, title = "", audioKey = "" } = {}) => {
        stopSpeaking({ clearNotice: true });
        state.mobileExpanded = true;
        const sessionId = ++speakSessionId;

        const audioUrl = await resolvePrebuiltAudioUrl(audioKey, state.gender);
        if (sessionId !== speakSessionId) return;

        if (audioUrl) {
            playAudioUrl(audioUrl, title, sessionId, () => startSpeechFallback(text, title, sessionId));
            return;
        }

        startSpeechFallback(text, title, sessionId);
    };

    const togglePlayPause = () => {
        if (state.status === "speaking") {
            if (state.mode === "audio" && audioPlayer) {
                audioPlayer.pause();
                state.status = "paused";
                syncDockUI();
                return;
            }
            if (isSpeechSupported) {
                try {
                    window.speechSynthesis.pause();
                    state.status = "paused";
                    syncDockUI();
                } catch {
                    stopSpeaking();
                }
            }
            return;
        }

        if (state.status === "paused") {
            if (state.mode === "audio" && audioPlayer) {
                audioPlayer.play().catch(() => stopSpeaking());
                state.status = "speaking";
                syncDockUI();
                return;
            }
            if (isSpeechSupported) {
                try {
                    window.speechSynthesis.resume();
                    state.status = "speaking";
                    syncDockUI();
                } catch {
                    speakChunkAt(state.chunkIdx, speakSessionId);
                }
            }
            return;
        }

        const extracted = extractPageReadingScript();
        if (!extracted || !extracted.text) {
            showNotice("Chưa tìm thấy phần luận giải trên trang này.", 3000);
            return;
        }
        speakScript(extracted);
    };

    const handlePlayButtonClick = () => {
        if (isCompactViewport() && state.status === "idle" && !state.mobileExpanded) {
            state.mobileExpanded = true;
            syncDockUI();
            return;
        }
        togglePlayPause();
    };

    const toggleVoiceGender = () => {
        state.gender = state.gender === "female" ? "male" : "female";
        try {
            localStorage.setItem(GENDER_STORAGE_KEY, state.gender);
        } catch {
            // ignore
        }
        pickVietnameseVoice(state.gender);

        if (state.status !== "idle") {
            const extracted = extractPageReadingScript();
            if (extracted?.text) {
                speakScript(extracted);
                return;
            }
        }
        syncDockUI();
    };

    const cycleSpeed = () => {
        const curIdx = RATES.indexOf(state.rate);
        state.rate = RATES[(curIdx + 1) % RATES.length];
        try {
            localStorage.setItem(RATE_STORAGE_KEY, String(state.rate));
        } catch {
            // ignore
        }

        if (state.mode === "audio" && audioPlayer && state.status !== "idle") {
            audioPlayer.playbackRate = state.rate;
            syncDockUI();
            return;
        }

        if (state.mode === "speech" && state.status === "speaking" && state.chunks.length) {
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

    // ==================== 5. DỰNG DOCK BENTO GÓC PHẢI DƯỚI ====================
    const mountTtsDock = () => {
        const pageName = window.location.pathname.split("/").pop() || "";
        if (pageName === "sign-in.html" || pageName === "sign-up.html") return;
        if (document.getElementById("tts-reader-dock")) return;

        const wrap = document.createElement("div");
        wrap.innerHTML = `
            <aside
                class="tts-dock"
                id="tts-reader-dock"
                data-tts-status="idle"
                data-tts-gender="${state.gender}"
                data-tts-expanded="false"
                aria-label="Trình đọc luận giải bằng giọng nói"
            >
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
                        class="tts-dock__btn tts-dock__btn--rate tts-dock__btn--voice"
                        id="tts-btn-voice"
                        aria-label="Đổi giọng đọc Nam hoặc Nữ"
                        title="Đổi giọng đọc Nam / Nữ"
                    >
                        ${state.gender === "male" ? "Nam" : "Nữ"}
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

                    <button
                        type="button"
                        class="tts-dock__btn tts-dock__btn--collapse"
                        id="tts-btn-collapse"
                        aria-label="Thu gọn trình đọc giọng nói"
                        title="Thu gọn"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </div>
            </aside>
        `.trim();

        dockEl = wrap.firstElementChild;
        document.body.appendChild(dockEl);

        dockEl.querySelector("#tts-btn-play")?.addEventListener("click", handlePlayButtonClick);
        dockEl.querySelector("#tts-btn-voice")?.addEventListener("click", toggleVoiceGender);
        dockEl.querySelector("#tts-btn-stop")?.addEventListener("click", () => stopSpeaking({ collapseMobile: true }));
        dockEl.querySelector("#tts-btn-rate")?.addEventListener("click", cycleSpeed);
        dockEl.querySelector("#tts-btn-collapse")?.addEventListener("click", () => {
            state.mobileExpanded = false;
            syncDockUI();
        });

        // Chạm ra ngoài dock lúc nghỉ trên mobile -> tự thu gọn thành nút tròn
        document.addEventListener("click", (e) => {
            if (!isCompactViewport() || !state.mobileExpanded || state.status !== "idle") return;
            if (dockEl && !dockEl.contains(e.target)) {
                state.mobileExpanded = false;
                syncDockUI();
            }
        });

        window.addEventListener("resize", () => {
            if (!isCompactViewport() && state.mobileExpanded) {
                state.mobileExpanded = false;
                syncDockUI();
            }
        });

        syncDockUI();
    };

    // ==================== 6. KHỞI TẠO & EXPOSE API ====================
    const initTtsReader = () => {
        if (isSpeechSupported) {
            pickVietnameseVoice(state.gender);
            if (typeof window.speechSynthesis.addEventListener === "function") {
                window.speechSynthesis.addEventListener("voiceschanged", () => pickVietnameseVoice(state.gender));
            }
        }
        mountTtsDock();
    };

    window.addEventListener("detail-rendered", (e) => {
        activeDetailContext = e?.detail || null;
        if (state.status !== "idle") stopSpeaking();
    });

    window.addEventListener("pagehide", () => stopSpeaking());
    window.addEventListener("beforeunload", () => stopSpeaking());

    window.TTSReader = {
        isSupported: true,
        speak: (rawText, title = "", audioKey = "") => speakScript({ text: rawText, title, audioKey }),
        toggle: togglePlayPause,
        stop: () => stopSpeaking(),
        setGender: (g) => {
            if (g === "male" || g === "female") {
                state.gender = g;
                try {
                    localStorage.setItem(GENDER_STORAGE_KEY, g);
                } catch {
                    // ignore
                }
                pickVietnameseVoice(g);
                syncDockUI();
            }
        },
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
```
