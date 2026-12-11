<!-- assets/js/utilities -->

### Folder utilities (tổng 5.916 dòng)

#### util-calendar.js (776 dòng)

```js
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
```

#### util-clock.js (1097 dòng)

```js
// assets/js/utilities/util-clock.js
// Mục 1 Bento (Lazy-loaded qua templates/utilities/clock.html):
// Stopwatch (Space/L) • Countdown (Title tab, cảnh báo 10s cuối, chuông rung) • Alarm (gạt mượt, lặp 1 chạm, sửa nhanh)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { pad, escapeHtml, setText, playSoundEffect, stopCurrentAudio, isAudioPlaying } = Hub;

    const ALARMS_STORAGE_KEY = "feng_shui_util_alarms_v1";
    const CD_HISTORY_STORAGE_KEY = "feng_shui_util_cd_history_v1";
    const RING_CIRCUMFERENCE = 2 * Math.PI * 116; // viewBox 260, r = 116 -> ~728.85

    const ALARM_REPEAT_MODES = ["Hằng ngày", "Thứ 2 – Thứ 6", "Cuối tuần (T7, CN)", "Chỉ một lần"];

    const DEFAULT_ALARMS = [
        {
            id: 1,
            hour: 6,
            minute: 30,
            title: "Dậy học bài & Tập thể dục",
            repeat: "Hằng ngày",
            enabled: true,
        },
    ];

    const ICON_REPEAT_IMG = `<img src="./assets/icons/repeat.svg" alt="" aria-hidden="true" class="util-alarm-item__meta-icon" />`;
    const BASE_DOC_TITLE = document.title;

    const loadStoredList = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : fallback;
        } catch (err) {
            return fallback;
        }
    };

    const saveStoredList = (key, list) => {
        try {
            localStorage.setItem(key, JSON.stringify(list));
        } catch (err) {
            // Bỏ qua nếu bộ nhớ trình duyệt đầy
        }
    };

    let customCountdownAudioUrl = "";
    let customAlarmAudioUrl = "";

    let swTimer = null;
    let swStartTime = 0;
    let swElapsedMs = 0;
    let swRunning = false;
    let swLaps = [];

    let cdTimer = null;
    let cdTotalSec = 300;
    let cdRemainingSec = 300;
    let cdRunning = false;
    let cdHistory = loadStoredList(CD_HISTORY_STORAGE_KEY, []);

    let alarmsList = loadStoredList(ALARMS_STORAGE_KEY, DEFAULT_ALARMS);
    let editingAlarmId = null;
    let alarmClockInterval = null;
    let toggleSortTimer = null;
    let repeatSpinTimer = null;
    let testSoundResetTimer = null;
    let isShortcutsBound = false;
    const triggeredAlarmMinuteMap = new Map();

    // ==================== 1.1. HELPERS STOPWATCH ====================
    const formatStopwatch = (ms) => {
        const safeMs = Math.max(0, ms);
        const totalSec = Math.floor(safeMs / 1000);
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        const centi = Math.floor((safeMs % 1000) / 10);
        return {
            main: `${pad(h)}:${pad(m)}:${pad(s)}`,
            ms: `.${pad(centi)}`,
            compact: h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}.${pad(centi)}`,
        };
    };

    const setStopwatchState = (state) => {
        const root = document.getElementById("sw-bento-root");
        const badge = document.getElementById("sw-head-badge");
        if (root) root.dataset.clockState = state;
        if (badge) badge.dataset.clockState = state;
    };

    const renderStopwatchLaps = () => {
        const body = document.getElementById("sw-laps-body");
        if (!body) return;

        setText("sw-stat-count", pad(swLaps.length));

        if (!swLaps.length) {
            setText("sw-stat-best", "--:--.--");
            setText("sw-stat-best-tag", "Chưa có");
            setText("sw-stat-worst", "--:--.--");
            setText("sw-stat-worst-tag", "Chưa có");
            setText("sw-stat-avg", "--:--.--");
            body.innerHTML = `<p class="util-data-table__empty">Chưa có vòng nào. Nhấn <strong>Bắt đầu</strong> và <strong>Ngắt (Vòng)</strong> để xem phân tích tốc độ.</p>`;
            return;
        }

        let bestLap = swLaps[0];
        let worstLap = swLaps[0];
        let sumLapMs = 0;

        swLaps.forEach((l) => {
            sumLapMs += l.lapMs;
            if (l.lapMs < bestLap.lapMs) bestLap = l;
            if (l.lapMs > worstLap.lapMs) worstLap = l;
        });

        const avgMs = sumLapMs / swLaps.length;
        const maxLapMs = Math.max(1, worstLap.lapMs);

        setText("sw-stat-best", formatStopwatch(bestLap.lapMs).compact);
        setText("sw-stat-best-tag", `Vòng #${pad(bestLap.idx)}`);
        setText("sw-stat-worst", formatStopwatch(worstLap.lapMs).compact);
        setText("sw-stat-worst-tag", `Vòng #${pad(worstLap.idx)}`);
        setText("sw-stat-avg", formatStopwatch(avgMs).compact);

        body.innerHTML = swLaps
            .map((l) => {
                let rank = "normal";
                let rankLabel = "";
                if (swLaps.length >= 2 && l.idx === bestLap.idx) {
                    rank = "best";
                    rankLabel = "Nhanh nhất";
                } else if (swLaps.length >= 2 && l.idx === worstLap.idx) {
                    rank = "worst";
                    rankLabel = "Chậm nhất";
                }
                const ratio = Math.max(10, Math.round((l.lapMs / maxLapMs) * 100));

                return `
                    <div class="util-sw-lap-row" role="listitem" data-lap-rank="${rank}">
                        <div class="util-sw-lap-row__top">
                            <span class="util-sw-lap-row__left">
                                <strong>Vòng #${pad(l.idx)}</strong>
                                ${rankLabel ? `<span class="util-sw-lap-row__badge">${rankLabel}</span>` : ""}
                            </span>
                            <div class="util-sw-lap-row__times">
                                <span>+${l.lapStr}</span>
                                <small>${l.totalStr}</small>
                            </div>
                        </div>
                        <div class="util-sw-lap-row__bar" aria-hidden="true">
                            <div class="util-sw-lap-row__bar-fill" style="--lap-ratio:${ratio}%"></div>
                        </div>
                    </div>
                `;
            })
            .join("");
    };

    // ==================== 1.2. HELPERS COUNTDOWN (TITLE TAB + 10S CẢNH BÁO + CHUÔNG RUNG) ====================
    const syncDocumentTitle = (sec, active = false) => {
        if (!active) {
            document.title = BASE_DOC_TITLE;
            return;
        }
        const safeSec = Math.max(0, sec);
        const h = Math.floor(safeSec / 3600);
        const m = Math.floor((safeSec % 3600) / 60);
        const s = safeSec % 60;
        const clockStr = h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
        const title = document.getElementById("cd-input-title")?.value.trim() || "Đếm ngược";
        document.title = `[${clockStr}] ${title}`;
    };

    const syncCountdownVisual = (sec, total = cdTotalSec) => {
        const safeSec = Math.max(0, sec);
        const h = Math.floor(safeSec / 3600);
        const m = Math.floor((safeSec % 3600) / 60);
        const s = safeSec % 60;
        setText("cd-display-digits", `${pad(h)}:${pad(m)}:${pad(s)}`);

        const ratio = total > 0 ? Math.min(1, Math.max(0, safeSec / total)) : 0;
        const pct = Math.round(ratio * 100);
        setText("cd-progress-pct", `${pct}%`);

        const ring = document.getElementById("cd-progress-ring");
        if (ring) {
            ring.style.strokeDasharray = String(RING_CIRCUMFERENCE);
            ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
        }

        const root = document.getElementById("cd-bento-root");
        if (root) {
            const isWarning = cdRunning && safeSec > 0 && safeSec <= 10;
            root.dataset.clockWarning = String(isWarning);
        }

        syncDocumentTitle(safeSec, cdRunning);
    };

    const setCountdownState = (state) => {
        const root = document.getElementById("cd-bento-root");
        const badge = document.getElementById("cd-status-badge");
        const doneBell = document.getElementById("cd-done-bell");
        if (root) {
            root.dataset.clockState = state;
            if (state !== "running") root.dataset.clockWarning = "false";
        }
        if (badge) badge.dataset.clockState = state;
        if (doneBell) doneBell.hidden = state !== "done";
        if (state !== "running") syncDocumentTitle(0, false);
    };

    const renderCountdownHistory = () => {
        const histBody = document.getElementById("cd-history-body");
        const clearBtn = document.getElementById("cd-clear-history-btn");
        if (clearBtn) clearBtn.hidden = !cdHistory.length;
        if (!histBody) return;

        if (!cdHistory.length) {
            histBody.innerHTML = `<p class="util-data-table__empty">Chưa có dữ liệu hẹn giờ. Nhấn <strong>Bắt đầu hẹn giờ</strong> để lưu phiên đầu tiên.</p>`;
            return;
        }
        histBody.innerHTML = cdHistory
            .slice(0, 6)
            .map(
                (item) => `
                    <article class="util-cd-history-tile">
                        <div class="util-cd-history-tile__info">
                            <strong>${escapeHtml(item.title)}</strong>
                            <small>${item.duration} • Lúc ${item.startedAt}</small>
                        </div>
                        <button
                            type="button"
                            class="util-cd-history-tile__replay"
                            data-cd-replay-sec="${item.seconds}"
                            data-cd-replay-title="${escapeHtml(item.title)}"
                            title="Nạp lại mốc ${item.duration}"
                        >
                            &#8635; Nạp lại
                        </button>
                    </article>
                `,
            )
            .join("");
    };

    // ==================== 1.3. HELPERS ALARM (LẶP 1 CHẠM + SỬA NHANH + GẠT MƯỢT) ====================
    const isAlarmScheduledOnDay = (repeat, jsDayOfWeek) => {
        if (repeat === "Thứ 2 – Thứ 6") return jsDayOfWeek >= 1 && jsDayOfWeek <= 5;
        if (repeat === "Cuối tuần (T7, CN)") return jsDayOfWeek === 0 || jsDayOfWeek === 6;
        return true;
    };

    const getNextRepeatMode = (current) => {
        const idx = ALARM_REPEAT_MODES.indexOf(current);
        return ALARM_REPEAT_MODES[(idx + 1) % ALARM_REPEAT_MODES.length];
    };

    const getMinutesUntilAlarm = (alarm, now = new Date()) => {
        const nowMin = now.getHours() * 60 + now.getMinutes();
        const targetMin = alarm.hour * 60 + alarm.minute;

        for (let dayOffset = 0; dayOffset <= 7; dayOffset++) {
            const candidateDow = (now.getDay() + dayOffset) % 7;
            if (!isAlarmScheduledOnDay(alarm.repeat, candidateDow)) continue;
            const diff = dayOffset * 24 * 60 + (targetMin - nowMin);
            if (diff > 0) return diff;
        }
        return 24 * 60;
    };

    const formatRemainMinutes = (mins) => {
        const days = Math.floor(mins / (24 * 60));
        const remAfterDays = mins % (24 * 60);
        const h = Math.floor(remAfterDays / 60);
        const m = remAfterDays % 60;
        if (days > 0) return `Còn ${days} ngày ${h} giờ`;
        if (h === 0) return `Còn ${m} phút`;
        if (m === 0) return `Còn ${h} giờ`;
        return `Còn ${h} giờ ${m} phút`;
    };

    const getAlarmPeriodMeta = (hour) => {
        if (hour >= 5 && hour < 11) return { key: "morning", label: "Buổi sáng" };
        if (hour >= 11 && hour < 14) return { key: "noon", label: "Buổi trưa" };
        if (hour >= 14 && hour < 18) return { key: "afternoon", label: "Buổi chiều" };
        if (hour >= 18 && hour < 22) return { key: "evening", label: "Buổi tối" };
        return { key: "night", label: "Đêm khuya" };
    };

    const computeAlarmBentoSpans = (count) => {
        if (count <= 0) return [];
        if (count === 1) return [12];
        if (count === 2) return [7, 5];

        const spans = [7, 5];
        const rem = count - 2;

        if (rem === 1) {
            spans.push(12);
        } else if (rem === 2) {
            spans.push(5, 7);
        } else if (rem === 4) {
            spans.push(5, 7, 7, 5);
        } else {
            const mod = rem % 3;
            const tripleCount = mod === 1 ? rem - 4 : rem - mod;
            for (let i = 0; i < tripleCount; i++) spans.push(4);
            if (mod === 2) spans.push(5, 7);
            else if (mod === 1) spans.push(5, 7, 7, 5);
        }
        return spans;
    };

    const setAlarmRepeatDropdownValue = (repeatVal) => {
        const safeVal = ALARM_REPEAT_MODES.includes(repeatVal) ? repeatVal : "Hằng ngày";
        const textEl = document.getElementById("al-repeat-text");
        if (textEl) {
            textEl.textContent = safeVal;
            textEl.dataset.repeatVal = safeVal;
        }
        document.querySelectorAll("[data-al-repeat]").forEach((b) => {
            const isSel = b.dataset.alRepeat === safeVal;
            b.classList.toggle("is-selected", isSel);
            b.setAttribute("aria-selected", String(isSel));
        });
    };

    const syncAlarmComposerPreview = ({ padInputs = false } = {}) => {
        const hEl = document.getElementById("al-input-hour");
        const mEl = document.getElementById("al-input-minute");
        const h = Math.min(23, Math.max(0, Number(hEl?.value || 0)));
        const m = Math.min(59, Math.max(0, Number(mEl?.value || 0)));
        if (padInputs) {
            if (hEl) hEl.value = pad(h);
            if (mEl) mEl.value = pad(m);
        }
        setText("al-preview-time", `${pad(h)}:${pad(m)}`);
    };

    const exitAlarmEditMode = () => {
        editingAlarmId = null;
        const composer = document.getElementById("al-composer-box");
        const cancelBtn = document.getElementById("al-cancel-edit-btn");
        const addBtn = document.getElementById("al-add-btn");
        if (composer) composer.dataset.editing = "false";
        if (cancelBtn) cancelBtn.hidden = true;
        if (addBtn) addBtn.innerHTML = "<span>+ Lưu báo thức</span>";
        setText("al-composer-mode-label", "Thiết lập giờ báo thức");
        document.querySelectorAll(".util-alarm-item[data-editing='true']").forEach((el) => {
            el.dataset.editing = "false";
        });
    };

    const enterAlarmEditMode = (alarm) => {
        if (!alarm) return;
        editingAlarmId = alarm.id;

        const hEl = document.getElementById("al-input-hour");
        const mEl = document.getElementById("al-input-minute");
        const titleEl = document.getElementById("al-input-title");
        const composer = document.getElementById("al-composer-box");
        const cancelBtn = document.getElementById("al-cancel-edit-btn");
        const addBtn = document.getElementById("al-add-btn");

        if (hEl) hEl.value = pad(alarm.hour);
        if (mEl) mEl.value = pad(alarm.minute);
        if (titleEl) titleEl.value = alarm.title || "";
        setAlarmRepeatDropdownValue(alarm.repeat || "Hằng ngày");
        syncAlarmComposerPreview({ padInputs: true });

        if (composer) {
            composer.dataset.editing = "true";
            composer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        if (cancelBtn) cancelBtn.hidden = false;
        if (addBtn) addBtn.innerHTML = "<span>Cập nhật báo thức</span>";
        setText("al-composer-mode-label", `Đang sửa báo thức ${pad(alarm.hour)}:${pad(alarm.minute)}`);

        document.querySelectorAll(".util-alarm-item").forEach((el) => {
            el.dataset.editing = String(Number(el.dataset.alarmId) === editingAlarmId);
        });
    };

    const updateAlarmHeroSummary = (now = new Date()) => {
        const heroEl = document.getElementById("al-next-hero");
        const activeAlarms = alarmsList
            .filter((a) => a.enabled)
            .map((a) => ({ ...a, remainMin: getMinutesUntilAlarm(a, now) }))
            .sort((a, b) => a.remainMin - b.remainMin);

        const nextAlarm = activeAlarms[0] || null;

        setText("al-active-count", `${activeAlarms.length} đang bật`);
        setText(
            "al-total-hint",
            alarmsList.length
                ? `${alarmsList.length} báo thức • Bấm giờ để sửa nhanh • Bấm chế độ lặp để đổi 1 chạm`
                : "Chưa có báo thức",
        );

        if (heroEl) heroEl.dataset.empty = String(!nextAlarm);
        if (nextAlarm) {
            setText("al-next-time", `${pad(nextAlarm.hour)}:${pad(nextAlarm.minute)}`);
            setText("al-next-title", nextAlarm.title);
            setText("al-next-countdown", `${formatRemainMinutes(nextAlarm.remainMin)} nữa đổ chuông`);
        } else {
            setText("al-next-time", "--:--");
            setText("al-next-title", "Chưa có báo thức nào đang bật");
            setText("al-next-countdown", "Bật hoặc thêm báo thức ở bên phải");
        }

        return nextAlarm;
    };

    const renderAlarmsList = () => {
        const container = document.getElementById("al-list-container");
        if (!container) return;

        const now = new Date();
        const nextAlarm = updateAlarmHeroSummary(now);

        if (!alarmsList.length) {
            container.innerHTML = `<p class="util-data-table__empty">Chưa có báo thức nào. Thiết lập giờ và nhấn <strong>+ Lưu báo thức</strong> ở trên.</p>`;
            return;
        }

        const sortedAlarms = [...alarmsList].sort((a, b) => {
            if (a.enabled !== b.enabled) return a.enabled ? -1 : 1;
            return getMinutesUntilAlarm(a, now) - getMinutesUntilAlarm(b, now);
        });

        const bentoSpans = computeAlarmBentoSpans(sortedAlarms.length);

        container.innerHTML = sortedAlarms
            .map((a, idx) => {
                const isNext = Boolean(nextAlarm && a.id === nextAlarm.id);
                const isEditing = editingAlarmId === a.id;
                const remainMin = getMinutesUntilAlarm(a, now);
                const period = getAlarmPeriodMeta(a.hour);
                const timeStr = `${pad(a.hour)}:${pad(a.minute)}`;
                const colSpan = bentoSpans[idx] || 4;
                const repeatLabel = a.repeat || "Hằng ngày";

                return `
                    <article
                        class="util-alarm-item ${a.enabled ? "" : "is-disabled"}"
                        data-alarm-id="${a.id}"
                        data-is-next="${isNext}"
                        data-editing="${isEditing}"
                        data-bento-span="${colSpan}"
                        data-alarm-period="${period.key}"
                    >
                        <div class="util-alarm-item__head">
                            <span class="util-alarm-item__period">${period.label}</span>
                            ${isNext ? `<span class="util-alarm-item__next-tag">Sắp kêu</span>` : ""}
                        </div>

                        <div class="util-alarm-item__main">
                            <button
                                type="button"
                                class="util-alarm-item__edit-trigger"
                                data-edit-alarm="${a.id}"
                                aria-label="Chỉnh sửa báo thức ${timeStr} - ${escapeHtml(a.title)}"
                                title="Bấm để nạp lên khung phía trên chỉnh sửa"
                            >
                                <strong class="util-alarm-item__time">${timeStr}</strong>
                                <span class="util-alarm-item__title">${escapeHtml(a.title)}</span>
                            </button>
                            <span class="util-alarm-item__remain">
                                ${a.enabled ? formatRemainMinutes(remainMin) : "Đang tạm tắt"}
                            </span>
                        </div>

                        <footer class="util-alarm-item__foot">
                            <button
                                type="button"
                                class="util-alarm-item__meta"
                                data-cycle-repeat="${a.id}"
                                aria-label="Chế độ lặp: ${escapeHtml(repeatLabel)}. Bấm để đổi sang chế độ tiếp theo"
                                title="Bấm để đổi nhanh chế độ lặp lại"
                            >
                                ${ICON_REPEAT_IMG}
                                <span>${escapeHtml(repeatLabel)}</span>
                            </button>
                            <div class="util-alarm-item__right">
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked="${a.enabled}"
                                    class="util-alarm-item__toggle ${a.enabled ? "is-on" : ""}"
                                    data-toggle-alarm="${a.id}"
                                    aria-label="Bật hoặc tắt báo thức ${timeStr}"
                                    title="Bật / Tắt báo thức ${timeStr}"
                                ></button>
                                <button
                                    type="button"
                                    class="util-alarm-item__del"
                                    data-del-alarm="${a.id}"
                                    aria-label="Xóa báo thức ${timeStr}"
                                    title="Xóa báo thức"
                                >
                                    <img
                                        src="./assets/icons/trash.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="util-alarm-item__del-icon"
                                    />
                                </button>
                            </div>
                        </footer>
                    </article>
                `;
            })
            .join("");
    };

    const toggleTestSound = (btnEl, customUrl, soundIconId) => {
        if (!btnEl) return;

        const setBtnLabel = (btn, text) => {
            const span = btn.querySelector("span");
            if (span) span.textContent = text;
        };

        const resetAllTestState = () => {
            clearTimeout(testSoundResetTimer);
            document.querySelectorAll("#cd-test-sound-btn, #al-test-sound-btn").forEach((b) => {
                b.dataset.testing = "false";
                setBtnLabel(b, "Nghe thử");
            });
            document.querySelectorAll("#cd-sound-icon, #al-sound-icon").forEach((icon) => {
                icon.classList.remove("is-ringing");
            });
        };

        if (btnEl.dataset.testing === "true" && isAudioPlaying()) {
            stopCurrentAudio();
            resetAllTestState();
            return;
        }

        resetAllTestState();
        btnEl.dataset.testing = "true";
        document.getElementById(soundIconId)?.classList.add("is-ringing");

        if (customUrl) {
            setBtnLabel(btnEl, "Dừng nhạc");
            playSoundEffect(customUrl, { onEnded: resetAllTestState });
        } else {
            playSoundEffect("");
            testSoundResetTimer = setTimeout(resetAllTestState, 1000);
        }
    };

    // ==================== 1.4. PHÍM TẮT NHANH (SPACE / L) ====================
    const bindKeyboardShortcuts = () => {
        if (isShortcutsBound) return;
        isShortcutsBound = true;

        document.addEventListener("keydown", (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;

            const mainEl = document.getElementById("main");
            if (!mainEl || mainEl.dataset.activeCat !== "clock") return;

            const modal = document.getElementById("util-detail-modal");
            const searchModal = document.getElementById("quick-search-modal");
            if ((modal && !modal.hidden) || (searchModal && !searchModal.hidden)) return;

            const tag = e.target?.tagName?.toLowerCase();
            if (tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable) return;

            const activeSub = mainEl.dataset.activeSub;
            if (e.code === "Space") {
                if (activeSub === "stopwatch") {
                    e.preventDefault();
                    document.getElementById("sw-start-btn")?.click();
                } else if (activeSub === "timer") {
                    e.preventDefault();
                    document.getElementById("cd-start-btn")?.click();
                }
            } else if (e.key.toLowerCase() === "l" && activeSub === "stopwatch") {
                const lapBtn = document.getElementById("sw-lap-btn");
                if (lapBtn && !lapBtn.disabled) {
                    e.preventDefault();
                    lapBtn.click();
                }
            }
        });
    };

    // ==================== ĐĂNG KÝ MODULE THEO KHÓA "clock" ====================
    Hub.registerModule("clock", () => {
        renderStopwatchLaps();
        syncCountdownVisual(cdRemainingSec, cdTotalSec);
        renderCountdownHistory();
        syncAlarmComposerPreview({ padInputs: true });
        renderAlarmsList();
        bindKeyboardShortcuts();

        // ---------- 1.1. ĐỒNG HỒ BẤM GIỜ ----------
        const swStartBtn = document.getElementById("sw-start-btn");
        const swLapBtn = document.getElementById("sw-lap-btn");
        const swResetBtn = document.getElementById("sw-reset-btn");

        if (swStartBtn) {
            swStartBtn.onclick = () => {
                if (!swRunning) {
                    swRunning = true;
                    swStartTime = performance.now() - swElapsedMs;
                    swStartBtn.innerHTML = "<span>&#10074;&#10074; Tạm dừng</span>";
                    if (swLapBtn) swLapBtn.disabled = false;
                    setStopwatchState("running");
                    setText("sw-status-text", "Đang bấm giờ...");
                    setText("sw-head-badge", "Đang chạy");
                    swTimer = setInterval(() => {
                        swElapsedMs = performance.now() - swStartTime;
                        const fmt = formatStopwatch(swElapsedMs);
                        setText("sw-main-display", fmt.main);
                        setText("sw-ms-display", fmt.ms);
                    }, 30);
                } else {
                    swRunning = false;
                    clearInterval(swTimer);
                    swStartBtn.innerHTML = "<span>&#9654; Tiếp tục</span>";
                    setStopwatchState("paused");
                    setText("sw-status-text", "Đang tạm dừng");
                    setText("sw-head-badge", "Tạm dừng");
                }
            };
        }

        if (swLapBtn) {
            swLapBtn.onclick = () => {
                if (!swRunning) return;
                const prevTotalMs = swLaps[0]?.totalMs || 0;
                const lapMs = Math.max(10, swElapsedMs - prevTotalMs);
                const lapFmt = formatStopwatch(lapMs);
                const totalFmt = formatStopwatch(swElapsedMs);
                swLaps.unshift({
                    idx: swLaps.length + 1,
                    lapMs,
                    totalMs: swElapsedMs,
                    lapStr: `${lapFmt.main}${lapFmt.ms}`,
                    totalStr: `${totalFmt.main}${totalFmt.ms}`,
                });
                renderStopwatchLaps();
            };
        }

        if (swResetBtn) {
            swResetBtn.onclick = () => {
                swRunning = false;
                clearInterval(swTimer);
                swElapsedMs = 0;
                swLaps = [];
                setStopwatchState("idle");
                setText("sw-main-display", "00:00:00");
                setText("sw-ms-display", ".00");
                setText("sw-status-text", "Sẵn sàng bấm giờ");
                setText("sw-head-badge", "Chuẩn 1/100s");
                if (swStartBtn) swStartBtn.innerHTML = "<span>&#9654; Bắt đầu</span>";
                if (swLapBtn) swLapBtn.disabled = true;
                renderStopwatchLaps();
            };
        }

        // ---------- 1.2. ĐỒNG HỒ ĐẾM NGƯỢC ----------
        const cdStartBtn = document.getElementById("cd-start-btn");

        const applyCountdownInputs = (totalSec, customTitle = "") => {
            const safeTotal = Math.max(0, Number(totalSec) || 0);
            cdTimer = null;
            cdTotalSec = Math.max(1, safeTotal);
            cdRemainingSec = safeTotal;
            const hEl = document.getElementById("cd-input-hours");
            const mEl = document.getElementById("cd-input-minutes");
            const sEl = document.getElementById("cd-input-seconds");
            const titleEl = document.getElementById("cd-input-title");
            if (hEl) hEl.value = String(Math.floor(safeTotal / 3600));
            if (mEl) mEl.value = String(Math.floor((safeTotal % 3600) / 60));
            if (sEl) sEl.value = String(safeTotal % 60);
            if (customTitle && titleEl) titleEl.value = customTitle;
            if (cdStartBtn) cdStartBtn.innerHTML = "<span>&#9654; Bắt đầu hẹn giờ</span>";
            syncCountdownVisual(cdRemainingSec, cdTotalSec);
        };

        ["cd-input-hours", "cd-input-minutes", "cd-input-seconds"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", () => {
                if (cdRunning) return;
                cdTimer = null;
                const h = Number(document.getElementById("cd-input-hours")?.value || 0);
                const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
                const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
                cdRemainingSec = Math.max(0, h * 3600 + m * 60 + s);
                cdTotalSec = Math.max(1, cdRemainingSec);
                if (cdStartBtn) cdStartBtn.innerHTML = "<span>&#9654; Bắt đầu hẹn giờ</span>";
                setCountdownState("idle");
                syncCountdownVisual(cdRemainingSec, cdTotalSec);
                document.querySelectorAll("[data-cd-preset]").forEach((c) => {
                    const isMatch = Number(c.dataset.cdPreset) === cdRemainingSec;
                    c.classList.toggle("is-active", isMatch);
                    c.setAttribute("aria-pressed", String(isMatch));
                });
            });
        });

        document.querySelectorAll("[data-cd-preset]").forEach((tile) => {
            tile.onclick = () => {
                if (cdRunning) return;
                document.querySelectorAll("[data-cd-preset]").forEach((c) => {
                    const isMatch = c === tile;
                    c.classList.toggle("is-active", isMatch);
                    c.setAttribute("aria-pressed", String(isMatch));
                });
                applyCountdownInputs(Number(tile.dataset.cdPreset || 300));
                setCountdownState("idle");
                setText("cd-status-badge", "Đang chờ");
                setText("cd-end-at-label", "Sẵn sàng đếm ngược");
            };
        });

        document.getElementById("cd-history-body")?.addEventListener("click", (e) => {
            const replayBtn = e.target.closest("[data-cd-replay-sec]");
            if (!replayBtn || cdRunning) return;
            applyCountdownInputs(Number(replayBtn.dataset.cdReplaySec || 300), replayBtn.dataset.cdReplayTitle || "");
            setCountdownState("idle");
            setText("cd-status-badge", "Đang chờ");
            setText("cd-end-at-label", "Đã nạp lại mốc thời gian");
        });

        document.getElementById("cd-clear-history-btn")?.addEventListener("click", () => {
            cdHistory = [];
            saveStoredList(CD_HISTORY_STORAGE_KEY, cdHistory);
            renderCountdownHistory();
        });

        const cdAudioInput = document.getElementById("cd-audio-file");
        const cdTestBtn = document.getElementById("cd-test-sound-btn");
        document.getElementById("cd-upload-sound-btn")?.addEventListener("click", () => cdAudioInput?.click());
        cdAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (customCountdownAudioUrl) URL.revokeObjectURL(customCountdownAudioUrl);
            customCountdownAudioUrl = URL.createObjectURL(file);
            setText("cd-sound-file-label", `Nhạc riêng: ${file.name}`);
            const cdSoundIcon = document.getElementById("cd-sound-icon");
            if (cdSoundIcon) cdSoundIcon.src = "./assets/icons/music.svg";
            toggleTestSound(cdTestBtn, customCountdownAudioUrl, "cd-sound-icon");
        });

        cdTestBtn?.addEventListener("click", () =>
            toggleTestSound(cdTestBtn, customCountdownAudioUrl, "cd-sound-icon"),
        );

        if (cdStartBtn) {
            cdStartBtn.onclick = () => {
                stopCurrentAudio();
                if (!cdRunning) {
                    const h = Number(document.getElementById("cd-input-hours")?.value || 0);
                    const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
                    const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
                    const title = document.getElementById("cd-input-title")?.value.trim() || "Đồng hồ đếm ngược";
                    const configuredSec = Math.max(1, h * 3600 + m * 60 + s);

                    if (!cdTimer) {
                        cdTotalSec = configuredSec;
                        cdRemainingSec = configuredSec;
                        cdHistory.unshift({
                            idx: cdHistory.length + 1,
                            title,
                            seconds: configuredSec,
                            duration: `${pad(Math.floor(configuredSec / 3600))}:${pad(Math.floor((configuredSec % 3600) / 60))}:${pad(configuredSec % 60)}`,
                            startedAt: new Date().toLocaleTimeString("vi-VN"),
                        });
                        cdHistory = cdHistory.slice(0, 12);
                        saveStoredList(CD_HISTORY_STORAGE_KEY, cdHistory);
                        renderCountdownHistory();
                    }

                    const finishTime = new Date(Date.now() + cdRemainingSec * 1000);
                    setText(
                        "cd-end-at-label",
                        `Kết thúc lúc ${pad(finishTime.getHours())}:${pad(finishTime.getMinutes())}:${pad(finishTime.getSeconds())}`,
                    );

                    cdRunning = true;
                    setCountdownState("running");
                    setText("cd-active-title-label", title);
                    setText("cd-status-badge", "Đang đếm ngược");
                    cdStartBtn.innerHTML = "<span>&#10074;&#10074; Tạm dừng</span>";
                    syncCountdownVisual(cdRemainingSec, cdTotalSec);

                    cdTimer = setInterval(() => {
                        cdRemainingSec = Math.max(0, cdRemainingSec - 1);
                        syncCountdownVisual(cdRemainingSec, cdTotalSec);
                        if (cdRemainingSec <= 0) {
                            clearInterval(cdTimer);
                            cdTimer = null;
                            cdRunning = false;
                            setCountdownState("done");
                            cdStartBtn.innerHTML = "<span>&#9654; Bắt đầu hẹn giờ</span>";
                            setText("cd-status-badge", "Đã hết giờ!");
                            setText("cd-end-at-label", "Đã hoàn tất hẹn giờ!");
                            playSoundEffect(customCountdownAudioUrl);
                        }
                    }, 1000);
                } else {
                    cdRunning = false;
                    clearInterval(cdTimer);
                    setCountdownState("paused");
                    cdStartBtn.innerHTML = "<span>&#9654; Tiếp tục</span>";
                    setText("cd-status-badge", "Tạm dừng");
                    setText("cd-end-at-label", "Đang tạm dừng");
                }
            };
        }

        document.getElementById("cd-reset-btn")?.addEventListener("click", () => {
            stopCurrentAudio();
            cdRunning = false;
            clearInterval(cdTimer);
            cdTimer = null;
            const h = Number(document.getElementById("cd-input-hours")?.value || 0);
            const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
            const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
            cdRemainingSec = h * 3600 + m * 60 + s;
            cdTotalSec = Math.max(1, cdRemainingSec);
            setCountdownState("idle");
            syncCountdownVisual(cdRemainingSec, cdTotalSec);
            if (cdStartBtn) cdStartBtn.innerHTML = "<span>&#9654; Bắt đầu hẹn giờ</span>";
            setText("cd-status-badge", "Đang chờ");
            setText("cd-end-at-label", "Nhấn Bắt đầu để đếm ngược");
        });

        // ---------- 1.3. ĐỒNG HỒ BÁO THỨC ----------
        ["al-input-hour", "al-input-minute"].forEach((id) => {
            const el = document.getElementById(id);
            el?.addEventListener("input", () => syncAlarmComposerPreview({ padInputs: false }));
            el?.addEventListener("blur", () => syncAlarmComposerPreview({ padInputs: true }));
        });

        document.querySelectorAll("[data-al-quick]").forEach((chip) => {
            chip.onclick = () => {
                const [qh, qm] = String(chip.dataset.alQuick || "06:30")
                    .split(":")
                    .map(Number);
                const hEl = document.getElementById("al-input-hour");
                const mEl = document.getElementById("al-input-minute");
                if (hEl) hEl.value = pad(qh);
                if (mEl) mEl.value = pad(qm);
                syncAlarmComposerPreview({ padInputs: true });
            };
        });

        const alAudioInput = document.getElementById("al-audio-file");
        const alTestBtn = document.getElementById("al-test-sound-btn");
        document.getElementById("al-upload-sound-btn")?.addEventListener("click", () => alAudioInput?.click());
        alAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (customAlarmAudioUrl) URL.revokeObjectURL(customAlarmAudioUrl);
            customAlarmAudioUrl = URL.createObjectURL(file);
            setText("al-sound-file-label", `Nhạc riêng: ${file.name}`);
            const alSoundIcon = document.getElementById("al-sound-icon");
            if (alSoundIcon) alSoundIcon.src = "./assets/icons/music.svg";
            toggleTestSound(alTestBtn, customAlarmAudioUrl, "al-sound-icon");
        });

        alTestBtn?.addEventListener("click", () => toggleTestSound(alTestBtn, customAlarmAudioUrl, "al-sound-icon"));

        document.getElementById("al-repeat-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-al-repeat]");
            if (!btn) return;
            e.stopPropagation();
            setAlarmRepeatDropdownValue(btn.dataset.alRepeat);
            document.getElementById("al-repeat-dropdown")?.removeAttribute("open");
        });

        let hintTimer = null;
        const showAlarmHint = (msg) => {
            const hintEl = document.getElementById("al-form-hint");
            if (!hintEl) return;
            hintEl.textContent = msg;
            hintEl.hidden = false;
            clearTimeout(hintTimer);
            hintTimer = setTimeout(() => {
                hintEl.hidden = true;
            }, 3000);
        };

        document.getElementById("al-cancel-edit-btn")?.addEventListener("click", () => {
            exitAlarmEditMode();
            showAlarmHint("Đã hủy chỉnh sửa báo thức.");
        });

        document.getElementById("al-add-btn")?.addEventListener("click", () => {
            const hour = Math.min(23, Math.max(0, Number(document.getElementById("al-input-hour")?.value || 6)));
            const minute = Math.min(59, Math.max(0, Number(document.getElementById("al-input-minute")?.value || 30)));
            const title = document.getElementById("al-input-title")?.value.trim() || "Nhắc nhở báo thức";
            const repeat = document.getElementById("al-repeat-text")?.dataset.repeatVal || "Hằng ngày";

            // Nếu đang ở chế độ sửa nhanh -> cập nhật đè đúng báo thức đó
            if (editingAlarmId !== null) {
                const targetId = editingAlarmId;
                alarmsList = alarmsList.map((a) =>
                    a.id === targetId ? { ...a, hour, minute, title, repeat, enabled: true } : a,
                );
                triggeredAlarmMinuteMap.delete(targetId);
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                exitAlarmEditMode();
                renderAlarmsList();
                showAlarmHint(
                    `Đã cập nhật báo thức ${pad(hour)}:${pad(minute)} (${formatRemainMinutes(getMinutesUntilAlarm({ hour, minute, repeat }))}).`,
                );
                return;
            }

            const duplicate = alarmsList.find(
                (a) => a.hour === hour && a.minute === minute && a.repeat === repeat && a.title === title,
            );
            if (duplicate) {
                duplicate.enabled = true;
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
                showAlarmHint(`Báo thức ${pad(hour)}:${pad(minute)} (${title}) đã có sẵn và đang được bật!`);
                return;
            }

            const newAlarm = { id: Date.now(), hour, minute, title, repeat, enabled: true };
            alarmsList.push(newAlarm);
            saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
            renderAlarmsList();
            showAlarmHint(
                `Đã lưu báo thức ${pad(hour)}:${pad(minute)} (${formatRemainMinutes(getMinutesUntilAlarm(newAlarm))}).`,
            );
        });

        document.getElementById("al-list-container")?.addEventListener("click", (e) => {
            // Bấm vào khung giờ/tên để nạp ngược lên form sửa nhanh
            const editBtn = e.target.closest("[data-edit-alarm]");
            if (editBtn) {
                const id = Number(editBtn.dataset.editAlarm);
                const target = alarmsList.find((a) => a.id === id);
                if (target) enterAlarmEditMode(target);
                return;
            }

            // Bấm 1 chạm đổi chế độ lặp + xoay icon repeat.svg trước khi sắp xếp lại
            const cycleRepeatBtn = e.target.closest("[data-cycle-repeat]");
            if (cycleRepeatBtn) {
                const id = Number(cycleRepeatBtn.dataset.cycleRepeat);
                let updatedAlarm = null;
                alarmsList = alarmsList.map((a) => {
                    if (a.id !== id) return a;
                    updatedAlarm = { ...a, repeat: getNextRepeatMode(a.repeat || "Hằng ngày") };
                    return updatedAlarm;
                });
                if (!updatedAlarm) return;

                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                const labelSpan = cycleRepeatBtn.querySelector("span");
                if (labelSpan) labelSpan.textContent = updatedAlarm.repeat;
                cycleRepeatBtn.classList.remove("is-spinning");
                void cycleRepeatBtn.offsetWidth;
                cycleRepeatBtn.classList.add("is-spinning");

                const cardEl = cycleRepeatBtn.closest(".util-alarm-item");
                const remainEl = cardEl?.querySelector(".util-alarm-item__remain");
                if (remainEl && updatedAlarm.enabled) {
                    remainEl.textContent = formatRemainMinutes(getMinutesUntilAlarm(updatedAlarm));
                }
                updateAlarmHeroSummary();
                showAlarmHint(`Đã chuyển chế độ lặp sang: ${updatedAlarm.repeat}`);

                clearTimeout(repeatSpinTimer);
                repeatSpinTimer = setTimeout(() => renderAlarmsList(), 360);
                return;
            }

            // Bật/tắt mượt: cho viên bi trượt xong (~280ms) rồi mới sắp xếp lại danh sách
            const toggleBtn = e.target.closest("[data-toggle-alarm]");
            if (toggleBtn) {
                const id = Number(toggleBtn.dataset.toggleAlarm);
                let toggledAlarm = null;
                alarmsList = alarmsList.map((a) => {
                    if (a.id !== id) return a;
                    toggledAlarm = { ...a, enabled: !a.enabled };
                    return toggledAlarm;
                });
                if (!toggledAlarm) return;

                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                toggleBtn.classList.toggle("is-on", toggledAlarm.enabled);
                toggleBtn.setAttribute("aria-checked", String(toggledAlarm.enabled));

                const cardEl = toggleBtn.closest(".util-alarm-item");
                cardEl?.classList.toggle("is-disabled", !toggledAlarm.enabled);
                const remainEl = cardEl?.querySelector(".util-alarm-item__remain");
                if (remainEl) {
                    remainEl.textContent = toggledAlarm.enabled
                        ? formatRemainMinutes(getMinutesUntilAlarm(toggledAlarm))
                        : "Đang tạm tắt";
                }
                updateAlarmHeroSummary();

                clearTimeout(toggleSortTimer);
                toggleSortTimer = setTimeout(() => renderAlarmsList(), 300);
                return;
            }

            const delBtn = e.target.closest("[data-del-alarm]");
            if (delBtn) {
                const id = Number(delBtn.dataset.delAlarm);
                alarmsList = alarmsList.filter((a) => a.id !== id);
                triggeredAlarmMinuteMap.delete(id);
                if (editingAlarmId === id) exitAlarmEditMode();
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
            }
        });

        document.getElementById("al-stop-ring-btn")?.addEventListener("click", () => {
            stopCurrentAudio();
            const banner = document.getElementById("al-ringing-banner");
            if (banner) banner.hidden = true;
        });

        document.getElementById("al-snooze-btn")?.addEventListener("click", () => {
            stopCurrentAudio();
            const banner = document.getElementById("al-ringing-banner");
            if (banner) banner.hidden = true;
            const snoozeTime = new Date(Date.now() + 5 * 60000);
            alarmsList.push({
                id: Date.now(),
                hour: snoozeTime.getHours(),
                minute: snoozeTime.getMinutes(),
                title: "Báo lại sau 5 phút (Snooze)",
                repeat: "Chỉ một lần",
                enabled: true,
            });
            saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
            renderAlarmsList();
        });

        let lastMinuteChecked = -1;
        if (alarmClockInterval) clearInterval(alarmClockInterval);
        alarmClockInterval = setInterval(() => {
            const cur = new Date();
            setText(
                "al-live-clock-pill",
                `Giờ hiện tại: ${pad(cur.getHours())}:${pad(cur.getMinutes())}:${pad(cur.getSeconds())}`,
            );

            if (cur.getMinutes() !== lastMinuteChecked) {
                lastMinuteChecked = cur.getMinutes();
                renderAlarmsList();
            }

            const minuteKey = `${cur.getFullYear()}-${cur.getMonth()}-${cur.getDate()}-${cur.getHours()}-${cur.getMinutes()}`;
            let shouldSaveAfterOneTime = false;

            alarmsList.forEach((a) => {
                if (!a.enabled) return;
                if (a.hour !== cur.getHours() || a.minute !== cur.getMinutes()) return;
                if (!isAlarmScheduledOnDay(a.repeat, cur.getDay())) return;
                if (triggeredAlarmMinuteMap.get(a.id) === minuteKey) return;

                triggeredAlarmMinuteMap.set(a.id, minuteKey);
                const banner = document.getElementById("al-ringing-banner");
                if (banner) banner.hidden = false;
                setText("al-ringing-title", `${pad(a.hour)}:${pad(a.minute)} — ${a.title}`);
                playSoundEffect(customAlarmAudioUrl);

                if (a.repeat === "Chỉ một lần") {
                    a.enabled = false;
                    shouldSaveAfterOneTime = true;
                }
            });

            if (shouldSaveAfterOneTime) {
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
            }
        }, 1000);
    });
})();
```

#### util-core.js (1123 dòng)

```js
// assets/js/utilities/util-core.js
// Lõi Utilities: Kế thừa window.AppUtils, Lazy-load template, Segmented Sub-navbar,
// Shared Lightbox (800x1200 + chiều ngược), Singleton Modal, AudioContext tái sử dụng
// & createBentoDatePicker chuẩn .bento-picker (Hướng A: tìm năm nhanh + Can Chi năm)
(() => {
    const App = window.AppUtils || {};

    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";
    const DEFAULT_CAT = "clock";
    const DEFAULT_SUB = "stopwatch";

    const CARD_IMG_EXT = "webp";
    const CARD_IMG_WIDTH = 800;
    const CARD_IMG_HEIGHT = 1200;
    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = CARD_IMG_EXT;
    const ICHING_IMG_DIR = "./assets/images/iching";
    const NUMEROLOGY_IMG_DIR = "./assets/images/numerology";
    const ICHING_ICON_DIR = "./assets/icons/iching";
    const HOROSCOPE_ICON_DIR = "./assets/icons/horoscope";

    const CAN_FALLBACK = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI_FALLBACK = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const SUB_NAV_MAP = {
        clock: [
            { id: "stopwatch", label: "Đồng hồ bấm giờ" },
            { id: "timer", label: "Đồng hồ đếm ngược" },
            { id: "alarm", label: "Đồng hồ báo thức" },
        ],
        converter: [],
        solarterm: [],
        divination: [
            { id: "iching", label: "Rút Quẻ Kinh Dịch" },
            { id: "tarot", label: "Rút Bài Tarot" },
        ],
        history: [],
        horoscope: [],
        datediff: [
            { id: "diff", label: "Đếm số ngày" },
            { id: "add", label: "+ Cộng thêm ngày" },
            { id: "sub", label: "− Trừ ngày" },
        ],
        numerology: [
            { id: "num-personal", label: "Con Số Chủ Đạo & Biểu Đồ 3x3" },
            { id: "num-calendar", label: "Tính Con Số Năng Lượng Của Ngày" },
        ],
        biorhythm: [],
        fengshui: [
            { id: "fs-all", label: "Tất cả Từ điển" },
            { id: "fs-napam", label: "Nạp Âm Ngũ Hành" },
            { id: "fs-lucdieu", label: "Khổng Minh Lục Diệu" },
            { id: "fs-bagua", label: "Bát Quái Hậu Thiên" },
        ],
    };

    const pad = App.pad || ((n, len = 2) => String(n ?? 0).padStart(len, "0"));

    const escapeHtml =
        App.escapeHtml ||
        ((str) =>
            String(str ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;"));

    const setText =
        App.setText ||
        ((target, text) => {
            const el = typeof target === "string" ? document.getElementById(target) : target;
            if (el) el.textContent = text ?? "";
        });

    const setHtml = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };

    const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
    };

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const getYearCanChi = (year) => {
        const can = window.LunarEngine?.THIEN_CAN || CAN_FALLBACK;
        const chi = window.LunarEngine?.DIA_CHI || CHI_FALLBACK;
        return `${can[(((year + 6) % 10) + 10) % 10]} ${chi[(((year + 8) % 12) + 12) % 12]}`;
    };

    const resolveCardImageUrl = (basePath, ext = CARD_IMG_EXT) => {
        if (typeof App.resolveAssetUrl === "function") return App.resolveAssetUrl(basePath, ext);
        if (!basePath) return "";
        const normalized = String(basePath).trim().startsWith("/")
            ? `.${String(basePath).trim()}`
            : String(basePath).trim();
        if (/\.svg$/i.test(normalized)) return normalized;
        return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
    };

    const extractArrayFromJson = (data) => {
        if (Array.isArray(data)) return data;
        if (data && typeof data === "object") {
            for (const key of ["cards", "hexagrams", "items", "data", "list", "results"]) {
                if (Array.isArray(data[key])) return data[key];
            }
            const firstArr = Object.values(data).find((v) => Array.isArray(v));
            if (firstArr) return firstArr;
        }
        return [];
    };

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${title}</strong>
            <span class="bento-tooltip__desc">${desc}</span>
            <span class="bento-tooltip__tag">${tagLabel} &#8594;</span>
        </span>
    `;

    const fetchJsonSafe = async (url, fallback) => {
        try {
            const res = await fetch(url);
            if (!res.ok) {
                console.warn(`[UtilHub] Không thể nạp ${url} (HTTP ${res.status}), dùng dữ liệu dự phòng.`);
                return fallback;
            }
            const data = await res.json();
            const list = extractArrayFromJson(data);
            return list.length ? list : fallback;
        } catch (err) {
            console.warn(`[UtilHub] Lỗi đọc/parse JSON tại ${url}:`, err.message);
            return fallback;
        }
    };

    const runSafe = (label, fn, ...args) => {
        try {
            return fn(...args);
        } catch (err) {
            console.error(`[UtilHub][${label}] Lỗi thực thi module:`, err);
            return undefined;
        }
    };

    // ==================== 1. HỆ THỐNG ÂM THANH (TÁI SỬ DỤNG AUDIOCONTEXT) ====================
    let activeAudioPlayer = null;
    let sharedAudioCtx = null;
    let bellPlayingUntil = 0;

    const isAudioPlaying = () =>
        Boolean(activeAudioPlayer && !activeAudioPlayer.paused) || Date.now() < bellPlayingUntil;

    const stopCurrentAudio = () => {
        bellPlayingUntil = 0;
        if (activeAudioPlayer) {
            activeAudioPlayer.pause();
            activeAudioPlayer.currentTime = 0;
            activeAudioPlayer = null;
        }
    };

    const playSynthesizedBell = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
                sharedAudioCtx = new AudioCtx();
            }
            if (sharedAudioCtx.state === "suspended") {
                sharedAudioCtx.resume().catch(() => {});
            }

            const now = sharedAudioCtx.currentTime;
            bellPlayingUntil = Date.now() + 950;
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
                const osc = sharedAudioCtx.createOscillator();
                const gain = sharedAudioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, now + idx * 0.14);
                gain.gain.setValueAtTime(0.2, now + idx * 0.14);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.48);
                osc.connect(gain);
                gain.connect(sharedAudioCtx.destination);
                osc.start(now + idx * 0.14);
                osc.stop(now + idx * 0.14 + 0.48);
            });
        } catch (e) {
            // Trình duyệt chặn autoplay
        }
    };

    const playSoundEffect = (customUrl = "", { onEnded } = {}) => {
        stopCurrentAudio();
        if (customUrl) {
            try {
                const player = new Audio(customUrl);
                activeAudioPlayer = player;
                player.addEventListener("ended", () => {
                    if (activeAudioPlayer === player) activeAudioPlayer = null;
                    if (typeof onEnded === "function") onEnded();
                });
                player.play().catch(() => {
                    if (activeAudioPlayer === player) activeAudioPlayer = null;
                    playSynthesizedBell();
                });
                return;
            } catch (e) {
                playSynthesizedBell();
                return;
            }
        }
        playSynthesizedBell();
    };

    // ==================== 2. SHARED CARD LIGHTBOX (KINH DỊCH, TAROT, THẦN SỐ HỌC) ====================
    let lastFocusedBeforeLightbox = null;

    const closeCardLightbox = () => {
        const lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox || !lightbox.classList.contains("is-open")) return;
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
            lastFocusedBeforeLightbox.focus();
            lastFocusedBeforeLightbox = null;
        }
    };

    const openCardLightbox = (imgSrc, captionText = "", { reversed = false, alt = "" } = {}) => {
        if (!imgSrc) return;
        let lightbox = document.getElementById("util-card-lightbox");
        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.id = "util-card-lightbox";
            lightbox.className = "util-card-lightbox";
            lightbox.setAttribute("role", "dialog");
            lightbox.setAttribute("aria-modal", "true");
            lightbox.setAttribute("aria-hidden", "true");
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
                if (e.target.closest("[data-lightbox-close]")) closeCardLightbox();
            });
        }

        lastFocusedBeforeLightbox = document.activeElement;
        const img = lightbox.querySelector(".util-card-lightbox__img");
        const cap = lightbox.querySelector(".util-card-lightbox__caption");
        if (img) {
            img.src = imgSrc;
            img.alt = alt || captionText || "Ảnh phóng to lá bài";
            img.classList.toggle("is-reversed", Boolean(reversed));
        }
        if (cap) {
            cap.textContent = captionText;
            cap.hidden = !captionText;
        }

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightbox.querySelector(".util-card-lightbox__close")?.focus();
    };

    // ==================== 3. SINGLETON MODAL (#util-detail-modal) ====================
    let modalSlideUrls = [];
    let modalSlideIdx = 0;
    let lastFocusedBeforeModal = null;

    const closeUtilModal = () => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        const mediaStage = document.getElementById("util-modal-media-stage");
        if (mediaStage) {
            mediaStage.innerHTML = "";
            mediaStage.hidden = true;
        }
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openUtilModal = ({
        category = "Tiện Ích Vạn Niên",
        title = "",
        visualHtml = "",
        isFilteredVisual = false,
        pills = [],
        box1Title = "Ý nghĩa & Nội dung chi tiết",
        desc = "",
        box2Title = "Lời khuyên ứng dụng & Ghi chú",
        advice = "",
        actionHref = "./day.html",
        actionLabel = "Xem thêm trên Lịch Ngày",
        actionTarget = "_self",
        mediaSlides = [],
        videoUrl = "",
    }) => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal) return;

        lastFocusedBeforeModal = document.activeElement;

        setText("util-modal-category", category);
        setText("util-modal-title", title);
        setText("util-modal-box1-title", box1Title);
        setText("util-modal-desc", desc);
        setText("util-modal-box2-title", box2Title);
        setText("util-modal-advice", advice);
        setText("util-modal-action-label", actionLabel);

        const actionLink = document.getElementById("util-modal-action-link");
        if (actionLink) {
            actionLink.setAttribute("href", actionHref);
            actionLink.setAttribute("target", actionTarget);
            if (actionTarget === "_blank") actionLink.setAttribute("rel", "noopener noreferrer");
            else actionLink.removeAttribute("rel");
        }

        const visualEl = document.getElementById("util-modal-visual");
        if (visualEl) {
            visualEl.classList.toggle("is-zodiac-filtered", Boolean(isFilteredVisual));
            visualEl.innerHTML = visualHtml;
        }

        const pillsEl = document.getElementById("util-modal-pills");
        if (pillsEl) {
            pillsEl.innerHTML = pills
                .map(
                    (p, i) =>
                        `<span class="day-term-modal__pill ${i === 0 ? "day-term-modal__pill--highlight" : ""}">${p}</span>`,
                )
                .join("");
        }

        const mediaStage = document.getElementById("util-modal-media-stage");
        if (mediaStage) {
            if (videoUrl) {
                mediaStage.hidden = false;
                mediaStage.innerHTML = `<video src="${videoUrl}" controls autoplay muted playsinline></video>`;
            } else if (mediaSlides && mediaSlides.length > 0) {
                modalSlideUrls = mediaSlides;
                modalSlideIdx = 0;
                mediaStage.hidden = false;
                const renderSlide = () => {
                    mediaStage.innerHTML = `
                        <img src="${modalSlideUrls[modalSlideIdx]}" alt="${escapeHtml(title)}" onerror="this.src='${DEFAULT_COVER_IMG}'" />
                        ${
                            modalSlideUrls.length > 1
                                ? `
                            <div class="util-modal-media__controls">
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-prev">&#10094; Ảnh trước</button>
                                <span class="util-modal-media__slide-btn">${modalSlideIdx + 1} / ${modalSlideUrls.length}</span>
                                <button type="button" class="util-modal-media__slide-btn" id="util-slide-next">Ảnh tiếp &#10095;</button>
                            </div>
                        `
                                : ""
                        }
                    `;
                    document.getElementById("util-slide-prev")?.addEventListener("click", () => {
                        modalSlideIdx = (modalSlideIdx - 1 + modalSlideUrls.length) % modalSlideUrls.length;
                        renderSlide();
                    });
                    document.getElementById("util-slide-next")?.addEventListener("click", () => {
                        modalSlideIdx = (modalSlideIdx + 1) % modalSlideUrls.length;
                        renderSlide();
                    });
                };
                renderSlide();
            } else {
                mediaStage.hidden = true;
                mediaStage.innerHTML = "";
            }
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("util-modal-close")?.focus();
    };

    // ==================== 4. ĐỒNG BỘ ARIA-EXPANDED & BENTO DATE PICKER (CHUẨN HƯỚNG A) ====================
    const syncDetailsAriaExpanded = (scopeEl) => {
        if (!scopeEl) return;
        scopeEl.querySelectorAll("details.bento-picker, details.bazi-picker").forEach((dd) => {
            if (dd.dataset.ariaSynced === "true") return;
            dd.dataset.ariaSynced = "true";

            const summary = dd.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(dd.open));

            dd.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(dd.open));
                if (dd.open) {
                    document
                        .querySelectorAll("details.bento-picker[open], details.bazi-picker[open]")
                        .forEach((other) => {
                            if (other !== dd) other.removeAttribute("open");
                        });
                }
            });
        });
    };

    const createBentoDatePicker = (containerId, initialDate, onChangeCallback, options = {}) => {
        const container = document.getElementById(containerId);
        if (!container) return null;

        const { showLabels = false, minYear = 1900, maxYear = 2100, alignYearRight = true, size = "" } = options;

        const state = {
            day: Number(initialDate?.day) || 15,
            month: Number(initialDate?.month) || 11,
            year: Number(initialDate?.year) || new Date().getFullYear(),
            mode: initialDate?.mode === "lunar" ? "lunar" : "solar",
            isLeap: Boolean(initialDate?.isLeap),
            yearStart: Math.floor((Number(initialDate?.year) || new Date().getFullYear()) / 12) * 12,
        };

        const dayListId = `${containerId}-day-list`;
        const monthListId = `${containerId}-month-list`;
        const yearListId = `${containerId}-year-list`;
        const sizeClass = size === "sm" ? " bento-picker--sm" : "";

        const buildYearOptionsHtml = (searchRaw = "") => {
            const q = String(searchRaw || "").trim();
            const qSlug = toSlug(q);
            let years = [];

            if (q) {
                for (let y = minYear; y <= maxYear; y++) {
                    const cc = getYearCanChi(y);
                    if (String(y).includes(q) || (qSlug && toSlug(cc).includes(qSlug))) {
                        years.push(y);
                        if (years.length >= 12) break;
                    }
                }
                if (!years.length) {
                    return `<li class="bento-picker__full-row"><button type="button" class="bento-picker__option bento-picker__option--dashed" disabled>Không tìm thấy năm "${escapeHtml(q)}"</button></li>`;
                }
            } else {
                const start = Math.max(minYear, Math.min(maxYear - 11, state.yearStart));
                state.yearStart = start;
                for (let y = start; y < start + 12 && y <= maxYear; y++) {
                    years.push(y);
                }
            }

            return years
                .map((y) => {
                    const isSel = y === state.year;
                    const cc = getYearCanChi(y);
                    return `
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="${isSel}"
                                class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}"
                                data-bp-year="${y}"
                            >
                                <span>${y}</span>
                                <small>${escapeHtml(cc)}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");
        };

        const render = () => {
            const maxDays = state.mode === "lunar" ? 30 : new Date(state.year, state.month, 0).getDate();
            if (state.day > maxDays) state.day = maxDays;

            let daysHtml = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === state.day;
                daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option ${isSel ? "is-selected" : ""}" data-bp-day="${d}">${pad(d)}</button></li>`;
            }

            let monthsHtml = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === state.month;
                monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option ${isSel ? "is-selected" : ""}" data-bp-month="${m}">Tháng ${pad(m)}</button></li>`;
            }

            const monthLabelText = `Tháng ${pad(state.month)}${state.mode === "lunar" && state.isLeap ? " (Nhuận)" : ""}`;
            const yearsHtml = buildYearOptionsHtml("");
            const yearRangeText = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;

            const dayDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="day">
                    <summary class="bento-picker__summary" aria-label="Chọn ngày, hiện tại Ngày ${pad(state.day)}" aria-expanded="false" aria-controls="${dayListId}">
                        <span class="bento-picker__summary-text">Ngày ${pad(state.day)}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--days">
                        <div class="bento-picker__head">Chọn ngày trong tháng</div>
                        <ul class="bento-picker__grid bento-picker__grid--days" id="${dayListId}" role="listbox" aria-label="Danh sách ngày">${daysHtml}</ul>
                    </div>
                </details>
            `;

            const monthDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="month">
                    <summary class="bento-picker__summary" aria-label="Chọn tháng, hiện tại ${monthLabelText}" aria-expanded="false" aria-controls="${monthListId}">
                        <span class="bento-picker__summary-text">${monthLabelText}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--months">
                        <div class="bento-picker__head">Chọn tháng (1 – 12)</div>
                        <ul class="bento-picker__grid bento-picker__grid--months" id="${monthListId}" role="listbox" aria-label="Danh sách tháng">${monthsHtml}</ul>
                    </div>
                </details>
            `;

            const yearDetails = `
                <details class="bento-picker${sizeClass} js-cal-dropdown" data-bp-kind="year">
                    <summary class="bento-picker__summary" aria-label="Chọn năm, hiện tại Năm ${state.year}" aria-expanded="false" aria-controls="${yearListId}">
                        <span class="bento-picker__summary-text">Năm ${state.year}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--years${alignYearRight ? " bento-picker__popover--align-right" : ""}">
                        <div class="bento-picker__search-wrap">
                            <input
                                type="search"
                                class="bento-picker__search"
                                data-bp-year-search
                                placeholder="Gõ năm hoặc Can Chi (vd: 1987, Bính Ngọ)..."
                                aria-label="Tìm nhanh năm theo số hoặc Can Chi"
                            />
                        </div>
                        <div class="bento-picker__nav" data-bp-year-nav>
                            <button type="button" class="bento-picker__step" data-bp-yrange="-12" aria-label="Lùi 12 năm">&#10094;</button>
                            <span class="bento-picker__range" data-bp-year-range>${yearRangeText}</span>
                            <button type="button" class="bento-picker__step" data-bp-yrange="12" aria-label="Tiến 12 năm">&#10095;</button>
                        </div>
                        <ul class="bento-picker__grid bento-picker__grid--years" id="${yearListId}" data-bp-year-grid role="listbox" aria-label="Danh sách năm">${yearsHtml}</ul>
                    </div>
                </details>
            `;

            container.innerHTML = showLabels
                ? `
                    <div class="util-field"><span class="util-field__label">Chọn Ngày</span>${dayDetails}</div>
                    <div class="util-field"><span class="util-field__label">Chọn Tháng</span>${monthDetails}</div>
                    <div class="util-field"><span class="util-field__label">Chọn Năm</span>${yearDetails}</div>
                `
                : `${dayDetails}${monthDetails}${yearDetails}`;

            syncDetailsAriaExpanded(container);
        };

        const updateYearGridInPlace = (searchVal = "") => {
            const gridEl = container.querySelector("[data-bp-year-grid]");
            const rangeEl = container.querySelector("[data-bp-year-range]");
            const navEl = container.querySelector("[data-bp-year-nav]");
            if (gridEl) gridEl.innerHTML = buildYearOptionsHtml(searchVal);
            if (rangeEl) rangeEl.textContent = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;
            if (navEl) navEl.hidden = Boolean(String(searchVal || "").trim());
        };

        container.addEventListener("input", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput) return;
            updateYearGridInPlace(searchInput.value);
        });

        container.addEventListener("keydown", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput || e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = container.querySelector("[data-bp-year-grid] [data-bp-year]");
            if (firstMatch) firstMatch.click();
        });

        container.addEventListener("click", (e) => {
            if (e.target.closest("[data-bp-year-search]")) {
                e.stopPropagation();
                return;
            }

            const rBtn = e.target.closest("[data-bp-yrange]");
            if (rBtn) {
                e.stopPropagation();
                state.yearStart = Math.max(
                    minYear,
                    Math.min(maxYear - 11, state.yearStart + Number(rBtn.dataset.bpYrange)),
                );
                updateYearGridInPlace("");
                return;
            }

            const dBtn = e.target.closest("[data-bp-day]");
            const mBtn = e.target.closest("[data-bp-month]");
            const yBtn = e.target.closest("[data-bp-year]");

            if (dBtn) state.day = Number(dBtn.dataset.bpDay);
            else if (mBtn) state.month = Number(mBtn.dataset.bpMonth);
            else if (yBtn) {
                state.year = Number(yBtn.dataset.bpYear);
                state.yearStart = Math.floor(state.year / 12) * 12;
            } else {
                return;
            }

            e.stopPropagation();
            render();
            if (typeof onChangeCallback === "function") onChangeCallback({ ...state });
        });

        render();
        return {
            getState: () => ({ ...state }),
            setState: (next = {}) => {
                if (next.day !== undefined) state.day = Number(next.day);
                if (next.month !== undefined) state.month = Number(next.month);
                if (next.year !== undefined) {
                    state.year = Number(next.year);
                    state.yearStart = Math.floor(state.year / 12) * 12;
                }
                if (next.mode !== undefined) state.mode = next.mode === "lunar" ? "lunar" : "solar";
                if (next.isLeap !== undefined) state.isLeap = Boolean(next.isLeap);
                render();
            },
        };
    };

    // ==================== 5. LAZY-LOAD TEMPLATE & DUAL-NAVBAR ====================
    let isCoreBooted = false;
    let activeCat = DEFAULT_CAT;
    let activeSub = DEFAULT_SUB;
    let currentRouteState = { cat: DEFAULT_CAT, sub: DEFAULT_SUB, highlight: "" };

    const legacyModuleCallbacks = [];
    const keyedModules = new Map();
    const pendingTemplateFetches = new Map();
    const routeChangeListeners = [];
    const modalClickHandlers = [];

    const runKeyedModuleIfReady = (key, targetEl) => {
        const list = keyedModules.get(key);
        if (!list || !targetEl) return;
        list.forEach((entry, idx) => {
            if (entry.initialized) return;
            entry.initialized = true;
            runSafe(`module:${key}#${idx}`, entry.fn, targetEl);
        });
    };

    const loadTemplateIntoElement = async (el) => {
        if (!el) return false;
        const tplUrl = el.dataset.template;
        if (!tplUrl) return true;
        if (el.dataset.loaded === "true") return true;

        if (pendingTemplateFetches.has(tplUrl)) {
            return pendingTemplateFetches.get(tplUrl);
        }

        el.setAttribute("aria-busy", "true");
        const task = (async () => {
            try {
                const res = await fetch(tplUrl);
                if (!res.ok) throw new Error(`HTTP ${res.status} khi nạp ${tplUrl}`);
                const html = await res.text();
                el.innerHTML = html;
                el.dataset.loaded = "true";
                el.setAttribute("aria-busy", "false");
                syncDetailsAriaExpanded(el);
                return true;
            } catch (err) {
                console.error(`[UtilHub] Không nạp được template "${tplUrl}":`, err.message);
                el.setAttribute("aria-busy", "false");
                el.innerHTML = `<div class="util-card"><p class="util-data-table__empty">Không thể tải giao diện công cụ (<code>${escapeHtml(tplUrl)}</code>). Vui lòng kiểm tra lại đường dẫn file.</p></div>`;
                return false;
            } finally {
                pendingTemplateFetches.delete(tplUrl);
            }
        })();

        pendingTemplateFetches.set(tplUrl, task);
        return task;
    };

    const ensureActiveViewLoaded = async (catKey, subKey) => {
        const panel = document.querySelector(`.util-panel[data-panel-cat="${catKey}"]`);
        if (!panel) return;

        const panelReady = await loadTemplateIntoElement(panel);
        if (panelReady) {
            runKeyedModuleIfReady(catKey, panel);
        }

        if (subKey) {
            const subPanel = panel.querySelector(`.util-subpanel[data-subpanel="${subKey}"]`);
            if (subPanel) {
                const subReady = await loadTemplateIntoElement(subPanel);
                if (subReady) {
                    runKeyedModuleIfReady(subKey, subPanel);
                    runKeyedModuleIfReady(`${catKey}/${subKey}`, subPanel);
                }
            }
        }
    };

    const toggleMobileUtilMenu = (forceClose = false) => {
        const nav = document.getElementById("util-primary-nav");
        const burger = document.getElementById("util-burger-btn");
        const backdrop = document.getElementById("util-mobile-backdrop");
        if (!nav || !burger || !backdrop) return;

        const nextState = forceClose ? false : !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", nextState);
        burger.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burger.setAttribute("aria-expanded", String(nextState));
        document.body.style.overflow = nextState ? "hidden" : "";
    };

    const bindDragToScrollNav = () => {
        const slider = document.getElementById("util-primary-nav-list");
        const prevBtn = document.getElementById("util-nav-prev");
        const nextBtn = document.getElementById("util-nav-next");
        if (!slider) return;

        let isDown = false;
        let isDragged = false;
        let startX = 0;
        let scrollLeft = 0;

        slider.addEventListener("mousedown", (e) => {
            if (e.button !== 0) return;
            isDown = true;
            isDragged = false;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        const stopDrag = () => {
            isDown = false;
            setTimeout(() => slider.classList.remove("is-dragging"), 40);
        };

        slider.addEventListener("mouseleave", stopDrag);
        slider.addEventListener("mouseup", stopDrag);

        slider.addEventListener("mousemove", (e) => {
            if (!isDown) return;
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.6;
            if (Math.abs(walk) > 6) {
                isDragged = true;
                slider.classList.add("is-dragging");
                e.preventDefault();
                slider.scrollLeft = scrollLeft - walk;
            }
        });

        slider.addEventListener(
            "click",
            (e) => {
                if (isDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                    isDragged = false;
                }
            },
            true,
        );

        prevBtn?.addEventListener("click", () => slider.scrollBy({ left: -260, behavior: "smooth" }));
        nextBtn?.addEventListener("click", () => slider.scrollBy({ left: 260, behavior: "smooth" }));
    };

    const renderSubNavbar = (catKey, subItems, currentSub) => {
        const subBar = document.getElementById("util-subnav-bar");
        const subList = document.getElementById("util-subnav-list");
        if (!subBar || !subList) return;

        if (!subItems.length) {
            subBar.hidden = true;
            return;
        }

        subBar.hidden = false;
        const activeIndex = Math.max(
            0,
            subItems.findIndex((item) => item.id === currentSub),
        );

        if (subList.dataset.renderedCat === catKey) {
            subList.style.setProperty("--seg-index", String(activeIndex));
            subList.querySelectorAll("[data-util-sub]").forEach((el) => {
                const isMatch = el.dataset.utilSub === currentSub;
                el.classList.toggle("is-active", isMatch);
                if (isMatch) el.setAttribute("aria-current", "page");
                else el.removeAttribute("aria-current");
            });
            return;
        }

        subList.dataset.renderedCat = catKey;
        subList.style.setProperty("--seg-count", String(subItems.length));
        subList.style.setProperty("--seg-index", String(activeIndex));
        subList.innerHTML = subItems
            .map((item) => {
                const isMatch = item.id === currentSub;
                const href =
                    catKey === DEFAULT_CAT && item.id === DEFAULT_SUB ? "./utilities.html" : `#${catKey}/${item.id}`;
                return `
                    <a
                        href="${href}"
                        class="segmented-control__item util-sub-nav__link ${isMatch ? "is-active" : ""}"
                        ${isMatch ? 'aria-current="page"' : ""}
                        data-util-sub="${item.id}"
                    >
                        <span>${item.label}</span>
                    </a>
                `;
            })
            .join("");
    };

    const switchCategoryAndSub = async (
        catKey,
        subKey = "",
        { syncUrl = true, replace = false, highlight = "" } = {},
    ) => {
        activeCat = SUB_NAV_MAP[catKey] ? catKey : DEFAULT_CAT;
        const subItems = SUB_NAV_MAP[activeCat] || [];
        const hasValidSub = subItems.some((item) => item.id === subKey);
        activeSub = hasValidSub ? subKey : (subItems[0]?.id ?? "");
        currentRouteState = { cat: activeCat, sub: activeSub, highlight };

        const mainEl = document.getElementById("main");
        if (mainEl) {
            mainEl.dataset.activeCat = activeCat;
            mainEl.dataset.activeSub = activeSub;
        }

        if (syncUrl) {
            const isDefaultRoute = activeCat === DEFAULT_CAT && activeSub === DEFAULT_SUB && !highlight;
            const nextHash = isDefaultRoute ? "" : activeSub ? `#${activeCat}/${activeSub}` : `#${activeCat}`;
            if (window.location.hash !== nextHash) {
                const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
                if (replace) window.history.replaceState({ cat: activeCat, sub: activeSub }, "", nextUrl);
                else window.history.pushState({ cat: activeCat, sub: activeSub }, "", nextUrl);
            }
        }

        document.querySelectorAll("[data-util-cat]").forEach((link) => {
            const isMatch = link.dataset.utilCat === activeCat;
            link.classList.toggle("is-active", isMatch);
            if (isMatch) {
                link.setAttribute("aria-current", "page");
                link.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
            } else {
                link.removeAttribute("aria-current");
            }
        });

        renderSubNavbar(activeCat, subItems, activeSub);

        document.querySelectorAll(".util-panel").forEach((panel) => {
            panel.hidden = panel.dataset.panelCat !== activeCat;
        });

        await ensureActiveViewLoaded(activeCat, activeSub);

        const currentPanel = document.querySelector(`.util-panel[data-panel-cat="${activeCat}"]`);
        if (currentPanel && activeCat !== "datediff" && activeCat !== "fengshui") {
            currentPanel.querySelectorAll(".util-subpanel").forEach((sp) => {
                sp.hidden = sp.dataset.subpanel !== activeSub;
            });
        }

        routeChangeListeners.forEach((fn, idx) => runSafe(`routeListener#${idx}`, fn, currentRouteState));
        toggleMobileUtilMenu(true);
    };

    const resolveRouteFromUrl = () => {
        const rawHash = window.location.hash.replace(/^#/, "").trim();
        if (rawHash) {
            if (rawHash === "ic-catalog-section")
                return { cat: "divination", sub: "iching", highlight: "", hasExplicitUrl: true };
            if (rawHash === "tr-catalog-section")
                return { cat: "divination", sub: "tarot", highlight: "", hasExplicitUrl: true };

            const [hashCat, hashSub = ""] = rawHash.split("/");
            if (SUB_NAV_MAP[hashCat]) return { cat: hashCat, sub: hashSub, highlight: "", hasExplicitUrl: true };

            for (const [catKey, subs] of Object.entries(SUB_NAV_MAP)) {
                if (subs.some((s) => s.id === hashCat)) {
                    return { cat: catKey, sub: hashCat, highlight: "", hasExplicitUrl: true };
                }
            }
        }

        const params = new URLSearchParams(window.location.search);
        const napamParam = params.get("napam");
        const lucdieuParam = params.get("lucdieu") || params.get("direction");
        const baguaParam = params.get("bagua");
        const termParam = params.get("term");
        const tabParam = params.get("tab");

        if (napamParam) return { cat: "fengshui", sub: "fs-napam", highlight: napamParam, hasExplicitUrl: true };
        if (lucdieuParam) return { cat: "fengshui", sub: "fs-lucdieu", highlight: lucdieuParam, hasExplicitUrl: true };
        if (baguaParam) return { cat: "fengshui", sub: "fs-bagua", highlight: baguaParam, hasExplicitUrl: true };
        if (termParam || tabParam === "solarterm")
            return { cat: "solarterm", sub: "", highlight: "", hasExplicitUrl: true };
        if (tabParam === "tarot") return { cat: "divination", sub: "tarot", highlight: "", hasExplicitUrl: true };
        if (tabParam === "iching") return { cat: "divination", sub: "iching", highlight: "", hasExplicitUrl: true };
        if (tabParam === "horoscope") return { cat: "horoscope", sub: "", highlight: "", hasExplicitUrl: true };
        if (tabParam === "napam" || tabParam === "lucdieu" || tabParam === "truc-sao") {
            return { cat: "fengshui", sub: "fs-all", highlight: "", hasExplicitUrl: true };
        }
        if (tabParam && SUB_NAV_MAP[tabParam]) return { cat: tabParam, sub: "", highlight: "", hasExplicitUrl: true };

        return { cat: DEFAULT_CAT, sub: DEFAULT_SUB, highlight: "", hasExplicitUrl: false };
    };

    // ==================== 6. BOOTSTRAP TOÀN TRANG UTILITIES ====================
    const initUtilitiesCore = () => {
        const mainEl = document.getElementById("main");
        if (!mainEl || mainEl.dataset.utilBound === "true") return;
        mainEl.dataset.utilBound = "true";
        isCoreBooted = true;

        bindDragToScrollNav();
        syncDetailsAriaExpanded(mainEl);

        // Bấm ra ngoài bất kỳ vùng .bento-picker nào thì tự đóng popover
        document.addEventListener("click", (e) => {
            if (e.target.closest("details.bento-picker, details.bazi-picker")) return;
            document.querySelectorAll("details.bento-picker[open], details.bazi-picker[open]").forEach((dd) => {
                dd.removeAttribute("open");
            });
        });

        const stickyHeader = document.getElementById("util-sticky-header");
        if (stickyHeader) {
            const onScroll = () => stickyHeader.classList.toggle("util-header--scrolled", window.scrollY > 24);
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
        }

        legacyModuleCallbacks.forEach((initFn, idx) => runSafe(`legacyModule#${idx}`, initFn, mainEl));

        const initialRoute = resolveRouteFromUrl();
        switchCategoryAndSub(initialRoute.cat, initialRoute.sub, {
            syncUrl: initialRoute.hasExplicitUrl,
            replace: true,
            highlight: initialRoute.highlight,
        });

        const syncFromLocation = () => {
            const route = resolveRouteFromUrl();
            switchCategoryAndSub(route.cat, route.sub, { syncUrl: false, highlight: route.highlight });
        };
        window.addEventListener("popstate", syncFromLocation);
        window.addEventListener("hashchange", syncFromLocation);

        document.getElementById("util-burger-btn")?.addEventListener("click", () => toggleMobileUtilMenu());
        document.getElementById("util-mobile-backdrop")?.addEventListener("click", () => toggleMobileUtilMenu(true));

        document.getElementById("util-primary-nav-list")?.addEventListener("click", (e) => {
            const link = e.target.closest("[data-util-cat]");
            if (!link) return;
            e.preventDefault();
            switchCategoryAndSub(link.dataset.utilCat);
        });

        document.getElementById("util-subnav-list")?.addEventListener("click", (e) => {
            const subLink = e.target.closest("[data-util-sub]");
            if (!subLink) return;
            e.preventDefault();
            switchCategoryAndSub(activeCat, subLink.dataset.utilSub);
        });

        document.getElementById("util-open-modal-btn")?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") window.openConverterModal(true);
            else document.getElementById("widget-trigger-btn")?.click();
        });

        mainEl.addEventListener("click", (e) => {
            const stepBtn = e.target.closest("[data-step-target]");
            if (stepBtn) {
                const inputEl = document.getElementById(stepBtn.dataset.stepTarget);
                if (!inputEl) return;
                const step = Number(stepBtn.dataset.step || 1);
                const min = Number(inputEl.min || 0);
                const max = Number(inputEl.max || 9999);
                const nextVal = Math.min(max, Math.max(min, Number(inputEl.value || 0) + step));
                inputEl.value = String(nextVal);
                inputEl.dispatchEvent(new Event("input", { bubbles: true }));
                return;
            }

            for (let i = 0; i < modalClickHandlers.length; i++) {
                const handled = runSafe(`modalHandler#${i}`, modalClickHandlers[i], e);
                if (handled === true) return;
            }
        });

        mainEl.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const interactiveCard = e.target.closest(
                "#ic-catalog-grid [data-hex-num], [data-ic-modal='current'], [data-sign-key], [data-tarot-modal], [data-tarot-zoom], [data-conv-card], [data-st-idx], [data-st-slug], [data-hi-idx], [data-num-modal], [data-num-card-id], [data-bio-key], [data-fs-idx]",
            );
            if (!interactiveCard) return;
            e.preventDefault();
            interactiveCard.click();
        });

        document.getElementById("util-modal-close")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-cancel")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-backdrop")?.addEventListener("click", closeUtilModal);
        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const lightbox = document.getElementById("util-card-lightbox");
            if (lightbox && lightbox.classList.contains("is-open")) {
                closeCardLightbox();
                return;
            }
            const modal = document.getElementById("util-detail-modal");
            if (modal && !modal.hidden) closeUtilModal();
        });
    };

    window.UtilHub = {
        DEFAULT_COVER_IMG,
        CARD_IMG_EXT,
        CARD_IMG_WIDTH,
        CARD_IMG_HEIGHT,
        TAROT_IMG_DIR,
        TAROT_IMG_EXT,
        ICHING_IMG_DIR,
        NUMEROLOGY_IMG_DIR,
        ICHING_ICON_DIR,
        HOROSCOPE_ICON_DIR,
        pad,
        escapeHtml,
        setText,
        setHtml,
        setAttr,
        toSlug,
        getYearCanChi,
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        playSoundEffect,
        stopCurrentAudio,
        isAudioPlaying,
        openCardLightbox,
        closeCardLightbox,
        openUtilModal,
        closeUtilModal,
        createBentoDatePicker,
        switchCategoryAndSub,
        registerModule: (keyOrFn, maybeFn) => {
            if (typeof keyOrFn === "string" && typeof maybeFn === "function") {
                if (!keyedModules.has(keyOrFn)) keyedModules.set(keyOrFn, []);
                keyedModules.get(keyOrFn).push({ fn: maybeFn, initialized: false });
                if (
                    isCoreBooted &&
                    (activeCat === keyOrFn || activeSub === keyOrFn || `${activeCat}/${activeSub}` === keyOrFn)
                ) {
                    ensureActiveViewLoaded(activeCat, activeSub);
                }
                return;
            }
            if (typeof keyOrFn === "function") {
                legacyModuleCallbacks.push(keyOrFn);
                if (isCoreBooted) {
                    const mainEl = document.getElementById("main");
                    if (mainEl) runSafe("lateLegacyModule", keyOrFn, mainEl);
                }
            }
        },
        onRouteChange: (fn) => {
            if (typeof fn !== "function") return;
            routeChangeListeners.push(fn);
            if (isCoreBooted) runSafe("lateRouteListener", fn, currentRouteState);
        },
        registerModalHandler: (fn) => {
            if (typeof fn === "function") modalClickHandlers.push(fn);
        },
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initUtilitiesCore);
    } else {
        initUtilitiesCore();
    }
})();
```

#### util-divination.js (265 dòng)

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

#### util-explore.js (1042 dòng)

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

#### util-iching.js (637 dòng)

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

#### util-numerology.js (429 dòng)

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

#### util-tarot.js (512 dòng)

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
