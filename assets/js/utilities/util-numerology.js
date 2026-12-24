// assets/js/utilities/util-numerology.js
// Mục 8: Thần Số Học Pythagoras — Tooltip 60 lá, 8 Mũi tên, Lightbox Hero,
// fallback ảnh thiếu (#43) & Lịch tháng động bằng .bento-picker Tháng/Năm
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        pad,
        escapeHtml,
        setText,
        setAttr,
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        openUtilModal,
        openCardLightbox,
        createBentoDatePicker,
    } = Hub;

    const CARD_IMG_EXT = "webp";
    const FALLBACK_IMG_EXT = "png";
    const IMG_DIR = "./assets/images/numerology";
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const ELEMENT_LABEL_VN = {
        fire: "Hành Lửa",
        water: "Hành Nước",
        air: "Hành Khí",
        earth: "Hành Đất",
        metal: "Hành Kim",
    };

    const SOLAR_MONTH_META = [
        "Đông • Sửu",
        "Xuân • Dần",
        "Xuân • Mão",
        "Xuân • Thìn",
        "Hạ • Tỵ",
        "Hạ • Ngọ",
        "Hạ • Mùi",
        "Thu • Thân",
        "Thu • Dậu",
        "Thu • Tuất",
        "Đông • Hợi",
        "Đông • Tý",
    ];

    const PYTHAGORAS_ARROWS = [
        { nums: [1, 2, 3], full: "Kế Hoạch (1-2-3)", empty: "" },
        { nums: [4, 5, 6], full: "Ý Chí (4-5-6)", empty: "Thiếu 4-5-6 (Dễ nản chí)" },
        { nums: [7, 8, 9], full: "Hoạt Động (7-8-9)", empty: "Thiếu 7-8-9 (Chần chừ)" },
        { nums: [1, 4, 7], full: "Thực Tế (1-4-7)", empty: "Thiếu 1-4-7 (Thiếu ngăn nắp)" },
        { nums: [2, 5, 8], full: "Cân Bằng Cảm Xúc (2-5-8)", empty: "Thiếu 2-5-8 (Nhạy cảm)" },
        { nums: [3, 6, 9], full: "Trí Tuệ (3-6-9)", empty: "Thiếu 3-6-9 (Cần rèn ghi nhớ)" },
        { nums: [1, 5, 9], full: "Quyết Tâm (1-5-9)", empty: "Thiếu 1-5-9 (Trì hoãn)" },
        { nums: [3, 5, 7], full: "Nhạy Bén / Tâm Linh (3-5-7)", empty: "Thiếu 3-5-7 (Hoài nghi)" },
    ];

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const getTooltipEdgeClass = (idx, cols = 4) => {
        const col = idx % cols;
        if (col === 0) return " has-bento-tooltip--left";
        if (col === cols - 1) return " has-bento-tooltip--right";
        return "";
    };

    let numBirthPicker = null;
    let numerologyCards = [];
    let cardByNumber = new Map();
    let currentLifePath = 3;
    let currentHeroCard = null;
    let activeGroupFilter = "all";
    let calYear = new Date().getFullYear();
    let calYearStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, Math.floor((calYear - MIN_YEAR) / 12) * 12 + MIN_YEAR));
    let calMonth = new Date().getMonth() + 1;
    let calDay = new Date().getDate();

    const getCardImgUrl = (card, ext = CARD_IMG_EXT) => {
        if (!card) return `${IMG_DIR}/01-tien-phong.${ext}`;
        if (card.artwork?.image_base) {
            if (typeof resolveCardImageUrl === "function") {
                return resolveCardImageUrl(card.artwork.image_base, ext);
            }
            const raw = String(card.artwork.image_base).trim();
            const normalized = raw.startsWith("/") ? `.${raw}` : raw;
            return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
        }
        return `${IMG_DIR}/${card.slug}.${ext}`;
    };

    const getDetailHref = (card) =>
        card
            ? `./numerology-detail.html?slug=${encodeURIComponent(card.slug)}&num=${card.number}`
            : "./numerology-detail.html?num=1";

    const reduceNum = (n, keepMaster = true) => {
        let cur = Number(n);
        while (cur > 9) {
            if (keepMaster && (cur === 11 || cur === 22 || cur === 33)) return cur;
            cur = String(cur)
                .split("")
                .reduce((a, b) => a + Number(b), 0);
        }
        return cur || 1;
    };

    const getCardSafe = (num) =>
        cardByNumber.get(Number(num)) || cardByNumber.get(reduceNum(num, false)) || numerologyCards[0];

    const openHeroLightbox = () => {
        if (!currentHeroCard || typeof openCardLightbox !== "function") return;
        const posterEl = document.getElementById("num-hero-card-poster");
        if (posterEl?.classList.contains("is-img-missing")) return;
        const imgEl = document.getElementById("num-hero-card-img");
        const imgSrc = imgEl?.currentSrc || imgEl?.src || getCardImgUrl(currentHeroCard, CARD_IMG_EXT);
        const numStr = pad(currentHeroCard.number);
        openCardLightbox(imgSrc, `Số ${numStr} • ${currentHeroCard.title} (${currentHeroCard.archetype})`, {
            reversed: false,
            alt: currentHeroCard.artwork?.alt || `Thẻ bài Số ${numStr}`,
        });
    };

    const openCardQuickModal = (card, rolePrefix = "") => {
        if (!card) return;
        const numStr = pad(card.number);
        const primaryUrl = getCardImgUrl(card, CARD_IMG_EXT);
        const fallbackUrl = getCardImgUrl(card, FALLBACK_IMG_EXT);
        const groupLabel = card.group?.label || "Thần Số Học";
        const elemLabel = ELEMENT_LABEL_VN[card.element] || "Nguyên tố";

        openUtilModal({
            category: `Thần Số Học Pythagoras • ${groupLabel}`,
            title: rolePrefix
                ? `${rolePrefix} • Số ${numStr} (${card.title})`
                : `Số ${numStr} • ${card.title} (${card.archetype})`,
            visualHtml: `
                <img
                    src="${primaryUrl}"
                    alt="${escapeHtml(card.artwork?.alt || card.title)}"
                    class="util-modal-card-img"
                    onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}else{this.onerror=null;this.hidden=true;}"
                />
                <strong>#${numStr} • ${escapeHtml(card.label)}</strong>
            `,
            pills: [groupLabel, card.archetype, card.planet, elemLabel, `Số gốc ${card.root_number}`].filter(Boolean),
            box1Title: "Năng lượng cốt lõi & Khai ý",
            desc: card.couplet?.opening
                ? `“${card.couplet.opening} — ${card.couplet.closing}”. ${card.description}`
                : card.description,
            box2Title: "Bài học trưởng thành & Ứng dụng",
            advice: card.lesson,
            actionHref: getDetailHref(card),
            actionLabel: "Mở trang giải mã toàn văn",
            actionTarget: "_blank",
        });
    };

    const renderNumerologyCatalog = () => {
        const gridEl = document.getElementById("num-catalog-grid");
        const countEl = document.getElementById("num-catalog-count");
        const qNorm = normalizeSearch(document.getElementById("num-catalog-search")?.value || "");
        if (!gridEl) return;

        const filtered = numerologyCards.filter((c) => {
            const gCode = c.group?.code || "compound";
            if (activeGroupFilter !== "all" && gCode !== activeGroupFilter) return false;
            if (!qNorm) return true;
            return c.__searchBlob.includes(qNorm);
        });

        if (countEl) countEl.textContent = `${filtered.length} / ${numerologyCards.length} lá`;

        if (!filtered.length) {
            gridEl.innerHTML = `
                <div class="util-catalog-empty">
                    <p>Không tìm thấy lá bài Thần Số Học nào khớp bộ lọc hiện tại.</p>
                    <button type="button" class="btn util-btn util-btn--outline util-btn--sm" id="num-reset-filter-btn">
                        Đặt lại bộ lọc (60 lá)
                    </button>
                </div>
            `;
            return;
        }

        gridEl.innerHTML = filtered
            .map((c, idx) => {
                const numStr = pad(c.number);
                const primaryUrl = getCardImgUrl(c, CARD_IMG_EXT);
                const fallbackUrl = getCardImgUrl(c, FALLBACK_IMG_EXT);
                const gCode = c.group?.code || "compound";
                const gLabel = c.group?.label || "Số Hợp";
                const isCurrent = c.number === currentLifePath;
                const edgeCls = getTooltipEdgeClass(idx, 4);
                const tipDesc = c.couplet?.opening
                    ? `“${c.couplet.opening} — ${c.couplet.closing}”. ${c.description}`
                    : c.description || c.lesson || "";

                return `
                    <article
                        class="util-num-card has-bento-tooltip has-bento-tooltip--delayed${edgeCls} ${isCurrent ? "is-current-highlight" : ""}"
                        data-num-card-id="${c.number}"
                        role="button"
                        tabindex="0"
                        aria-label="Số ${numStr} ${escapeHtml(c.title)} (${escapeHtml(gLabel)})"
                    >
                        <div class="util-num-card__thumb">
                            <img
                                src="${primaryUrl}"
                                alt="${escapeHtml(c.artwork?.alt || `Lá bài ${c.title}`)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}else{this.onerror=null;this.hidden=true;this.closest('.util-num-card__thumb')?.classList.add('is-img-missing');}"
                            />
                            <div class="util-num-card__fallback" aria-hidden="true">
                                <span class="util-num-card__fallback-roman">${escapeHtml(c.label)}</span>
                                <strong class="util-num-card__fallback-num">${numStr}</strong>
                                <span class="util-num-card__fallback-title">${escapeHtml(c.title)}</span>
                                <small>${escapeHtml(c.archetype)}</small>
                            </div>
                        </div>
                        <div class="util-num-card__body">
                            <div class="util-num-card__meta">
                                <span class="util-num-card__num">#${numStr} • ${escapeHtml(c.label)}</span>
                                <span class="util-num-card__group-tag" data-group-code="${gCode}">
                                    ${escapeHtml(gLabel)}
                                </span>
                            </div>
                            <strong class="util-num-card__title">${escapeHtml(c.title)}</strong>
                            <span class="util-num-card__sub">${escapeHtml(c.archetype)} • ${escapeHtml(c.planet)}</span>
                        </div>
                        ${buildBentoTooltipHtml(
                            `#${numStr} ${escapeHtml(c.title)} • ${escapeHtml(gLabel)}`,
                            escapeHtml(tipDesc),
                            "Bấm để xem nhanh & mở toàn văn",
                        )}
                    </article>
                `;
            })
            .join("");
    };

    const renderNumerologyPersonal = () => {
        if (!numBirthPicker || !numerologyCards.length) return;
        const { day: d, month: m, year: y } = numBirthPicker.getState();
        const allDigits = `${pad(d)}${pad(m)}${y}`.split("").map(Number);
        const rawSum = allDigits.reduce((a, b) => a + b, 0);
        const lifePath = reduceNum(rawSum, true);
        currentLifePath = lifePath;

        const card = getCardSafe(lifePath);
        currentHeroCard = card;
        const rawCard = rawSum !== lifePath && cardByNumber.has(rawSum) ? cardByNumber.get(rawSum) : null;
        const numStr = pad(card.number);
        const detailHref = getDetailHref(card);

        const posterEl = document.getElementById("num-hero-card-poster");
        const cardImg = document.getElementById("num-hero-card-img");
        if (posterEl) {
            posterEl.classList.remove("is-img-missing");
            posterEl.setAttribute("aria-label", `Phóng to thẻ bài Số ${numStr} - ${card.title}`);
        }
        if (cardImg) {
            cardImg.hidden = false;
            delete cardImg.dataset.fb;
            cardImg.onerror = () => {
                if (!cardImg.dataset.fb) {
                    cardImg.dataset.fb = "1";
                    cardImg.src = getCardImgUrl(card, FALLBACK_IMG_EXT);
                    return;
                }
                cardImg.onerror = null;
                cardImg.hidden = true;
                posterEl?.classList.add("is-img-missing");
            };
            cardImg.src = getCardImgUrl(card, CARD_IMG_EXT);
            cardImg.alt = card.artwork?.alt || `Thẻ bài Thần Số Học Số ${numStr} - ${card.title}`;
        }

        setAttr("num-hero-card-link", "href", detailHref);
        setAttr("num-hero-detail-btn", "href", detailHref);
        const detailBtn = document.getElementById("num-hero-detail-btn");
        if (detailBtn) {
            detailBtn.innerHTML = `<span>Xem chi tiết lá số</span><i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>`;
        }

        setText("num-lifepath-number", numStr);
        setText("num-hero-fb-roman", card.label || numStr);
        setText("num-hero-fb-num", numStr);
        setText("num-hero-fb-title", card.title || "");
        setText("num-hero-fb-arch", card.archetype || "");
        setText(
            "num-lifepath-formula",
            `Ngày sinh: ${pad(d)}/${pad(m)}/${y} (Tổng: ${rawSum} → Số Chủ Đạo ${lifePath})`,
        );
        setText("num-lifepath-title", `Số ${numStr} • ${card.title} (${card.archetype})`);
        setText("num-lifepath-desc", `${card.description} ${card.lesson}`);

        const pillsEl = document.getElementById("num-hero-pills");
        if (pillsEl) {
            const elemLabel = ELEMENT_LABEL_VN[card.element] || "Nguyên tố";
            const pills = [
                `<span class="util-num-hero__pill util-num-hero__pill--accent">${escapeHtml(card.group?.label || "Đường Đời")}</span>`,
                `<span class="util-num-hero__pill">${escapeHtml(card.planet)}</span>`,
                `<span class="util-num-hero__pill">${escapeHtml(elemLabel)}</span>`,
                ...(card.keywords || [])
                    .slice(0, 3)
                    .map((kw) => `<span class="util-num-hero__pill">${escapeHtml(kw)}</span>`),
            ];
            pillsEl.innerHTML = pills.join("");
        }

        const compoundBtn = document.getElementById("num-hero-compound-btn");
        if (compoundBtn) {
            if (rawCard) {
                compoundBtn.href = getDetailHref(rawCard);
                compoundBtn.innerHTML = `<span>${escapeHtml(rawCard.group?.label || "Số Hợp")} gốc #${pad(rawCard.number)} • ${escapeHtml(rawCard.title)}</span><i class="util-ico util-ico--sm util-ico--arrow-up-right" aria-hidden="true"></i>`;
                compoundBtn.hidden = false;
            } else {
                compoundBtn.hidden = true;
            }
        }

        // 3 Chu kỳ cá nhân
        const now = new Date();
        const pYear = reduceNum(d + m + now.getFullYear(), false);
        const pMonth = reduceNum(pYear + (now.getMonth() + 1), false);
        const pDay = reduceNum(pMonth + now.getDate(), false);

        const cyclesGrid = document.getElementById("num-cycles-grid");
        if (cyclesGrid) {
            const cList = [
                { label: `Năm Cá Nhân (${now.getFullYear()})`, num: pYear },
                { label: `Tháng Cá Nhân (T${now.getMonth() + 1})`, num: pMonth },
                { label: "Ngày Cá Nhân Hôm Nay", num: pDay },
            ];
            cyclesGrid.innerHTML = cList
                .map((c, idx) => {
                    const cCard = getCardSafe(c.num);
                    const edgeCls = getTooltipEdgeClass(idx, 3);
                    return `
                        <article
                            class="util-num-cycle-box has-bento-tooltip${edgeCls}"
                            data-num-modal="${c.num}"
                            data-num-role="${escapeHtml(c.label)}"
                            role="button"
                            tabindex="0"
                            aria-label="${escapeHtml(c.label)}: Số ${c.num}, ${escapeHtml(cCard.title)}"
                        >
                            <span>${escapeHtml(c.label)}</span>
                            <strong>Số ${c.num}</strong>
                            <small>${escapeHtml(cCard.title)} • ${escapeHtml(cCard.archetype)}</small>
                            ${buildBentoTooltipHtml(
                                `${escapeHtml(c.label)}: Số ${c.num} (${escapeHtml(cCard.title)})`,
                                escapeHtml(cCard.description),
                                "Bấm để mở thẻ bài & giải nghĩa",
                            )}
                        </article>
                    `;
                })
                .join("");
        }

        // Biểu đồ ngày sinh Pythagoras 3x3 + tính thật 8 Mũi tên
        const counts = {};
        allDigits.forEach((digit) => {
            if (digit > 0) counts[digit] = (counts[digit] || "") + String(digit);
        });

        const layoutOrder = [
            [3, "Trí nhớ"],
            [6, "Sáng tạo"],
            [9, "Lý tưởng"],
            [2, "Trực giác"],
            [5, "Cân bằng"],
            [8, "Trí tuệ"],
            [1, "Thể chất"],
            [4, "Thực tế"],
            [7, "Trải nghiệm"],
        ];

        const chartGrid = document.getElementById("num-pythagoras-grid");
        if (chartGrid) {
            chartGrid.innerHTML = layoutOrder
                .map(([num, label], idx) => {
                    const str = counts[num] || "—";
                    const cCard = getCardSafe(num);
                    const edgeCls = getTooltipEdgeClass(idx, 3);
                    return `
                        <div
                            class="util-pythagoras-cell ${counts[num] ? "has-val" : ""} has-bento-tooltip${edgeCls}"
                            data-num-modal="${num}"
                            data-num-role="Ô số ${num} (${label})"
                            role="button"
                            tabindex="0"
                            aria-label="Ô số ${num} (${label}): ${counts[num] ? str : "Đang khuyết"}"
                        >
                            <small>Ô số ${num} (${label})</small>
                            <strong>${str}</strong>
                            ${buildBentoTooltipHtml(
                                `Ô số ${num} (${label}): ${counts[num] ? `Xuất hiện ${counts[num].length} lần` : "Đang khuyết"}`,
                                escapeHtml(cCard.description),
                                `Bấm để mở thẻ bài Số ${num} (${escapeHtml(cCard.title)})`,
                            )}
                        </div>
                    `;
                })
                .join("");
        }

        const arrowsNoteEl = document.getElementById("num-arrows-note");
        if (arrowsNoteEl) {
            const strengthArrows = [];
            const emptyArrows = [];
            PYTHAGORAS_ARROWS.forEach((a) => {
                const hasAll = a.nums.every((n) => Boolean(counts[n]));
                const hasNone = a.nums.every((n) => !counts[n]);
                if (hasAll) strengthArrows.push(a.full);
                else if (hasNone && a.empty) emptyArrows.push(a.empty);
            });

            if (strengthArrows.length || emptyArrows.length) {
                const chips = [
                    ...strengthArrows.map(
                        (txt) =>
                            `<span class="util-num-arrow-pill util-num-arrow-pill--strong"><i class="util-ico util-ico--sm util-ico--check-circle" aria-hidden="true"></i><span>Mũi tên ${escapeHtml(txt)}</span></span>`,
                    ),
                    ...emptyArrows.map(
                        (txt) =>
                            `<span class="util-num-arrow-pill util-num-arrow-pill--empty"><i class="util-ico util-ico--sm util-ico--alert-triangle" aria-hidden="true"></i><span>${escapeHtml(txt)}</span></span>`,
                    ),
                ].join("");
                arrowsNoteEl.innerHTML = `<span class="util-num-arrows">${chips}</span>`;
            } else {
                arrowsNoteEl.textContent =
                    "Biểu đồ phân bổ khá hài hòa — không có trục 3 số bị trống hoàn toàn. Bấm vào từng ô để xem chi tiết.";
            }
        }

        renderNumerologyCatalog();
    };

    const renderCalYearGrid = (searchQuery = "") => {
        const yList = document.getElementById("num-cal-year-list");
        if (!yList) return;

        const trimmed = String(searchQuery || "").trim();
        calYearStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, calYearStart));
        const rangeEnd = Math.min(MAX_YEAR, calYearStart + 11);

        const rangeEl = document.getElementById("num-cal-year-range");
        const navEl = rangeEl?.closest(".bento-picker__nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        setText("num-cal-year-range", `${calYearStart} – ${rangeEnd}`);

        const prevBtn = document.getElementById("num-cal-year-prev");
        const nextBtn = document.getElementById("num-cal-year-next");
        if (prevBtn) prevBtn.disabled = calYearStart <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = calYearStart >= MAX_YEAR - 11;

        if (typeof window.BentoPicker?.renderYearsHtml === "function") {
            yList.innerHTML = window.BentoPicker.renderYearsHtml({
                selectedYear: calYear,
                startYear: calYearStart,
                minYear: MIN_YEAR,
                maxYear: MAX_YEAR,
                query: trimmed,
                getSubLabel: Hub.getYearCanChi,
                dataAttr: "data-num-cal-year",
            });
            return;
        }

        let html = "";
        for (let y = calYearStart; y <= rangeEnd; y++) {
            const isSel = y === calYear;
            html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option ${isSel ? "is-selected" : ""}" data-num-cal-year="${y}">${y}</button></li>`;
        }
        yList.innerHTML = html;
    };

    // Render 2 dropdown .bento-picker Tháng & Năm cho Lịch Năng Lượng
    const renderCalMonthYearPickers = () => {
        setText("num-cal-month-text", `Tháng ${pad(calMonth)}`);
        setText("num-cal-year-text", `Năm ${calYear}`);

        const mList = document.getElementById("num-cal-month-list");
        if (mList) {
            if (typeof window.BentoPicker?.renderMonthsHtml === "function") {
                mList.innerHTML = window.BentoPicker.renderMonthsHtml({
                    selectedMonth: calMonth,
                    metaList: SOLAR_MONTH_META,
                    dataAttr: "data-num-cal-month",
                });
            } else {
                let html = "";
                for (let m = 1; m <= 12; m++) {
                    const isSel = m === calMonth;
                    html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}" data-num-cal-month="${m}"><span>Tháng ${pad(m)}</span><small>${SOLAR_MONTH_META[m - 1]}</small></button></li>`;
                }
                mList.innerHTML = html;
            }
        }

        renderCalYearGrid(document.getElementById("num-cal-year-search")?.value || "");

        const subPanel = document.querySelector('[data-subpanel="num-calendar"]');
        if (subPanel) window.BentoPicker?.bind(subPanel);
    };

    const renderNumerologyMonthCalendar = (selectedDay) => {
        if (!numerologyCards.length) return;
        const maxDays = new Date(calYear, calMonth, 0).getDate();
        calDay = Math.min(Math.max(1, Number(selectedDay) || calDay || 1), maxDays);
        const leading = (new Date(calYear, calMonth - 1, 1).getDay() + 6) % 7;
        const totalCells = Math.ceil((leading + maxDays) / 7) * 7;

        setText("num-cal-month-title", `${pad(calMonth)}/${calYear}`);
        renderCalMonthYearPickers();

        const grid = document.getElementById("num-month-grid");
        if (!grid) return;

        const updateSelectedNumDay = (d) => {
            const raw = `${pad(d)}${pad(calMonth)}${calYear}`.split("").reduce((a, b) => a + Number(b), 0);
            const num = reduceNum(raw, true);
            const card = getCardSafe(num);
            setText("num-cal-selected-badge", `Ngày ${pad(d)}/${pad(calMonth)}/${calYear} • Số ${num}`);
            setText("num-day-tag", `Con số năng lượng của ngày ${pad(d)}/${pad(calMonth)}/${calYear} là: Số ${num}`);
            setText("num-day-title", `Số ${pad(num)} • ${card.title} (${card.archetype})`);
            setText("num-day-meaning", `${card.description} ${card.lesson}`);
            setAttr("num-day-link", "href", `./day.html?date=${calYear}-${pad(calMonth)}-${pad(d)}`);
            const linkEl = document.getElementById("num-day-link");
            if (linkEl) {
                linkEl.innerHTML = `<span>Xem chi tiết ngày</span><i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>`;
            }
        };

        let html = "";
        for (let i = 0; i < totalCells; i++) {
            const d = i - leading + 1;
            if (d < 1 || d > maxDays) {
                html += `<div class="util-num-day-cell is-muted" aria-hidden="true"><small>—</small><strong>•</strong></div>`;
            } else {
                const raw = `${pad(d)}${pad(calMonth)}${calYear}`.split("").reduce((a, b) => a + Number(b), 0);
                const num = reduceNum(raw, true);
                const isSel = d === calDay;
                html += `
                    <button
                        type="button"
                        class="util-num-day-cell ${isSel ? "is-active" : ""}"
                        data-num-cal-day="${d}"
                        aria-pressed="${isSel}"
                        aria-label="Ngày ${d} tháng ${calMonth}, con số năng lượng ${num}"
                    >
                        <small>${d}/${calMonth}</small>
                        <strong>${num}</strong>
                    </button>
                `;
            }
        }
        grid.innerHTML = html;
        updateSelectedNumDay(calDay);

        grid.querySelectorAll("[data-num-cal-day]").forEach((btn) => {
            btn.onclick = () => renderNumerologyMonthCalendar(Number(btn.dataset.numCalDay));
        });
    };

    Hub.registerModalHandler((e) => {
        if (e.target.closest("[data-num-zoom='current']")) {
            openHeroLightbox();
            return true;
        }
        const cardEl = e.target.closest("[data-num-card-id]");
        if (cardEl) {
            openCardQuickModal(getCardSafe(Number(cardEl.dataset.numCardId)));
            return true;
        }
        const numCell = e.target.closest("[data-num-modal]");
        if (numCell) {
            const num = Number(numCell.dataset.numModal || 1);
            openCardQuickModal(getCardSafe(num), numCell.dataset.numRole || `Con số ${num}`);
            return true;
        }
        return false;
    });

    Hub.registerModule(async () => {
        const rawList = await fetchJsonSafe("./api/numerology-cards.json", []);
        if (!Array.isArray(rawList) || !rawList.length) return;

        numerologyCards = rawList.map((c) => ({
            ...c,
            __searchBlob: normalizeSearch(
                [
                    pad(c.number),
                    String(c.number),
                    c.label,
                    c.title,
                    c.archetype,
                    c.planet,
                    c.group?.label || "",
                    ELEMENT_LABEL_VN[c.element] || "",
                    (c.letters || []).join(" "),
                    (c.keywords || []).join(" "),
                ].join(" "),
            ),
        }));
        cardByNumber = new Map(numerologyCards.map((c) => [Number(c.number), c]));

        numBirthPicker = createBentoDatePicker(
            "num-birth-pickers",
            Hub.getDefaultBirthDate?.() || { day: 13, month: 1, year: 1987 },
            renderNumerologyPersonal,
        );

        const now = new Date();
        calYear = now.getFullYear();
        calMonth = now.getMonth() + 1;
        calDay = now.getDate();

        renderNumerologyPersonal();
        renderNumerologyMonthCalendar(calDay);

        document.getElementById("num-hero-card-poster")?.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openHeroLightbox();
            }
        });

        document.getElementById("num-catalog-search")?.addEventListener("input", renderNumerologyCatalog);

        document.getElementById("num-catalog-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-num-group]");
            if (!btn) return;
            activeGroupFilter = btn.dataset.numGroup || "all";
            document.querySelectorAll("#num-catalog-filters [data-num-group]").forEach((b) => {
                const isMatch = b === btn;
                b.classList.toggle("is-active", isMatch);
                b.setAttribute("aria-pressed", String(isMatch));
            });
            renderNumerologyCatalog();
        });

        document.getElementById("num-catalog-grid")?.addEventListener("click", (e) => {
            if (!e.target.closest("#num-reset-filter-btn")) return;
            const input = document.getElementById("num-catalog-search");
            if (input) input.value = "";
            activeGroupFilter = "all";
            document.querySelectorAll("#num-catalog-filters [data-num-group]").forEach((b) => {
                const isAll = b.dataset.numGroup === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            renderNumerologyCatalog();
        });

        // Sự kiện .bento-picker Tháng / Năm trên Lịch Năng Lượng
        const monthDd = document.getElementById("num-cal-month-dd");
        const yearDd = document.getElementById("num-cal-year-dd");
        const yearSearchInput = document.getElementById("num-cal-year-search");

        monthDd?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-num-cal-month]");
            if (!btn) return;
            e.stopPropagation();
            calMonth = Number(btn.dataset.numCalMonth);
            window.BentoPicker?.closeAll ? window.BentoPicker.closeAll() : monthDd.removeAttribute("open");
            renderNumerologyMonthCalendar(1);
            monthDd.querySelector("summary")?.focus();
        });

        yearDd?.addEventListener("toggle", () => {
            if (!yearDd.open) return;
            if (yearSearchInput) yearSearchInput.value = "";
            calYearStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, Math.floor((calYear - MIN_YEAR) / 12) * 12 + MIN_YEAR));
            renderCalYearGrid("");
        });

        yearDd?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-num-cal-year]");
            if (!btn) return;
            e.stopPropagation();
            calYear = Number(btn.dataset.numCalYear);
            calYearStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, Math.floor((calYear - MIN_YEAR) / 12) * 12 + MIN_YEAR));
            if (yearSearchInput) yearSearchInput.value = "";
            window.BentoPicker?.closeAll ? window.BentoPicker.closeAll() : yearDd.removeAttribute("open");
            renderNumerologyMonthCalendar(1);
            yearDd.querySelector("summary")?.focus();
        });

        yearSearchInput?.addEventListener("input", () => {
            renderCalYearGrid(yearSearchInput.value);
        });

        yearSearchInput?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#num-cal-year-list [data-num-cal-year]");
            if (firstMatch) firstMatch.click();
        });

        document.getElementById("num-cal-year-prev")?.addEventListener("click", (e) => {
            e.stopPropagation();
            calYearStart = Math.max(MIN_YEAR, calYearStart - 12);
            renderCalYearGrid("");
        });

        document.getElementById("num-cal-year-next")?.addEventListener("click", (e) => {
            e.stopPropagation();
            calYearStart = Math.min(MAX_YEAR - 11, calYearStart + 12);
            renderCalYearGrid("");
        });

        document.getElementById("num-cal-today-month")?.addEventListener("click", () => {
            const t = new Date();
            calYear = t.getFullYear();
            calYearStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, Math.floor((calYear - MIN_YEAR) / 12) * 12 + MIN_YEAR));
            calMonth = t.getMonth() + 1;
            renderNumerologyMonthCalendar(t.getDate());
        });
    });
})();
