### util-divination.js

```js
// assets/js/utilities/util-divination.js
// Chuyên trách duy nhất Mục 6: 12 Cung Hoàng Đạo (Horoscope SVG 128x128 + Custom Bento Picker)
// Kinh Dịch & Tarot đã tách độc lập sang util-iching.js và util-tarot.js
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { HOROSCOPE_ICON_DIR, pad, setText, setHtml, buildBentoTooltipHtml, fetchJsonSafe, openUtilModal } = Hub;

    const HS_ELEMENT_VI = {
        fire: "Nguyên tố Lửa",
        earth: "Nguyên tố Đất",
        air: "Nguyên tố Khí",
        water: "Nguyên tố Nước",
    };

    const getDailyHoroscopeMessage = (sign, date = new Date()) => {
        if (!Array.isArray(sign.daily) || !sign.daily.length) {
            return typeof sign.daily === "string" ? sign.daily : "";
        }
        const dayIndex = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
        return sign.daily[(dayIndex + (Number(sign.id) || 0)) % sign.daily.length];
    };

    const normalizeHoroscopeSign = (raw) => {
        if (!raw || typeof raw !== "object") return raw;

        const viName = typeof raw.name === "string" ? raw.name : raw.name?.vi || raw.name?.en || "";
        const enName = typeof raw.name === "object" ? raw.name?.en || "" : "";
        const fullName = enName && !viName.includes(enName) ? `${viName} (${enName})` : viName;
        const shortName = typeof raw.name === "string" ? raw.name.split("(")[0].trim() : viName;

        const shortElem =
            HS_ELEMENT_VI[raw.element] || (typeof raw.element === "string" ? raw.element.split("•")[0].trim() : "");
        const planetVi =
            typeof raw.ruling_planet === "object"
                ? raw.ruling_planet?.vi || raw.ruling_planet?.en || ""
                : raw.ruling_planet || "";
        const fullElem = planetVi ? `${shortElem} • ${planetVi} chủ quản` : raw.element || shortElem;

        const dailyToday = getDailyHoroscopeMessage(raw);
        const luckyNumbers = Array.isArray(raw.lucky?.numbers) ? raw.lucky.numbers.join(", ") : "";
        const luckyColors = Array.isArray(raw.lucky?.colors) ? raw.lucky.colors.join(", ") : "";
        const luckyParts = [];
        if (luckyNumbers) luckyParts.push(`Số may mắn: ${luckyNumbers}`);
        if (luckyColors) luckyParts.push(`Màu hợp: ${luckyColors}`);

        return {
            ...raw,
            key: raw.key || raw.slug,
            name: fullName,
            shortName,
            dates: raw.date_range?.label || raw.dates || "",
            elementKey: raw.elementKey || raw.element,
            element: fullElem,
            shortElement: shortElem,
            daily: dailyToday,
            dailyList: Array.isArray(raw.daily) ? raw.daily : [dailyToday].filter(Boolean),
            luckySummary: luckyParts.join(" • "),
        };
    };

    let HOROSCOPE_SIGNS = [
        normalizeHoroscopeSign({
            id: 10,
            slug: "capricorn",
            name: { en: "Capricorn", vi: "Ma Kết" },
            mascot: "Dê Biển Đuôi Cá",
            element: "earth",
            ruling_planet: { en: "Saturn", vi: "Sao Thổ" },
            date_range: { label: "22/12 – 19/01" },
            traits: "Có trách nhiệm, kỷ luật, thực tế và giàu tham vọng. Ma Kết luôn kiên trì đạt mục tiêu dài hạn.",
            lucky: { numbers: [4, 8], colors: ["Nâu trầm", "Xanh đen"] },
            daily: ["Hôm nay năng lượng nguyên tố Đất giúp Ma Kết xử lý công việc và tài chính cực kỳ sáng suốt."],
        }),
    ];

    let hsDay = 13;
    let hsMonth = 1;

    const buildHoroscopeImgHtml = (signKey, extraClass = "") => `
        <img
            src="${HOROSCOPE_ICON_DIR}/${signKey}.svg"
            alt=""
            width="128"
            height="128"
            loading="lazy"
            decoding="async"
            ${extraClass ? `class="${extraClass}"` : ""}
        />
    `;

    const getSignByMonthDay = (m, d) => {
        const code = m * 100 + d;
        const findByKey = (k) => HOROSCOPE_SIGNS.find((s) => s.key === k) || HOROSCOPE_SIGNS[0];
        if (code >= 1222 || code <= 119) return findByKey("capricorn");
        if (code <= 218) return findByKey("aquarius");
        if (code <= 320) return findByKey("pisces");
        if (code <= 419) return findByKey("aries");
        if (code <= 520) return findByKey("taurus");
        if (code <= 621) return findByKey("gemini");
        if (code <= 722) return findByKey("cancer");
        if (code <= 822) return findByKey("leo");
        if (code <= 922) return findByKey("virgo");
        if (code <= 1023) return findByKey("libra");
        if (code <= 1121) return findByKey("scorpio");
        return findByKey("sagittarius");
    };

    const renderHsPickers = () => {
        setText("hs-day-text", `Ngày ${pad(hsDay)}`);
        setText("hs-month-text", `Tháng ${pad(hsMonth)}`);

        const dList = document.getElementById("hs-day-list");
        if (dList) {
            let html = "";
            for (let d = 1; d <= 31; d++) {
                const isSel = d === hsDay;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-hs-day="${d}">${pad(d)}</button></li>`;
            }
            dList.innerHTML = html;
        }

        const mList = document.getElementById("hs-month-list");
        if (mList) {
            let html = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === hsMonth;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-hs-month="${m}">Tháng ${pad(m)}</button></li>`;
            }
            mList.innerHTML = html;
        }
    };

    const renderHoroscopeSign = (sign) => {
        const targetSign = sign || HOROSCOPE_SIGNS[0];
        if (!targetSign) return;

        const dailyWithLucky = targetSign.luckySummary
            ? `${targetSign.daily} (${targetSign.luckySummary}).`
            : targetSign.daily;

        setHtml("hs-sign-symbol", buildHoroscopeImgHtml(targetSign.key));
        setHtml("hs-hero-watermark", buildHoroscopeImgHtml(targetSign.key, "util-horoscope-hero__watermark"));
        setText("hs-sign-dates", targetSign.dates);
        setText("hs-sign-element", `${targetSign.element} • Linh vật: ${targetSign.mascot}`);
        setText("hs-sign-name", targetSign.name);
        setText("hs-sign-traits", targetSign.traits);
        setHtml("hs-sign-daily", `<strong>Luận giải năng lượng hôm nay:</strong> ${dailyWithLucky}`);

        const grid = document.getElementById("hs-signs-grid");
        if (grid) {
            grid.innerHTML = HOROSCOPE_SIGNS.map((s) => {
                const isSel = s.key === targetSign.key;
                const shortName = s.shortName || (typeof s.name === "string" ? s.name.split("(")[0].trim() : "");
                const shortElem =
                    s.shortElement || (typeof s.element === "string" ? s.element.split("•")[0].trim() : "");

                return `
                    <article
                        class="util-bento-item ${isSel ? "is-current-highlight" : ""} has-bento-tooltip"
                        data-sign-key="${s.key}"
                        role="button"
                        tabindex="0"
                        aria-pressed="${isSel}"
                        aria-label="${s.name}, ${s.dates}, ${shortElem}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            ${buildHoroscopeImgHtml(s.key, "util-bento-item__watermark")}
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered" aria-hidden="true">
                                ${buildHoroscopeImgHtml(s.key)}
                            </span>
                            <span class="util-bento-item__badge">${s.dates}</span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">${shortName}</strong>
                            <span class="util-bento-item__sub">${s.mascot}</span>
                        </div>
                        <p class="util-bento-item__desc">${s.traits}</p>
                        <footer class="util-bento-item__foot">
                            <span>${shortElem}</span>
                            <span aria-hidden="true">&#8594;</span>
                        </footer>
                        ${buildBentoTooltipHtml(s.name, `${s.element}. ${s.daily}`, `✦ Bấm để mở luận giải ${s.name}`)}
                    </article>
                `;
            }).join("");
        }
    };

    // ==================== ỦY QUYỀN CLICK MODAL 12 CUNG HOÀNG ĐẠO ====================
    Hub.registerModalHandler((e) => {
        const signCard = e.target.closest("[data-sign-key]");
        if (!signCard) return false;

        const found = HOROSCOPE_SIGNS.find((s) => s.key === signCard.dataset.signKey);
        if (!found) return true;

        renderHoroscopeSign(found);

        const adviceText = found.luckySummary ? `${found.daily} (${found.luckySummary}).` : found.daily;
        openUtilModal({
            category: "Chiêm Tinh Học Horoscope",
            title: `${found.name} • ${found.mascot}`,
            visualHtml: `${buildHoroscopeImgHtml(found.key)}<strong>${found.dates}</strong>`,
            isFilteredVisual: true,
            pills: [found.dates, found.element, found.mascot],
            box1Title: "Đặc trưng tính cách & Bản mệnh",
            desc: found.traits,
            box2Title: "Thông điệp năng lượng trong ngày",
            advice: adviceText,
            actionHref: "./bazi.html",
            actionLabel: "Đối chiếu thêm Lá Số Bát Tự Phương Đông",
        });
        return true;
    });

    // ==================== KHỞI TẠO MODULE HOROSCOPE ====================
    Hub.registerModule(() => {
        renderHsPickers();
        renderHoroscopeSign(HOROSCOPE_SIGNS[0]);

        fetchJsonSafe("./api/horoscope.json", HOROSCOPE_SIGNS).then((horoscopeData) => {
            if (!Array.isArray(horoscopeData) || !horoscopeData.length) return;
            HOROSCOPE_SIGNS = horoscopeData.map(normalizeHoroscopeSign);
            renderHoroscopeSign(getSignByMonthDay(hsMonth, hsDay));
        });

        const dayDropdown = document.getElementById("hs-day-dropdown");
        const monthDropdown = document.getElementById("hs-month-dropdown");

        dayDropdown?.addEventListener("toggle", () => {
            if (dayDropdown.open) monthDropdown?.removeAttribute("open");
        });

        monthDropdown?.addEventListener("toggle", () => {
            if (monthDropdown.open) dayDropdown?.removeAttribute("open");
        });

        dayDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hs-day]");
            if (!btn) return;
            e.stopPropagation();
            hsDay = Number(btn.dataset.hsDay);
            dayDropdown.removeAttribute("open");
            renderHsPickers();
            renderHoroscopeSign(getSignByMonthDay(hsMonth, hsDay));
        });

        monthDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hs-month]");
            if (!btn) return;
            e.stopPropagation();
            hsMonth = Number(btn.dataset.hsMonth);
            monthDropdown.removeAttribute("open");
            renderHsPickers();
            renderHoroscopeSign(getSignByMonthDay(hsMonth, hsDay));
        });
    });
})();
```

### util-iching.js

```js
// assets/js/utilities/util-iching.js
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
        fetchJsonSafe,
        openUtilModal,
    } = Hub;

    const ICHING_HISTORY_KEY = "feng_shui_util_iching_history_v1";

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

    let mergedHexagrams = [];
    let currentHex = null;
    let statusFilter = "all";
    let elementFilter = "all";
    let isAnimating = false;
    let mouseEntropy = 19870113;
    let castHistoryIds = [];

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

    const mergeIchingDatasets = (baseList, cardList) => {
        if (!Array.isArray(cardList) || !cardList.length) {
            console.warn(
                "[UtilIChing] ./api/iching-cards.json rỗng hoặc lỗi cú pháp JSON (hãy kiểm tra lại dấu phẩy/ngoặc trong file này). Đang dùng fallback tên file ảnh chuẩn.",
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
                lines: Array.isArray(base.lines)
                    ? base.lines
                    : String(card?.line_code || card?.ma_hao || "111111")
                          .split("")
                          .map(Number),
                lineCode: card?.line_code || card?.ma_hao || base.code || "111111",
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
            };
        });
    };

    const openCardLightbox = (hex) => {
        if (!hex) return;
        let lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.id = "util-card-lightbox";
            lightbox.className = "util-card-lightbox";
            lightbox.setAttribute("role", "dialog");
            lightbox.setAttribute("aria-modal", "true");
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
                if (e.target.closest("[data-lightbox-close]")) {
                    lightbox.classList.remove("is-open");
                    document.body.style.overflow = "";
                }
            });
            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
                    lightbox.classList.remove("is-open");
                    document.body.style.overflow = "";
                }
            });
        }

        const img = lightbox.querySelector(".util-card-lightbox__img");
        const cap = lightbox.querySelector(".util-card-lightbox__caption");
        if (img) {
            img.src = hex.cardImgUrl;
            img.alt = hex.cardAlt;
        }
        if (cap) {
            cap.textContent = `Quẻ #${hex.numberStr} • ${hex.fullName}${hex.hanziFull ? ` (${hex.hanziFull})` : ""}`;
        }

        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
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

    const renderActiveHexagram = (hex) => {
        if (!hex) return;
        currentHex = hex;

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
                    const bottomOrder = 5 - revIdx;
                    const delay = (bottomOrder * 0.05).toFixed(2);
                    const haoNum = 6 - revIdx;
                    return `
                        <div class="util-ic-hao-row">
                            <span class="util-ic-hao-row__num">H${haoNum}</span>
                            <div class="util-hex-line ${bit === 1 ? "util-hex-line--yang" : "util-hex-line--yin"}" style="animation-delay:${delay}s">
                                ${bit === 1 ? "<span></span>" : "<span></span><span></span>"}
                            </div>
                            <span class="util-ic-hao-row__type">${bit === 1 ? "Dương" : "Âm"}</span>
                        </div>
                    `;
                })
                .join("");
        }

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
            numBadge.textContent = `Quẻ #${hex.numberStr} • ${hex.statusLabel}`;
            numBadge.dataset.statusCode = hex.statusCode;
        }

        setText("ic-hex-hanzi", hex.hanziFull || hex.hanziShort);
        setText("ic-hex-name", `${hex.fullName}${hex.alias ? ` (${hex.alias})` : ""}`);

        const imagesWrap = document.getElementById("ic-hex-images");
        if (imagesWrap) {
            imagesWrap.innerHTML = hex.hexagramImages
                .map((txt) => `<span class="util-ic-omen-pill">✦ ${escapeHtml(txt)}</span>`)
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

        const q = (document.getElementById("ic-search-input")?.value || "").trim().toLowerCase();
        const filtered = mergedHexagrams.filter((h) => {
            if (statusFilter !== "all" && h.statusCode !== statusFilter) return false;
            if (elementFilter !== "all" && h.element !== elementFilter) return false;
            if (!q) return true;
            const haystack = [
                h.numberStr,
                String(h.id),
                h.shortName,
                h.fullName,
                h.alias,
                h.hanziShort,
                h.hanziFull,
                h.statusLabel,
                h.elementLabel,
                h.upper.name,
                h.lower.name,
                h.keywords.join(" "),
                h.hexagramImages.join(" "),
            ]
                .join(" ")
                .toLowerCase();
            return haystack.includes(q);
        });

        setText("ic-catalog-count", `${filtered.length} / ${mergedHexagrams.length} quẻ`);

        if (!filtered.length) {
            grid.innerHTML = `<p class="util-data-table__empty">Không tìm thấy quẻ Kinh Dịch nào khớp bộ lọc hiện tại.</p>`;
            return;
        }

        grid.innerHTML = filtered
            .map((h) => {
                const isCur = currentHex && currentHex.id === h.id;
                const fallbackSvg = getFallbackSvgUrl(h);

                return `
                    <a
                        href="${getDetailHref(h)}"
                        class="util-hex-card ${isCur ? "is-current-highlight" : ""}"
                        data-hex-num="${h.id}"
                        data-element="${h.element}"
                        data-status-code="${h.statusCode}"
                        data-hybrid-modal="iching"
                        ${isCur ? 'aria-current="true"' : ""}
                        title="Quẻ #${h.numberStr} ${escapeHtml(h.fullName)} — Bấm xem nhanh (Ctrl + Click mở trang chi tiết)"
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
            if (currentHex) openCardLightbox(currentHex);
            return true;
        }

        if (e.target.closest("[data-ic-modal='current']")) {
            if (currentHex) openIChingModal(currentHex);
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
        if (!mergedHexagrams.length) return;

        const initialId = castHistoryIds[0] || 14;
        const defaultHex = mergedHexagrams.find((h) => h.id === initialId) || mergedHexagrams[0];
        renderActiveHexagram(defaultHex);
        renderCatalog();

        subPanelEl.addEventListener("mousemove", (e) => {
            mouseEntropy =
                (mouseEntropy ^ ((e.clientX * 31 + e.clientY * 17 + Math.floor(performance.now())) & 0xffffff)) >>> 0;
        });

        document.getElementById("ic-jump-catalog-btn")?.addEventListener("click", (e) => {
            e.preventDefault();
            document.getElementById("ic-catalog-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        document.getElementById("ic-hex-stage")?.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (currentHex) openCardLightbox(currentHex);
            }
        });

        document.getElementById("ic-history-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ic-history-id]");
            if (!btn) return;
            const picked = mergedHexagrams.find((h) => h.id === Number(btn.dataset.icHistoryId));
            if (picked) {
                renderActiveHexagram(picked);
                document.getElementById("ic-result-box")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });

        document.getElementById("ic-cast-btn")?.addEventListener("click", (e) => {
            if (isAnimating || !mergedHexagrams.length) return;
            isAnimating = true;

            const coins = document.querySelectorAll("#ic-coins-stage .util-coin");
            const resultBox = document.getElementById("ic-result-box");
            resultBox?.classList.remove("is-sliding");
            setText("ic-cast-state-text", "Đang gieo 3 đồng xu...");

            coins.forEach((c) => {
                c.classList.remove("is-tossing");
                void c.offsetWidth;
                c.classList.add("is-tossing");
                c.dataset.face = Math.random() > 0.5 ? "yang" : "yin";
            });

            const clickSeed = (e.clientX * 73 + e.clientY * 37 + Math.floor(performance.now() * 100)) >>> 0;
            let chosenIdx = (mouseEntropy ^ clickSeed ^ Math.floor(Math.random() * 100000)) % mergedHexagrams.length;
            if (mergedHexagrams.length > 1 && mergedHexagrams[chosenIdx].id === currentHex?.id) {
                chosenIdx = (chosenIdx + 1) % mergedHexagrams.length;
            }
            const nextHex = mergedHexagrams[chosenIdx];

            const preload = new Image();
            preload.src = nextHex.cardImgUrl;

            setTimeout(() => {
                coins.forEach((c) => c.classList.remove("is-tossing"));
                castHistoryIds = [nextHex.id, ...castHistoryIds.filter((id) => id !== nextHex.id)].slice(0, 5);
                saveHistoryIds(castHistoryIds);

                renderActiveHexagram(nextHex);
                setText("ic-cast-state-text", `Đã ứng Quẻ #${nextHex.numberStr} • ${nextHex.shortName}`);
                resultBox?.classList.add("is-sliding");
                isAnimating = false;
            }, 820);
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
```

### util-tarot.js

```js
// assets/js/utilities/util-tarot.js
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
        fetchJsonSafe,
        openUtilModal,
    } = Hub;

    const TAROT_HISTORY_KEY = "feng_shui_util_tarot_history_v1";

    const SUIT_META = {
        major: {
            label: "Bộ Ẩn Chính",
            en: "Major Arcana",
            short: "Ẩn Chính",
            essenceTitle: "Đặc tính Bộ Ẩn Chính (Major Arcana)",
            essenceDesc:
                "Đại diện cho các bước ngoặt lớn, bài học trưởng thành và dòng chảy dài hạn định hình hành trình của bạn.",
        },
        wands: {
            label: "Bộ Gậy",
            en: "Suit of Wands",
            short: "Bộ Gậy",
            essenceTitle: "Bộ Gậy • Nguyên tố Lửa",
            essenceDesc:
                "Chủ quản ý chí tiên phong, cảm hứng sáng tạo, sự nhiệt huyết và năng lượng hành động bứt phá.",
        },
        swords: {
            label: "Bộ Kiếm",
            en: "Suit of Swords",
            short: "Bộ Kiếm",
            essenceTitle: "Bộ Kiếm • Nguyên tố Khí",
            essenceDesc:
                "Đại diện cho tư duy phân tích sắc bén, sự minh bạch, chiến lược giao tiếp và bản lĩnh ra quyết định.",
        },
        cups: {
            label: "Bộ Cốc",
            en: "Suit of Cups",
            short: "Bộ Cốc",
            essenceTitle: "Bộ Cốc • Nguyên tố Nước",
            essenceDesc: "Phản ánh đời sống nội tâm, tình cảm, sự thấu cảm, các mối nhân duyên và chiều sâu trực giác.",
        },
        pentacles: {
            label: "Bộ Tiền",
            en: "Suit of Pentacles",
            short: "Bộ Tiền",
            essenceTitle: "Bộ Tiền • Nguyên tố Đất",
            essenceDesc:
                "Gắn liền với tài chính, sự nghiệp thực tiễn, kỹ năng chuyên môn, sức khỏe và nền tảng bền vững.",
        },
    };

    const ELEMENT_META = {
        fire: "Nguyên tố Lửa",
        water: "Nguyên tố Nước",
        air: "Nguyên tố Khí",
        earth: "Nguyên tố Đất",
    };

    let tarotDeck = [];
    let currentCard = null;
    let currentOrient = "upright";
    let activeSuitFilter = "all";
    let activeElemFilter = "all";
    let isDrawing = false;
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

    const openTarotModal = (card, orient = "upright") => {
        if (!card) return;
        const suitKey = getSuitKey(card);
        const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
        const side = card[orient] || card.upright || {};
        const isRev = orient === "reversed";
        const imgUrl = getCardImageUrl(card);
        const backUrl = getBackFallbackPng();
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
                    onerror="this.onerror=null;this.src='${backUrl}';"
                />
                <strong>${isRev ? "↺ Chiều Ngược (Reversed)" : "✦ Chiều Xuôi (Upright)"}</strong>
            `,
            isFilteredVisual: false,
            pills: [
                isRev ? "Lá bài Ngược" : "Lá bài Xuôi",
                suitInfo.short,
                ELEMENT_META[card.element] || "Nguyên tố",
                `Lá #${pad(card.id)} / 78`,
            ],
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
                const tag = entry.orient === "reversed" ? "↺" : "✦";
                return `
                    <button
                        type="button"
                        class="util-al-quick-chip ${isCur ? "is-active" : ""}"
                        data-tr-history-id="${card.id}"
                        data-tr-history-orient="${entry.orient}"
                        aria-pressed="${isCur}"
                        title="Xem lại lá ${escapeHtml(card.name?.vi)} (${entry.orient === "reversed" ? "Ngược" : "Xuôi"})"
                    >
                        ${tag} #${pad(card.id)} ${escapeHtml(card.name?.vi)}
                    </button>
                `;
            })
            .join("");
    };

    const renderActiveCard = (card, orient = "upright", { animateFlip = false } = {}) => {
        if (!card) return;
        currentCard = card;
        currentOrient = orient === "reversed" ? "reversed" : "upright";

        const suitKey = getSuitKey(card);
        const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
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
                frontImg.onerror = () => {
                    console.warn("[UtilTarot] Không tải được ảnh mặt trước:", imgUrl);
                    frontImg.onerror = null;
                    frontImg.src = getBackFallbackPng();
                };
                frontImg.src = imgUrl;
                frontImg.alt = `Lá bài Tarot ${card.label} - ${titleVi} (${titleEn}) - ${isRev ? "Chiều Ngược" : "Chiều Xuôi"}`;
            }

            if (stage) {
                stage.dataset.orientation = currentOrient;
                stage.setAttribute("aria-label", `Phóng to lá bài ${card.label}. ${titleVi} (${titleEn})`);
            }

            const orientBadge = document.getElementById("tr-card-orientation");
            if (orientBadge) {
                orientBadge.dataset.orientation = currentOrient;
                orientBadge.textContent = isRev ? "↺ Lá bài Ngược (Reversed)" : "✦ Lá bài Xuôi (Upright)";
            }

            setText("tr-card-suit-pill", suitInfo.label);
            setText("tr-card-elem-pill", ELEMENT_META[card.element] || "Nguyên tố");
            setText("tr-card-vn", `${card.label}. ${titleVi}`);
            setText("tr-card-en", `${titleEn} • Lá #${pad(card.id)} / 78`);
            setText("tr-head-badge", `${suitInfo.short} • #${pad(card.id)}`);

            const kwList = Array.isArray(side.keywords) ? side.keywords : [];
            const kwWrap = document.getElementById("tr-card-keywords");
            if (kwWrap) {
                kwWrap.innerHTML = kwList.map((kw) => `<li class="util-ic-keyword">#${escapeHtml(kw)}</li>`).join("");
            }
            setAttr("tr-schema-keywords", "content", kwList.join(", "));

            setText("tr-card-summary", side.summary || "");
            setText("tr-card-career", side.aspects?.career || "");
            setText("tr-card-message", side.message || "");
            setAttr("tr-detail-page-link", "href", getDetailHref(card, currentOrient));

            // Bảng đối chiếu chiều còn lại + Đặc tính Bộ bài
            setText(
                "tr-alt-orient-title",
                altOrient === "reversed" ? "↺ Góc nhìn khi lá Ngược" : "✦ Góc nhìn khi lá Xuôi",
            );
            setText("tr-alt-orient-summary", altSide.summary || altSide.message || "");
            const altKwWrap = document.getElementById("tr-alt-orient-keywords");
            if (altKwWrap) {
                altKwWrap.innerHTML = (Array.isArray(altSide.keywords) ? altSide.keywords : [])
                    .slice(0, 3)
                    .map((k) => `<span>#${escapeHtml(k)}</span>`)
                    .join("");
            }
            const altBtn = document.getElementById("tr-alt-orient-btn");
            if (altBtn) altBtn.dataset.flipTarget = altOrient;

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

        if (animateFlip && stage) {
            stage.dataset.flipped = "false";
            const preload = new Image();
            preload.src = imgUrl;
            setTimeout(() => {
                applyCardContent();
                requestAnimationFrame(() => {
                    stage.dataset.flipped = "true";
                });
            }, 260);
        } else {
            applyCardContent();
            if (stage) stage.dataset.flipped = "true";
        }
    };

    const renderCatalog = () => {
        const grid = document.getElementById("tr-catalog-grid");
        if (!grid) return;

        const q = (document.getElementById("tr-search-input")?.value || "").trim().toLowerCase();
        const filtered = tarotDeck.filter((c) => {
            const suitKey = getSuitKey(c);
            if (activeSuitFilter !== "all" && suitKey !== activeSuitFilter) return false;
            if (activeElemFilter !== "all" && c.element !== activeElemFilter) return false;
            if (!q) return true;
            const haystack = [
                pad(c.id),
                String(c.id),
                c.label,
                c.name?.vi,
                c.name?.en,
                SUIT_META[suitKey]?.label,
                ELEMENT_META[c.element],
                ...(c.upright?.keywords || []),
                ...(c.reversed?.keywords || []),
            ]
                .join(" ")
                .toLowerCase();
            return haystack.includes(q);
        });

        setText("tr-catalog-count", `${filtered.length} / ${tarotDeck.length} lá`);

        if (!filtered.length) {
            grid.innerHTML = `<p class="util-data-table__empty">Không tìm thấy lá bài Tarot nào khớp bộ lọc hiện tại.</p>`;
            return;
        }

        const backFallback = getBackFallbackPng();

        grid.innerHTML = filtered
            .map((c) => {
                const suitKey = getSuitKey(c);
                const suitInfo = SUIT_META[suitKey] || SUIT_META.major;
                const isCur = currentCard && currentCard.id === c.id;
                const imgUrl = getCardImageUrl(c);
                const titleVi = c.name?.vi || "";
                const titleEn = c.name?.en || "";

                return `
                    <a
                        href="${getDetailHref(c, "upright")}"
                        class="util-tr-card ${isCur ? "is-current-highlight" : ""}"
                        data-card-id="${c.id}"
                        data-suit="${suitKey}"
                        data-element="${c.element || "fire"}"
                        data-hybrid-modal="tarot"
                        ${isCur ? 'aria-current="true"' : ""}
                        title="${escapeHtml(`${c.label}. ${titleVi} (${titleEn})`)} — Bấm xem nhanh (Ctrl + Click mở trang chi tiết)"
                    >
                        <div class="util-tr-card__thumb">
                            <img
                                src="${imgUrl}"
                                alt="${escapeHtml(`Lá bài Tarot ${c.label} - ${titleVi} (${titleEn})`)}"
                                width="${CARD_IMG_WIDTH}"
                                height="${CARD_IMG_HEIGHT}"
                                loading="lazy"
                                decoding="async"
                                onerror="this.onerror=null;this.src='${backFallback}';"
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
                    </a>
                `;
            })
            .join("");
    };

    const drawRandomCard = (pickedFanIdx = null) => {
        if (isDrawing || !tarotDeck.length) return;
        isDrawing = true;

        const fanEl = document.getElementById("tr-deck-fan");
        const fanCards = Array.from(document.querySelectorAll("#tr-deck-fan .util-tarot-back"));
        const targetFanIdx = pickedFanIdx !== null ? pickedFanIdx : Math.floor(Math.random() * fanCards.length);

        if (fanEl) fanEl.dataset.deckState = "shuffling";
        fanCards.forEach((btn, i) => {
            const isPicked = i === targetFanIdx;
            btn.classList.toggle("is-picked", isPicked);
            btn.setAttribute("aria-pressed", String(isPicked));
        });

        let chosenIdx = Math.floor(Math.random() * tarotDeck.length);
        if (tarotDeck.length > 1 && tarotDeck[chosenIdx].id === currentCard?.id) {
            chosenIdx = (chosenIdx + 1) % tarotDeck.length;
        }
        const nextCard = tarotDeck[chosenIdx];
        const nextOrient = Math.random() < 0.72 ? "upright" : "reversed";

        const preload = new Image();
        preload.src = getCardImageUrl(nextCard);

        setTimeout(() => {
            if (fanEl) fanEl.dataset.deckState = "idle";
            drawHistory = [
                { id: nextCard.id, orient: nextOrient },
                ...drawHistory.filter((item) => item.id !== nextCard.id),
            ].slice(0, 5);
            saveHistory(drawHistory);

            renderActiveCard(nextCard, nextOrient, { animateFlip: true });
            isDrawing = false;
        }, 420);
    };

    Hub.registerModalHandler((e) => {
        const isModifiedClick = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button === 1;

        const catalogCard = e.target.closest("#tr-catalog-grid [data-card-id]");
        if (catalogCard) {
            if (isModifiedClick) return true;
            e.preventDefault();
            const card = tarotDeck.find((c) => Number(c.id) === Number(catalogCard.dataset.cardId));
            if (card) {
                renderActiveCard(card, "upright", { animateFlip: false });
                openTarotModal(card, "upright");
            }
            return true;
        }

        if (e.target.closest("[data-tarot-modal='current']")) {
            if (currentCard) openTarotModal(currentCard, currentOrient);
            return true;
        }

        return false;
    });

    Hub.registerModule("tarot", async () => {
        drawHistory = loadHistory();

        document.querySelectorAll("#tr-deck-fan img, #tr-card-back-img").forEach(bindBackImageSafe);

        tarotDeck = await fetchJsonSafe("./api/tarot.json", []);
        if (!tarotDeck.length) return;

        const firstEntry = drawHistory[0];
        const initialCard =
            (firstEntry && tarotDeck.find((c) => Number(c.id) === Number(firstEntry.id))) ||
            tarotDeck.find((c) => Number(c.id) === 14) ||
            tarotDeck[0];
        const initialOrient = firstEntry?.orient || "upright";

        renderActiveCard(initialCard, initialOrient, { animateFlip: false });
        renderCatalog();

        document.getElementById("tr-jump-catalog-btn")?.addEventListener("click", (e) => {
            e.preventDefault();
            document.getElementById("tr-catalog-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        document.getElementById("tr-draw-btn")?.addEventListener("click", () => drawRandomCard(null));

        document.getElementById("tr-deck-fan")?.addEventListener("click", (e) => {
            const cardBtn = e.target.closest(".util-tarot-back");
            if (!cardBtn) return;
            drawRandomCard(Number(cardBtn.dataset.fanIdx || 4));
        });

        document.getElementById("tr-history-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tr-history-id]");
            if (!btn) return;
            const picked = tarotDeck.find((c) => Number(c.id) === Number(btn.dataset.trHistoryId));
            if (picked) {
                renderActiveCard(picked, btn.dataset.trHistoryOrient || "upright", { animateFlip: true });
            }
        });

        document.querySelectorAll("[data-tr-orient]").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (!currentCard) return;
                renderActiveCard(currentCard, btn.dataset.trOrient || "upright", { animateFlip: false });
            });
        });

        document.getElementById("tr-alt-orient-btn")?.addEventListener("click", (e) => {
            if (!currentCard) return;
            const target = e.currentTarget.dataset.flipTarget || "reversed";
            renderActiveCard(currentCard, target, { animateFlip: false });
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
```
