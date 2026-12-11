### util-numerology.js

```js
// assets/js/utilities/util-numerology.js
// Mục 8: Thần Số Học Pythagoras — đồng bộ ./api/numerology-cards.json (60 lá .webp)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { pad, setText, setAttr, buildBentoTooltipHtml, openUtilModal, createBentoDatePicker } = Hub;

    const CARD_IMG_EXT = "webp";
    const FALLBACK_IMG_EXT = "png";
    const IMG_DIR = "./assets/images/numerology";

    const ELEMENT_LABEL_VN = {
        fire: "Hành Lửa",
        water: "Hành Nước",
        air: "Hành Khí",
        earth: "Hành Đất",
        metal: "Hành Kim",
    };

    const escapeHtml = (str) =>
        window.AppUtils?.escapeHtml
            ? window.AppUtils.escapeHtml(str)
            : String(str ?? "")
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/"/g, "&quot;")
                  .replace(/'/g, "&#39;");

    let numBirthPicker = null;
    let numerologyCards = [];
    let cardByNumber = new Map();
    let currentLifePath = 3;
    let activeGroupFilter = "all";

    const getCardImgUrl = (card, ext = CARD_IMG_EXT) => {
        if (!card) return `${IMG_DIR}/01-tien-phong.${ext}`;
        if (card.artwork?.image_base) {
            return `${String(card.artwork.image_base).replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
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
                    onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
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
            actionLabel: "Mở trang giải mã toàn văn ↗",
            actionTarget: "_blank",
        });
    };

    const renderNumerologyCatalog = () => {
        const gridEl = document.getElementById("num-catalog-grid");
        const countEl = document.getElementById("num-catalog-count");
        const q = (document.getElementById("num-catalog-search")?.value || "").trim().toLowerCase();
        if (!gridEl) return;

        const filtered = numerologyCards.filter((c) => {
            const gCode = c.group?.code || "compound";
            if (activeGroupFilter !== "all" && gCode !== activeGroupFilter) return false;
            if (q) {
                const haystack = [
                    pad(c.number),
                    String(c.number),
                    c.label,
                    c.title,
                    c.archetype,
                    c.planet,
                    c.group?.label || "",
                    (c.letters || []).join(" "),
                    (c.keywords || []).join(" "),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} lá bài`;

        gridEl.innerHTML = filtered
            .map((c) => {
                const numStr = pad(c.number);
                const primaryUrl = getCardImgUrl(c, CARD_IMG_EXT);
                const fallbackUrl = getCardImgUrl(c, FALLBACK_IMG_EXT);
                const gCode = c.group?.code || "compound";
                const gLabel = c.group?.label || "Số Hợp";
                const isCurrent = c.number === currentLifePath;

                return `
                    <article
                        class="util-num-card ${isCurrent ? "is-current-highlight" : ""}"
                        data-num-card-id="${c.number}"
                        role="button"
                        tabindex="0"
                        aria-label="Số ${numStr} ${escapeHtml(c.title)} (${escapeHtml(gLabel)})"
                        title="Bấm xem nhanh lá Số ${numStr} • ${escapeHtml(c.title)}"
                    >
                        <div class="util-num-card__thumb">
                            <img
                                src="${primaryUrl}"
                                alt="${escapeHtml(c.artwork?.alt || `Lá bài ${c.title}`)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
                            />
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
        const rawCard = rawSum !== lifePath && cardByNumber.has(rawSum) ? cardByNumber.get(rawSum) : null;
        const numStr = pad(card.number);
        const detailHref = getDetailHref(card);

        // Cập nhật Poster & Hero
        const cardImg = document.getElementById("num-hero-card-img");
        if (cardImg) {
            delete cardImg.dataset.fb;
            cardImg.onerror = () => {
                if (cardImg.dataset.fb) return;
                cardImg.dataset.fb = "1";
                cardImg.src = getCardImgUrl(card, FALLBACK_IMG_EXT);
            };
            cardImg.src = getCardImgUrl(card, CARD_IMG_EXT);
            cardImg.alt = card.artwork?.alt || `Thẻ bài Thần Số Học Số ${numStr} - ${card.title}`;
        }

        setAttr("num-hero-card-link", "href", detailHref);
        setAttr("num-hero-detail-btn", "href", detailHref);
        setText("num-lifepath-number", numStr);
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
                compoundBtn.textContent = `${rawCard.group?.label || "Số Hợp"} gốc #${pad(rawCard.number)} • ${rawCard.title} ↗`;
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
                .map((c) => {
                    const cCard = getCardSafe(c.num);
                    return `
                        <article
                            class="util-num-cycle-box has-bento-tooltip"
                            data-num-modal="${c.num}"
                            data-num-role="${c.label}"
                            role="button"
                            tabindex="0"
                            aria-label="${c.label}: Số ${c.num}, ${escapeHtml(cCard.title)}"
                        >
                            <span>${c.label}</span>
                            <strong>Số ${c.num}</strong>
                            <small>${escapeHtml(cCard.title)} • ${escapeHtml(cCard.archetype)}</small>
                            ${buildBentoTooltipHtml(`${c.label}: Số ${c.num} (${cCard.title})`, cCard.description, "✦ Bấm để mở thẻ bài & giải nghĩa")}
                        </article>
                    `;
                })
                .join("");
        }

        // Biểu đồ ngày sinh Pythagoras 3x3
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
                .map(([num, label]) => {
                    const str = counts[num] || "—";
                    const cCard = getCardSafe(num);
                    return `
                        <div
                            class="util-pythagoras-cell ${counts[num] ? "has-val" : ""} has-bento-tooltip"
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
                                cCard.description,
                                `✦ Bấm để mở thẻ bài Số ${num} (${cCard.title})`,
                            )}
                        </div>
                    `;
                })
                .join("");
        }

        renderNumerologyCatalog();
    };

    const renderNumerologyMonthCalendar = (selectedDay) => {
        if (!numerologyCards.length) return;
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const maxDays = new Date(year, month, 0).getDate();
        const activeDay = Math.min(Math.max(1, Number(selectedDay) || now.getDate()), maxDays);
        const leading = (new Date(year, month - 1, 1).getDay() + 6) % 7;
        const totalCells = Math.ceil((leading + maxDays) / 7) * 7;

        const grid = document.getElementById("num-month-grid");
        if (!grid) return;

        const updateSelectedNumDay = (d) => {
            const raw = `${pad(d)}${pad(month)}${year}`.split("").reduce((a, b) => a + Number(b), 0);
            const num = reduceNum(raw, true);
            const card = getCardSafe(num);
            setText("num-cal-selected-badge", `Ngày ${pad(d)}/${pad(month)}/${year} • Số ${num}`);
            setText("num-day-tag", `Con số năng lượng của ngày ${pad(d)}/${pad(month)}/${year} là: Số ${num}`);
            setText("num-day-title", `Số ${pad(num)} • ${card.title} (${card.archetype})`);
            setText("num-day-meaning", `${card.description} ${card.lesson}`);
            setAttr("num-day-link", "href", `./day.html?date=${year}-${pad(month)}-${pad(d)}`);
        };

        let html = "";
        for (let i = 0; i < totalCells; i++) {
            const d = i - leading + 1;
            if (d < 1 || d > maxDays) {
                html += `<div class="util-num-day-cell is-muted" aria-hidden="true"><small>—</small><strong>•</strong></div>`;
            } else {
                const raw = `${pad(d)}${pad(month)}${year}`.split("").reduce((a, b) => a + Number(b), 0);
                const num = reduceNum(raw, true);
                const isSel = d === activeDay;
                html += `
                    <button
                        type="button"
                        class="util-num-day-cell ${isSel ? "is-active" : ""}"
                        data-num-cal-day="${d}"
                        aria-pressed="${isSel}"
                        aria-label="Ngày ${d} tháng ${month}, con số năng lượng ${num}"
                    >
                        <small>${d}/${month}</small>
                        <strong>${num}</strong>
                    </button>
                `;
            }
        }
        grid.innerHTML = html;
        updateSelectedNumDay(activeDay);

        grid.querySelectorAll("[data-num-cal-day]").forEach((btn) => {
            btn.onclick = () => renderNumerologyMonthCalendar(Number(btn.dataset.numCalDay));
        });
    };

    // Ủy quyền Modal cho Chu kỳ cá nhân, Biểu đồ 3x3 và Kho 60 lá
    Hub.registerModalHandler((e) => {
        const cardEl = e.target.closest("[data-num-card-id]");
        if (cardEl) {
            const card = getCardSafe(Number(cardEl.dataset.numCardId));
            openCardQuickModal(card);
            return true;
        }

        const numCell = e.target.closest("[data-num-modal]");
        if (numCell) {
            const num = Number(numCell.dataset.numModal || 1);
            const role = numCell.dataset.numRole || `Con số ${num}`;
            openCardQuickModal(getCardSafe(num), role);
            return true;
        }

        return false;
    });

    Hub.registerModule(async () => {
        const rawList = await fetch("./api/numerology-cards.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        numerologyCards = Array.isArray(rawList) ? rawList : [];
        cardByNumber = new Map(numerologyCards.map((c) => [Number(c.number), c]));
        if (!numerologyCards.length) return;

        numBirthPicker = createBentoDatePicker(
            "num-birth-pickers",
            { day: 13, month: 1, year: 1987 },
            renderNumerologyPersonal,
        );

        renderNumerologyPersonal();
        renderNumerologyMonthCalendar(new Date().getDate());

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
    });
})();
```

### util-explore.js

```js
// assets/js/utilities/util-explore.js
// Mục 5 (Ngày Này Năm Xưa + Slideshow Modal),
// Mục 9 (Nhịp sinh học SVG -15..+15 ngày tương tác + Modal Liquid Capsule & ECG),
// Mục 10 (Từ điển Cổ học 25 mục + Chip lọc nhóm)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { DEFAULT_COVER_IMG, pad, setText, toSlug, buildBentoTooltipHtml, openUtilModal, createBentoDatePicker } =
        Hub;

    // ==================== MỤC 5: NGÀY NÀY NĂM XƯA ====================
    let hiMonth = 11;
    let hiScope = "all";
    let hiPage = 1;
    const HI_PAGE_SIZE = 6;
    const hiCache = new Map();
    let currentHiFilteredList = [];

    const renderHistoryMonthPicker = () => {
        setText("hi-month-text", `Tháng ${pad(hiMonth)}`);
        const list = document.getElementById("hi-month-list");
        if (!list) return;
        let html = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === hiMonth;
            html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-hi-month="${m}">Tháng ${pad(m)}</button></li>`;
        }
        list.innerHTML = html;
    };

    const fetchAndRenderHistory = async () => {
        const grid = document.getElementById("hi-events-grid");
        const pagEl = document.getElementById("hi-pagination");
        if (!grid) return;

        if (!hiCache.has(hiMonth)) {
            let loaded = [];
            for (const path of [`./api/thang-${hiMonth}.json`, `./api/thang-${pad(hiMonth)}.json`]) {
                try {
                    const res = await fetch(path);
                    if (res.ok) {
                        const data = await res.json();
                        loaded = Array.isArray(data) ? data : data?.data || data?.events || [];
                        break;
                    }
                } catch (e) {
                    // Fallback sang path kế tiếp
                }
            }
            hiCache.set(hiMonth, loaded);
        }

        const rawItems = hiCache.get(hiMonth) || [];
        currentHiFilteredList = rawItems.filter((item) => {
            const scopeStr = String(item.pham_vi || item.scope || item.category_id || "").toLowerCase();
            const isIntl = Boolean(item.is_international) || scopeStr.includes("quoc-te") || scopeStr.includes("intl");
            if (hiScope === "vn") return !isIntl;
            if (hiScope === "intl") return isIntl;
            return true;
        });

        const totalPages = Math.max(1, Math.ceil(currentHiFilteredList.length / HI_PAGE_SIZE));
        if (hiPage > totalPages) hiPage = 1;

        const pageItems = currentHiFilteredList.slice((hiPage - 1) * HI_PAGE_SIZE, hiPage * HI_PAGE_SIZE);

        grid.innerHTML = pageItems
            .map((item, idx) => {
                const globalIdx = (hiPage - 1) * HI_PAGE_SIZE + idx;
                const rawSlug = String(item.image_slug || item.slug || "").trim();
                const cleanSlug = rawSlug
                    .split("/")
                    .pop()
                    .replace(/\.(jpg|jpeg|png|webp)$/i, "");
                const coverUrl = cleanSlug
                    ? `./assets/images/calendar-covers/thang-${hiMonth}/${cleanSlug}.jpg`
                    : DEFAULT_COVER_IMG;
                const scopeStr = String(item.pham_vi || item.scope || "").toLowerCase();
                const isIntl = Boolean(item.is_international) || scopeStr.includes("quoc-te");
                const name = item.ten || "Nhân vật & Sự kiện lịch sử";
                const occasion = item.hien_thi_nhan_dip || `Kỷ niệm lịch sử tháng ${hiMonth}`;
                const quote = item.danh_ngon || item.quote || occasion;

                return `
                    <article
                        class="util-history-card has-bento-tooltip"
                        data-hi-idx="${globalIdx}"
                        role="button"
                        tabindex="0"
                        aria-label="${name}, ${item.ngay_hien_thi || `Tháng ${pad(hiMonth)}`}"
                    >
                        <div class="util-history-card__media" aria-hidden="true">
                            <img src="${coverUrl}" alt="" onerror="this.src='${DEFAULT_COVER_IMG}'" loading="lazy" decoding="async" />
                        </div>
                        <div class="util-history-card__top">
                            <span class="util-history-card__date-pill">${item.ngay_hien_thi || `Tháng ${pad(hiMonth)}`}</span>
                            <span class="util-history-card__scope-pill">${isIntl ? "Sự kiện Quốc tế" : "Lịch sử Việt Nam"}</span>
                        </div>
                        <div class="util-history-card__body">
                            <strong class="util-history-card__title">${name}</strong>
                            <p class="util-history-card__sub">${occasion}</p>
                        </div>
                        ${buildBentoTooltipHtml(
                            `${name} (${item.ngay_hien_thi || `T${hiMonth}`})`,
                            `${occasion}. "${quote}"`,
                            "✦ Bấm để mở Hồ sơ & Trình chiếu ảnh tư liệu",
                        )}
                    </article>
                `;
            })
            .join("");

        if (pagEl) {
            if (totalPages <= 1) {
                pagEl.innerHTML = "";
            } else {
                let pagHtml = "";
                for (let p = 1; p <= totalPages; p++) {
                    pagHtml += `<button type="button" class="util-pagination__btn ${p === hiPage ? "is-active" : ""}" data-hi-page="${p}" ${p === hiPage ? 'aria-current="page"' : ""}>${p}</button>`;
                }
                pagEl.innerHTML = pagHtml;
            }
        }
    };

    // ==================== MỤC 9: NHỊP SINH HỌC BIORHYTHM ====================
    let bioBirthPicker = null;
    let bioDayOffset = 0;
    const BIO_MIN_OFFSET = -15;
    const BIO_MAX_OFFSET = 15;
    const BIO_SPAN = BIO_MAX_OFFSET - BIO_MIN_OFFSET;

    const BIO_CYCLES = [
        {
            key: "phys",
            shortName: "Thể chất",
            name: "Thể chất (23 ngày)",
            period: 23,
            color: "#2563eb",
            desc: "Chu kỳ 23 ngày chi phối sức bền cơ bắp, thể lực, hệ miễn dịch và khả năng vận động.",
            highTip: "Rất hợp tập luyện cường độ tốt, đi công tác hoặc xử lý việc đòi hỏi sức bền.",
            lowTip: "Ưu tiên ngủ đủ giấc, hạn chế thức khuya và tránh mang vác quá sức.",
        },
        {
            key: "emo",
            shortName: "Tình cảm",
            name: "Tình cảm (28 ngày)",
            period: 28,
            color: "#10b981",
            desc: "Chu kỳ 28 ngày chi phối cảm xúc, tâm trạng, sự đồng cảm, trực giác giao tiếp và nghệ thuật.",
            highTip: "Thuận lợi gặp gỡ đối tác, gắn kết gia đình, thuyết trình và làm việc sáng tạo.",
            lowTip: "Giữ khoảng lặng cảm xúc, tránh tranh luận gay gắt hoặc quyết định theo cảm tính.",
        },
        {
            key: "intel",
            shortName: "Trí tuệ",
            name: "Trí tuệ (33 ngày)",
            period: 33,
            color: "#f97316",
            desc: "Chu kỳ 33 ngày chi phối tư duy logic, khả năng tập trung, phân tích giải quyết vấn đề và trí nhớ.",
            highTip: "Thời điểm vàng để học kiến thức mới, lập kế hoạch, chốt hợp đồng hoặc giải bài toán khó.",
            lowTip: "Rà soát kỹ số liệu, chia nhỏ đầu việc thay vì ôm đồm nhiều tác vụ phức tạp cùng lúc.",
        },
        {
            key: "intuit",
            shortName: "Trực giác",
            name: "Trực giác (38 ngày)",
            period: 38,
            color: "#8b5cf6",
            desc: "Chu kỳ 38 ngày chi phối linh cảm vô thức, khả năng nắm bắt cơ hội và sáng tạo đột phá.",
            highTip: "Linh cảm nhạy bén, hợp lên ý tưởng mới, đánh giá cơ hội và tìm hướng đi đột phá.",
            lowTip: "Dựa vào dữ liệu thực tế và tham khảo thêm ý kiến người tin cậy trước khi chốt việc lớn.",
        },
    ];

    // Hàm tính thuần dùng chung cho cả Utilities & trang Profile sau này
    const calcBiorhythmSnapshot = (birthYear, birthMonth, birthDay, targetDate = new Date()) => {
        const birth = new Date(birthYear, birthMonth - 1, birthDay);
        const target = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
        const daysAlive = Math.floor((target - birth) / 86400000);

        let sumPct = 0;
        const items = BIO_CYCLES.map((c) => {
            const rad = (2 * Math.PI * daysAlive) / c.period;
            const raw = Math.sin(rad);
            const pct = Math.round(raw * 100);
            const isRising = Math.cos(rad) >= 0;
            sumPct += pct;

            let status = "stable";
            let stateText = "Ổn định";
            if (Math.abs(pct) <= 12) {
                status = "critical";
                stateText = "⚠️ Ngày Giao Điểm";
            } else if (pct >= 50) {
                status = "peak";
                stateText = "🌟 Năng lượng đỉnh cao";
            } else if (pct < 0) {
                status = "recharge";
                stateText = "🌙 Pha nạp năng lượng";
            }

            return { ...c, raw, pct, isRising, status, stateText };
        });

        return {
            daysAlive,
            avgPct: Math.round(sumPct / items.length),
            items,
        };
    };

    Hub.calcBiorhythm = calcBiorhythmSnapshot;

    const getBioTargetDate = (offset = 0) => {
        const now = new Date();
        const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return new Date(base.getTime() + offset * 86400000);
    };

    const setBioDayOffset = (nextOffset) => {
        bioDayOffset = Math.max(BIO_MIN_OFFSET, Math.min(BIO_MAX_OFFSET, Number(nextOffset) || 0));
        renderBiorhythm();
    };

    const renderBiorhythm = () => {
        if (!bioBirthPicker) return;
        const { day: bd, month: bm, year: by } = bioBirthPicker.getState();
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const selectedDate = getBioTargetDate(bioDayOffset);
        const selectedLabel = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth() + 1)}/${selectedDate.getFullYear()}`;
        const shortSelectedLabel = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth() + 1)}`;

        const minDateObj = getBioTargetDate(BIO_MIN_OFFSET);
        const maxDateObj = getBioTargetDate(BIO_MAX_OFFSET);
        const minTickStr = `${pad(minDateObj.getDate())}/${pad(minDateObj.getMonth() + 1)} (-15n)`;
        const todayTickStr = `${pad(todayStart.getDate())}/${pad(todayStart.getMonth() + 1)} (Hôm nay)`;
        const maxTickStr = `${pad(maxDateObj.getDate())}/${pad(maxDateObj.getMonth() + 1)} (+15n)`;

        const todaySnap = calcBiorhythmSnapshot(by, bm, bd, todayStart);
        const activeSnap = calcBiorhythmSnapshot(by, bm, bd, selectedDate);

        // Đồng bộ thanh chọn ngày & 3 mốc dưới thanh trượt
        const offsetTag = bioDayOffset > 0 ? `+${bioDayOffset} ngày` : `${bioDayOffset} ngày`;
        setText("bio-day-badge", bioDayOffset === 0 ? `Hôm nay (${selectedLabel})` : `${selectedLabel} (${offsetTag})`);
        setText("bio-tick-min", minTickStr);
        setText("bio-tick-today", todayTickStr);
        setText("bio-tick-max", maxTickStr);

        const sliderEl = document.getElementById("bio-day-slider");
        if (sliderEl && Number(sliderEl.value) !== bioDayOffset) {
            sliderEl.value = String(bioDayOffset);
        }
        const prevBtn = document.getElementById("bio-prev-day");
        const nextBtn = document.getElementById("bio-next-day");
        const todayBtn = document.getElementById("bio-today-btn");
        if (prevBtn) prevBtn.disabled = bioDayOffset <= BIO_MIN_OFFSET;
        if (nextBtn) nextBtn.disabled = bioDayOffset >= BIO_MAX_OFFSET;
        if (todayBtn) todayBtn.classList.toggle("is-active", bioDayOffset === 0);

        // 4 thẻ chỉ số theo ngày đang chọn
        const statsGrid = document.getElementById("bio-stats-grid");
        if (statsGrid) {
            statsGrid.innerHTML = activeSnap.items
                .map((c) => {
                    const barWidth = Math.round(((c.pct + 100) / 200) * 100);
                    const trendLabel = c.isRising ? "↗ Đang tăng" : "↘ Đang giảm";

                    return `
                        <article
                            class="util-bio-stat-card has-bento-tooltip ${c.status === "critical" ? "is-critical" : ""}"
                            data-bio-key="${c.key}"
                            data-bio-pct="${c.pct}"
                            data-bio-date="${bioDayOffset === 0 ? "Hôm nay" : selectedLabel}"
                            role="button"
                            tabindex="0"
                            aria-label="${c.name}: ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}, ${c.stateText}"
                        >
                            <div class="util-bio-stat-card__head">
                                <span>${c.name}</span>
                                <small class="util-bio-stat-card__trend ${c.isRising ? "is-up" : "is-down"}">${trendLabel}</small>
                            </div>
                            <strong class="util-bio-stat-card__val" style="color:${c.color}">
                                ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}
                            </strong>
                            <div class="util-bio-meter" aria-hidden="true">
                                <span class="util-bio-meter__mid"></span>
                                <span class="util-bio-meter__fill" style="width:${barWidth}%;background-color:${c.color}"></span>
                            </div>
                            <span class="util-bio-stat-card__advice">${c.stateText}</span>
                            ${buildBentoTooltipHtml(
                                `${c.name}: ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}`,
                                c.desc,
                                "✦ Bấm để xem khuyến nghị chi tiết",
                            )}
                        </article>
                    `;
                })
                .join("");
        }

        // Biểu đồ SVG cửa sổ 30 ngày quanh Hôm nay (-15n -> 0 -> +15n)
        const svgW = 840;
        const svgH = 290;
        const leftPad = 62;
        const rightPad = 24;
        const topPad = 34;
        const bottomPad = 42;
        const plotW = svgW - leftPad - rightPad;
        const plotH = svgH - topPad - bottomPad;
        const midY = topPad + plotH / 2;
        const quarterH = plotH / 4;
        const mapOffsetToX = (offset) => leftPad + ((offset - BIO_MIN_OFFSET) / BIO_SPAN) * plotW;

        const criticalDaysList = [];
        const peakDaysList = [];

        const pathsHtml = BIO_CYCLES.map((c) => {
            const pts = [];
            for (let d = BIO_MIN_OFFSET; d <= BIO_MAX_OFFSET; d++) {
                const x = mapOffsetToX(d);
                const v = Math.sin((2 * Math.PI * (todaySnap.daysAlive + d)) / c.period);
                const y = midY - v * (plotH / 2);
                pts.push(`${d === BIO_MIN_OFFSET ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);

                if (d >= 0 && d <= BIO_MAX_OFFSET) {
                    const dTarget = getBioTargetDate(d);
                    const dStr = `${pad(dTarget.getDate())}/${pad(dTarget.getMonth() + 1)}`;
                    if (Math.abs(v) < 0.13 && criticalDaysList.length < 6) {
                        criticalDaysList.push({ offset: d, label: dStr, cycle: c.shortName, color: c.color });
                    }
                    if (v > 0.95 && peakDaysList.length < 6) {
                        peakDaysList.push({ offset: d, label: dStr, cycle: c.shortName, color: c.color });
                    }
                }
            }
            return `<path class="util-bio-wave-path" d="${pts.join(" ")}" fill="none" stroke="${c.color}" stroke-width="2.6" stroke-linecap="round" />`;
        }).join("");

        // Mốc ngày trên trục X (-15, -10, -5, 0 [Hôm nay], +5, +10, +15)
        const xTicksHtml = [-15, -10, -5, 0, 5, 10, 15]
            .map((dayIdx) => {
                const x = mapOffsetToX(dayIdx);
                const dTick = getBioTargetDate(dayIdx);
                const label = dayIdx === 0 ? "Hôm nay" : `${pad(dTick.getDate())}/${pad(dTick.getMonth() + 1)}`;
                const isToday = dayIdx === 0;
                return `
                    <line x1="${x.toFixed(1)}" y1="${topPad}" x2="${x.toFixed(1)}" y2="${topPad + plotH}" stroke="var(--border-color)" stroke-opacity="${isToday ? "0.8" : "0.45"}" />
                    <text x="${x.toFixed(1)}" y="${topPad + plotH + 22}" text-anchor="middle" font-size="11" font-weight="${isToday ? "800" : "700"}" fill="${isToday ? "var(--primary-color)" : "var(--text-muted)"}">${label}</text>
                `;
            })
            .join("");

        // Đường kẻ tâm "Hôm nay" ở chính giữa & con trỏ ngày đang chọn
        const todayX = mapOffsetToX(0);
        const cursorX = mapOffsetToX(bioDayOffset);
        const cursorDotsHtml = activeSnap.items
            .map((c) => {
                const cy = midY - c.raw * (plotH / 2);
                return `<circle cx="${cursorX.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.2" fill="${c.color}" stroke="#ffffff" stroke-width="2" />`;
            })
            .join("");

        const cursorTextAnchor = bioDayOffset > 9 ? "end" : bioDayOffset < -9 ? "start" : "middle";
        const cursorTextX = bioDayOffset > 9 ? cursorX - 8 : bioDayOffset < -9 ? cursorX + 8 : cursorX;

        const container = document.getElementById("bio-svg-container");
        if (container) {
            container.innerHTML = `
                <svg id="bio-interactive-svg" class="util-bio-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Biểu đồ Nhịp sinh học 30 ngày quanh hôm nay, bấm để chọn ngày">
                    ${xTicksHtml}
                    <line x1="${leftPad}" y1="${topPad}" x2="${svgW - rightPad}" y2="${topPad}" stroke="var(--border-color)" stroke-dasharray="4 4" />
                    <line x1="${leftPad}" y1="${midY - quarterH}" x2="${svgW - rightPad}" y2="${midY - quarterH}" stroke="var(--border-color)" stroke-dasharray="2 5" stroke-opacity="0.6" />
                    <line x1="${leftPad}" y1="${midY}" x2="${svgW - rightPad}" y2="${midY}" stroke="var(--text-muted)" stroke-width="1.2" />
                    <line x1="${leftPad}" y1="${midY + quarterH}" x2="${svgW - rightPad}" y2="${midY + quarterH}" stroke="var(--border-color)" stroke-dasharray="2 5" stroke-opacity="0.6" />
                    <line x1="${leftPad}" y1="${topPad + plotH}" x2="${svgW - rightPad}" y2="${topPad + plotH}" stroke="var(--border-color)" stroke-dasharray="4 4" />

                    <text x="${leftPad - 10}" y="${topPad + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">+100%</text>
                    <text x="${leftPad - 10}" y="${midY + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">0%</text>
                    <text x="${leftPad - 10}" y="${topPad + plotH + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">-100%</text>

                    ${pathsHtml}

                    ${
                        bioDayOffset !== 0
                            ? `<line x1="${todayX.toFixed(1)}" y1="${topPad}" x2="${todayX.toFixed(1)}" y2="${topPad + plotH}" stroke="var(--primary-color)" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.7" />`
                            : ""
                    }
                    <line x1="${cursorX.toFixed(1)}" y1="${topPad - 10}" x2="${cursorX.toFixed(1)}" y2="${topPad + plotH + 6}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3" />
                    <text x="${cursorTextX.toFixed(1)}" y="${topPad - 12}" text-anchor="${cursorTextAnchor}" font-size="11.5" font-weight="800" fill="#ef4444">
                        ${bioDayOffset === 0 ? `Hôm nay (${shortSelectedLabel})` : `Ngày ${shortSelectedLabel} (${offsetTag})`}
                    </text>
                    ${cursorDotsHtml}
                </svg>
            `;

            const svgEl = document.getElementById("bio-interactive-svg");
            if (svgEl) {
                svgEl.addEventListener("click", (e) => {
                    const rect = svgEl.getBoundingClientRect();
                    if (!rect.width) return;
                    const svgX = ((e.clientX - rect.left) / rect.width) * svgW;
                    const ratio = Math.max(0, Math.min(1, (svgX - leftPad) / plotW));
                    const clickedOffset = Math.round(BIO_MIN_OFFSET + ratio * BIO_SPAN);
                    setBioDayOffset(clickedOffset);
                });
            }
        }

        // Gợi ý Nên làm / Nên tránh cụ thể theo 4 chỉ số của ngày đang chọn
        const highItems = activeSnap.items.filter((i) => i.pct >= 35).sort((a, b) => b.pct - a.pct);
        const cautionItems = activeSnap.items.filter((i) => i.status === "critical" || i.pct <= -35);

        const shouldDoText = highItems.length
            ? highItems
                  .slice(0, 2)
                  .map((i) => `<strong>${i.shortName} (+${i.pct}%):</strong> ${i.highTip}`)
                  .join(" ")
            : "Năng lượng các chu kỳ đang ở mức cân bằng nhẹ. Thích hợp duy trì tiến độ công việc đều đặn và củng cố kế hoạch hiện có.";

        const shouldAvoidText = cautionItems.length
            ? cautionItems
                  .slice(0, 2)
                  .map(
                      (i) => `<strong>${i.shortName} (${i.pct > 0 ? `+${i.pct}%` : `${i.pct}%`}):</strong> ${i.lowTip}`,
                  )
                  .join(" ")
            : "Không có chu kỳ nào chạm vùng cảnh báo sâu. Giữ nhịp sinh hoạt điều độ để bảo toàn phong độ.";

        const renderJumpChips = (list, type) => {
            if (!list.length) return `<span class="util-bio-jump-empty">Không có trong 15 ngày tới</span>`;
            return list
                .map(
                    (item) => `
                        <button
                            type="button"
                            class="util-bio-jump-chip util-bio-jump-chip--${type} ${item.offset === bioDayOffset ? "is-active" : ""}"
                            data-bio-jump-offset="${item.offset}"
                            title="Bấm để xem chi tiết ngày ${item.label}"
                        >
                            <strong>${item.label}</strong>
                            <span>${item.cycle}</span>
                        </button>
                    `,
                )
                .join("");
        };

        const insightsEl = document.getElementById("bio-insights-grid");
        if (insightsEl) {
            insightsEl.innerHTML = `
                <article class="util-bento-item is-current-highlight">
                    <div class="util-bento-item__top">
                        <span class="util-bento-item__icon-box"><img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" /></span>
                        <span class="util-bento-item__badge">
                            ${bioDayOffset === 0 ? "Khuyến Nghị Hôm Nay" : `Khuyến Nghị Ngày ${shortSelectedLabel}`}
                        </span>
                    </div>
                    <div class="util-bento-item__body">
                        <strong class="util-bento-item__title">
                            Năng Lượng Trung Bình: ${activeSnap.avgPct > 0 ? `+${activeSnap.avgPct}%` : `${activeSnap.avgPct}%`}
                        </strong>
                        <span class="util-bento-item__sub">
                            Tổng thời gian sống: ${activeSnap.daysAlive.toLocaleString("vi-VN")} ngày
                        </span>
                    </div>
                    <div class="util-bio-advice-list">
                        <p class="util-bento-item__desc">✅ <strong>Nên ưu tiên:</strong> ${shouldDoText}</p>
                        <p class="util-bento-item__desc">⚠️ <strong>Cần lưu ý:</strong> ${shouldAvoidText}</p>
                    </div>
                </article>

                <article class="util-bento-item">
                    <div class="util-bento-item__top">
                        <span class="util-bento-item__icon-box"><img src="./assets/icons/calendarCheck.svg" alt="" aria-hidden="true" /></span>
                        <span class="util-bento-item__badge">Mốc Quan Trọng 15 Ngày Tới</span>
                    </div>
                    <div class="util-bento-item__body">
                        <strong class="util-bento-item__title">Bấm vào mốc ngày để soi trực tiếp trên biểu đồ</strong>
                        <span class="util-bento-item__sub">Lọc nhanh ngày chạm Đỉnh Cao (+100%) và Ngày Giao Điểm (0%)</span>
                    </div>
                    <div class="util-bio-jumps">
                        <div class="util-bio-jumps__group">
                            <span class="util-bio-jumps__label">🌟 Ngày Đỉnh Cao (+95% trở lên):</span>
                            <div class="util-bio-jumps__chips">${renderJumpChips(peakDaysList, "peak")}</div>
                        </div>
                        <div class="util-bio-jumps__group">
                            <span class="util-bio-jumps__label">⚠️ Ngày Giao Điểm (Cắt trục 0%):</span>
                            <div class="util-bio-jumps__chips">${renderJumpChips(criticalDaysList, "critical")}</div>
                        </div>
                    </div>
                </article>
            `;
        }
    };

    // ==================== MỤC 10: TỪ ĐIỂN CỔ HỌC (ĐỦ 25 MỤC + LỌC NHÓM TRỰC QUAN) ====================
    let fsFilterKey = "fs-all";

    const FS_GROUP_META = {
        "fs-napam": { label: "Nạp Âm Ngũ Hành", code: "napam" },
        "fs-lucdieu": { label: "Khổng Minh Lục Diệu", code: "lucdieu" },
        "fs-bagua": { label: "Bát Quái Hậu Thiên", code: "bagua" },
    };

    const FENGSHUI_DICT = [
        [
            "Hải Trung Kim",
            "Giáp Tý, Ất Sửu",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng dưới biển — Nội lực tiềm ẩn, sâu sắc, điềm tĩnh và bền bỉ.",
            "Thổ sinh Kim, Kim sinh Thủy. Hợp màu trắng, bạc, vàng ánh kim; phương vị Chính Tây, Tây Bắc.",
        ],
        [
            "Lư Trung Hỏa",
            "Bính Dần, Đinh Mão",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa trong lò — Nhiệt huyết được tôi luyện, ấm áp và kiên định.",
            "Mộc sinh Hỏa, Hỏa sinh Thổ. Hợp màu đỏ chu sa, cam ấm, tím; phương vị Chính Nam.",
        ],
        [
            "Đại Lâm Mộc",
            "Mậu Thìn, Kỷ Tỵ",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ rừng già — Vững chãi, che chở, nhân hậu và giàu sức sống.",
            "Thủy sinh Mộc, Mộc sinh Hỏa. Hợp màu xanh lục bảo, xanh lá; phương vị Chính Đông, Đông Nam.",
        ],
        [
            "Lộ Bàng Thổ",
            "Canh Ngọ, Tân Mùi",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất ven đường — Bằng phẳng, gắn kết giao thương và thực tế.",
            "Hỏa sinh Thổ, Thổ sinh Kim. Hợp màu vàng đất, nâu trầm; phương vị Trung Cung, Đông Bắc, Tây Nam.",
        ],
        [
            "Kiếm Phong Kim",
            "Nhâm Thân, Quý Dậu",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng mũi kiếm — Sắc bén, quyết đoán, bản lĩnh và mạnh mẽ.",
            "Hợp mệnh Thủy, Thổ, Kim. Rất tốt cho các ngành kỹ thuật, tài chính, công nghệ và quản trị.",
        ],
        [
            "Giản Hạ Thủy",
            "Bính Tý, Đinh Sửu",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước dưới khe — Dòng chảy ngầm tĩnh lặng, tinh tế và linh hoạt.",
            "Kim sinh Thủy, Thủy sinh Mộc. Hợp màu xanh đại dương, đen; phương vị Chính Bắc.",
        ],
        [
            "Tuyền Trung Thủy",
            "Giáp Thân, Ất Dậu",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước trong suối — Nguồn nước mát lành, trí tuệ và dồi dào.",
            "Hợp mệnh Mộc, Kim, Thủy. Thuận lợi cho nghiên cứu, học thuật, ngoại giao và thương mại.",
        ],
        [
            "Tùng Bách Mộc",
            "Canh Dần, Tân Mão",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ tùng bách — Bất khuất trước gió sương, trường thọ và chính trực.",
            "Hợp mệnh Hỏa, Thủy, Mộc. Đại diện cho ý chí kiên cường và uy tín bền vững.",
        ],
        [
            "Trường Lưu Thủy",
            "Nhâm Thìn, Quý Tỵ",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước chảy dài — Kiên trì, vươn xa biển lớn và không ngừng vận động.",
            "Hợp mệnh Mộc, Kim, Thủy. Tốt cho mở rộng quy mô, đầu tư dài hạn và logistics.",
        ],
        [
            "Bình Địa Mộc",
            "Mậu Tuất, Kỷ Hợi",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Cây đất bằng — Ôn hòa, phát triển thuận lợi và dễ kết giao.",
            "Hợp mệnh Hỏa, Thủy, Mộc. Thuận lợi cho hợp tác đội nhóm, kiến trúc, giáo dục.",
        ],
        [
            "Thiên Hà Thủy",
            "Bính Ngọ, Đinh Mùi",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước mưa trên trời — Thanh khiết, rộng lớn và nuôi dưỡng vạn vật.",
            "Hợp mệnh Mộc, Kim, Thủy. Mang lại phúc khí, sự hài hòa và tầm nhìn rộng mở.",
        ],
        [
            "Cung Đại An",
            "Khổng Minh Lục Diệu • Đại Cát",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-daian.svg",
            true,
            "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên ổn.",
            "Rất hợp để khởi sự việc quan trọng, ký kết hợp đồng, xuất hành hoặc cầu bình an.",
        ],
        [
            "Cung Lưu Niên",
            "Khổng Minh Lục Diệu • Thận Trọng",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-luunien.svg",
            true,
            "Mưu sự dễ chậm trễ, cầu lộc chưa thông; cần đề phòng khẩu thiệt.",
            "Nên ưu tiên xử lý việc tồn đọng, rà soát kỹ hồ sơ pháp lý và tránh vội vàng.",
        ],
        [
            "Cung Tốc Hỷ",
            "Khổng Minh Lục Diệu • Cát Tinh",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-tochy.svg",
            true,
            "Tin vui đến nhanh, mưu sự đại cát, thuận lợi cho gặp gỡ, ký kết.",
            "Thời điểm vàng để thương thảo, khai trương, ra mắt sản phẩm và kết nối quý nhân.",
        ],
        [
            "Cung Xích Khẩu",
            "Khổng Minh Lục Diệu • Khẩu Thiệt",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-xichkhau.svg",
            true,
            "Dễ xảy ra bất đồng lời ăn tiếng nói; nên cẩn trọng hợp đồng.",
            "Giữ thái độ hòa nhã trong giao tiếp, hạn chế tranh luận gay gắt.",
        ],
        [
            "Cung Tiểu Cát",
            "Khổng Minh Lục Diệu • Quý Nhân",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-tieucat.svg",
            true,
            "Cát lành, hòa hợp, mưu sự suôn sẻ và rất dễ gặp người giúp đỡ.",
            "Thuận lợi cho giao dịch tài chính, mở hàng, cầu tài lộc và vun đắp đối tác.",
        ],
        [
            "Cung Không Vong",
            "Khổng Minh Lục Diệu • Tránh Việc Lớn",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-khongvong.svg",
            true,
            "Cầu tài chưa lợi; mưu sự lớn dễ hao tổn công sức.",
            "Thích hợp nghỉ ngơi, học tập, lập kế hoạch nội bộ hoặc làm việc thiện nguyện.",
        ],
        [
            "Quẻ Càn",
            "Bát Quái • Hướng Tây Bắc (Hành Kim)",
            "fs-bagua",
            "./assets/icons/zodiac/dog.svg",
            true,
            "Tượng trưng cho Trời lớn, cương kiện, uy quyền, người đứng đầu và sự chính trực.",
            "Phương vị Tây Bắc (Hành Kim). Hợp cầu công danh, lãnh đạo và hoạch định chiến lược.",
        ],
        [
            "Quẻ Khảm",
            "Bát Quái • Hướng Chính Bắc (Hành Thủy)",
            "fs-bagua",
            "./assets/icons/zodiac/mouse.svg",
            true,
            "Tượng trưng cho Nước sâu, trí tuệ uyên bác, sự linh hoạt vượt qua hiểm trở.",
            "Phương vị Chính Bắc (Hành Thủy). Hợp nghiên cứu, học thuật, giao thương và tĩnh tâm.",
        ],
        [
            "Quẻ Cấn",
            "Bát Quái • Hướng Đông Bắc (Hành Thổ)",
            "fs-bagua",
            "./assets/icons/zodiac/tiger.svg",
            true,
            "Tượng trưng cho Núi cao vững chãi, sự tĩnh tâm và tích lũy nội lực.",
            "Phương vị Đông Bắc (Hành Thổ). Hợp tu dưỡng, củng cố nền tảng và bảo toàn tài sản.",
        ],
        [
            "Quẻ Chấn",
            "Bát Quái • Hướng Chính Đông (Hành Mộc)",
            "fs-bagua",
            "./assets/icons/zodiac/cat.svg",
            true,
            "Tượng trưng cho Sấm động mùa xuân, sinh khí bừng tỉnh và khởi đầu mới.",
            "Phương vị Chính Đông (Hành Mộc). Đại lợi cho xuất hành buổi sớm, khởi nghiệp.",
        ],
        [
            "Quẻ Tốn",
            "Bát Quái • Hướng Đông Nam (Hành Mộc)",
            "fs-bagua",
            "./assets/icons/zodiac/dragon.svg",
            true,
            "Tượng trưng cho Gió thuận hiền hòa, giao thương hanh thông và cung Tài Lộc.",
            "Phương vị Đông Nam (Hành Mộc). Rất tốt cho đàm phán, truyền thông và cầu tài.",
        ],
        [
            "Quẻ Ly",
            "Bát Quái • Hướng Chính Nam (Hành Hỏa)",
            "fs-bagua",
            "./assets/icons/zodiac/horse.svg",
            true,
            "Tượng trưng cho Lửa sáng, Mặt trời rực rỡ, văn minh, danh vọng và nhiệt huyết.",
            "Phương vị Chính Nam (Hành Hỏa). Hợp quảng bá thương hiệu, nghệ thuật và tỏa sáng.",
        ],
        [
            "Quẻ Khôn",
            "Bát Quái • Hướng Tây Nam (Hành Thổ)",
            "fs-bagua",
            "./assets/icons/zodiac/goat.svg",
            true,
            "Tượng trưng cho Đất mẹ bao dung, sự nhu thuận và hậu thuẫn vững chắc.",
            "Phương vị Tây Nam (Hành Thổ). Rất tốt cho bất động sản, nhân sự và gia đạo.",
        ],
        [
            "Quẻ Đoài",
            "Bát Quái • Hướng Chính Tây (Hành Kim)",
            "fs-bagua",
            "./assets/icons/zodiac/rooster.svg",
            true,
            "Tượng trưng cho Đầm nước, niềm vui, tài thuyết trình và ngoại giao hài hòa.",
            "Phương vị Chính Tây (Hành Kim). Hợp ngoại giao, thuyết trình và kết nối khách hàng.",
        ],
    ];

    const syncFsFilterChips = () => {
        document.querySelectorAll("#fs-filter-chips [data-fs-filter]").forEach((btn) => {
            const isMatch = btn.dataset.fsFilter === fsFilterKey;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const renderFengShuiDict = (highlightSlug = "") => {
        const grid = document.getElementById("fs-dict-grid");
        const q = (document.getElementById("fs-search-input")?.value || "").trim().toLowerCase();
        if (!grid) return;

        syncFsFilterChips();

        const items = FENGSHUI_DICT.filter(([title, sub, group, , , desc, advice]) => {
            if (fsFilterKey !== "fs-all" && group !== fsFilterKey) return false;
            if (q) return `${title} ${sub} ${desc} ${advice}`.toLowerCase().includes(q);
            return true;
        });

        setText("fs-count-badge", `${items.length} mục`);

        if (!items.length) {
            grid.innerHTML = `
                <div class="util-fs-empty">
                    <p>Không tìm thấy thuật ngữ phù hợp với từ khóa hiện tại.</p>
                    <button type="button" class="util-fs-chip is-active" id="fs-reset-btn">
                        Hiển thị lại toàn bộ 25 mục
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = items
            .map(([title, sub, group, icon, isFiltered, desc, advice]) => {
                const slug = toSlug(title);
                const isSel = highlightSlug && (slug.includes(highlightSlug) || highlightSlug.includes(slug));
                const idx = FENGSHUI_DICT.findIndex((x) => x[0] === title);
                const groupMeta = FS_GROUP_META[group] || { label: "Cổ Học Tinh Hoa", code: "other" };

                return `
                    <article
                        class="util-bento-item ${isSel ? "is-current-highlight" : ""} has-bento-tooltip"
                        data-fs-idx="${idx}"
                        data-fs-group="${groupMeta.code}"
                        role="button"
                        tabindex="0"
                        aria-label="${title}, ${sub}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            <img src="${icon}" alt="" class="util-bento-item__watermark" />
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box ${isFiltered ? "util-bento-item__icon-box--filtered" : ""}">
                                <img src="${icon}" alt="" aria-hidden="true" />
                            </span>
                            <span class="util-bento-item__badge util-fs-badge--${groupMeta.code}">
                                ${groupMeta.label}
                            </span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">${title}</strong>
                            <span class="util-bento-item__sub">${sub}</span>
                        </div>
                        <p class="util-bento-item__desc">${desc}</p>
                        <footer class="util-bento-item__foot">
                            <span>Xem luận giải ứng dụng</span>
                            <span aria-hidden="true">&#8594;</span>
                        </footer>
                        ${buildBentoTooltipHtml(title, `${desc} ${advice}`, `✦ Bấm để mở thẻ giải nghĩa ${title}`)}
                    </article>
                `;
            })
            .join("");
    };

    // Đồng bộ bộ lọc Từ điển khi đổi Route hoặc nhận deep-link ?napam= / ?lucdieu= / ?bagua=
    Hub.onRouteChange(({ cat, sub, highlight }) => {
        if (cat !== "fengshui") return;
        fsFilterKey = sub || "fs-all";
        renderFengShuiDict(highlight || "");
    });

    // Ủy quyền Modal cho Mục 5, 9 (Liquid Capsule + ECG), 10
    Hub.registerModalHandler((e) => {
        const hiCard = e.target.closest("[data-hi-idx]");
        if (hiCard) {
            const item = currentHiFilteredList[Number(hiCard.dataset.hiIdx)];
            if (!item) return true;
            const rawSlug = String(item.image_slug || item.slug || "").trim();
            const cleanFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
            const cleanSlug = rawSlug
                .split("/")
                .pop()
                .replace(/\.(jpg|jpeg|png|webp)$/i, "");
            const typeFolder = String(item.category_id || "")
                .toLowerCase()
                .includes("event")
                ? "events"
                : "figures";
            const coverUrl = `./assets/images/calendar-covers/thang-${hiMonth}/${cleanSlug}.jpg`;
            const slide2 = `./assets/images/${typeFolder}/${cleanFolder}/${cleanFolder}.webp`;
            const slide3 = `./assets/images/${typeFolder}/${cleanFolder}/2.webp`;
            const detailHref = `./detail.html?type=${typeFolder}&folder=${cleanFolder}&slug=${rawSlug}&month=${hiMonth}`;

            openUtilModal({
                category: `Ngày Này Năm Xưa • ${item.ngay_hien_thi || `Tháng ${hiMonth}`}`,
                title: item.ten || "Nhân vật & Sự kiện lịch sử",
                visualHtml: `<img src="./assets/icons/calendarDay.svg" alt="" /><strong>${item.ngay_hien_thi || `Tháng ${hiMonth}`}</strong>`,
                isFilteredVisual: true,
                pills: [
                    item.ngay_hien_thi || `Tháng ${hiMonth}`,
                    typeFolder === "events" ? "Sự kiện lịch sử" : "Danh nhân lịch sử",
                ],
                box1Title: "Tiểu sử & Bối cảnh lịch sử",
                desc: item.mo_ta || item.noi_dung || item.hien_thi_nhan_dip || "",
                box2Title: "Danh ngôn & Dấu ấn thời đại",
                advice: item.danh_ngon || item.quote || item.hien_thi_nhan_dip || "",
                actionHref: detailHref,
                actionLabel: "Đọc bài phân tích toàn văn (Mở trang mới) ↗",
                actionTarget: "_blank",
                mediaSlides: [coverUrl, slide2, slide3],
                videoUrl: item.video_url || "",
            });
            return true;
        }

        const bioCard = e.target.closest("[data-bio-key]");
        if (bioCard) {
            const pct = Number(bioCard.dataset.bioPct || 0);
            const dateLabel = bioCard.dataset.bioDate || "Hôm nay";
            const key = bioCard.dataset.bioKey || "phys";
            const cycleObj = BIO_CYCLES.find((c) => c.key === key);
            const title = cycleObj?.name || "Nhịp sinh học";
            const accent = cycleObj?.color || "#2563eb";
            const fillPct = Math.max(14, Math.min(88, Math.round(((pct + 100) / 200) * 74 + 14)));
            const phaseShort = Math.abs(pct) <= 12 ? "Ngày Giao Điểm" : pct > 0 ? "Pha Dương" : "Pha Âm";

            const bioIconSvg = {
                phys: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>`,
                emo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-6.8-4.4-9-8.7C1.4 8.4 3.6 4.8 7.1 4.8c2 0 3.7 1.1 4.9 2.6 1.2-1.5 2.9-2.6 4.9-2.6 3.5 0 5.7 3.6 4.1 7-2.2 4.3-9 8.7-9 8.7z" /></svg>`,
                intel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 2a7 7 0 0 0-4 12.7V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.3A7 7 0 0 0 12 2z" /></svg>`,
                intuit: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" /><circle cx="12" cy="12" r="2.8" /></svg>`,
            };

            openUtilModal({
                category: `Nhịp Sinh Học Biorhythm • ${dateLabel}`,
                title: `${title}: ${pct > 0 ? `+${pct}%` : `${pct}%`}`,
                visualHtml: `
                    <div class="util-bio-capsule" style="--bio-color:${accent};--bio-fill:${fillPct}%">
                        <div class="util-bio-liquid" aria-hidden="true">
                            <div class="util-bio-liquid__layer util-bio-liquid__layer--back">
                                <svg class="util-bio-liquid__wave" viewBox="0 0 240 24" preserveAspectRatio="none">
                                    <path d="M0 12 Q30 0 60 12 T120 12 T180 12 T240 12 L240 24 L0 24 Z" />
                                </svg>
                                <div class="util-bio-liquid__body"></div>
                            </div>
                            <div class="util-bio-liquid__layer util-bio-liquid__layer--front">
                                <svg class="util-bio-liquid__wave" viewBox="0 0 240 24" preserveAspectRatio="none">
                                    <path d="M0 12 Q30 2 60 12 T120 12 T180 12 T240 12 L240 24 L0 24 Z" />
                                </svg>
                                <div class="util-bio-liquid__body"></div>
                            </div>
                        </div>

                        <div class="util-bio-capsule__content">
                            <div class="util-bio-emblem" aria-hidden="true">
                                ${bioIconSvg[key] || bioIconSvg.phys}
                            </div>

                            <div class="util-bio-capsule__metric">
                                <strong class="util-bio-capsule__val">${pct > 0 ? `+${pct}%` : `${pct}%`}</strong>
                                <span class="util-bio-capsule__phase">${phaseShort}</span>
                            </div>

                            <span class="util-bio-capsule__date">${dateLabel}</span>

                            <div class="util-bio-ecg" aria-hidden="true">
                                <svg viewBox="0 0 180 36" preserveAspectRatio="none">
                                    <path
                                        class="util-bio-ecg__track"
                                        d="M0 20 L38 20 L46 15 L54 20 L62 20 L67 26 L74 4 L82 32 L89 16 L95 20 L108 20 L116 14 L125 20 L180 20"
                                    />
                                    <path
                                        class="util-bio-ecg__pulse"
                                        pathLength="100"
                                        d="M0 20 L38 20 L46 15 L54 20 L62 20 L67 26 L74 4 L82 32 L89 16 L95 20 L108 20 L116 14 L125 20 L180 20"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                `,
                pills: [title, pct >= 0 ? "Pha Dương (Phát tiết)" : "Pha Âm (Tích lũy)"],
                desc: cycleObj?.desc || "",
                advice:
                    Math.abs(pct) <= 12
                        ? "Chỉ số này đang đi qua vùng Giao Điểm (0%). Bạn nên làm việc điều độ, tránh căng thẳng và nghỉ ngơi sớm."
                        : pct > 0
                          ? cycleObj?.highTip ||
                            "Chỉ số đang ở nửa chu kỳ cao. Hãy tận dụng nguồn năng lượng này cho các hoạt động trọng tâm."
                          : cycleObj?.lowTip ||
                            "Chỉ số đang ở pha nạp lại năng lượng. Thích hợp duy trì nhịp độ ổn định và bồi dưỡng sức khỏe.",
                actionHref: "./day.html",
                actionLabel: "Xem thêm Giờ Hoàng Đạo hôm nay",
            });
            return true;
        }

        const fsCard = e.target.closest("[data-fs-idx]");
        if (fsCard) {
            const item = FENGSHUI_DICT[Number(fsCard.dataset.fsIdx)];
            if (!item) return true;
            const [title, sub, group, icon, isFiltered, desc, advice] = item;
            const groupMeta = FS_GROUP_META[group] || { label: "Cổ Học Tinh Hoa" };
            openUtilModal({
                category: `Từ Điển Bách Khoa Phong Thủy • ${groupMeta.label}`,
                title,
                visualHtml: `<img src="${icon}" alt="" /><strong>${sub.split("•")[0].trim()}</strong>`,
                isFilteredVisual: Boolean(isFiltered),
                pills: [sub, groupMeta.label],
                desc,
                advice,
                actionHref: "./bazi.html",
                actionLabel: "Phân tích chuyên sâu trên Bàn Bát Tự",
            });
            return true;
        }

        return false;
    });

    Hub.registerModule(() => {
        bioBirthPicker = createBentoDatePicker("bio-birth-pickers", { day: 13, month: 1, year: 1987 }, renderBiorhythm);

        renderHistoryMonthPicker();
        fetchAndRenderHistory();
        renderBiorhythm();
        renderFengShuiDict();

        // Sự kiện Mục 5: Ngày Này Năm Xưa
        document.getElementById("hi-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-month]");
            if (!btn) return;
            e.stopPropagation();
            hiMonth = Number(btn.dataset.hiMonth);
            hiPage = 1;
            document.getElementById("hi-month-dropdown")?.removeAttribute("open");
            renderHistoryMonthPicker();
            fetchAndRenderHistory();
        });

        document.getElementById("hi-scope-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-scope]");
            if (!btn) return;
            hiScope = btn.dataset.hiScope;
            hiPage = 1;
            document.querySelectorAll("[data-hi-scope]").forEach((b) => b.classList.toggle("is-active", b === btn));
            fetchAndRenderHistory();
        });

        document.getElementById("hi-pagination")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-page]");
            if (!btn) return;
            hiPage = Number(btn.dataset.hiPage);
            fetchAndRenderHistory();
        });

        // Sự kiện Mục 9: Nhịp Sinh Học (Slider -15..+15, nút lùi/tiến, Hôm nay, chip nhảy ngày)
        document.getElementById("bio-day-slider")?.addEventListener("input", (e) => {
            setBioDayOffset(Number(e.target.value));
        });
        document.getElementById("bio-prev-day")?.addEventListener("click", () => setBioDayOffset(bioDayOffset - 1));
        document.getElementById("bio-next-day")?.addEventListener("click", () => setBioDayOffset(bioDayOffset + 1));
        document.getElementById("bio-today-btn")?.addEventListener("click", () => setBioDayOffset(0));
        document.getElementById("bio-tick-today")?.addEventListener("click", () => setBioDayOffset(0));

        document.getElementById("bio-insights-grid")?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-bio-jump-offset]");
            if (!chip) return;
            setBioDayOffset(Number(chip.dataset.bioJumpOffset));
        });

        // Sự kiện Mục 10: Từ điển Cổ học (Tìm kiếm, Chip lọc nhóm, Nút reset)
        document.getElementById("fs-search-input")?.addEventListener("input", () => renderFengShuiDict());

        document.getElementById("fs-filter-chips")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-fs-filter]");
            if (!btn) return;
            fsFilterKey = btn.dataset.fsFilter || "fs-all";
            renderFengShuiDict();
        });

        document.getElementById("fs-dict-grid")?.addEventListener("click", (e) => {
            if (!e.target.closest("#fs-reset-btn")) return;
            const input = document.getElementById("fs-search-input");
            if (input) input.value = "";
            fsFilterKey = "fs-all";
            renderFengShuiDict();
        });
    });
})();
```
