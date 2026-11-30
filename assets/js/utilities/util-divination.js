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
