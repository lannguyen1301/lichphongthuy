// assets/js/utilities/util-tarot.js
// Mục 4.2: Tarot 78 Lá — Tách hành động Tráo bài & Rút bài trên quạt 9 lá,
// Lật 3D, Lightbox chiều Ngược, 2x2 Khía cạnh + 4 Thông số nhanh, Tooltip 78 lá & .util-ico
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        TAROT_IMG_DIR,
        TAROT_IMG_EXT,
        CARD_IMG_WIDTH,
        CARD_IMG_HEIGHT,
        pad,
        escapeHtml,
        setText,
        setAttr,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        openUtilModal,
        openCardLightbox,
    } = Hub;

    const TAROT_HISTORY_KEY = "feng_shui_util_tarot_history_v1";
    const FAN_COUNT = 9;
    const REDUCE_MOTION = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const SUIT_META = {
        major: {
            label: "Bộ Ẩn Chính",
            en: "Major Arcana",
            short: "Ẩn Chính",
            tier: "Ẩn Chính • Bước ngoặt",
            essenceTitle: "Đặc tính Bộ Ẩn Chính (Major Arcana)",
            essenceDesc:
                "Đại diện cho các bước ngoặt lớn, bài học trưởng thành và dòng chảy dài hạn định hình hành trình của bạn.",
        },
        wands: {
            label: "Bộ Gậy",
            en: "Suit of Wands",
            short: "Bộ Gậy",
            tier: "Ẩn Phụ • Khởi xướng",
            essenceTitle: "Bộ Gậy • Nguyên tố Lửa",
            essenceDesc:
                "Chủ quản ý chí tiên phong, cảm hứng sáng tạo, sự nhiệt huyết và năng lượng hành động bứt phá.",
        },
        swords: {
            label: "Bộ Kiếm",
            en: "Suit of Swords",
            short: "Bộ Kiếm",
            tier: "Ẩn Phụ • Trí tuệ",
            essenceTitle: "Bộ Kiếm • Nguyên tố Khí",
            essenceDesc:
                "Đại diện cho tư duy phân tích sắc bén, sự minh bạch, chiến lược giao tiếp và bản lĩnh ra quyết định.",
        },
        cups: {
            label: "Bộ Cốc",
            en: "Suit of Cups",
            short: "Bộ Cốc",
            tier: "Ẩn Phụ • Cảm xúc",
            essenceTitle: "Bộ Cốc • Nguyên tố Nước",
            essenceDesc: "Phản ánh đời sống nội tâm, tình cảm, sự thấu cảm, các mối nhân duyên và chiều sâu trực giác.",
        },
        pentacles: {
            label: "Bộ Tiền",
            en: "Suit of Pentacles",
            short: "Bộ Tiền",
            tier: "Ẩn Phụ • Thực tiễn",
            essenceTitle: "Bộ Tiền • Nguyên tố Đất",
            essenceDesc:
                "Gắn liền với tài chính, sự nghiệp thực tiễn, kỹ năng chuyên môn, sức khỏe và nền tảng bền vững.",
        },
    };

    const ELEMENT_META = {
        fire: {
            label: "Nguyên tố Lửa",
            rhythm: "Lửa • Hành động nhanh",
            uprightPractice:
                "Ưu tiên hành động quyết đoán, chủ động khởi xướng đầu việc quan trọng thay vì chờ đợi hoàn hảo.",
            reversedPractice:
                "Hạ nhiệt trước khi chốt quyết định lớn, rà soát lại nguồn lực và ưu tiên từng mục tiêu một.",
        },
        water: {
            label: "Nguyên tố Nước",
            rhythm: "Nước • Thấu cảm & kết nối",
            uprightPractice:
                "Lắng nghe trực giác, nuôi dưỡng các mối quan hệ tin cậy và đặt sự chân thành lên hàng đầu.",
            reversedPractice: "Giữ ranh giới cảm xúc lành mạnh, tách bạch dữ kiện thực tế khỏi lo lắng nhất thời.",
        },
        air: {
            label: "Nguyên tố Khí",
            rhythm: "Khí • Tư duy & chiến lược",
            uprightPractice:
                "Ghi rõ kế hoạch, trao đổi thẳng thắn bằng số liệu và cắt bỏ những yếu tố gây nhiễu thông tin.",
            reversedPractice:
                "Tránh suy nghĩ vòng vo quá mức; chọn 1 bước thử nghiệm nhỏ để kiểm chứng thay vì trì hoãn.",
        },
        earth: {
            label: "Nguyên tố Đất",
            rhythm: "Đất • Tích lũy bền vững",
            uprightPractice:
                "Đi từng bước chắc chắn, chú trọng quy trình, chất lượng chuyên môn và kỷ luật tài chính dài hạn.",
            reversedPractice:
                "Rà lại thói quen chi tiêu, lịch làm việc và dọn dẹp các đầu việc tồn đọng trước khi mở rộng.",
        },
    };

    const ico = (name, size = "sm") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}" aria-hidden="true"></i>`;

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const getSecureUint32 = () => {
        if (window.crypto?.getRandomValues) {
            const buf = new Uint32Array(1);
            window.crypto.getRandomValues(buf);
            return buf[0] >>> 0;
        }
        return (Math.floor(Math.random() * 0xffffffff) ^ Math.floor(performance.now() * 1000)) >>> 0;
    };

    const getTooltipEdgeClass4 = (idx) => {
        const col = idx % 4;
        if (col === 0) return " has-bento-tooltip--left";
        if (col === 3) return " has-bento-tooltip--right";
        return "";
    };

    let tarotDeck = [];
    let fanSpread = []; // 9 lá đã chia sẵn trên quạt: [{ card, orient }]
    let activeFanIdx = -1;
    let currentCard = null;
    let currentOrient = "upright";
    let activeSuitFilter = "all";
    let activeElemFilter = "all";
    let isShuffling = false;
    let isFlipping = false;
    let drawHistory = [];

    const getSuitKey = (card) => (card.arcana === "major" || !card.suit ? "major" : card.suit);
    const getBackImageUrl = () => `${TAROT_IMG_DIR}/back.${TAROT_IMG_EXT}`;
    const getBackFallbackPng = () => `${TAROT_IMG_DIR}/back.png`;
    const getCardImageUrl = (card) => `${TAROT_IMG_DIR}/${getSuitKey(card)}/${card.slug}.${TAROT_IMG_EXT}`;
    const getDetailHref = (card, orient = "upright") =>
        `./tarot-detail.html?slug=${encodeURIComponent(card.slug)}&orient=${encodeURIComponent(orient)}`;

    const bindBackImageSafe = (img) => {
        if (!img) return;
        img.onerror = () => {
            if (!img.src.endsWith(".png")) {
                img.src = getBackFallbackPng();
                return;
            }
            img.onerror = null;
        };
        img.src = getBackImageUrl();
    };

    const replaySlideAnim = () => {
        if (REDUCE_MOTION()) return;
        const resultBox = document.getElementById("tr-result-box");
        if (!resultBox) return;
        resultBox.classList.remove("is-sliding");
        void resultBox.offsetWidth;
        resultBox.classList.add("is-sliding");
    };

    const loadHistory = () => {
        try {
            const raw = localStorage.getItem(TAROT_HISTORY_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
        } catch (err) {
            return [];
        }
    };

    const saveHistory = (list) => {
        try {
            localStorage.setItem(TAROT_HISTORY_KEY, JSON.stringify(list.slice(0, 5)));
        } catch (err) {
            // Bỏ qua nếu bộ nhớ đầy
        }
    };

    // Xào Fisher-Yates thật sự từ 78 lá và chia 9 lá không trùng lên 9 vị trí trên quạt
    const dealFanSpread = () => {
        if (!tarotDeck.length) return;
        const pool = [...tarotDeck];
        for (let i = pool.length - 1; i > 0; i--) {
            const j = getSecureUint32() % (i + 1);
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        fanSpread = pool.slice(0, FAN_COUNT).map((card) => ({
            card,
            orient: getSecureUint32() % 100 < 72 ? "upright" : "reversed",
        }));
        activeFanIdx = -1;
    };

    const syncFanSelection = (pickedIdx = -1) => {
        activeFanIdx = pickedIdx;
        document.querySelectorAll("#tr-deck-fan .util-tarot-back").forEach((btn, i) => {
            const isPicked = i === pickedIdx;
            btn.classList.toggle("is-picked", isPicked);
            btn.setAttribute("aria-pressed", String(isPicked));
        });
    };

    // Gợi ý Có / Không từ chiều lá bài và sắc thái năng lượng
    const resolveYesNoHint = (card, orient) => {
        if (orient === "reversed") return "Tạm chậm lại • Cần rà soát";
        const slug = String(card.slug || "");
        const heavySlugs = [
            "12-the-hanged-man",
            "15-the-devil",
            "16-the-tower",
            "18-the-moon",
            "03-three-of-swords",
            "05-five-of-swords",
            "07-seven-of-swords",
            "08-eight-of-swords",
            "09-nine-of-swords",
            "10-ten-of-swords",
            "05-five-of-cups",
            "05-five-of-pentacles",
        ];
        if (heavySlugs.some((s) => slug.includes(s))) return "Cân nhắc kỹ trước khi chốt";
        return "Thuận lợi • Nên tiến hành";
    };

    const openTarotLightbox = (card, orient = "upright") => {
        if (!card || typeof openCardLightbox !== "function") return;
        const frontImg = document.getElementById("tr-card-front-img");
        const isRev = orient === "reversed";
        const titleVi = card.name?.vi || "";
        const titleEn = card.name?.en || "";
        const orientLabel = isRev ? "Chiều Ngược (Reversed)" : "Chiều Xuôi (Upright)";
        const imgSrc = frontImg?.currentSrc || frontImg?.src || getCardImageUrl(card);

        openCardLightbox(imgSrc, `${card.label}. ${titleVi} (${titleEn}) • ${orientLabel}`, {
            reversed: isRev,
            alt: `Lá bài Tarot ${card.label} - ${titleVi} (${titleEn}) - ${orientLabel}`,
        });
    };

    const openTarotModal = (card, orient = "upright") => {
        if (!card) return;
        const suitKey = getSuitKey(card);
        const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
        const elemInfo = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const side = card[orient] || card.upright || {};
        const isRev = orient === "reversed";
        const imgUrl = getCardImageUrl(card);
        const backWebp = getBackImageUrl();
        const backPng = getBackFallbackPng();
        const titleVi = card.name?.vi || "";
        const titleEn = card.name?.en || "";

        openUtilModal({
            category: `${suitInfo.label} • ${suitInfo.en}`,
            title: `${card.label}. ${titleVi} (${titleEn})`,
            visualHtml: `
                <img
                    src="${imgUrl}"
                    alt="${escapeHtml(`${titleVi} (${titleEn}) - ${isRev ? "Chiều Ngược" : "Chiều Xuôi"}`)}"
                    width="${CARD_IMG_WIDTH}"
                    height="${CARD_IMG_HEIGHT}"
                    class="util-modal-card-img ${isRev ? "is-reversed" : ""}"
                    onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${backWebp}';}else{this.onerror=null;this.src='${backPng}';}"
                />
                <strong class="util-tr-inline-heading">
                    ${ico(isRev ? "rotate-ccw" : "sparkle", "sm")}
                    <span>${isRev ? "Chiều Ngược (Reversed)" : "Chiều Xuôi (Upright)"}</span>
                </strong>
            `,
            isFilteredVisual: false,
            pills: [isRev ? "Lá bài Ngược" : "Lá bài Xuôi", suitInfo.short, elemInfo.label, `Lá #${pad(card.id)} / 78`],
            box1Title: "Tóm tắt & Công việc, Tài chính",
            desc: `${side.summary || ""} ${side.aspects?.career ? `— Công việc: ${side.aspects.career}` : ""}`.trim(),
            box2Title: "Thông điệp & Lời khuyên",
            advice: side.message || "",
            actionHref: getDetailHref(card, orient),
            actionLabel: `Xem giải nghĩa 2 chiều lá ${titleVi}`,
            actionTarget: "_self",
        });
    };

    const renderHistoryPills = () => {
        const wrap = document.getElementById("tr-history-wrap");
        const listEl = document.getElementById("tr-history-list");
        if (!wrap || !listEl) return;

        if (!drawHistory.length || !tarotDeck.length) {
            wrap.hidden = true;
            return;
        }

        wrap.hidden = false;
        listEl.innerHTML = drawHistory
            .map((entry) => {
                const card = tarotDeck.find((c) => Number(c.id) === Number(entry.id));
                if (!card) return "";
                const isCur = currentCard && currentCard.id === card.id && currentOrient === entry.orient;
                const iconName = entry.orient === "reversed" ? "rotate-ccw" : "sparkle";
                return `
                    <button
                        type="button"
                        class="util-al-quick-chip util-tr-history-chip ${isCur ? "is-active" : ""}"
                        data-tr-history-id="${card.id}"
                        data-tr-history-orient="${entry.orient}"
                        aria-pressed="${isCur}"
                        title="Xem lại lá ${escapeHtml(card.name?.vi)} (${entry.orient === "reversed" ? "Ngược" : "Xuôi"})"
                    >
                        ${ico(iconName, "sm")}
                        <span>#${pad(card.id)} ${escapeHtml(card.name?.vi)}</span>
                    </button>
                `;
            })
            .join("");
    };

    const renderActiveCard = (card, orient = "upright", { animateFlip = false, animateSlide = false } = {}) => {
        if (!card) return;
        currentCard = card;
        currentOrient = orient === "reversed" ? "reversed" : "upright";

        const suitKey = getSuitKey(card);
        const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
        const elemInfo = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const side = card[currentOrient] || card.upright || {};
        const altOrient = currentOrient === "reversed" ? "upright" : "reversed";
        const altSide = card[altOrient] || {};
        const isRev = currentOrient === "reversed";
        const imgUrl = getCardImageUrl(card);
        const titleVi = card.name?.vi || "";
        const titleEn = card.name?.en || "";

        const resultBox = document.getElementById("tr-result-box");
        const stage = document.getElementById("tr-card-art");
        const frontImg = document.getElementById("tr-card-front-img");

        if (resultBox) {
            resultBox.dataset.cardId = String(card.id);
            resultBox.dataset.arcana = card.arcana || "major";
            resultBox.dataset.element = card.element || "fire";
            resultBox.dataset.orientation = currentOrient;
        }

        const applyCardContent = () => {
            if (frontImg) {
                delete frontImg.dataset.fbStage;
                frontImg.onerror = () => {
                    if (!frontImg.dataset.fbStage) {
                        frontImg.dataset.fbStage = "webp";
                        frontImg.src = getBackImageUrl();
                        return;
                    }
                    if (frontImg.dataset.fbStage === "webp") {
                        frontImg.dataset.fbStage = "png";
                        frontImg.src = getBackFallbackPng();
                        return;
                    }
                    frontImg.onerror = null;
                };
                frontImg.src = imgUrl;
                frontImg.alt = `Lá bài Tarot ${card.label} - ${titleVi} (${titleEn}) - ${isRev ? "Chiều Ngược" : "Chiều Xuôi"}`;
            }

            if (stage) {
                stage.dataset.orientation = currentOrient;
                stage.setAttribute(
                    "aria-label",
                    `Phóng to lá bài ${card.label}. ${titleVi} (${titleEn}) - ${isRev ? "Chiều Ngược" : "Chiều Xuôi"}`,
                );
            }

            const orientBadge = document.getElementById("tr-card-orientation");
            if (orientBadge) {
                orientBadge.dataset.orientation = currentOrient;
                orientBadge.innerHTML = `${ico(isRev ? "rotate-ccw" : "sparkle", "sm")}<span>${
                    isRev ? "Lá bài Ngược (Reversed)" : "Lá bài Xuôi (Upright)"
                }</span>`;
            }

            const orientSwitch = document.getElementById("tr-orient-switch");
            if (orientSwitch) orientSwitch.dataset.activeOrient = currentOrient;

            setText("tr-card-suit-pill", suitInfo.label);
            setText("tr-card-elem-pill", elemInfo.label);
            setText("tr-card-vn", `${card.label}. ${titleVi}`);
            setText("tr-card-en", `${titleEn} • Lá #${pad(card.id)} / 78`);
            setText("tr-head-badge", `${suitInfo.short} • #${pad(card.id)}`);

            const kwList = Array.isArray(side.keywords) ? side.keywords : [];
            const kwWrap = document.getElementById("tr-card-keywords");
            if (kwWrap) {
                kwWrap.innerHTML = kwList.map((kw) => `<li class="util-ic-keyword">#${escapeHtml(kw)}</li>`).join("");
            }
            setAttr("tr-schema-keywords", "content", kwList.join(", "));

            // 4 ô khía cạnh 2x2 đầy đặn
            setText("tr-card-message", side.message || "");
            setText("tr-card-summary", side.summary || "");
            setText("tr-card-career", side.aspects?.career || "");

            const practiceText = isRev ? elemInfo.reversedPractice : elemInfo.uprightPractice;
            const kwJoin = kwList.slice(0, 2).join(", ");
            setText(
                "tr-card-practice",
                kwJoin ? `Tập trung vào tinh thần ${kwJoin.toLowerCase()}. ${practiceText}` : practiceText,
            );

            setText("tr-card-caution-label", isRev ? "Chìa Khóa Hóa Giải" : "Điểm Cần Lưu Tâm");
            setText(
                "tr-card-caution",
                isRev ? altSide.message || altSide.summary || "" : altSide.aspects?.career || altSide.summary || "",
            );

            // Dải 4 ô thông số nhanh
            setText("tr-stat-flow", isRev ? "Nội quán • Điều chỉnh" : "Thuận dòng • Mở rộng");
            setText("tr-stat-tier", suitInfo.tier);
            setText("tr-stat-rhythm", elemInfo.rhythm);
            setText("tr-stat-yesno", resolveYesNoHint(card, currentOrient));

            setAttr("tr-detail-page-link", "href", getDetailHref(card, currentOrient));

            // Thẻ đối chiếu chiều còn lại dùng icon SVG rõ nét
            const altTitleEl = document.getElementById("tr-alt-orient-title");
            if (altTitleEl) {
                altTitleEl.innerHTML = `${ico(altOrient === "reversed" ? "rotate-ccw" : "sparkle", "sm")}<span>${
                    altOrient === "reversed" ? "Góc nhìn khi lá Ngược" : "Góc nhìn khi lá Xuôi"
                }</span>`;
            }
            setText("tr-alt-orient-summary", altSide.summary || altSide.message || "");
            const altKwWrap = document.getElementById("tr-alt-orient-keywords");
            if (altKwWrap) {
                altKwWrap.innerHTML = (Array.isArray(altSide.keywords) ? altSide.keywords : [])
                    .slice(0, 3)
                    .map((k) => `<span>#${escapeHtml(k)}</span>`)
                    .join("");
            }
            const altBtn = document.getElementById("tr-alt-orient-btn");
            if (altBtn) {
                altBtn.dataset.flipTarget = altOrient;
                altBtn.innerHTML = `<span>${
                    altOrient === "reversed" ? "Đảo sang chiều Ngược" : "Đảo sang chiều Xuôi"
                }</span>${ico(altOrient === "reversed" ? "rotate-ccw" : "sparkle", "sm")}`;
            }

            setText("tr-suit-essence-title", suitInfo.essenceTitle);
            setText("tr-suit-essence-desc", suitInfo.essenceDesc);

            document.querySelectorAll("[data-tr-orient]").forEach((btn) => {
                const isMatch = btn.dataset.trOrient === currentOrient;
                btn.classList.toggle("is-active", isMatch);
                btn.setAttribute("aria-pressed", String(isMatch));
            });

            document.querySelectorAll("#tr-catalog-grid [data-card-id]").forEach((el) => {
                const isMatch = Number(el.dataset.cardId) === card.id;
                el.classList.toggle("is-current-highlight", isMatch);
                if (isMatch) el.setAttribute("aria-current", "true");
                else el.removeAttribute("aria-current");
            });

            renderHistoryPills();
        };

        if (animateFlip && stage && !REDUCE_MOTION()) {
            isFlipping = true;
            stage.dataset.flipped = "false";
            const preload = new Image();
            preload.src = imgUrl;
            setTimeout(() => {
                applyCardContent();
                requestAnimationFrame(() => {
                    stage.dataset.flipped = "true";
                    replaySlideAnim();
                    isFlipping = false;
                });
            }, 260);
        } else {
            applyCardContent();
            if (stage) stage.dataset.flipped = "true";
            if (animateSlide) replaySlideAnim();
        }
    };

    const renderCatalog = () => {
        const grid = document.getElementById("tr-catalog-grid");
        if (!grid) return;

        const qNorm = normalizeSearch(document.getElementById("tr-search-input")?.value || "");
        const filtered = tarotDeck.filter((c) => {
            const suitKey = getSuitKey(c);
            if (activeSuitFilter !== "all" && suitKey !== activeSuitFilter) return false;
            if (activeElemFilter !== "all" && c.element !== activeElemFilter) return false;
            if (!qNorm) return true;
            return c.__searchBlob.includes(qNorm);
        });

        setText("tr-catalog-count", `${filtered.length} / ${tarotDeck.length} lá`);

        if (!filtered.length) {
            grid.innerHTML = `
                <div class="util-catalog-empty">
                    <p>Không tìm thấy lá bài Tarot nào khớp bộ lọc hiện tại.</p>
                    <button type="button" class="btn util-btn util-btn--outline util-btn--sm" id="tr-reset-filter-btn">
                        Đặt lại bộ lọc (78 lá)
                    </button>
                </div>
            `;
            return;
        }

        const backWebp = getBackImageUrl();
        const backPng = getBackFallbackPng();

        grid.innerHTML = filtered
            .map((c, idx) => {
                const suitKey = getSuitKey(c);
                const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
                const elemInfo = ELEMENT_META[c.element] || ELEMENT_META.fire;
                const isCur = currentCard && currentCard.id === c.id;
                const imgUrl = getCardImageUrl(c);
                const titleVi = c.name?.vi || "";
                const titleEn = c.name?.en || "";
                const edgeCls = getTooltipEdgeClass4(idx);
                const tipDesc = c.upright?.summary || c.upright?.message || "";
                const tipKws = (c.upright?.keywords || []).slice(0, 3).join(" • ");

                return `
                    <a
                        href="${getDetailHref(c, "upright")}"
                        class="util-tr-card has-bento-tooltip has-bento-tooltip--delayed${edgeCls} ${isCur ? "is-current-highlight" : ""}"
                        data-card-id="${c.id}"
                        data-suit="${suitKey}"
                        data-element="${c.element || "fire"}"
                        data-hybrid-modal="tarot"
                        ${isCur ? 'aria-current="true"' : ""}
                        aria-label="${escapeHtml(`${c.label}. ${titleVi} (${titleEn}) — ${suitInfo.label}, ${elemInfo.label}`)}"
                    >
                        <div class="util-tr-card__thumb">
                            <img
                                src="${imgUrl}"
                                alt="${escapeHtml(`Lá bài Tarot ${c.label} - ${titleVi} (${titleEn})`)}"
                                width="${CARD_IMG_WIDTH}"
                                height="${CARD_IMG_HEIGHT}"
                                loading="lazy"
                                decoding="async"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${backWebp}';}else{this.onerror=null;this.src='${backPng}';}"
                            />
                        </div>

                        <div class="util-tr-card__body">
                            <div class="util-tr-card__meta">
                                <span class="util-tr-card__num">#${pad(c.id)}</span>
                                <span class="util-tr-card__suit">${suitInfo.short}</span>
                            </div>
                            <strong class="util-tr-card__title">${escapeHtml(titleVi)}</strong>
                            <span class="util-tr-card__en">${escapeHtml(titleEn)}</span>
                        </div>

                        ${buildBentoTooltipHtml(
                            `${escapeHtml(c.label)}. ${escapeHtml(titleVi)} (${escapeHtml(elemInfo.label)})`,
                            escapeHtml(tipKws ? `${tipKws}. ${tipDesc}` : tipDesc),
                            "Bấm xem nhanh • Ctrl+Click mở chi tiết",
                        )}
                    </a>
                `;
            })
            .join("");
    };

    // Hành động 1: CHỈ TRÁO BỘ BÀI (Gom tụ tâm -> Chẻ đôi đan chéo 2 nhịp -> Trải quạt)
    const shuffleDeckOnly = () => {
        if (isShuffling || !tarotDeck.length) return;
        isShuffling = true;

        const shuffleBtn = document.getElementById("tr-shuffle-btn");
        const drawBtn = document.getElementById("tr-draw-btn");
        const fanEl = document.getElementById("tr-deck-fan");
        if (shuffleBtn) shuffleBtn.disabled = true;
        if (drawBtn) drawBtn.disabled = true;

        syncFanSelection(-1);
        setText("tr-deck-status", "Đang gom tụ & xào trộn 78 lá bài Tarot...");
        Hub.playDivinationSound?.("shuffle");

        if (fanEl && !REDUCE_MOTION()) {
            fanEl.dataset.deckState = "idle";
            void fanEl.offsetWidth;
            fanEl.dataset.deckState = "shuffling";
        }

        dealFanSpread();

        const delayMs = REDUCE_MOTION() ? 60 : 1160;
        setTimeout(() => {
            if (fanEl) {
                fanEl.dataset.deckState = REDUCE_MOTION() ? "idle" : "ready";
            }
            if (shuffleBtn) shuffleBtn.disabled = false;
            if (drawBtn) drawBtn.disabled = false;
            isShuffling = false;
            setText("tr-deck-status", "Đã tráo xong 78 lá — chạm chọn 1 lá bất kỳ trên quạt để lật mở thông điệp");
        }, delayMs);
    };

    // Hành động 2: CHỌN / RÚT 1 LÁ TRÊN QUẠT (KHÔNG xào lại quạt)
    const pickCardFromFan = (fanIdx) => {
        if (isShuffling || isFlipping || !tarotDeck.length) return;
        if (!fanSpread.length) dealFanSpread();

        const safeIdx = Math.max(0, Math.min(fanSpread.length - 1, Number(fanIdx) || 0));
        const picked = fanSpread[safeIdx];
        if (!picked?.card) return;

        syncFanSelection(safeIdx);
        setText(
            "tr-deck-status",
            `Đang mở lá số ${safeIdx + 1} trên quạt (${picked.card.name?.vi}) — chạm lá khác để xem thêm hoặc bấm Tráo Bộ Bài cho ván mới`,
        );

        drawHistory = [
            { id: picked.card.id, orient: picked.orient },
            ...drawHistory.filter((item) => item.id !== picked.card.id),
        ].slice(0, 5);
        saveHistory(drawHistory);

        Hub.playDivinationSound?.("flip");
        renderActiveCard(picked.card, picked.orient, { animateFlip: true });
    };

    Hub.registerModalHandler((e) => {
        const isModifiedClick = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button === 1;

        const catalogCard = e.target.closest("#tr-catalog-grid [data-card-id]");
        if (catalogCard) {
            if (isModifiedClick) return true;
            e.preventDefault();
            const card = tarotDeck.find((c) => Number(c.id) === Number(catalogCard.dataset.cardId));
            if (card) {
                renderActiveCard(card, "upright", { animateFlip: false, animateSlide: false });
                openTarotModal(card, "upright");
            }
            return true;
        }

        if (e.target.closest("[data-tarot-zoom='current']")) {
            if (currentCard) openTarotLightbox(currentCard, currentOrient);
            return true;
        }

        if (e.target.closest("[data-tarot-modal='current']")) {
            if (currentCard) openTarotModal(currentCard, currentOrient);
            return true;
        }

        return false;
    });

    Hub.registerModule("tarot", async (subPanelEl) => {
        drawHistory = loadHistory();

        document.querySelectorAll("#tr-deck-fan img, #tr-card-back-img").forEach(bindBackImageSafe);

        const rawDeck = await fetchJsonSafe("./api/tarot.json", []);
        if (!rawDeck.length) return;

        tarotDeck = rawDeck.map((c) => {
            const suitKey = getSuitKey(c);
            const elemInfo = ELEMENT_META[c.element] || ELEMENT_META.fire;
            return {
                ...c,
                __searchBlob: normalizeSearch(
                    [
                        pad(c.id),
                        String(c.id),
                        c.label,
                        c.name?.vi,
                        c.name?.en,
                        SUIT_META[suitKey]?.label,
                        SUIT_META[suitKey]?.en,
                        elemInfo.label,
                        ...(c.upright?.keywords || []),
                        ...(c.reversed?.keywords || []),
                    ].join(" "),
                ),
            };
        });

        dealFanSpread();

        const firstEntry = drawHistory[0];
        const initialCard =
            (firstEntry && tarotDeck.find((c) => Number(c.id) === Number(firstEntry.id))) ||
            tarotDeck.find((c) => Number(c.id) === 14) ||
            tarotDeck[0];
        const initialOrient = firstEntry?.orient || "upright";

        renderActiveCard(initialCard, initialOrient, { animateFlip: false });
        renderCatalog();

        subPanelEl.addEventListener("click", (e) => {
            if (!e.target.closest("#tr-reset-filter-btn")) return;
            const searchInput = document.getElementById("tr-search-input");
            if (searchInput) searchInput.value = "";
            activeSuitFilter = "all";
            activeElemFilter = "all";
            document.querySelectorAll("#tr-suit-filters [data-tr-suit]").forEach((b) => {
                const isAll = b.dataset.trSuit === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            document.querySelectorAll("#tr-element-filters [data-tr-element]").forEach((b) => {
                const isAll = b.dataset.trElement === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            renderCatalog();
        });

        document.getElementById("tr-jump-catalog-btn")?.addEventListener("click", (e) => {
            e.preventDefault();
            document.getElementById("tr-catalog-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        // Tách riêng nút Tráo bài vs nút Rút ngẫu nhiên vs Chạm lá trên quạt
        document.getElementById("tr-shuffle-btn")?.addEventListener("click", shuffleDeckOnly);

        document.getElementById("tr-draw-btn")?.addEventListener("click", () => {
            if (!fanSpread.length) dealFanSpread();
            let nextIdx = getSecureUint32() % fanSpread.length;
            if (fanSpread.length > 1 && nextIdx === activeFanIdx) {
                nextIdx = (nextIdx + 1) % fanSpread.length;
            }
            pickCardFromFan(nextIdx);
        });

        document.getElementById("tr-deck-fan")?.addEventListener("click", (e) => {
            const cardBtn = e.target.closest(".util-tarot-back");
            if (!cardBtn) return;
            pickCardFromFan(Number(cardBtn.dataset.fanIdx || 0));
        });

        document.getElementById("tr-history-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tr-history-id]");
            if (!btn) return;
            const picked = tarotDeck.find((c) => Number(c.id) === Number(btn.dataset.trHistoryId));
            if (picked) {
                syncFanSelection(-1);
                renderActiveCard(picked, btn.dataset.trHistoryOrient || "upright", { animateFlip: true });
            }
        });

        document.querySelectorAll("[data-tr-orient]").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (!currentCard) return;
                renderActiveCard(currentCard, btn.dataset.trOrient || "upright", {
                    animateFlip: false,
                    animateSlide: true,
                });
            });
        });

        document.getElementById("tr-alt-orient-btn")?.addEventListener("click", (e) => {
            if (!currentCard) return;
            const target = e.currentTarget.dataset.flipTarget || "reversed";
            renderActiveCard(currentCard, target, { animateFlip: false, animateSlide: true });
        });

        document.getElementById("tr-search-input")?.addEventListener("input", renderCatalog);

        document.getElementById("tr-suit-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tr-suit]");
            if (!btn) return;
            activeSuitFilter = btn.dataset.trSuit || "all";
            document.querySelectorAll("#tr-suit-filters [data-tr-suit]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-active", isSel);
                b.setAttribute("aria-pressed", String(isSel));
            });
            renderCatalog();
        });

        document.getElementById("tr-element-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tr-element]");
            if (!btn) return;
            activeElemFilter = btn.dataset.trElement || "all";
            document.querySelectorAll("#tr-element-filters [data-tr-element]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-active", isSel);
                b.setAttribute("aria-pressed", String(isSel));
            });
            renderCatalog();
        });
    });
})();
