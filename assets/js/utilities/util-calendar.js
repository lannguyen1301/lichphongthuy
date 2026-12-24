// assets/js/utilities/util-calendar.js
// Mục 2 (Đổi ngày Âm-Dương dùng BentoPicker Hướng A + Tháng Nhuận + 6 Modal chuẩn sao Hoàng/Hắc Đạo),
// Mục 3 (24 Tiết khí chuẩn kinh độ Mặt Trời từng năm + kẹp biên 1900-2100 + hỗ trợ ?term=),
// Mục 7 (Bento 12 cột bất đối xứng + Ngày công văn phòng + Ngày quan trọng & Lễ Tết + Animation)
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

    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;
    const SHORT_WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const REDUCE_MOTION = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    // Các dịp văn hóa / sự kiện Dương lịch & Cổ truyền Âm lịch để làm nổi bật trong thẻ Ngày Quan Trọng
    const SOLAR_CULTURAL_EVENTS = [
        { d: 14, m: 2, name: "Lễ Tình nhân (Valentine)", tag: "Sự kiện" },
        { d: 8, m: 3, name: "Quốc tế Phụ nữ (08/03)", tag: "Sự kiện" },
        { d: 1, m: 6, name: "Quốc tế Thiếu nhi (01/06)", tag: "Sự kiện" },
        { d: 20, m: 10, name: "Ngày Phụ nữ Việt Nam", tag: "Sự kiện" },
        { d: 20, m: 11, name: "Ngày Nhà giáo Việt Nam", tag: "Sự kiện" },
        { d: 22, m: 12, name: "Ngày thành lập QĐND VN", tag: "Sự kiện" },
        { d: 24, m: 12, name: "Lễ Giáng sinh (Noel)", tag: "Sự kiện" },
    ];

    const LUNAR_CULTURAL_EVENTS = [
        { d: 15, m: 1, name: "Rằm Tháng Giêng (Nguyên Tiêu)", tag: "Âm lịch" },
        { d: 3, m: 3, name: "Tết Hàn Thực (03/03 ÂL)", tag: "Cổ truyền" },
        { d: 15, m: 4, name: "Lễ Phật Đản (15/04 ÂL)", tag: "Cổ truyền" },
        { d: 5, m: 5, name: "Tết Đoan Ngọ (05/05 ÂL)", tag: "Cổ truyền" },
        { d: 15, m: 7, name: "Lễ Vu Lan (15/07 ÂL)", tag: "Cổ truyền" },
        { d: 15, m: 8, name: "Tết Trung Thu (15/08 ÂL)", tag: "Cổ truyền" },
        { d: 23, m: 12, name: "Ông Công Ông Táo (23/12 ÂL)", tag: "Cổ truyền" },
    ];

    const getElementKey = (elementInfo) => {
        if (!elementInfo) return "earth";
        if (elementInfo.key) return elementInfo.key;
        const iconName = String(elementInfo.icon || "").toLowerCase();
        const match = iconName.match(/(metal|wood|water|fire|earth)/);
        return match ? match[1] : "earth";
    };

    const getFortuneBadgeLabel = (info) => {
        if (!info) return "Ngày Bình Thường";
        if (info.fortuneLabel) return info.fortuneLabel;
        if (info.fortuneStatus === "good") return "Ngày Hoàng Đạo";
        if (info.fortuneStatus === "bad") return "Ngày Hắc Đạo";
        return "Ngày Bình Thường";
    };

    const getTooltipEdgeClass = (idx, cols = 3) => {
        const col = idx % cols;
        if (col === 0) return " has-bento-tooltip--left";
        if (col === cols - 1) return " has-bento-tooltip--right";
        return "";
    };

    const toIsoDate = (dateObj) => `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}`;

    const formatViShortDate = (dateObj) =>
        `${pad(dateObj.getDate())}/${pad(dateObj.getMonth() + 1)}/${dateObj.getFullYear()}`;

    const formatViLongDate = (dateObj) =>
        new Intl.DateTimeFormat("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(dateObj);

    const replayAnimClass = (elOrId, cls) => {
        if (REDUCE_MOTION()) return;
        const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
    };

    // Hiệu ứng chuyển số mượt ~260ms cho các ô thống kê Tab 7
    const numberAnimFrames = new Map();
    const animateNumberText = (id, targetNum, { pulse = false } = {}) => {
        const el = document.getElementById(id);
        if (!el) return;
        const finalNum = Number(targetNum) || 0;

        if (numberAnimFrames.has(id)) {
            cancelAnimationFrame(numberAnimFrames.get(id));
            numberAnimFrames.delete(id);
        }

        const prevNum = Number(el.dataset.numVal);
        el.dataset.numVal = String(finalNum);

        if (pulse && Number.isFinite(prevNum) && prevNum !== finalNum) {
            replayAnimClass(el, "is-pulsing");
        }

        if (REDUCE_MOTION() || !Number.isFinite(prevNum) || prevNum === finalNum) {
            el.textContent = finalNum.toLocaleString("vi-VN");
            return;
        }

        const startTime = performance.now();
        const duration = 260;

        const step = (now) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(prevNum + (finalNum - prevNum) * eased);
            el.textContent = current.toLocaleString("vi-VN");
            if (progress < 1) {
                numberAnimFrames.set(id, requestAnimationFrame(step));
            } else {
                numberAnimFrames.delete(id);
            }
        };
        numberAnimFrames.set(id, requestAnimationFrame(step));
    };

    const flashCopyButton = (btnId, labelId, defaultText, copiedText = "Đã sao chép!") => {
        const btn = document.getElementById(btnId);
        const label = document.getElementById(labelId);
        if (!btn || !label) return;
        btn.classList.add("is-copied");
        label.textContent = copiedText;
        clearTimeout(btn.__copyTimer);
        btn.__copyTimer = setTimeout(() => {
            btn.classList.remove("is-copied");
            label.textContent = defaultText;
        }, 1800);
    };

    const copyTextFallback = async (text) => {
        if (typeof window.BentoUI?.copyTextSafe === "function") {
            return window.BentoUI.copyTextSafe(text);
        }
        if (typeof window.AppUtils?.copyText === "function") {
            return window.AppUtils.copyText(text);
        }
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
        return false;
    };

    const isOffDay = (dateObj, workweek, excludeHolidays) => {
        const dow = dateObj.getDay();
        if (dow === 0) return { off: true, reason: "Chủ Nhật" };
        if (dow === 6 && workweek === "mon-fri") return { off: true, reason: "Thứ Bảy" };
        if (excludeHolidays && window.LunarEngine?.getVietnamPublicHolidays) {
            const holidays = window.LunarEngine.getVietnamPublicHolidays(dateObj.getFullYear());
            const holName = holidays.get(toIsoDate(dateObj));
            if (holName) return { off: true, reason: holName };
        }
        return { off: false, reason: "" };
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
            if (typeof window.BentoPicker?.syncSegmented === "function") {
                window.BentoPicker.syncSegmented(segEl, isLunarInput ? 1 : 0);
            } else {
                segEl.style.setProperty("--seg-index", isLunarInput ? "1" : "0");
            }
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
        const fortuneFull = getFortuneBadgeLabel(info);
        lastConvertedContext = { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag, fortuneFull };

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
                badge: fortuneFull,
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
                        const edgeCls = getTooltipEdgeClass(idx, 3);

                        return `
                            <article
                                class="util-bento-item util-bento-item--reveal ${idx < 2 ? "is-current-highlight" : ""} has-bento-tooltip${edgeCls}"
                                style="--reveal-delay: ${idx * 35}ms"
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
                                    <i class="util-ico util-ico--sm util-ico--arrow-right util-milestone-row__arrow" aria-hidden="true"></i>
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
        const { info, sDay, sMonth, sYear, isoDate, elemKey, lunarLeapTag, fortuneFull } = lastConvertedContext;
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
                title: `Ngày ${info.dayCanChi} (${fortuneFull})`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.zodiacFile}.svg" alt="" /><strong>Ngày ${info.dayCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [
                    fortuneFull,
                    `Trực ${info.trucObj.name}`,
                    `Hợp: ${info.ageHarmony.good}`,
                    `Xung: ${info.ageHarmony.bad}`,
                ],
                box1Title: "Tuổi Hợp & Tuổi Xung trong ngày",
                desc: `Ngày ${info.dayCanChi} trực sao ${fortuneFull}, hòa hợp với các tuổi ${info.ageHarmony.good}. Những người thuộc tuổi ${info.ageHarmony.bad} nên cân nhắc kỹ trước khi khởi sự việc trọng đại.`,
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

    // ==================== MỤC 3: TRA CỨU 24 TIẾT KHÍ (CHUẨN KINH ĐỘ MẶT TRỜI) ====================
    let stViewingYear = new Date().getFullYear();
    let stSeasonFilter = "all";
    let pendingTermHighlight = "";

    const buildSolarTermCountdownNote = (termsList) => {
        const now = new Date();
        const currentYear = now.getFullYear();
        const todayStart = new Date(currentYear, now.getMonth(), now.getDate());
        const yearCC = getYearCanChi(stViewingYear);

        if (stViewingYear !== currentYear || !window.SolarTermsShared?.getTermRangeForDate) {
            return yearCC
                ? `Năm ${stViewingYear} (${yearCC}) • Ngày khởi tiết tính chuẩn thiên văn UTC+7 — bấm từng thẻ để mở luận giải dưỡng sinh`
                : "Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự";
        }

        const activeRange = window.SolarTermsShared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, currentYear);
        const nextYearTerms = window.SolarTermsShared.getTermsForYear?.(currentYear + 1) || termsList;
        const candidates = [];

        termsList.forEach((t) => {
            const startObj = new Date(t.y1 || currentYear, t.m1 - 1, t.d1);
            if (startObj > todayStart) {
                candidates.push({ term: t, startObj, diffDays: Math.round((startObj - todayStart) / 86400000) });
            }
        });
        nextYearTerms.forEach((t) => {
            const startObj = new Date(t.y1 || currentYear + 1, t.m1 - 1, t.d1);
            if (startObj > todayStart) {
                candidates.push({ term: t, startObj, diffDays: Math.round((startObj - todayStart) / 86400000) });
            }
        });

        candidates.sort((a, b) => a.diffDays - b.diffDays);
        const upcoming = candidates[0];

        if (activeRange && upcoming) {
            const nextDateStr = formatViShortDate(upcoming.startObj);
            return `Đang trong Tiết ${activeRange.name} (${activeRange.start} – ${activeRange.end}) • Còn ${upcoming.diffDays} ngày tới Tiết ${upcoming.term.name} (${nextDateStr})`;
        }

        return "Rê chuột vào từng thẻ xem nhanh hoặc bấm để mở luận giải dưỡng sinh & hành sự";
    };

    const renderSolarTermsPanel = () => {
        const Shared = window.SolarTermsShared;
        const grid = document.getElementById("st-cards-grid");
        stViewingYear = Math.min(MAX_YEAR, Math.max(MIN_YEAR, stViewingYear));

        setText("st-year-title", String(stViewingYear));
        setText("st-year-badge", `Năm ${stViewingYear}`);

        const prevBtn = document.getElementById("st-prev-year");
        const nextBtn = document.getElementById("st-next-year");
        const currentBtn = document.getElementById("st-current-year");
        const isCurrentYear = stViewingYear === new Date().getFullYear();

        if (prevBtn) prevBtn.disabled = stViewingYear <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = stViewingYear >= MAX_YEAR;
        if (currentBtn) {
            currentBtn.disabled = isCurrentYear;
            currentBtn.setAttribute("aria-disabled", String(isCurrentYear));
        }

        if (!grid || !Shared?.TERMS_24) return;

        const termsAll =
            typeof Shared.getTermsForYear === "function" ? Shared.getTermsForYear(stViewingYear) : Shared.TERMS_24;
        setText("st-countdown-note", buildSolarTermCountdownNote(termsAll));

        const now = new Date();
        const activeTermObj =
            stViewingYear === now.getFullYear() && Shared.getTermRangeForDate
                ? Shared.getTermRangeForDate(now.getDate(), now.getMonth() + 1, stViewingYear)
                : null;
        const activeSlug = activeTermObj?.slug || "";

        const filtered = termsAll.filter((t) => stSeasonFilter === "all" || t.seasonKey === stSeasonFilter);

        grid.innerHTML = filtered
            .map((t, visibleIdx) => {
                const isCur = Boolean(activeSlug && t.slug === activeSlug);
                const iconPath = `./assets/icons/weather/${t.icon}`;
                const startDateStr = t.start || `${pad(t.d1)}/${pad(t.m1)}/${stViewingYear}`;
                const endYear = t.y2 || (t.m2 < t.m1 ? stViewingYear + 1 : stViewingYear);
                const endDateStr = t.end || `${pad(t.d2)}/${pad(t.m2)}/${endYear}`;
                const idx = termsAll.findIndex((x) => x.slug === t.slug);
                const edgeCls = getTooltipEdgeClass(visibleIdx, 3);

                return `
                    <article
                        class="util-bento-item util-bento-item--reveal ${isCur ? "is-current-highlight" : ""} has-bento-tooltip${edgeCls}"
                        style="--reveal-delay: ${Math.min(visibleIdx, 8) * 28}ms"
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
                            <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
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

        if (pendingTermHighlight) {
            const targetSlug = toSlug(pendingTermHighlight);
            pendingTermHighlight = "";
            const matchCard = grid.querySelector(`[data-st-slug="${targetSlug}"]`);
            if (matchCard) {
                setTimeout(() => {
                    matchCard.scrollIntoView({ behavior: "smooth", block: "center" });
                    matchCard.click();
                }, 120);
            }
        }
    };

    // ==================== MỤC 7: BENTO 12 CỘT, NGÀY CÔNG & NGÀY QUAN TRỌNG ====================
    let dateCalcMode = "add";
    let ddWorkweek = "mon-fri";
    let ddIncludeEnd = false;
    let ddExcludeHolidays = true;
    let asUnitMode = "calendar";
    let asWorkweek = "mon-fri";
    let ddStartPicker = null;
    let ddEndPicker = null;
    let asBasePicker = null;
    let lastDiffSummaryText = "";
    let lastAddSubSummaryText = "";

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

    const addCalendarOffset = (baseDate, dir, yOff, mOff, wOff, dOff) => {
        const totalMonths = baseDate.getFullYear() * 12 + baseDate.getMonth() + dir * (yOff * 12 + mOff);
        const targetYear = Math.floor(totalMonths / 12);
        const targetMonth = ((totalMonths % 12) + 12) % 12;
        const maxDayInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
        const clampedDay = Math.min(baseDate.getDate(), maxDayInMonth);
        return new Date(targetYear, targetMonth, clampedDay + dir * (wOff * 7 + dOff));
    };

    const addWorkdaysOffset = (baseDate, dir, workdaysCount, workweek) => {
        const current = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
        let remaining = Math.max(0, Number(workdaysCount) || 0);
        let skippedWeekends = 0;
        let skippedHolidays = 0;
        let guard = 0;

        while (remaining > 0 && guard < 40000) {
            guard++;
            current.setDate(current.getDate() + dir);
            const dow = current.getDay();
            const isWknd = dow === 0 || (dow === 6 && workweek === "mon-fri");
            if (isWknd) {
                skippedWeekends++;
                continue;
            }
            const holidays = window.LunarEngine?.getVietnamPublicHolidays?.(current.getFullYear());
            if (holidays && holidays.has(toIsoDate(current))) {
                skippedHolidays++;
                continue;
            }
            remaining--;
        }

        return { target: current, skippedWeekends, skippedHolidays };
    };

    const findNearestWorkingDay = (dateObj, dir, workweek) => {
        const step = dir < 0 ? -1 : 1;
        const cursor = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
        for (let i = 0; i < 30; i++) {
            cursor.setDate(cursor.getDate() + step);
            if (!isOffDay(cursor, workweek, true).off) return cursor;
        }
        return cursor;
    };

    // Thu thập danh sách Ngày Quan Trọng (Lễ Quốc gia + Cổ truyền + Văn hóa + Rằm/Mùng 1 nếu kỳ ngắn)
    const collectImportantMilestones = (startDate, endDate, publicHolidayList) => {
        const startMs = startDate.getTime();
        const endMs = endDate.getTime();
        const byIso = new Map();

        // 1. Ưu tiên Lễ Quốc gia VN (được nghỉ lễ)
        publicHolidayList.forEach((h) => {
            byIso.set(h.iso, {
                iso: h.iso,
                time: h.time,
                dateStr: h.dateStr,
                weekday: h.weekday,
                fullDateStr: h.fullDateStr,
                name: h.name,
                kind: "holiday",
                tag: "Nghỉ lễ",
            });
        });

        const yMin = startDate.getFullYear();
        const yMax = Math.min(endDate.getFullYear(), yMin + 10);

        const pushIfInRange = (dt, name, kind, tag) => {
            const ms = dt.getTime();
            if (ms < startMs || ms > endMs) return;
            const iso = toIsoDate(dt);
            if (byIso.has(iso)) return;
            byIso.set(iso, {
                iso,
                time: ms,
                dateStr: `${pad(dt.getDate())}/${pad(dt.getMonth() + 1)}`,
                weekday: SHORT_WEEKDAYS[dt.getDay()],
                fullDateStr: formatViShortDate(dt),
                name,
                kind,
                tag,
            });
        };

        // 2. Các dịp văn hóa Dương lịch & Cổ truyền Âm lịch
        for (let y = yMin; y <= yMax; y++) {
            SOLAR_CULTURAL_EVENTS.forEach((ev) => {
                pushIfInRange(new Date(y, ev.m - 1, ev.d), ev.name, "cultural", ev.tag);
            });

            if (window.LunarEngine?.convertLunar2Solar) {
                LUNAR_CULTURAL_EVENTS.forEach((ev) => {
                    const s = window.LunarEngine.convertLunar2Solar(ev.d, ev.m, y, 0);
                    if (s && s.sDay) {
                        pushIfInRange(new Date(s.sYear, s.sMonth - 1, s.sDay), ev.name, "lunar", ev.tag);
                    }
                });
            }
        }

        // 3. Nếu kỳ chọn ngắn (<= 70 ngày) và còn ít mốc -> bổ sung Mùng 1 & Rằm Âm lịch
        const spanDays = Math.round((endMs - startMs) / 86400000);
        if (spanDays >= 0 && spanDays <= 70 && byIso.size < 4 && window.LunarEngine?.convertSolar2Lunar) {
            const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
            for (let i = 0; i <= spanDays; i++) {
                const l = window.LunarEngine.convertSolar2Lunar(
                    cursor.getDate(),
                    cursor.getMonth() + 1,
                    cursor.getFullYear(),
                );
                if (l.lunarDay === 1) {
                    pushIfInRange(
                        new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate()),
                        `Mùng 1 Tháng ${pad(l.lunarMonth)} Âm lịch`,
                        "lunar",
                        "Mùng 1",
                    );
                } else if (l.lunarDay === 15) {
                    pushIfInRange(
                        new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate()),
                        `Ngày Rằm Tháng ${pad(l.lunarMonth)} Âm lịch`,
                        "lunar",
                        "Ngày Rằm",
                    );
                }
                cursor.setDate(cursor.getDate() + 1);
            }
        }

        return Array.from(byIso.values()).sort((a, b) => a.time - b.time);
    };

    const analyzeOfficePeriod = (startDate, endDate, includeEnd, workweek, excludeHolidays) => {
        let a = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        let b = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        if (b < a) [a, b] = [b, a];

        const endLimit = new Date(b.getFullYear(), b.getMonth(), b.getDate());
        if (!includeEnd) {
            endLimit.setDate(endLimit.getDate() - 1);
        }

        let workdays = 0;
        let saturdays = 0;
        let sundays = 0;
        let holidaysOffOnWorkday = 0;
        const holidaysHit = [];

        if (endLimit >= a) {
            const totalSpan = Math.round((endLimit - a) / 86400000) + 1;
            const cappedSpan = Math.min(totalSpan, 40000);
            const cursor = new Date(a.getFullYear(), a.getMonth(), a.getDate());

            for (let i = 0; i < cappedSpan; i++) {
                const dow = cursor.getDay();
                const isSat = dow === 6;
                const isSun = dow === 0;
                const isWeekendOff = isSun || (isSat && workweek === "mon-fri");

                if (isSat) saturdays++;
                if (isSun) sundays++;

                const iso = toIsoDate(cursor);
                const holMap = window.LunarEngine?.getVietnamPublicHolidays?.(cursor.getFullYear());
                const holName = holMap?.get(iso) || "";
                if (holName) {
                    holidaysHit.push({
                        iso,
                        time: cursor.getTime(),
                        dateStr: `${pad(cursor.getDate())}/${pad(cursor.getMonth() + 1)}`,
                        weekday: SHORT_WEEKDAYS[dow],
                        fullDateStr: formatViShortDate(cursor),
                        name: holName,
                        onWeekend: isWeekendOff,
                    });
                }

                if (!isWeekendOff) {
                    if (excludeHolidays && holName) holidaysOffOnWorkday++;
                    else workdays++;
                }

                cursor.setDate(cursor.getDate() + 1);
            }
        }

        const weekendOffCount = workweek === "mon-fri" ? saturdays + sundays : sundays;
        const milestones = endLimit >= a ? collectImportantMilestones(a, endLimit, holidaysHit) : [];
        return {
            workdays,
            workHours: workdays * 8,
            saturdays,
            sundays,
            weekendOffCount,
            holidaysOffOnWorkday,
            holidaysHit,
            milestones,
        };
    };

    const computeDateDiff = () => {
        if (!ddStartPicker || !ddEndPicker) return;
        const s = ddStartPicker.getState();
        const e = ddEndPicker.getState();

        const d1 = new Date(s.year, s.month - 1, s.day);
        const d2 = new Date(e.year, e.month - 1, e.day);
        const rawDays = Math.round(Math.abs(d2 - d1) / 86400000);
        const totalDays = ddIncludeEnd ? rawDays + 1 : rawDays;
        const totalHours = totalDays * 24;
        const totalMins = totalHours * 60;
        const weeks = Math.floor(totalDays / 7);

        const d2Eff = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
        if (ddIncludeEnd) {
            if (d2Eff >= d1) d2Eff.setDate(d2Eff.getDate() + 1);
            else d2Eff.setDate(d2Eff.getDate() - 1);
        }
        const bd = calcCalendarBreakdown(d1, d2Eff);
        const exactTotalMonths = bd.years * 12 + bd.months;

        const parts = [];
        if (bd.years > 0) parts.push(`${bd.years} năm`);
        if (bd.months > 0) parts.push(`${bd.months} tháng`);
        if (bd.days > 0 || !parts.length) parts.push(`${bd.days} ngày`);

        const baseDir = d2 > d1 ? 1 : d2 < d1 ? -1 : 0;
        const dirTag =
            baseDir > 0
                ? ddIncludeEnd
                    ? "Khoảng tới • Đã tính 2 đầu"
                    : "Mốc kết thúc sau mốc đầu"
                : baseDir < 0
                  ? ddIncludeEnd
                      ? "Khoảng lùi • Đã tính 2 đầu"
                      : "Mốc kết thúc trước mốc đầu"
                  : ddIncludeEnd
                    ? "Trùng mốc (tính 1 ngày)"
                    : "Hai mốc trùng nhau";

        setText("dd-breakdown-tag", dirTag);
        setText("dd-hero-range-dates", `${formatViShortDate(d1)} → ${formatViShortDate(d2)}`);
        setText("dd-breakdown-text", parts.join(" "));
        animateNumberText("dd-val-years", bd.years);
        animateNumberText("dd-val-months", exactTotalMonths);
        animateNumberText("dd-val-weeks", weeks);
        animateNumberText("dd-val-days", totalDays, { pulse: true });
        animateNumberText("dd-val-hours", totalHours);
        animateNumberText("dd-val-minutes", totalMins);
        setText("dd-total-days-badge", `Tổng cộng: ${totalDays.toLocaleString("vi-VN")} ngày`);

        // Phân tích Ngày công & Ngày Quan Trọng
        const office = analyzeOfficePeriod(d1, d2, ddIncludeEnd, ddWorkweek, ddExcludeHolidays);
        animateNumberText("dd-workdays-val", office.workdays);
        setText(
            "dd-workdays-hours",
            `Tương đương ${office.workHours.toLocaleString("vi-VN")} giờ công hành chính (8h/ngày • ${ddWorkweek === "mon-fri" ? "T2–T6" : "T2–T7"})`,
        );
        animateNumberText("dd-weekend-val", office.weekendOffCount);
        setText(
            "dd-weekend-detail",
            ddWorkweek === "mon-fri"
                ? `Gồm ${office.saturdays} Thứ Bảy & ${office.sundays} Chủ Nhật`
                : `Gồm ${office.sundays} Chủ Nhật (${office.saturdays} T7 đi làm)`,
        );

        const workPct = totalDays > 0 ? Math.min(100, Math.round((office.workdays / totalDays) * 100)) : 0;
        const wkndPct = totalDays > 0 ? Math.min(100, Math.round((office.weekendOffCount / totalDays) * 100)) : 0;
        const holPct = totalDays > 0 ? Math.max(0, 100 - workPct - wkndPct) : 0;

        setText("dd-workdays-pct", `${workPct}% kỳ`);
        setText("dd-weekend-pct", `${wkndPct}% kỳ`);
        setText("dd-ratio-legend", `${workPct}% làm việc • ${wkndPct}% cuối tuần • ${holPct}% nghỉ lễ`);

        const setWidth = (id, pct) => {
            const el = document.getElementById(id);
            if (el) el.style.width = `${pct}%`;
        };
        setWidth("dd-workdays-bar", workPct);
        setWidth("dd-weekend-bar", wkndPct);
        setWidth("dd-ratio-work", workPct);
        setWidth("dd-ratio-weekend", wkndPct);
        setWidth("dd-ratio-holiday", holPct);

        // Render danh sách Ngày Quan Trọng & Lễ Tết nổi bật
        const otherCount = Math.max(0, office.milestones.length - office.holidaysHit.length);
        setText("dd-holiday-count", `${office.holidaysHit.length} lễ nghỉ`);
        setText(
            "dd-milestone-sub",
            office.milestones.length
                ? `Gồm ${office.holidaysHit.length} Lễ Quốc gia & ${otherCount} dịp đáng chú ý (bấm xem tờ lịch):`
                : "Không có ngày lễ hay dịp đặc biệt nào rơi trong khoảng này.",
        );

        const holListEl = document.getElementById("dd-holiday-list");
        if (holListEl) {
            if (!office.milestones.length) {
                holListEl.innerHTML = `<div class="util-milestone-empty">Kỳ đã chọn chưa đi qua dịp lễ hoặc ngày đặc biệt nào.</div>`;
            } else {
                const maxShow = 6;
                const shown = office.milestones.slice(0, maxShow);
                const extra = office.milestones.length - shown.length;

                holListEl.innerHTML =
                    shown
                        .map((m, idx) => {
                            const isHoliday = m.kind === "holiday";
                            return `
                                <a
                                    href="./day.html?date=${encodeURIComponent(m.iso)}"
                                    class="util-milestone-row util-milestone-row--${escapeHtml(m.kind)}"
                                    style="--ms-delay: ${idx * 45}ms"
                                    title="Mở chi tiết lịch ngày ${escapeHtml(m.fullDateStr)}"
                                >
                                    <span class="util-milestone-row__date">
                                        <strong>${escapeHtml(m.dateStr)}</strong>
                                        <small>${escapeHtml(m.weekday)}</small>
                                    </span>
                                    <span class="util-milestone-row__name">${escapeHtml(m.name)}</span>
                                    <span class="util-milestone-row__badge">
                                        ${isHoliday ? '<i class="util-milestone-row__dot" aria-hidden="true"></i>' : ""}
                                        <span>${escapeHtml(m.tag)}</span>
                                    </span>
                                    <i class="util-ico util-ico--sm util-ico--arrow-right util-milestone-row__arrow" aria-hidden="true"></i>
                                </a>
                            `;
                        })
                        .join("") +
                    (extra > 0
                        ? `<div class="util-milestone-more">+ ${extra} ngày quan trọng khác trong khoảng thời gian này</div>`
                        : "");
            }
        }

        let startLunarText = "";
        let endLunarText = "";
        if (window.LunarEngine) {
            const l1 = window.LunarEngine.getFullDayInfo(s.day, s.month, s.year);
            const l2 = window.LunarEngine.getFullDayInfo(e.day, e.month, e.year);
            startLunarText = `${pad(l1.lunarDay)}/${pad(l1.lunarMonth)}/${l1.lunarYear}${l1.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l1.dayCanChi} (${l1.dayNapAm})`;
            endLunarText = `${pad(l2.lunarDay)}/${pad(l2.lunarMonth)}/${l2.lunarYear}${l2.lunarLeap ? " (Nhuận)" : ""} • Ngày ${l2.dayCanChi} (${l2.dayNapAm})`;
            setText("dd-start-lunar-hint", `Âm lịch: ${startLunarText}`);
            setText("dd-end-lunar-hint", `Âm lịch: ${endLunarText}`);
        }

        lastDiffSummaryText = [
            `Khoảng thời gian: ${formatViShortDate(d1)} → ${formatViShortDate(d2)}${ddIncludeEnd ? " (tính cả 2 đầu)" : ""}`,
            `• Tổng cộng: ${totalDays.toLocaleString("vi-VN")} ngày (${parts.join(" ")})`,
            `• Ngày làm việc (${ddWorkweek === "mon-fri" ? "T2–T6" : "T2–T7"}${ddExcludeHolidays ? ", đã trừ Lễ VN" : ""}): ${office.workdays.toLocaleString("vi-VN")} ngày (${office.workHours.toLocaleString("vi-VN")} giờ công)`,
            `• Nghỉ cuối tuần: ${office.weekendOffCount} ngày | Lễ Quốc gia VN: ${office.holidaysHit.length} ngày`,
            startLunarText ? `• Âm lịch mốc đầu: ${startLunarText}` : "",
            endLunarText ? `• Âm lịch mốc cuối: ${endLunarText}` : "",
        ]
            .filter(Boolean)
            .join("\n");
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

    const syncAddSubUnitUi = () => {
        const isWork = asUnitMode === "workdays";
        const unitSeg = document.getElementById("as-unit-mode-seg");
        const wwWrap = document.getElementById("as-workweek-wrap");
        const wwSeg = document.getElementById("as-workweek-seg");
        const gridEl = document.getElementById("as-stepper-grid");

        if (unitSeg && typeof window.BentoPicker?.syncSegmented === "function") {
            window.BentoPicker.syncSegmented(unitSeg, isWork ? 1 : 0);
        }
        if (wwWrap) wwWrap.hidden = !isWork;
        if (wwSeg && typeof window.BentoPicker?.syncSegmented === "function") {
            window.BentoPicker.syncSegmented(wwSeg, asWorkweek === "mon-sat" ? 1 : 0);
        }

        document.querySelectorAll("#as-stepper-grid [data-as-calendar-only]").forEach((box) => {
            box.hidden = isWork;
        });
        if (gridEl) {
            gridEl.classList.toggle("util-stepper-grid--4cols", !isWork);
            gridEl.classList.toggle("util-stepper-grid--2cols", isWork);
        }

        const actionWord = dateCalcMode === "sub" ? "trừ" : "cộng";
        setText("as-label-years", `Số năm ${actionWord}`);
        setText("as-label-months", `Số tháng ${actionWord}`);
        setText("as-label-weeks", isWork ? `Số tuần làm việc ${actionWord}` : `Số tuần ${actionWord}`);
        setText("as-label-days", isWork ? `Số ngày làm việc ${actionWord}` : `Số ngày ${actionWord}`);
    };

    const computeDateAddSub = () => {
        if (!asBasePicker) return;
        const b = asBasePicker.getState();
        const yOff = sanitizeStepperInt("as-years", 100);
        const mOff = sanitizeStepperInt("as-months", 120);
        const wOff = sanitizeStepperInt("as-weeks", 500);
        const dOff = sanitizeStepperInt("as-days", 10000);

        syncAddSubPresetActive(asUnitMode === "workdays" ? 0 : yOff, asUnitMode === "workdays" ? 0 : mOff, wOff, dOff);

        const dir = dateCalcMode === "sub" ? -1 : 1;
        const baseDate = new Date(b.year, b.month - 1, b.day);
        let target = baseDate;
        let workMetaText = "";

        if (asUnitMode === "workdays") {
            const daysPerWeek = asWorkweek === "mon-sat" ? 6 : 5;
            const totalWorkdays = wOff * daysPerWeek + dOff;
            const res = addWorkdaysOffset(baseDate, dir, totalWorkdays, asWorkweek);
            target = res.target;
            workMetaText = ` (${totalWorkdays} ngày làm việc • bỏ qua ${res.skippedWeekends} ngày cuối tuần & ${res.skippedHolidays} ngày lễ VN)`;
        } else {
            target = addCalendarOffset(baseDate, dir, yOff, mOff, wOff, dOff);
        }

        const ty = target.getFullYear();
        const tm = target.getMonth() + 1;
        const td = target.getDate();
        const fullVi = formatViLongDate(target);

        setText(
            "as-res-mode-tag",
            (dateCalcMode === "sub" ? "Kết quả sau khi trừ thời gian" : "Kết quả sau khi cộng thêm thời gian") +
                workMetaText,
        );
        setText("as-res-solar", `${fullVi} Dương lịch`);
        setAttr("as-res-link", "href", `./day.html?date=${ty}-${pad(tm)}-${pad(td)}`);

        const alertEl = document.getElementById("as-res-office-alert");
        const offCheck = isOffDay(target, asWorkweek, true);
        if (alertEl) {
            if (asUnitMode === "calendar" && offCheck.off) {
                const nearest = findNearestWorkingDay(target, dir, asWorkweek);
                alertEl.hidden = false;
                alertEl.textContent = `Lưu ý văn phòng: Ngày đích rơi vào ${offCheck.reason} — ngày làm việc ${dir < 0 ? "liền trước" : "kế tiếp"} là ${formatViLongDate(nearest)}.`;
            } else {
                alertEl.hidden = true;
                alertEl.textContent = "";
            }
        }

        let resLunarLine = "";
        if (window.LunarEngine) {
            const baseInfo = window.LunarEngine.getFullDayInfo(b.day, b.month, b.year);
            setText(
                "as-base-lunar-hint",
                `Âm lịch mốc bắt đầu: ${pad(baseInfo.lunarDay)}/${pad(baseInfo.lunarMonth)}/${baseInfo.lunarYear}${baseInfo.lunarLeap ? " (Nhuận)" : ""} • Ngày ${baseInfo.dayCanChi} (${getFortuneBadgeLabel(baseInfo)})`,
            );

            const info = window.LunarEngine.getFullDayInfo(td, tm, ty);
            const fortuneText = getFortuneBadgeLabel(info);
            resLunarLine = `Nhằm ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}${info.lunarLeap ? " (Nhuận)" : ""} Âm lịch • Năm ${info.yearCanChi} • Ngày ${info.dayCanChi} (${info.dayNapAm}) • ${fortuneText}`;
            setText("as-res-lunar", resLunarLine);
        }

        lastAddSubSummaryText = [
            `Mốc gốc: ${formatViShortDate(baseDate)}`,
            `Kết quả: ${fullVi} Dương lịch${workMetaText}`,
            resLunarLine,
        ]
            .filter(Boolean)
            .join("\n");
    };

    const resolveQuickDate = (kind) => {
        const now = new Date();
        const y = now.getFullYear();
        const m = now.getMonth() + 1;
        const d = now.getDate();

        if (kind === "today") return { day: d, month: m, year: y };
        if (kind === "month-start") return { day: 1, month: m, year: y };
        if (kind === "month-end") return { day: new Date(y, m, 0).getDate(), month: m, year: y };
        if (kind === "year-start") return { day: 1, month: 1, year: y };
        if (kind === "year-end") return { day: 31, month: 12, year: y };
        if (kind === "quarter-end") {
            const qEndMonth = Math.ceil(m / 3) * 3;
            return { day: new Date(y, qEndMonth, 0).getDate(), month: qEndMonth, year: y };
        }
        if (kind === "next-tet") {
            const tet = window.LunarEngine?.getNextTetDate?.(now);
            return tet ? { day: tet.day, month: tet.month, year: tet.year } : { day: 6, month: 2, year: 2027 };
        }
        return { day: d, month: m, year: y };
    };

    Hub.onRouteChange(({ cat, sub, highlight }) => {
        if (cat === "solarterm" && highlight) {
            pendingTermHighlight = highlight;
            stSeasonFilter = "all";
            document.querySelectorAll("#st-season-filters [data-st-season]").forEach((b) => {
                const isAll = b.dataset.stSeason === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            renderSolarTermsPanel();
            return;
        }

        if (cat !== "datediff") return;
        const panel = document.querySelector('.util-panel[data-panel-cat="datediff"]');
        if (!panel) return;

        dateCalcMode = sub === "sub" ? "sub" : "add";
        const diffSub = panel.querySelector('[data-subpanel="diff"]');
        const addSub = panel.querySelector('[data-subpanel="add-sub"]');
        if (diffSub) diffSub.hidden = sub !== "diff";
        if (addSub) addSub.hidden = sub === "diff";

        if (sub === "diff") {
            replayAnimClass("dd-bento-stage", "is-entering");
        }

        setText(
            "as-panel-title",
            dateCalcMode === "sub"
                ? "Trừ Ngày & Tra Cứu Âm Lịch Ngày Đích"
                : "Cộng Thêm Ngày & Tra Cứu Âm Lịch Ngày Đích",
        );
        syncAddSubUnitUi();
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
            const yearTerms =
                typeof Shared.getTermsForYear === "function" ? Shared.getTermsForYear(stViewingYear) : Shared.TERMS_24;
            const term = stCard.dataset.stSlug
                ? yearTerms.find((x) => x.slug === stCard.dataset.stSlug) || Shared.getTerm(stCard.dataset.stSlug)
                : yearTerms[Number(stCard.dataset.stIdx)];
            if (!term) return true;

            const startDate = term.start || `${pad(term.d1)}/${pad(term.m1)}/${stViewingYear}`;
            const endYear = term.y2 || (term.m2 < term.m1 ? stViewingYear + 1 : stViewingYear);
            const endDate = term.end || `${pad(term.d2)}/${pad(term.m2)}/${endYear}`;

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
        const nextTetObj = resolveQuickDate("next-tet");
        stViewingYear = now.getFullYear();

        ucDatePicker = createBentoDatePicker(
            "uc-date-pickers",
            { ...todayObj, mode: "solar", isLeap: false },
            renderInlineConverter,
            { showLabels: true, alignYearRight: true },
        );

        ddStartPicker = createBentoDatePicker("dd-start-pickers", todayObj, computeDateDiff, { alignYearRight: false });
        ddEndPicker = createBentoDatePicker("dd-end-pickers", nextTetObj, computeDateDiff, { alignYearRight: true });
        asBasePicker = createBentoDatePicker("as-base-pickers", todayObj, computeDateAddSub, { alignYearRight: true });

        syncUcModeControls();
        syncAddSubUnitUi();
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
            if (stViewingYear <= MIN_YEAR) return;
            stViewingYear--;
            renderSolarTermsPanel();
        });
        document.getElementById("st-next-year")?.addEventListener("click", () => {
            if (stViewingYear >= MAX_YEAR) return;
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

        // Sự kiện Mục 7.1: Đảo 2 mốc
        const swapBtn = document.getElementById("dd-swap-btn");
        swapBtn?.addEventListener("click", () => {
            if (!ddStartPicker || !ddEndPicker) return;
            const sState = ddStartPicker.getState();
            const eState = ddEndPicker.getState();
            ddStartPicker.setState(eState);
            ddEndPicker.setState(sState);

            replayAnimClass(swapBtn, "is-spinning");
            replayAnimClass("dd-start-card", "is-swapped");
            replayAnimClass("dd-end-card", "is-swapped");
            computeDateDiff();
        });

        // Chip chọn nhanh mốc văn phòng
        document.querySelectorAll("[data-quick-target]").forEach((group) => {
            group.addEventListener("click", (e) => {
                const chip = e.target.closest("[data-quick-date]");
                if (!chip) return;
                const nextObj = resolveQuickDate(chip.dataset.quickDate);
                if (group.dataset.quickTarget === "dd-start") {
                    ddStartPicker?.setState(nextObj);
                    replayAnimClass("dd-start-card", "is-swapped");
                } else if (group.dataset.quickTarget === "dd-end") {
                    ddEndPicker?.setState(nextObj);
                    replayAnimClass("dd-end-card", "is-swapped");
                }
                computeDateDiff();
            });
        });

        document.getElementById("dd-workweek-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-dd-workweek]");
            if (!btn) return;
            ddWorkweek = btn.dataset.ddWorkweek === "mon-sat" ? "mon-sat" : "mon-fri";
            window.BentoPicker?.syncSegmented("dd-workweek-seg", ddWorkweek === "mon-sat" ? 1 : 0);
            computeDateDiff();
        });

        document.getElementById("dd-inclusive-toggle")?.addEventListener("click", (e) => {
            ddIncludeEnd = !ddIncludeEnd;
            const btn = e.currentTarget;
            btn.classList.toggle("is-on", ddIncludeEnd);
            btn.setAttribute("aria-checked", String(ddIncludeEnd));
            computeDateDiff();
        });

        document.getElementById("dd-exclude-holidays-toggle")?.addEventListener("click", (e) => {
            ddExcludeHolidays = !ddExcludeHolidays;
            const btn = e.currentTarget;
            btn.classList.toggle("is-on", ddExcludeHolidays);
            btn.setAttribute("aria-checked", String(ddExcludeHolidays));
            computeDateDiff();
        });

        document.getElementById("dd-copy-btn")?.addEventListener("click", async () => {
            if (!lastDiffSummaryText) return;
            try {
                await copyTextFallback(lastDiffSummaryText);
                flashCopyButton("dd-copy-btn", "dd-copy-label", "Sao chép tóm tắt");
            } catch (err) {
                // Trình duyệt chặn clipboard
            }
        });

        // Sự kiện Mục 7.2 & 7.3: Cộng / Trừ ngày
        document.getElementById("as-unit-mode-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-as-unit-mode]");
            if (!btn) return;
            asUnitMode = btn.dataset.asUnitMode === "workdays" ? "workdays" : "calendar";
            syncAddSubUnitUi();
            computeDateAddSub();
        });

        document.getElementById("as-workweek-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-as-workweek]");
            if (!btn) return;
            asWorkweek = btn.dataset.asWorkweek === "mon-sat" ? "mon-sat" : "mon-fri";
            syncAddSubUnitUi();
            computeDateAddSub();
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
            const yVal = Number(btn.dataset.asY || 0);
            const mVal = Number(btn.dataset.asM || 0);
            const wVal = Number(btn.dataset.asW || 0);
            const dVal = Number(btn.dataset.asD || 0);

            if (asUnitMode === "workdays" && (yVal > 0 || mVal > 0)) {
                asUnitMode = "calendar";
                syncAddSubUnitUi();
            }

            setVal("as-years", yVal);
            setVal("as-months", mVal);
            setVal("as-weeks", wVal);
            setVal("as-days", dVal);
            computeDateAddSub();
        });

        document.getElementById("as-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            asBasePicker?.setState({ day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() });
            computeDateAddSub();
        });

        document.getElementById("as-copy-btn")?.addEventListener("click", async () => {
            if (!lastAddSubSummaryText) return;
            try {
                await copyTextFallback(lastAddSubSummaryText);
                flashCopyButton("as-copy-btn", "as-copy-label", "Sao chép");
            } catch (err) {
                // Trình duyệt chặn clipboard
            }
        });
    });
})();
