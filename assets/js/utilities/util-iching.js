// assets/js/utilities/util-iching.js
// Mục 4.1: Kinh Dịch 64 Quẻ — Gieo Lục Hào chuẩn 3 đồng xu (Hào Động & Quẻ Biến),
// Lightbox dùng chung, tìm kiếm không dấu, Tooltip 64 lá & .util-ico
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        ICHING_IMG_DIR,
        ICHING_ICON_DIR,
        CARD_IMG_EXT,
        CARD_IMG_WIDTH,
        CARD_IMG_HEIGHT,
        pad,
        toSlug,
        escapeHtml,
        setText,
        setAttr,
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        openUtilModal,
        openCardLightbox,
    } = Hub;

    const ICHING_HISTORY_KEY = "feng_shui_util_iching_history_v1";
    const REDUCE_MOTION = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const ELEMENT_LABEL_VN = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    // Bản đồ tên ảnh chuẩn cho 8 quẻ Bát Thuần (tránh lệch tên "Thuần Càn" vs "01-can-vi-thien")
    const PURE_HEX_SLUG_MAP = {
        1: "01-can-vi-thien",
        2: "02-khon-vi-dia",
        29: "29-kham-vi-thuy",
        30: "30-ly-vi-hoa",
        51: "51-chan-vi-loi",
        52: "52-can-vi-son",
        57: "57-ton-vi-phong",
        58: "58-doai-vi-trach",
    };

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    let mergedHexagrams = [];
    let hexByCode = new Map();
    let currentHex = null;
    let statusFilter = "all";
    let elementFilter = "all";
    let isAnimating = false;
    let mouseEntropy = 19870113;
    let castHistoryIds = [];
    let lastCastSession = null; // { primaryHex, changedHex, movingIndices, throws }

    const getSecureUint32 = (extraSeed = 0) => {
        if (window.crypto?.getRandomValues) {
            const buf = new Uint32Array(1);
            window.crypto.getRandomValues(buf);
            return (buf[0] ^ mouseEntropy ^ extraSeed) >>> 0;
        }
        return (
            (Math.floor(Math.random() * 0xffffffff) ^
                mouseEntropy ^
                extraSeed ^
                Math.floor(performance.now() * 1000)) >>>
            0
        );
    };

    // Gieo chuẩn Lục Hào (3 đồng xu x 6 lần từ Hào 1 -> Hào 6)
    // 6 = Lão Âm (0, động -> 1), 7 = Thiếu Dương (1), 8 = Thiếu Âm (0), 9 = Lão Dương (1, động -> 0)
    const castSixLines = (clickSeed = 0) => {
        const throws = [];
        for (let h = 0; h < 6; h++) {
            const rnd = getSecureUint32(clickSeed + h * 7919);
            const coins = [
                (rnd & 1) === 1 ? "yang" : "yin",
                ((rnd >>> 1) & 1) === 1 ? "yang" : "yin",
                ((rnd >>> 2) & 1) === 1 ? "yang" : "yin",
            ];
            const score = coins.reduce((sum, face) => sum + (face === "yang" ? 3 : 2), 0);
            const bit = score === 7 || score === 9 ? 1 : 0;
            const moving = score === 6 || score === 9;
            throws.push({ hao: h + 1, coins, score, bit, moving });
        }
        return throws;
    };

    const loadHistoryIds = () => {
        try {
            const raw = localStorage.getItem(ICHING_HISTORY_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed)
                ? parsed
                      .map(Number)
                      .filter((n) => n >= 1 && n <= 64)
                      .slice(0, 5)
                : [];
        } catch (err) {
            return [];
        }
    };

    const saveHistoryIds = (ids) => {
        try {
            localStorage.setItem(ICHING_HISTORY_KEY, JSON.stringify(ids.slice(0, 5)));
        } catch (err) {
            // Bỏ qua nếu bộ nhớ đầy
        }
    };

    const getFallbackSvgUrl = (hex) => `${ICHING_ICON_DIR}/${hex.iconSlug}.svg`;
    const getDetailHref = (hex) => `./iching-detail.html?slug=${encodeURIComponent(hex.cardSlug)}&num=${hex.id}`;

    const replaySlideAnim = () => {
        if (REDUCE_MOTION()) return;
        const resultBox = document.getElementById("ic-result-box");
        if (!resultBox) return;
        resultBox.classList.remove("is-sliding");
        void resultBox.offsetWidth;
        resultBox.classList.add("is-sliding");
    };

    const mergeIchingDatasets = (baseList, cardList) => {
        if (!Array.isArray(cardList) || !cardList.length) {
            console.warn(
                "[UtilIChing] ./api/iching-cards.json rỗng hoặc lỗi cú pháp JSON. Đang dùng fallback tên file ảnh chuẩn.",
            );
        }

        const cardById = new Map(
            (Array.isArray(cardList) ? cardList : []).map((c) => [Number(c.id ?? c.number ?? c.hexagram_id), c]),
        );

        return (Array.isArray(baseList) ? baseList : []).map((base) => {
            const id = Number(base.id ?? base.number);
            const card = cardById.get(id) || null;

            const upper = card?.trigrams?.upper || base.trigrams?.upper || {};
            const lower = card?.trigrams?.lower || base.trigrams?.lower || {};
            const element = card?.element || base.element || "metal";
            const statusCode = card?.status?.code || base.fortune?.level || "binh_hoa";
            const statusLabel = card?.status?.label || card?.trang_thai || base.fortune?.label || "Bình Hòa";
            const fullName = card?.name || card?.ten_que || base.name?.full || `Quẻ ${id}`;
            const cardSlug = card?.slug || PURE_HEX_SLUG_MAP[id] || `${pad(id)}-${toSlug(fullName)}`;

            const rawImg =
                card?.artwork?.image_base ||
                card?.artwork?.src ||
                card?.image_base ||
                card?.image_file ||
                card?.image ||
                "";

            let cardImgUrl = "";
            if (rawImg) {
                const cleaned = String(rawImg).trim();
                const withDir = cleaned.includes("/") ? cleaned : `${ICHING_IMG_DIR}/${cleaned}`;
                cardImgUrl = resolveCardImageUrl(withDir);
            } else {
                cardImgUrl = `${ICHING_IMG_DIR}/${cardSlug}.${CARD_IMG_EXT}`;
            }

            const hexagramImages = Array.isArray(card?.hexagram_images)
                ? card.hexagram_images
                : Array.isArray(card?.tuong_que)
                  ? card.tuong_que
                  : card?.tuong_que
                    ? [card.tuong_que]
                    : [];

            const keywords =
                Array.isArray(card?.keywords) && card.keywords.length
                    ? card.keywords
                    : Array.isArray(card?.tu_khoa) && card.tu_khoa.length
                      ? card.tu_khoa
                      : base.keywords || [];

            const lines =
                Array.isArray(base.lines) && base.lines.length === 6
                    ? base.lines.map((b) => (Number(b) ? 1 : 0))
                    : String(card?.line_code || card?.ma_hao || base.code || "111111")
                          .replace(/[^01]/g, "")
                          .padEnd(6, "1")
                          .slice(0, 6)
                          .split("")
                          .map(Number);

            const lineCode = lines.join("");

            const searchBlob = normalizeSearch(
                [
                    pad(id),
                    String(id),
                    base.name?.short || fullName,
                    fullName,
                    card?.alias || base.name?.alias || "",
                    card?.chinese?.short || base.name?.hanzi || "",
                    card?.chinese?.full || "",
                    statusLabel,
                    ELEMENT_LABEL_VN[element] || "",
                    upper.name || "",
                    lower.name || "",
                    keywords.join(" "),
                    hexagramImages.join(" "),
                ].join(" "),
            );

            return {
                id,
                numberStr: pad(id),
                iconSlug: base.slug || pad(id),
                cardSlug,
                unicode: base.unicode || "",
                element,
                elementLabel: ELEMENT_LABEL_VN[element] || "Ngũ Hành",
                shortName: base.name?.short || fullName,
                fullName,
                alias: card?.alias || base.name?.alias || "",
                hanziShort: card?.chinese?.short || base.name?.hanzi || "",
                hanziFull: card?.chinese?.full || card?.chinese?.short || base.name?.hanzi || "",
                lines,
                lineCode,
                upper: {
                    name: upper.name || "",
                    nature: upper.nature || "",
                    symbol: upper.symbol || "",
                },
                lower: {
                    name: lower.name || "",
                    nature: lower.nature || "",
                    symbol: lower.symbol || "",
                },
                statusCode,
                statusLabel,
                hexagramImages,
                keywords,
                coupletOpening: card?.couplet?.opening || card?.giai_nghia_trai || "",
                coupletClosing: card?.couplet?.closing || card?.giai_nghia_phai || "",
                judgment: base.meaning?.judgment || "",
                symbolism: base.meaning?.symbolism || "",
                advice: card?.advice || card?.loi_khuyen || base.meaning?.advice || "",
                cardImgUrl,
                cardAlt: card?.artwork?.alt || `Thẻ bài Kinh Dịch Quẻ ${pad(id)}: ${fullName}`,
                searchBlob,
            };
        });
    };

    const openHexLightbox = (hex) => {
        if (!hex || typeof openCardLightbox !== "function") return;
        const stageEl = document.getElementById("ic-hex-stage");
        const isFallback = stageEl?.classList.contains("is-fallback-art");
        const imgUrl = isFallback ? getFallbackSvgUrl(hex) : hex.cardImgUrl;
        const caption = `Quẻ #${hex.numberStr} • ${hex.fullName}${hex.hanziFull ? ` (${hex.hanziFull})` : ""}`;
        openCardLightbox(imgUrl, caption, { reversed: false, alt: hex.cardAlt });
    };

    const openIChingModal = (hex) => {
        if (!hex) return;
        const fallbackSvg = getFallbackSvgUrl(hex);

        openUtilModal({
            category: `Chu Dịch • Quẻ #${hex.numberStr}${hex.hanziFull ? ` (${hex.hanziFull})` : ""}`,
            title: `${hex.fullName}${hex.alias ? ` (${hex.alias})` : ""}`,
            visualHtml: `
                <img
                    src="${hex.cardImgUrl}"
                    alt="${escapeHtml(hex.cardAlt)}"
                    width="${CARD_IMG_WIDTH}"
                    height="${CARD_IMG_HEIGHT}"
                    class="util-modal-card-img"
                    onerror="this.onerror=null;this.src='${fallbackSvg}';this.classList.add('is-fallback-svg');"
                />
                <strong>#${hex.numberStr} • ${escapeHtml(hex.statusLabel)}</strong>
            `,
            isFilteredVisual: false,
            pills: [
                hex.statusLabel,
                hex.elementLabel,
                `${hex.upper.symbol} ${hex.upper.name} trên • ${hex.lower.symbol} ${hex.lower.name} dưới`,
            ],
            box1Title: "Thoán Từ & Tượng Từ",
            desc: `${hex.judgment} ${hex.symbolism}`.trim(),
            box2Title: "Diễn giải & Lời khuyên ứng dụng",
            advice: hex.advice,
            actionHref: getDetailHref(hex),
            actionLabel: `Xem bài phân tích chi tiết Quẻ ${hex.shortName}`,
            actionTarget: "_self",
        });
    };

    const renderHistoryPills = () => {
        const wrap = document.getElementById("ic-history-wrap");
        const listEl = document.getElementById("ic-history-list");
        if (!wrap || !listEl) return;

        if (!castHistoryIds.length || !mergedHexagrams.length) {
            wrap.hidden = true;
            return;
        }

        wrap.hidden = false;
        listEl.innerHTML = castHistoryIds
            .map((id) => {
                const hex = mergedHexagrams.find((h) => h.id === id);
                if (!hex) return "";
                const isCur = currentHex && currentHex.id === hex.id;
                return `
                    <button
                        type="button"
                        class="util-al-quick-chip ${isCur ? "is-active" : ""}"
                        data-ic-history-id="${hex.id}"
                        aria-pressed="${isCur}"
                        title="Xem lại Quẻ #${hex.numberStr}: ${escapeHtml(hex.fullName)}"
                    >
                        #${hex.numberStr} ${escapeHtml(hex.shortName)}
                    </button>
                `;
            })
            .join("");
    };

    // Hiển thị gọn thanh Quẻ Biến / Quẻ Tĩnh ngay bên trong khung Đồ Hình Lục Hào
    const renderChangedHexBar = (hex, viewRole = "") => {
        const structureBox = document.querySelector(".util-ic-structure-box");
        if (!structureBox) return;

        let bar = document.getElementById("ic-changed-hex-bar");
        if (!bar) {
            bar = document.createElement("div");
            bar.id = "ic-changed-hex-bar";
            bar.className = "util-ic-changed-bar";
            structureBox.appendChild(bar);
        }

        if (!lastCastSession || !viewRole) {
            bar.hidden = true;
            bar.innerHTML = "";
            return;
        }

        const { primaryHex, changedHex, movingIndices } = lastCastSession;

        if (!movingIndices.length || !changedHex) {
            bar.hidden = false;
            bar.innerHTML = `
                <span class="util-ic-changed-bar__note">
                    Quẻ Tĩnh (không hào động — luận theo Quẻ Chính)
                </span>
            `;
            return;
        }

        const movingLabel = movingIndices.map((idx) => `H${idx + 1}`).join(", ");
        bar.hidden = false;

        if (viewRole === "primary") {
            bar.innerHTML = `
                <span class="util-ic-changed-bar__meta">Động ${escapeHtml(movingLabel)}</span>
                <button
                    type="button"
                    class="util-ic-changed-bar__btn"
                    data-ic-switch-role="changed"
                    title="Chuyển sang xem Quẻ Biến #${changedHex.numberStr} ${escapeHtml(changedHex.fullName)}"
                >
                    <span>Quẻ Biến: #${changedHex.numberStr} ${escapeHtml(changedHex.shortName)}</span>
                    <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
                </button>
            `;
        } else {
            bar.innerHTML = `
                <span class="util-ic-changed-bar__meta">Đang xem Quẻ Biến</span>
                <button
                    type="button"
                    class="util-ic-changed-bar__btn util-ic-changed-bar__btn--back"
                    data-ic-switch-role="primary"
                    title="Quay lại Quẻ Chính #${primaryHex.numberStr} ${escapeHtml(primaryHex.fullName)}"
                >
                    <i class="util-ico util-ico--sm util-ico--arrow-left" aria-hidden="true"></i>
                    <span>Về Quẻ Chính #${primaryHex.numberStr}</span>
                </button>
            `;
        }
    };

    const renderActiveHexagram = (hex, { viewRole = "" } = {}) => {
        if (!hex) return;
        currentHex = hex;

        const isViewingPrimaryCast =
            Boolean(lastCastSession) && viewRole === "primary" && lastCastSession.primaryHex.id === hex.id;
        const movingSet = isViewingPrimaryCast ? new Set(lastCastSession.movingIndices) : new Set();
        const throwsMap = isViewingPrimaryCast ? new Map(lastCastSession.throws.map((t) => [t.hao - 1, t])) : new Map();

        const resultBox = document.getElementById("ic-result-box");
        const stageEl = document.getElementById("ic-hex-stage");
        const imgEl = document.getElementById("ic-hex-card-img");
        const visualLines = document.getElementById("ic-lines-visual");
        const fallbackSvg = getFallbackSvgUrl(hex);

        if (resultBox) {
            resultBox.dataset.hexId = hex.numberStr;
            resultBox.dataset.hexSlug = hex.cardSlug;
            resultBox.dataset.element = hex.element;
            resultBox.dataset.statusCode = hex.statusCode;
        }

        const headStatus = document.getElementById("ic-head-status");
        if (headStatus) {
            headStatus.textContent = `Quẻ #${hex.numberStr} • ${hex.statusLabel}`;
            headStatus.dataset.statusCode = hex.statusCode;
        }

        setText("ic-line-code", hex.lineCode);
        setText("ic-upper-trigram", `${hex.upper.symbol} ${hex.upper.name}`.trim());
        setText("ic-lower-trigram", `${hex.lower.symbol} ${hex.lower.name}`.trim());
        setText("ic-hex-element-label", hex.elementLabel);

        const yangCount = hex.lines.filter((b) => b === 1).length;
        setText("ic-hex-ratio", `${yangCount} Dương • ${6 - yangCount} Âm`);

        if (visualLines) {
            visualLines.innerHTML = [...hex.lines]
                .reverse()
                .map((bit, revIdx) => {
                    const bottomIdx = 5 - revIdx; // 0 = Hào 1 ... 5 = Hào 6
                    const delay = (bottomIdx * 0.05).toFixed(2);
                    const haoNum = bottomIdx + 1;
                    const isMoving = movingSet.has(bottomIdx);
                    const throwInfo = throwsMap.get(bottomIdx);
                    const typeLabel = isMoving
                        ? `${bit === 1 ? "Dương" : "Âm"} • ${throwInfo?.score || (bit === 1 ? 9 : 6)}`
                        : bit === 1
                          ? "Dương"
                          : "Âm";

                    return `
                        <div class="util-ic-hao-row ${isMoving ? "is-moving" : ""}">
                            <span class="util-ic-hao-row__num">H${haoNum}</span>
                            <div class="util-hex-line ${bit === 1 ? "util-hex-line--yang" : "util-hex-line--yin"}" style="animation-delay:${delay}s">
                                ${bit === 1 ? "<span></span>" : "<span></span><span></span>"}
                            </div>
                            <span class="util-ic-hao-row__type">
                                ${isMoving ? '<i class="util-ic-hao-row__dot" aria-hidden="true"></i>' : ""}
                                <span>${typeLabel}</span>
                            </span>
                        </div>
                    `;
                })
                .join("");
        }

        renderChangedHexBar(hex, viewRole);

        if (stageEl) {
            stageEl.dataset.hexNum = String(hex.id);
            stageEl.classList.remove("is-fallback-art");
            stageEl.setAttribute("aria-label", `Phóng to lá bài Quẻ #${hex.numberStr}: ${hex.fullName}`);
        }

        if (imgEl) {
            imgEl.onerror = () => {
                console.warn("[UtilIChing] Không tải được ảnh lá bài:", hex.cardImgUrl);
                imgEl.onerror = null;
                imgEl.src = fallbackSvg;
                stageEl?.classList.add("is-fallback-art");
            };
            imgEl.src = hex.cardImgUrl;
            imgEl.alt = hex.cardAlt;
        }

        setAttr("ic-detail-page-link", "href", getDetailHref(hex));
        setAttr("ic-schema-keywords", "content", hex.keywords.join(", "));

        const numBadge = document.getElementById("ic-hex-number");
        if (numBadge) {
            const rolePrefix = viewRole === "changed" ? "Quẻ Biến • " : "";
            numBadge.textContent = `${rolePrefix}Quẻ #${hex.numberStr} • ${hex.statusLabel}`;
            numBadge.dataset.statusCode = hex.statusCode;
        }

        setText("ic-hex-hanzi", hex.hanziFull || hex.hanziShort);
        setText("ic-hex-name", `${hex.fullName}${hex.alias ? ` (${hex.alias})` : ""}`);

        const imagesWrap = document.getElementById("ic-hex-images");
        if (imagesWrap) {
            imagesWrap.innerHTML = hex.hexagramImages
                .map(
                    (txt) =>
                        `<span class="util-ic-omen-pill"><i class="util-ico util-ico--sm util-ico--sparkle" aria-hidden="true"></i><span>${escapeHtml(txt)}</span></span>`,
                )
                .join("");
            imagesWrap.hidden = !hex.hexagramImages.length;
        }

        const kwWrap = document.getElementById("ic-hex-keywords");
        if (kwWrap) {
            kwWrap.innerHTML = hex.keywords.map((kw) => `<li class="util-ic-keyword">#${escapeHtml(kw)}</li>`).join("");
        }

        const coupletBox = document.getElementById("ic-hex-couplet");
        if (coupletBox) {
            if (hex.coupletOpening || hex.coupletClosing) {
                setText("ic-couplet-opening", `“${hex.coupletOpening}”`);
                setText("ic-couplet-closing", hex.coupletClosing);
                coupletBox.hidden = false;
            } else {
                coupletBox.hidden = true;
            }
        }

        setText("ic-hex-judgment", hex.judgment);
        setText("ic-hex-image", hex.symbolism);
        setText("ic-hex-advice", hex.advice);

        document.querySelectorAll("#ic-catalog-grid [data-hex-num]").forEach((cardEl) => {
            const isMatch = Number(cardEl.dataset.hexNum) === hex.id;
            cardEl.classList.toggle("is-current-highlight", isMatch);
            if (isMatch) cardEl.setAttribute("aria-current", "true");
            else cardEl.removeAttribute("aria-current");
        });

        renderHistoryPills();
    };

    const renderCatalog = () => {
        const grid = document.getElementById("ic-catalog-grid");
        if (!grid) return;

        const qNorm = normalizeSearch(document.getElementById("ic-search-input")?.value || "");
        const filtered = mergedHexagrams.filter((h) => {
            if (statusFilter !== "all" && h.statusCode !== statusFilter) return false;
            if (elementFilter !== "all" && h.element !== elementFilter) return false;
            if (!qNorm) return true;
            return h.searchBlob.includes(qNorm);
        });

        setText("ic-catalog-count", `${filtered.length} / ${mergedHexagrams.length} quẻ`);

        if (!filtered.length) {
            grid.innerHTML = `
                <div class="util-catalog-empty">
                    <p>Không tìm thấy quẻ Kinh Dịch nào khớp bộ lọc hiện tại.</p>
                    <button type="button" class="btn util-btn util-btn--outline util-btn--sm" id="ic-reset-filter-btn">
                        Đặt lại bộ lọc (64 quẻ)
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered
            .map((h, idx) => {
                const isCur = currentHex && currentHex.id === h.id;
                const fallbackSvg = getFallbackSvgUrl(h);
                const col = idx % 4;
                const edgeCls = col === 0 ? " has-bento-tooltip--left" : col === 3 ? " has-bento-tooltip--right" : "";
                const tipDesc =
                    h.coupletOpening && h.coupletClosing
                        ? `“${h.coupletOpening} — ${h.coupletClosing}”. ${h.advice || h.judgment}`
                        : h.advice || h.judgment || h.symbolism;

                return `
                    <a
                        href="${getDetailHref(h)}"
                        class="util-hex-card has-bento-tooltip has-bento-tooltip--delayed${edgeCls} ${isCur ? "is-current-highlight" : ""}"
                        data-hex-num="${h.id}"
                        data-element="${h.element}"
                        data-status-code="${h.statusCode}"
                        data-hybrid-modal="iching"
                        ${isCur ? 'aria-current="true"' : ""}
                        aria-label="Quẻ #${h.numberStr} ${escapeHtml(h.fullName)} (${escapeHtml(h.statusLabel)})"
                    >
                        <div class="util-hex-card__thumb">
                            <img
                                src="${h.cardImgUrl}"
                                alt="${escapeHtml(h.cardAlt)}"
                                width="${CARD_IMG_WIDTH}"
                                height="${CARD_IMG_HEIGHT}"
                                loading="lazy"
                                decoding="async"
                                onerror="this.onerror=null;this.src='${fallbackSvg}';this.closest('.util-hex-card__thumb')?.classList.add('is-fallback-svg');"
                            />
                        </div>

                        <div class="util-hex-card__body">
                            <div class="util-hex-card__meta">
                                <div class="util-hex-card__meta-left">
                                    <span class="util-tr-card__num">#${h.numberStr}</span>
                                    <span class="util-hex-card__trigrams">
                                        ${h.upper.symbol} ${escapeHtml(h.upper.name)} • ${h.lower.symbol} ${escapeHtml(h.lower.name)}
                                    </span>
                                </div>
                                <span class="util-hex-card__status-tag" data-status-code="${h.statusCode}">
                                    ${escapeHtml(h.statusLabel)}
                                </span>
                            </div>
                            <div class="util-hex-card__title-row">
                                <strong class="util-hex-card__title">${escapeHtml(h.fullName)}</strong>
                                ${h.hanziShort ? `<span class="util-hex-card__hanzi" lang="zh-Hant">${escapeHtml(h.hanziShort)}</span>` : ""}
                            </div>
                        </div>

                        ${buildBentoTooltipHtml(
                            `#${h.numberStr} ${escapeHtml(h.fullName)} • ${escapeHtml(h.statusLabel)}`,
                            escapeHtml(tipDesc),
                            "Bấm xem nhanh • Ctrl+Click mở chi tiết",
                        )}
                    </a>
                `;
            })
            .join("");
    };

    Hub.registerModalHandler((e) => {
        const isModifiedClick = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button === 1;

        const catalogCard = e.target.closest("#ic-catalog-grid [data-hex-num]");
        if (catalogCard) {
            if (isModifiedClick) return true;
            e.preventDefault();
            const hex = mergedHexagrams.find((h) => h.id === Number(catalogCard.dataset.hexNum));
            if (hex) {
                renderActiveHexagram(hex);
                openIChingModal(hex);
            }
            return true;
        }

        if (e.target.closest("[data-ic-zoom='current']")) {
            if (currentHex) openHexLightbox(currentHex);
            return true;
        }

        if (e.target.closest("[data-ic-modal='current']")) {
            if (currentHex) openIChingModal(currentHex);
            return true;
        }

        return false;
    });

    Hub.registerModule("iching", async (subPanelEl) => {
        castHistoryIds = loadHistoryIds();

        const [baseData, cardData] = await Promise.all([
            fetchJsonSafe("./api/iching.json", []),
            fetchJsonSafe("./api/iching-cards.json", []),
        ]);

        mergedHexagrams = mergeIchingDatasets(baseData, cardData);
        hexByCode = new Map(mergedHexagrams.map((h) => [h.lineCode, h]));
        if (!mergedHexagrams.length) return;

        const initialId = castHistoryIds[0] || 14;
        const defaultHex = mergedHexagrams.find((h) => h.id === initialId) || mergedHexagrams[0];
        renderActiveHexagram(defaultHex);
        renderCatalog();

        subPanelEl.addEventListener("mousemove", (e) => {
            mouseEntropy =
                (mouseEntropy ^ ((e.clientX * 31 + e.clientY * 17 + Math.floor(performance.now())) & 0xffffff)) >>> 0;
        });

        // Chuyển qua lại giữa Quẻ Chính & Quẻ Biến + Nút đặt lại bộ lọc
        subPanelEl.addEventListener("click", (e) => {
            const roleBtn = e.target.closest("[data-ic-switch-role]");
            if (roleBtn && lastCastSession) {
                const role = roleBtn.dataset.icSwitchRole;
                const targetHex = role === "changed" ? lastCastSession.changedHex : lastCastSession.primaryHex;
                if (targetHex) {
                    renderActiveHexagram(targetHex, { viewRole: role });
                    replaySlideAnim();
                }
                return;
            }

            if (e.target.closest("#ic-reset-filter-btn")) {
                const searchInput = document.getElementById("ic-search-input");
                if (searchInput) searchInput.value = "";
                statusFilter = "all";
                elementFilter = "all";
                document.querySelectorAll("#ic-status-filters [data-ic-status]").forEach((b) => {
                    const isAll = b.dataset.icStatus === "all";
                    b.classList.toggle("is-active", isAll);
                    b.setAttribute("aria-pressed", String(isAll));
                });
                document.querySelectorAll("#ic-element-filters [data-ic-element]").forEach((b) => {
                    const isAll = b.dataset.icElement === "all";
                    b.classList.toggle("is-active", isAll);
                    b.setAttribute("aria-pressed", String(isAll));
                });
                renderCatalog();
            }
        });

        document.getElementById("ic-jump-catalog-btn")?.addEventListener("click", (e) => {
            e.preventDefault();
            document.getElementById("ic-catalog-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        document.getElementById("ic-hex-stage")?.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (currentHex) openHexLightbox(currentHex);
            }
        });

        document.getElementById("ic-history-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ic-history-id]");
            if (!btn) return;
            const picked = mergedHexagrams.find((h) => h.id === Number(btn.dataset.icHistoryId));
            if (picked) {
                const matchedRole =
                    lastCastSession?.primaryHex?.id === picked.id
                        ? "primary"
                        : lastCastSession?.changedHex?.id === picked.id
                          ? "changed"
                          : "";
                renderActiveHexagram(picked, { viewRole: matchedRole });
                replaySlideAnim();
                document.getElementById("ic-result-box")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });

        const castBtn = document.getElementById("ic-cast-btn");
        castBtn?.addEventListener("click", (e) => {
            if (isAnimating || !mergedHexagrams.length) return;
            isAnimating = true;
            castBtn.disabled = true;

            const clickSeed = (e.clientX * 73 + e.clientY * 37 + Math.floor(performance.now() * 100)) >>> 0;
            const throws = castSixLines(clickSeed);
            const primaryCode = throws.map((t) => t.bit).join("");
            const movingIndices = throws.reduce((acc, t, idx) => {
                if (t.moving) acc.push(idx);
                return acc;
            }, []);
            const changedCode = throws.map((t) => (t.moving ? (t.bit === 1 ? 0 : 1) : t.bit)).join("");

            const primaryHex =
                hexByCode.get(primaryCode) || mergedHexagrams[getSecureUint32(clickSeed) % mergedHexagrams.length];
            const changedHex = movingIndices.length ? hexByCode.get(changedCode) || null : null;

            const coins = document.querySelectorAll("#ic-coins-stage .util-coin");
            const finalCoins = throws[5]?.coins || ["yang", "yin", "yang"];

            document.getElementById("ic-result-box")?.classList.remove("is-sliding");
            setText("ic-cast-state-text", "Đang gieo 3 đồng xu Lục Hào...");
            Hub.playDivinationSound?.("coins");

            coins.forEach((c, idx) => {
                c.classList.remove("is-tossing");
                void c.offsetWidth;
                if (!REDUCE_MOTION()) c.classList.add("is-tossing");
                c.dataset.face = finalCoins[idx] || "yang";
            });

            const preload = new Image();
            preload.src = primaryHex.cardImgUrl;

            const delayMs = REDUCE_MOTION() ? 60 : 820;
            setTimeout(() => {
                coins.forEach((c) => c.classList.remove("is-tossing"));
                castHistoryIds = [primaryHex.id, ...castHistoryIds.filter((id) => id !== primaryHex.id)].slice(0, 5);
                saveHistoryIds(castHistoryIds);

                lastCastSession = { primaryHex, changedHex, movingIndices, throws };
                renderActiveHexagram(primaryHex, { viewRole: "primary" });
                Hub.playDivinationSound?.("hexagram");

                const moveSummary =
                    movingIndices.length && changedHex
                        ? ` • Động ${movingIndices.map((i) => `H${i + 1}`).join(", ")} → Biến #${changedHex.numberStr} ${changedHex.shortName}`
                        : " • Quẻ Tĩnh (không hào động)";
                setText("ic-cast-state-text", `Ứng Quẻ #${primaryHex.numberStr} ${primaryHex.shortName}${moveSummary}`);

                replaySlideAnim();
                castBtn.disabled = false;
                isAnimating = false;
            }, delayMs);
        });

        document.getElementById("ic-search-input")?.addEventListener("input", renderCatalog);

        document.getElementById("ic-status-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ic-status]");
            if (!btn) return;
            statusFilter = btn.dataset.icStatus || "all";
            document.querySelectorAll("#ic-status-filters [data-ic-status]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-active", isSel);
                b.setAttribute("aria-pressed", String(isSel));
            });
            renderCatalog();
        });

        document.getElementById("ic-element-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ic-element]");
            if (!btn) return;
            elementFilter = btn.dataset.icElement || "all";
            document.querySelectorAll("#ic-element-filters [data-ic-element]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-active", isSel);
                b.setAttribute("aria-pressed", String(isSel));
            });
            renderCatalog();
        });
    });
})();
