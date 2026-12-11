// assets/js/utilities/util-calendar.js
// Mục 2 (Đổi ngày Âm-Dương dùng chung createBentoDatePicker Hướng A + Tháng Nhuận + 6 Modal riêng),
// Mục 3 (24 Tiết khí nối SolarTermsShared + TermModal + Đếm ngược tiết kế tiếp),
// Mục 7 (Đếm số ngày phân rã Năm/Tháng/Ngày + Đảo mốc + Cộng/Trừ ngày với chip mốc nhanh)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        pad,
        escapeHtml,
        setText,
        setAttr,
        toSlug,
        getYearCanChi,
        buildBentoTooltipHtml,
        openUtilModal,
        createBentoDatePicker,
    } = Hub;

    const getElementKey = (elementInfo) => {
        if (!elementInfo) return "earth";
        if (elementInfo.key) return elementInfo.key;
        const iconName = String(elementInfo.icon || "").toLowerCase();
        const match = iconName.match(/(metal|wood|water|fire|earth)/);
        return match ? match[1] : "earth";
    };

    // ==================== MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG TẠI CHỖ ====================
    let ucDatePicker = null;
    let ucMode = "solar2lunar";
    let ucIsLeap = false;
    let lastConvertedContext = null;

    const syncUcModeControls = () => {
        const segEl = document.getElementById("uc-mode-segmented");
        const leapWrap = document.getElementById("uc-leap-wrap");
        const leapToggle = document.getElementById("uc-leap-toggle");
        const isLunarInput = ucMode === "lunar2solar";

        if (segEl) {
            segEl.style.setProperty("--seg-index", isLunarInput ? "1" : "0");
            segEl.querySelectorAll("[data-uc-mode]").forEach((btn) => {
                const isMatch = btn.dataset.ucMode === ucMode;
                btn.classList.toggle("is-active", isMatch);
                btn.setAttribute("aria-selected", String(isMatch));
            });
        }

        if (leapWrap) leapWrap.hidden = !isLunarInput;
        if (leapToggle) {
            leapToggle.classList.toggle("is-on", ucIsLeap);
            leapToggle.setAttribute("aria-checked", String(ucIsLeap));
        }
    };

    const renderInlineConverter = () => {
        const grid = document.getElementById("uc-result-grid");
        const noteEl = document.getElementById("uc-leap-note");
        if (!grid || !ucDatePicker || !window.LunarEngine) return;

        const { day: ucDay, month: ucMonth, year: ucYear } = ucDatePicker.getState();
        let sDay = ucDay;
        let sMonth = ucMonth;
        let sYear = ucYear;
        let warningMsg = "";

        if (ucMode === "lunar2solar") {
            const conv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, ucIsLeap ? 1 : 0);
            const isValid = conv && conv.sDay > 0 && conv.sMonth > 0 && conv.sYear > 0;

            if (isValid) {
                const verify = window.LunarEngine.getFullDayInfo(conv.sDay, conv.sMonth, conv.sYear);
                if (ucIsLeap && (!verify.lunarLeap || verify.lunarMonth !== ucMonth)) {
                    warningMsg = `Năm Âm lịch ${ucYear} không có tháng ${pad(ucMonth)} nhuận — đang hiển thị kết quả tháng ${pad(ucMonth)} thường.`;
                    const normalConv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, 0);
                    if (normalConv && normalConv.sDay > 0) {
                        sDay = normalConv.sDay;
                        sMonth = normalConv.sMonth;
                        sYear = normalConv.sYear;
                    }
                } else {
                    sDay = conv.sDay;
                    sMonth = conv.sMonth;
                    sYear = conv.sYear;
                }
            } else if (ucIsLeap) {
                warningMsg = `Năm Âm lịch ${ucYear} không có tháng ${pad(ucMonth)} nhuận — đang hiển thị kết quả tháng ${pad(ucMonth)} thường.`;
                const normalConv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, 0);
                if (normalConv && normalConv.sDay > 0) {
                    sDay = normalConv.sDay;
                    sMonth = normalConv.sMonth;
                    sYear = normalConv.sYear;
                }
            }
        }

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        if (!warningMsg && ucMode === "lunar2solar" && ucDay === 30 && info.lunarDay !== 30) {
            warningMsg = `Tháng ${pad(ucMonth)}/${ucYear} Âm lịch là tháng thiếu (29 ngày) — ngày 30 tự động chuyển sang ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)} Âm lịch.`;
        }

        if (noteEl) {
            noteEl.textContent = warningMsg;
            noteEl.hidden = !warningMsg;
        }

        const isoDate = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;
        const elemKey = getElementKey(info.elementInfo);
        const lunarLeapTag = info.lunarLeap ? " (Nhuận)" : "";
        lastConvertedContext = { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag };

        const cards = [
            {
                key: "solar",
                badge: "Dương Lịch",
                icon: "./assets/icons/calendar.svg",
                filtered: false,
                elementKey: "",
                title: `${pad(sDay)}/${pad(sMonth)}/${sYear}`,
                sub: info.bilingualWeekday,
                desc: `Tiết khí: ${info.solarTerm} • Trực: ${info.trucObj.name} (${info.trucObj.short}).`,
                foot: "Xem chi tiết Dương lịch",
            },
            {
                key: "lunar",
                badge: `Âm Lịch • ${info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu"}`,
                icon: `./assets/icons/zodiac/${info.yearZodiacFile}.svg`,
                filtered: true,
                elementKey: "",
                title: `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${lunarLeapTag}`,
                sub: `Năm ${info.yearCanChi} (${info.yearNapAm})`,
                desc: `Tháng ${info.monthCanChi} • Ngày ${info.dayCanChi} • Giờ đầu ngày: ${info.ratHourCanChi}.`,
                foot: "Xem giải nghĩa Âm lịch",
            },
            {
                key: "canchi",
                badge: info.fortuneStatus === "good" ? "Ngày Hoàng Đạo" : "Can Chi & Xung Hợp",
                icon: `./assets/icons/zodiac/${info.zodiacFile}.svg`,
                filtered: true,
                elementKey: "",
                title: `Ngày ${info.dayCanChi}`,
                sub: `Tuổi hợp: ${info.ageHarmony.good}`,
                desc: `Tuổi xung cần lưu ý: ${info.ageHarmony.bad}. ${info.trucObj.desc}`,
                foot: "Xem xung hợp 12 Con Giáp",
            },
            {
                key: "napam",
                badge: info.elementInfo.label,
                icon: `./assets/icons/${info.elementInfo.icon}`,
                filtered: false,
                elementKey: elemKey,
                title: info.dayNapAm,
                sub: `Nạp âm tháng: ${info.monthNapAm}`,
                desc: `Năng lượng Ngũ Hành chủ đạo của ngày ${info.dayCanChi} thuộc ${info.elementInfo.label}.`,
                foot: "Xem chi tiết Nạp Âm",
            },
            {
                key: "direction",
                badge: "Hướng Xuất Hành",
                icon: "./assets/icons/fengshui/tai-than.svg",
                filtered: true,
                elementKey: "",
                title: `Tài Thần: ${info.directions.tai}`,
                sub: `Hỷ Thần: ${info.directions.hy}`,
                desc: "Xuất hành theo hướng Tài Thần hoặc Hỷ Thần giúp công việc, giao thương và nhân duyên hanh thông.",
                foot: "Xem hướng tốt trong ngày",
            },
            {
                key: "hours",
                badge: "6 Giờ Hoàng Đạo",
                icon: "./assets/icons/fengshui/hoang-dao.svg",
                filtered: true,
                elementKey: "",
                title: "Khung Giờ Tốt",
                sub: "Chọn giờ lành khởi sự",
                desc: info.goodHoursStr,
                foot: "Xem bảng 12 canh giờ",
            },
        ];

        grid.innerHTML = `
            <div class="util-catalog-grid">
                ${cards
                    .map((c, idx) => {
                        const iconAttrs = c.elementKey
                            ? `class="el-icon" data-element="${escapeHtml(c.elementKey)}"`
                            : "";
                        const watermarkAttrs = c.elementKey
                            ? `class="util-bento-item__watermark el-icon" data-element="${escapeHtml(c.elementKey)}"`
                            : `class="util-bento-item__watermark"`;

                        return `
                            <article
                                class="util-bento-item ${idx < 2 ? "is-current-highlight" : ""} has-bento-tooltip"
                                data-conv-card="${c.key}"
                                role="button"
                                tabindex="0"
                                aria-label="${escapeHtml(c.badge)}: ${escapeHtml(c.title)}, ${escapeHtml(c.sub)}"
                            >
                                <span class="util-bento-item__bg-wrap" aria-hidden="true">
                                    <img src="${c.icon}" alt="" ${watermarkAttrs} />
                                </span>
                                <div class="util-bento-item__top">
                                    <span class="util-bento-item__icon-box ${c.filtered ? "util-bento-item__icon-box--filtered" : ""}">
                                        <img src="${c.icon}" alt="" aria-hidden="true" ${iconAttrs} />
                                    </span>
                                    <span class="util-bento-item__badge">${escapeHtml(c.badge)}</span>
                                </div>
                                <div class="util-bento-item__body">
                                    <strong class="util-bento-item__title">${escapeHtml(c.title)}</strong>
                                    <span class="util-bento-item__sub">${escapeHtml(c.sub)}</span>
                                </div>
                                <p class="util-bento-item__desc">${escapeHtml(c.desc)}</p>
                                <footer class="util-bento-item__foot">
                                    <span>${escapeHtml(c.foot)}</span>
                                    <span aria-hidden="true">&#8594;</span>
                                </footer>
                                ${buildBentoTooltipHtml(c.title, `${c.sub}. ${c.desc}`, `✦ Bấm để mở thẻ ${c.badge}`)}
                            </article>
                        `;
                    })
                    .join("")}
            </div>
        `;
    };

    const openConverterCardModal = (cardKey) => {
        if (!lastConvertedContext) return;
        const { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag } = lastConvertedContext;
        const solarStr = `${pad(sDay)}/${pad(sMonth)}/${sYear}`;
        const lunarStr = `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${lunarLeapTag}`;

        const modalMap = {
            solar: {
                category: "Đổi Ngày • Dương Lịch",
                title: `Dương lịch ${solarStr} (${info.bilingualWeekday})`,
                visualHtml: `<img src="./assets/icons/calendar.svg" alt="" /><strong>${solarStr}</strong>`,
                isFilteredVisual: true,
                pills: [info.bilingualWeekday, `Tiết ${info.solarTerm}`, `Trực ${info.trucObj.name}`],
                box1Title: "Thông tin lịch Dương & Tiết khí",
                desc: `Ngày ${solarStr} Dương lịch tương ứng ngày ${lunarStr} Âm lịch, nằm trong tiết khí ${info.solarTerm}. Trực ${info.trucObj.name} (${info.trucObj.short}): ${info.trucObj.desc}`,
                box2Title: "Gợi ý hành sự trong ngày",
                advice: `6 Giờ Hoàng Đạo thuận lợi: ${info.goodHoursStr}.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: `Mở tờ lịch ngày ${solarStr}`,
            },
            lunar: {
                category: "Đổi Ngày • Âm Lịch & Tứ Trụ",
                title: `Âm lịch ${lunarStr} • Năm ${info.yearCanChi}`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.yearZodiacFile}.svg" alt="" /><strong>Năm ${info.yearCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [
                    info.isFullMonth ? "Tháng Đủ (30 ngày)" : "Tháng Thiếu (29 ngày)",
                    `Năm ${info.yearCanChi}`,
                    info.yearNapAm,
                ],
                box1Title: "Hệ thống Can Chi theo ngày quy đổi",
                desc: `Năm ${info.yearCanChi} (${info.yearNapAm}) • Tháng ${info.monthCanChi} (${info.monthNapAm}) • Ngày ${info.dayCanChi} (${info.dayNapAm}) • Giờ đầu ngày: ${info.ratHourCanChi}.`,
                box2Title: "Ứng dụng tra cứu âm lịch",
                advice: `Bạn có thể mở thẳng trang Lịch Ngày để xem đủ Sao Nhị Thập Bát Tú, Lục Diệu và 12 canh giờ của ngày ${lunarStr} Âm lịch.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: "Xem chi tiết Lịch Ngày",
            },
            canchi: {
                category: "Can Chi & Xung Hợp 12 Con Giáp",
                title: `Ngày ${info.dayCanChi} (${info.fortuneStatus === "good" ? "Hoàng Đạo" : "Hắc Đạo"})`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.zodiacFile}.svg" alt="" /><strong>Ngày ${info.dayCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [`Trực ${info.trucObj.name}`, `Hợp: ${info.ageHarmony.good}`, `Xung: ${info.ageHarmony.bad}`],
                box1Title: "Tuổi Hợp & Tuổi Xung trong ngày",
                desc: `Ngày ${info.dayCanChi} hòa hợp với các tuổi ${info.ageHarmony.good}. Những người thuộc tuổi ${info.ageHarmony.bad} nên cân nhắc kỹ trước khi khởi sự việc trọng đại.`,
                box2Title: "Luận giải Trực trong ngày",
                advice: `Trực ${info.trucObj.name} (${info.trucObj.short}): ${info.trucObj.desc}`,
                actionHref: "./bazi.html",
                actionLabel: "Đối chiếu thêm trên Bàn Bát Tự",
            },
            napam: {
                category: "Ngũ Hành Nạp Âm Ngày",
                title: `${info.dayNapAm} • ${info.elementInfo.label}`,
                visualHtml: `<img src="./assets/icons/${info.elementInfo.icon}" alt="" class="el-icon" data-element="${escapeHtml(elemKey)}" /><strong>${escapeHtml(info.elementInfo.label)}</strong>`,
                isFilteredVisual: false,
                pills: [info.elementInfo.label, `Ngày ${info.dayCanChi}`, `Tháng ${info.monthNapAm}`],
                box1Title: "Bản chất Nạp Âm của ngày",
                desc: `Ngày ${info.dayCanChi} mang nạp âm ${info.dayNapAm} (${info.elementInfo.label}), phối cùng tháng ${info.monthCanChi} (${info.monthNapAm}) và năm ${info.yearCanChi} (${info.yearNapAm}).`,
                box2Title: "Gợi ý tra cứu Ngũ Hành",
                advice: "Bạn có thể mở Từ điển Cổ học để tra chi tiết tương sinh, tương khắc, màu sắc và phương vị cát lợi của nạp âm này.",
                actionHref: `./utilities.html?napam=${encodeURIComponent(toSlug(info.dayNapAm))}`,
                actionLabel: "Tra Nạp Âm trong Từ điển",
            },
            direction: {
                category: "Hướng Xuất Hành Cát Lợi",
                title: `Tài Thần: ${info.directions.tai} • Hỷ Thần: ${info.directions.hy}`,
                visualHtml: `<img src="./assets/icons/fengshui/tai-than.svg" alt="" /><strong>Tài Thần: ${escapeHtml(info.directions.tai)}</strong>`,
                isFilteredVisual: true,
                pills: [`Tài Thần: ${info.directions.tai}`, `Hỷ Thần: ${info.directions.hy}`, `Ngày ${info.dayCanChi}`],
                box1Title: "Ý nghĩa 2 phương vị cát thần",
                desc: `Hướng Tài Thần (${info.directions.tai}) chủ về cầu tài lộc, giao dịch, ký kết và công việc. Hướng Hỷ Thần (${info.directions.hy}) chủ về hỷ sự, gặp gỡ đối tác, nhân duyên và tin vui.`,
                box2Title: "Cách kết hợp giờ đẹp xuất hành",
                advice: `Nên xuất hành theo hướng tốt kết hợp trong 6 khung giờ Hoàng Đạo: ${info.goodHoursStr}.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: "Xem hướng xuất hành đầy đủ",
            },
            hours: {
                category: "12 Canh Giờ • Giờ Hoàng Đạo",
                title: `6 Khung Giờ Tốt Ngày ${solarStr}`,
                visualHtml: `<img src="./assets/icons/fengshui/hoang-dao.svg" alt="" /><strong>Giờ Hoàng Đạo</strong>`,
                isFilteredVisual: true,
                pills: [`Ngày ${info.dayCanChi}`, `Giờ đầu ngày: ${info.ratHourCanChi}`],
                box1Title: "Danh sách 6 giờ Hoàng Đạo trong ngày",
                desc: info.goodHoursStr,
                box2Title: "Khuyên dùng theo canh giờ",
                advice: "Ưu tiên bố trí các đầu việc quan trọng như khai trương, ký kết, xuất hành hoặc gặp gỡ trong các khung giờ Hoàng Đạo kể trên.",
                actionHref: "./clock.html",
                actionLabel: "Mở Đồng Hồ 12 Canh Giờ",
            },
        };

        openUtilModal(modalMap[cardKey] || modalMap.solar);
    };

    // ==================== MỤC 3: TRA CỨU 24 TIẾT KHÍ (DÙNG CHUNG SolarTermsShared) ====================
    let stViewingYear = new Date().getFullYear();
    let stSeasonFilter = "all";

    const buildSolarTermCountdownNote = (termsList) => {
        const now = new Date();
        const currentYear = now.getFullYear();
        const todayStart = new Date(currentYear, now.getMonth(), now.getDate());
        const yearCC = getYearCanChi(stViewingYear);

        if (stViewingYear !== currentYear || !window.SolarTermsShared?.getTermRangeForDate) {
            return yearCC
                ? `Năm ${stViewingYear} (${yearCC}) • Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`
                : `Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`;
        }

        const activeRange = window.SolarTermsShared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, currentYear);

        const upcoming = termsList
            .map((t) => {
                let startObj = new Date(currentYear, t.m1 - 1, t.d1);
                if (startObj <= todayStart) {
                    startObj = new Date(currentYear + 1, t.m1 - 1, t.d1);
                }
                const diffDays = Math.round((startObj - todayStart) / 86400000);
                return { term: t, startObj, diffDays };
            })
            .sort((a, b) => a.diffDays - b.diffDays)[0];

        if (activeRange && upcoming) {
            const nextDateStr = `${pad(upcoming.startObj.getDate())}/${pad(upcoming.startObj.getMonth() + 1)}/${upcoming.startObj.getFullYear()}`;
            return `Đang trong Tiết ${activeRange.name} (${activeRange.start} – ${activeRange.end}) • Còn ${upcoming.diffDays} ngày tới Tiết ${upcoming.term.name} (${nextDateStr})`;
        }

        return `Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự`;
    };

    const renderSolarTermsPanel = () => {
        const Shared = window.SolarTermsShared;
        const grid = document.getElementById("st-cards-grid");
        setText("st-year-title", String(stViewingYear));
        setText("st-year-badge", `Năm ${stViewingYear}`);
        if (!grid || !Shared?.TERMS_24) return;

        const termsAll = Shared.TERMS_24;
        setText("st-countdown-note", buildSolarTermCountdownNote(termsAll));

        const now = new Date();
        const activeTermObj =
            stViewingYear === now.getFullYear() && Shared.getTermRangeForDate
                ? Shared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, stViewingYear)
                : null;
        const activeSlug = activeTermObj?.slug || "";

        const filtered = termsAll.filter((t) => stSeasonFilter === "all" || t.seasonKey === stSeasonFilter);

        grid.innerHTML = filtered
            .map((t) => {
                const isCur = Boolean(activeSlug && t.slug === activeSlug);
                const iconPath = `./assets/icons/weather/${t.icon}`;
                const startDateStr = `${pad(t.d1)}/${pad(t.m1)}/${stViewingYear}`;
                const endYear = t.m2 < t.m1 ? stViewingYear + 1 : stViewingYear;
                const endDateStr = `${pad(t.d2)}/${pad(t.m2)}/${endYear}`;
                const idx = termsAll.findIndex((x) => x.slug === t.slug);

                return `
                    <article
                        class="util-bento-item ${isCur ? "is-current-highlight" : ""} has-bento-tooltip"
                        data-term-anim="${escapeHtml(t.animGroup || "wind")}"
                        data-st-idx="${idx}"
                        data-st-slug="${escapeHtml(t.slug)}"
                        role="button"
                        tabindex="0"
                        aria-label="Tiết ${escapeHtml(t.name)}, ${startDateStr}, ${escapeHtml(t.season)}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            <img src="${iconPath}" alt="" class="util-bento-item__watermark" />
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered">
                                <img src="${iconPath}" alt="" aria-hidden="true" />
                            </span>
                            <span class="util-bento-item__badge">${pad(t.d1)}/${pad(t.m1)} – ${pad(t.d2)}/${pad(t.m2)}</span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">Tiết ${escapeHtml(t.name)}${isCur ? " • Hiện tại" : ""}</strong>
                            <span class="util-bento-item__sub">${escapeHtml(t.season)}</span>
                        </div>
                        <p class="util-bento-item__desc">${escapeHtml(t.meaning)}</p>
                        <footer class="util-bento-item__foot">
                            <span>Xem dưỡng sinh &amp; hành sự</span>
                            <span aria-hidden="true">&#8594;</span>
                        </footer>
                        ${Shared.buildTooltipHtml(t, {
                            title: `Tiết ${t.name} (${startDateStr} – ${endDateStr})`,
                            desc: `${t.meaning} ${t.advice}`,
                            tagLabel: `✦ Bấm để mở thẻ chi tiết Tiết ${t.name}`,
                        })}
                    </article>
                `;
            })
            .join("");
    };

    // ==================== MỤC 7: TÍNH KHOẢNG CÁCH & CỘNG / TRỪ NGÀY ====================
    let dateCalcMode = "add";
    let ddStartPicker = null;
    let ddEndPicker = null;
    let asBasePicker = null;

    const calcCalendarBreakdown = (startDate, endDate) => {
        let a = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        let b = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        let direction = 0;

        if (b > a) {
            direction = 1;
        } else if (b < a) {
            direction = -1;
            [a, b] = [b, a];
        }

        let years = b.getFullYear() - a.getFullYear();
        let months = b.getMonth() - a.getMonth();
        if (b.getDate() < a.getDate()) months -= 1;
        if (months < 0) {
            years -= 1;
            months += 12;
        }

        const anchorYear = a.getFullYear() + years;
        const anchorMonth = a.getMonth() + months;
        const anchorMaxDay = new Date(anchorYear, anchorMonth + 1, 0).getDate();
        const anchorDate = new Date(anchorYear, anchorMonth, Math.min(a.getDate(), anchorMaxDay));
        const days = Math.max(0, Math.round((b - anchorDate) / 86400000));

        return { years, months, days, direction };
    };

    const computeDateDiff = () => {
        if (!ddStartPicker || !ddEndPicker) return;
        const s = ddStartPicker.getState();
        const e = ddEndPicker.getState();

        const d1 = new Date(s.year, s.month - 1, s.day);
        const d2 = new Date(e.year, e.month - 1, e.day);
        const totalDays = Math.round(Math.abs(d2 - d1) / 86400000);
        const totalHours = totalDays * 24;
        const totalMins = totalHours * 60;
        const weeks = Math.floor(totalDays / 7);
        const months = Math.floor(totalDays / 30.4375);
        const years = Math.floor(totalDays / 365.25);

        const bd = calcCalendarBreakdown(d1, d2);
        const parts = [];
        if (bd.years > 0) parts.push(`${bd.years} năm`);
        if (bd.months > 0) parts.push(`${bd.months} tháng`);
        if (bd.days > 0 || !parts.length) parts.push(`${bd.days} ngày`);

        const dirTag =
            bd.direction > 0
                ? "Mốc kết thúc sau mốc bắt đầu"
                : bd.direction < 0
                  ? "Mốc kết thúc trước mốc bắt đầu"
                  : "Hai mốc trùng nhau";

        setText("dd-breakdown-tag", dirTag);
        setText("dd-breakdown-text", parts.join(" "));
        setText("dd-val-years", String(years));
        setText("dd-val-months", String(months));
        setText("dd-val-weeks", weeks.toLocaleString("vi-VN"));
        setText("dd-val-days", totalDays.toLocaleString("vi-VN"));
        setText("dd-val-hours", totalHours.toLocaleString("vi-VN"));
        setText("dd-val-minutes", totalMins.toLocaleString("vi-VN"));
        setText("dd-total-days-badge", `Tổng cộng: ${totalDays.toLocaleString("vi-VN")} ngày`);

        if (window.LunarEngine) {
            const l1 = window.LunarEngine.getFullDayInfo(s.day, s.month, s.year);
            const l2 = window.LunarEngine.getFullDayInfo(e.day, e.month, e.year);
            setText(
                "dd-start-lunar-hint",
                `Âm lịch: ${pad(l1.lunarDay)}/${pad(l1.lunarMonth)}/${l1.lunarYear}${l1.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l1.dayCanChi} (${l1.dayNapAm})`,
            );
            setText(
                "dd-end-lunar-hint",
                `Âm lịch: ${pad(l2.lunarDay)}/${pad(l2.lunarMonth)}/${l2.lunarYear}${l2.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l2.dayCanChi} (${l2.dayNapAm})`,
            );
        }
    };

    const sanitizeStepperInt = (id, maxVal) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const parsed = Math.floor(Number(el.value));
        const safe = Number.isFinite(parsed) ? Math.min(maxVal, Math.max(0, parsed)) : 0;
        if (String(safe) !== el.value && el.value !== "") el.value = String(safe);
        return safe;
    };

    const syncAddSubPresetActive = (yOff, mOff, wOff, dOff) => {
        document.querySelectorAll("#as-presets-bar [data-as-d]").forEach((btn) => {
            const isMatch =
                Number(btn.dataset.asY) === yOff &&
                Number(btn.dataset.asM) === mOff &&
                Number(btn.dataset.asW) === wOff &&
                Number(btn.dataset.asD) === dOff;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const computeDateAddSub = () => {
        if (!asBasePicker) return;
        const b = asBasePicker.getState();
        const yOff = sanitizeStepperInt("as-years", 100);
        const mOff = sanitizeStepperInt("as-months", 120);
        const wOff = sanitizeStepperInt("as-weeks", 500);
        const dOff = sanitizeStepperInt("as-days", 10000);

        syncAddSubPresetActive(yOff, mOff, wOff, dOff);

        const dir = dateCalcMode === "sub" ? -1 : 1;
        const target = new Date(b.year + dir * yOff, b.month - 1 + dir * mOff, b.day + dir * (wOff * 7 + dOff));
        const ty = target.getFullYear();
        const tm = target.getMonth() + 1;
        const td = target.getDate();

        const fullVi = new Intl.DateTimeFormat("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(target);

        setText(
            "as-res-mode-tag",
            dateCalcMode === "sub" ? "Kết quả sau khi trừ thời gian" : "Kết quả sau khi cộng thêm thời gian",
        );
        setText("as-res-solar", `${fullVi} Dương lịch`);
        setAttr("as-res-link", "href", `./day.html?date=${ty}-${pad(tm)}-${pad(td)}`);

        if (window.LunarEngine) {
            const baseInfo = window.LunarEngine.getFullDayInfo(b.day, b.month, b.year);
            setText(
                "as-base-lunar-hint",
                `Âm lịch mốc bắt đầu: ${pad(baseInfo.lunarDay)}/${pad(baseInfo.lunarMonth)}/${baseInfo.lunarYear}${baseInfo.lunarLeap ? " (Nhuận)" : ""} • Ngày ${baseInfo.dayCanChi}`,
            );

            const info = window.LunarEngine.getFullDayInfo(td, tm, ty);
            const fortuneText = info.fortuneStatus === "good" ? "Ngày Hoàng Đạo" : "Ngày Hắc Đạo";
            setText(
                "as-res-lunar",
                `Nhằm ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${info.lunarLeap ? " (Nhuận)" : ""} Âm lịch • Năm ${info.yearCanChi} • Ngày ${info.dayCanChi} (${info.dayNapAm}) • ${fortuneText}`,
            );
        }
    };

    Hub.onRouteChange(({ cat, sub }) => {
        if (cat !== "datediff") return;
        const panel = document.querySelector('.util-panel[data-panel-cat="datediff"]');
        if (!panel) return;

        dateCalcMode = sub === "sub" ? "sub" : "add";
        const diffSub = panel.querySelector('[data-subpanel="diff"]');
        const addSub = panel.querySelector('[data-subpanel="add-sub"]');
        if (diffSub) diffSub.hidden = sub !== "diff";
        if (addSub) addSub.hidden = sub === "diff";

        const actionWord = dateCalcMode === "sub" ? "trừ" : "cộng";
        setText(
            "as-panel-title",
            dateCalcMode === "sub"
                ? "Trừ Ngày & Tra Cứu Âm Lịch Ngày Đích"
                : "Cộng Thêm Ngày & Tra Cứu Âm Lịch Ngày Đích",
        );
        setText("as-label-years", `Số năm ${actionWord}`);
        setText("as-label-months", `Số tháng ${actionWord}`);
        setText("as-label-weeks", `Số tuần ${actionWord}`);
        setText("as-label-days", `Số ngày ${actionWord}`);
        computeDateAddSub();
    });

    Hub.registerModalHandler((e) => {
        const convCard = e.target.closest("[data-conv-card]");
        if (convCard) {
            openConverterCardModal(convCard.dataset.convCard);
            return true;
        }

        const stCard = e.target.closest("[data-st-slug], [data-st-idx]");
        if (stCard && window.SolarTermsShared) {
            const Shared = window.SolarTermsShared;
            const term = stCard.dataset.stSlug
                ? Shared.getTerm(stCard.dataset.stSlug)
                : Shared.TERMS_24[Number(stCard.dataset.stIdx)];
            if (!term) return true;

            const startDate = `${pad(term.d1)}/${pad(term.m1)}/${stViewingYear}`;
            const endYear = term.m2 < term.m1 ? stViewingYear + 1 : stViewingYear;
            const endDate = `${pad(term.d2)}/${pad(term.m2)}/${endYear}`;

            if (window.TermModal) {
                Shared.openTermModal(term, {
                    year: stViewingYear,
                    startDate,
                    endDate,
                    yearCanChi: getYearCanChi(stViewingYear),
                });
            } else {
                openUtilModal({
                    category: `Nhị Thập Tứ Tiết Khí • Năm ${stViewingYear}`,
                    title: `Tiết ${term.name} (${startDate})`,
                    visualHtml: `<img src="./assets/icons/weather/${term.icon}" alt="" /><strong>${escapeHtml(term.season)}</strong>`,
                    isFilteredVisual: true,
                    pills: [term.season, `Bắt đầu: ${startDate}`, `Kết thúc: ${endDate}`],
                    desc: term.meaning,
                    advice: term.advice,
                    actionHref: `./day.html?date=${stViewingYear}-${pad(term.m1)}-${pad(term.d1)}`,
                    actionLabel: `Xem lịch ngày ${startDate}`,
                });
            }
            return true;
        }

        return false;
    });

    Hub.registerModule(() => {
        const now = new Date();
        const todayObj = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
        stViewingYear = now.getFullYear();

        // Tab 2 dùng chung createBentoDatePicker (chuẩn .bento-picker Hướng A + có label)
        ucDatePicker = createBentoDatePicker(
            "uc-date-pickers",
            { ...todayObj, mode: "solar", isLeap: false },
            renderInlineConverter,
            { showLabels: true, alignYearRight: true },
        );

        // Tab 7 dùng chung createBentoDatePicker (chuẩn .bento-picker Hướng A)
        ddStartPicker = createBentoDatePicker("dd-start-pickers", todayObj, computeDateDiff, { alignYearRight: false });
        ddEndPicker = createBentoDatePicker("dd-end-pickers", { day: 17, month: 2, year: 2027 }, computeDateDiff, {
            alignYearRight: true,
        });
        asBasePicker = createBentoDatePicker("as-base-pickers", todayObj, computeDateAddSub, { alignYearRight: false });

        syncUcModeControls();
        renderInlineConverter();
        renderSolarTermsPanel();
        computeDateDiff();
        computeDateAddSub();

        // Sự kiện Mục 2: Đổi ngày
        document.getElementById("uc-mode-segmented")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-mode]");
            if (!btn) return;
            ucMode = btn.dataset.ucMode || "solar2lunar";
            if (ucMode === "solar2lunar") ucIsLeap = false;
            syncUcModeControls();
            ucDatePicker?.setState({ mode: ucMode === "lunar2solar" ? "lunar" : "solar", isLeap: ucIsLeap });
            renderInlineConverter();
        });

        document.getElementById("uc-leap-toggle")?.addEventListener("click", () => {
            ucIsLeap = !ucIsLeap;
            syncUcModeControls();
            ucDatePicker?.setState({ isLeap: ucIsLeap });
            renderInlineConverter();
        });

        document.getElementById("uc-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            ucMode = "solar2lunar";
            ucIsLeap = false;
            syncUcModeControls();
            ucDatePicker?.setState({
                day: t.getDate(),
                month: t.getMonth() + 1,
                year: t.getFullYear(),
                mode: "solar",
                isLeap: false,
            });
            renderInlineConverter();
        });

        // Sự kiện Mục 3: 24 Tiết khí
        document.getElementById("st-prev-year")?.addEventListener("click", () => {
            stViewingYear--;
            renderSolarTermsPanel();
        });
        document.getElementById("st-next-year")?.addEventListener("click", () => {
            stViewingYear++;
            renderSolarTermsPanel();
        });
        document.getElementById("st-current-year")?.addEventListener("click", () => {
            stViewingYear = new Date().getFullYear();
            renderSolarTermsPanel();
        });
        document.getElementById("st-season-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-st-season]");
            if (!btn) return;
            stSeasonFilter = btn.dataset.stSeason || "all";
            document.querySelectorAll("#st-season-filters [data-st-season]").forEach((b) => {
                const isMatch = b === btn;
                b.classList.toggle("is-active", isMatch);
                b.setAttribute("aria-pressed", String(isMatch));
            });
            renderSolarTermsPanel();
        });

        // Sự kiện Mục 7: Đếm số ngày & Cộng / Trừ ngày
        document.getElementById("dd-swap-btn")?.addEventListener("click", () => {
            if (!ddStartPicker || !ddEndPicker) return;
            const sState = ddStartPicker.getState();
            const eState = ddEndPicker.getState();
            ddStartPicker.setState(eState);
            ddEndPicker.setState(sState);
            computeDateDiff();
        });

        ["as-years", "as-months", "as-weeks", "as-days"].forEach((id) => {
            const el = document.getElementById(id);
            el?.addEventListener("input", computeDateAddSub);
            el?.addEventListener("blur", () => {
                if (el.value === "") el.value = "0";
                computeDateAddSub();
            });
        });

        document.getElementById("as-presets-bar")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-as-d]");
            if (!btn) return;
            const setVal = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.value = String(val);
            };
            setVal("as-years", Number(btn.dataset.asY || 0));
            setVal("as-months", Number(btn.dataset.asM || 0));
            setVal("as-weeks", Number(btn.dataset.asW || 0));
            setVal("as-days", Number(btn.dataset.asD || 0));
            computeDateAddSub();
        });

        document.getElementById("as-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            asBasePicker?.setState({ day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() });
            computeDateAddSub();
        });
    });
})();
