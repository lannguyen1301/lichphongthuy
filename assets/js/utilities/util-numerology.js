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
