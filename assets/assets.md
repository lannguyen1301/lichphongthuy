# asset folder

## css folder

### main.css

### main.css.map

## favicon folder

## icons folder

## images folder

### calendar-covers folder

### chứa ảnh của từng folder thang-01 -> thang-12

### events folder

#### chứa toàn bộ ảnh event

### figures folder

#### chứa ảnh của các nhân vật

### iching folder

#### chứa toàn bộ 64 ảnh iching

### numerology folder

#### chứa toàn bộ ảnh thần số học

### tarot folder

#### chứa toàn bộ ảnh tarot

## js folder

### utilities folder

#### util-calendar.js

```js
// assets/js/utilities/util-calendar.js
// Mục 2 (Đổi ngày Bento 6 thẻ), Mục 3 (24 Tiết khí lọc 4 mùa + 6 animation), Mục 7 (Tính khoảng cách & Cộng/Trừ ngày)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { pad, setText, setAttr, buildBentoTooltipHtml, openUtilModal, createBentoDatePicker } = Hub;

    // ==================== MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG TẠI CHỖ ====================
    let ucDay = 15;
    let ucMonth = 11;
    let ucYear = 2026;
    let ucYearStart = 2020;
    let ucMode = "solar2lunar";
    let lastConvertedContext = null;

    const renderUcPickers = () => {
        const maxDays = ucMode === "solar2lunar" ? new Date(ucYear, ucMonth, 0).getDate() : 30;
        if (ucDay > maxDays) ucDay = maxDays;

        setText("uc-day-text", `Ngày ${pad(ucDay)}`);
        setText("uc-month-text", `Tháng ${pad(ucMonth)}`);
        setText("uc-year-text", `Năm ${ucYear}`);
        setText("uc-year-range-label", `${ucYearStart} - ${ucYearStart + 11}`);
        setText("uc-mode-text", ucMode === "solar2lunar" ? "Dương lịch → Âm lịch" : "Âm lịch → Dương lịch");

        const dayList = document.getElementById("uc-day-list");
        if (dayList) {
            let html = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === ucDay;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-uc-day="${d}">${pad(d)}</button></li>`;
            }
            dayList.innerHTML = html;
        }

        const monthList = document.getElementById("uc-month-list");
        if (monthList) {
            let html = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === ucMonth;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-uc-month="${m}">Tháng ${pad(m)}</button></li>`;
            }
            monthList.innerHTML = html;
        }

        const yearList = document.getElementById("uc-year-list");
        if (yearList) {
            let html = "";
            for (let y = ucYearStart; y < ucYearStart + 12; y++) {
                const isSel = y === ucYear;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-uc-year="${y}">${y}</button></li>`;
            }
            yearList.innerHTML = html;
        }
    };

    const renderInlineConverter = () => {
        const grid = document.getElementById("uc-result-grid");
        if (!grid || !window.LunarEngine) return;

        let sDay = ucDay;
        let sMonth = ucMonth;
        let sYear = ucYear;

        if (ucMode === "lunar2solar") {
            const conv = window.LunarEngine.convertLunar2Solar(ucDay, ucMonth, ucYear, 0);
            if (conv && conv.sDay > 0) {
                sDay = conv.sDay;
                sMonth = conv.sMonth;
                sYear = conv.sYear;
            }
        }

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        const isoDate = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;
        lastConvertedContext = { info, sDay, sMonth, sYear, isoDate };

        const cards = [
            {
                key: "solar",
                badge: "Dương Lịch",
                icon: "./assets/icons/calendar.svg",
                filtered: false,
                title: `${pad(sDay)}/${pad(sMonth)}/${sYear}`,
                sub: info.bilingualWeekday,
                desc: `Tiết khí: ${info.solarTerm} • Trực: ${info.trucObj.name} (${info.trucObj.short}).`,
                foot: "Mở tờ lịch ngày này",
            },
            {
                key: "lunar",
                badge: `Âm Lịch • ${info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu"}`,
                icon: `./assets/icons/zodiac/${info.yearZodiacFile}.svg`,
                filtered: true,
                title: `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`,
                sub: `Năm ${info.yearCanChi} (${info.yearNapAm})`,
                desc: `Tháng ${info.monthCanChi} • Ngày ${info.dayCanChi} • Giờ đầu ngày: ${info.ratHourCanChi}.`,
                foot: "Xem giải nghĩa Âm lịch",
            },
            {
                key: "canchi",
                badge: info.fortuneStatus === "good" ? "Ngày Hoàng Đạo" : "Can Chi & Xung Hợp",
                icon: `./assets/icons/zodiac/${info.zodiacFile}.svg`,
                filtered: true,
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
                title: "Khung Giờ Tốt",
                sub: "Chọn giờ lành khởi sự",
                desc: info.goodHoursStr,
                foot: "Xem bảng 12 canh giờ",
            },
        ];

        grid.innerHTML = `
            <div class="util-catalog-grid">
                ${cards
                    .map(
                        (c, idx) => `
                            <article
                                class="util-bento-item ${idx < 2 ? "is-current-highlight" : ""} has-bento-tooltip"
                                data-conv-card="${c.key}"
                                role="button"
                                tabindex="0"
                                aria-label="${c.badge}: ${c.title}, ${c.sub}"
                            >
                                <span class="util-bento-item__bg-wrap" aria-hidden="true">
                                    <img src="${c.icon}" alt="" class="util-bento-item__watermark" />
                                </span>
                                <div class="util-bento-item__top">
                                    <span class="util-bento-item__icon-box ${c.filtered ? "util-bento-item__icon-box--filtered" : ""}">
                                        <img src="${c.icon}" alt="" aria-hidden="true" />
                                    </span>
                                    <span class="util-bento-item__badge">${c.badge}</span>
                                </div>
                                <div class="util-bento-item__body">
                                    <strong class="util-bento-item__title">${c.title}</strong>
                                    <span class="util-bento-item__sub">${c.sub}</span>
                                </div>
                                <p class="util-bento-item__desc">${c.desc}</p>
                                <footer class="util-bento-item__foot">
                                    <span>${c.foot}</span>
                                    <span aria-hidden="true">&#8594;</span>
                                </footer>
                                ${buildBentoTooltipHtml(c.title, `${c.sub}. ${c.desc}`, `✦ Bấm để mở thẻ ${c.badge}`)}
                            </article>
                        `,
                    )
                    .join("")}
            </div>
        `;
    };

    // ==================== MỤC 3: TRA CỨU 24 TIẾT KHÍ ====================
    let stViewingYear = 2026;
    let stSeasonFilter = "all";

    const SOLAR_TERMS_DATA = [
        [
            "Tiểu Hàn",
            "05/01",
            "15:13",
            "winter",
            "sun",
            "term-winter-minor-cold.svg",
            "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
        ],
        [
            "Đại Hàn",
            "20/01",
            "08:35",
            "winter",
            "sun",
            "term-winter-major-cold.svg",
            "Rét cực điểm — Tiết khí cuối năm âm lịch, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
        ],
        [
            "Lập Xuân",
            "04/02",
            "02:50",
            "spring",
            "sprout",
            "term-spring.svg",
            "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
        ],
        [
            "Vũ Thủy",
            "18/02",
            "22:40",
            "spring",
            "rain",
            "term-rain.svg",
            "Mưa xuân — Hơi ẩm tăng dần, mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
        ],
        [
            "Kinh Trập",
            "05/03",
            "20:44",
            "spring",
            "thunder",
            "term-thunder.svg",
            "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
        ],
        [
            "Xuân Phân",
            "20/03",
            "21:32",
            "spring",
            "snow",
            "term-spring-equinox.svg",
            "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa.",
            "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
        ],
        [
            "Thanh Minh",
            "05/04",
            "01:22",
            "spring",
            "sprout",
            "term-spring-clear.svg",
            "Trời trong sáng — Tiết trời quang đãng, gắn liền với truyền thống tảo mộ tri ân tổ tiên.",
            "Hợp đi tảo mộ, tri ân tổ tiên, du xuân ngoài trời và khởi sự việc thiện lành.",
        ],
        [
            "Cốc Vũ",
            "20/04",
            "08:24",
            "spring",
            "rain",
            "term-grain-rain.svg",
            "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu phát triển vượt bậc.",
            "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
        ],
        [
            "Lập Hạ",
            "05/05",
            "18:30",
            "summer",
            "sun",
            "term-summer-sun.svg",
            "Bắt đầu mùa hạ — Nắng vàng rực rỡ, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
        ],
        [
            "Tiểu Mãn",
            "21/05",
            "07:23",
            "summer",
            "sprout",
            "term-grain.svg",
            "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy báo hiệu mùa màng bội thu.",
            "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
        ],
        [
            "Mang Chủng",
            "05/06",
            "22:32",
            "summer",
            "sprout",
            "term-grain-ear.svg",
            "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
        ],
        [
            "Hạ Chí",
            "21/06",
            "15:10",
            "summer",
            "sun",
            "term-summer-solstice.svg",
            "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
        ],
        [
            "Tiểu Thử",
            "07/07",
            "08:45",
            "summer",
            "sun",
            "term-summer-minor-heat.svg",
            "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm mưa dông mùa hạ.",
            "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
        ],
        [
            "Đại Thử",
            "23/07",
            "02:12",
            "summer",
            "sun",
            "term-summer-major-heat.svg",
            "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, hành Hỏa vượng.",
            "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
        ],
        [
            "Lập Thu",
            "07/08",
            "18:28",
            "autumn",
            "wind",
            "term-autumn-wind.svg",
            "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
        ],
        [
            "Xử Thử",
            "23/08",
            "09:05",
            "autumn",
            "wind",
            "term-autumn-cool.svg",
            "Dứt nắng nóng — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
        ],
        [
            "Bạch Lộ",
            "07/09",
            "21:18",
            "autumn",
            "rain",
            "term-dew.svg",
            "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành giọt sương trên lá.",
            "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
        ],
        [
            "Thu Phân",
            "23/09",
            "06:49",
            "autumn",
            "snow",
            "term-autumn-day-night.svg",
            "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo.",
            "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
        ],
        [
            "Hàn Lộ",
            "08/10",
            "13:02",
            "autumn",
            "rain",
            "term-cold-dew.svg",
            "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày.",
            "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
        ],
        [
            "Sương Giáng",
            "23/10",
            "16:15",
            "autumn",
            "rain",
            "term-frost.svg",
            "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi sang đông.",
            "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
        ],
        [
            "Lập Đông",
            "07/11",
            "16:20",
            "winter",
            "wind",
            "term-winter-snow.svg",
            "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
        ],
        [
            "Tiểu Tuyết",
            "22/11",
            "13:45",
            "winter",
            "snow",
            "term-winter-minor-snow.svg",
            "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
        ],
        [
            "Đại Tuyết",
            "07/12",
            "09:08",
            "winter",
            "snow",
            "term-winter-major-snow.svg",
            "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
        ],
        [
            "Đông Chí",
            "22/12",
            "03:02",
            "winter",
            "snow",
            "term-winter-solstice.svg",
            "Giữa đông — Đêm dài nhất trong năm; từ sau Đông Chí dương khí bắt đầu hồi sinh.",
            "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
        ],
    ];

    const SEASON_VN = {
        spring: "Mùa Xuân • Hành Mộc",
        summer: "Mùa Hạ • Hành Hỏa",
        autumn: "Mùa Thu • Hành Kim",
        winter: "Mùa Đông • Hành Thủy",
    };

    const renderSolarTermsPanel = () => {
        setText("st-year-title", String(stViewingYear));
        setText("st-year-badge", `Năm ${stViewingYear}`);
        const grid = document.getElementById("st-cards-grid");
        if (!grid) return;

        const curTerm = window.LunarEngine
            ? window.LunarEngine.getFullDayInfo(new Date().getDate(), new Date().getMonth() + 1, stViewingYear)
                  .solarTerm
            : "Lập Đông";

        const filtered = SOLAR_TERMS_DATA.filter((item) => stSeasonFilter === "all" || item[3] === stSeasonFilter);

        grid.innerHTML = filtered
            .map(([name, ddmm, timeStr, seasonKey, animGroup, icon, desc, advice]) => {
                const isCur = name === curTerm;
                const iconPath = `./assets/icons/weather/${icon}`;
                const seasonLabel = SEASON_VN[seasonKey];
                const idx = SOLAR_TERMS_DATA.findIndex((x) => x[0] === name);

                return `
                    <article
                        class="util-bento-item ${isCur ? "is-current-highlight" : ""} has-bento-tooltip"
                        data-term-anim="${animGroup}"
                        data-st-idx="${idx}"
                        role="button"
                        tabindex="0"
                        aria-label="Tiết ${name}, ${ddmm}/${stViewingYear}, ${seasonLabel}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            <img src="${iconPath}" alt="" class="util-bento-item__watermark" />
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered">
                                <img src="${iconPath}" alt="" aria-hidden="true" />
                            </span>
                            <span class="util-bento-item__badge">${ddmm}/${stViewingYear} • ${timeStr}</span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">Tiết ${name} ${isCur ? "• Hiện tại" : ""}</strong>
                            <span class="util-bento-item__sub">${seasonLabel}</span>
                        </div>
                        <p class="util-bento-item__desc">${desc}</p>
                        <footer class="util-bento-item__foot">
                            <span>Xem dưỡng sinh &amp; hành sự</span>
                            <span aria-hidden="true">&#8594;</span>
                        </footer>
                        ${buildBentoTooltipHtml(`Tiết ${name} (${ddmm}/${stViewingYear})`, `${desc} ${advice}`, `✦ Bấm để mở thẻ chi tiết Tiết ${name}`)}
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

        setText("dd-val-years", String(years));
        setText("dd-val-months", String(months));
        setText("dd-val-weeks", String(weeks));
        setText("dd-val-days", String(totalDays));
        setText("dd-val-hours", totalHours.toLocaleString("vi-VN"));
        setText("dd-val-minutes", totalMins.toLocaleString("vi-VN"));
        setText("dd-total-days-badge", `Tổng thời gian: ${totalDays} ngày`);

        if (window.LunarEngine) {
            const l1 = window.LunarEngine.getFullDayInfo(s.day, s.month, s.year);
            const l2 = window.LunarEngine.getFullDayInfo(e.day, e.month, e.year);
            setText(
                "dd-start-lunar-hint",
                `Âm lịch: ${pad(l1.lunarDay)}/${pad(l1.lunarMonth)}/${l1.lunarYear} (Ngày ${l1.dayCanChi} • ${l1.dayNapAm})`,
            );
            setText(
                "dd-end-lunar-hint",
                `Âm lịch: ${pad(l2.lunarDay)}/${pad(l2.lunarMonth)}/${l2.lunarYear} (Ngày ${l2.dayCanChi} • ${l2.dayNapAm})`,
            );
        }
    };

    const computeDateAddSub = () => {
        if (!asBasePicker) return;
        const b = asBasePicker.getState();
        const yOff = Number(document.getElementById("as-years")?.value || 0);
        const mOff = Number(document.getElementById("as-months")?.value || 0);
        const wOff = Number(document.getElementById("as-weeks")?.value || 0);
        const dOff = Number(document.getElementById("as-days")?.value || 0);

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
            const info = window.LunarEngine.getFullDayInfo(td, tm, ty);
            setText(
                "as-res-lunar",
                `Nhằm ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear} Âm lịch • Năm ${info.yearCanChi} • Ngày ${info.dayCanChi} (${info.dayNapAm})`,
            );
        }
    };

    // Đồng bộ subpanel Cộng/Trừ ngày khi đổi Route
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

    // Ủy quyền Modal cho Mục 2 & Mục 3
    Hub.registerModalHandler((e) => {
        const convCard = e.target.closest("[data-conv-card]");
        if (convCard && lastConvertedContext) {
            const { info, sDay, sMonth, sYear, isoDate } = lastConvertedContext;
            openUtilModal({
                category: "Đổi Ngày Âm ⇄ Dương",
                title: `Ngày ${pad(sDay)}/${pad(sMonth)}/${sYear} DL (${pad(info.lunarDay)}/${pad(info.lunarMonth)} ÂL)`,
                visualHtml: `<img src="./assets/icons/zodiac/${info.zodiacFile}.svg" alt="" /><strong>Ngày ${info.dayCanChi}</strong>`,
                isFilteredVisual: true,
                pills: [info.yearCanChi, info.dayNapAm, `Tiết ${info.solarTerm}`],
                desc: `Ngày ${pad(sDay)}/${pad(sMonth)}/${sYear} Dương lịch nhằm ngày ${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear} Âm lịch (Năm ${info.yearCanChi}, Tháng ${info.monthCanChi}, Ngày ${info.dayCanChi}).`,
                advice: `Trực ${info.trucObj.name}: ${info.trucObj.desc} • 6 Giờ Hoàng Đạo: ${info.goodHoursStr}.`,
                actionHref: `./day.html?date=${isoDate}`,
                actionLabel: "Mở trang Chi tiết Ngày này",
            });
            return true;
        }

        const stCard = e.target.closest("[data-st-idx]");
        if (stCard) {
            const item = SOLAR_TERMS_DATA[Number(stCard.dataset.stIdx)];
            if (!item) return true;
            const [name, ddmm, timeStr, seasonKey, , icon, desc, advice] = item;
            openUtilModal({
                category: "Nhị Thập Tứ Tiết Khí",
                title: `Tiết ${name} (${ddmm}/${stViewingYear})`,
                visualHtml: `<img src="./assets/icons/weather/${icon}" alt="" /><strong>${SEASON_VN[seasonKey]}</strong>`,
                isFilteredVisual: true,
                pills: [`Khởi tiết: ${timeStr}`, SEASON_VN[seasonKey], `Năm ${stViewingYear}`],
                desc,
                advice,
                actionHref: `./day.html?date=${stViewingYear}-${ddmm.split("/")[1]}-${ddmm.split("/")[0]}`,
                actionLabel: `Xem lịch ngày ${ddmm}/${stViewingYear}`,
            });
            return true;
        }
        return false;
    });

    Hub.registerModule(() => {
        const now = new Date();
        ucDay = now.getDate();
        ucMonth = now.getMonth() + 1;
        ucYear = now.getFullYear();
        ucYearStart = Math.floor(ucYear / 12) * 12 - 4;

        ddStartPicker = createBentoDatePicker(
            "dd-start-pickers",
            { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() },
            computeDateDiff,
        );
        ddEndPicker = createBentoDatePicker("dd-end-pickers", { day: 17, month: 2, year: 2027 }, computeDateDiff);
        asBasePicker = createBentoDatePicker(
            "as-base-pickers",
            { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() },
            computeDateAddSub,
        );

        renderUcPickers();
        renderInlineConverter();
        renderSolarTermsPanel();
        computeDateDiff();
        computeDateAddSub();

        // Sự kiện Mục 2: Đổi ngày
        document.getElementById("uc-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-day]");
            if (!btn) return;
            e.stopPropagation();
            ucDay = Number(btn.dataset.ucDay);
            document.getElementById("uc-day-dropdown")?.removeAttribute("open");
            renderUcPickers();
            renderInlineConverter();
        });

        document.getElementById("uc-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-month]");
            if (!btn) return;
            e.stopPropagation();
            ucMonth = Number(btn.dataset.ucMonth);
            document.getElementById("uc-month-dropdown")?.removeAttribute("open");
            renderUcPickers();
            renderInlineConverter();
        });

        document.getElementById("uc-year-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-year]");
            if (!btn) return;
            e.stopPropagation();
            ucYear = Number(btn.dataset.ucYear);
            document.getElementById("uc-year-dropdown")?.removeAttribute("open");
            renderUcPickers();
            renderInlineConverter();
        });

        document.getElementById("uc-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            ucYearStart -= 12;
            renderUcPickers();
        });

        document.getElementById("uc-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            ucYearStart += 12;
            renderUcPickers();
        });

        document.getElementById("uc-mode-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-uc-mode]");
            if (!btn) return;
            e.stopPropagation();
            ucMode = btn.dataset.ucMode;
            document.querySelectorAll("[data-uc-mode]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-selected", isSel);
                b.setAttribute("aria-selected", String(isSel));
            });
            document.getElementById("uc-mode-dropdown")?.removeAttribute("open");
            renderUcPickers();
            renderInlineConverter();
        });

        document.getElementById("uc-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            ucDay = t.getDate();
            ucMonth = t.getMonth() + 1;
            ucYear = t.getFullYear();
            ucYearStart = Math.floor(ucYear / 12) * 12 - 4;
            ucMode = "solar2lunar";
            renderUcPickers();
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
            stSeasonFilter = btn.dataset.stSeason;
            document.querySelectorAll("[data-st-season]").forEach((b) => b.classList.toggle("is-active", b === btn));
            renderSolarTermsPanel();
        });

        // Sự kiện Mục 7: Cộng / Trừ ngày
        ["as-years", "as-months", "as-weeks", "as-days"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", computeDateAddSub);
        });
        document.getElementById("as-today-btn")?.addEventListener("click", () => {
            const t = new Date();
            asBasePicker?.setState({ day: t.getDate(), month: t.getMonth() + 1, year: t.getFullYear() });
            computeDateAddSub();
        });
    });
})();
```

#### util-clock.js

```js
// assets/js/utilities/util-clock.js
// Mục 1 Bento (Lazy-loaded qua templates/utilities/clock.html):
// Lưu báo thức & lịch sử đếm ngược vào localStorage, vòng SVG r=116 thoáng chữ, Bento Deck báo thức khóa tròn 12 cột
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const { pad, escapeHtml, setText, playSoundEffect, stopCurrentAudio } = Hub;

    const ALARMS_STORAGE_KEY = "feng_shui_util_alarms_v1";
    const CD_HISTORY_STORAGE_KEY = "feng_shui_util_cd_history_v1";
    const RING_CIRCUMFERENCE = 2 * Math.PI * 116; // viewBox 260, r = 116 -> ~728.85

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
    let alarmClockInterval = null;

    const safeEscape = (str) =>
        typeof escapeHtml === "function"
            ? escapeHtml(str)
            : String(str || "")
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;");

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

    // ==================== 1.2. HELPERS COUNTDOWN ====================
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
    };

    const setCountdownState = (state) => {
        const root = document.getElementById("cd-bento-root");
        const badge = document.getElementById("cd-status-badge");
        if (root) root.dataset.clockState = state;
        if (badge) badge.dataset.clockState = state;
    };

    const renderCountdownHistory = () => {
        const histBody = document.getElementById("cd-history-body");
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
                            <strong>${safeEscape(item.title)}</strong>
                            <small>${item.duration} • Lúc ${item.startedAt}</small>
                        </div>
                        <button
                            type="button"
                            class="util-cd-history-tile__replay"
                            data-cd-replay-sec="${item.seconds}"
                            data-cd-replay-title="${safeEscape(item.title)}"
                            title="Nạp lại mốc ${item.duration}"
                        >
                            &#8635; Nạp lại
                        </button>
                    </article>
                `,
            )
            .join("");
    };

    // ==================== 1.3. HELPERS ALARM & KHÓA HÀNG BENTO 12 CỘT ====================
    const getMinutesUntilAlarm = (alarm, now = new Date()) => {
        const nowMin = now.getHours() * 60 + now.getMinutes();
        const targetMin = alarm.hour * 60 + alarm.minute;
        let diff = targetMin - nowMin;
        if (diff <= 0) diff += 24 * 60;
        return diff;
    };

    const formatRemainMinutes = (mins) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        if (h === 0) return `Còn ${m} phút`;
        if (m === 0) return `Còn ${h} giờ`;
        return `Còn ${h} giờ ${m} phút`;
    };

    const getAlarmPeriodMeta = (hour) => {
        if (hour >= 5 && hour < 11) return { key: "morning", label: "🌅 Buổi sáng" };
        if (hour >= 11 && hour < 14) return { key: "afternoon", label: "☀️ Buổi trưa" };
        if (hour >= 14 && hour < 18) return { key: "afternoon", label: "🌤️ Buổi chiều" };
        if (hour >= 18 && hour < 22) return { key: "evening", label: "🌇 Buổi tối" };
        return { key: "night", label: "🌙 Đêm khuya" };
    };

    // Tính toán mảng span cho từng thẻ báo thức sao cho MỌI HÀNG luôn cộng tròn đúng 12 cột (0 khoảng trống)
    const computeAlarmBentoSpans = (count) => {
        if (count <= 0) return [];
        if (count === 1) return [12];
        if (count === 2) return [7, 5];

        const spans = [7, 5]; // Hàng 1 luôn là cặp Bento 7 + 5 tôn báo thức gần nhất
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

    const syncAlarmComposerPreview = () => {
        const h = Math.min(23, Math.max(0, Number(document.getElementById("al-input-hour")?.value || 0)));
        const m = Math.min(59, Math.max(0, Number(document.getElementById("al-input-minute")?.value || 0)));
        setText("al-preview-time", `${pad(h)}:${pad(m)}`);
    };

    const renderAlarmsList = () => {
        const container = document.getElementById("al-list-container");
        const heroEl = document.getElementById("al-next-hero");
        if (!container) return;

        const now = new Date();
        const activeAlarms = alarmsList
            .filter((a) => a.enabled)
            .map((a) => ({ ...a, remainMin: getMinutesUntilAlarm(a, now) }))
            .sort((a, b) => a.remainMin - b.remainMin);

        const nextAlarm = activeAlarms[0] || null;

        setText("al-active-count", `${activeAlarms.length} đang bật`);
        setText(
            "al-total-hint",
            alarmsList.length
                ? `${alarmsList.length} báo thức (đã lưu trên máy) • Sắp xếp gần nhất`
                : "Chưa có báo thức",
        );

        if (heroEl) heroEl.dataset.empty = String(!nextAlarm);
        if (nextAlarm) {
            setText("al-next-time", `${pad(nextAlarm.hour)}:${pad(nextAlarm.minute)}`);
            setText("al-next-title", nextAlarm.title);
            setText("al-next-countdown", `⏰ ${formatRemainMinutes(nextAlarm.remainMin)} nữa đổ chuông`);
        } else {
            setText("al-next-time", "--:--");
            setText("al-next-title", "Chưa có báo thức nào đang bật");
            setText("al-next-countdown", "Bật hoặc thêm báo thức ở bên phải");
        }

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
                const remainMin = getMinutesUntilAlarm(a, now);
                const period = getAlarmPeriodMeta(a.hour);
                const timeStr = `${pad(a.hour)}:${pad(a.minute)}`;
                const colSpan = bentoSpans[idx] || 4;

                return `
                    <article
                        class="util-alarm-item ${a.enabled ? "" : "is-disabled"}"
                        data-alarm-id="${a.id}"
                        data-is-next="${isNext}"
                        data-bento-span="${colSpan}"
                        data-alarm-period="${period.key}"
                    >
                        <div class="util-alarm-item__head">
                            <span class="util-alarm-item__period">${period.label}</span>
                            ${isNext ? `<span class="util-alarm-item__next-tag">Sắp kêu</span>` : ""}
                        </div>

                        <div class="util-alarm-item__main">
                            <strong class="util-alarm-item__time">${timeStr}</strong>
                            <span class="util-alarm-item__title">${safeEscape(a.title)}</span>
                            <span class="util-alarm-item__remain">
                                ${a.enabled ? formatRemainMinutes(remainMin) : "Đang tạm tắt"}
                            </span>
                        </div>

                        <footer class="util-alarm-item__foot">
                            <small class="util-alarm-item__meta">🔁 ${safeEscape(a.repeat || "Hằng ngày")}</small>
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
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <polyline points="3 6 5 6 21 6"></polyline>
                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                        <line x1="10" y1="11" x2="10" y2="17"></line>
                                        <line x1="14" y1="11" x2="14" y2="17"></line>
                                    </svg>
                                </button>
                            </div>
                        </footer>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== ĐĂNG KÝ MODULE THEO KHÓA "clock" (CHẠY SAU KHI NẠP clock.html) ====================
    Hub.registerModule("clock", () => {
        renderStopwatchLaps();
        syncCountdownVisual(cdRemainingSec, cdTotalSec);
        renderCountdownHistory();
        syncAlarmComposerPreview();
        renderAlarmsList();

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
        const applyCountdownInputs = (totalSec, customTitle = "") => {
            const safeTotal = Math.max(0, Number(totalSec) || 0);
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
            syncCountdownVisual(cdRemainingSec, cdTotalSec);
        };

        ["cd-input-hours", "cd-input-minutes", "cd-input-seconds"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", () => {
                if (cdRunning) return;
                const h = Number(document.getElementById("cd-input-hours")?.value || 0);
                const m = Number(document.getElementById("cd-input-minutes")?.value || 0);
                const s = Number(document.getElementById("cd-input-seconds")?.value || 0);
                cdRemainingSec = Math.max(0, h * 3600 + m * 60 + s);
                cdTotalSec = Math.max(1, cdRemainingSec);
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
                setText("cd-end-at-label", "Sẵn sàng đếm ngược");
            };
        });

        document.getElementById("cd-history-body")?.addEventListener("click", (e) => {
            const replayBtn = e.target.closest("[data-cd-replay-sec]");
            if (!replayBtn || cdRunning) return;
            applyCountdownInputs(Number(replayBtn.dataset.cdReplaySec || 300), replayBtn.dataset.cdReplayTitle || "");
            setCountdownState("idle");
            setText("cd-end-at-label", "Đã nạp lại mốc thời gian");
        });

        const cdAudioInput = document.getElementById("cd-audio-file");
        document.getElementById("cd-upload-sound-btn")?.addEventListener("click", () => cdAudioInput?.click());
        cdAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            customCountdownAudioUrl = URL.createObjectURL(file);
            setText("cd-sound-file-label", `🎵 ${file.name}`);
            playSoundEffect(customCountdownAudioUrl);
        });

        document.getElementById("cd-test-sound-btn")?.addEventListener("click", () => {
            playSoundEffect(customCountdownAudioUrl);
        });

        const cdStartBtn = document.getElementById("cd-start-btn");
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
                            setText("cd-status-badge", "🔔 Đã hết giờ!");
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

        // ---------- 1.3. ĐỒNG HỒ BÁO THỨC (LƯU LOCALSTORAGE) ----------
        ["al-input-hour", "al-input-minute"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", syncAlarmComposerPreview);
        });

        document.querySelectorAll("[data-al-quick]").forEach((chip) => {
            chip.onclick = () => {
                const [qh, qm] = String(chip.dataset.alQuick || "06:30")
                    .split(":")
                    .map(Number);
                const hEl = document.getElementById("al-input-hour");
                const mEl = document.getElementById("al-input-minute");
                if (hEl) hEl.value = String(qh);
                if (mEl) mEl.value = String(qm);
                syncAlarmComposerPreview();
            };
        });

        const alAudioInput = document.getElementById("al-audio-file");
        document.getElementById("al-upload-sound-btn")?.addEventListener("click", () => alAudioInput?.click());
        alAudioInput?.addEventListener("change", (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            customAlarmAudioUrl = URL.createObjectURL(file);
            setText("al-sound-file-label", `🎵 ${file.name}`);
            playSoundEffect(customAlarmAudioUrl);
        });

        document.getElementById("al-test-sound-btn")?.addEventListener("click", () => {
            playSoundEffect(customAlarmAudioUrl);
        });

        document.getElementById("al-repeat-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-al-repeat]");
            if (!btn) return;
            e.stopPropagation();
            const val = btn.dataset.alRepeat;
            const textEl = document.getElementById("al-repeat-text");
            if (textEl) {
                textEl.textContent = val;
                textEl.dataset.repeatVal = val;
            }
            document.querySelectorAll("[data-al-repeat]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-selected", isSel);
                b.setAttribute("aria-selected", String(isSel));
            });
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

        document.getElementById("al-add-btn")?.addEventListener("click", () => {
            const hour = Math.min(23, Math.max(0, Number(document.getElementById("al-input-hour")?.value || 6)));
            const minute = Math.min(59, Math.max(0, Number(document.getElementById("al-input-minute")?.value || 30)));
            const title = document.getElementById("al-input-title")?.value.trim() || "Nhắc nhở báo thức";
            const repeat = document.getElementById("al-repeat-text")?.dataset.repeatVal || "Hằng ngày";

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

            alarmsList.push({ id: Date.now(), hour, minute, title, repeat, enabled: true });
            saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
            renderAlarmsList();
            showAlarmHint(
                `✓ Đã lưu báo thức ${pad(hour)}:${pad(minute)} (${formatRemainMinutes(getMinutesUntilAlarm({ hour, minute }))}).`,
            );
        });

        document.getElementById("al-list-container")?.addEventListener("click", (e) => {
            const toggleBtn = e.target.closest("[data-toggle-alarm]");
            if (toggleBtn) {
                const id = Number(toggleBtn.dataset.toggleAlarm);
                alarmsList = alarmsList.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a));
                saveStoredList(ALARMS_STORAGE_KEY, alarmsList);
                renderAlarmsList();
                return;
            }
            const delBtn = e.target.closest("[data-del-alarm]");
            if (delBtn) {
                const id = Number(delBtn.dataset.delAlarm);
                alarmsList = alarmsList.filter((a) => a.id !== id);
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

            if (cur.getSeconds() === 0) {
                alarmsList.forEach((a) => {
                    if (a.enabled && a.hour === cur.getHours() && a.minute === cur.getMinutes()) {
                        const banner = document.getElementById("al-ringing-banner");
                        if (banner) banner.hidden = false;
                        setText("al-ringing-title", `${pad(a.hour)}:${pad(a.minute)} — ${a.title}`);
                        playSoundEffect(customAlarmAudioUrl);
                    }
                });
            }
        }, 1000);
    });
})();
```

#### util-core.js

```js
// assets/js/utilities/util-core.js
// Lõi Utilities: Lazy-load template theo Tab/Subtab, URL mặc định sạch, cấu hình ảnh 800x1200,
// Singleton Modal, Bento Date Picker chuẩn a11y & Registry cô lập lỗi
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";
    const DEFAULT_CAT = "clock";
    const DEFAULT_SUB = "stopwatch";

    // Cấu hình tập trung cho 3 bộ thẻ bài 800x1200 (Sau này chuyển WebP chỉ đổi "png" -> "webp")
    const CARD_IMG_EXT = "webp";
    const CARD_IMG_WIDTH = 800;
    const CARD_IMG_HEIGHT = 1200;
    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = CARD_IMG_EXT;
    const ICHING_IMG_DIR = "./assets/images/iching";
    const NUMEROLOGY_IMG_DIR = "./assets/images/numerology";
    const ICHING_ICON_DIR = "./assets/icons/iching";
    const HOROSCOPE_ICON_DIR = "./assets/icons/horoscope";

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
            { id: "fs-napam", label: "30 Nạp Âm" },
            { id: "fs-lucdieu", label: "Lục Diệu & Xuất Hành" },
            { id: "fs-bagua", label: "12 Trực & Bát Quái" },
        ],
    };

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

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

    const resolveCardImageUrl = (basePath, ext = CARD_IMG_EXT) => {
        if (!basePath) return "";
        const normalized = String(basePath).trim().startsWith("/")
            ? `.${String(basePath).trim()}`
            : String(basePath).trim();
        if (/\.svg$/i.test(normalized)) return normalized;
        return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
    };

    // Tự trích mảng dữ liệu kể cả khi JSON bọc trong { cards: [...] }, { hexagrams: [...] }, { data: [...] }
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

    // ==================== 1. HỆ THỐNG ÂM THANH ====================
    let activeAudioPlayer = null;

    const stopCurrentAudio = () => {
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
            const ctx = new AudioCtx();
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.14);
                gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.14);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.14 + 0.48);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(ctx.currentTime + idx * 0.14);
                osc.stop(ctx.currentTime + idx * 0.14 + 0.48);
            });
        } catch (e) {
            // Trình duyệt chặn autoplay
        }
    };

    const playSoundEffect = (customUrl = "") => {
        stopCurrentAudio();
        if (customUrl) {
            try {
                activeAudioPlayer = new Audio(customUrl);
                activeAudioPlayer.play().catch(() => playSynthesizedBell());
                return;
            } catch (e) {
                playSynthesizedBell();
                return;
            }
        }
        playSynthesizedBell();
    };

    // ==================== 2. SINGLETON MODAL (#util-detail-modal) ====================
    let modalSlideUrls = [];
    let modalSlideIdx = 0;
    let lastFocusedBeforeModal = null;

    const closeUtilModal = () => {
        const modal = document.getElementById("util-detail-modal");
        if (!modal) return;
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

    // ==================== 3. ĐỒNG BỘ ARIA-EXPANDED & BENTO DATE PICKER ====================
    const syncDetailsAriaExpanded = (scopeEl) => {
        if (!scopeEl) return;
        scopeEl.querySelectorAll("details.bazi-picker").forEach((dd) => {
            if (dd.dataset.ariaSynced === "true") return;
            dd.dataset.ariaSynced = "true";

            const summary = dd.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(dd.open));

            dd.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(dd.open));
                if (dd.open) {
                    document.querySelectorAll("details.bazi-picker[open]").forEach((other) => {
                        if (other !== dd) other.removeAttribute("open");
                    });
                }
            });
        });
    };

    const createBentoDatePicker = (containerId, initialDate, onChangeCallback) => {
        const container = document.getElementById(containerId);
        if (!container) return null;

        const state = {
            day: initialDate.day || 15,
            month: initialDate.month || 11,
            year: initialDate.year || 2026,
            yearStart: Math.floor((initialDate.year || 2026) / 12) * 12 - 4,
        };

        const dayListId = `${containerId}-day-list`;
        const monthListId = `${containerId}-month-list`;
        const yearListId = `${containerId}-year-list`;

        const render = () => {
            const maxDays = new Date(state.year, state.month, 0).getDate();
            if (state.day > maxDays) state.day = maxDays;

            let daysHtml = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === state.day;
                daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-bp-day="${d}">${pad(d)}</button></li>`;
            }

            let monthsHtml = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === state.month;
                monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-bp-month="${m}">Tháng ${pad(m)}</button></li>`;
            }

            let yearsHtml = "";
            for (let y = state.yearStart; y < state.yearStart + 12; y++) {
                const isSel = y === state.year;
                yearsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" class="bazi-picker__option ${isSel ? "is-selected" : ""}" data-bp-year="${y}">${y}</button></li>`;
            }

            container.innerHTML = `
                <details class="bazi-picker js-cal-dropdown">
                    <summary class="bazi-picker__summary" aria-label="Chọn ngày, hiện tại Ngày ${pad(state.day)}" aria-expanded="false" aria-controls="${dayListId}">
                        <span class="bazi-picker__summary-text">Ngày ${pad(state.day)}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bazi-picker__arrow icon" />
                    </summary>
                    <div class="bazi-picker__popover bazi-picker__popover--days">
                        <div class="bazi-picker__popover-head">Chọn Ngày</div>
                        <ul class="bazi-picker__grid bazi-picker__grid--days" id="${dayListId}" role="listbox" aria-label="Danh sách ngày">${daysHtml}</ul>
                    </div>
                </details>

                <details class="bazi-picker js-cal-dropdown">
                    <summary class="bazi-picker__summary" aria-label="Chọn tháng, hiện tại Tháng ${pad(state.month)}" aria-expanded="false" aria-controls="${monthListId}">
                        <span class="bazi-picker__summary-text">Tháng ${pad(state.month)}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bazi-picker__arrow icon" />
                    </summary>
                    <div class="bazi-picker__popover bazi-picker__popover--months">
                        <div class="bazi-picker__popover-head">Chọn Tháng</div>
                        <ul class="bazi-picker__grid bazi-picker__grid--months" id="${monthListId}" role="listbox" aria-label="Danh sách tháng">${monthsHtml}</ul>
                    </div>
                </details>

                <details class="bazi-picker js-cal-dropdown">
                    <summary class="bazi-picker__summary" aria-label="Chọn năm, hiện tại Năm ${state.year}" aria-expanded="false" aria-controls="${yearListId}">
                        <span class="bazi-picker__summary-text">Năm ${state.year}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bazi-picker__arrow icon" />
                    </summary>
                    <div class="bazi-picker__popover bazi-picker__popover--years">
                        <div class="bazi-picker__year-nav">
                            <button type="button" class="bazi-picker__year-step" data-bp-yrange="-12" aria-label="Lùi 12 năm">&#10094;</button>
                            <span class="bazi-picker__year-range">${state.yearStart} - ${state.yearStart + 11}</span>
                            <button type="button" class="bazi-picker__year-step" data-bp-yrange="12" aria-label="Tiến 12 năm">&#10095;</button>
                        </div>
                        <ul class="bazi-picker__grid bazi-picker__grid--years" id="${yearListId}" role="listbox" aria-label="Danh sách năm">${yearsHtml}</ul>
                    </div>
                </details>
            `;

            syncDetailsAriaExpanded(container);
        };

        container.addEventListener("click", (e) => {
            const dBtn = e.target.closest("[data-bp-day]");
            const mBtn = e.target.closest("[data-bp-month]");
            const yBtn = e.target.closest("[data-bp-year]");
            const rBtn = e.target.closest("[data-bp-yrange]");

            if (rBtn) {
                e.stopPropagation();
                state.yearStart += Number(rBtn.dataset.bpYrange);
                render();
                const yearPicker = container.querySelectorAll(".bazi-picker")[2];
                if (yearPicker) {
                    yearPicker.setAttribute("open", "");
                    yearPicker.querySelector("summary")?.setAttribute("aria-expanded", "true");
                }
                return;
            }

            if (dBtn) state.day = Number(dBtn.dataset.bpDay);
            else if (mBtn) state.month = Number(mBtn.dataset.bpMonth);
            else if (yBtn) state.year = Number(yBtn.dataset.bpYear);
            else return;

            e.stopPropagation();
            render();
            if (typeof onChangeCallback === "function") onChangeCallback({ ...state });
        });

        render();
        return {
            getState: () => ({ ...state }),
            setState: (next) => {
                if (next.day) state.day = next.day;
                if (next.month) state.month = next.month;
                if (next.year) {
                    state.year = next.year;
                    state.yearStart = Math.floor(next.year / 12) * 12 - 4;
                }
                render();
            },
        };
    };

    // ==================== 4. LAZY-LOAD TEMPLATE THEO TAB / SUBTAB & DUAL-NAVBAR ====================
    let isCoreBooted = false;
    let activeCat = DEFAULT_CAT;
    let activeSub = DEFAULT_SUB;
    let currentRouteState = { cat: DEFAULT_CAT, sub: DEFAULT_SUB, highlight: "" };

    const legacyModuleCallbacks = [];
    const keyedModules = new Map(); // key ("clock" | "iching" | "tarot" ...) -> [{ fn, initialized }]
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
        if (!tplUrl) return true; // Đã có HTML tĩnh sẵn bên trong (tương thích ngược)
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

        // 1. Nếu panel cấp 1 dùng data-template (vd: templates/utilities/clock.html)
        const panelReady = await loadTemplateIntoElement(panel);
        if (panelReady) {
            runKeyedModuleIfReady(catKey, panel);
        }

        // 2. Nếu subpanel cấp 2 dùng data-template riêng (vd: iching.html / tarot.html)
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

        // URL sạch cho trang mặc định (utilities.html), chỉ gắn #hash khi người dùng mở tab/subtab khác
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
            if (isMatch) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });

        const subBar = document.getElementById("util-subnav-bar");
        const subList = document.getElementById("util-subnav-list");
        if (subBar && subList) {
            if (!subItems.length) {
                subBar.hidden = true;
            } else {
                subBar.hidden = false;
                subList.innerHTML = subItems
                    .map(
                        (item) => `
                            <li class="util-sub-nav__item">
                                <a
                                    href="${activeCat === DEFAULT_CAT && item.id === DEFAULT_SUB ? "./utilities.html" : `#${activeCat}/${item.id}`}"
                                    class="util-sub-nav__link ${item.id === activeSub ? "is-active" : ""}"
                                    ${item.id === activeSub ? 'aria-current="page"' : ""}
                                    data-util-sub="${item.id}"
                                >
                                    ${item.label}
                                </a>
                            </li>
                        `,
                    )
                    .join("");
            }
        }

        document.querySelectorAll(".util-panel").forEach((panel) => {
            panel.hidden = panel.dataset.panelCat !== activeCat;
        });

        // Nạp lười template (nếu panel/subpanel có data-template) trước khi bật subpanel và bắn route listener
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

    // ==================== 5. BOOTSTRAP TOÀN TRANG UTILITIES ====================
    const initUtilitiesCore = () => {
        const mainEl = document.getElementById("main");
        if (!mainEl || mainEl.dataset.utilBound === "true") return;
        mainEl.dataset.utilBound = "true";
        isCoreBooted = true;

        bindDragToScrollNav();
        syncDetailsAriaExpanded(mainEl);

        // Khởi chạy các module cũ chưa tách template (tương thích ngược)
        legacyModuleCallbacks.forEach((initFn, idx) => runSafe(`legacyModule#${idx}`, initFn, mainEl));

        // Áp dụng Route ban đầu (giữ URL sạch utilities.html nếu mở mặc định)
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
                "#ic-catalog-grid [data-hex-num], [data-ic-modal='current'], [data-sign-key], [data-tarot-modal], [data-conv-card], [data-st-idx], [data-hi-idx], [data-num-modal], [data-bio-key], [data-fs-idx]",
            );
            if (!interactiveCard) return;
            e.preventDefault();
            interactiveCard.click();
        });

        document.getElementById("util-modal-close")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-cancel")?.addEventListener("click", closeUtilModal);
        document.getElementById("util-modal-backdrop")?.addEventListener("click", closeUtilModal);
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("util-detail-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closeUtilModal();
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
        resolveCardImageUrl,
        buildBentoTooltipHtml,
        fetchJsonSafe,
        playSoundEffect,
        stopCurrentAudio,
        openUtilModal,
        closeUtilModal,
        createBentoDatePicker,
        switchCategoryAndSub,
        // Hỗ trợ cả 2 kiểu: registerModule("clock", initFn) cho template nạp lười & registerModule(initFn) cho module cũ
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

#### util-divination.js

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

#### util-explore.js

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

#### util-iching.js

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

#### util-numerology.js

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

#### util-tarot.js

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

### app-utils.js

```js
// assets/js/app-utils.js
// Thư viện helper dùng chung cho toàn bộ trang chi tiết & tiện ích (window.AppUtils)
(() => {
    const pad = (n, len = 2) => String(n ?? 0).padStart(len, "0");

    const setText = (target, text) => {
        const el = typeof target === "string" ? document.getElementById(target) : target;
        if (el) el.textContent = text ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const resolveAssetUrl = (basePath, ext = "webp") => {
        if (!basePath) return "";
        const raw = String(basePath).trim();
        const normalized = raw.startsWith("/") ? `.${raw}` : raw;
        if (/\.svg$/i.test(normalized)) return normalized;
        return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
    };

    const scrollActiveIntoView = (container, selector = ".is-current") => {
        const listEl = typeof container === "string" ? document.getElementById(container) : container;
        if (!listEl) return;
        const activeItem = listEl.querySelector(selector);
        if (!activeItem) return;

        const topPos = activeItem.offsetTop - listEl.offsetTop - listEl.clientHeight / 2 + activeItem.clientHeight / 2;
        listEl.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
    };

    const bindActivateKey = (target, handler) => {
        const el = typeof target === "string" ? document.getElementById(target) : target;
        if (!el || typeof handler !== "function") return;

        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handler(e);
            }
        });
    };

    const copyText = async (text) => {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        return ok;
    };

    const bindShareButton = (
        btnId,
        labelId,
        { copiedText = "Đã sao chép!", defaultText = "Chia sẻ", delay = 2000 } = {},
    ) => {
        const btn = document.getElementById(btnId);
        const label = document.getElementById(labelId);
        if (!btn) return;

        let timer = null;
        btn.addEventListener("click", async () => {
            try {
                await copyText(window.location.href);
                if (label) {
                    label.textContent = copiedText;
                    clearTimeout(timer);
                    timer = setTimeout(() => {
                        label.textContent = defaultText;
                    }, delay);
                }
            } catch (err) {
                // Trình duyệt chặn quyền clipboard
            }
        });
    };

    const createLightbox = ({
        lightboxId = "detail-lightbox",
        imgId = "detail-lightbox-img",
        captionId = "detail-lightbox-caption",
        closeId = "detail-lightbox-close",
        backdropId = "detail-lightbox-backdrop",
    } = {}) => {
        let lastFocused = null;

        const close = () => {
            const lightbox = document.getElementById(lightboxId);
            if (!lightbox || lightbox.hidden) return;
            lightbox.hidden = true;
            document.body.style.overflow = "";
            if (lastFocused && typeof lastFocused.focus === "function") {
                lastFocused.focus();
                lastFocused = null;
            }
        };

        const open = (imgSrc, captionText = "", { reversed = false, defaultAlt = "Hình ảnh phóng to" } = {}) => {
            const lightbox = document.getElementById(lightboxId);
            const imgEl = document.getElementById(imgId);
            const capEl = document.getElementById(captionId);
            if (!lightbox || !imgEl || !imgSrc) return;

            lastFocused = document.activeElement;
            imgEl.src = imgSrc;
            imgEl.alt = captionText || defaultAlt;
            imgEl.classList.toggle("is-reversed", Boolean(reversed));
            if (capEl) capEl.textContent = captionText;

            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
            document.getElementById(closeId)?.focus();
        };

        document.getElementById(closeId)?.addEventListener("click", close);
        document.getElementById(backdropId)?.addEventListener("click", close);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
        });

        return { open, close };
    };

    window.AppUtils = Object.freeze({
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        copyText,
        bindShareButton,
        createLightbox,
    });
})();
```

### auth.js

```js
// assets/js/auth.js
// Quản lý Phiên Đăng nhập, Đăng ký, Hướng 1 Header Auth, Profile Toggle, Danh sách Người thân & Đổi mật khẩu
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const STRONG_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    const ELEMENT_LABELS = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const getInitials = (name) => {
        const parts = String(name || "TV")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const getCurrentUser = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    };

    const saveCurrentUser = (userObj) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
        if (userObj?.element && typeof window.setFengShuiTheme === "function") {
            window.setFengShuiTheme(userObj.element);
        }
    };

    const getFamilyList = () => {
        try {
            const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    };

    const saveFamilyList = (list) => {
        localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
    };

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    // 1. ĐỒNG BỘ HEADER: HƯỚNG 1 (ẨN NÚT TRÙNG LẶP BẰNG hidden) + PROFILE TOGGLE + ARIA-EXPANDED
    const syncHeaderAuthUI = () => {
        document.querySelectorAll(".js-header-dropdown, .converter-modal__dropdown").forEach((dd) => {
            if (dd.dataset.ariaSynced === "true") return;
            dd.dataset.ariaSynced = "true";
            const summary = dd.querySelector("summary");
            dd.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(dd.open));
            });
        });

        // Xử lý chọn ngôn ngữ qua data-lang
        const langList = document.getElementById("header-lang-list");
        if (langList && langList.dataset.bound !== "true") {
            langList.dataset.bound = "true";
            langList.addEventListener("click", (e) => {
                const link = e.target.closest("[data-lang]");
                if (!link) return;
                e.preventDefault();
                const langCode = link.dataset.lang;
                setText("header-lang-current", link.textContent.trim());
                langList.querySelectorAll("[data-lang]").forEach((item) => {
                    const isMatch = item === link;
                    item.classList.toggle("header__lang-link--active", isMatch);
                    if (isMatch) item.setAttribute("aria-current", "true");
                    else item.removeAttribute("aria-current");
                });
                document.documentElement.lang = langCode;
                document.getElementById("header-lang-dropdown")?.removeAttribute("open");
            });
        }

        const authRoot = document.getElementById("header-auth-root");
        const guestBox = document.getElementById("header-auth-guest");
        const profileDetails = document.getElementById("header-auth-profile");
        if (!authRoot || !guestBox || !profileDetails) return;

        // HƯỚNG 1: Đọc data-page từ <body> để gắn thuộc tính hidden cho nút trùng lặp trên Header (Chuẩn a11y)
        const currentPage = document.body.dataset.page || "";
        const headerSigninBtn = guestBox.querySelector('[data-auth-link="signin"]');
        const headerSignupBtn = guestBox.querySelector('[data-auth-link="signup"]');
        if (headerSigninBtn) headerSigninBtn.hidden = currentPage === "signin";
        if (headerSignupBtn) headerSignupBtn.hidden = currentPage === "signup";

        const user = getCurrentUser();
        if (user) {
            authRoot.dataset.authState = "authenticated";
            guestBox.hidden = true;
            profileDetails.hidden = false;

            const initials = getInitials(user.name);
            const elemLabel = ELEMENT_LABELS[user.element] || "Hành Thổ";

            setText("header-profile-avatar", initials);
            setText("header-profile-name", user.name);
            setText("header-profile-element", elemLabel);
            setText("header-popover-avatar", initials);
            setText("header-popover-name", user.name);
            setText("header-popover-email", user.email);
            setText("header-popover-destiny", `Bản mệnh: ${elemLabel}`);

            const baziLink = document.getElementById("header-profile-bazi-link");
            if (baziLink) {
                const genderParam = user.gender ? `&gender=${user.gender}` : "";
                baziLink.href = user.birthdate ? `./bazi.html?date=${user.birthdate}${genderParam}` : "./bazi.html";
            }
        } else {
            authRoot.dataset.authState = "guest";
            guestBox.hidden = false;
            profileDetails.hidden = true;
            profileDetails.removeAttribute("open");
        }

        if (authRoot.dataset.authBound !== "true") {
            authRoot.dataset.authBound = "true";
            authRoot.addEventListener("click", (e) => {
                const actionBtn = e.target.closest("[data-auth-action]");
                if (!actionBtn) return;

                const action = actionBtn.dataset.authAction;
                if (action === "logout") {
                    localStorage.removeItem(USER_STORAGE_KEY);
                    syncHeaderAuthUI();
                    if (document.body.dataset.page === "profile") {
                        window.location.href = "./sign-in.html";
                    }
                } else if (action === "open-converter") {
                    profileDetails.removeAttribute("open");
                    if (typeof window.openConverterModal === "function") {
                        window.openConverterModal(true);
                    }
                }
            });
        }
    };

    // 2. TIỆN ÍCH HIỂN THỊ LỖI & ĐO ĐỘ MẠNH MẬT KHẨU
    const setFieldError = (inputEl, errorId, message) => {
        const errEl = document.getElementById(errorId);
        if (!inputEl || !errEl) return;
        const hasError = Boolean(message);
        inputEl.setAttribute("aria-invalid", String(hasError));
        errEl.textContent = message || "";
        errEl.hidden = !hasError;
    };

    const showBannerAlert = (alertId, message, type = "error") => {
        const alertEl = document.getElementById(alertId);
        if (!alertEl) return;
        alertEl.dataset.type = type;
        alertEl.textContent = message;
        alertEl.hidden = false;
        alertEl.focus();
    };

    const evaluatePasswordStrength = (pw) => {
        let score = 0;
        if (pw.length >= 8) score++;
        if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
        if (/\d/.test(pw)) score++;
        if (/[@$!%*?&#]/.test(pw)) score++;
        const labels = ["Chưa nhập", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"];
        return { score, label: pw ? labels[score] : labels[0] };
    };

    const bindPasswordMeter = (inputId, meterId, labelId, prefixText) => {
        const input = document.getElementById(inputId);
        const meter = document.getElementById(meterId);
        const labelEl = document.getElementById(labelId);
        if (!input || !meter || !labelEl || input.dataset.meterBound === "true") return;
        input.dataset.meterBound = "true";

        input.addEventListener("input", () => {
            const { score, label } = evaluatePasswordStrength(input.value);
            meter.value = score;
            meter.textContent = `${score}/4`;
            labelEl.textContent = `${prefixText}: ${label}`;
        });
    };

    // 3. ẨN / HIỆN MẬT KHẨU QUA data-toggle-password
    const bindPasswordToggles = () => {
        document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
            if (btn.dataset.bound === "true") return;
            btn.dataset.bound = "true";

            btn.addEventListener("click", () => {
                const input = document.getElementById(btn.dataset.togglePassword);
                if (!input) return;
                const showText = input.type === "password";
                input.type = showText ? "text" : "password";
                btn.setAttribute("aria-pressed", String(showText));
                btn.setAttribute("aria-label", showText ? "Ẩn mật khẩu" : "Hiện mật khẩu");
            });
        });
    };

    // 4. BỘ CHỌN 5 BẢN MỆNH QUA data-element-picker
    const bindElementPickers = () => {
        document.querySelectorAll("[data-element-picker]").forEach((group) => {
            if (group.dataset.bound === "true") return;
            group.dataset.bound = "true";

            const hiddenInput = document.getElementById(group.dataset.elementPicker);
            group.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-select-element]");
                if (!btn) return;
                const chosenElement = btn.dataset.selectElement;
                if (hiddenInput) hiddenInput.value = chosenElement;

                group.querySelectorAll("[data-select-element]").forEach((b) => {
                    const isSel = b === btn;
                    b.classList.toggle("is-active", isSel);
                    b.setAttribute("aria-pressed", String(isSel));
                });

                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(chosenElement);
                }
            });
        });
    };

    // 5. QUẢN LÝ 3 TAB TRÊN PROFILE.HTML (ROVING TABINDEX + HASH #family / #security)
    const initProfileTabs = () => {
        const tablist = document.getElementById("profile-tablist");
        if (!tablist || tablist.dataset.bound === "true") return;
        tablist.dataset.bound = "true";

        const tabs = Array.from(tablist.querySelectorAll("[data-profile-tab]"));

        const activateTab = (tabKey, shouldFocus = false) => {
            const targetBtn = tabs.find((t) => t.dataset.profileTab === tabKey) || tabs[0];
            if (!targetBtn) return;

            tabs.forEach((btn) => {
                const isSelected = btn === targetBtn;
                btn.classList.toggle("is-active", isSelected);
                btn.setAttribute("aria-selected", String(isSelected));
                btn.setAttribute("tabindex", isSelected ? "0" : "-1");

                const panelId = btn.getAttribute("aria-controls");
                const panel = panelId ? document.getElementById(panelId) : null;
                if (panel) panel.hidden = !isSelected;
            });

            const alertEl = document.getElementById("profile-alert");
            if (alertEl) alertEl.hidden = true;

            if (shouldFocus) targetBtn.focus();
        };

        tabs.forEach((btn, idx) => {
            btn.addEventListener("click", () => activateTab(btn.dataset.profileTab, false));
            btn.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
                if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
                if (nextIdx !== -1) {
                    e.preventDefault();
                    activateTab(tabs[nextIdx].dataset.profileTab, true);
                }
            });
        });

        const hash = window.location.hash.replace("#", "");
        if (["info", "family", "security"].includes(hash)) {
            activateTab(hash, false);
        }
    };

    // 6. RENDER DANH SÁCH NGƯỜI THÂN (QUY ĐỔI ÂM LỊCH & NẠP ÂM TỰ ĐỘNG BẰNG LUNARENGINE)
    const renderFamilyMembers = () => {
        const listEl = document.getElementById("profile-family-list");
        if (!listEl) return;

        const members = getFamilyList();
        setText("tab-family-count", String(members.length));
        setText("profile-hero-family-count", `${members.length} hồ sơ`);

        if (!members.length) {
            listEl.innerHTML = `
                <div class="family-list__empty">
                    Chưa có hồ sơ người thân nào được lưu. Thêm ngày sinh phía trên để tra cứu Âm lịch, Nạp âm và mở
                    nhanh Lá số Bát Tự!
                </div>
            `;
            return;
        }

        listEl.innerHTML = members
            .map((m) => {
                const safeName = escapeHtml(m.name);
                const safeRel = escapeHtml(m.relation);
                const [y, mo, d] = String(m.birthdate || "")
                    .split("-")
                    .map(Number);
                const dispSolar = y && mo && d ? `${pad(d)}/${pad(mo)}/${y}` : m.birthdate;

                let lunarStr = "";
                let napAmStr = "Đang quy đổi bản mệnh";
                let zodiacFile = "horse";

                if (y && mo && d && window.LunarEngine) {
                    const info = window.LunarEngine.getFullDayInfo(d, mo, y);
                    lunarStr = ` • ÂL: ${pad(info.lunarDay)}/${pad(info.lunarMonth)} ${info.yearCanChi}`;
                    napAmStr = `Mệnh năm: ${info.yearNapAm} (${m.gender === "female" ? "Nữ mệnh" : "Nam mệnh"})`;
                    zodiacFile = info.yearZodiacFile || "horse";
                }

                const baziHref = `./bazi.html?date=${encodeURIComponent(m.birthdate)}&gender=${encodeURIComponent(m.gender || "female")}`;

                return `
                    <article
                        class="family-card"
                        itemscope
                        itemtype="https://schema.org/Person"
                        data-family-id="${m.id}"
                    >
                        <div class="family-card__left">
                            <span class="family-card__zodiac" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${zodiacFile}.svg" alt="" />
                            </span>
                            <div class="family-card__info">
                                <div class="family-card__head">
                                    <strong class="family-card__name" itemprop="name">${safeName}</strong>
                                    <span class="family-card__rel">${safeRel}</span>
                                </div>
                                <span class="family-card__dates">
                                    DL: <time itemprop="birthDate" datetime="${escapeHtml(m.birthdate)}">${dispSolar}</time>${lunarStr}
                                </span>
                                <span class="family-card__napam">${napAmStr}</span>
                            </div>
                        </div>

                        <div class="family-card__actions">
                            <a
                                href="${baziHref}"
                                class="btn family-card__bazi-btn"
                                title="Mở Lá số Bát Tự cho ${safeName}"
                            >
                                <span>Xem Bát Tự</span>
                                <span aria-hidden="true">&#8594;</span>
                            </a>
                            <button
                                type="button"
                                class="family-card__del-btn"
                                data-del-family-id="${m.id}"
                                aria-label="Xóa hồ sơ ${safeName}"
                                title="Xóa khỏi danh sách"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2.2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                            </button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // 7. ĐỒNG BỘ GIAO DIỆN TRANG PROFILE (profile.html)
    const renderProfileView = () => {
        const profileForm = document.getElementById("form-profile");
        if (!profileForm) return;

        let user = getCurrentUser();
        if (!user) {
            user = {
                name: "Minh Khôi",
                email: "minhkhoi@lichphongthuy.vn",
                element: document.documentElement.getAttribute("data-theme") || "earth",
                birthdate: "1995-08-15",
                gender: "male",
                password: "Demo@1234",
            };
            saveCurrentUser(user);
            syncHeaderAuthUI();
        }

        const initials = getInitials(user.name);
        const elemLabel = ELEMENT_LABELS[user.element] || "Hành Thổ";

        setText("profile-hero-avatar", initials);
        setText("profile-hero-name", user.name);
        setText("profile-hero-email", user.email);
        setText("profile-hero-element", `Bản mệnh: ${elemLabel}`);

        const nameInput = document.getElementById("profile-name");
        const emailInput = document.getElementById("profile-email");
        const birthInput = document.getElementById("profile-birthdate");
        const genderSelect = document.getElementById("profile-gender");
        const elemInput = document.getElementById("profile-element-input");

        if (nameInput) nameInput.value = user.name || "";
        if (emailInput) emailInput.value = user.email || "";
        if (birthInput) birthInput.value = user.birthdate || "";
        if (genderSelect) genderSelect.value = user.gender || "male";
        if (elemInput) elemInput.value = user.element || "earth";

        document.querySelectorAll("#profile-element-group [data-select-element]").forEach((btn) => {
            const isMatch = btn.dataset.selectElement === (user.element || "earth");
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });

        const baziBtn = document.getElementById("profile-open-bazi-btn");
        if (baziBtn) {
            const genderParam = user.gender ? `&gender=${user.gender}` : "";
            baziBtn.href = user.birthdate ? `./bazi.html?date=${user.birthdate}${genderParam}` : "./bazi.html";
        }

        if (user.birthdate && window.LunarEngine) {
            const [y, m, d] = user.birthdate.split("-").map(Number);
            if (y && m && d) {
                const info = window.LunarEngine.getFullDayInfo(d, m, y);
                setText(
                    "profile-lunar-summary",
                    `${pad(info.lunarDay)}/${pad(info.lunarMonth)} ${info.yearCanChi} • ${info.yearNapAm}`,
                );
                const wm = document.getElementById("profile-hero-watermark");
                if (wm) wm.src = `./assets/icons/zodiac/${info.yearZodiacFile}.svg`;
            }
        }

        renderFamilyMembers();
    };

    // 8. KHỞI TẠO CÁC FORM SIGN-IN, SIGN-UP, PROFILE, FAMILY & CHANGE PASSWORD
    const initAuthForms = () => {
        bindPasswordToggles();
        bindElementPickers();
        initProfileTabs();

        bindPasswordMeter("signup-password", "signup-pw-meter", "signup-pw-strength-text", "Độ mạnh mật khẩu");
        bindPasswordMeter("pw-new", "pw-new-meter", "pw-new-strength-text", "Độ mạnh mật khẩu mới");

        document.querySelectorAll(".auth-form__input").forEach((input) => {
            if (input.dataset.clearBound === "true") return;
            input.dataset.clearBound = "true";
            input.addEventListener("input", () => {
                const errId = `${input.id}-error`;
                if (document.getElementById(errId)) {
                    setFieldError(input, errId, "");
                }
            });
        });

        // Nút Demo Login, Quên mật khẩu & Đăng xuất trên trang Profile
        document.querySelectorAll("[data-auth-action='demo-login']").forEach((btn) => {
            btn.onclick = () => {
                const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
                saveCurrentUser({
                    name: "Minh Khôi",
                    email: "minhkhoi@lichphongthuy.vn",
                    element: activeTheme,
                    birthdate: "1995-08-15",
                    gender: "male",
                    password: "Demo@1234",
                });
                window.location.href = "./index.html";
            };
        });

        document.querySelectorAll("[data-auth-action='forgot-hint']").forEach((link) => {
            link.onclick = (e) => {
                e.preventDefault();
                showBannerAlert(
                    "signin-alert",
                    "Chế độ bản tĩnh (Frontend): Bạn có thể bấm 'Dùng thử tài khoản Demo' (mật khẩu Demo@1234) hoặc tạo nhanh tài khoản mới ở trang Đăng ký.",
                    "success",
                );
            };
        });

        document.querySelectorAll(".auth-page [data-auth-action='logout']").forEach((btn) => {
            btn.onclick = () => {
                localStorage.removeItem(USER_STORAGE_KEY);
                syncHeaderAuthUI();
                window.location.href = "./sign-in.html";
            };
        });

        // Submit Form Đăng Nhập
        const signinForm = document.getElementById("form-signin");
        if (signinForm && signinForm.dataset.bound !== "true") {
            signinForm.dataset.bound = "true";
            signinForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const emailInput = document.getElementById("signin-email");
                const pwInput = document.getElementById("signin-password");
                let isValid = true;

                const emailVal = emailInput.value.trim();
                const pwVal = pwInput.value.trim();

                if (!EMAIL_REGEX.test(emailVal)) {
                    setFieldError(emailInput, "signin-email-error", "Vui lòng nhập địa chỉ email hợp lệ.");
                    isValid = false;
                } else {
                    setFieldError(emailInput, "signin-email-error", "");
                }

                if (pwVal.length < 6) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu phải có ít nhất 6 ký tự.");
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signin-password-error", "");
                }

                if (!isValid) return;

                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
                const found = registered.find((u) => u.email.toLowerCase() === emailVal.toLowerCase());

                if (found && found.password && found.password !== pwVal) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu chưa chính xác.");
                    return;
                }

                saveCurrentUser({
                    name: found?.name || emailVal.split("@")[0],
                    email: emailVal,
                    element: found?.element || document.documentElement.getAttribute("data-theme") || "earth",
                    birthdate: found?.birthdate || "",
                    gender: found?.gender || "male",
                    password: pwVal,
                });

                showBannerAlert("signin-alert", "Đăng nhập thành công! Đang chuyển về trang chủ...", "success");
                setTimeout(() => {
                    window.location.href = "./index.html";
                }, 550);
            });
        }

        // Submit Form Đăng Ký
        const signupForm = document.getElementById("form-signup");
        if (signupForm && signupForm.dataset.bound !== "true") {
            signupForm.dataset.bound = "true";
            signupForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const nameInput = document.getElementById("signup-name");
                const emailInput = document.getElementById("signup-email");
                const pwInput = document.getElementById("signup-password");
                const confirmInput = document.getElementById("signup-confirm");
                const termsInput = document.getElementById("signup-terms");
                const birthInput = document.getElementById("signup-birthdate");
                const elementVal = document.getElementById("signup-element-input")?.value || "earth";

                let isValid = true;

                if (nameInput.value.trim().length < 2) {
                    setFieldError(nameInput, "signup-name-error", "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).");
                    isValid = false;
                } else {
                    setFieldError(nameInput, "signup-name-error", "");
                }

                if (!EMAIL_REGEX.test(emailInput.value.trim())) {
                    setFieldError(emailInput, "signup-email-error", "Email không đúng định dạng.");
                    isValid = false;
                } else {
                    setFieldError(emailInput, "signup-email-error", "");
                }

                if (!STRONG_PW_REGEX.test(pwInput.value.trim())) {
                    setFieldError(
                        pwInput,
                        "signup-password-error",
                        "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.",
                    );
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signup-password-error", "");
                }

                if (!confirmInput.value || confirmInput.value !== pwInput.value) {
                    setFieldError(confirmInput, "signup-confirm-error", "Mật khẩu nhập lại chưa khớp.");
                    isValid = false;
                } else {
                    setFieldError(confirmInput, "signup-confirm-error", "");
                }

                if (!termsInput.checked) {
                    setFieldError(termsInput, "signup-terms-error", "Bạn cần đồng ý điều khoản sử dụng.");
                    isValid = false;
                } else {
                    setFieldError(termsInput, "signup-terms-error", "");
                }

                if (!isValid) return;

                const newUser = {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    element: elementVal,
                    birthdate: birthInput?.value || "",
                    gender: "male",
                    password: pwInput.value.trim(),
                };

                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]").filter(
                    (u) => u.email.toLowerCase() !== newUser.email.toLowerCase(),
                );
                registered.push(newUser);
                localStorage.setItem(USERS_DB_KEY, JSON.stringify(registered));
                saveCurrentUser(newUser);

                showBannerAlert("signup-alert", "Tạo tài khoản thành công! Đang chuyển về trang chủ...", "success");
                setTimeout(() => {
                    window.location.href = "./index.html";
                }, 550);
            });
        }

        // Submit Form Cập Nhật Hồ Sơ (Tab 1 - profile.html)
        const profileForm = document.getElementById("form-profile");
        if (profileForm && profileForm.dataset.bound !== "true") {
            profileForm.dataset.bound = "true";
            renderProfileView();

            profileForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const nameInput = document.getElementById("profile-name");
                const emailInput = document.getElementById("profile-email");
                const birthInput = document.getElementById("profile-birthdate");
                const genderSelect = document.getElementById("profile-gender");
                const elementVal = document.getElementById("profile-element-input")?.value || "earth";

                let isValid = true;
                if (nameInput.value.trim().length < 2) {
                    setFieldError(nameInput, "profile-name-error", "Họ và tên phải có ít nhất 2 ký tự.");
                    isValid = false;
                } else {
                    setFieldError(nameInput, "profile-name-error", "");
                }

                if (!EMAIL_REGEX.test(emailInput.value.trim())) {
                    setFieldError(emailInput, "profile-email-error", "Email không đúng định dạng.");
                    isValid = false;
                } else {
                    setFieldError(emailInput, "profile-email-error", "");
                }

                if (!isValid) return;

                const existing = getCurrentUser() || {};
                const updatedUser = {
                    ...existing,
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    element: elementVal,
                    birthdate: birthInput?.value || "",
                    gender: genderSelect?.value || "male",
                };

                saveCurrentUser(updatedUser);
                syncHeaderAuthUI();
                renderProfileView();
                showBannerAlert("profile-alert", "Đã lưu thay đổi hồ sơ và đồng bộ bản mệnh thành công!", "success");
            });
        }

        // Submit Form Thêm Người Thân & Xóa Người Thân (Tab 2 - profile.html)
        const familyForm = document.getElementById("form-family-add");
        const familyListEl = document.getElementById("profile-family-list");
        if (familyForm && familyForm.dataset.bound !== "true") {
            familyForm.dataset.bound = "true";
            familyForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const nameInput = document.getElementById("family-name");
                const relSelect = document.getElementById("family-relation");
                const birthInput = document.getElementById("family-birthdate");
                const genderSelect = document.getElementById("family-gender");

                let isValid = true;
                if (nameInput.value.trim().length < 2) {
                    setFieldError(nameInput, "family-name-error", "Vui lòng nhập tên người thân (tối thiểu 2 ký tự).");
                    isValid = false;
                } else {
                    setFieldError(nameInput, "family-name-error", "");
                }

                if (!birthInput.value) {
                    setFieldError(birthInput, "family-birthdate-error", "Vui lòng chọn ngày sinh Dương lịch.");
                    isValid = false;
                } else {
                    setFieldError(birthInput, "family-birthdate-error", "");
                }

                if (!isValid) return;

                const members = getFamilyList();
                members.unshift({
                    id: String(Date.now()),
                    name: nameInput.value.trim(),
                    relation: relSelect?.value || "Người thân",
                    birthdate: birthInput.value,
                    gender: genderSelect?.value || "female",
                });
                saveFamilyList(members);
                renderFamilyMembers();

                nameInput.value = "";
                birthInput.value = "";
                showBannerAlert("profile-alert", "Đã lưu hồ sơ người thân vào danh sách!", "success");
            });
        }

        if (familyListEl && familyListEl.dataset.delBound !== "true") {
            familyListEl.dataset.delBound = "true";
            familyListEl.addEventListener("click", (e) => {
                const delBtn = e.target.closest("[data-del-family-id]");
                if (!delBtn) return;
                const targetId = delBtn.dataset.delFamilyId;
                const remaining = getFamilyList().filter((m) => String(m.id) !== String(targetId));
                saveFamilyList(remaining);
                renderFamilyMembers();
                showBannerAlert("profile-alert", "Đã xóa hồ sơ khỏi danh sách người thân.", "success");
            });
        }

        // Submit Form Đổi Mật Khẩu (Tab 3 - profile.html)
        const changePwForm = document.getElementById("form-change-password");
        if (changePwForm && changePwForm.dataset.bound !== "true") {
            changePwForm.dataset.bound = "true";
            changePwForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const curInput = document.getElementById("pw-current");
                const newInput = document.getElementById("pw-new");
                const confirmInput = document.getElementById("pw-confirm");
                const user = getCurrentUser();
                const expectedPw = user?.password || "Demo@1234";

                let isValid = true;
                if (!curInput.value.trim()) {
                    setFieldError(curInput, "pw-current-error", "Vui lòng nhập mật khẩu hiện tại.");
                    isValid = false;
                } else if (curInput.value.trim() !== expectedPw) {
                    setFieldError(curInput, "pw-current-error", "Mật khẩu hiện tại chưa chính xác.");
                    isValid = false;
                } else {
                    setFieldError(curInput, "pw-current-error", "");
                }

                if (!STRONG_PW_REGEX.test(newInput.value.trim())) {
                    setFieldError(
                        newInput,
                        "pw-new-error",
                        "Mật khẩu mới cần ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.",
                    );
                    isValid = false;
                } else if (newInput.value.trim() === expectedPw) {
                    setFieldError(newInput, "pw-new-error", "Mật khẩu mới phải khác mật khẩu hiện tại.");
                    isValid = false;
                } else {
                    setFieldError(newInput, "pw-new-error", "");
                }

                if (!confirmInput.value || confirmInput.value !== newInput.value) {
                    setFieldError(confirmInput, "pw-confirm-error", "Mật khẩu xác nhận chưa khớp.");
                    isValid = false;
                } else {
                    setFieldError(confirmInput, "pw-confirm-error", "");
                }

                if (!isValid) return;

                const nextPw = newInput.value.trim();
                const updatedUser = { ...(user || {}), password: nextPw };
                saveCurrentUser(updatedUser);

                // Cập nhật đồng bộ vào danh sách đăng ký cục bộ
                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
                const idx = registered.findIndex((u) => u.email.toLowerCase() === updatedUser.email?.toLowerCase());
                if (idx !== -1) {
                    registered[idx].password = nextPw;
                    localStorage.setItem(USERS_DB_KEY, JSON.stringify(registered));
                }

                changePwForm.reset();
                const meter = document.getElementById("pw-new-meter");
                if (meter) meter.value = 0;
                setText("pw-new-strength-text", "Độ mạnh mật khẩu mới: Chưa nhập");
                setText("profile-hero-security-status", "Vừa cập nhật");
                showBannerAlert("profile-alert", "Đổi mật khẩu thành công!", "success");
            });
        }
    };

    const bootAuthModule = () => {
        syncHeaderAuthUI();
        initAuthForms();
    };

    document.addEventListener("DOMContentLoaded", bootAuthModule);
    window.addEventListener("template-loaded", syncHeaderAuthUI);
})();
```

### bazi.js

```js
// assets/js/bazi.js
// Chuyên trách Trang Bát Tự (bazi.html): Custom Bento Dropdowns, Bàn Tứ Trụ 4 cột đồng đều,
// Scroll Animation cho thanh Ngũ Hành & 5 Nhóm Thập Thần, Hover Animation Dụng Thần & 8 Đại Vận Bento Sole 3-4-1
(() => {
    let selectedDay = 13;
    let selectedMonth = 11;
    let selectedYear = 2026;
    let yearGridStart = 2016;
    let selectedHourKey = "hoi";
    let selectedGender = "male"; // "male" | "female"
    let selectedLongitude = 106.6;
    let currentBaziChart = null;
    let barObserver = null;

    const pad = (n) => String(n).padStart(2, "0");

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
    };

    const REGIONS_LIST = [
        { lon: 106.6, label: "Miền Nam • TP.HCM (106.6°Đ)", note: "+06p 24s" },
        { lon: 105.8, label: "Miền Bắc • Hà Nội (105.8°Đ)", note: "+03p 12s" },
        { lon: 108.2, label: "Miền Trung • Đà Nẵng (108.2°Đ)", note: "+12p 48s" },
        { lon: 105.7, label: "Tây Nam Bộ • Cần Thơ (105.7°Đ)", note: "+02p 48s" },
    ];

    const STEM_META = [
        { name: "Giáp", element: "wood", polarity: 1, vnElem: "Dương Mộc", icon: "wood.svg" },
        { name: "Ất", element: "wood", polarity: 0, vnElem: "Âm Mộc", icon: "wood.svg" },
        { name: "Bính", element: "fire", polarity: 1, vnElem: "Dương Hỏa", icon: "fire.svg" },
        { name: "Đinh", element: "fire", polarity: 0, vnElem: "Âm Hỏa", icon: "fire.svg" },
        { name: "Mậu", element: "earth", polarity: 1, vnElem: "Dương Thổ", icon: "earth.svg" },
        { name: "Kỷ", element: "earth", polarity: 0, vnElem: "Âm Thổ", icon: "earth.svg" },
        { name: "Canh", element: "metal", polarity: 1, vnElem: "Dương Kim", icon: "metal.svg" },
        { name: "Tân", element: "metal", polarity: 0, vnElem: "Âm Kim", icon: "metal.svg" },
        { name: "Nhâm", element: "water", polarity: 1, vnElem: "Dương Thủy", icon: "water.svg" },
        { name: "Quý", element: "water", polarity: 0, vnElem: "Âm Thủy", icon: "water.svg" },
    ];

    const BRANCH_META = [
        {
            name: "Tý",
            key: "ty",
            range: "23:00 - 01:00",
            element: "water",
            vnElem: "Thủy",
            zodiac: "mouse.svg",
            animal: "Chuột",
            hiddenStems: [9],
        },
        {
            name: "Sửu",
            key: "suu",
            range: "01:00 - 03:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "buffalo.svg",
            animal: "Trâu",
            hiddenStems: [5, 9, 7],
        },
        {
            name: "Dần",
            key: "dan",
            range: "03:00 - 05:00",
            element: "wood",
            vnElem: "Mộc",
            zodiac: "tiger.svg",
            animal: "Hổ",
            hiddenStems: [0, 2, 4],
        },
        {
            name: "Mão",
            key: "mao",
            range: "05:00 - 07:00",
            element: "wood",
            vnElem: "Mộc",
            zodiac: "cat.svg",
            animal: "Mèo",
            hiddenStems: [1],
        },
        {
            name: "Thìn",
            key: "thin",
            range: "07:00 - 09:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "dragon.svg",
            animal: "Rồng",
            hiddenStems: [4, 1, 9],
        },
        {
            name: "Tỵ",
            key: "ty_snake",
            range: "09:00 - 11:00",
            element: "fire",
            vnElem: "Hỏa",
            zodiac: "snake.svg",
            animal: "Rắn",
            hiddenStems: [2, 4, 6],
        },
        {
            name: "Ngọ",
            key: "ngo",
            range: "11:00 - 13:00",
            element: "fire",
            vnElem: "Hỏa",
            zodiac: "horse.svg",
            animal: "Ngựa",
            hiddenStems: [3, 5],
        },
        {
            name: "Mùi",
            key: "mui",
            range: "13:00 - 15:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "goat.svg",
            animal: "Dê",
            hiddenStems: [5, 3, 1],
        },
        {
            name: "Thân",
            key: "than",
            range: "15:00 - 17:00",
            element: "metal",
            vnElem: "Kim",
            zodiac: "monkey.svg",
            animal: "Khỉ",
            hiddenStems: [6, 8, 4],
        },
        {
            name: "Dậu",
            key: "dau",
            range: "17:00 - 19:00",
            element: "metal",
            vnElem: "Kim",
            zodiac: "rooster.svg",
            animal: "Gà",
            hiddenStems: [7],
        },
        {
            name: "Tuất",
            key: "tuat",
            range: "19:00 - 21:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "dog.svg",
            animal: "Chó",
            hiddenStems: [4, 7, 3],
        },
        {
            name: "Hợi",
            key: "hoi",
            range: "21:00 - 23:00",
            element: "water",
            vnElem: "Thủy",
            zodiac: "pig.svg",
            animal: "Hợi",
            hiddenStems: [8, 0],
        },
    ];

    const DAY_MASTER_PROFILES = [
        {
            title: "Giáp Mộc (Dương Mộc)",
            archetype: "Hình tượng: Cây đại thụ vươn thẳng giữa rừng",
            desc: "Người Nhật Chủ Giáp Mộc có tố chất lãnh đạo bẩm sinh, chính trực, nhân hậu và giàu ý chí vươn lên. Hợp đảm nhận vai trò tiên phong và xây dựng nền tảng.",
        },
        {
            title: "Ất Mộc (Âm Mộc)",
            archetype: "Hình tượng: Cỏ hoa, dây leo mềm mại mà dẻo dai",
            desc: "Người Nhật Chủ Ất Mộc khéo léo, linh hoạt, giàu lòng trắc ẩn và có khả năng thích nghi tuyệt vời trước mọi biến động của hoàn cảnh.",
        },
        {
            title: "Bính Hỏa (Dương Hỏa)",
            archetype: "Hình tượng: Ánh mặt trời rực rỡ quang minh",
            desc: "Người Nhật Chủ Bính Hỏa nhiệt huyết, hào sảng, truyền cảm hứng mạnh mẽ và luôn tỏa năng lượng tích cực đến tập thể xung quanh.",
        },
        {
            title: "Đinh Hỏa (Âm Hỏa)",
            archetype: "Hình tượng: Ngọn đèn ấm áp, ánh sao đêm tinh anh",
            desc: "Người Nhật Chủ Đinh Hỏa sâu sắc, tinh tế, trực giác nhạy bén và luôn giữ được ngọn lửa đam mê bền bỉ trong nghiên cứu, sáng tạo.",
        },
        {
            title: "Mậu Thổ (Dương Thổ)",
            archetype: "Hình tượng: Núi lớn, tường thành vững chãi",
            desc: "Người Nhật Chủ Mậu Thổ điềm đạm, trọng chữ tín, bao dung và là điểm tựa vững chắc đáng tin cậy trong công việc lẫn gia đình.",
        },
        {
            title: "Kỷ Thổ (Âm Thổ)",
            archetype: "Hình tượng: Đất phù sa màu mỡ nuôi dưỡng vạn vật",
            desc: "Người Nhật Chủ Kỷ Thổ chu đáo, tỉ mỉ, giàu nội lực và có biệt tài tổ chức, điều phối nguồn lực êm thấm, hiệu quả.",
        },
        {
            title: "Canh Kim (Dương Kim)",
            archetype: "Hình tượng: Thanh kiếm báu, kim loại nguyên khối",
            desc: "Người Nhật Chủ Canh Kim quyết đoán, nghĩa khí, thẳng thắn và có năng lực giải quyết dứt điểm những thử thách gai góc nhất.",
        },
        {
            title: "Tân Kim (Âm Kim)",
            archetype: "Hình tượng: Châu ngọc, vàng trang sức tinh xảo",
            desc: "Người Nhật Chủ Tân Kim tinh tế, trọng danh dự, sắc sảo và có gu thẩm mỹ cao. Bề ngoài ôn nhu nhưng nội tâm cực kỳ kiên định.",
        },
        {
            title: "Nhâm Thủy (Dương Thủy)",
            archetype: "Hình tượng: Đại dương bao la, dòng sông lớn",
            desc: "Người Nhật Chủ Nhâm Thủy thông tuệ, tầm nhìn phóng khoáng, tư duy chiến lược sắc bén và không ngừng vươn ra biển lớn.",
        },
        {
            title: "Quý Thủy (Âm Thủy)",
            archetype: "Hình tượng: Mưa xuân, sương sớm thuần khiết",
            desc: "Người Nhật Chủ Quý Thủy mưu lược, nhẹ nhàng, giàu trí tưởng tượng và thấu hiểu tâm lý người khác một cách tự nhiên.",
        },
    ];

    const ELEMENT_INFO_MAP = {
        metal: {
            name: "Hành Kim",
            short: "Kim",
            icon: "metal.svg",
            genBy: "earth",
            generates: "water",
            ctrlBy: "fire",
            controls: "wood",
            directions: "Chính Tây, Tây Bắc",
            colors: "Trắng, Bạc, Vàng kim, Xám ánh kim",
            numbers: "Số 4, Số 9 (Hệ Kim)",
            career: "Tài chính, Công nghệ, Kỹ thuật, Cơ khí, Quản trị hệ thống",
        },
        wood: {
            name: "Hành Mộc",
            short: "Mộc",
            icon: "wood.svg",
            genBy: "water",
            generates: "fire",
            ctrlBy: "metal",
            controls: "earth",
            directions: "Chính Đông, Đông Nam",
            colors: "Xanh lục bảo, Xanh lá cây, Xanh ngọc",
            numbers: "Số 3, Số 8 (Hệ Mộc)",
            career: "Giáo dục, Kiến trúc, Nội thất, Y dược, Sáng tạo nội dung",
        },
        water: {
            name: "Hành Thủy",
            short: "Thủy",
            icon: "water.svg",
            genBy: "metal",
            generates: "wood",
            ctrlBy: "earth",
            controls: "fire",
            directions: "Chính Bắc",
            colors: "Xanh đại dương, Đen, Xanh lam đậm",
            numbers: "Số 1, Số 6 (Hệ Thủy)",
            career: "Thương mại, Logistics, Truyền thông, Phần mềm, Ngoại giao",
        },
        fire: {
            name: "Hành Hỏa",
            short: "Hỏa",
            icon: "fire.svg",
            genBy: "wood",
            generates: "earth",
            ctrlBy: "water",
            controls: "metal",
            directions: "Chính Nam",
            colors: "Đỏ chu sa, Cam ấm, Hồng, Tím",
            numbers: "Số 2, Số 7 (Hệ Hỏa)",
            career: "Marketing, Năng lượng, Nghệ thuật, Ẩm thực, Lãnh đạo",
        },
        earth: {
            name: "Hành Thổ",
            short: "Thổ",
            icon: "earth.svg",
            genBy: "fire",
            generates: "metal",
            ctrlBy: "wood",
            controls: "water",
            directions: "Trung Cung, Đông Bắc, Tây Nam",
            colors: "Vàng đất, Nâu trầm, Cam đất, Be",
            numbers: "Số 5, Số 0 (Hệ Thổ)",
            career: "Bất động sản, Xây dựng, Quản lý dự án, Nông nghiệp, Tư vấn",
        },
    };

    const LIFE_STAGES_12 = [
        "Trường Sinh",
        "Mộc Dục",
        "Quan Đới",
        "Lâm Quan",
        "Đế Vượng",
        "Suy",
        "Bệnh",
        "Tử",
        "Mộ",
        "Tuyệt",
        "Thai",
        "Dưỡng",
    ];

    const CHANGSHENG_START_BRANCH = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

    const TEN_GODS_DESC = {
        "Nhật Chủ": "Ngôi vị trung tâm đại diện cho chính bản thân người xem (Nhật Nguyên) trong lá số Bát Tự Tử Bình.",
        "Tỷ Kiên":
            "Đại diện cho bạn bè đồng trang lứa, ý chí tự lập, lòng tự trọng và sự kiên định giữ vững lập trường.",
        "Kiếp Tài":
            "Đại diện cho sự quyết liệt, nhạy bén nắm bắt cơ hội, tinh thần cạnh tranh nhưng cần quản lý tài chính chặt chẽ.",
        "Thực Thần":
            "Cát tinh của phúc lộc, tài năng nghệ thuật, tư duy thông tuệ, sống lạc quan và tạo ra giá trị bền vững.",
        "Thương Quan":
            "Đại diện cho sự sáng tạo đột phá, tài hùng biện sắc sảo, dám nghĩ dám làm và phá vỡ lối mòn cũ.",
        "Thiên Tài":
            "Đại diện cho tài lộc mở rộng, nhạy bén đầu tư, kinh doanh thương mại, giao tế rộng rãi và hào phóng.",
        "Chính Tài":
            "Đại diện cho nguồn tài chính vững chắc, sự cần mẫn, thực tế, trọng chữ tín và quản lý tài sản an toàn.",
        "Thất Sát":
            "Đại diện cho quyền uy, bản lĩnh vượt khó, tinh thần kỷ luật thép và khả năng xoay chuyển cục diện lớn.",
        "Chính Quan":
            "Cát tinh của danh tiếng, chức vị, sự chuẩn mực, thượng tôn pháp luật và tinh thần trách nhiệm cao.",
        "Thiên Ấn":
            "Đại diện cho trực giác nhạy bén, tư duy độc lập, chiều sâu tâm linh và năng lực nghiên cứu chuyên biệt.",
        "Chính Ấn": "Cát tinh của học vấn, quý nhân phù trợ, lòng nhân từ, sự che chở và uy tín học thuật.",
    };

    const resolveTenGod = (dayStemIdx, targetStemIdx) => {
        const dm = STEM_META[dayStemIdx];
        const tg = STEM_META[targetStemIdx];
        const samePol = dm.polarity === tg.polarity;
        const elemInfo = ELEMENT_INFO_MAP[dm.element];

        if (tg.element === dm.element) return samePol ? "Tỷ Kiên" : "Kiếp Tài";
        if (tg.element === elemInfo.generates) return samePol ? "Thực Thần" : "Thương Quan";
        if (tg.element === elemInfo.controls) return samePol ? "Thiên Tài" : "Chính Tài";
        if (tg.element === elemInfo.ctrlBy) return samePol ? "Thất Sát" : "Chính Quan";
        return samePol ? "Thiên Ấn" : "Chính Ấn";
    };

    const resolveLifeStage = (dayStemIdx, branchIdx) => {
        const startBranch = CHANGSHENG_START_BRANCH[dayStemIdx];
        const isYang = STEM_META[dayStemIdx].polarity === 1;
        const offset = isYang ? (branchIdx - startBranch + 12) % 12 : (startBranch - branchIdx + 12) % 12;
        return LIFE_STAGES_12[offset] || "Dưỡng";
    };

    const getNapAmByStemBranch = (stemIdx, branchIdx) => {
        const NAP_AM_30 = [
            "Hải Trung Kim",
            "Lư Trung Hỏa",
            "Đại Lâm Mộc",
            "Lộ Bàng Thổ",
            "Kiếm Phong Kim",
            "Sơn Đầu Hỏa",
            "Giản Hạ Thủy",
            "Thành Đầu Thổ",
            "Bạch Lạp Kim",
            "Dương Liễu Mộc",
            "Tuyền Trung Thủy",
            "Ốc Thượng Thổ",
            "Tích Lịch Hỏa",
            "Tùng Bách Mộc",
            "Trường Lưu Thủy",
            "Sa Trung Kim",
            "Sơn Hạ Hỏa",
            "Bình Địa Mộc",
            "Bích Thượng Thổ",
            "Kim Bạch Kim",
            "Phú Đăng Hỏa",
            "Thiên Hà Thủy",
            "Đại Trạch Thổ",
            "Thoa Xuyến Kim",
            "Tang Đố Mộc",
            "Đại Khê Thủy",
            "Sa Trung Thổ",
            "Thiên Thượng Hỏa",
            "Thạch Lựu Mộc",
            "Đại Hải Thủy",
        ];
        const sexagenaryIdx = (((6 * stemIdx - 5 * branchIdx) % 60) + 60) % 60;
        return NAP_AM_30[Math.floor(sexagenaryIdx / 2)] || "Thiên Hà Thủy";
    };

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${title}</strong>
            <span class="bento-tooltip__desc">${desc}</span>
            <span class="bento-tooltip__tag">${tagLabel} &#8594;</span>
        </span>
    `;

    const buildWuXingSvgHtml = (activeElementsSet, dayMasterKey, isLarge = false) => {
        const cls = (elKey) => {
            const state = activeElementsSet.has(elKey) ? "is-active" : "is-dimmed";
            const masterCls = elKey === dayMasterKey ? "is-hour-element" : "";
            return `${state} ${masterCls}`.trim();
        };

        return `
            <svg class="wuxing-mini ${isLarge ? "wuxing-mini--lg" : ""}" viewBox="0 0 120 120" role="img" aria-label="Biểu đồ Bát Tự Ngũ Hành">
                <circle class="wuxing-mini__cycle" cx="60" cy="60" r="39" />
                <polygon class="wuxing-mini__star" points="60,21 83,91 23,48 97,48 37,91" />
                <g class="wuxing-mini__node wuxing-mini__node--fire ${cls("fire")}">
                    <circle cx="60" cy="21" r="15.5" /><text x="60" y="21">Hỏa</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--earth ${cls("earth")}">
                    <circle cx="97" cy="48" r="15.5" /><text x="97" y="48">Thổ</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--metal ${cls("metal")}">
                    <circle cx="83" cy="91" r="15.5" /><text x="83" y="91">Kim</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--water ${cls("water")}">
                    <circle cx="37" cy="91" r="15.5" /><text x="37" y="91">Thủy</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--wood ${cls("wood")}">
                    <circle cx="23" cy="48" r="15.5" /><text x="23" y="48">Mộc</text>
                </g>
            </svg>
        `;
    };

    // 1. Render 5 Custom Bento Pickers (Ngày, Tháng, Năm, Canh Giờ, Nơi Sinh)
    const renderCustomBaziPickers = () => {
        const dayListEl = document.getElementById("bazi-day-list");
        const monthListEl = document.getElementById("bazi-month-list");
        const yearListEl = document.getElementById("bazi-year-list");
        const hourListEl = document.getElementById("bazi-hour-list");
        const regionListEl = document.getElementById("bazi-region-list");

        const maxDays = new Date(selectedYear, selectedMonth, 0).getDate();
        if (selectedDay > maxDays) selectedDay = maxDays;

        const hourObj = BRANCH_META.find((b) => b.key === selectedHourKey) || BRANCH_META[11];
        const regionObj = REGIONS_LIST.find((r) => r.lon === selectedLongitude) || REGIONS_LIST[0];

        setText("bazi-day-text", `Ngày ${pad(selectedDay)}`);
        setText("bazi-month-text", `Tháng ${pad(selectedMonth)}`);
        setText("bazi-year-text", `Năm ${selectedYear}`);
        setText("bazi-hour-text", `Giờ ${hourObj.name} (${hourObj.range})`);
        setText("bazi-region-text", regionObj.label);
        setText("bazi-year-range-label", `${yearGridStart} - ${yearGridStart + 11}`);

        if (dayListEl) {
            let daysHtml = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === selectedDay;
                daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-bazi-day="${d}" class="bazi-picker__option ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
            }
            dayListEl.innerHTML = daysHtml;
        }

        if (monthListEl) {
            let monthsHtml = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === selectedMonth;
                monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-bazi-month="${m}" class="bazi-picker__option ${isSel ? "is-selected" : ""}">Tháng ${pad(m)}</button></li>`;
            }
            monthListEl.innerHTML = monthsHtml;
        }

        if (yearListEl) {
            let yearsHtml = "";
            for (let y = yearGridStart; y < yearGridStart + 12; y++) {
                const isSel = y === selectedYear;
                yearsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-bazi-year="${y}" class="bazi-picker__option ${isSel ? "is-selected" : ""}">${y}</button></li>`;
            }
            yearListEl.innerHTML = yearsHtml;
        }

        if (hourListEl) {
            hourListEl.innerHTML = BRANCH_META.map((b) => {
                const isSel = b.key === selectedHourKey;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-bazi-hour="${b.key}"
                            class="bazi-picker__option bazi-picker__option--row ${isSel ? "is-selected" : ""}"
                        >
                            <span>Giờ ${b.name}</span>
                            <small>${b.range}</small>
                        </button>
                    </li>
                `;
            }).join("");
        }

        if (regionListEl) {
            regionListEl.innerHTML = REGIONS_LIST.map((r) => {
                const isSel = r.lon === selectedLongitude;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-bazi-lon="${r.lon}"
                            class="bazi-picker__option bazi-picker__option--row ${isSel ? "is-selected" : ""}"
                        >
                            <span>${r.label}</span>
                            <small>${r.note}</small>
                        </button>
                    </li>
                `;
            }).join("");
        }
    };

    // 2. Kích hoạt hiệu ứng trượt thanh % khi cuộn tới (IntersectionObserver)
    const triggerBarsScrollAnimation = () => {
        const elemBars = document.getElementById("bazi-elements-bars");
        const tenGodBars = document.getElementById("bazi-tengods-bars");
        if (!elemBars) return;

        elemBars.classList.remove("is-in-view");
        tenGodBars?.classList.remove("is-in-view");

        if (barObserver) barObserver.disconnect();

        barObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        requestAnimationFrame(() => {
                            elemBars.classList.add("is-in-view");
                            tenGodBars?.classList.add("is-in-view");
                        });
                    }
                });
            },
            { threshold: 0.18 },
        );

        barObserver.observe(elemBars);
    };

    const calculateBaziChart = () => {
        if (!window.LunarEngine) return null;

        const hourIdx = Math.max(
            0,
            BRANCH_META.findIndex((b) => b.key === selectedHourKey),
        );
        const representativeHour24 = hourIdx === 0 ? 0 : hourIdx * 2 - 1;
        const dayInfo = window.LunarEngine.getFullDayInfo(
            selectedDay,
            selectedMonth,
            selectedYear,
            representativeHour24,
        );

        const yearStemIdx = (dayInfo.lunarYear + 6) % 10;
        const yearBranchIdx = dayInfo.yearChiIdx;
        const monthStemIdx = ((yearStemIdx % 5) * 2 + dayInfo.lunarMonth + 1) % 10;
        const monthBranchIdx = dayInfo.monthChiIdx;
        const dayStemIdx = (dayInfo.jd + 9) % 10;
        const dayBranchIdx = dayInfo.dayChiIdx;
        const ratHourStemIdx = ((dayStemIdx % 5) * 2) % 10;
        const hourStemIdx = (ratHourStemIdx + hourIdx) % 10;
        const hourBranchIdx = hourIdx;

        const thaiStemIdx = (monthStemIdx + 1) % 10;
        const thaiBranchIdx = (monthBranchIdx + 3) % 12;
        const thaiNguyenCanChi = `${STEM_META[thaiStemIdx].name} ${BRANCH_META[thaiBranchIdx].name}`;

        const diffMinutesFloat = (selectedLongitude - 105.0) * 4;
        const sign = diffMinutesFloat >= 0 ? "+" : "-";
        const absMins = Math.floor(Math.abs(diffMinutesFloat));
        const absSecs = Math.round((Math.abs(diffMinutesFloat) - absMins) * 60);
        const trueSolarLabel = `${sign}${pad(absMins)} phút ${pad(absSecs)} giây (${selectedLongitude}°Đ)`;

        // FIX ẢNH 2: Tên hiển thị ngắn gọn 1 dòng (TRỤ NĂM, TRỤ THÁNG, TRỤ NGÀY, TRỤ GIỜ), giải nghĩa đầy đủ nằm ở fullTitle
        const rawPillars = [
            {
                id: "year",
                shortTitle: "TRỤ NĂM",
                fullTitle: "Trụ Năm (Niên Trụ)",
                subRole: "Gốc rễ Tổ tiên & Thời niên thiếu",
                stemIdx: yearStemIdx,
                branchIdx: yearBranchIdx,
                isDayMaster: false,
            },
            {
                id: "month",
                shortTitle: "TRỤ THÁNG",
                fullTitle: "Trụ Tháng (Nguyệt Trụ)",
                subRole: "Nguyệt Lệnh, Sự nghiệp & Cha mẹ",
                stemIdx: monthStemIdx,
                branchIdx: monthBranchIdx,
                isDayMaster: false,
            },
            {
                id: "day",
                shortTitle: "TRỤ NGÀY",
                fullTitle: "Trụ Ngày (Nhật Chủ)",
                subRole: "Bản thân (Nhật Nguyên) & Phối ngẫu",
                stemIdx: dayStemIdx,
                branchIdx: dayBranchIdx,
                isDayMaster: true,
            },
            {
                id: "hour",
                shortTitle: "TRỤ GIỜ",
                fullTitle: "Trụ Giờ (Thời Trụ)",
                subRole: "Hậu vận, Con cái & Thành tựu",
                stemIdx: hourStemIdx,
                branchIdx: hourBranchIdx,
                isDayMaster: false,
            },
        ];

        const elementScores = { metal: 0, wood: 0, water: 0, fire: 0, earth: 0 };

        const pillars = rawPillars.map((p) => {
            const stemObj = STEM_META[p.stemIdx];
            const branchObj = BRANCH_META[p.branchIdx];
            const tenGod = p.isDayMaster ? "Nhật Chủ" : resolveTenGod(dayStemIdx, p.stemIdx);
            const napAm = getNapAmByStemBranch(p.stemIdx, p.branchIdx);
            const lifeStage = resolveLifeStage(dayStemIdx, p.branchIdx);

            const weightMultiplier = p.id === "month" ? 1.5 : 1;
            elementScores[stemObj.element] += 12 * weightMultiplier;
            elementScores[branchObj.element] += 14 * weightMultiplier;

            const hiddenDetails = branchObj.hiddenStems.map((hStemIdx, idx) => {
                const hStem = STEM_META[hStemIdx];
                const hGod = resolveTenGod(dayStemIdx, hStemIdx);
                const hiddenWeight = idx === 0 ? 7 : idx === 1 ? 4 : 2;
                elementScores[hStem.element] += hiddenWeight;
                return {
                    stemName: hStem.name,
                    vnElem: hStem.vnElem,
                    element: hStem.element,
                    tenGod: hGod,
                };
            });

            return {
                ...p,
                stemObj,
                branchObj,
                canchi: `${stemObj.name} ${branchObj.name}`,
                tenGod,
                napAm,
                lifeStage,
                hiddenDetails,
            };
        });

        const totalScore = Object.values(elementScores).reduce((a, b) => a + b, 0) || 100;
        const elementPercentages = {};
        const activeElementsSet = new Set();
        const missingElements = [];

        ["metal", "wood", "water", "fire", "earth"].forEach((key) => {
            const pct = Math.round((elementScores[key] / totalScore) * 100);
            elementPercentages[key] = pct;
            if (pct > 0) activeElementsSet.add(key);
            else missingElements.push(ELEMENT_INFO_MAP[key].short);
        });

        const dmElemKey = STEM_META[dayStemIdx].element;
        const dmElemInfo = ELEMENT_INFO_MAP[dmElemKey];
        const supportPct = (elementPercentages[dmElemKey] || 0) + (elementPercentages[dmElemInfo.genBy] || 0);

        // Phân bổ 5 Nhóm Thập Thần (Ấn Tinh, Tỷ Kiếp, Thực Thương, Tài Tinh, Quan Sát)
        const tenGodGroups = [
            {
                name: "Ấn Tinh",
                sub: "Chính/Thiên Ấn",
                pct: elementPercentages[dmElemInfo.genBy] || 0,
            },
            {
                name: "Tỷ Kiếp",
                sub: "Tỷ Kiên/Kiếp Tài",
                pct: elementPercentages[dmElemKey] || 0,
            },
            {
                name: "Thực Thương",
                sub: "Thực/Thương Quan",
                pct: elementPercentages[dmElemInfo.generates] || 0,
            },
            {
                name: "Tài Tinh",
                sub: "Chính/Thiên Tài",
                pct: elementPercentages[dmElemInfo.controls] || 0,
            },
            {
                name: "Quan Sát",
                sub: "Chính Quan/Thất Sát",
                pct: elementPercentages[dmElemInfo.ctrlBy] || 0,
            },
        ];

        let strengthState = "Thân Cân Bằng";
        let yongShinKey = dmElemInfo.generates;
        let xiShinKey = dmElemInfo.controls;
        let jiShinKey = dmElemInfo.ctrlBy;
        let strengthAdvice = "";

        if (supportPct < 45) {
            strengthState = "Thân Nhược (Cần Sinh Trợ)";
            yongShinKey = dmElemInfo.genBy;
            xiShinKey = dmElemKey;
            jiShinKey = dmElemInfo.controls;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) có lực lượng Tỷ/Ấn đạt ${supportPct}% (Thân Nhược). Dụng Thần ưu tiên số 1 là ${ELEMENT_INFO_MAP[yongShinKey].name} (Ấn Tinh sinh trợ) và Hỷ Thần là ${ELEMENT_INFO_MAP[xiShinKey].name} (Tỷ Kiếp tương trợ).`;
        } else if (supportPct > 56) {
            strengthState = "Thân Vượng (Cần Tiết Tú)";
            yongShinKey = dmElemInfo.generates;
            xiShinKey = dmElemInfo.controls;
            jiShinKey = dmElemInfo.genBy;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) có lực lượng Tỷ/Ấn đạt ${supportPct}% (Thân Vượng). Dụng Thần ưu tiên số 1 là ${ELEMENT_INFO_MAP[yongShinKey].name} (Thực Thương khơi thông năng lượng) và Hỷ Thần là ${ELEMENT_INFO_MAP[xiShinKey].name} (Tài Tinh).`;
        } else {
            strengthState = "Trung Hòa (Mệnh Cục Cân Bằng)";
            yongShinKey = dmElemInfo.generates;
            xiShinKey = dmElemInfo.genBy;
            jiShinKey = dmElemInfo.ctrlBy;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) đạt ngưỡng Trung Hòa lý tưởng (${supportPct}%). Nên duy trì sự lưu thông qua ${ELEMENT_INFO_MAP[yongShinKey].name} và ${ELEMENT_INFO_MAP[xiShinKey].name}.`;
        }

        const isYangYear = STEM_META[yearStemIdx].polarity === 1;
        const isForwardLuck = (selectedGender === "male" && isYangYear) || (selectedGender === "female" && !isYangYear);
        const startAge = ((dayInfo.lunarDay + dayInfo.lunarMonth) % 7) + 2;
        const currentAge = Math.max(1, new Date().getFullYear() - selectedYear + 1);

        const luckCycles8 = Array.from({ length: 8 }, (_, idx) => {
            const step = idx + 1;
            const stepOffset = isForwardLuck ? step : -step;
            const lStemIdx = (monthStemIdx + stepOffset + 100) % 10;
            const lBranchIdx = (monthBranchIdx + stepOffset + 120) % 12;
            const lStem = STEM_META[lStemIdx];
            const lBranch = BRANCH_META[lBranchIdx];
            const ageFrom = startAge + idx * 10;
            const ageTo = ageFrom + 9;
            const yearFrom = selectedYear + ageFrom;
            const yearTo = selectedYear + ageTo;
            const isCurrentLuck = currentAge >= ageFrom && currentAge <= ageTo;

            return {
                step,
                ageRange: `${ageFrom} – ${ageTo} tuổi`,
                yearRange: `${yearFrom} – ${yearTo}`,
                canchi: `${lStem.name} ${lBranch.name}`,
                stemObj: lStem,
                branchObj: lBranch,
                tenGod: resolveTenGod(dayStemIdx, lStemIdx),
                napAm: getNapAmByStemBranch(lStemIdx, lBranchIdx),
                lifeStage: resolveLifeStage(dayStemIdx, lBranchIdx),
                isCurrentLuck: isCurrentLuck || (idx === 0 && currentAge < startAge),
            };
        });

        return {
            dayInfo,
            dayStemIdx,
            dayBranchIdx,
            dayMasterMeta: STEM_META[dayStemIdx],
            dayMasterProfile: DAY_MASTER_PROFILES[dayStemIdx],
            thaiNguyenCanChi,
            trueSolarLabel,
            isYangYear,
            isForwardLuck,
            pillars,
            elementPercentages,
            tenGodGroups,
            activeElementsSet,
            missingElements,
            supportPct,
            strengthState,
            strengthAdvice,
            yongShinKey,
            xiShinKey,
            jiShinKey,
            luckCycles8,
        };
    };

    const renderBaziPage = () => {
        const chart = calculateBaziChart();
        if (!chart) return;
        currentBaziChart = chart;

        const {
            dayInfo,
            dayMasterMeta,
            dayMasterProfile,
            thaiNguyenCanChi,
            trueSolarLabel,
            isYangYear,
            isForwardLuck,
            pillars,
            elementPercentages,
            tenGodGroups,
            activeElementsSet,
            missingElements,
            strengthState,
            strengthAdvice,
            yongShinKey,
            xiShinKey,
            jiShinKey,
            luckCycles8,
        } = chart;

        const genderText = `${isYangYear ? "Dương" : "Âm"} ${selectedGender === "male" ? "Nam" : "Nữ"} • ${isForwardLuck ? "Thuận hành" : "Nghịch hành"}`;
        setText("bazi-gender-destiny-tag", genderText);
        setText("bazi-solar-term-badge", `Tiết ${dayInfo.solarTerm}`);
        setAttr("bazi-daymaster-icon", "src", `./assets/icons/${dayMasterMeta.icon}`);
        setText("bazi-daymaster-name", dayMasterProfile.title);
        setText("bazi-daymaster-archetype", dayMasterProfile.archetype);
        setText("bazi-daymaster-desc", dayMasterProfile.desc);

        setText(
            "bazi-meta-lunar",
            `${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ${dayInfo.yearCanChi} (${dayInfo.isFullMonth ? "Đủ" : "Thiếu"})`,
        );
        setText("bazi-meta-year-napam", dayInfo.yearNapAm);
        setText("bazi-meta-thainguyen", `${thaiNguyenCanChi} • Trực ${dayInfo.trucObj.name}`);
        setText("bazi-meta-truesolar", trueSolarLabel);

        const isoDate = `${selectedYear}-${pad(selectedMonth)}-${pad(selectedDay)}`;
        setAttr("bazi-jump-day-link", "href", `./day.html?date=${isoDate}`);
        setAttr("bazi-master-watermark", "src", `./assets/icons/zodiac/${dayInfo.yearZodiacFile}.svg`);

        // 1. Render 4 Cột Tứ Trụ (Title ngắn gọn 1 dòng: TRỤ NĂM, TRỤ THÁNG, TRỤ NGÀY, TRỤ GIỜ)
        const pillarsGridEl = document.getElementById("bazi-pillars-grid");
        if (pillarsGridEl) {
            pillarsGridEl.innerHTML = pillars
                .map((p, idx) => {
                    const hiddenChipsHtml = p.hiddenDetails
                        .map(
                            (h) => `
                                <span class="bazi-pillar-col__hidden-chip">
                                    ${h.stemName} <em>(${h.tenGod})</em>
                                </span>
                            `,
                        )
                        .join("");

                    return `
                        <article
                            class="bazi-pillar-col ${p.isDayMaster ? "bazi-pillar-col--daymaster" : ""} has-bento-tooltip"
                            data-bazi-modal="pillar"
                            data-pillar-idx="${idx}"
                        >
                            <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                <img
                                    src="./assets/icons/zodiac/${p.branchObj.zodiac}"
                                    alt=""
                                    class="bazi-pillar-col__watermark"
                                />
                            </span>

                            <header class="bazi-pillar-col__head">
                                <span class="bazi-pillar-col__pillar-name">${p.shortTitle}</span>
                                <span class="bazi-pillar-col__ten-god ${p.isDayMaster ? "bazi-pillar-col__ten-god--master" : ""}">
                                    ${p.tenGod}
                                </span>
                            </header>

                            <div class="bazi-pillar-col__main-chars">
                                <div class="bazi-pillar-col__stem-box">
                                    <div class="bazi-pillar-col__char-info">
                                        <small>Thiên Can (${p.stemObj.vnElem})</small>
                                        <strong>${p.stemObj.name}</strong>
                                    </div>
                                    <span class="bazi-pillar-col__char-icon">
                                        <img src="./assets/icons/${p.stemObj.icon}" alt="" aria-hidden="true" />
                                    </span>
                                </div>

                                <div class="bazi-pillar-col__branch-box">
                                    <div class="bazi-pillar-col__char-info">
                                        <small>Địa Chi (${p.branchObj.vnElem})</small>
                                        <strong>${p.branchObj.name}</strong>
                                    </div>
                                    <span class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac">
                                        <img
                                            src="./assets/icons/zodiac/${p.branchObj.zodiac}"
                                            alt=""
                                            aria-hidden="true"
                                        />
                                    </span>
                                </div>
                            </div>

                            <div class="bazi-pillar-col__hidden-stems">
                                <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                <div class="bazi-pillar-col__hidden-list">${hiddenChipsHtml}</div>
                            </div>

                            <footer class="bazi-pillar-col__foot">
                                <strong class="bazi-pillar-col__napam">${p.napAm}</strong>
                                <span class="bazi-pillar-col__stage-pill">Trường sinh: ${p.lifeStage}</span>
                            </footer>

                            ${buildBentoTooltipHtml(
                                `${p.fullTitle}: ${p.canchi}`,
                                `${p.subRole}. Nạp âm ${p.napAm}, sao ${p.tenGod}, vận ${p.lifeStage}.`,
                                `✦ Bấm để mở luận giải ${p.fullTitle}`,
                            )}
                        </article>
                    `;
                })
                .join("");
        }

        // 2. Render Biểu đồ Ngũ Hành + 5 Thanh % (Có Scroll Animation) + 5 Nhóm Thập Thần
        setText(
            "bazi-missing-badge",
            missingElements.length > 0 ? `Khuyết: ${missingElements.join(", ")}` : "Hội Tụ Đủ 5 Hành",
        );

        const svgBoxEl = document.getElementById("bazi-wuxing-svg-container");
        if (svgBoxEl) {
            svgBoxEl.innerHTML = buildWuXingSvgHtml(activeElementsSet, dayMasterMeta.element, false);
        }

        setText(
            "bazi-wuxing-summary-note",
            `Dụng Thần cần ưu tiên: ${ELEMENT_INFO_MAP[yongShinKey].name} & ${ELEMENT_INFO_MAP[xiShinKey].name}.`,
        );

        const barsContainer = document.getElementById("bazi-elements-bars");
        if (barsContainer) {
            const orderKeys = ["metal", "wood", "water", "fire", "earth"];
            barsContainer.innerHTML = orderKeys
                .map((key, idx) => {
                    const info = ELEMENT_INFO_MAP[key];
                    const pct = elementPercentages[key] || 0;
                    let stateLabel = "Cân bằng";
                    if (pct === 0) stateLabel = "Đang khuyết";
                    else if (pct >= 30) stateLabel = "Thịnh vượng";
                    else if (pct <= 12) stateLabel = "Hơi yếu";

                    return `
                        <div class="bazi-element-row">
                            <div class="bazi-element-row__top">
                                <span class="bazi-element-row__name">
                                    <img src="./assets/icons/${info.icon}" alt="" aria-hidden="true" />
                                    <span>${info.name}</span>
                                </span>
                                <div class="bazi-element-row__meta">
                                    <span class="bazi-element-row__state">${stateLabel}</span>
                                    <strong>${pct}%</strong>
                                </div>
                            </div>
                            <div class="bazi-element-row__track">
                                <div
                                    class="bazi-element-row__fill bazi-element-row__fill--${key}"
                                    style="--target-w: ${Math.max(4, pct)}%; transition-delay: ${idx * 0.08}s"
                                ></div>
                            </div>
                        </div>
                    `;
                })
                .join("");
        }

        const tenGodBarsEl = document.getElementById("bazi-tengods-bars");
        if (tenGodBarsEl) {
            tenGodBarsEl.innerHTML = tenGodGroups
                .map(
                    (g, idx) => `
                        <div class="bazi-tengods-row">
                            <span class="bazi-tengods-row__label">
                                ${g.name} <small>(${g.sub})</small>
                            </span>
                            <div class="bazi-tengods-row__track">
                                <div
                                    class="bazi-tengods-row__fill"
                                    style="--target-w: ${Math.max(4, g.pct)}%; transition-delay: ${idx * 0.08}s"
                                ></div>
                            </div>
                            <strong class="bazi-tengods-row__val">${g.pct}%</strong>
                        </div>
                    `,
                )
                .join("");
        }

        triggerBarsScrollAnimation();

        // 3. Render Dụng Thần, Hỷ Thần, Kỵ Thần & 4 Hộp Cải Vận (Có Watermark & Hover Animation Icon)
        setText("bazi-strength-badge", strengthState);
        setText("bazi-strength-subtitle", strengthAdvice);

        const yongObj = ELEMENT_INFO_MAP[yongShinKey];
        const xiObj = ELEMENT_INFO_MAP[xiShinKey];
        const jiObj = ELEMENT_INFO_MAP[jiShinKey];

        const godsGridEl = document.getElementById("bazi-gods-grid");
        if (godsGridEl) {
            const godItems = [
                {
                    mod: "yong",
                    role: "Dụng Thần (Chủ đạo)",
                    key: yongShinKey,
                    obj: yongObj,
                    desc: "Nguyên tố quan trọng nhất giúp điều hầu và cân bằng toàn bộ lá số Bát Tự.",
                },
                {
                    mod: "xi",
                    role: "Hỷ Thần (Trợ lực)",
                    key: xiShinKey,
                    obj: xiObj,
                    desc: "Nguyên tố cát lành tương trợ cho Dụng Thần, mang lại quý nhân và cơ hội thuận lợi.",
                },
                {
                    mod: "ji",
                    role: "Kỵ Thần (Cần tiết chế)",
                    key: jiShinKey,
                    obj: jiObj,
                    desc: "Nguyên tố dễ gây mất cân bằng mệnh cục; nên tiết chế màu sắc hoặc phương vị thuộc hành này.",
                },
            ];

            godsGridEl.innerHTML = godItems
                .map(
                    (g) => `
                        <article
                            class="bazi-god-box bazi-god-box--${g.mod} has-bento-tooltip"
                            data-bazi-modal="god"
                            data-god-role="${g.role}"
                            data-god-key="${g.key}"
                        >
                            <span class="bazi-god-box__bg-wrap" aria-hidden="true">
                                <img src="./assets/icons/${g.obj.icon}" alt="" class="bazi-god-box__watermark" />
                            </span>

                            <div class="bazi-god-box__top">
                                <span class="bazi-god-box__icon-wrap">
                                    <img src="./assets/icons/${g.obj.icon}" alt="" aria-hidden="true" />
                                </span>
                                <span class="bazi-god-box__role">${g.role}</span>
                            </div>

                            <strong class="bazi-god-box__elem">${g.obj.name}</strong>
                            <p class="bazi-god-box__desc">${g.desc}</p>

                            ${buildBentoTooltipHtml(
                                `${g.role}: ${g.obj.name}`,
                                `${g.desc} Hướng hợp: ${g.obj.directions}.`,
                                `✦ Bấm để mở thẻ phân tích ${g.role}`,
                            )}
                        </article>
                    `,
                )
                .join("");
        }

        const remedyGridEl = document.getElementById("bazi-remedy-grid");
        if (remedyGridEl) {
            const remedies = [
                {
                    label: "Phương vị & Hướng đại lợi",
                    tag: `Theo ${yongObj.short} & ${xiObj.short}`,
                    icon: "./assets/icons/weather/region-compass.svg",
                    val: `${yongObj.directions} • ${xiObj.directions}`,
                    sub: "Ưu tiên chọn hướng bàn làm việc, hướng nhà hoặc xuất hành theo phương vị Dụng Thần.",
                },
                {
                    label: "Màu sắc & Trang phục bổ khuyết",
                    tag: "Năng lượng Dụng Thần",
                    icon: "./assets/icons/theme.svg",
                    val: yongObj.colors,
                    sub: `Có thể kết hợp thêm gam màu ${xiObj.colors.toLowerCase()} của Hỷ Thần trong không gian sống.`,
                },
                {
                    label: "Con số Hà Đồ may mắn",
                    tag: "Tần số tương hợp",
                    icon: "./assets/icons/sparkle.svg",
                    val: `${yongObj.numbers} • ${xiObj.numbers}`,
                    sub: "Ứng dụng khi chọn số tầng, số phòng hoặc các mốc thời gian khởi sự quan trọng.",
                },
                {
                    label: "Lĩnh vực & Thói quen vượng khí",
                    tag: "Ứng dụng đời sống",
                    icon: "./assets/icons/fengshui/tai-than.svg",
                    val: yongObj.career,
                    sub: `Chủ động kết nối với đối tác hoặc quý nhân có bản mệnh vượng ${yongObj.name} và ${xiObj.name}.`,
                },
            ];

            remedyGridEl.innerHTML = remedies
                .map(
                    (r) => `
                        <article class="bazi-remedy-box">
                            <img src="${r.icon}" alt="" aria-hidden="true" class="bazi-remedy-box__watermark" />
                            <div class="bazi-remedy-box__head">
                                <div class="bazi-remedy-box__title-wrap">
                                    <span class="bazi-remedy-box__icon-wrap">
                                        <img src="${r.icon}" alt="" aria-hidden="true" />
                                    </span>
                                    <span class="bazi-remedy-box__label">${r.label}</span>
                                </div>
                                <span class="bazi-remedy-box__tag">${r.tag}</span>
                            </div>
                            <strong class="bazi-remedy-box__val">${r.val}</strong>
                            <p class="bazi-remedy-box__sub">${r.sub}</p>
                        </article>
                    `,
                )
                .join("");
        }

        // 4. Render 8 Đại Vận theo Bố cục Bento Sole 3 - 4 - 1 + Icon 12 Con Giáp & Watermark
        setText(
            "bazi-luck-direction-note",
            `Mệnh ${genderText} — Đại Vận khởi từ Trụ Tháng (${pillars[1].canchi}), mỗi đại vận cai quản 10 năm cuộc đời.`,
        );

        const luckGridEl = document.getElementById("bazi-luck-grid");
        if (luckGridEl) {
            luckGridEl.innerHTML = luckCycles8
                .map((lk, idx) => {
                    const isLastWide = idx === 7;
                    const zodiacImgPath = `./assets/icons/zodiac/${lk.branchObj.zodiac}`;

                    if (isLastWide) {
                        return `
                            <article
                                class="bazi-luck-card bazi-luck-card--wide ${lk.isCurrentLuck ? "is-current-luck" : ""} has-bento-tooltip"
                                data-bazi-modal="luck"
                                data-luck-idx="${idx}"
                            >
                                <span class="bazi-luck-card__bg-wrap" aria-hidden="true">
                                    <img src="${zodiacImgPath}" alt="" class="bazi-luck-card__watermark" />
                                </span>

                                <div class="bazi-luck-card__wide-left">
                                    <div class="bazi-luck-card__top">
                                        <span class="bazi-luck-card__step">Đại Vận ${lk.step} • Hậu Vận Viên Mãn</span>
                                        <span class="bazi-luck-card__ages">${lk.ageRange} (${lk.yearRange})</span>
                                    </div>

                                    <div class="bazi-luck-card__mid">
                                        <span class="bazi-luck-card__zodiac-box">
                                            <img src="${zodiacImgPath}" alt="" aria-hidden="true" />
                                        </span>
                                        <div class="bazi-luck-card__canchi-group">
                                            <strong class="bazi-luck-card__canchi">${lk.canchi}</strong>
                                            <span class="bazi-luck-card__tengod">Sao chủ vận: ${lk.tenGod}</span>
                                        </div>
                                    </div>

                                    <div class="bazi-luck-card__foot">
                                        <span class="bazi-luck-card__napam">Nạp âm: ${lk.napAm}</span>
                                        <span class="bazi-luck-card__stage">Vận: ${lk.lifeStage}</span>
                                    </div>
                                </div>

                                <div class="bazi-luck-card__wide-right">
                                    <strong>Tổng kết Hậu Vận &amp; Lời khuyên Dưỡng Sinh</strong>
                                    <p>
                                        Giai đoạn ${lk.ageRange} đi qua đại vận <b>${lk.canchi}</b> (${lk.napAm}), sao chủ đạo là <b>${lk.tenGod}</b>. Đây là thời kỳ thu hoạch phúc đức, an hưởng gia đạo và truyền trao kinh nghiệm cho thế hệ kế thừa.
                                    </p>
                                </div>

                                ${buildBentoTooltipHtml(
                                    `Đại Vận ${lk.step}: ${lk.canchi} (${lk.yearRange})`,
                                    `Giai đoạn ${lk.ageRange}. Sao chủ vận: ${lk.tenGod}, Nạp âm ${lk.napAm}, Vòng trường sinh: ${lk.lifeStage}.`,
                                    `✦ Bấm để xem chi tiết Đại Vận ${lk.canchi}`,
                                )}
                            </article>
                        `;
                    }

                    return `
                        <article
                            class="bazi-luck-card ${lk.isCurrentLuck ? "is-current-luck" : ""} has-bento-tooltip"
                            data-bazi-modal="luck"
                            data-luck-idx="${idx}"
                        >
                            <span class="bazi-luck-card__bg-wrap" aria-hidden="true">
                                <img src="${zodiacImgPath}" alt="" class="bazi-luck-card__watermark" />
                            </span>

                            <div class="bazi-luck-card__top">
                                <span class="bazi-luck-card__step">Đại Vận ${lk.step}</span>
                                <span class="bazi-luck-card__ages">${lk.ageRange}</span>
                            </div>

                            <div class="bazi-luck-card__mid">
                                <span class="bazi-luck-card__zodiac-box">
                                    <img src="${zodiacImgPath}" alt="" aria-hidden="true" />
                                </span>
                                <div class="bazi-luck-card__canchi-group">
                                    <strong class="bazi-luck-card__canchi">${lk.canchi}</strong>
                                    <span class="bazi-luck-card__tengod">${lk.tenGod}</span>
                                </div>
                            </div>

                            <div class="bazi-luck-card__foot">
                                <span class="bazi-luck-card__napam">${lk.napAm}</span>
                                <span class="bazi-luck-card__stage">${lk.lifeStage}</span>
                            </div>

                            ${buildBentoTooltipHtml(
                                `Đại Vận ${lk.step}: ${lk.canchi} (${lk.yearRange})`,
                                `Giai đoạn ${lk.ageRange}. Sao chủ vận: ${lk.tenGod}, Nạp âm ${lk.napAm}, Vòng trường sinh: ${lk.lifeStage}.`,
                                `✦ Bấm để xem chi tiết Đại Vận ${lk.canchi}`,
                            )}
                        </article>
                    `;
                })
                .join("");
        }
    };

    const closeBaziModal = () => {
        const modal = document.getElementById("bazi-term-modal");
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    const openBaziModal = (triggerEl) => {
        const modal = document.getElementById("bazi-term-modal");
        if (!modal || !currentBaziChart) return;

        const modalType = triggerEl.dataset.baziModal;
        const catEl = document.getElementById("bazi-term-modal-category");
        const titleEl = document.getElementById("bazi-term-modal-title");
        const visualEl = document.getElementById("bazi-term-modal-visual");
        const pillsEl = document.getElementById("bazi-term-modal-pills");
        const descEl = document.getElementById("bazi-term-modal-desc");
        const adviceEl = document.getElementById("bazi-term-modal-advice");

        visualEl?.classList.remove("is-zodiac-filtered");

        if (modalType === "pillar") {
            const pIdx = Number(triggerEl.dataset.pillarIdx || 0);
            const p = currentBaziChart.pillars[pIdx];
            if (!p) return;

            if (catEl) catEl.textContent = p.fullTitle;
            if (titleEl) titleEl.textContent = `${p.canchi} • ${p.napAm}`;
            visualEl?.classList.add("is-zodiac-filtered");
            if (visualEl) {
                visualEl.innerHTML = `
                    <img src="./assets/icons/zodiac/${p.branchObj.zodiac}" alt="" />
                    <strong>Linh vật ${p.branchObj.animal} (${p.branchObj.name})</strong>
                `;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Thập Thần: ${p.tenGod}</span>
                    <span class="day-term-modal__pill">Trường sinh: ${p.lifeStage}</span>
                    <span class="day-term-modal__pill">Nạp âm: ${p.napAm}</span>
                `;
            }
            if (descEl) {
                descEl.textContent = `${p.fullTitle} (${p.subRole}) gồm Thiên Can ${p.stemObj.name} (${p.stemObj.vnElem}) kết hợp Địa Chi ${p.branchObj.name} (${p.branchObj.vnElem}). ${TEN_GODS_DESC[p.tenGod] || ""}`;
            }
            const hiddenSummary = p.hiddenDetails.map((h) => `${h.stemName} (${h.tenGod})`).join(", ");
            if (adviceEl) {
                adviceEl.textContent = `Bên trong Địa Chi ${p.branchObj.name} tàng ẩn các Thiên Can: ${hiddenSummary}. Trạng thái năng lượng trên Vòng Trường Sinh đạt ngưỡng "${p.lifeStage}".`;
            }
        } else if (modalType === "god") {
            const role = triggerEl.dataset.godRole || "Dụng Thần";
            const elemKey = triggerEl.dataset.godKey || "earth";
            const info = ELEMENT_INFO_MAP[elemKey];

            if (catEl) catEl.textContent = "Phân Tích Dụng Thần & Cải Vận";
            if (titleEl) titleEl.textContent = `${role} • ${info.name}`;
            if (visualEl) {
                visualEl.innerHTML = `
                    <img src="./assets/icons/${info.icon}" alt="" />
                    <strong>${info.name}</strong>
                `;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${currentBaziChart.strengthState}</span>
                    <span class="day-term-modal__pill">Hướng: ${info.directions}</span>
                    <span class="day-term-modal__pill">${info.numbers}</span>
                `;
            }
            if (descEl) descEl.textContent = currentBaziChart.strengthAdvice;
            if (adviceEl) {
                adviceEl.textContent = `Ứng dụng ${info.name}: Ưu tiên màu sắc (${info.colors}), phương hướng (${info.directions}) và các ngành nghề/hoạt động gắn với ${info.career}.`;
            }
        } else if (modalType === "luck") {
            const lIdx = Number(triggerEl.dataset.luckIdx || 0);
            const lk = currentBaziChart.luckCycles8[lIdx];
            if (!lk) return;

            if (catEl) catEl.textContent = `Chu Kỳ Đại Vận 10 Năm (Đại Vận ${lk.step})`;
            if (titleEl) titleEl.textContent = `Đại Vận ${lk.canchi} (${lk.ageRange})`;
            visualEl?.classList.add("is-zodiac-filtered");
            if (visualEl) {
                visualEl.innerHTML = `
                    <img src="./assets/icons/zodiac/${lk.branchObj.zodiac}" alt="" />
                    <strong>${lk.yearRange}</strong>
                `;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Sao chủ vận: ${lk.tenGod}</span>
                    <span class="day-term-modal__pill">Nạp âm: ${lk.napAm}</span>
                    <span class="day-term-modal__pill">Vận: ${lk.lifeStage}</span>
                `;
            }
            if (descEl) {
                descEl.textContent = `Trong 10 năm từ ${lk.ageRange} (${lk.yearRange}), đại vận đi qua can chi ${lk.canchi} với sao ${lk.tenGod} làm chủ đạo. ${TEN_GODS_DESC[lk.tenGod] || ""}`;
            }
            if (adviceEl) {
                adviceEl.textContent = `Giai đoạn này mang nạp âm ${lk.napAm} và khí vận ${lk.lifeStage}. Hãy kết hợp năng lượng Dụng Thần (${ELEMENT_INFO_MAP[currentBaziChart.yongShinKey].name}) để tối ưu hóa quyết định sự nghiệp và tài chính.`;
            }
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
    };

    const initBaziPage = () => {
        const mainEl = document.getElementById("main");
        if (!mainEl || !window.LunarEngine) return;
        if (mainEl.dataset.baziBound === "true") return;
        mainEl.dataset.baziBound = "true";

        const params = new URLSearchParams(window.location.search);
        const dateParam = params.get("date");
        const hourParam = params.get("hour");
        const genderParam = params.get("gender");

        if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
            const [y, m, d] = dateParam.split("-").map(Number);
            selectedYear = y;
            selectedMonth = m;
            selectedDay = d;
        } else {
            const now = new Date();
            selectedYear = now.getFullYear();
            selectedMonth = now.getMonth() + 1;
            selectedDay = now.getDate();
            const brIdx = window.LunarEngine.getBranchIndexFromHour(now.getHours());
            selectedHourKey = BRANCH_META[brIdx]?.key || "hoi";
        }

        if (hourParam && BRANCH_META.some((b) => b.key === hourParam)) {
            selectedHourKey = hourParam;
        }
        if (genderParam === "female" || genderParam === "male") {
            selectedGender = genderParam;
        }

        yearGridStart = Math.floor(selectedYear / 12) * 12 - 8;
        renderCustomBaziPickers();

        // Đồng bộ đóng/mở giữa 5 Custom Bento Dropdowns
        const allDropdowns = Array.from(mainEl.querySelectorAll(".bazi-picker"));
        allDropdowns.forEach((current) => {
            current.ontoggle = () => {
                if (current.open) {
                    allDropdowns.forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                }
            };
        });

        document.getElementById("bazi-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-day]");
            if (!btn) return;
            e.stopPropagation();
            selectedDay = Number(btn.dataset.baziDay);
            document.getElementById("bazi-day-dropdown")?.removeAttribute("open");
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-month]");
            if (!btn) return;
            e.stopPropagation();
            selectedMonth = Number(btn.dataset.baziMonth);
            document.getElementById("bazi-month-dropdown")?.removeAttribute("open");
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-year-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedYear = Number(btn.dataset.baziYear);
            document.getElementById("bazi-year-dropdown")?.removeAttribute("open");
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            yearGridStart -= 12;
            renderCustomBaziPickers();
        });

        document.getElementById("bazi-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            yearGridStart += 12;
            renderCustomBaziPickers();
        });

        document.getElementById("bazi-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-hour]");
            if (!btn) return;
            e.stopPropagation();
            selectedHourKey = btn.dataset.baziHour || "hoi";
            document.getElementById("bazi-hour-dropdown")?.removeAttribute("open");
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-region-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-lon]");
            if (!btn) return;
            e.stopPropagation();
            selectedLongitude = Number(btn.dataset.baziLon) || 106.6;
            document.getElementById("bazi-region-dropdown")?.removeAttribute("open");
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.querySelectorAll("[data-bazi-gender]").forEach((btn) => {
            const isMatch = btn.dataset.baziGender === selectedGender;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));

            btn.onclick = () => {
                selectedGender = btn.dataset.baziGender || "male";
                document.querySelectorAll("[data-bazi-gender]").forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("is-active", active);
                    b.setAttribute("aria-pressed", String(active));
                });
                renderBaziPage();
            };
        });

        const nowBtn = document.getElementById("bazi-now-btn");
        if (nowBtn) {
            nowBtn.onclick = () => {
                const now = new Date();
                selectedYear = now.getFullYear();
                selectedMonth = now.getMonth() + 1;
                selectedDay = now.getDate();
                const brIdx = window.LunarEngine.getBranchIndexFromHour(now.getHours());
                selectedHourKey = BRANCH_META[brIdx]?.key || "hoi";
                yearGridStart = Math.floor(selectedYear / 12) * 12 - 8;
                renderCustomBaziPickers();
                renderBaziPage();
            };
        }

        const shareBtn = document.getElementById("bazi-share-btn");
        const shareLabel = document.getElementById("bazi-share-label");
        if (shareBtn && shareLabel) {
            shareBtn.onclick = async () => {
                const isoDate = `${selectedYear}-${pad(selectedMonth)}-${pad(selectedDay)}`;
                const shareUrl = `${window.location.origin}${window.location.pathname}?date=${isoDate}&hour=${selectedHourKey}&gender=${selectedGender}`;
                try {
                    await navigator.clipboard.writeText(shareUrl);
                    shareLabel.textContent = "Đã sao chép link!";
                    setTimeout(() => {
                        shareLabel.textContent = "Chia sẻ lá số";
                    }, 2000);
                } catch (e) {
                    shareLabel.textContent = "Chia sẻ lá số";
                }
            };
        }

        mainEl.addEventListener("click", (e) => {
            const triggerEl = e.target.closest("[data-bazi-modal]");
            if (!triggerEl) return;
            openBaziModal(triggerEl);
        });

        document.getElementById("bazi-term-modal-close")?.addEventListener("click", closeBaziModal);
        document.getElementById("bazi-term-modal-cancel")?.addEventListener("click", closeBaziModal);
        document.getElementById("bazi-term-modal-backdrop")?.addEventListener("click", closeBaziModal);

        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("bazi-term-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                closeBaziModal();
            }
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                selectedYear = e.detail.year;
                selectedMonth = e.detail.month;
                selectedDay = e.detail.day;
                yearGridStart = Math.floor(selectedYear / 12) * 12 - 8;
                renderCustomBaziPickers();
                renderBaziPage();
            }
        });

        renderBaziPage();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initBaziPage);
    } else {
        initBaziPage();
    }
    window.addEventListener("template-loaded", initBaziPage);
})();
```

### changeTheme.js

```js
// 1. Logic đổi theme và LƯU vào localStorage
function changeTheme(themeName) {
    const rootElement = document.documentElement; // Đã đổi sang thẻ <html> cho chuẩn

    if (themeName === "") {
        rootElement.removeAttribute("data-theme");
        // Xóa khỏi bộ nhớ nếu user chọn về mặc định
        localStorage.removeItem("user_theme");
    } else {
        rootElement.setAttribute("data-theme", themeName);
        // Lưu giá trị theme vào bộ nhớ với chìa khóa là "user_theme"
        localStorage.setItem("user_theme", themeName);
    }
}

// 2. LOGIC KIỂM TRA THEME CŨ KHI VỪA VÀO TRANG (Chạy đầu tiên)
// Dòng này rất quan trọng để khôi phục theme ngay khi trình duyệt vừa load
function loadSavedTheme() {
    // Lấy lại giá trị đã lưu trước đó
    const savedTheme = localStorage.getItem("user_theme");

    // Nếu có giá trị (user đã từng chọn), thì áp dụng ngay lập tức
    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }
}

// Chạy hàm kiểm tra ngay khi file JS được nạp
loadSavedTheme();

// 3. LOGIC GẮN SỰ KIỆN (EVENT LISTENER) VÀO NÚT BẤM
const themeButtons = document.querySelectorAll(".header__theme-btn");

themeButtons.forEach((button) => {
    button.addEventListener("click", function () {
        const selectedTheme = this.getAttribute("data-theme");
        changeTheme(selectedTheme);
    });
});
```

### clear-date.js

```js
// Đường dẫn trỏ tới file JSON gốc của bạn (chỉnh lại cho đúng thư mục nếu cần)
const jsonUrl = "../../api2/lich_van_nien_FINAL_366.json";

fetch(jsonUrl)
    .then((response) => {
        if (!response.ok) throw new Error("Không tìm thấy file JSON");
        return response.json();
    })
    .then((data) => {
        // 1. Chạy vòng lặp dọn dẹp dữ liệu
        data.forEach((item) => {
            // Sửa ID thành chuẩn ngay_dd_mm
            let dateStr = item.ngay_hien_thi.replace("/", "_");
            item.id = `ngay_${dateStr}`;

            // Làm sạch image_slug
            if (item.image_slug) {
                let indexVN = item.image_slug.indexOf("-vn-");
                if (indexVN !== -1) {
                    item.image_slug = item.image_slug.substring(0, indexVN);
                } else {
                    item.image_slug = item.image_slug.replace(/-\d+$/, "");
                }
            }
        });

        // 2. Đóng gói thành file mới
        const jsonString = JSON.stringify(data, null, 4);
        const blob = new Blob([jsonString], { type: "application/json" });

        // 3. Tự động tải về máy
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "lich_van_nien_366_CLEANED.json"; // Tên file mới

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log("✅ Đã xử lý và tải xuống file thành công! Bạn kiểm tra thư mục Download nhé.");
    })
    .catch((error) => {
        console.error("❌ Lỗi:", error.message);
    });
```

### clock.js

```js
// assets/js/clock.js
// Chuyên trách Trang Đồng hồ (clock.html): Đồng hồ TimeSpot, 6 Thẻ Giờ Quốc Tế, Năng lượng Giờ, 4 Trụ Con Giáp & 12 Canh Giờ
(() => {
    let clockInterval = null;
    let lastRenderedBranchKey = "";
    let selectedBranchIndex = -1;

    const ANIMAL_VN_NAMES = [
        "Con Chuột",
        "Con Trâu",
        "Con Hổ",
        "Con Mèo",
        "Con Rồng",
        "Con Rắn",
        "Con Ngựa",
        "Con Dê",
        "Con Khỉ",
        "Con Gà",
        "Con Chó",
        "Con Hợi",
    ];

    const getZonedDateParts = (timeZone) => {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        });
        const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]));
        return {
            year: Number(parts.year),
            month: Number(parts.month),
            day: Number(parts.day),
            hour: Number(parts.hour) % 24,
            minute: Number(parts.minute),
            second: Number(parts.second),
        };
    };

    const getPeriodLabel = (hour24) => {
        if (hour24 >= 5 && hour24 < 11) return "☀️ Sáng";
        if (hour24 >= 11 && hour24 < 14) return "☀️ Trưa";
        if (hour24 >= 14 && hour24 < 18) return "🌤️ Chiều";
        if (hour24 >= 18 && hour24 < 22) return "🌙 Tối";
        return "🌙 Đêm";
    };

    // 1. Cập nhật thời gian thực trên Dải 6 Thẻ Giờ Quốc Tế (Phương án 1)
    const updateWorldClockStrip = (format = "24") => {
        const pad = (n) => String(n).padStart(2, "0");
        document.querySelectorAll(".clock-world-card").forEach((card) => {
            const tz = card.dataset.tz;
            if (!tz) return;
            const parts = getZonedDateParts(tz);
            const timeEl = card.querySelector("[data-world-tz]");
            const periodEl = card.querySelector("[data-world-period]");

            let dispH = parts.hour;
            let suffix = "";
            if (format === "12") {
                suffix = parts.hour >= 12 ? " PM" : " AM";
                dispH = parts.hour % 12 || 12;
            }

            if (timeEl) {
                timeEl.textContent = `${pad(dispH)}:${pad(parts.minute)}${suffix}`;
                timeEl.setAttribute("datetime", `${pad(parts.hour)}:${pad(parts.minute)}`);
            }
            if (periodEl) {
                periodEl.textContent = getPeriodLabel(parts.hour);
            }
        });
    };

    // 2. Cập nhật Khối Năng lượng Canh Giờ (<meter>) & Thông số giờ đang chọn (Phương án 2)
    const updateSelectedHourDetail = (hourObj, dayInfo) => {
        if (!hourObj || !dayInfo) return;

        const nameEl = document.getElementById("detail-selected-hour-name");
        const napamEl = document.getElementById("detail-selected-hour-napam");
        const dirEl = document.getElementById("detail-selected-directions");
        const termEl = document.getElementById("detail-selected-solarterm");

        if (nameEl) nameEl.textContent = `Giờ ${hourObj.canchi} (${hourObj.range})`;
        if (napamEl) napamEl.textContent = hourObj.napAm;
        if (dirEl && dayInfo.directions) {
            dirEl.textContent = `${dayInfo.directions.tai} • ${dayInfo.directions.hy}`;
        }
        if (termEl) {
            termEl.textContent = `${dayInfo.solarTerm} • Trực ${dayInfo.trucObj.name}`;
        }

        // Cập nhật thẻ <meter> Năng lượng Giờ
        const energyCard = document.getElementById("clock-energy-card");
        const energyIcon = document.getElementById("clock-energy-icon");
        const energyLabel = document.getElementById("clock-energy-label");
        const energyBadge = document.getElementById("clock-energy-lucdieu");
        const energyMeter = document.getElementById("clock-energy-meter");
        const energyDesc = document.getElementById("clock-energy-desc");

        if (energyCard) energyCard.dataset.element = hourObj.elementKey;
        if (energyIcon) energyIcon.src = `./assets/icons/${hourObj.elementIcon}`;
        if (energyLabel) energyLabel.textContent = `Năng lượng Giờ ${hourObj.canchi}`;
        if (energyBadge) {
            energyBadge.textContent = `${hourObj.lucDieuName} • ${hourObj.energyScore}%`;
            energyBadge.dataset.fortune = hourObj.lucDieuGood ? "good" : "bad";
        }
        if (energyMeter) {
            energyMeter.value = hourObj.energyScore;
            energyMeter.textContent = `${hourObj.energyScore}%`;
        }
        if (energyDesc) {
            energyDesc.textContent = `Hành ${hourObj.napAm} • Cung ${hourObj.lucDieuName}: ${hourObj.lucDieuDesc}`;
        }
    };

    // 3. Render 12 Thẻ Bento Canh Giờ (Đủ 12 con giáp, nhãn Năng lượng Ngũ Hành & Roving Tabindex)
    const renderZodiacGrid = (dayInfo) => {
        const grid = document.getElementById("clock-zodiac-grid");
        if (!grid || !dayInfo?.hours12) return;

        const activeFilter =
            document.querySelector(".clock-zodiac-section__filter-btn.is-active")?.dataset.hourFilter || "all";

        const focusTargetIdx = selectedBranchIndex !== -1 ? selectedBranchIndex : dayInfo.currentBranchIdx;

        grid.innerHTML = dayInfo.hours12
            .map((h) => {
                const isCurrent = h.index === dayInfo.currentBranchIdx;
                const isSelected = h.index === focusTargetIdx;
                const fortuneKey = h.isGood ? "good" : "bad";
                const fortuneLabel = h.isGood ? "Hoàng Đạo" : "Hắc Đạo";
                const fortuneIcon = h.isGood ? "☀️" : "🌙";
                const isDimmed = activeFilter !== "all" && activeFilter !== fortuneKey;
                const tabIdx = h.index === focusTargetIdx ? "0" : "-1";

                return `
                    <button
                        type="button"
                        class="clock-zodiac-card ${isCurrent ? "is-current" : ""} ${isSelected ? "is-selected" : ""} ${isDimmed ? "is-dimmed" : ""}"
                        tabindex="${tabIdx}"
                        ${isCurrent ? 'aria-current="time"' : ""}
                        aria-controls="clock-energy-card"
                        aria-label="Giờ ${h.canchi}, từ ${h.range}, ${fortuneLabel}, mệnh ${h.napAm}, năng lượng ${h.energyScore} phần trăm"
                        title="Giờ ${h.canchi} (${h.range}) • ${fortuneLabel} • ${h.napAm} • Năng lượng ${h.energyScore}%"
                        data-branch-index="${h.index}"
                        data-branch="${h.key}"
                        data-canchi="${h.canchi}"
                        data-range="${h.range}"
                        data-napam="${h.napAm}"
                        data-element="${h.elementKey}"
                        data-energy="${h.energyScore}"
                        data-fortune="${fortuneKey}"
                    >
                        <div class="clock-zodiac-card__top" aria-hidden="true">
                            <span class="clock-zodiac-card__name">Giờ ${h.vn}</span>
                            <span class="clock-zodiac-card__utc">${h.range}</span>
                        </div>

                        <div class="clock-zodiac-card__mid" aria-hidden="true">
                            <strong class="clock-zodiac-card__canchi">${h.canchi}</strong>
                            <span class="clock-zodiac-card__element-tag">
                                ${h.napAm} • ${h.energyScore}%
                            </span>
                        </div>

                        <div class="clock-zodiac-card__bottom" aria-hidden="true">
                            <span class="clock-zodiac-card__lucdieu">${h.lucDieuName}</span>
                            <span class="clock-zodiac-card__fortune">
                                <span>${fortuneIcon}</span> ${fortuneLabel}
                            </span>
                        </div>

                        <img
                            src="./assets/icons/zodiac/${h.icon}"
                            alt=""
                            aria-hidden="true"
                            class="clock-zodiac-card__img"
                        />
                    </button>
                `;
            })
            .join("");

        const cards = Array.from(grid.querySelectorAll(".clock-zodiac-card"));
        cards.forEach((card, idx) => {
            card.onclick = () => {
                selectedBranchIndex = Number(card.dataset.branchIndex);
                updateSelectedHourDetail(dayInfo.hours12[selectedBranchIndex], dayInfo);
                renderZodiacGrid(dayInfo);
            };

            card.onkeydown = (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectedBranchIndex = Number(cards[nextIdx].dataset.branchIndex);
                    updateSelectedHourDetail(dayInfo.hours12[selectedBranchIndex], dayInfo);
                    renderZodiacGrid(dayInfo);
                    grid.querySelector(`[data-branch-index="${selectedBranchIndex}"]`)?.focus();
                }
            };
        });
    };

    const fetchWeatherAndSun = async (lat, lon, tz) => {
        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=${encodeURIComponent(tz)}`;
            const res = await fetch(url);
            if (!res.ok) return;
            const data = await res.json();

            if (data.current_weather) {
                const temp = Math.round(data.current_weather.temperature);
                const isDay = data.current_weather.is_day === 1;
                const tempEl = document.getElementById("clock-weather-temp");
                const iconEl = document.getElementById("clock-weather-icon");
                if (tempEl) tempEl.textContent = `${temp}°C`;
                if (iconEl) iconEl.textContent = isDay ? "☀️" : "🌙";
            }

            if (data.daily?.sunrise?.[0] && data.daily?.sunset?.[0]) {
                const rise = data.daily.sunrise[0].split("T")[1];
                const set = data.daily.sunset[0].split("T")[1];
                const [rH, rM] = rise.split(":").map(Number);
                const [sH, sM] = set.split(":").map(Number);
                const totalMins = sH * 60 + sM - (rH * 60 + rM);
                const dH = Math.floor(totalMins / 60);
                const dM = totalMins % 60;
                const sunEl = document.getElementById("clock-sun-times");
                if (sunEl) {
                    sunEl.textContent = `${rise} - ${set} (${dH}h ${String(dM).padStart(2, "0")}m)`;
                }
            }
        } catch (err) {
            // Giữ giá trị mặc định nếu không có kết nối mạng
        }
    };

    const initClockPage = () => {
        const rootEl = document.getElementById("clock-calendar-root");
        const app = document.getElementById("clock-bento-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        const tickClock = () => {
            const tz = app.dataset.timezone || "Asia/Ho_Chi_Minh";
            const format = app.dataset.activeFormat || "24";
            const parts = getZonedDateParts(tz);
            const pad = (n) => String(n).padStart(2, "0");

            let displayHour = parts.hour;
            const ampmEl = document.getElementById("hero-clock-ampm");

            if (format === "12") {
                const suffix = parts.hour >= 12 ? "PM" : "AM";
                displayHour = parts.hour % 12 || 12;
                if (ampmEl) {
                    ampmEl.textContent = suffix;
                    ampmEl.hidden = false;
                }
            } else if (ampmEl) {
                ampmEl.hidden = true;
            }

            const hoursEl = app.querySelector('[data-clock-part="hours"]');
            const minutesEl = app.querySelector('[data-clock-part="minutes"]');
            const secondsEl = app.querySelector('[data-clock-part="seconds"]');
            const timeTag = document.getElementById("hero-clock-time");

            if (hoursEl) hoursEl.textContent = pad(displayHour);
            if (minutesEl) minutesEl.textContent = pad(parts.minute);
            if (secondsEl) secondsEl.textContent = pad(parts.second);
            if (timeTag) {
                timeTag.setAttribute("datetime", `${pad(parts.hour)}:${pad(parts.minute)}:${pad(parts.second)}`);
            }

            // Cập nhật giờ thực cho 6 thẻ Giờ Quốc Tế
            updateWorldClockStrip(format);

            const currentBranchIdx = window.LunarEngine.getBranchIndexFromHour(parts.hour);
            const branchRenderKey = `${parts.year}-${parts.month}-${parts.day}-${currentBranchIdx}-${tz}`;

            if (branchRenderKey !== lastRenderedBranchKey) {
                lastRenderedBranchKey = branchRenderKey;
                const dayInfo = window.LunarEngine.getFullDayInfo(parts.day, parts.month, parts.year, parts.hour);
                const currentHourInfo = dayInfo.hours12[currentBranchIdx];

                const statusPill = document.getElementById("clock-branch-pill");
                const statusText = document.getElementById("clock-branch-status-text");
                if (statusPill && currentHourInfo) {
                    statusPill.dataset.fortune = currentHourInfo.isGood ? "good" : "bad";
                }
                if (statusText && currentHourInfo) {
                    statusText.textContent = `Đang là Giờ ${currentHourInfo.canchi} • ${currentHourInfo.isGood ? "Hoàng Đạo" : "Hắc Đạo"}`;
                }

                const solarDateEl = document.getElementById("clock-meta-solar-date");
                const lunarDateEl = document.getElementById("clock-meta-lunar-date");
                const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
                    timeZone: tz,
                    weekday: "long",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                });
                if (solarDateEl) {
                    solarDateEl.textContent = weekdayFormatter.format(new Date());
                    solarDateEl.setAttribute("datetime", `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`);
                }
                if (lunarDateEl) {
                    lunarDateEl.textContent = `Âm lịch: ${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ${dayInfo.yearCanChi}`;
                }

                // PHƯƠNG ÁN 3: Cập nhật 4 Ô Bento Tứ Trụ kèm Icon 12 Con Giáp & Bóng Con Giáp chìm
                if (currentHourInfo) {
                    const hourIconPath = `./assets/icons/zodiac/${currentHourInfo.icon}`;
                    document.getElementById("pillar-hour-range").textContent = currentHourInfo.range;
                    document.getElementById("pillar-hour-canchi").textContent = currentHourInfo.canchi;
                    document.getElementById("pillar-hour-lucdieu").textContent =
                        `Cung: ${currentHourInfo.lucDieuName} (${currentHourInfo.energyScore}%)`;
                    document.getElementById("pillar-hour-napam").textContent = `Hành: ${currentHourInfo.napAm}`;
                    document.getElementById("pillar-hour-fortune").textContent = currentHourInfo.isGood
                        ? "Hoàng Đạo"
                        : "Hắc Đạo";
                    document.getElementById("pillar-hour-icon")?.setAttribute("src", hourIconPath);
                    document.getElementById("pillar-hour-bg")?.setAttribute("src", hourIconPath);
                }

                const dayZodiacPath = `./assets/icons/zodiac/${dayInfo.zodiacFile}.svg`;
                document.getElementById("pillar-day-truc").textContent = `Trực: ${dayInfo.trucObj.name}`;
                document.getElementById("pillar-day-canchi").textContent = dayInfo.dayCanChi;
                document.getElementById("pillar-day-element-sub").textContent = dayInfo.elementInfo.label;
                document.getElementById("pillar-day-napam").textContent = `Hành: ${dayInfo.dayNapAm}`;
                document.getElementById("pillar-day-lunar").textContent =
                    `Ngày ${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ÂL`;
                document.getElementById("pillar-day-icon")?.setAttribute("src", dayZodiacPath);
                document.getElementById("pillar-day-bg")?.setAttribute("src", dayZodiacPath);

                const monthZodiacPath = `./assets/icons/zodiac/${dayInfo.monthZodiacFile}.svg`;
                document.getElementById("pillar-month-num").textContent =
                    `Tháng ${dayInfo.lunarMonth} ÂL (${dayInfo.isFullMonth ? "Đủ" : "Thiếu"})`;
                document.getElementById("pillar-month-canchi").textContent = dayInfo.monthCanChi;
                document.getElementById("pillar-month-term-sub").textContent = `Tiết ${dayInfo.solarTerm}`;
                document.getElementById("pillar-month-napam").textContent = `Hành: ${dayInfo.monthNapAm}`;
                document.getElementById("pillar-month-icon")?.setAttribute("src", monthZodiacPath);
                document.getElementById("pillar-month-bg")?.setAttribute("src", monthZodiacPath);

                const yearZodiacPath = `./assets/icons/zodiac/${dayInfo.yearZodiacFile}.svg`;
                const yearAnimalName = ANIMAL_VN_NAMES[dayInfo.yearChiIdx] || "Con Ngựa";
                document.getElementById("pillar-year-solar").textContent = `Năm ${dayInfo.lunarYear}`;
                document.getElementById("pillar-year-canchi").textContent = dayInfo.yearCanChi;
                document.getElementById("pillar-year-animal-sub").textContent = `Sinh tiêu: ${yearAnimalName}`;
                document.getElementById("pillar-year-napam").textContent = `Hành: ${dayInfo.yearNapAm}`;
                document.getElementById("pillar-year-badge").textContent = yearAnimalName;
                document.getElementById("pillar-year-icon")?.setAttribute("src", yearZodiacPath);
                document.getElementById("pillar-year-bg")?.setAttribute("src", yearZodiacPath);

                const targetHour = selectedBranchIndex !== -1 ? dayInfo.hours12[selectedBranchIndex] : currentHourInfo;
                updateSelectedHourDetail(targetHour, dayInfo);
                renderZodiacGrid(dayInfo);

                const announcer = document.getElementById("clock-sr-announcer");
                if (announcer && currentHourInfo) {
                    announcer.textContent = `Đang xem múi giờ ${tz}, Giờ ${currentHourInfo.canchi}, ${currentHourInfo.isGood ? "Giờ Hoàng Đạo" : "Giờ Hắc Đạo"}`;
                }
            }
        };

        // Hàm dùng chung khi đổi Thành phố từ Dropdown hoặc từ 6 Thẻ Bento Giờ Quốc Tế
        const applyCitySelection = ({ cityId, cityName, country, lat, lon, tz, utc }) => {
            app.dataset.activeCity = cityId;
            app.dataset.timezone = tz;

            // Đồng bộ Dropdown
            app.querySelectorAll(".clock-hero__loc-option").forEach((o) => {
                const isMatch = o.dataset.cityId === cityId;
                o.classList.toggle("is-selected", isMatch);
                o.setAttribute("aria-selected", String(isMatch));
            });

            // Đồng bộ Dải 6 Thẻ Giờ Quốc Tế (Roving Tabindex + aria-pressed)
            app.querySelectorAll(".clock-world-card").forEach((card) => {
                const isMatch = card.dataset.cityId === cityId;
                card.classList.toggle("is-active", isMatch);
                card.setAttribute("aria-pressed", String(isMatch));
                card.setAttribute("tabindex", isMatch ? "0" : "-1");
            });

            document.getElementById("clock-loc-label").textContent = `${cityName}, ${country}`;
            document.getElementById("clock-city-heading").innerHTML = `${cityName},<br />${country}`;
            document.getElementById("clock-meta-utc").textContent = utc;
            document.getElementById("schema-lat")?.setAttribute("content", lat);
            document.getElementById("schema-lon")?.setAttribute("content", lon);

            selectedBranchIndex = -1;
            lastRenderedBranchKey = "";
            tickClock();
            fetchWeatherAndSun(lat, lon, tz);
        };

        // Sự kiện Nút 12h / 24h
        app.querySelectorAll(".clock-hero__format-btn").forEach((btn) => {
            btn.onclick = () => {
                app.dataset.activeFormat = btn.dataset.timeFormat;
                app.querySelectorAll(".clock-hero__format-btn").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                tickClock();
            };
        });

        // Sự kiện Dropdown Khu vực
        const locDropdown = document.getElementById("clock-loc-dropdown");
        if (locDropdown) {
            const summary = locDropdown.querySelector("summary");
            locDropdown.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(locDropdown.open));
            };
        }

        app.querySelectorAll(".clock-hero__loc-option").forEach((opt) => {
            opt.onclick = () => {
                applyCitySelection(opt.dataset);
                locDropdown?.removeAttribute("open");
            };
        });

        // Sự kiện Click & Phím mũi tên trên Dải 6 Thẻ Giờ Quốc Tế
        const worldCards = Array.from(app.querySelectorAll(".clock-world-card"));
        worldCards.forEach((card, idx) => {
            card.onclick = () => applyCitySelection(card.dataset);

            card.onkeydown = (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % worldCards.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                    nextIdx = (idx - 1 + worldCards.length) % worldCards.length;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    const targetCard = worldCards[nextIdx];
                    applyCitySelection(targetCard.dataset);
                    targetCard.focus();
                }
            };
        });

        // Sự kiện Bộ lọc Hoàng Đạo / Hắc Đạo
        app.querySelectorAll(".clock-zodiac-section__filter-btn").forEach((btn) => {
            btn.onclick = () => {
                app.querySelectorAll(".clock-zodiac-section__filter-btn").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                const parts = getZonedDateParts(app.dataset.timezone || "Asia/Ho_Chi_Minh");
                renderZodiacGrid(window.LunarEngine.getFullDayInfo(parts.day, parts.month, parts.year, parts.hour));
            };
        });

        lastRenderedBranchKey = "";
        tickClock();
        if (clockInterval) clearInterval(clockInterval);
        clockInterval = setInterval(tickClock, 1000);
        fetchWeatherAndSun("10.8231", "106.6297", "Asia/Ho_Chi_Minh");
    };

    document.addEventListener("DOMContentLoaded", initClockPage);
    window.addEventListener("template-loaded", initClockPage);
})();
```

### converter-modal.js

```js
// assets/js/converter-modal.js
// Chuyên trách duy nhất Bento Modal Đổi Ngày Âm ⇄ Dương (Gọi trực tiếp window.LunarEngine)
(() => {
    let isModalKeyBound = false;
    let convertMode = "solar2lunar";
    let selectedInputDay = 7;
    let selectedInputMonth = 11;
    let selectedInputYear = 2026;
    let yearGridStart = 2020;
    let resolvedSolarDate = { day: 7, month: 11, year: 2026 };

    const pad = (n) => String(n).padStart(2, "0");

    const setConvText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value ?? "";
    };

    const setConvAttr = (id, attr, value) => {
        const el = document.getElementById(id);
        if (el && value !== undefined && value !== null) el.setAttribute(attr, value);
    };

    const VI_SOLAR_MONTH_NAMES = [
        "",
        "Tháng Một",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Mười Hai",
    ];

    const VI_LUNAR_MONTH_NAMES = [
        "",
        "Tháng Giêng",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Chạp",
    ];

    const toggleConverterModal = (forceOpen = null) => {
        const modal = document.getElementById("converter-modal");
        const triggerBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        const shouldOpen = forceOpen !== null ? forceOpen : modal.hidden;
        modal.hidden = !shouldOpen;

        if (triggerBtn) {
            triggerBtn.classList.toggle("is-active", shouldOpen);
            triggerBtn.setAttribute("aria-expanded", String(shouldOpen));
        }

        document.body.style.overflow = shouldOpen ? "hidden" : "";
    };

    window.openConverterModal = toggleConverterModal;

    const renderCustomBentoPickers = () => {
        const dayListEl = document.getElementById("conv-day-list");
        const monthListEl = document.getElementById("conv-month-list");
        const yearListEl = document.getElementById("conv-year-list");

        if (!dayListEl || !monthListEl || !yearListEl) return;

        const maxDays =
            convertMode === "solar2lunar" ? new Date(selectedInputYear, selectedInputMonth, 0).getDate() : 30;

        if (selectedInputDay > maxDays) selectedInputDay = maxDays;

        setConvText("conv-day-text", `Ngày ${pad(selectedInputDay)}`);
        setConvText("conv-month-text", `Tháng ${pad(selectedInputMonth)}`);
        setConvText("conv-year-text", `Năm ${selectedInputYear}`);

        let daysHtml = "";
        for (let d = 1; d <= maxDays; d++) {
            const isSel = d === selectedInputDay;
            daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-day="${d}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
        }
        dayListEl.innerHTML = daysHtml;

        let monthsHtml = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === selectedInputMonth;
            monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-month="${m}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">Tháng ${m}</button></li>`;
        }
        monthListEl.innerHTML = monthsHtml;

        setConvText("conv-year-range-label", `${yearGridStart} - ${yearGridStart + 11}`);
        let yearsHtml = "";
        for (let y = yearGridStart; y < yearGridStart + 12; y++) {
            const isSel = y === selectedInputYear;
            yearsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-year="${y}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${y}</button></li>`;
        }
        yearListEl.innerHTML = yearsHtml;
    };

    const syncLeapToggleUI = (lunarLeapFromResult = 0) => {
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const leapStatusText = document.getElementById("conv-leap-status-text");
        if (!leapToggleBtn || !leapCheckbox || !leapStatusText) return;

        if (convertMode === "solar2lunar") {
            leapToggleBtn.classList.add("is-disabled");
            leapToggleBtn.classList.remove("is-active");
            leapCheckbox.checked = Boolean(lunarLeapFromResult);
            leapToggleBtn.setAttribute("aria-pressed", String(Boolean(lunarLeapFromResult)));
            leapStatusText.textContent = lunarLeapFromResult ? "Tự động (Tháng nhuận)" : "Tự động (Tháng thường)";
        } else {
            leapToggleBtn.classList.remove("is-disabled");
            const isChecked = Boolean(leapCheckbox.checked);
            leapToggleBtn.classList.toggle("is-active", isChecked);
            leapToggleBtn.setAttribute("aria-pressed", String(isChecked));
            leapStatusText.textContent = isChecked ? "Đang chọn: Tháng Nhuận" : "Tính theo: Tháng thường";
        }
    };

    const runConversionAndRender = () => {
        if (!window.LunarEngine) return;

        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const isLeapChecked = leapCheckbox?.checked ? 1 : 0;

        let sDay = selectedInputDay;
        let sMonth = selectedInputMonth;
        let sYear = selectedInputYear;

        if (convertMode === "lunar2solar") {
            let converted = window.LunarEngine.convertLunar2Solar(
                selectedInputDay,
                selectedInputMonth,
                selectedInputYear,
                isLeapChecked,
            );
            if (!converted || converted.sDay === 0) {
                if (leapCheckbox) leapCheckbox.checked = false;
                converted = window.LunarEngine.convertLunar2Solar(
                    selectedInputDay,
                    selectedInputMonth,
                    selectedInputYear,
                    0,
                );
            }
            if (converted && converted.sDay > 0) {
                sDay = converted.sDay;
                sMonth = converted.sMonth;
                sYear = converted.sYear;
            }
        }

        resolvedSolarDate = { day: sDay, month: sMonth, year: sYear };
        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        if (!info) return;

        syncLeapToggleUI(info.lunarLeap);

        setConvText("conv-res-solar", `${pad(sDay)}/${pad(sMonth)}/${sYear}`);
        setConvText("conv-res-weekday", info.bilingualWeekday);
        setConvText(
            "conv-res-solar-full",
            `${VI_SOLAR_MONTH_NAMES[sMonth]} (${info.solarMonthEnLabel}) • Năm ${sYear}`,
        );

        const sizeText = info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu";
        const leapText = info.lunarLeap ? " • Nhuận" : "";
        setConvText("conv-res-lunar-tag", `Âm lịch • ${sizeText}${leapText}`);

        setConvText("conv-res-lunar", `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`);
        setConvText("conv-res-year-canchi", `Năm ${info.yearCanChi}`);
        setConvText("conv-res-year-napam", `Mệnh năm: ${info.yearNapAm}`);
        setConvAttr("conv-res-year-zodiac", "src", `./assets/icons/zodiac/${info.yearZodiacFile}.svg`);

        const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
        const monthZodiacPath = `./assets/icons/zodiac/${info.monthZodiacFile}.svg`;

        setConvAttr("conv-icon-day-zodiac", "src", dayZodiacPath);
        setConvAttr("conv-bg-day-zodiac", "src", dayZodiacPath);
        setConvText("conv-res-day-canchi", info.dayCanChi);
        setConvText(
            "conv-res-day-status-sub",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo"
                  : "Ngày Bình Thường",
        );

        setConvAttr("conv-icon-month-zodiac", "src", monthZodiacPath);
        setConvAttr("conv-bg-month-zodiac", "src", monthZodiacPath);
        setConvText("conv-res-month-canchi", info.monthCanChi);
        setConvText(
            "conv-res-month-lunar-sub",
            `${VI_LUNAR_MONTH_NAMES[info.lunarMonth]} (${info.isFullMonth ? "Đủ" : "Thiếu"})`,
        );

        if (info.elementInfo?.icon) {
            setConvAttr("conv-icon-element", "src", `./assets/icons/${info.elementInfo.icon}`);
        }
        setConvText("conv-res-napam", info.dayNapAm);
        setConvText("conv-res-element-sub", info.elementInfo?.label || "");

        setConvText("conv-res-term", info.solarTerm);
        if (info.trucObj) {
            setConvText("conv-res-truc", `Trực ${info.trucObj.name} • ${info.trucObj.short}`);
        }

        const fortunePill = document.getElementById("conv-res-fortune-pill");
        const hoursGrid = document.getElementById("conv-res-hours-grid");

        if (fortunePill) fortunePill.dataset.fortune = info.fortuneStatus || "normal";
        setConvText(
            "conv-res-fortune-title",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo (Tốt)"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo (Xấu)"
                  : "Ngày Bình Thường",
        );

        if (hoursGrid && Array.isArray(info.goodHourCards)) {
            hoursGrid.innerHTML = info.goodHourCards
                .map(
                    (card) => `
                        <article class="converter-modal__hour-card" title="Giờ Hoàng Đạo: ${card.hourCanChi} (${card.range})">
                            <div class="converter-modal__hour-top">
                                <span class="converter-modal__hour-dot" aria-hidden="true"></span>
                                <strong class="converter-modal__hour-name">${card.hourCanChi}</strong>
                            </div>
                            <span class="converter-modal__hour-time">${card.range}</span>
                            <img
                                src="./assets/icons/zodiac/${card.icon}"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__hour-zodiac"
                            />
                        </article>
                    `,
                )
                .join("");
        }
    };

    const setConverterToToday = () => {
        if (!window.LunarEngine) return;
        const now = new Date();
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        if (leapCheckbox) leapCheckbox.checked = false;

        if (convertMode === "solar2lunar") {
            selectedInputDay = now.getDate();
            selectedInputMonth = now.getMonth() + 1;
            selectedInputYear = now.getFullYear();
        } else {
            const lunarToday = window.LunarEngine.convertSolar2Lunar(
                now.getDate(),
                now.getMonth() + 1,
                now.getFullYear(),
            );
            selectedInputDay = lunarToday.lunarDay;
            selectedInputMonth = lunarToday.lunarMonth;
            selectedInputYear = lunarToday.lunarYear;
            if (leapCheckbox) leapCheckbox.checked = Boolean(lunarToday.lunarLeap);
        }

        yearGridStart = Math.floor(selectedInputYear / 12) * 12 - 4;
        renderCustomBentoPickers();
        runConversionAndRender();
    };

    const initConverterModal = () => {
        const modal = document.getElementById("converter-modal");
        const widgetBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        if (widgetBtn) {
            widgetBtn.onclick = (e) => {
                e.preventDefault();
                toggleConverterModal();
            };
        }

        if (modal.dataset.bound === "true") return;
        modal.dataset.bound = "true";

        const closeBtn = document.getElementById("converter-modal-close");
        const backdrop = document.getElementById("converter-modal-backdrop");
        const dayDropdown = document.getElementById("conv-day-dropdown");
        const monthDropdown = document.getElementById("conv-month-dropdown");
        const yearDropdown = document.getElementById("conv-year-dropdown");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const swapBtn = document.getElementById("conv-swap-direction-btn");
        const todayBtn = document.getElementById("conv-btn-today");
        const jumpBtn = document.getElementById("conv-btn-jump");
        const tabs = modal.querySelectorAll(".converter-modal__tab");

        if (closeBtn) closeBtn.onclick = () => toggleConverterModal(false);
        if (backdrop) backdrop.onclick = () => toggleConverterModal(false);

        const switchConvertMode = (nextMode) => {
            convertMode = nextMode;
            tabs.forEach((t) => {
                const isMatch = t.dataset.convertMode === convertMode;
                t.classList.toggle("is-active", isMatch);
                t.setAttribute("aria-selected", String(isMatch));
            });

            const isLunarInput = convertMode === "lunar2solar";
            setConvText("conv-day-label", isLunarInput ? "Ngày Âm" : "Ngày Dương");
            setConvText("conv-month-label", isLunarInput ? "Tháng Âm" : "Tháng Dương");
            if (!isLunarInput && leapCheckbox) leapCheckbox.checked = false;

            renderCustomBentoPickers();
            runConversionAndRender();
        };

        tabs.forEach((tab) => {
            tab.onclick = () => switchConvertMode(tab.dataset.convertMode || "solar2lunar");
        });

        if (swapBtn) {
            swapBtn.onclick = () => {
                switchConvertMode(convertMode === "solar2lunar" ? "lunar2solar" : "solar2lunar");
            };
        }

        if (leapToggleBtn && leapCheckbox) {
            leapToggleBtn.onclick = () => {
                if (convertMode !== "lunar2solar") return;
                leapCheckbox.checked = !leapCheckbox.checked;
                runConversionAndRender();
            };
        }

        [dayDropdown, monthDropdown, yearDropdown].forEach((current) => {
            if (!current) return;
            current.ontoggle = () => {
                if (current.open) {
                    [dayDropdown, monthDropdown, yearDropdown].forEach((other) => {
                        if (other && other !== current) other.removeAttribute("open");
                    });
                }
            };
        });

        dayDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-day]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputDay = Number(btn.dataset.convDay);
            dayDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        monthDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-month]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputMonth = Number(btn.dataset.convMonth);
            monthDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        yearDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputYear = Number(btn.dataset.convYear);
            yearDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        if (prevRangeBtn) {
            prevRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart -= 12;
                renderCustomBentoPickers();
            };
        }

        if (nextRangeBtn) {
            nextRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart += 12;
                renderCustomBentoPickers();
            };
        }

        if (todayBtn) todayBtn.onclick = setConverterToToday;

        if (jumpBtn) {
            jumpBtn.onclick = () => {
                const { day, month, year } = resolvedSolarDate;
                toggleConverterModal(false);

                if (
                    document.getElementById("month-cal-grid") ||
                    document.getElementById("day-lucdieu-grid") ||
                    document.getElementById("bazi-pillars-grid")
                ) {
                    window.dispatchEvent(
                        new CustomEvent("converter-jump-to-date", {
                            detail: { year, month, day },
                        }),
                    );
                    document.getElementById("bloc-media-box")?.scrollIntoView({ behavior: "smooth" });
                } else {
                    window.location.href = `./day.html?date=${year}-${pad(month)}-${pad(day)}`;
                }
            };
        }

        setConverterToToday();
    };

    if (!isModalKeyBound) {
        isModalKeyBound = true;
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("converter-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                toggleConverterModal(false);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initConverterModal);
    window.addEventListener("template-loaded", initConverterModal);
})();
```

### day-calendar.js

```js
// assets/js/day-calendar.js
// Chuyên trách Trang Ngày (day.html): Tích hợp 39 Icon SVG trong ./assets/icons/fengshui/ & ./assets/icons/weather/,
// Khóa 3 Cặp Hàng Ngang chống lệch Ngã tư, 6 Animation Tiết Khí + 6 Animation Lục Diệu + 2 Animation Hoàng/Hắc Đạo (Phương án 1)
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";

    let viewingDate = new Date();
    let activeHourFilter = "all"; // "all" | "good" | "bad"
    let currentDayHoursData = [];
    let currentDayContext = null;
    const monthApiCache = new Map();
    let activeDayVnEvents = [];
    let activeDayIntlEvents = [];
    let currentVnEventIndex = 0;
    let currentIntlEventIndex = 0;

    const pad = (n) => String(n).padStart(2, "0");

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const fullViDateFormatter = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });

    const STEM_TO_ELEMENT = [
        "wood", // Giáp
        "wood", // Ất
        "fire", // Bính
        "fire", // Đinh
        "earth", // Mậu
        "earth", // Kỷ
        "metal", // Canh
        "metal", // Tân
        "water", // Nhâm
        "water", // Quý
    ];

    const ELEMENT_VN_NAME = {
        fire: "Hỏa",
        earth: "Thổ",
        metal: "Kim",
        water: "Thủy",
        wood: "Mộc",
    };

    const ELEMENT_HARMONY_MAP = {
        metal: {
            good: "Thủy, Kim",
            bad: "Mộc",
            note: "Kim sinh Thủy và tương hợp mệnh Kim; người mệnh Mộc (Kim khắc Mộc) nên cẩn trọng việc lớn.",
        },
        wood: {
            good: "Hỏa, Mộc",
            bad: "Thổ",
            note: "Mộc sinh Hỏa và tương hợp mệnh Mộc; người mệnh Thổ (Mộc khắc Thổ) nên lưu ý khi cầu tài.",
        },
        water: {
            good: "Mộc, Thủy",
            bad: "Hỏa",
            note: "Thủy sinh Mộc và tương hợp mệnh Thủy; người mệnh Hỏa (Thủy khắc Hỏa) nên tránh nóng vội.",
        },
        fire: {
            good: "Thổ, Hỏa",
            bad: "Kim",
            note: "Hỏa sinh Thổ và tương hợp mệnh Hỏa; người mệnh Kim (Hỏa khắc Kim) cần thận trọng giao dịch.",
        },
        earth: {
            good: "Kim, Thổ",
            bad: "Thủy",
            note: "Thổ sinh Kim và tương hợp mệnh Thổ; người mệnh Thủy (Thổ khắc Thủy) nên ưu tiên sự ổn định.",
        },
    };

    const TRUC_ACTIONS_MAP = {
        Kiến: {
            doList: ["Xuất hành", "Khai trương", "Giá thú", "Nhậm chức"],
            dontList: ["Động thổ", "Đào đất", "Mở kho"],
        },
        Trừ: {
            doList: ["Cầu an", "Giải trừ xấu", "Dọn dẹp", "Khám chữa bệnh"],
            dontList: ["Khai trương lớn", "Đi xa", "Ký kết"],
        },
        Mãn: {
            doList: ["Tế tự", "Cầu tài", "Khai trương", "Sửa kho"],
            dontList: ["Động thổ", "Kiện tụng", "Nhậm chức"],
        },
        Bình: {
            doList: ["Tu tạo", "Nhập trạch", "Cưới gả", "Giao dịch"],
            dontList: ["Đào kênh", "Chôn cất", "Thưa kiện"],
        },
        Định: {
            doList: ["Ký kết", "Thương lượng", "Cầu danh", "Nhập học"],
            dontList: ["Thưa kiện", "Xuất hành xa", "Động thổ"],
        },
        Chấp: {
            doList: ["Xây dựng", "Tu bổ", "Tuyển dụng", "Tế tự"],
            dontList: ["Xuất hành xa", "Mở kho", "Di chuyển"],
        },
        Phá: {
            doList: ["Dỡ bỏ cũ", "Chữa bệnh", "Dọn dẹp", "Giải hạn"],
            dontList: ["Khai trương", "Cưới hỏi", "Ký hợp đồng"],
        },
        Nguy: {
            doList: ["Cầu phúc", "Tế tự", "Tu dưỡng", "Nghỉ ngơi"],
            dontList: ["Khai trương", "Xuất hành xa", "Động thổ"],
        },
        Thành: {
            doList: ["Khai trương", "Nhập học", "Cưới gả", "Nhập trạch"],
            dontList: ["Kiện tụng", "Tranh chấp", "Đập phá"],
        },
        Thu: {
            doList: ["Thu hoạch", "Cất trữ", "Mua tài sản", "Cầu tài"],
            dontList: ["An táng", "Khởi công lớn", "Xuất tiền"],
        },
        Khai: {
            doList: ["Khai trương", "Động thổ", "Cưới hỏi", "Xuất hành"],
            dontList: ["An táng", "Chôn cất", "Kiện tụng"],
        },
        Bế: {
            doList: ["Cầu phúc", "Tế tự", "Sửa kho", "Lấp lỗ"],
            dontList: ["Khai trương", "Xuất hành", "Nhậm chức"],
        },
    };

    const HY_THAN_BY_STEM = [
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
    ];

    const TAI_THAN_BY_STEM = [
        "Đông Nam",
        "Đông Nam",
        "Chính Đông",
        "Chính Đông",
        "Chính Bắc",
        "Chính Nam",
        "Tây Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
    ];

    const HAC_THAN_DIRECTIONS = [
        "Đông Bắc",
        "Chính Đông",
        "Đông Nam",
        "Chính Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
        "Chính Bắc",
    ];

    const DIRECTION_DEITIES = {
        hy: {
            key: "hy-than",
            name: "Hỷ Thần",
            status: "Cát Thần (Tốt)",
            icon: "./assets/icons/fengshui/hy-than.svg",
            sub: "Hướng niềm vui, cưới hỏi",
            desc: "Hỷ Thần là vị thần chủ quản niềm vui, cát khánh, nhân duyên và hỷ sự trong thuật chọn ngày giờ cổ học.",
            advice: "Khi xuất hành theo hướng Hỷ Thần sẽ rất thuận lợi cho việc cưới hỏi, cầu duyên, gặp gỡ đối tác, dự tiệc mừng hoặc đón nhận tin vui.",
        },
        tai: {
            key: "tai-than",
            name: "Tài Thần",
            status: "Cát Thần (Tốt)",
            icon: "./assets/icons/fengshui/tai-than.svg",
            sub: "Hướng cầu tài, khai trương",
            desc: "Tài Thần là vị thần chủ quản tiền bạc, lộc phát, thương mại và sự thịnh vượng tài chính.",
            advice: "Xuất hành theo hướng Tài Thần đại lợi cho việc mở hàng, khai trương, ký kết hợp đồng thương mại, giao dịch bất động sản và cầu tài lộc.",
        },
        hac: {
            key: "hac-than",
            name: "Hạc Thần",
            status: "Hung Thần (Cần tránh)",
            icon: "./assets/icons/fengshui/hac-than.svg",
            sub: "Hướng xấu cần tránh",
            desc: "Hạc Thần là phương vị hung sát tinh dịch chuyển theo chu kỳ Lục Thập Hoa Giáp trên bầu trời.",
            advice: "Trong ngày hôm nay, nếu xuất hành đi xa hoặc khởi sự việc đại sự thì nên tránh đi thẳng về hướng Hạc Thần, ưu tiên chọn hướng Tài Thần hoặc Hỷ Thần.",
        },
    };

    const LUC_DIEU_6 = [
        {
            name: "Đại An",
            slug: "dai-an",
            icon: "./assets/icons/fengshui/lucdieu-daian.svg",
            isGood: true,
            desc: "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên ổn.",
            advice: "Rất hợp để khởi sự việc quan trọng, ký kết hợp đồng, xuất hành hoặc cầu bình an cho gia đạo.",
        },
        {
            name: "Lưu Niên",
            slug: "luu-nien",
            icon: "./assets/icons/fengshui/lucdieu-luunien.svg",
            isGood: false,
            desc: "Mưu sự dễ chậm trễ, cầu lộc chưa thông, cần đề phòng khẩu thiệt.",
            advice: "Nên ưu tiên xử lý các công việc tồn đọng, rà soát kỹ hồ sơ pháp lý và tránh vội vàng quyết định lớn.",
        },
        {
            name: "Tốc Hỷ",
            slug: "toc-hy",
            icon: "./assets/icons/fengshui/lucdieu-tochy.svg",
            isGood: true,
            desc: "Tin vui đến nhanh, mưu sự đại cát, thuận lợi cho việc gặp gỡ, ký kết.",
            advice: "Thời điểm vàng để thương thảo, ra mắt sản phẩm, gửi lời mời hợp tác hoặc kết nối quý nhân.",
        },
        {
            name: "Xích Khẩu",
            slug: "xich-khau",
            icon: "./assets/icons/fengshui/lucdieu-xichkhau.svg",
            isGood: false,
            desc: "Dễ xảy ra bất hòa, tranh cãi; nên cẩn trọng lời ăn tiếng nói và hợp đồng.",
            advice: "Giữ thái độ hòa nhã trong giao tiếp, hạn chế tranh luận gay gắt hoặc ký kết các cam kết nhạy cảm.",
        },
        {
            name: "Tiểu Cát",
            slug: "tieu-cat",
            icon: "./assets/icons/fengshui/lucdieu-tieucat.svg",
            isGood: true,
            desc: "Cát lành, hòa hợp, mưu sự suôn sẻ và dễ gặp quý nhân phù trợ.",
            advice: "Thuận lợi cho giao dịch tài chính, mở hàng, cầu tài lộc và vun đắp các mối quan hệ đối tác.",
        },
        {
            name: "Không Vong",
            slug: "khong-vong",
            icon: "./assets/icons/fengshui/lucdieu-khongvong.svg",
            isGood: false,
            desc: "Cầu tài không lợi, mưu sự dễ trắc trở, không nên tiến hành việc đại sự.",
            advice: "Thích hợp để nghỉ ngơi, học tập, lập kế hoạch nội bộ hoặc làm việc thiện nguyện hơn là đầu tư mạo hiểm.",
        },
    ];

    const HOUR_LABELS_12 = [
        {
            chi: "Tý",
            key: "ty",
            short: "23-1",
            range: "23:00 – 01:00",
            icon: "mouse.svg",
            animalName: "Linh vật Chuột (Tý)",
            bagua: "Khảm • Chính Bắc",
            baguaDesc: "Quẻ Khảm tượng trưng cho Nước & Trí tuệ sâu sắc, phương vị Chính Bắc.",
            baguaAdvice:
                "Giờ Tý âm khí đạt cực điểm rồi bắt đầu sinh dương khí, hợp tĩnh dưỡng và suy ngẫm chiến lược.",
        },
        {
            chi: "Sửu",
            key: "suu",
            short: "1-3",
            range: "01:00 – 03:00",
            icon: "buffalo.svg",
            animalName: "Linh vật Trâu (Sửu)",
            bagua: "Cấn • Đông Bắc",
            baguaDesc: "Quẻ Cấn tượng trưng cho Núi vững chãi & Sự tĩnh tâm, phương vị Đông Bắc.",
            baguaAdvice: "Năng lượng trầm ổn, bền bỉ như đất đá; hợp cho sự chuẩn bị kỹ lưỡng trước bình minh.",
        },
        {
            chi: "Dần",
            key: "dan",
            short: "3-5",
            range: "03:00 – 05:00",
            icon: "tiger.svg",
            animalName: "Linh vật Hổ (Dần)",
            bagua: "Cấn • Đông Bắc",
            baguaDesc: "Quẻ Cấn tượng trưng cho Núi cao & Ý chí khởi đầu mạnh mẽ, phương vị Đông Bắc.",
            baguaAdvice: "Dương khí chớm nở, thích hợp thức dậy sớm rèn luyện sức khỏe, lên mục tiêu ngày mới.",
        },
        {
            chi: "Mão",
            key: "mao",
            short: "5-7",
            range: "05:00 – 07:00",
            icon: "cat.svg",
            animalName: "Linh vật Mèo (Mão)",
            bagua: "Chấn • Chính Đông",
            baguaDesc: "Quẻ Chấn tượng trưng cho Sấm động & Sinh khí bừng tỉnh, phương vị Chính Đông.",
            baguaAdvice: "Mặt trời mọc ở hướng Đông, rất tốt để xuất hành buổi sớm, khai mở công việc đầu ngày.",
        },
        {
            chi: "Thìn",
            key: "thin",
            short: "7-9",
            range: "07:00 – 09:00",
            icon: "dragon.svg",
            animalName: "Linh vật Rồng (Thìn)",
            bagua: "Tốn • Đông Nam",
            baguaDesc: "Quẻ Tốn tượng trưng cho Gió thuận & Giao thương hanh thông, phương vị Đông Nam.",
            baguaAdvice: "Khung giờ vượng khí nhất buổi sáng để khai trương, họp bàn, ký kết và đón tài lộc.",
        },
        {
            chi: "Tỵ",
            key: "ty_snake",
            short: "9-11",
            range: "09:00 – 11:00",
            icon: "snake.svg",
            animalName: "Linh vật Rắn (Tỵ)",
            bagua: "Tốn • Đông Nam",
            baguaDesc: "Quẻ Tốn tượng trưng cho Sự uyển chuyển & Tài lộc lan tỏa, phương vị Đông Nam.",
            baguaAdvice: "Trí tuệ minh mẫn, giao tiếp sắc sảo; rất hợp đàm phán, thuyết trình và chốt giao dịch.",
        },
        {
            chi: "Ngọ",
            key: "ngo",
            short: "11-13",
            range: "11:00 – 13:00",
            icon: "horse.svg",
            animalName: "Linh vật Ngựa (Ngọ)",
            bagua: "Ly • Chính Nam",
            baguaDesc: "Quẻ Ly tượng trưng cho Lửa sáng, Danh vọng & Nhiệt huyết, phương vị Chính Nam.",
            baguaAdvice:
                "Dương khí cực thịnh giữa trưa, hợp kết nối thân tình, nạp lại năng lượng và giữ tâm bình hòa.",
        },
        {
            chi: "Mùi",
            key: "mui",
            short: "13-15",
            range: "13:00 – 15:00",
            icon: "goat.svg",
            animalName: "Linh vật Dê (Mùi)",
            bagua: "Khôn • Tây Nam",
            baguaDesc: "Quẻ Khôn tượng trưng cho Đất mẹ bao dung & Sự nuôi dưỡng, phương vị Tây Nam.",
            baguaAdvice:
                "Khung giờ ổn định đầu giờ chiều để triển khai công việc nhóm, chăm sóc khách hàng và đối tác.",
        },
        {
            chi: "Thân",
            key: "than",
            short: "15-17",
            range: "15:00 – 17:00",
            icon: "monkey.svg",
            animalName: "Linh vật Khỉ (Thân)",
            bagua: "Khôn • Tây Nam",
            baguaDesc: "Quẻ Khôn kết hợp linh vật Khỉ nhạy bén, thuận lợi cho ứng biến, phương vị Tây Nam.",
            baguaAdvice: "Hiệu suất làm việc và xử lý số liệu cao, hợp hoàn tất các tác vụ quan trọng trong ngày.",
        },
        {
            chi: "Dậu",
            key: "dau",
            short: "17-19",
            range: "17:00 – 19:00",
            icon: "rooster.svg",
            animalName: "Linh vật Gà (Dậu)",
            bagua: "Đoài • Chính Tây",
            baguaDesc: "Quẻ Đoài tượng trưng cho Đầm nước, Niềm vui & Giao tiếp, phương vị Chính Tây.",
            baguaAdvice: "Thuận lợi cho việc tổng kết cuối ngày, gặp gỡ thân mật, tiệc mừng và gắn kết gia đình.",
        },
        {
            chi: "Tuất",
            key: "tuat",
            short: "19-21",
            range: "19:00 – 21:00",
            icon: "dog.svg",
            animalName: "Linh vật Chó (Tuất)",
            bagua: "Càn • Tây Bắc",
            baguaDesc: "Quẻ Càn tượng trưng cho Trời lớn, Uy quyền & Sự trung tín, phương vị Tây Bắc.",
            baguaAdvice: "Thích hợp học tập, đọc sách, hoạch định tầm nhìn dài hạn và sum họp bên người thân.",
        },
        {
            chi: "Hợi",
            key: "hoi",
            short: "21-23",
            range: "21:00 – 23:00",
            icon: "pig.svg",
            animalName: "Linh vật Hợi (Lợn)",
            bagua: "Càn • Tây Bắc",
            baguaDesc: "Quẻ Càn tượng trưng cho Sự viên mãn, sung túc & Nghỉ ngơi, phương vị Tây Bắc.",
            baguaAdvice: "Thời điểm thư giãn tâm trí, buông bỏ lo âu để chuẩn bị cho giấc ngủ sâu tái tạo sinh lực.",
        },
    ];

    const NAP_AM_30_INFO = [
        { name: "Hải Trung Kim", meaning: "Vàng dưới biển — Nội lực tiềm ẩn, sâu sắc và bền bỉ." },
        { name: "Lư Trung Hỏa", meaning: "Lửa trong lò — Nhiệt huyết được tôi luyện, ấm áp và kiên định." },
        { name: "Đại Lâm Mộc", meaning: "Gỗ rừng già — Vững chãi, che chở và giàu sức sống." },
        { name: "Lộ Bàng Thổ", meaning: "Đất ven đường — Bằng phẳng, gắn kết và thực tế." },
        { name: "Kiếm Phong Kim", meaning: "Vàng mũi kiếm — Sắc bén, quyết đoán và mạnh mẽ." },
        { name: "Sơn Đầu Hỏa", meaning: "Lửa đầu núi — Rực rỡ, lan tỏa và giàu cảm hứng." },
        { name: "Giản Hạ Thủy", meaning: "Nước dưới khe — Dòng chảy ngầm tĩnh lặng, tinh tế và linh hoạt." },
        { name: "Thành Đầu Thổ", meaning: "Đất tường thành — Bảo vệ vững chắc, kỷ luật và đáng tin cậy." },
        { name: "Bạch Lạp Kim", meaning: "Vàng chân đèn — Tinh khiết, đang trong quá trình rèn giũa thành tài." },
        { name: "Dương Liễu Mộc", meaning: "Gỗ cây dương liễu — Mềm mại, uyển chuyển và khéo léo ứng biến." },
        { name: "Tuyền Trung Thủy", meaning: "Nước trong suối — Nguồn nước mát lành, trí tuệ và dồi dào." },
        { name: "Ốc Thượng Thổ", meaning: "Đất ngói lợp nhà — Che chở, ổn định và giữ gìn gia đạo." },
        { name: "Tích Lịch Hỏa", meaning: "Lửa sấm sét — Nguồn năng lượng bùng nổ, quyết liệt và đột phá." },
        { name: "Tùng Bách Mộc", meaning: "Gỗ tùng bách — Bất khuất trước gió sương, trường thọ và chính trực." },
        { name: "Trường Lưu Thủy", meaning: "Nước chảy dài — Kiên trì, vươn xa và không ngừng vận động." },
        { name: "Sa Trung Kim", meaning: "Vàng trong cát — Quý giá, cần sự đãi lọc để tỏa sáng." },
        { name: "Sơn Hạ Hỏa", meaning: "Lửa chân núi — Ấm áp, gần gũi và nuôi dưỡng thực chất." },
        { name: "Bình Địa Mộc", meaning: "Cây đất bằng — Ôn hòa, phát triển thuận lợi và dễ gần." },
        { name: "Bích Thượng Thổ", meaning: "Đất vách tường — Điểm tựa an toàn, tỉ mỉ và chu đáo." },
        { name: "Kim Bạch Kim", meaning: "Vàng pha bạc — Sang trọng, tinh tế và sắc sảo." },
        { name: "Phú Đăng Hỏa", meaning: "Lửa đèn lớn — Soi sáng trí tuệ, ấm cúng và dẫn đường." },
        { name: "Thiên Hà Thủy", meaning: "Nước mưa trên trời — Thanh khiết, rộng lớn và nuôi dưỡng vạn vật." },
        { name: "Đại Trạch Thổ", meaning: "Đất đầm lớn — Phì nhiêu, bao dung và giàu tiềm năng." },
        { name: "Thoa Xuyến Kim", meaning: "Vàng trang sức — Quý phái, thẩm mỹ cao và được trân trọng." },
        { name: "Tang Đố Mộc", meaning: "Gỗ cây dâu — Hữu ích, bền bỉ và mang lại giá trị thiết thực." },
        { name: "Đại Khê Thủy", meaning: "Nước khe lớn — Mạnh mẽ, khoáng đạt và giàu năng lượng." },
        { name: "Sa Trung Thổ", meaning: "Đất pha cát — Linh hoạt, dễ thích nghi với mọi hoàn cảnh." },
        { name: "Thiên Thượng Hỏa", meaning: "Lửa trên trời (Mặt trời) — Quang minh, chính đại và tràn đầy sinh lực." },
        { name: "Thạch Lựu Mộc", meaning: "Gỗ cây thạch lựu — Dẻo dai, kiên cường và kết trái ngọt lành." },
        { name: "Đại Hải Thủy", meaning: "Nước biển lớn — Bao la, hùng vĩ và dung nạp trăm sông." },
    ];

    // 24 Tiết Khí kèm thuộc tính animGroup ("wind" | "rain" | "sun" | "thunder" | "sprout" | "snow")
    const SOLAR_TERMS_24 = [
        {
            name: "Tiểu Hàn",
            icon: "term-winter-minor-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            advice: "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
            m1: 1,
            d1: 5,
            m2: 1,
            d2: 19,
        },
        {
            name: "Đại Hàn",
            icon: "term-winter-major-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Rét cực điểm — Tiết khí cuối cùng của năm âm lịch, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            advice: "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
            m1: 1,
            d1: 20,
            m2: 2,
            d2: 3,
        },
        {
            name: "Lập Xuân",
            icon: "term-spring.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            advice: "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
            m1: 2,
            d1: 4,
            m2: 2,
            d2: 18,
        },
        {
            name: "Vũ Thủy",
            icon: "term-rain.svg",
            animGroup: "rain",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Mưa xuân — Hơi ẩm tăng dần, những cơn mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            advice: "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
            m1: 2,
            d1: 19,
            m2: 3,
            d2: 4,
        },
        {
            name: "Kinh Trập",
            icon: "term-thunder.svg",
            animGroup: "thunder",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            advice: "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
            m1: 3,
            d1: 5,
            m2: 3,
            d2: 20,
        },
        {
            name: "Xuân Phân",
            icon: "term-spring-equinox.svg",
            animGroup: "snow",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa, tiết trời ôn ấm.",
            advice: "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
            m1: 3,
            d1: 21,
            m2: 4,
            d2: 4,
        },
        {
            name: "Thanh Minh",
            icon: "term-spring-clear.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning:
                "Trời trong sáng — Khí trời quang đãng, mát mẻ, gắn liền với truyền thống tảo mộ, hướng về cội nguồn.",
            advice: "Hợp đi tảo mộ, tri ân tổ tiên, du xuân ngoài trời và khởi sự việc thiện lành.",
            m1: 4,
            d1: 5,
            m2: 4,
            d2: 19,
        },
        {
            name: "Cốc Vũ",
            icon: "term-grain-rain.svg",
            animGroup: "rain",
            season: "Cuối Xuân • Hành Mộc",
            meaning: "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu và cây trồng phát triển vượt bậc.",
            advice: "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
            m1: 4,
            d1: 20,
            m2: 5,
            d2: 4,
        },
        {
            name: "Lập Hạ",
            icon: "term-summer-sun.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Bắt đầu mùa hạ — Nắng vàng rực rỡ, nhiệt độ tăng cao, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            advice: "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
            m1: 5,
            d1: 5,
            m2: 5,
            d2: 20,
        },
        {
            name: "Tiểu Mãn",
            icon: "term-grain.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy, báo hiệu mùa màng sắp thu hoạch.",
            advice: "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
            m1: 5,
            d1: 21,
            m2: 6,
            d2: 5,
        },
        {
            name: "Mang Chủng",
            icon: "term-grain-ear.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            advice: "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
            m1: 6,
            d1: 6,
            m2: 6,
            d2: 20,
        },
        {
            name: "Hạ Chí",
            icon: "term-summer-solstice.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            advice: "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
            m1: 6,
            d1: 21,
            m2: 7,
            d2: 6,
        },
        {
            name: "Tiểu Thử",
            icon: "term-summer-minor-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm theo những cơn mưa dông mùa hạ.",
            advice: "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
            m1: 7,
            d1: 7,
            m2: 7,
            d2: 22,
        },
        {
            name: "Đại Thử",
            icon: "term-summer-major-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, năng lượng Hỏa vượng.",
            advice: "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
            m1: 7,
            d1: 23,
            m2: 8,
            d2: 6,
        },
        {
            name: "Lập Thu",
            icon: "term-autumn-wind.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            advice: "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
            m1: 8,
            d1: 7,
            m2: 8,
            d2: 22,
        },
        {
            name: "Xử Thử",
            icon: "term-autumn-cool.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Dứt nắng nóng (Mưa ngâu) — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            advice: "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
            m1: 8,
            d1: 23,
            m2: 9,
            d2: 7,
        },
        {
            name: "Bạch Lộ",
            icon: "term-dew.svg",
            animGroup: "rain",
            season: "Mùa Thu • Hành Kim",
            meaning: "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành những giọt sương trắng trên lá.",
            advice: "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
            m1: 9,
            d1: 8,
            m2: 9,
            d2: 22,
        },
        {
            name: "Thu Phân",
            icon: "term-autumn-day-night.svg",
            animGroup: "snow",
            season: "Mùa Thu • Hành Kim",
            meaning: "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo nhất trong năm.",
            advice: "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
            m1: 9,
            d1: 23,
            m2: 10,
            d2: 7,
        },
        {
            name: "Hàn Lộ",
            icon: "term-cold-dew.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày và lạnh buốt trên cây cỏ.",
            advice: "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
            m1: 10,
            d1: 8,
            m2: 10,
            d2: 22,
        },
        {
            name: "Sương Giáng",
            icon: "term-frost.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi bước sang mùa đông.",
            advice: "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
            m1: 10,
            d1: 23,
            m2: 11,
            d2: 6,
        },
        {
            name: "Lập Đông",
            icon: "term-winter-snow.svg",
            animGroup: "wind",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            advice: "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
            m1: 11,
            d1: 7,
            m2: 11,
            d2: 21,
        },
        {
            name: "Tiểu Tuyết",
            icon: "term-winter-minor-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            advice: "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
            m1: 11,
            d1: 22,
            m2: 12,
            d2: 6,
        },
        {
            name: "Đại Tuyết",
            icon: "term-winter-major-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            advice: "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
            m1: 12,
            d1: 7,
            m2: 12,
            d2: 21,
        },
        {
            name: "Đông Chí",
            icon: "term-winter-solstice.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning:
                "Giữa đông — Ngày ngắn nhất và đêm dài nhất trong năm; từ sau Đông Chí dương khí bắt đầu hồi sinh.",
            advice: "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
            m1: 12,
            d1: 22,
            m2: 1,
            d2: 4,
        },
    ];

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${title}</strong>
            <span class="bento-tooltip__desc">${desc}</span>
            <span class="bento-tooltip__tag">${tagLabel} &#8594;</span>
        </span>
    `;

    const buildWuXingSvgHtml = (activeElementsSet, hourElementKey, isLarge = false) => {
        const cls = (elKey) => {
            const state = activeElementsSet.has(elKey) ? "is-active" : "is-dimmed";
            const hourCls = elKey === hourElementKey ? "is-hour-element" : "";
            return `${state} ${hourCls}`.trim();
        };

        return `
            <svg class="wuxing-mini ${isLarge ? "wuxing-mini--lg" : ""}" viewBox="0 0 120 120" role="img" aria-label="Biểu đồ Bát Tự Ngũ Hành">
                <circle class="wuxing-mini__cycle" cx="60" cy="60" r="39" />
                <polygon class="wuxing-mini__star" points="60,21 83,91 23,48 97,48 37,91" />
                <g class="wuxing-mini__node wuxing-mini__node--fire ${cls("fire")}">
                    <circle cx="60" cy="21" r="15.5" /><text x="60" y="21">Hỏa</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--earth ${cls("earth")}">
                    <circle cx="97" cy="48" r="15.5" /><text x="97" y="48">Thổ</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--metal ${cls("metal")}">
                    <circle cx="83" cy="91" r="15.5" /><text x="83" y="91">Kim</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--water ${cls("water")}">
                    <circle cx="37" cy="91" r="15.5" /><text x="37" y="91">Thủy</text>
                </g>
                <g class="wuxing-mini__node wuxing-mini__node--wood ${cls("wood")}">
                    <circle cx="23" cy="48" r="15.5" /><text x="23" y="48">Mộc</text>
                </g>
            </svg>
        `;
    };

    const getSolarTermRangeInfo = (dd, mm, yy) => {
        const code = mm * 100 + dd;
        for (const t of SOLAR_TERMS_24) {
            const c1 = t.m1 * 100 + t.d1;
            const c2 = t.m2 * 100 + t.d2;
            if (c1 <= c2) {
                if (code >= c1 && code <= c2) {
                    return {
                        ...t,
                        start: `${pad(t.d1)}/${pad(t.m1)}/${yy}`,
                        end: `${pad(t.d2)}/${pad(t.m2)}/${yy}`,
                    };
                }
            } else if (code >= c1 || code <= c2) {
                const startYear = mm === 1 ? yy - 1 : yy;
                const endYear = mm === 12 ? yy + 1 : yy;
                return {
                    ...t,
                    start: `${pad(t.d1)}/${pad(t.m1)}/${startYear}`,
                    end: `${pad(t.d2)}/${pad(t.m2)}/${endYear}`,
                };
            }
        }
        return {
            ...SOLAR_TERMS_24[20],
            start: `07/11/${yy}`,
            end: `21/11/${yy}`,
        };
    };

    const closeDayTermModal = () => {
        const modal = document.getElementById("day-term-modal");
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    const openDayTermModal = (colType, hourIdx, seoHref, extraKey = "") => {
        const modal = document.getElementById("day-term-modal");
        if (!modal) return;

        const catEl = document.getElementById("day-term-modal-category");
        const titleEl = document.getElementById("day-term-modal-title");
        const visualEl = document.getElementById("day-term-modal-visual");
        const pillsEl = document.getElementById("day-term-modal-pills");
        const descEl = document.getElementById("day-term-modal-desc");
        const adviceEl = document.getElementById("day-term-modal-advice");
        const seoLinkEl = document.getElementById("day-term-modal-seo-link");
        const seoLabelEl = document.getElementById("day-term-modal-seo-label");

        visualEl.classList.remove("is-zodiac-filtered");

        if (colType === "direction" && currentDayContext) {
            const deity = DIRECTION_DEITIES[extraKey] || DIRECTION_DEITIES.hy;
            const dirVal = currentDayContext.directions[extraKey] || "Đông Nam";
            catEl.textContent = "Hướng Xuất Hành Theo Thiên Can";
            titleEl.textContent = `${deity.name} • Hướng ${dirVal}`;
            visualEl.classList.add("is-zodiac-filtered");
            visualEl.innerHTML = `
                <img src="${deity.icon}" alt="" />
                <strong>Hướng ${dirVal}</strong>
            `;
            pillsEl.innerHTML = `
                <span class="day-term-modal__pill day-term-modal__pill--highlight">${deity.status}</span>
                <span class="day-term-modal__pill">Ngày: ${currentDayContext.dayCanChi}</span>
                <span class="day-term-modal__pill">Phương vị: ${dirVal}</span>
            `;
            descEl.textContent = deity.desc;
            adviceEl.textContent = `${deity.advice} (Trong ngày ${currentDayContext.dayCanChi} - ${currentDayContext.dayNapAm}, hướng ${deity.name} nằm tại phương ${dirVal}).`;
            seoLabelEl.textContent = `Tra cứu Hướng Xuất Hành & Cát Thần`;
        } else if (colType === "solarterm" && currentDayContext) {
            const term = currentDayContext.termRange;
            catEl.textContent = "Nhị Thập Tứ Tiết Khí";
            titleEl.textContent = `Tiết ${term.name}`;
            visualEl.classList.add("is-zodiac-filtered");
            visualEl.innerHTML = `
                <img src="./assets/icons/weather/${term.icon}" alt="" />
                <strong>${term.season}</strong>
            `;
            pillsEl.innerHTML = `
                <span class="day-term-modal__pill day-term-modal__pill--highlight">${term.season}</span>
                <span class="day-term-modal__pill">Bắt đầu: ${term.start}</span>
                <span class="day-term-modal__pill">Kết thúc: ${term.end}</span>
            `;
            descEl.textContent = `Tiết ${term.name}: ${term.meaning}`;
            adviceEl.textContent = term.advice;
            seoLabelEl.textContent = `Xem bảng 24 Tiết Khí trong năm`;
        } else {
            const rowData = currentDayHoursData[hourIdx];
            if (!rowData) return;

            const daoImgPath = rowData.isHoangDao
                ? "./assets/icons/fengshui/hoang-dao.svg"
                : "./assets/icons/fengshui/hac-dao.svg";

            if (colType === "time") {
                catEl.textContent = "Canh Giờ Âm Lịch";
                titleEl.textContent = `Giờ ${rowData.hCanChi} (${rowData.h.range})`;
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.innerHTML = `
                    <img src="./assets/icons/zodiac/${rowData.h.icon}" alt="" />
                    <strong>${rowData.h.animalName}</strong>
                `;
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">
                        <img src="${daoImgPath}" alt="" />
                        <span>${rowData.isHoangDao ? "Giờ Hoàng Đạo (Tốt)" : "Giờ Hắc Đạo (Xấu)"}</span>
                    </span>
                    <span class="day-term-modal__pill">Hợp mệnh: ${rowData.harmonyObj.good}</span>
                    <span class="day-term-modal__pill">Kỵ mệnh: ${rowData.harmonyObj.bad}</span>
                `;
                descEl.textContent = `Canh giờ ${rowData.hCanChi} bắt đầu từ ${rowData.h.range}. Trong ngày ${rowData.dayCanChi}, đây là khung giờ ${rowData.isHoangDao ? "Hoàng Đạo (Cát thần bảo hộ, thuận lợi cho việc quan trọng)" : "Hắc Đạo (Nên thận trọng khi khởi sự việc lớn)"}.`;
                adviceEl.textContent = `${rowData.h.baguaAdvice} • ${rowData.harmonyObj.note}`;
                seoLabelEl.textContent = "Xem trên Đồng hồ 12 Canh Giờ";
            } else if (colType === "napam") {
                catEl.textContent = "Nạp Âm Lục Thập Hoa Giáp";
                titleEl.textContent = rowData.hNapAm;
                visualEl.innerHTML = `
                    <img src="./assets/icons/${rowData.elemIcon}" alt="" />
                    <strong>${rowData.elemShort}</strong>
                `;
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${rowData.elemShort}</span>
                    <span class="day-term-modal__pill">Hợp mệnh: ${rowData.harmonyObj.good}</span>
                    <span class="day-term-modal__pill">Kỵ mệnh: ${rowData.harmonyObj.bad}</span>
                `;
                descEl.textContent = rowData.napAmObj.meaning;
                adviceEl.textContent = `Giờ ${rowData.hCanChi} mang nạp âm ${rowData.hNapAm} (${rowData.elemShort}). ${rowData.harmonyObj.note}`;
                seoLabelEl.textContent = `Tìm hiểu chuyên sâu về ${rowData.hNapAm}`;
            } else if (colType === "lucdieu") {
                catEl.textContent = "Khổng Minh Lục Diệu";
                titleEl.textContent = `Sao ${rowData.starObj.name} • Giờ ${rowData.hCanChi}`;
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.innerHTML = `
                    <img src="${rowData.starObj.icon}" alt="" />
                    <strong>Giờ ${rowData.h.chi} (${rowData.h.short}h)</strong>
                `;
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${rowData.starObj.isGood ? "Cát Tinh (Tốt)" : "Hung Tinh (Xấu)"}</span>
                    <span class="day-term-modal__pill">Hợp mệnh: ${rowData.harmonyObj.good}</span>
                    <span class="day-term-modal__pill">Lưu ý mệnh: ${rowData.harmonyObj.bad}</span>
                `;
                descEl.textContent = rowData.starObj.desc;
                adviceEl.textContent = `${rowData.starObj.advice} • Ngũ hành giờ thuộc ${rowData.elemShort}: Rất tốt cho người mệnh ${rowData.harmonyObj.good}, người mệnh ${rowData.harmonyObj.bad} nên lưu ý.`;
                seoLabelEl.textContent = `Tra cứu thuật Khổng Minh Lục Diệu`;
            } else if (colType === "wuxing") {
                catEl.textContent = "Bát Tự Ngũ Hành Tứ Trụ";
                titleEl.textContent = `Ngũ Hành Giờ ${rowData.hCanChi}`;
                visualEl.innerHTML = buildWuXingSvgHtml(rowData.activeElementsForHour, rowData.hourElementKey, true);
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Hội tụ (Sáng): ${rowData.activeNames}</span>
                    <span class="day-term-modal__pill">Đang khuyết (Chìm): ${rowData.missingNames}</span>
                `;
                descEl.textContent = `Tứ Trụ tại thời điểm này gồm: Năm ${rowData.yearCanChi} • Tháng ${rowData.monthCanChi} • Ngày ${rowData.dayCanChi} • Giờ ${rowData.hCanChi}. Các đỉnh sáng trên biểu đồ là các hành xuất hiện trong Thiên Can của 4 trụ.`;
                adviceEl.textContent =
                    rowData.missingNames === "Không khuyết"
                        ? "Khung giờ này hội tụ đầy đủ Ngũ Hành cân bằng, rất tốt cho các hoạt động tổng hợp."
                        : `Khung giờ này đang khuyết hành ${rowData.missingNames}. Người có Dụng Thần hoặc bản mệnh hợp với ${rowData.harmonyObj.good} sẽ rất vượng khí khi hành sự vào giờ này.`;
                seoLabelEl.textContent = "Lập Lá Số Bát Tự Chuyên Sâu";
            } else {
                catEl.textContent = "Phương Vị Bát Quái & Linh Vật";
                titleEl.textContent = `Quẻ ${rowData.baguaName} • Hướng ${rowData.baguaDir}`;
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.innerHTML = `
                    <img src="./assets/icons/zodiac/${rowData.h.icon}" alt="" />
                    <strong>${rowData.h.animalName}</strong>
                `;
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Quẻ ${rowData.baguaName}</span>
                    <span class="day-term-modal__pill">Phương vị: ${rowData.baguaDir}</span>
                    <span class="day-term-modal__pill">Hợp mệnh: ${rowData.harmonyObj.good}</span>
                `;
                descEl.textContent = rowData.h.baguaDesc;
                adviceEl.textContent = `${rowData.h.baguaAdvice} (${rowData.harmonyObj.note})`;
                seoLabelEl.textContent = `Tra cứu Bát Quái & 12 Linh Vật`;
            }
        }

        if (seoLinkEl) seoLinkEl.href = seoHref || "./utilities.html";
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    };

    const computeSunTimes4Regions = (dd, mm, yy) => {
        const startOfYear = new Date(yy, 0, 0);
        const current = new Date(yy, mm - 1, dd);
        const dayOfYear = Math.floor((current - startOfYear) / 86400000);
        const seasonalWave = Math.sin(((dayOfYear - 80) / 365) * 2 * Math.PI);

        const regions = [
            {
                region: "Bắc",
                place: "Hà Nội - Hải Phòng (Duyên hải Bắc Bộ)",
                baseRiseMin: 350,
                baseSetMin: 1055,
                amp: 24,
            },
            {
                region: "Trung",
                place: "Đà Nẵng - Huế (Bắc & Nam Trung Bộ)",
                baseRiseMin: 344,
                baseSetMin: 1054,
                amp: 16,
            },
            { region: "Nam", place: "TP. Hồ Chí Minh (Đông Nam Bộ)", baseRiseMin: 345, baseSetMin: 1062, amp: 11 },
            { region: "ĐBSCL", place: "Cần Thơ - Cà Mau (Tây Nam Bộ)", baseRiseMin: 349, baseSetMin: 1067, amp: 10 },
        ];

        const formatMins = (totalMins) => {
            const h = Math.floor(totalMins / 60);
            const m = Math.round(totalMins % 60);
            return `${pad(h)}:${pad(m)}:20`;
        };

        const rows = regions.map((r) => {
            const rise = Math.round(r.baseRiseMin - seasonalWave * r.amp);
            const set = Math.round(r.baseSetMin + seasonalWave * r.amp);
            return {
                region: r.region,
                place: r.place,
                riseStr: formatMins(rise),
                setStr: formatMins(set),
                dayLengthMins: set - rise,
            };
        });

        const avgLen = Math.round(rows.reduce((acc, r) => acc + r.dayLengthMins, 0) / rows.length);
        return {
            dayLengthLabel: `${Math.floor(avgLen / 60)} giờ ${pad(avgLen % 60)} phút`,
            rows,
        };
    };

    const fetchMonthHistoryData = async (monthNum) => {
        const m = Number(monthNum) || 11;
        if (monthApiCache.has(m)) return monthApiCache.get(m);

        for (const path of [`./api/thang-${m}.json`, `./api/thang-${pad(m)}.json`]) {
            try {
                const res = await fetch(path);
                if (res.ok) {
                    const data = await res.json();
                    const normalized = Array.isArray(data) ? data : data?.data || data?.events || [];
                    monthApiCache.set(m, normalized);
                    return normalized;
                }
            } catch (err) {
                // Thử đường dẫn tiếp theo
            }
        }
        monthApiCache.set(m, []);
        return [];
    };

    const buildDetailUrlFromItem = (item, monthNum) => {
        if (!item) return "./detail.html";
        const rawSlug = item.image_slug || item.slug || "";
        const cleanFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
        const typeFolder = String(item.category_id || item.loai || "")
            .toLowerCase()
            .includes("event")
            ? "events"
            : "figures";
        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanFolder,
            slug: rawSlug,
            month: String(monthNum),
        });
        return `./detail.html?${params.toString()}`;
    };

    const setCoverImageWithFallback = (imgEl, monthNum, imageSlug, altText) => {
        if (!imgEl) return;
        if (altText) imgEl.alt = altText;
        if (!imageSlug) {
            imgEl.onerror = null;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }
        const cleanSlug = imageSlug
            .split("/")
            .pop()
            .trim()
            .replace(/\.(jpg|jpeg|png|webp)$/i, "");
        const basePath = `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}`;
        imgEl.onerror = () => {
            imgEl.onerror = () => {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
            };
            imgEl.src = `${basePath}.webp`;
        };
        imgEl.src = `${basePath}.jpg`;
    };

    const renderHistoryItemToBloc = (item, monthNum, solarDay) => {
        const imgEl = document.getElementById("detail-history-img");
        const mediaLinkEl = document.getElementById("detail-history-link");
        const captionLinkEl = document.getElementById("detail-history-caption");
        const captionTextEl = document.getElementById("detail-history-caption-text");
        const quoteTextEl = document.getElementById("detail-quote-text");
        const quoteAuthorEl = document.getElementById("detail-quote-author");

        const paddedDay = pad(solarDay);
        const paddedMonth = pad(monthNum);

        if (!item) {
            if (imgEl) {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
            }
            if (captionTextEl) {
                captionTextEl.textContent = `Sự kiện & Nhân vật lịch sử ngày ${paddedDay}/${paddedMonth}`;
            }
            if (mediaLinkEl) mediaLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            if (captionLinkEl) captionLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            return;
        }

        const occasionText = item.hien_thi_nhan_dip || item.ten || `Sự kiện lịch sử ngày ${paddedDay}/${paddedMonth}`;
        const detailHref = buildDetailUrlFromItem(item, monthNum);
        setCoverImageWithFallback(imgEl, monthNum, item.image_slug || item.slug, occasionText);

        if (captionTextEl) captionTextEl.textContent = occasionText;
        if (mediaLinkEl) mediaLinkEl.href = detailHref;
        if (captionLinkEl) captionLinkEl.href = detailHref;
        if (quoteTextEl) {
            const raw = (item.quote || item.danh_ngon || "").trim();
            quoteTextEl.textContent = raw ? (raw.startsWith('"') ? raw : `"${raw}"`) : `"${occasionText}"`;
        }
        if (quoteAuthorEl) {
            quoteAuthorEl.textContent = `- ${item.ten || item.tac_gia || "Lịch sử Việt Nam"} -`;
        }
    };

    const updateHistoryForDay = async (solarDay, monthNum) => {
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const sameDayLabel = document.getElementById("label-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const intlLabel = document.getElementById("label-intl-events");

        const paddedDay = pad(solarDay);
        const paddedMonth = pad(monthNum);
        const targetDatePadded = `${paddedDay}/${paddedMonth}`;
        const targetDateShort = `${Number(solarDay)}/${Number(monthNum)}`;
        const targetSlugDate = `-${paddedDay}-${paddedMonth}-`;

        const allMonthItems = await fetchMonthHistoryData(monthNum);

        const matchedItems = allMonthItems.filter((entry) => {
            const displayDate = String(entry.ngay_hien_thi || entry.ngay_duong || entry.date || "").trim();
            const occasionStr = String(entry.hien_thi_nhan_dip || "");
            const slugStr = String(entry.image_slug || "");

            return (
                displayDate.startsWith(targetDatePadded) ||
                displayDate.startsWith(targetDateShort) ||
                displayDate === String(solarDay) ||
                Number(entry.day) === Number(solarDay) ||
                occasionStr.includes(`(${targetDatePadded}`) ||
                slugStr.includes(targetSlugDate)
            );
        });

        activeDayIntlEvents = matchedItems.filter((entry) => {
            const scope = String(entry.pham_vi || entry.scope || entry.category_id || "").toLowerCase();
            return Boolean(entry.is_international) || scope.includes("quoc-te") || scope.includes("international");
        });
        activeDayVnEvents = matchedItems.filter((entry) => !activeDayIntlEvents.includes(entry));
        currentVnEventIndex = 0;
        currentIntlEventIndex = 0;

        if (sameDayBtn) {
            if (activeDayVnEvents.length > 1) {
                sameDayBtn.hidden = false;
                sameDayBtn.classList.add("is-active");
                if (sameDayLabel) sameDayLabel.textContent = `Sự kiện cùng ngày (${activeDayVnEvents.length})`;
            } else {
                sameDayBtn.hidden = true;
                sameDayBtn.classList.remove("is-active");
            }
        }

        if (intlBtn) {
            if (activeDayIntlEvents.length > 0) {
                intlBtn.hidden = false;
                intlBtn.classList.remove("is-active");
                if (intlLabel) intlLabel.textContent = `Sự kiện quốc tế (${activeDayIntlEvents.length})`;
            } else {
                intlBtn.hidden = true;
                intlBtn.classList.remove("is-active");
            }
        }

        renderHistoryItemToBloc(activeDayVnEvents[0] || activeDayIntlEvents[0] || null, monthNum, solarDay);
    };

    const applyHourRowsFilter = () => {
        document.querySelectorAll(".day-hour-row").forEach((row) => {
            const fortune = row.dataset.hourFortune || "normal";
            const isDimmed = activeHourFilter !== "all" && activeHourFilter !== fortune;
            row.classList.toggle("is-dimmed", isDimmed);
        });
    };

    const renderDayPage = (dateObj) => {
        if (!window.LunarEngine) return;

        viewingDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
        const sDay = viewingDate.getDate();
        const sMonth = viewingDate.getMonth() + 1;
        const sYear = viewingDate.getFullYear();
        const isoDateStr = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        const yearStemIdx = (info.lunarYear + 6) % 10;
        const monthStemIdx = (yearStemIdx * 2 + info.lunarMonth + 1) % 10;
        const dayStemIdx = (info.jd + 9) % 10;
        const ratHourStemIdx = ((dayStemIdx % 5) * 2) % 10;

        const toolbarHeading = document.getElementById("day-toolbar-heading");
        if (toolbarHeading) toolbarHeading.textContent = fullViDateFormatter.format(viewingDate);

        // 1. CỘT TRÁI (Tờ Lịch Bloc, Giờ Hoàng/Hắc Đạo, Trực/Sao & Việc nên làm động theo Trực)
        document.getElementById("detail-solar-year").textContent = String(sYear);
        document.getElementById("detail-solar-month-vn").textContent = info.solarMonthVnLabel;
        document.getElementById("detail-solar-month-en").textContent = info.solarMonthEnLabel;
        document.getElementById("detail-solar-day").textContent = String(sDay);
        document.getElementById("detail-lunar-year").textContent = `NĂM ${info.yearCanChi.toUpperCase()}`;
        document.getElementById("detail-weekday").textContent = info.bilingualWeekday;

        const statusEl = document.getElementById("detail-day-status");
        if (statusEl) {
            statusEl.textContent = info.badgeText
                ? `Ngày ${info.badgeText}`
                : info.fortuneStatus === "good"
                  ? "Ngày Hoàng Đạo"
                  : info.fortuneStatus === "bad"
                    ? "Ngày Hắc Đạo"
                    : "Ngày bình thường";
        }

        document.getElementById("detail-lunar-day").textContent = String(info.lunarDay);
        document.getElementById("detail-lunar-month").textContent = info.lunarMonthFullLabel;
        document.getElementById("detail-canchi-month").textContent = `Tháng ${info.monthCanChi}`;
        document.getElementById("detail-canchi-day").textContent = `Ngày ${info.dayCanChi}`;
        document.getElementById("detail-canchi-hour").textContent = `Giờ ${info.ratHourCanChi}`;
        document.getElementById("detail-element").textContent = info.dayNapAm;
        document.getElementById("detail-solar-term").textContent = info.solarTerm;
        document.getElementById("detail-truc-name").textContent = info.trucObj.name;

        document.getElementById("detail-good-hours").textContent = info.goodHoursStr;
        document.getElementById("detail-bad-hours").textContent = info.badHoursStr;
        document.getElementById("detail-truc-title").textContent = info.trucObj.name;
        document.getElementById("detail-truc-desc").textContent = info.trucObj.desc;
        document.getElementById("detail-age-good").textContent = info.ageHarmony.good;
        document.getElementById("detail-age-bad").textContent = info.ageHarmony.bad;

        const actionSet = TRUC_ACTIONS_MAP[info.trucObj.name] || TRUC_ACTIONS_MAP["Bế"];
        const doListEl = document.getElementById("detail-do-list");
        const dontListEl = document.getElementById("detail-dont-list");
        if (doListEl) {
            doListEl.innerHTML = actionSet.doList
                .map((item) => `<li class="fengshui-actions__chip">${item}</li>`)
                .join("");
        }
        if (dontListEl) {
            dontListEl.innerHTML = actionSet.dontList
                .map((item) => `<li class="fengshui-actions__chip">${item}</li>`)
                .join("");
        }

        updateHistoryForDay(sDay, sMonth);

        // 2. CHUẨN BỊ DỮ LIỆU NGỮ CẢNH NGÀY & 12 CANH GIỜ
        const sexagenaryIdx = (((6 * dayStemIdx - 5 * info.dayChiIdx) % 60) + 60) % 60;
        const hyDir = HY_THAN_BY_STEM[dayStemIdx] || "Tây Bắc";
        const taiDir = TAI_THAN_BY_STEM[dayStemIdx] || "Đông Nam";
        const hacDir = HAC_THAN_DIRECTIONS[Math.floor(sexagenaryIdx / 7) % 8] || "Chính Nam";
        const termRange = getSolarTermRangeInfo(sDay, sMonth, sYear);
        const dayLucDieuIdx = (info.lunarMonth + info.lunarDay - 2) % 6;
        const dayLucDieuObj = LUC_DIEU_6[dayLucDieuIdx] || LUC_DIEU_6[0];

        currentDayContext = {
            dayCanChi: info.dayCanChi,
            dayNapAm: info.dayNapAm,
            directions: { hy: hyDir, tai: taiDir, hac: hacDir },
            termRange,
        };

        const goodHourSet = new Set(info.goodHoursStr.split(",").map((s) => s.trim().split(" ")[0]));
        const baseThreeElements = [
            STEM_TO_ELEMENT[yearStemIdx],
            STEM_TO_ELEMENT[monthStemIdx],
            STEM_TO_ELEMENT[dayStemIdx],
        ];
        const allFiveKeys = ["fire", "earth", "metal", "water", "wood"];

        currentDayHoursData = HOUR_LABELS_12.map((h, hIdx) => {
            const hStemIdx = (ratHourStemIdx + hIdx) % 10;
            const hStemName = window.LunarEngine.THIEN_CAN[hStemIdx];
            const hCanChi = `${hStemName} ${h.chi}`;
            const hSexagenary = (((6 * hStemIdx - 5 * hIdx) % 60) + 60) % 60;
            const napAmObj = NAP_AM_30_INFO[Math.floor(hSexagenary / 2)] || NAP_AM_30_INFO[6];
            const hNapAm = napAmObj.name;

            let elemIcon = "earth.svg";
            let elemShort = "Hành Thổ";
            let napAmElementKey = "earth";
            if (hNapAm.endsWith("Kim")) {
                elemIcon = "metal.svg";
                elemShort = "Hành Kim";
                napAmElementKey = "metal";
            } else if (hNapAm.endsWith("Mộc")) {
                elemIcon = "wood.svg";
                elemShort = "Hành Mộc";
                napAmElementKey = "wood";
            } else if (hNapAm.endsWith("Thủy")) {
                elemIcon = "water.svg";
                elemShort = "Hành Thủy";
                napAmElementKey = "water";
            } else if (hNapAm.endsWith("Hỏa")) {
                elemIcon = "fire.svg";
                elemShort = "Hành Hỏa";
                napAmElementKey = "fire";
            }

            const harmonyObj = ELEMENT_HARMONY_MAP[napAmElementKey] || ELEMENT_HARMONY_MAP.earth;
            const starObj = LUC_DIEU_6[(dayLucDieuIdx + hIdx) % 6];
            const isHoangDao = goodHourSet.has(h.chi);
            const fortuneKey = isHoangDao ? "good" : "bad";

            const hourElementKey = STEM_TO_ELEMENT[hStemIdx];
            const activeElementsForHour = new Set([...baseThreeElements, hourElementKey]);

            const activeNames = allFiveKeys
                .filter((k) => activeElementsForHour.has(k))
                .map((k) => ELEMENT_VN_NAME[k])
                .join(", ");
            const missingNames =
                allFiveKeys
                    .filter((k) => !activeElementsForHour.has(k))
                    .map((k) => ELEMENT_VN_NAME[k])
                    .join(", ") || "Không khuyết";

            const baguaParts = h.bagua.split("•");
            const baguaName = baguaParts[0].trim();
            const baguaDir = baguaParts[1].trim();

            return {
                h,
                hIdx,
                hStemName,
                hCanChi,
                napAmObj,
                hNapAm,
                elemIcon,
                elemShort,
                napAmElementKey,
                harmonyObj,
                starObj,
                isHoangDao,
                fortuneKey,
                hourElementKey,
                activeElementsForHour,
                activeNames,
                missingNames,
                baguaName,
                baguaDir,
                yearCanChi: info.yearCanChi,
                monthCanChi: info.monthCanChi,
                dayCanChi: info.dayCanChi,
                dayNapAm: info.dayNapAm,
            };
        });

        // 3. CỘT PHẢI — KHỐI 1: HƯỚNG XUẤT HÀNH
        const dirGridEl = document.getElementById("day-directions-grid");
        if (dirGridEl) {
            const dirItems = [
                { code: "hy", mod: "hy", dirVal: hyDir },
                { code: "tai", mod: "tai", dirVal: taiDir },
                { code: "hac", mod: "hac", dirVal: hacDir },
            ];

            dirGridEl.innerHTML = dirItems
                .map(({ code, mod, dirVal }) => {
                    const d = DIRECTION_DEITIES[code];
                    return `
                        <a
                            href="./utilities.html?direction=${d.key}"
                            class="day-dir-box day-dir-box--${mod} has-bento-tooltip"
                            data-col-modal="direction"
                            data-extra-key="${code}"
                        >
                            <span class="day-dir-box__card-bg" aria-hidden="true">
                                <img src="${d.icon}" alt="" class="day-dir-box__watermark" />
                            </span>

                            <div class="day-dir-box__top">
                                <span class="day-dir-box__icon-wrap">
                                    <img src="${d.icon}" alt="" aria-hidden="true" />
                                </span>
                                <span class="day-dir-box__label">${d.name} (${code === "hac" ? "Xấu" : "Tốt"})</span>
                            </div>

                            <div class="day-dir-box__body">
                                <strong class="day-dir-box__value">${dirVal}</strong>
                                <span class="day-dir-box__sub">${d.sub}</span>
                            </div>

                            ${buildBentoTooltipHtml(
                                `${d.name} • Hướng ${dirVal}`,
                                `${d.desc} ${d.advice}`,
                                `✦ Bấm để mở thẻ giải nghĩa ${d.name}`,
                            )}
                        </a>
                    `;
                })
                .join("");
        }

        // 4. CỘT PHẢI — KHỐI 2: THÔNG TIN TIẾT KHÍ (GẮN data-term-anim CHO PHƯƠNG ÁN 1)
        const termSubEl = document.getElementById("day-term-summary-sub");
        if (termSubEl) {
            termSubEl.textContent = `Tiết ${termRange.name} (${termRange.season}) — ${termRange.meaning}`;
        }

        const termGridEl = document.getElementById("day-solarterm-grid");
        if (termGridEl) {
            const termIconPath = `./assets/icons/weather/${termRange.icon}`;
            const termHref = `./utilities.html?term=${toSlug(termRange.name)}`;

            const termBoxes = [
                {
                    label: "Tiết khí hiện tại",
                    val: termRange.name,
                    sub: termRange.season,
                    isPrimary: true,
                    tipTitle: `Tiết ${termRange.name}`,
                    tipDesc: `${termRange.meaning} ${termRange.advice}`,
                },
                {
                    label: "Ngày bắt đầu",
                    val: termRange.start,
                    sub: `Khởi tiết ${termRange.name}`,
                    isPrimary: false,
                    tipTitle: `Khởi đầu tiết ${termRange.name}`,
                    tipDesc: `Tiết ${termRange.name} bắt đầu từ ngày ${termRange.start}. ${termRange.meaning}`,
                },
                {
                    label: "Ngày kết thúc",
                    val: termRange.end,
                    sub: "Chuyển sang tiết kế tiếp",
                    isPrimary: false,
                    tipTitle: `Chu kỳ tiết ${termRange.name}`,
                    tipDesc: `Tiết ${termRange.name} kéo dài từ ${termRange.start} đến hết ngày ${termRange.end}. ${termRange.advice}`,
                },
            ];

            termGridEl.innerHTML = termBoxes
                .map(
                    (b) => `
                        <a
                            href="${termHref}"
                            class="day-solarterm-box ${b.isPrimary ? "day-solarterm-box--primary" : ""} has-bento-tooltip"
                            data-term-anim="${termRange.animGroup || "wind"}"
                            data-col-modal="solarterm"
                        >
                            <span class="day-solarterm-box__card-bg" aria-hidden="true">
                                <img src="${termIconPath}" alt="" class="day-solarterm-box__watermark" />
                            </span>

                            <div class="day-solarterm-box__top">
                                <span class="day-solarterm-box__icon-wrap">
                                    <img src="${termIconPath}" alt="" aria-hidden="true" />
                                </span>
                                <span class="day-solarterm-box__label">${b.label}</span>
                            </div>

                            <div class="day-solarterm-box__body">
                                <strong class="day-solarterm-box__val">${b.val}</strong>
                                <span class="day-solarterm-box__sub">${b.sub}</span>
                            </div>

                            ${buildBentoTooltipHtml(
                                b.tipTitle,
                                b.tipDesc,
                                `✦ Bấm để mở thẻ giải nghĩa Tiết ${termRange.name}`,
                            )}
                        </a>
                    `,
                )
                .join("");
        }

        // 5. CỘT PHẢI — KHỐI 3: KHỔNG MINH LỤC DIỆU (6 ANIMATION ICON RIÊNG BIỆT)
        document.getElementById("day-lucdieu-day-badge").textContent = dayLucDieuObj.name;
        document.getElementById("day-lucdieu-summary").textContent =
            `Ngày ${dayLucDieuObj.name} — ${dayLucDieuObj.desc}`;

        const lucDieuGridEl = document.getElementById("day-lucdieu-grid");
        if (lucDieuGridEl) {
            lucDieuGridEl.innerHTML = currentDayHoursData
                .map((rowData) => {
                    const { h, hIdx, hCanChi, starObj, harmonyObj, elemShort } = rowData;
                    return `
                        <a
                            href="./utilities.html?lucdieu=${starObj.slug}"
                            class="day-lucdieu-cell ${starObj.isGood ? "day-lucdieu-cell--good" : "day-lucdieu-cell--bad"} has-bento-tooltip"
                            data-lucdieu-slug="${starObj.slug}"
                            data-col-modal="lucdieu"
                            data-hour-idx="${hIdx}"
                        >
                            <span class="day-lucdieu-cell__card-bg" aria-hidden="true">
                                <img src="${starObj.icon}" alt="" class="day-lucdieu-cell__watermark" />
                            </span>

                            <div class="day-lucdieu-cell__head">
                                <strong class="day-lucdieu-cell__name">${starObj.name}</strong>
                                <img src="${starObj.icon}" alt="" aria-hidden="true" class="day-lucdieu-cell__icon" />
                            </div>

                            <span class="day-lucdieu-cell__time">Giờ ${h.chi} (${h.short}h)</span>

                            <span class="day-lucdieu-cell__harmony">
                                Hợp: <strong>${harmonyObj.good}</strong>
                            </span>

                            ${buildBentoTooltipHtml(
                                `Sao ${starObj.name} • Giờ ${hCanChi}`,
                                `${starObj.desc} Giờ thuộc ${elemShort}: Tốt cho người mệnh ${harmonyObj.good}, lưu ý mệnh ${harmonyObj.bad}.`,
                                `✦ Bấm để xem luận giải cung ${starObj.name}`,
                            )}
                        </a>
                    `;
                })
                .join("");
        }

        // 6. CỘT PHẢI — KHỐI 4: MẶT TRỜI 4 MIỀN
        const sunInfo = computeSunTimes4Regions(sDay, sMonth, sYear);
        document.getElementById("day-sun-date-label").textContent = `${pad(sDay)}/${pad(sMonth)}/${sYear}`;
        document.getElementById("day-sun-length-label").textContent = sunInfo.dayLengthLabel;

        const sunRowsEl = document.getElementById("day-sun-rows");
        if (sunRowsEl) {
            sunRowsEl.innerHTML = sunInfo.rows
                .map(
                    (r) => `
                        <div class="day-sun-table__row" role="row">
                            <span class="day-sun-table__region" role="cell">${r.region}</span>
                            <span class="day-sun-table__place" role="cell">${r.place}</span>
                            <span class="day-sun-table__time" role="cell">
                                <img
                                    src="./assets/icons/weather/sun-rise.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-sun-table__time-icon"
                                />
                                <span>${r.riseStr}</span>
                            </span>
                            <span class="day-sun-table__time" role="cell">
                                <img
                                    src="./assets/icons/weather/sun-set.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-sun-table__time-icon"
                                />
                                <span>${r.setStr}</span>
                            </span>
                        </div>
                    `,
                )
                .join("");
        }

        // 7. TẦNG DƯỚI: 12 CANH GIỜ (ĐỒNG BỘ ANIMATION LỤC DIỆU & HOÀNG/HẮC ĐẠO Ở CỘT 3)
        const hourlyListEl = document.getElementById("day-hourly-list");
        if (hourlyListEl) {
            hourlyListEl.innerHTML = currentDayHoursData
                .map((rowData) => {
                    const {
                        h,
                        hIdx,
                        hCanChi,
                        napAmObj,
                        hNapAm,
                        elemIcon,
                        elemShort,
                        harmonyObj,
                        starObj,
                        isHoangDao,
                        fortuneKey,
                        hourElementKey,
                        activeElementsForHour,
                        activeNames,
                        missingNames,
                        baguaName,
                        baguaDir,
                    } = rowData;

                    const wuxingSvg = buildWuXingSvgHtml(activeElementsForHour, hourElementKey, false);
                    const daoIconPath = isHoangDao
                        ? "./assets/icons/fengshui/hoang-dao.svg"
                        : "./assets/icons/fengshui/hac-dao.svg";

                    return `
                        <article class="day-hour-row" data-hour-fortune="${fortuneKey}">
                            <!-- CỘT 1: CANH GIỜ -->
                            <a
                                href="./clock.html?branch=${h.key}"
                                class="day-hour-row__col-link day-hour-row__col-time has-bento-tooltip"
                                data-col-modal="time"
                                data-hour-idx="${hIdx}"
                            >
                                <strong>${hCanChi}</strong>
                                <span>${h.range}</span>
                                ${buildBentoTooltipHtml(
                                    `Giờ ${hCanChi} (${h.range})`,
                                    `${isHoangDao ? "Giờ Hoàng Đạo (Cát thần bảo hộ)." : "Giờ Hắc Đạo (Nên cẩn trọng việc lớn)."} Hợp mệnh ${harmonyObj.good}, kỵ mệnh ${harmonyObj.bad}.`,
                                    "✦ Bấm để mở thẻ luận giải Canh Giờ",
                                )}
                            </a>

                            <!-- CỘT 2: NẠP ÂM NGŨ HÀNH -->
                            <a
                                href="./utilities.html?napam=${toSlug(hNapAm)}"
                                class="day-hour-row__col-link day-hour-row__col-napam has-bento-tooltip"
                                data-col-modal="napam"
                                data-hour-idx="${hIdx}"
                            >
                                <span class="day-hour-row__napam-icon-box">
                                    <img src="./assets/icons/${elemIcon}" alt="" aria-hidden="true" />
                                </span>
                                <span class="day-hour-row__napam-info">
                                    <strong>${hNapAm}</strong>
                                    <small>${elemShort} • Hợp: ${harmonyObj.good}</small>
                                </span>
                                ${buildBentoTooltipHtml(
                                    hNapAm,
                                    `${napAmObj.meaning} Rất tốt cho người mệnh ${harmonyObj.good}.`,
                                    "✦ Bấm để mở thẻ giải nghĩa Nạp Âm",
                                )}
                            </a>

                            <!-- CỘT 3: KHỔNG MINH LỤC DIỆU & ICON SVG HOÀNG/HẮC ĐẠO (CÓ ANIMATION ĐỒNG BỘ) -->
                            <a
                                href="./utilities.html?lucdieu=${starObj.slug}"
                                class="day-hour-row__col-link day-hour-row__col-lucdieu has-bento-tooltip"
                                data-col-modal="lucdieu"
                                data-hour-idx="${hIdx}"
                            >
                                <span
                                    class="day-hour-row__badge ${starObj.isGood ? "day-hour-row__badge--good" : "day-hour-row__badge--bad"}"
                                    data-lucdieu-slug="${starObj.slug}"
                                >
                                    <img src="${starObj.icon}" alt="" aria-hidden="true" />
                                    <span>${starObj.name}</span>
                                </span>
                                <span class="day-hour-row__dao-sub">
                                    <img
                                        src="${daoIconPath}"
                                        alt=""
                                        aria-hidden="true"
                                        class="day-hour-row__dao-icon"
                                        data-dao-type="${fortuneKey}"
                                    />
                                    <span>${isHoangDao ? "Giờ Hoàng Đạo" : "Giờ Hắc Đạo"}</span>
                                </span>
                                ${buildBentoTooltipHtml(
                                    `Sao ${starObj.name}`,
                                    `${starObj.desc} ${starObj.advice}`,
                                    "✦ Bấm để mở thẻ lời khuyên Lục Diệu",
                                )}
                            </a>

                            <!-- CỘT 4: VÒNG SVG NGŨ HÀNH ĐỘNG -->
                            <a
                                href="./bazi.html?date=${isoDateStr}&hour=${h.key}"
                                class="day-hour-row__col-link day-hour-row__col-wuxing has-bento-tooltip"
                                data-col-modal="wuxing"
                                data-hour-idx="${hIdx}"
                            >
                                ${wuxingSvg}
                                ${buildBentoTooltipHtml(
                                    `Ngũ Hành Tứ Trụ Giờ ${hCanChi}`,
                                    `Hội tụ (Sáng): ${activeNames} • Đang khuyết (Chìm): ${missingNames}.`,
                                    "✦ Bấm để mở biểu đồ Bát Tự Tứ Trụ",
                                )}
                            </a>

                            <!-- CỘT 5: LINH VẬT & QUẺ BÁT QUÁI -->
                            <a
                                href="./utilities.html?bagua=${toSlug(baguaName)}"
                                class="day-hour-row__col-link day-hour-row__col-bagua has-bento-tooltip"
                                data-col-modal="bagua"
                                data-hour-idx="${hIdx}"
                            >
                                <span class="day-hour-row__bagua-ring">
                                    <img src="./assets/icons/zodiac/${h.icon}" alt="" aria-hidden="true" />
                                </span>
                                <span class="day-hour-row__bagua-text">
                                    <strong>Quẻ ${baguaName}</strong>
                                    <small>Hướng ${baguaDir}</small>
                                </span>
                                ${buildBentoTooltipHtml(
                                    `Quẻ ${baguaName} • Hướng ${baguaDir}`,
                                    `${h.baguaDesc} (${h.animalName}).`,
                                    "✦ Bấm để mở thẻ phương vị Bát Quái",
                                )}
                            </a>
                        </article>
                    `;
                })
                .join("");

            applyHourRowsFilter();
        }
    };

    const initDayCalendarPage = () => {
        const prevBtn = document.getElementById("day-prev-btn");
        const nextBtn = document.getElementById("day-next-btn");
        const todayBtn = document.getElementById("day-today-btn");
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const shareBtn = document.getElementById("day-share-btn");
        const mainDayContainer = document.getElementById("main");

        if (prevBtn) {
            prevBtn.onclick = () => {
                const prev = new Date(viewingDate);
                prev.setDate(prev.getDate() - 1);
                renderDayPage(prev);
            };
        }

        if (nextBtn) {
            nextBtn.onclick = () => {
                const next = new Date(viewingDate);
                next.setDate(next.getDate() + 1);
                renderDayPage(next);
            };
        }

        if (todayBtn) {
            todayBtn.onclick = () => renderDayPage(new Date());
        }

        if (sameDayBtn) {
            sameDayBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayVnEvents.length) return;
                currentVnEventIndex = (currentVnEventIndex + 1) % activeDayVnEvents.length;
                sameDayBtn.classList.add("is-active");
                intlBtn?.classList.remove("is-active");
                renderHistoryItemToBloc(
                    activeDayVnEvents[currentVnEventIndex],
                    viewingDate.getMonth() + 1,
                    viewingDate.getDate(),
                );
            };
        }

        if (intlBtn) {
            intlBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayIntlEvents.length) return;
                const nextItem = activeDayIntlEvents[currentIntlEventIndex];
                currentIntlEventIndex = (currentIntlEventIndex + 1) % activeDayIntlEvents.length;
                intlBtn.classList.add("is-active");
                sameDayBtn?.classList.remove("is-active");
                renderHistoryItemToBloc(nextItem, viewingDate.getMonth() + 1, viewingDate.getDate());
            };
        }

        if (shareBtn) {
            shareBtn.onclick = async () => {
                const y = viewingDate.getFullYear();
                const m = pad(viewingDate.getMonth() + 1);
                const d = pad(viewingDate.getDate());
                const shareUrl = `${window.location.origin}${window.location.pathname}?date=${y}-${m}-${d}`;
                try {
                    await navigator.clipboard.writeText(shareUrl);
                } catch (e) {
                    // Fallback
                }
            };
        }

        if (mainDayContainer) {
            mainDayContainer.addEventListener("click", (e) => {
                const linkEl = e.target.closest("[data-col-modal]");
                if (!linkEl) return;
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;

                e.preventDefault();
                const colType = linkEl.dataset.colModal;
                const hourIdx = Number(linkEl.dataset.hourIdx || 0);
                const extraKey = linkEl.dataset.extraKey || "";
                const seoHref = linkEl.getAttribute("href");
                openDayTermModal(colType, hourIdx, seoHref, extraKey);
            });
        }

        document.getElementById("day-term-modal-close")?.addEventListener("click", closeDayTermModal);
        document.getElementById("day-term-modal-cancel")?.addEventListener("click", closeDayTermModal);
        document.getElementById("day-term-modal-backdrop")?.addEventListener("click", closeDayTermModal);

        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("day-term-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                closeDayTermModal();
            }
        });

        document.querySelectorAll(".day-hourly-section__filter-btn").forEach((btn) => {
            btn.onclick = () => {
                activeHourFilter = btn.dataset.dayHourFilter || "all";
                document.querySelectorAll(".day-hourly-section__filter-btn").forEach((b) => {
                    b.classList.toggle("is-active", b === btn);
                });
                applyHourRowsFilter();
            };
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                renderDayPage(new Date(e.detail.year, e.detail.month - 1, e.detail.day));
            }
        });

        const urlDateParam = new URLSearchParams(window.location.search).get("date");
        if (urlDateParam && /^\d{4}-\d{2}-\d{2}$/.test(urlDateParam)) {
            const [y, m, d] = urlDateParam.split("-").map(Number);
            renderDayPage(new Date(y, m - 1, d));
        } else {
            renderDayPage(new Date());
        }
    };

    document.addEventListener("DOMContentLoaded", initDayCalendarPage);
})();
```

### detail.js

```js
// assets/js/detail.js
// Chuyên trách Giai đoạn 4 (detail.html): Đọc tham số URL, nạp ./api/thang-${month}.json,
// đồng bộ 4 Bento Card Con Giáp/Ngũ Hành, Bộ lọc sự kiện cùng tháng & Lightbox phóng to ảnh
// ĐÃ FIX: Khóa scrollRestoration và thay scrollIntoView() bằng scrollTop nội bộ để trang không tự cuộn lên trên
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";

    let allMonthItemsCache = [];
    let currentSelectedItem = null;
    let currentEventMonth = 11;
    let activeRelatedFilter = "all"; // "all" | "vn" | "intl"

    const pad = (n) => String(n).padStart(2, "0");

    // 1. Tắt chế độ tự ghi nhớ vị trí cuộn cũ của trình duyệt & đưa trang về đỉnh tuyệt đối (top: 0)
    if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const fetchMonthData = async (monthNum) => {
        const m = Number(monthNum) || 11;
        const candidatePaths = [`./api/thang-${m}.json`, `./api/thang-${pad(m)}.json`];

        for (const path of candidatePaths) {
            try {
                const res = await fetch(path);
                if (res.ok) {
                    const data = await res.json();
                    return Array.isArray(data) ? data : data?.data || data?.events || [];
                }
            } catch (err) {
                // Thử đường dẫn tiếp theo
            }
        }
        return [];
    };

    const parseDayMonthFromItem = (item, fallbackMonth) => {
        const displayDate = String(item?.ngay_hien_thi || item?.ngay_duong || "").trim();
        if (/^\d{1,2}\/\d{1,2}/.test(displayDate)) {
            const [d, m] = displayDate.split("/").map(Number);
            return { day: d || 1, month: m || fallbackMonth };
        }
        const slugStr = String(item?.image_slug || "");
        const match = slugStr.match(/-(\d{2})-(\d{2})-\d{4}/);
        if (match) {
            return { day: Number(match[1]) || 1, month: Number(match[2]) || fallbackMonth };
        }
        return { day: Number(item?.day) || 1, month: fallbackMonth };
    };

    const isInternationalEvent = (entry) => {
        const scope = String(entry?.pham_vi || entry?.scope || entry?.category_id || "").toLowerCase();
        return Boolean(entry?.is_international) || scope.includes("quoc-te") || scope.includes("international");
    };

    const buildDetailHref = (item, monthNum) => {
        if (!item) return "./index.html";
        const rawSlug = item.image_slug || item.slug || "";
        const cleanFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
        const catStr = String(item.category_id || item.loai || "").toLowerCase();
        const typeFolder = catStr.includes("event") || catStr.includes("su-kien") ? "events" : "figures";

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanFolder,
            slug: rawSlug,
            month: String(monthNum),
        });
        return `./detail.html?${params.toString()}`;
    };

    // Điều khiển Lightbox phóng to ảnh
    const openLightbox = (imgSrc, captionText) => {
        const lightbox = document.getElementById("detail-lightbox");
        const lightboxImg = document.getElementById("detail-lightbox-img");
        const lightboxCap = document.getElementById("detail-lightbox-caption");
        if (!lightbox || !lightboxImg) return;

        lightboxImg.src = imgSrc;
        lightboxImg.alt = captionText || "Hình ảnh tư liệu lịch sử";
        if (lightboxCap) lightboxCap.textContent = captionText || "";

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox) return;
        lightbox.hidden = true;
        document.body.style.overflow = "";
    };

    const setHeroImageWithFallback = (imgEl, typeFolder, actorFolder, monthNum, rawSlug, altText) => {
        if (!imgEl) return;
        if (altText) imgEl.alt = altText;

        const cleanSlug = String(rawSlug || "")
            .split("/")
            .pop()
            .replace(/\.(jpg|jpeg|png|webp)$/i, "");

        const candidateUrls = [
            `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.jpg`,
            `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/${actorFolder}.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/${actorFolder}.jpg`,
            `./assets/images/${typeFolder}/${actorFolder}/1.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/1.jpg`,
            DEFAULT_COVER_IMG,
        ];

        let idx = 0;
        const tryNext = () => {
            if (idx >= candidateUrls.length) {
                imgEl.onerror = null;
                return;
            }
            imgEl.src = candidateUrls[idx++];
        };

        imgEl.onerror = tryNext;
        tryNext();
    };

    // THAY THẾ HÀM renderActorGallery TRONG assets/js/detail.js
    const renderActorGallery = (item, typeFolder, actorFolder, monthNum, rawSlug) => {
        const gridEl = document.getElementById("article-gallery-grid");
        if (!gridEl) return;

        const folderBasePath = `./assets/images/${typeFolder}/${actorFolder}`;
        const cleanSlug = String(rawSlug || "")
            .split("/")
            .pop()
            .replace(/\.(jpg|jpeg|png|webp)$/i, "");
        const coverUrl = `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.jpg`;

        const customImages = Array.isArray(item?.images)
            ? item.images
            : Array.isArray(item?.gallery)
              ? item.gallery
              : [];

        const galleryCards = [
            {
                primaryUrl: `${folderBasePath}/${actorFolder}.webp`,
                fallback1: `${folderBasePath}/1.jpg`,
                fallback2: coverUrl,
                badge: "Tư liệu",
                caption: item?.ten || actorFolder,
            },
            {
                primaryUrl: customImages[0] ? `${folderBasePath}/${customImages[0]}` : `${folderBasePath}/2.webp`,
                fallback1: `${folderBasePath}/2.jpg`,
                fallback2: "",
                badge: "Mở rộng",
                caption: item?.hien_thi_nhan_dip || "Tư liệu lịch sử lưu trữ",
            },
        ];

        gridEl.classList.remove("detail-gallery__grid--single");

        gridEl.innerHTML = galleryCards
            .map(
                (card) => `
                    <figure class="detail-gallery__item js-gallery-figure" data-caption="${card.caption}">
                        <img
                            src="${card.primaryUrl}"
                            data-fallback-one="${card.fallback1}"
                            data-fallback-two="${card.fallback2}"
                            alt="${card.caption}"
                            class="detail-gallery__img js-gallery-img"
                            loading="lazy"
                        />
                        <figcaption class="detail-gallery__caption">
                            <span class="detail-gallery__caption-badge" aria-hidden="true">${card.badge}</span>
                            <span class="detail-gallery__caption-text">${card.caption}</span>
                        </figcaption>
                    </figure>
                `,
            )
            .join("");

        gridEl.querySelectorAll(".js-gallery-img").forEach((img) => {
            let step = 0;
            img.onerror = () => {
                step++;
                if (step === 1 && img.dataset.fallbackOne) {
                    img.src = img.dataset.fallbackOne;
                } else if (step === 2 && img.dataset.fallbackTwo) {
                    img.src = img.dataset.fallbackTwo;
                } else {
                    img.onerror = null;
                    const parentFig = img.closest(".js-gallery-figure");
                    if (parentFig) parentFig.remove();
                    if (gridEl.children.length === 1) {
                        gridEl.classList.add("detail-gallery__grid--single");
                    }
                }
            };
        });

        gridEl.querySelectorAll(".js-gallery-figure").forEach((fig) => {
            fig.onclick = () => {
                const img = fig.querySelector("img");
                if (img?.src) openLightbox(img.src, fig.dataset.caption);
            };
        });
    };

    // Vẽ danh sách sự kiện cùng tháng ở Cột Phải (CHỈ cuộn nội bộ thẻ #related-events-list, KHÔNG cuộn window)
    const renderRelatedSidebarList = () => {
        const relatedCountEl = document.getElementById("related-events-count");
        const relatedListEl = document.getElementById("related-events-list");
        if (!relatedListEl) return;

        const filteredItems = allMonthItemsCache.filter((entry) => {
            if (activeRelatedFilter === "vn") return !isInternationalEvent(entry);
            if (activeRelatedFilter === "intl") return isInternationalEvent(entry);
            return true;
        });

        if (relatedCountEl) relatedCountEl.textContent = `${filteredItems.length} mục`;

        relatedListEl.innerHTML = filteredItems
            .map((item) => {
                const dm = parseDayMonthFromItem(item, currentEventMonth);
                const isCurrent = item === currentSelectedItem;
                const href = buildDetailHref(item, currentEventMonth);
                return `
                    <a
                        href="${href}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                    >
                        <div class="detail-sidebar__date-box">
                            <small>T${dm.month}</small>
                            <strong>${pad(dm.day)}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${item.ten || "Sự kiện lịch sử"}</strong>
                            <span class="detail-sidebar__item-occasion">${item.hien_thi_nhan_dip || ""}</span>
                        </div>
                    </a>
                `;
            })
            .join("");

        // ✅ ĐÃ FIX: Chỉ tính toán scrollTop bên trong khung #related-events-list, tuyệt đối không dùng scrollIntoView()
        const activeSidebarItem = relatedListEl.querySelector(".detail-sidebar__item.is-current");
        if (activeSidebarItem) {
            const targetScrollTop =
                activeSidebarItem.offsetTop -
                relatedListEl.offsetTop -
                relatedListEl.clientHeight / 2 +
                activeSidebarItem.clientHeight / 2;

            relatedListEl.scrollTo({
                top: Math.max(0, targetScrollTop),
                behavior: "smooth",
            });
        }
    };

    const initDetailPage = async () => {
        // Đảm bảo cửa sổ trình duyệt luôn ở vị trí trên cùng (top: 0) khi bắt đầu khởi tạo trang
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        const params = new URLSearchParams(window.location.search);
        const typeParam = params.get("type") || "figures";
        const folderParam = params.get("folder") || "nguyen-thi-minh-khai";
        const slugParam = params.get("slug") || "nguyen-thi-minh-khai-01-11-1910-28-08-1941";
        const monthParam = Number(params.get("month")) || 11;
        const dayParam = Number(params.get("day")) || null;

        currentEventMonth = monthParam;
        allMonthItemsCache = await fetchMonthData(monthParam);

        currentSelectedItem =
            allMonthItemsCache.find((entry) => entry.image_slug === slugParam || entry.slug === slugParam) ||
            allMonthItemsCache.find((entry) => String(entry.image_slug || "").startsWith(folderParam)) ||
            (dayParam
                ? allMonthItemsCache.find((entry) => {
                      const dm = parseDayMonthFromItem(entry, monthParam);
                      return dm.day === dayParam;
                  })
                : null) ||
            allMonthItemsCache[0] ||
            null;

        const { day: eventDay, month: eventMonth } = parseDayMonthFromItem(currentSelectedItem, monthParam);
        const currentYear = 2026;
        const calendarJumpUrl = `./index.html?date=${currentYear}-${pad(eventMonth)}-${pad(eventDay)}`;

        document.getElementById("detail-back-link")?.setAttribute("href", calendarJumpUrl);
        document.getElementById("article-view-on-cal-btn")?.setAttribute("href", calendarJumpUrl);

        // Nút Sự kiện Trước / Tiếp theo trên thanh điều hướng đầu trang
        if (allMonthItemsCache.length > 0 && currentSelectedItem) {
            const currentIndex = allMonthItemsCache.indexOf(currentSelectedItem);
            const prevIndex = (currentIndex - 1 + allMonthItemsCache.length) % allMonthItemsCache.length;
            const nextIndex = (currentIndex + 1) % allMonthItemsCache.length;

            document
                .getElementById("detail-prev-item-btn")
                ?.setAttribute("href", buildDetailHref(allMonthItemsCache[prevIndex], eventMonth));
            document
                .getElementById("detail-next-item-btn")
                ?.setAttribute("href", buildDetailHref(allMonthItemsCache[nextIndex], eventMonth));
        }

        const isEventCategory =
            typeParam === "events" ||
            String(currentSelectedItem?.category_id || "")
                .toLowerCase()
                .includes("event") ||
            String(currentSelectedItem?.category_id || "")
                .toLowerCase()
                .includes("su-kien");

        const titleText = currentSelectedItem?.ten || "Nguyễn Thị Minh Khai";
        const occasionText =
            currentSelectedItem?.hien_thi_nhan_dip ||
            `Sự kiện & Nhân vật lịch sử ngày ${pad(eventDay)}/${pad(eventMonth)}`;
        const rawSlug = currentSelectedItem?.image_slug || slugParam;
        const resolvedFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || folderParam;

        document.title = `${titleText} - Lịch Phong Thủy`;

        document.getElementById("article-cat-badge").textContent = isEventCategory
            ? "Sự kiện lịch sử"
            : "Nhân vật lịch sử";
        document.getElementById("article-date-badge").textContent = `Ngày ${pad(eventDay)}/${pad(eventMonth)}`;
        document.getElementById("article-occasion-text").textContent = occasionText;
        document.getElementById("article-main-title").textContent = titleText;
        document.getElementById("article-type-label").textContent = isEventCategory
            ? "Sự kiện Trọng đại"
            : "Danh nhân Việt Nam";

        const quoteTextEl = document.getElementById("article-quote-text");
        const quoteAuthorEl = document.getElementById("article-quote-author");
        const rawQuote = (currentSelectedItem?.quote || currentSelectedItem?.danh_ngon || "").trim();
        if (quoteTextEl) {
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"')
                    ? rawQuote
                    : `"${rawQuote}"`
                : `"${occasionText}"`;
        }
        if (quoteAuthorEl) {
            quoteAuthorEl.textContent = `— ${currentSelectedItem?.tac_gia || titleText}`;
        }

        // Đồng bộ 4 Bento Stat Cards bằng window.LunarEngine (Con Giáp + Ngũ Hành)
        document.getElementById("article-solar-date").textContent =
            `${pad(eventDay)}/${pad(eventMonth)}/${currentYear}`;

        if (window.LunarEngine) {
            const info = window.LunarEngine.getFullDayInfo(eventDay, eventMonth, currentYear);

            document.getElementById("article-weekday-sub").textContent = info.bilingualWeekday;
            document.getElementById("article-lunar-date").textContent =
                `${pad(info.lunarDay)}/${pad(info.lunarMonth)} ${info.yearCanChi}`;
            document.getElementById("article-lunar-month-sub").textContent = info.lunarMonthFullLabel;

            const yearZodiacPath = `./assets/icons/zodiac/${info.yearZodiacFile}.svg`;
            document.getElementById("article-year-zodiac-icon")?.setAttribute("src", yearZodiacPath);
            document.getElementById("article-year-zodiac-bg")?.setAttribute("src", yearZodiacPath);

            const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
            document.getElementById("article-day-zodiac-icon")?.setAttribute("src", dayZodiacPath);
            document.getElementById("article-day-zodiac-bg")?.setAttribute("src", dayZodiacPath);
            document.getElementById("article-canchi-date").textContent = `Ngày ${info.dayCanChi}`;
            document.getElementById("article-fortune-sub").textContent =
                info.fortuneStatus === "good"
                    ? "🌟 Ngày Hoàng Đạo"
                    : info.fortuneStatus === "bad"
                      ? "🌙 Ngày Hắc Đạo"
                      : `Tháng ${info.monthCanChi}`;

            document
                .getElementById("article-element-icon")
                ?.setAttribute("src", `./assets/icons/${info.elementInfo.icon}`);
            document.getElementById("article-napam-val").textContent = info.dayNapAm;
            document.getElementById("article-term-sub").textContent =
                `Tiết ${info.solarTerm} • Trực ${info.trucObj.name}`;
        }

        // Nạp ảnh Hero 16:9 & Gắn sự kiện phóng to Lightbox
        const heroImgEl = document.getElementById("article-hero-img");
        const heroFigureEl = document.getElementById("detail-hero-figure");
        setHeroImageWithFallback(
            heroImgEl,
            isEventCategory ? "events" : "figures",
            resolvedFolder,
            eventMonth,
            rawSlug,
            titleText,
        );

        if (heroFigureEl && heroImgEl) {
            heroFigureEl.onclick = () => openLightbox(heroImgEl.src, occasionText);
        }

        // Đổ nội dung bài viết
        const bodyEl = document.getElementById("article-body-content");
        if (bodyEl) {
            const rawDesc =
                currentSelectedItem?.mo_ta ||
                currentSelectedItem?.noi_dung ||
                currentSelectedItem?.description ||
                occasionText;
            const paragraphs = String(rawDesc)
                .split(/\n+/)
                .map((p) => p.trim())
                .filter(Boolean);

            bodyEl.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
        }

        renderActorGallery(
            currentSelectedItem,
            isEventCategory ? "events" : "figures",
            resolvedFolder,
            eventMonth,
            rawSlug,
        );

        const sourcesListEl = document.getElementById("article-sources-list");
        if (sourcesListEl) {
            const sources = Array.isArray(currentSelectedItem?.historical_sources)
                ? currentSelectedItem.historical_sources
                : currentSelectedItem?.nguon_su_lieu
                  ? [currentSelectedItem.nguon_su_lieu]
                  : ["Đại cương Lịch sử Việt Nam", "Bảo tàng Lịch sử Quốc gia Việt Nam"];

            sourcesListEl.innerHTML = sources
                .map((src) => {
                    const label =
                        typeof src === "string" ? src : src.ten_nguon || src.title || src.name || "Tài liệu lịch sử";
                    return `<li class="detail-sources__item">${label}</li>`;
                })
                .join("");
        }

        // Bộ lọc Tất cả / Việt Nam / Quốc tế trên Cột Phải
        document.getElementById("related-month-title").textContent = `Sự kiện Tháng ${eventMonth}`;
        document.querySelectorAll(".detail-sidebar__filter-btn").forEach((btn) => {
            btn.onclick = () => {
                activeRelatedFilter = btn.dataset.relatedFilter || "all";
                document.querySelectorAll(".detail-sidebar__filter-btn").forEach((b) => {
                    b.classList.toggle("is-active", b === btn);
                });
                renderRelatedSidebarList();
            };
        });

        renderRelatedSidebarList();

        // Nút Sao chép liên kết chia sẻ
        const copyBtn = document.getElementById("detail-copy-link-btn");
        const copyLabel = document.getElementById("detail-copy-label");
        if (copyBtn && copyLabel) {
            copyBtn.onclick = async () => {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    copyLabel.textContent = "Đã sao chép!";
                    setTimeout(() => {
                        copyLabel.textContent = "Chia sẻ";
                    }, 2000);
                } catch (e) {
                    copyLabel.textContent = "Chia sẻ";
                }
            };
        }

        // Sự kiện đóng Lightbox
        document.getElementById("detail-lightbox-close")?.addEventListener("click", closeLightbox);
        document.getElementById("detail-lightbox-backdrop")?.addEventListener("click", closeLightbox);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeLightbox();
        });
    };

    // Giữ trạng thái Active cho mục "Ngày - tháng" trên Sidebar khi đang ở trang detail.html
    const keepSidebarActiveOnDetail = () => {
        const homeSidebarLink = document.querySelector('.sidebar__link[data-nav-page="index.html"]');
        if (homeSidebarLink) {
            homeSidebarLink.classList.add("sidebar__link--active");
            homeSidebarLink.setAttribute("aria-current", "page");
        }
    };

    document.addEventListener("DOMContentLoaded", () => {
        initDetailPage();
        keepSidebarActiveOnDetail();
    });
    window.addEventListener("template-loaded", keepSidebarActiveOnDetail);
})();
```

### festival-calendar.js

```js
// assets/js/festival-calendar.js
// Bản Sạch Hoàn Chỉnh (Không có listener scroll gây giật + Đã đo tự động --countdown-exact-h khóa chuẩn Gap 2rem)
(() => {
    let countdownInterval = null;
    const pad = (n) => String(n).padStart(2, "0");
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    // 1. Tự động lấp đầy hàng cuối của Lưới Bento 3 cột
    const syncBentoRowFill = (visibleTiles) => {
        visibleTiles.forEach((t) => t.removeAttribute("data-fill-span"));
        if (!visibleTiles.length) return;

        const cols = window.innerWidth <= 991 ? 2 : 3;
        const totalUnits = visibleTiles.reduce((sum, tile) => sum + (tile.dataset.major === "true" ? 4 : 1), 0);
        const remainder = totalUnits % cols;
        if (remainder === 0) return;

        const neededExtraCols = cols - remainder;
        const normalTiles = visibleTiles.filter((t) => t.dataset.major !== "true");
        const lastNormal = normalTiles[normalTiles.length - 1];

        if (lastNormal && neededExtraCols <= 2) {
            lastNormal.dataset.fillSpan = String(1 + neededExtraCols);
        }
    };

    // 2. Tính ngày mục tiêu trong cửa sổ 365 ngày tới (Nếu sự kiện năm nay đã qua, tự động tính kỳ lễ năm tiếp theo)
    const resolveSmartCountdownTarget = (tile) => {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const [origY, origM, origD] = String(tile.dataset.date || "2026-11-20")
            .split("-")
            .map(Number);
        let targetDate = new Date(origY, origM - 1, origD, 0, 0, 0);
        let isRolloverNextYear = false;

        if (targetDate < todayStart) {
            isRolloverNextYear = true;
            const nextYear = now.getFullYear() + 1;

            if (tile.dataset.calendarType === "lunar" && window.LunarEngine && tile.dataset.lunarDay) {
                const lDay = Number(tile.dataset.lunarDay);
                const lMonth = Number(tile.dataset.lunarMonth);
                const lYearToConvert = lMonth === 12 ? nextYear - 1 : nextYear;
                const conv = window.LunarEngine.convertLunar2Solar(lDay, lMonth, lYearToConvert, 0);
                if (conv && conv.sDay > 0) {
                    targetDate = new Date(conv.sYear, conv.sMonth - 1, conv.sDay, 0, 0, 0);
                } else {
                    targetDate = new Date(nextYear, origM - 1, origD, 0, 0, 0);
                }
            } else {
                targetDate = new Date(nextYear, origM - 1, origD, 0, 0, 0);
            }
        }

        const diffDaysFromToday = Math.round((targetDate - todayStart) / 86400000);
        return { targetDate, isRolloverNextYear, diffDaysFromToday };
    };

    // 3. Duy nhất 1 Singleton Interval đọc data-target-iso qua dataset (0 Memory Leak)
    const tickMasterCountdown = () => {
        if (document.hidden) return;
        const timerEl = document.getElementById("festival-master-timer");
        if (!timerEl || !timerEl.dataset.targetIso) return;

        const targetMs = new Date(timerEl.dataset.targetIso).getTime();
        const diffSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));

        const days = Math.floor(diffSec / 86400);
        const hours = Math.floor((diffSec % 86400) / 3600);
        const minutes = Math.floor((diffSec % 3600) / 60);
        const seconds = diffSec % 60;

        const dEl = timerEl.querySelector('[data-timer-part="days"]');
        const hEl = timerEl.querySelector('[data-timer-part="hours"]');
        const mEl = timerEl.querySelector('[data-timer-part="minutes"]');
        const sEl = timerEl.querySelector('[data-timer-part="seconds"]');

        if (dEl) dEl.textContent = pad(days);
        if (hEl) hEl.textContent = pad(hours);
        if (mEl) mEl.textContent = pad(minutes);
        if (sEl) sEl.textContent = pad(seconds);
    };

    const initFestivalCalendar = () => {
        const rootEl = document.getElementById("festival-calendar-root");
        const app = document.getElementById("festival-cal-app");
        if (!app) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        const allTiles = Array.from(app.querySelectorAll(".festival-tile"));
        const filterBtns = Array.from(app.querySelectorAll("[data-festival-filter]"));
        const monthTabs = Array.from(app.querySelectorAll("[data-month-filter]"));
        const moreBtn = document.getElementById("festival-more-btn");
        const moreLabel = document.getElementById("festival-more-label");
        const totalCountEl = document.getElementById("festival-total-count");
        const yearDropdown = document.getElementById("festival-year-dropdown");
        const prevYearBtn = document.getElementById("festival-prev-year");
        const nextYearBtn = document.getElementById("festival-next-year");
        const scrollViewport = document.getElementById("festival-scroll-viewport");

        const customDropdown = document.getElementById("festival-countdown-dropdown");
        const pickerListEl = document.getElementById("festival-picker-list");
        const pickerSearchInput = document.getElementById("festival-picker-search");
        const pickerTabs = Array.from(app.querySelectorAll("[data-picker-filter]"));
        const pickerFootEl = document.getElementById("festival-picker-foot");

        // Đo chiều cao thực tế của thanh Countdown để khóa chuẩn khoảng cách Gap 2rem xuống Hero & List Event
        const syncCountdownStickyGap = () => {
            const cdBar = document.getElementById("festival-countdown-bar");
            if (cdBar) {
                app.style.setProperty("--countdown-exact-h", `${cdBar.offsetHeight}px`);
            }
        };
        syncCountdownStickyGap();
        window.addEventListener("resize", syncCountdownStickyGap, { passive: true });

        // 4. Render danh sách sự kiện vào Custom Dropdown Kiểu A (Khóa giới hạn trong vòng 365 ngày tới)
        const renderCustomPickerOptions = () => {
            if (!pickerListEl) return;
            const currentVal = app.dataset.activeEvent || "nha-giao-viet-nam";
            const activePickerTab = app.dataset.pickerTab || "upcoming";
            const query = (pickerSearchInput?.value || "").trim().toLowerCase();

            const enrichedEvents = allTiles
                .map((tile) => {
                    const { targetDate, diffDaysFromToday } = resolveSmartCountdownTarget(tile);
                    const id = tile.dataset.eventId;
                    const name = tile.querySelector('[itemprop="name"]')?.textContent?.trim() || "";
                    const calType = tile.dataset.calendarType || "solar";
                    const isMajor = tile.dataset.major === "true";
                    const dispDate = `${pad(targetDate.getDate())}/${pad(targetDate.getMonth() + 1)}/${targetDate.getFullYear()}`;
                    const shortDate = `${pad(targetDate.getDate())}/${pad(targetDate.getMonth() + 1)}`;

                    return {
                        tile,
                        id,
                        name,
                        calType,
                        isMajor,
                        dispDate,
                        shortDate,
                        diffDaysFromToday,
                    };
                })
                .filter((item) => item.diffDaysFromToday >= 0 && item.diffDaysFromToday <= 370)
                .sort((a, b) => a.diffDaysFromToday - b.diffDaysFromToday);

            let visibleCount = 0;

            pickerListEl.innerHTML = enrichedEvents
                .map((item, idx) => {
                    const isSelected = item.id === currentVal;

                    let matchesTab = true;
                    if (!query) {
                        if (activePickerTab === "upcoming") {
                            matchesTab = item.diffDaysFromToday <= 120 || item.isMajor || idx < 12;
                        } else if (activePickerTab === "lunar") {
                            matchesTab = item.calType === "lunar";
                        } else if (activePickerTab === "solar") {
                            matchesTab = item.calType === "solar";
                        }
                    } else {
                        const haystack = `${item.name} ${item.dispDate} ${item.shortDate}`.toLowerCase();
                        matchesTab = haystack.includes(query);
                    }

                    if (matchesTab) visibleCount++;

                    return `
                        <li role="presentation" ${matchesTab ? "" : "hidden"}>
                            <button
                                type="button"
                                role="option"
                                aria-selected="${isSelected}"
                                class="festival-picker__option ${isSelected ? "is-selected" : ""}"
                                data-pick-event-id="${item.id}"
                                data-pick-date="${item.dispDate}"
                                title="${item.name} — Diễn ra ngày ${item.dispDate} (Còn ${item.diffDaysFromToday} ngày)"
                            >
                                <span class="festival-picker__opt-name">${item.name}</span>
                                <small class="festival-picker__opt-date">${item.dispDate}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");

            if (pickerFootEl) {
                pickerFootEl.textContent = query
                    ? `Tìm thấy ${visibleCount} sự kiện khớp từ khóa`
                    : `Hiển thị ${visibleCount} sự kiện trong vòng 365 ngày tới`;
            }
        };

        // 5. Cập nhật Hàng Countdown trên cùng
        const syncTileToMasterCountdown = (tile) => {
            if (!tile) return;
            const eventId = tile.dataset.eventId;
            const titleText = tile.querySelector('[itemprop="name"]')?.textContent?.trim() || "";
            app.dataset.activeEvent = eventId;

            const { targetDate, isRolloverNextYear, diffDaysFromToday } = resolveSmartCountdownTarget(tile);
            const tYear = targetDate.getFullYear();
            const tMonth = targetDate.getMonth() + 1;
            const tDay = targetDate.getDate();
            const isoTarget = `${tYear}-${pad(tMonth)}-${pad(tDay)}T00:00:00`;
            const dispDate = `${pad(tDay)}/${pad(tMonth)}/${tYear}`;

            const curNameEl = document.getElementById("festival-picker-current-name");
            const curDateEl = document.getElementById("festival-picker-current-date");
            if (curNameEl) curNameEl.textContent = titleText;
            if (curDateEl) curDateEl.textContent = dispDate;

            const timerEl = document.getElementById("festival-master-timer");
            if (timerEl) {
                timerEl.dataset.targetIso = isoTarget;
                timerEl.setAttribute("datetime", `${isoTarget}+07:00`);
            }

            const headingEl = document.getElementById("festival-countdown-heading");
            const nameEl = document.getElementById("festival-countdown-event-name");
            const rolloverTag = document.getElementById("festival-countdown-rollover-tag");
            const fullSolarEl = document.getElementById("festival-countdown-full-solar");
            const fullLunarEl = document.getElementById("festival-countdown-full-lunar");

            if (nameEl) nameEl.textContent = titleText;
            if (headingEl) {
                headingEl.setAttribute("title", `Thời gian còn lại đến ${titleText} (${dispDate})`);
            }

            if (rolloverTag) {
                rolloverTag.textContent = isRolloverNextYear
                    ? `Kỳ lễ tiếp theo (${tYear}) • Còn ${diffDaysFromToday} ngày`
                    : `Sắp diễn ra • Còn ${diffDaysFromToday} ngày`;
            }

            const weekdayStr = viWeekdayFormatter.format(targetDate);
            const solarLineStr = `📅 ${weekdayStr}, ngày ${pad(tDay)} tháng ${pad(tMonth)} năm ${tYear} Dương lịch`;
            if (fullSolarEl) {
                fullSolarEl.textContent = solarLineStr;
                fullSolarEl.setAttribute("title", solarLineStr);
            }

            if (window.LunarEngine && fullLunarEl) {
                const lInfo = window.LunarEngine.getFullDayInfo(tDay, tMonth, tYear);
                const lunarLineStr = `🌙 Nhằm ngày ${pad(lInfo.lunarDay)}/${pad(lInfo.lunarMonth)} Âm lịch (Năm ${lInfo.yearCanChi} • Ngày ${lInfo.dayCanChi} - ${lInfo.dayNapAm})`;
                fullLunarEl.textContent = lunarLineStr;
                fullLunarEl.setAttribute("title", lunarLineStr);
            }

            renderCustomPickerOptions();
            tickMasterCountdown();
            syncCountdownStickyGap();
        };

        // 6. Cập nhật Thẻ Hero bên trái
        const syncTileToHero = (tile, alsoUpdateCountdown = false) => {
            if (!tile) return;
            const { date, solar, lunar, weekday, calendarType, zodiac, major, desc } = tile.dataset;
            const titleText = tile.querySelector('[itemprop="name"]')?.textContent?.trim() || "";
            const activeYear = app.dataset.activeYear || "2026";

            const [y, m, d] = String(date).split("-").map(Number);
            const eventDate = new Date(y, m - 1, d);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const diffDays = Math.round((eventDate - today) / 86400000);

            let subtlePrediction = `Hôm nay diễn ra ${titleText}`;
            if (diffDays > 0) {
                subtlePrediction = `Còn ${diffDays} ngày nữa là đến ${titleText}`;
            } else if (diffDays < 0) {
                const { targetDate, diffDaysFromToday } = resolveSmartCountdownTarget(tile);
                subtlePrediction = `Kỳ tới còn ${diffDaysFromToday} ngày (${pad(targetDate.getDate())}/${pad(targetDate.getMonth() + 1)}/${targetDate.getFullYear()})`;
            }

            const heroPillEl = document.getElementById("festival-hero-countdown");
            if (heroPillEl) {
                heroPillEl.textContent = subtlePrediction;
                heroPillEl.setAttribute(
                    "title",
                    diffDays < 0 ? `Đã qua ${Math.abs(diffDays)} ngày • ${subtlePrediction}` : subtlePrediction,
                );
            }

            document.getElementById("festival-hero-type").dataset.calendarType = calendarType;
            document.getElementById("festival-hero-type-text").textContent =
                calendarType === "lunar"
                    ? major === "true"
                        ? "Đại lễ Âm lịch"
                        : "Lễ Âm lịch"
                    : major === "true"
                      ? "Đại lễ Dương lịch"
                      : "Lễ Dương lịch";

            const dotEl = document.querySelector("#festival-hero-type .festival-cal__dot");
            if (dotEl) {
                dotEl.className = `festival-cal__dot festival-cal__dot--${calendarType === "lunar" ? "lunar" : "solar"}`;
            }

            document.getElementById("festival-hero-solar").textContent = solar;
            document.getElementById("festival-hero-solar").setAttribute("datetime", date);
            document.getElementById("festival-hero-weekday").textContent = weekday;

            const descText =
                desc ||
                tile.querySelector(".festival-tile__desc")?.textContent?.trim() ||
                `Sự kiện ${titleText} diễn ra vào ngày ${solar}/${activeYear} Dương lịch (nhằm ngày ${lunar} Âm lịch).`;
            const heroDescEl = document.getElementById("festival-hero-desc");
            if (heroDescEl) {
                heroDescEl.textContent = descText;
                heroDescEl.setAttribute("title", descText);
            }

            const heroLunarEl = document.getElementById("festival-hero-lunar");
            const heroHoursEl = document.getElementById("festival-hero-hours");

            if (window.LunarEngine && y && m && d) {
                const info = window.LunarEngine.getFullDayInfo(d, m, y);
                document.getElementById("festival-hero-year").textContent = `Năm ${activeYear} (${info.yearCanChi})`;
                if (heroLunarEl) {
                    heroLunarEl.innerHTML = `Nhằm ngày <strong>${lunar} Âm lịch</strong> (Ngày ${info.dayCanChi} • ${info.dayNapAm})`;
                    heroLunarEl.setAttribute(
                        "title",
                        `Nhằm ngày ${lunar} Âm lịch (Ngày ${info.dayCanChi} • ${info.dayNapAm})`,
                    );
                }
                if (heroHoursEl) {
                    heroHoursEl.textContent = info.goodHoursStr;
                    heroHoursEl.setAttribute("title", info.goodHoursStr);
                }
            }

            const heroTitleEl = document.getElementById("festival-hero-title");
            if (heroTitleEl) {
                heroTitleEl.textContent = titleText;
                heroTitleEl.setAttribute("title", titleText);
            }

            document.getElementById("festival-hero-link").href = `./day.html?date=${date}`;
            document.getElementById("festival-hero-zodiac").src = `./assets/icons/zodiac/${zodiac || "horse"}.svg`;

            if (alsoUpdateCountdown) {
                allTiles.forEach((el) => {
                    const isSel = el === tile;
                    el.classList.toggle("is-active", isSel);
                    el.setAttribute("aria-pressed", String(isSel));
                    el.setAttribute("tabindex", isSel ? "0" : "-1");
                });
                syncTileToMasterCountdown(tile);
            }
        };

        // 7. Sự kiện Hover & Click trên 38 Card <button>
        allTiles.forEach((tile) => {
            tile.addEventListener("mouseenter", () => syncTileToHero(tile, false));
            tile.addEventListener("focus", () => syncTileToHero(tile, false));
            tile.addEventListener("click", () => syncTileToHero(tile, true));

            tile.addEventListener("keydown", (e) => {
                const visibleTiles = allTiles.filter((t) => !t.hidden);
                const curVisIdx = visibleTiles.indexOf(tile);
                if (curVisIdx === -1) return;

                let nextTile = null;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    nextTile = visibleTiles[(curVisIdx + 1) % visibleTiles.length];
                } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    nextTile = visibleTiles[(curVisIdx - 1 + visibleTiles.length) % visibleTiles.length];
                }

                if (nextTile) {
                    e.preventDefault();
                    syncTileToHero(nextTile, true);
                    nextTile.focus();
                }
            });
        });

        // 8. Sự kiện trên Custom Dropdown chọn sự kiện (Kiểu A + Search + 3 Tabs)
        if (customDropdown) {
            const summaryEl = customDropdown.querySelector("summary");
            customDropdown.addEventListener("toggle", () => {
                summaryEl?.setAttribute("aria-expanded", String(customDropdown.open));
                if (customDropdown.open) {
                    renderCustomPickerOptions();
                }
            });

            pickerSearchInput?.addEventListener("input", () => {
                renderCustomPickerOptions();
            });

            pickerTabs.forEach((tab) => {
                tab.addEventListener("click", (e) => {
                    e.stopPropagation();
                    app.dataset.pickerTab = tab.dataset.pickerFilter || "upcoming";
                    pickerTabs.forEach((t) => {
                        const isMatch = t === tab;
                        t.classList.toggle("is-active", isMatch);
                        t.setAttribute("aria-selected", String(isMatch));
                        t.setAttribute("tabindex", isMatch ? "0" : "-1");
                    });
                    renderCustomPickerOptions();
                });
            });

            pickerListEl?.addEventListener("click", (e) => {
                const optBtn = e.target.closest("[data-pick-event-id]");
                if (!optBtn) return;
                e.stopPropagation();

                const chosenId = optBtn.dataset.pickEventId;
                const targetTile = allTiles.find((t) => t.dataset.eventId === chosenId);
                customDropdown.removeAttribute("open");

                if (!targetTile) return;

                if (targetTile.hidden) {
                    app.dataset.expanded = "true";
                    app.dataset.activeFilter = "all";
                    app.dataset.activeMonth = "all";
                    applyGridFilters();
                }

                syncTileToHero(targetTile, true);

                if (scrollViewport) {
                    const topPos =
                        targetTile.offsetTop -
                        scrollViewport.offsetTop -
                        scrollViewport.clientHeight / 2 +
                        targetTile.clientHeight / 2;
                    scrollViewport.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
                }
            });
        }

        // 9. Hàm lọc O(n) trong 1 vòng lặp duy nhất
        const applyGridFilters = () => {
            const { activeFilter = "all", activeMonth = "all", expanded } = app.dataset;
            const isExpanded = expanded === "true";

            const now = new Date();
            const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
            const isFilteringSpecific = activeFilter !== "all" || activeMonth !== "all";

            const matchingAll = [];
            const visibleTiles = [];

            let countMonthAll = 0;
            let countMonthLunar = 0;
            let countMonthSolar = 0;
            let countMonthUpcoming = 0;

            allTiles.forEach((tile) => {
                const { calendarType, month, date = "", extra } = tile.dataset;

                const isBelongToMonth = activeMonth === "all" || String(month) === String(activeMonth);
                if (isBelongToMonth) {
                    countMonthAll++;
                    if (calendarType === "lunar") countMonthLunar++;
                    if (calendarType === "solar") countMonthSolar++;
                    if (date >= todayIso) countMonthUpcoming++;
                }

                let matchesCriteria = isBelongToMonth;
                if (activeFilter === "lunar" && calendarType !== "lunar") matchesCriteria = false;
                if (activeFilter === "solar" && calendarType !== "solar") matchesCriteria = false;
                if (activeFilter === "upcoming" && date < todayIso) matchesCriteria = false;

                if (matchesCriteria) {
                    matchingAll.push(tile);
                    const shouldShow = isFilteringSpecific || isExpanded || extra !== "true";
                    tile.hidden = !shouldShow;
                    if (shouldShow) visibleTiles.push(tile);
                } else {
                    tile.hidden = true;
                }
            });

            document.getElementById("count-filter-all").textContent = String(countMonthAll);
            document.getElementById("count-filter-lunar").textContent = String(countMonthLunar);
            document.getElementById("count-filter-solar").textContent = String(countMonthSolar);
            document.getElementById("count-filter-upcoming").textContent = String(countMonthUpcoming);

            syncBentoRowFill(visibleTiles);

            const emptyStateEl = document.getElementById("festival-empty-state");
            if (emptyStateEl) emptyStateEl.hidden = visibleTiles.length > 0;

            const hasActiveVisible = visibleTiles.some((t) => t.classList.contains("is-active"));
            if (!hasActiveVisible && visibleTiles.length > 0) {
                syncTileToHero(visibleTiles[0], false);
            }

            const resetBtn = document.getElementById("festival-reset-btn");
            if (resetBtn) {
                resetBtn.hidden = activeMonth === "all" && activeFilter === "all";
                if (!resetBtn.dataset.hasListener) {
                    resetBtn.addEventListener("click", () => {
                        app.dataset.activeFilter = "all";
                        filterBtns.forEach((b) => {
                            const isAll = b.dataset.festivalFilter === "all";
                            b.classList.toggle("is-active", isAll);
                            b.setAttribute("aria-pressed", String(isAll));
                        });
                        selectMonthTab(app.querySelector('[data-month-filter="all"]'), false);
                    });
                    resetBtn.dataset.hasListener = "true";
                }
            }

            if (moreBtn && moreLabel) {
                const hiddenExtraCount = matchingAll.length - visibleTiles.length;
                if (isFilteringSpecific || (hiddenExtraCount === 0 && !isExpanded)) {
                    moreBtn.hidden = true;
                } else {
                    moreBtn.hidden = false;
                    moreBtn.setAttribute("aria-expanded", String(isExpanded));
                    moreLabel.textContent = isExpanded
                        ? "Thu gọn danh sách sự kiện"
                        : `+ Xem thêm ${hiddenExtraCount} sự kiện khác trong năm`;
                }
            }

            if (totalCountEl) {
                totalCountEl.textContent = `Đang hiển thị ${visibleTiles.length} / ${matchingAll.length} sự kiện`;
            }
        };

        if (moreBtn) {
            moreBtn.addEventListener("click", () => {
                const nextExpanded = app.dataset.expanded !== "true";
                app.dataset.expanded = String(nextExpanded);
                applyGridFilters();
            });
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                app.dataset.activeFilter = btn.dataset.festivalFilter || "all";
                filterBtns.forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                applyGridFilters();
                if (scrollViewport) scrollViewport.scrollTo({ top: 0, behavior: "smooth" });
            });
        });

        const selectMonthTab = (targetTab, shouldFocus = false) => {
            if (!targetTab) return;
            const { monthFilter = "all", quarter = "all" } = targetTab.dataset;
            app.dataset.activeMonth = monthFilter;
            app.dataset.activeQuarter = quarter;

            monthTabs.forEach((tab) => {
                const isSelected = tab === targetTab;
                tab.classList.toggle("is-active", isSelected);
                tab.setAttribute("aria-selected", String(isSelected));
                tab.setAttribute("tabindex", isSelected ? "0" : "-1");
            });

            app.querySelectorAll(".festival-seasons-bento__quarter").forEach((qBox) => {
                qBox.classList.toggle("is-quarter-active", qBox.dataset.quarter === quarter);
            });

            applyGridFilters();
            if (scrollViewport) scrollViewport.scrollTo({ top: 0, behavior: "smooth" });
            if (shouldFocus) targetTab.focus();
        };

        monthTabs.forEach((tab, idx) => {
            tab.addEventListener("click", () => selectMonthTab(tab, false));
            tab.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % monthTabs.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                    nextIdx = (idx - 1 + monthTabs.length) % monthTabs.length;
                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectMonthTab(monthTabs[nextIdx], true);
                }
            });
        });

        // 10. Giới hạn chọn Năm trong phạm vi hợp lý (2025 - 2027)
        const updateFestivalYear = (newYear) => {
            const clampedYear = Math.min(2027, Math.max(2025, Number(newYear) || 2026));
            app.dataset.activeYear = String(clampedYear);

            document.getElementById("festival-heading-year").textContent = String(clampedYear);
            document.getElementById("festival-heading-year").setAttribute("datetime", String(clampedYear));
            document.getElementById("festival-year-label").textContent = `Năm ${clampedYear}`;

            if (yearDropdown) {
                yearDropdown.querySelectorAll(".month-cal__option").forEach((opt) => {
                    const isSel = Number(opt.dataset.year) === clampedYear;
                    opt.classList.toggle("is-selected", isSel);
                    opt.setAttribute("aria-selected", String(isSel));
                });
            }

            if (window.LunarEngine) {
                allTiles.forEach((tile) => {
                    const calType = tile.dataset.calendarType;
                    let sDay;
                    let sMonth;
                    let sYear = clampedYear;

                    if (calType === "lunar" && tile.dataset.lunarDay && tile.dataset.lunarMonth) {
                        const lDay = Number(tile.dataset.lunarDay);
                        const lMonth = Number(tile.dataset.lunarMonth);
                        const lYearForConvert = lMonth === 12 ? clampedYear - 1 : clampedYear;
                        const converted = window.LunarEngine.convertLunar2Solar(lDay, lMonth, lYearForConvert, 0);
                        if (converted && converted.sDay > 0) {
                            sDay = converted.sDay;
                            sMonth = converted.sMonth;
                            sYear = converted.sYear;
                        }
                    } else {
                        const [origD, origM] = String(tile.dataset.solar || "01/01")
                            .split("/")
                            .map(Number);
                        sDay = origD;
                        sMonth = origM;
                    }

                    if (sDay && sMonth) {
                        const isoStr = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;
                        const solarShort = `${pad(sDay)}/${pad(sMonth)}`;
                        const dateObj = new Date(sYear, sMonth - 1, sDay);
                        const weekdayStr = viWeekdayFormatter.format(dateObj);
                        const lunarObj = window.LunarEngine.convertSolar2Lunar(sDay, sMonth, sYear);
                        const lunarShort = `${pad(lunarObj.lunarDay)}/${pad(lunarObj.lunarMonth)}`;

                        tile.dataset.date = isoStr;
                        tile.dataset.solar = solarShort;
                        tile.dataset.lunar = lunarShort;
                        tile.dataset.weekday = weekdayStr;
                        tile.dataset.month = String(sMonth);

                        const linkTag = tile.querySelector("link[itemprop='url']");
                        if (linkTag) linkTag.setAttribute("href", `./day.html?date=${isoStr}`);

                        const badgeNum = tile.querySelector(".festival-tile__day-badge, .festival-tile__big-num");
                        if (badgeNum) badgeNum.textContent = solarShort;

                        const timeTag = tile.querySelector("time[itemprop='startDate']");
                        if (timeTag) timeTag.setAttribute("datetime", isoStr);
                    }
                });
            }

            renderCustomPickerOptions();
            applyGridFilters();

            const activeTile =
                allTiles.find((t) => t.dataset.eventId === app.dataset.activeEvent) || allTiles.find((t) => !t.hidden);
            if (activeTile) syncTileToHero(activeTile, true);
        };

        if (yearDropdown) {
            const summary = yearDropdown.querySelector("summary");
            yearDropdown.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(yearDropdown.open));
            });
            yearDropdown.addEventListener("click", (e) => {
                const opt = e.target.closest("[data-year]");
                if (!opt) return;
                e.stopPropagation();
                yearDropdown.removeAttribute("open");
                updateFestivalYear(Number(opt.dataset.year));
            });
        }

        if (prevYearBtn) {
            prevYearBtn.addEventListener("click", () => {
                updateFestivalYear(Number(app.dataset.activeYear || 2026) - 1);
            });
        }

        if (nextYearBtn) {
            nextYearBtn.addEventListener("click", () => {
                updateFestivalYear(Number(app.dataset.activeYear || 2026) + 1);
            });
        }

        renderCustomPickerOptions();
        applyGridFilters();

        const now = new Date();
        const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const upcomingDefaultTile =
            allTiles.find((t) => !t.hidden && (t.dataset.date || "") >= todayIso) ||
            allTiles.find((t) => t.dataset.eventId === "nha-giao-viet-nam") ||
            allTiles[0];

        if (upcomingDefaultTile) {
            syncTileToHero(upcomingDefaultTile, true);
        }

        if (countdownInterval) clearInterval(countdownInterval);
        countdownInterval = setInterval(tickMasterCountdown, 1000);
    };

    document.addEventListener("DOMContentLoaded", initFestivalCalendar);
    window.addEventListener("template-loaded", initFestivalCalendar);
})();
```

### footer.js

```js
// assets/js/footer.js
// Chuyên trách Footer (Bento 2 tầng): Đổi nhanh 5 Bản mệnh, Form nhận lịch có trạng thái lỗi/thành công,
// Mở Modal Đổi Ngày & Nút cuộn đầu trang — tương thích nạp động qua template-loaded
(() => {
    const syncFooterThemeDots = (activeTheme) => {
        document.querySelectorAll(".footer__element-dot").forEach((dot) => {
            const isMatch = dot.dataset.quickTheme === activeTheme;
            dot.classList.toggle("is-active", isMatch);
            dot.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const initFooter = () => {
        const footer = document.getElementById("footer");
        if (!footer || !footer.querySelector(".footer__top-tier")) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        syncFooterThemeDots(activeTheme);

        // Chặn gắn trùng listener khi nhiều template cùng phát sự kiện template-loaded
        if (footer.dataset.footerBound === "true") return;
        footer.dataset.footerBound = "true";

        // Cập nhật năm hiện tại ở thanh bản quyền
        const yearEl = document.getElementById("footer-year");
        if (yearEl) {
            const currentYear = String(new Date().getFullYear());
            yearEl.textContent = currentYear;
            yearEl.setAttribute("datetime", currentYear);
        }

        // 1. Đổi nhanh 5 Bản mệnh Ngũ Hành
        footer.querySelectorAll(".footer__element-dot").forEach((dot) => {
            dot.addEventListener("click", () => {
                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(dot.dataset.quickTheme);
                }
            });
        });

        // 2. Cuộn mượt lên đầu trang
        const scrollTopBtn = footer.querySelector('[data-footer-action="scroll-top"]');
        scrollTopBtn?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        // 3. Mở Modal Đổi Ngày Âm ⇄ Dương
        const converterBtn = footer.querySelector('[data-footer-action="open-converter"]');
        converterBtn?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") {
                window.openConverterModal(true);
            } else {
                document.getElementById("widget-trigger-btn")?.click();
            }
        });

        // 4. Xử lý Form nhận lịch ngày tốt (Phân biệt màu lỗi / thành công + aria-invalid)
        const newsletterForm = document.getElementById("footer-newsletter-form");
        const emailInput = document.getElementById("footer-email");
        const feedbackEl = document.getElementById("footer-form-feedback");

        const setFeedback = (message, status) => {
            if (!feedbackEl) return;
            feedbackEl.hidden = !message;
            feedbackEl.textContent = message;
            feedbackEl.classList.remove("footer__feedback--success", "footer__feedback--error");
            if (status) feedbackEl.classList.add(`footer__feedback--${status}`);
        };

        emailInput?.addEventListener("input", () => {
            if (emailInput.getAttribute("aria-invalid") === "true") {
                emailInput.setAttribute("aria-invalid", "false");
                setFeedback("", null);
            }
        });

        newsletterForm?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!emailInput) return;

            const value = emailInput.value.trim();
            if (!value || !emailInput.checkValidity()) {
                emailInput.setAttribute("aria-invalid", "true");
                setFeedback("Vui lòng nhập địa chỉ email hợp lệ!", "error");
                emailInput.focus();
                return;
            }

            emailInput.setAttribute("aria-invalid", "false");
            setFeedback("Đăng ký nhận lịch ngày tốt thành công!", "success");
            emailInput.value = "";
        });
    };

    window.addEventListener("theme-changed", (e) => {
        if (e.detail?.theme) syncFooterThemeDots(e.detail.theme);
    });

    document.addEventListener("DOMContentLoaded", initFooter);
    window.addEventListener("template-loaded", initFooter);
})();
```

### header.js

```js
// assets/js/header.js
// Chuyên trách duy nhất Header: Sticky Scroll, Đồng hồ thời gian thực, Dropdown Ngôn ngữ & Theme Ngũ hành
(() => {
    const THEME_STORAGE_KEY = "feng_shui_theme";
    let isHeaderGlobalBound = false;
    let clockTimer = null;

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "earth";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const applyTheme = (selectedTheme) => {
        if (!selectedTheme) return;
        document.documentElement.setAttribute("data-theme", selectedTheme);
        localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);

        document.querySelectorAll(".header__theme-btn").forEach((btn) => {
            const isMatch = btn.dataset.theme === selectedTheme;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(Boolean(isMatch)));
        });

        window.dispatchEvent(new CustomEvent("theme-changed", { detail: { theme: selectedTheme } }));
    };

    window.setFengShuiTheme = applyTheme;

    const updateHeaderClock = () => {
        const dateEl = document.getElementById("current-date");
        const timeEl = document.getElementById("current-time");
        if (!dateEl || !timeEl) return;

        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");

        const dd = pad(now.getDate());
        const mm = pad(now.getMonth() + 1);
        const yyyy = now.getFullYear();
        const hh = pad(now.getHours());
        const min = pad(now.getMinutes());
        const ss = pad(now.getSeconds());

        dateEl.textContent = `${dd}/${mm}/${yyyy}`;
        dateEl.setAttribute("datetime", `${yyyy}-${mm}-${dd}`);
        timeEl.textContent = `${hh}:${min}:${ss}`;
        timeEl.setAttribute("datetime", `${hh}:${min}:${ss}`);
    };

    const initHeader = () => {
        const header = document.getElementById("header") || document.getElementById("site-header");
        if (!header) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        const dropdowns = header.querySelectorAll(".js-header-dropdown");
        const themeBtns = header.querySelectorAll(".header__theme-btn");

        header.classList.toggle("header--scrolled", window.scrollY > 10);

        dropdowns.forEach((current) => {
            current.ontoggle = () => {
                if (current.open) {
                    document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                }
            };
        });

        themeBtns.forEach((btn) => {
            const isCurrent = btn.dataset.theme === activeTheme;
            btn.classList.toggle("is-active", isCurrent);
            btn.setAttribute("aria-pressed", String(isCurrent));

            btn.onclick = () => {
                applyTheme(btn.dataset.theme);
                btn.closest("details")?.removeAttribute("open");
            };
        });

        updateHeaderClock();
        if (clockTimer) clearInterval(clockTimer);
        clockTimer = setInterval(updateHeaderClock, 1000);
    };

    const bindHeaderGlobalListeners = () => {
        if (isHeaderGlobalBound) return;
        isHeaderGlobalBound = true;

        window.addEventListener(
            "scroll",
            () => {
                const header = document.getElementById("header") || document.getElementById("site-header");
                if (header) {
                    header.classList.toggle("header--scrolled", window.scrollY > 10);
                }
            },
            { passive: true },
        );

        document.addEventListener("click", (e) => {
            document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((dropdown) => {
                if (!dropdown.contains(e.target)) dropdown.removeAttribute("open");
            });
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((dropdown) => {
                    dropdown.removeAttribute("open");
                });
            }
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        bindHeaderGlobalListeners();
        initHeader();
    });

    window.addEventListener("template-loaded", initHeader);
})();
```

### iching-detail.js

```js
// assets/js/iching-detail.js
// Đồng bộ schema ./api/iching.json & ./api/iching-cards.json — tái sử dụng window.AppUtils
(() => {
    const {
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        bindShareButton,
        createLightbox,
    } = window.AppUtils;

    const CARD_IMG_EXT = "webp";
    const ICHING_ICON_DIR = "./assets/icons/iching";

    const ELEMENT_LABEL_VN = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    let mergedHexagrams = [];
    let activeHex = null;
    let activeFilter = "all";

    const getFallbackSvgUrl = (hex) => `${ICHING_ICON_DIR}/${hex.iconSlug}.svg`;
    const getDetailHref = (hex) => `./iching-detail.html?slug=${encodeURIComponent(hex.cardSlug)}&num=${hex.id}`;

    const mergeIchingDatasets = (baseList, cardList) => {
        const cardById = new Map((Array.isArray(cardList) ? cardList : []).map((c) => [Number(c.id), c]));

        return (Array.isArray(baseList) ? baseList : []).map((base) => {
            const id = Number(base.id || base.number);
            const card = cardById.get(id) || null;

            const upper = card?.trigrams?.upper || base.trigrams?.upper || {};
            const lower = card?.trigrams?.lower || base.trigrams?.lower || {};
            const element = card?.element || base.element || "metal";
            const statusCode = card?.status?.code || base.fortune?.level || "binh_hoa";
            const statusLabel = card?.status?.label || base.fortune?.label || "Bình Hòa";
            const hasCardArt = Boolean(card?.artwork?.image_base);

            const cardImgUrl = hasCardArt
                ? resolveAssetUrl(card.artwork.image_base, CARD_IMG_EXT)
                : `${ICHING_ICON_DIR}/${base.slug}.svg`;

            return {
                id,
                numberStr: pad(id),
                iconSlug: base.slug || pad(id),
                cardSlug: card?.slug || base.slug || pad(id),
                unicode: base.unicode || "",
                element,
                elementLabel: ELEMENT_LABEL_VN[element] || "Ngũ Hành",
                shortName: base.name?.short || card?.name || `Quẻ ${id}`,
                fullName: card?.name || base.name?.full || `Quẻ ${id}`,
                alias: card?.alias || base.name?.alias || "",
                hanziShort: card?.chinese?.short || base.name?.hanzi || "",
                hanziFull: card?.chinese?.full || card?.chinese?.short || base.name?.hanzi || "",
                lines: Array.isArray(base.lines)
                    ? base.lines
                    : String(card?.line_code || "111111")
                          .split("")
                          .map(Number),
                lineCode: card?.line_code || base.code || "111111",
                upper: {
                    name: upper.name || "",
                    nature: upper.nature || "",
                    symbol: upper.symbol || "",
                    code: upper.code || "",
                },
                lower: {
                    name: lower.name || "",
                    nature: lower.nature || "",
                    symbol: lower.symbol || "",
                    code: lower.code || "",
                },
                statusCode,
                statusLabel,
                hexagramImages: Array.isArray(card?.hexagram_images) ? card.hexagram_images : [],
                keywords: Array.isArray(card?.keywords) && card.keywords.length ? card.keywords : base.keywords || [],
                coupletOpening: card?.couplet?.opening || "",
                coupletClosing: card?.couplet?.closing || "",
                judgment: base.meaning?.judgment || "",
                symbolism: base.meaning?.symbolism || "",
                advice: card?.advice || base.meaning?.advice || "",
                hasCardArt,
                cardImgUrl,
                cardAlt:
                    card?.artwork?.alt || `Thẻ bài Kinh Dịch Quẻ ${pad(id)}: ${card?.name || base.name?.full || ""}`,
                focalObject: card?.artwork?.focal_object || "",
            };
        });
    };

    const renderHexLines = (lines) => {
        const stackEl = document.getElementById("icd-lines-stack");
        if (!stackEl || !Array.isArray(lines)) return;

        stackEl.innerHTML = [...lines]
            .reverse()
            .map((bit, idx) =>
                bit === 1
                    ? `<div class="util-hex-line util-hex-line--yang" style="animation-delay:${idx * 0.04}s"><span></span></div>`
                    : `<div class="util-hex-line util-hex-line--yin" style="animation-delay:${idx * 0.04}s"><span></span><span></span></div>`,
            )
            .join("");
    };

    const renderRelatedHexagrams = (hex) => {
        const gridEl = document.getElementById("icd-related-grid");
        if (!gridEl || !Array.isArray(hex.lines) || hex.lines.length !== 6) return;

        const findByLines = (arr) => mergedHexagrams.find((h) => h.lines.join("") === arr.join(""));

        const hoLines = [hex.lines[1], hex.lines[2], hex.lines[3], hex.lines[2], hex.lines[3], hex.lines[4]];
        const thacLines = hex.lines.map((b) => (b ? 0 : 1));
        const tongLines = [...hex.lines].reverse();

        const variants = [
            { role: "Hỗ Quái", desc: "Diễn biến ẩn", hex: findByLines(hoLines) },
            { role: "Thác Quái", desc: "Mặt đối lập", hex: findByLines(thacLines) },
            { role: "Tống Quái", desc: "Góc nhìn đảo ngược", hex: findByLines(tongLines) },
        ].filter((v) => Boolean(v.hex));

        gridEl.innerHTML = variants
            .map(({ role, desc, hex: target }) => {
                const fallbackSvg = getFallbackSvgUrl(target);
                const trigramSymbols =
                    target.upper.symbol && target.lower.symbol ? `${target.upper.symbol}${target.lower.symbol}` : "";

                return `
                    <a
                        href="${getDetailHref(target)}"
                        class="util-hex-card"
                        data-element="${target.element}"
                        data-status-code="${target.statusCode}"
                        title="${role} (${desc}): Quẻ #${target.numberStr} ${escapeHtml(target.fullName)}"
                    >
                        <div class="util-hex-card__thumb ${target.hasCardArt ? "" : "is-fallback-svg"}">
                            <img
                                src="${target.cardImgUrl}"
                                alt="${escapeHtml(target.cardAlt)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                onerror="this.onerror=null;this.src='${fallbackSvg}';this.closest('.util-hex-card__thumb')?.classList.add('is-fallback-svg');"
                            />
                        </div>
                        <div class="util-hex-card__body">
                            <div class="util-tr-card__meta">
                                <span class="util-tr-card__num">
                                    ${role} • #${target.numberStr}${trigramSymbols ? ` • ${trigramSymbols}` : ""}
                                </span>
                                <span class="util-hex-card__status-tag" data-status-code="${target.statusCode}">
                                    ${escapeHtml(target.statusLabel)}
                                </span>
                            </div>
                            <div class="util-hex-card__title-row">
                                <strong class="util-hex-card__title">${escapeHtml(target.fullName)}</strong>
                                ${
                                    target.hanziShort
                                        ? `<span class="util-hex-card__hanzi" lang="zh-Hant">${escapeHtml(target.hanziShort)}</span>`
                                        : ""
                                }
                            </div>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const matchesStatusFilter = (hex, filterVal) => {
        if (!filterVal || filterVal === "all") return true;
        return hex.statusCode === filterVal || hex.statusLabel === filterVal;
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("icd-sidebar-list");
        const countEl = document.getElementById("icd-sidebar-count");
        const searchVal = (document.getElementById("icd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = mergedHexagrams.filter((h) => {
            if (!matchesStatusFilter(h, activeFilter)) return false;
            if (searchVal) {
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
                    h.keywords.join(" "),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} quẻ`;

        listEl.innerHTML = filtered
            .map((h) => {
                const isCurrent = activeHex && h.id === activeHex.id;
                return `
                    <a
                        href="${getDetailHref(h)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-status-code="${h.statusCode}"
                        data-element="${h.element}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Quẻ #${h.numberStr}: ${escapeHtml(h.fullName)}"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>Quẻ</small>
                            <strong>${h.numberStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">
                                ${escapeHtml(h.fullName)}
                                ${h.hanziShort ? `<span lang="zh-Hant"> (${escapeHtml(h.hanziShort)})</span>` : ""}
                            </strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(h.statusLabel)} • ${escapeHtml(h.elementLabel)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        scrollActiveIntoView(listEl);
    };

    const renderActiveHexagram = (hex) => {
        if (!hex) return;
        activeHex = hex;

        const fallbackSvg = getFallbackSvgUrl(hex);

        document.title = `Quẻ ${hex.numberStr}: ${hex.fullName} - Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta && hex.advice) {
            descMeta.content = `Luận giải Quẻ ${hex.numberStr} ${hex.fullName} (${hex.statusLabel} • ${hex.elementLabel}): ${hex.advice}`;
        }

        // Prev / Next
        const idx = mergedHexagrams.findIndex((h) => h.id === hex.id);
        const prevHex = mergedHexagrams[(idx - 1 + mergedHexagrams.length) % mergedHexagrams.length];
        const nextHex = mergedHexagrams[(idx + 1) % mergedHexagrams.length];

        if (prevHex) {
            const prevBtn = document.getElementById("icd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevHex);
                prevBtn.title = `Quẻ trước: #${prevHex.numberStr} ${prevHex.fullName}`;
            }
        }
        if (nextHex) {
            const nextBtn = document.getElementById("icd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextHex);
                nextBtn.title = `Quẻ tiếp: #${nextHex.numberStr} ${nextHex.fullName}`;
            }
        }

        setText("icd-num-badge", `Quẻ số ${hex.numberStr}`);
        const fortuneBadge = document.getElementById("icd-fortune-badge");
        if (fortuneBadge) {
            fortuneBadge.textContent = hex.statusLabel;
            fortuneBadge.dataset.statusCode = hex.statusCode;
        }

        // Thẻ bài 2:3 (800x1200) & data-* chuẩn hóa
        const cardShell = document.getElementById("icd-card-shell");
        const cardFigure = document.getElementById("icd-card-figure");
        const heroImg = document.getElementById("icd-hero-svg");
        const hanziEl = document.getElementById("icd-card-hanzi");
        const focalEl = document.getElementById("icd-card-focal");

        if (cardShell) {
            cardShell.dataset.hexId = hex.numberStr;
            cardShell.dataset.hexSlug = hex.cardSlug;
            cardShell.dataset.element = hex.element;
            cardShell.dataset.fortuneCode = hex.statusCode;
            cardShell.dataset.maHao = hex.lineCode;
            cardShell.classList.toggle("is-fallback-art", !hex.hasCardArt);
        }

        setText("icd-card-num", `#${hex.numberStr}`);
        const cardStatusEl = document.getElementById("icd-card-status");
        if (cardStatusEl) {
            cardStatusEl.textContent = hex.statusLabel;
            cardStatusEl.dataset.statusCode = hex.statusCode;
        }
        setText("icd-card-title", hex.fullName);

        if (hanziEl) {
            if (hex.hanziFull) {
                hanziEl.textContent = hex.hanziFull;
                hanziEl.title = `Hán tự đầy đủ: ${hex.hanziFull} (${hex.fullName})`;
                hanziEl.hidden = false;
            } else {
                hanziEl.hidden = true;
            }
        }

        if (focalEl) {
            if (hex.focalObject) {
                focalEl.textContent = hex.focalObject;
                focalEl.hidden = false;
            } else {
                focalEl.hidden = true;
            }
        }

        const lightboxCaption = hex.focalObject
            ? `Quẻ ${hex.numberStr}: ${hex.fullName}${hex.hanziFull ? ` (${hex.hanziFull})` : ""} — ${hex.focalObject}`
            : `Quẻ ${hex.numberStr}: ${hex.fullName}`;

        if (heroImg) {
            heroImg.onerror = () => {
                heroImg.onerror = null;
                heroImg.src = fallbackSvg;
                cardShell?.classList.add("is-fallback-art");
                if (cardFigure) cardFigure.dataset.fullSrc = fallbackSvg;
            };
            heroImg.src = hex.cardImgUrl;
            heroImg.alt = hex.cardAlt;
            heroImg.width = 800;
            heroImg.height = 1200;
        }

        if (cardFigure) {
            cardFigure.dataset.fullSrc = hex.cardImgUrl;
            cardFigure.dataset.caption = lightboxCaption;
            cardFigure.setAttribute("aria-label", `Phóng to thẻ bài ${lightboxCaption}`);
            cardFigure.title = `Bấm hoặc nhấn Enter để phóng to — ${lightboxCaption}`;
        }

        const keywordsMeta = document.getElementById("icd-schema-keywords");
        if (keywordsMeta) keywordsMeta.content = hex.keywords.join(", ");

        // Cột phải Hero
        setText(
            "icd-trigrams-eyebrow",
            `Thượng ${hex.upper.symbol} ${hex.upper.name} (${hex.upper.nature}) • Hạ ${hex.lower.symbol} ${hex.lower.name} (${hex.lower.nature})`,
        );

        const mainTitleEl = document.getElementById("icd-main-title");
        if (mainTitleEl) {
            mainTitleEl.innerHTML = hex.hanziShort
                ? `Quẻ ${hex.numberStr}: ${escapeHtml(hex.fullName)} <small lang="zh-Hant">(${escapeHtml(hex.hanziShort)})</small>`
                : `Quẻ ${hex.numberStr}: ${escapeHtml(hex.fullName)}`;
        }
        setText("icd-full-name", `${hex.alias ? `${hex.alias} • ` : ""}${hex.elementLabel} • Mã hào ${hex.lineCode}`);

        const metaBox = document.getElementById("icd-card-meta-box");
        const omenListEl = document.getElementById("icd-omen-list");
        const kwListEl = document.getElementById("icd-keywords-list");
        if (metaBox && omenListEl && kwListEl) {
            if (hex.hexagramImages.length || hex.keywords.length) {
                omenListEl.innerHTML = hex.hexagramImages
                    .map((o) => `<span class="iching-card-meta__omen-pill">✦ ${escapeHtml(o)}</span>`)
                    .join("");
                kwListEl.innerHTML = hex.keywords
                    .map((k) => `<li class="iching-card-meta__keyword">${escapeHtml(k)}</li>`)
                    .join("");
                metaBox.hidden = false;
            } else {
                metaBox.hidden = true;
            }
        }

        const pairWrapper = document.getElementById("icd-pair-wrapper");
        if (pairWrapper) {
            if (hex.coupletOpening || hex.coupletClosing) {
                setText("icd-pair-left", hex.coupletOpening);
                setText("icd-pair-right", hex.coupletClosing);
                pairWrapper.hidden = false;
            } else {
                pairWrapper.hidden = true;
            }
        }

        setText("icd-hero-quote", hex.judgment);
        setText("icd-body-judgment", hex.judgment);
        setText("icd-body-image", hex.symbolism);
        setText("icd-body-advice", hex.advice);

        // 4 thẻ thông số cấu trúc
        const yangCount = hex.lines.filter((b) => b === 1).length;
        const yinCount = 6 - yangCount;
        setText("icd-stat-num", `Quẻ #${hex.numberStr} / 64`);
        setText("icd-stat-short", `${hex.elementLabel} • Quẻ ${hex.shortName}`);
        setText("icd-stat-fortune", hex.statusLabel);
        setText("icd-stat-ratio", `${yangCount} Dương • ${yinCount} Âm`);

        setText("icd-stat-lower", `${hex.lower.symbol} ${hex.lower.name} (${hex.lower.nature})`);
        setText(
            "icd-stat-lower-sub",
            hex.lower.code ? `Mã hào: ${hex.lower.code} • Hào 1 – 2 – 3` : "Hào 1 – 2 – 3 (Nền tảng)",
        );
        setText("icd-stat-upper", `${hex.upper.symbol} ${hex.upper.name} (${hex.upper.nature})`);
        setText(
            "icd-stat-upper-sub",
            hex.upper.code ? `Mã hào: ${hex.upper.code} • Hào 4 – 5 – 6` : "Hào 4 – 5 – 6 (Biểu hiện)",
        );

        renderHexLines(hex.lines);
        renderRelatedHexagrams(hex);
        renderSidebarList();
    };

    const initIchingDetailPage = async () => {
        const lightbox = createLightbox();

        const [baseRes, cardRes] = await Promise.all([
            fetch("./api/iching.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
            fetch("./api/iching-cards.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
        ]);

        mergedHexagrams = mergeIchingDatasets(baseRes, cardRes);
        if (!mergedHexagrams.length) return;

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const numParam = Number(params.get("num")) || 0;

        const targetHex =
            (numParam && mergedHexagrams.find((h) => h.id === numParam)) ||
            mergedHexagrams.find((h) => h.cardSlug === slugParam || h.iconSlug === slugParam) ||
            mergedHexagrams.find((h) => h.id === 14) ||
            mergedHexagrams[0];

        renderActiveHexagram(targetHex);

        // Mở Lightbox khi bấm hoặc nhấn Enter/Space vào thẻ bài
        const cardFigure = document.getElementById("icd-card-figure");
        const openHeroLightbox = () => {
            const heroImg = document.getElementById("icd-hero-svg");
            const imgSrc = heroImg?.currentSrc || heroImg?.src || cardFigure?.dataset.fullSrc;
            lightbox.open(imgSrc, cardFigure?.dataset.caption || "", { defaultAlt: "Thẻ bài Kinh Dịch" });
        };

        cardFigure?.addEventListener("click", openHeroLightbox);
        bindActivateKey(cardFigure, openHeroLightbox);

        document.getElementById("icd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#icd-sidebar-filters [data-icd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.icdFilter || "all";
                document.querySelectorAll("#icd-sidebar-filters [data-icd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        bindShareButton("icd-share-btn", "icd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initIchingDetailPage);
})();
```

### lunar-engine.js

```js
// assets/js/lunar-engine.js
// Lõi tính toán dùng chung (Service Layer): Đổi Âm <-> Dương 2 chiều, Can Chi, Nạp Âm, Tiết Khí, 12 Trực & 6 Giờ Hoàng Đạo
(() => {
    const INT = (d) => Math.floor(d);
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const enWeekdayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long" });
    const enMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "long" });

    const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const ZODIAC_FILES = [
        "mouse",
        "buffalo",
        "tiger",
        "cat",
        "dragon",
        "snake",
        "horse",
        "goat",
        "monkey",
        "rooster",
        "dog",
        "pig",
    ];

    const VI_TRADITIONAL_SOLAR_MONTHS = [
        "",
        "THÁNG MỘT",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG MƯỜI HAI",
    ];

    const VI_TRADITIONAL_LUNAR_MONTHS = [
        "",
        "THÁNG GIÊNG",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG CHẠP",
    ];

    const HOUR_SLOTS = [
        { index: 0, key: "ty", vn: "Tý", range: "23:00 - 01:00", shortRange: "Tý (23-1)", icon: "mouse.svg" },
        { index: 1, key: "suu", vn: "Sửu", range: "01:00 - 03:00", shortRange: "Sửu (1-3)", icon: "buffalo.svg" },
        { index: 2, key: "dan", vn: "Dần", range: "03:00 - 05:00", shortRange: "Dần (3-5)", icon: "tiger.svg" },
        { index: 3, key: "mao", vn: "Mão", range: "05:00 - 07:00", shortRange: "Mão (5-7)", icon: "cat.svg" },
        { index: 4, key: "thin", vn: "Thìn", range: "07:00 - 09:00", shortRange: "Thìn (7-9)", icon: "dragon.svg" },
        { index: 5, key: "ty_snake", vn: "Tỵ", range: "09:00 - 11:00", shortRange: "Tỵ (9-11)", icon: "snake.svg" },
        { index: 6, key: "ngo", vn: "Ngọ", range: "11:00 - 13:00", shortRange: "Ngọ (11-13)", icon: "horse.svg" },
        { index: 7, key: "mui", vn: "Mùi", range: "13:00 - 15:00", shortRange: "Mùi (13-15)", icon: "goat.svg" },
        { index: 8, key: "than", vn: "Thân", range: "15:00 - 17:00", shortRange: "Thân (15-17)", icon: "monkey.svg" },
        { index: 9, key: "dau", vn: "Dậu", range: "17:00 - 19:00", shortRange: "Dậu (17-19)", icon: "rooster.svg" },
        { index: 10, key: "tuat", vn: "Tuất", range: "19:00 - 21:00", shortRange: "Tuất (19-21)", icon: "dog.svg" },
        { index: 11, key: "hoi", vn: "Hợi", range: "21:00 - 23:00", shortRange: "Hợi (21-23)", icon: "pig.svg" },
    ];

    const GOOD_HOUR_INDICES = {
        0: [0, 1, 3, 6, 8, 9],
        6: [0, 1, 3, 6, 8, 9],
        1: [2, 3, 5, 8, 10, 11],
        7: [2, 3, 5, 8, 10, 11],
        2: [0, 1, 4, 5, 7, 10],
        8: [0, 1, 4, 5, 7, 10],
        3: [0, 2, 3, 6, 7, 9],
        9: [0, 2, 3, 6, 7, 9],
        4: [2, 4, 5, 8, 9, 11],
        10: [2, 4, 5, 8, 9, 11],
        5: [1, 4, 6, 7, 10, 11],
        11: [1, 4, 6, 7, 10, 11],
    };

    const NAP_AM_LIST = [
        "Hải Trung Kim",
        "Lư Trung Hỏa",
        "Đại Lâm Mộc",
        "Lộ Bàng Thổ",
        "Kiếm Phong Kim",
        "Sơn Đầu Hỏa",
        "Giản Hạ Thủy",
        "Thành Đầu Thổ",
        "Bạch Lạp Kim",
        "Dương Liễu Mộc",
        "Tuyền Trung Thủy",
        "Ốc Thượng Thổ",
        "Tích Lịch Hỏa",
        "Tùng Bách Mộc",
        "Trường Lưu Thủy",
        "Sa Trung Kim",
        "Sơn Hạ Hỏa",
        "Bình Địa Mộc",
        "Bích Thượng Thổ",
        "Kim Bạch Kim",
        "Phú Đăng Hỏa",
        "Thiên Hà Thủy",
        "Đại Trạch Thổ",
        "Thoa Xuyến Kim",
        "Tang Đố Mộc",
        "Đại Khê Thủy",
        "Sa Trung Thổ",
        "Thiên Thượng Hỏa",
        "Thạch Lựu Mộc",
        "Đại Hải Thủy",
    ];

    const TRUC_LIST = [
        {
            name: "Kiến",
            short: "Tốt xuất hành, khai trương",
            desc: "Tốt cho xuất hành, khai trương, giá thú; kỵ động thổ, đào đất.",
        },
        {
            name: "Trừ",
            short: "Tốt cầu an, giải trừ xấu",
            desc: "Tốt cho cầu an, dọn dẹp, giải trừ điều xấu, khám chữa bệnh.",
        },
        {
            name: "Mãn",
            short: "Tốt cầu tài, khai trương",
            desc: "Tốt cho tế tự, cầu tài, khai trương, xuất hành, sửa kho.",
        },
        {
            name: "Bình",
            short: "Tốt tu tạo, nhập trạch",
            desc: "Tốt cho tu tạo, sửa chữa, nhập trạch, cưới gả, giao dịch.",
        },
        {
            name: "Định",
            short: "Tốt ký kết, cầu danh",
            desc: "Tốt cho ký kết, thương lượng, cầu danh, nhập học, làm chuồng trại.",
        },
        {
            name: "Chấp",
            short: "Tốt xây dựng, tu bổ",
            desc: "Tốt cho xây dựng, tu bổ, tuyển dụng; kỵ xuất hành đi xa.",
        },
        {
            name: "Phá",
            short: "Hợp dỡ bỏ cũ, chữa bệnh",
            desc: "Chỉ hợp dỡ bỏ nhà cũ, chữa bệnh; kỵ khai trương, cưới hỏi.",
        },
        {
            name: "Nguy",
            short: "Nên cẩn trọng việc lớn",
            desc: "Xấu cho mọi việc lớn. Nên cẩn thận, đề phòng nguy hiểm, tai nạn.",
        },
        {
            name: "Thành",
            short: "Tốt khai trương, cưới gả",
            desc: "Tốt cho khai trương, nhập học, cưới gả, dọn nhà, xuất hành.",
        },
        {
            name: "Thu",
            short: "Tốt thu hoạch, tích trữ",
            desc: "Tốt cho thu hoạch, cất trữ, mua sắm tài sản; kỵ an táng.",
        },
        {
            name: "Khai",
            short: "Khởi đầu đại cát",
            desc: "Tốt cho khai trương, động thổ, cưới hỏi, xuất hành, nhậm chức.",
        },
        {
            name: "Bế",
            short: "Hợp tu dưỡng, bồi đắp",
            desc: "Hợp đắp đê, lấp lỗ, tu dưỡng; kỵ khai trương, xuất hành, động thổ.",
        },
    ];

    const AGE_HARMONY_MAP = {
        0: { good: "Thìn, Thân, Sửu", bad: "Ngọ, Mùi, Mão" },
        1: { good: "Tỵ, Dậu, Tý", bad: "Mùi, Ngọ, Tuất" },
        2: { good: "Ngọ, Tuất, Hợi", bad: "Thân, Tỵ, Hợi" },
        3: { good: "Mùi, Hợi, Tuất", bad: "Dậu, Tý, Thìn" },
        4: { good: "Tý, Thân, Dậu", bad: "Tuất, Mão, Thìn" },
        5: { good: "Sửu, Dậu, Thân", bad: "Hợi, Dần, Thân" },
        6: { good: "Dần, Tuất, Mùi", bad: "Tý, Sửu, Mão" },
        7: { good: "Mão, Hợi, Ngọ", bad: "Sửu, Tý, Tuất" },
        8: { good: "Tý, Thìn, Tỵ", bad: "Dần, Hợi, Tỵ" },
        9: { good: "Sửu, Tỵ, Thìn", bad: "Mão, Tuất, Dậu" },
        10: { good: "Dần, Ngọ, Mão", bad: "Thìn, Sửu, Mùi" },
        11: { good: "Mão, Mùi, Dần", bad: "Tỵ, Thân, Hợi" },
    };

    const SOLAR_HOLIDAYS = {
        "1/1": "Tết DL",
        "14/2": "Valentine",
        "8/3": "Quốc tế PN",
        "30/4": "Giải phóng",
        "1/5": "Quốc tế LĐ",
        "1/6": "Thiếu nhi",
        "2/9": "Quốc khánh",
        "20/10": "PN Việt Nam",
        "20/11": "20/11",
        "22/12": "QĐND VN",
        "24/12": "Giáng sinh",
    };

    const LUNAR_HOLIDAYS = {
        "1/1": "Tết Nguyên Đán",
        "2/1": "Mùng 2 Tết",
        "3/1": "Mùng 3 Tết",
        "15/1": "Rằm Tháng Giêng",
        "3/3": "Tết Hàn Thực",
        "10/3": "Giỗ Tổ Hùng Vương",
        "15/4": "Lễ Phật Đản",
        "5/5": "Tết Đoan Ngọ",
        "15/7": "Lễ Vu Lan",
        "15/8": "Tết Trung Thu",
        "23/12": "Ông Công Ông Táo",
    };

    const jdFromDate = (dd, mm, yy) => {
        const a = INT((14 - mm) / 12);
        const y = yy + 4800 - a;
        const m = mm + 12 * a - 3;
        let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
        if (jd < 2299161) {
            jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
        }
        return jd;
    };

    const jdToDate = (jd) => {
        let a, b, c;
        if (jd > 2299160) {
            a = jd + 32044;
            b = INT((4 * a + 3) / 146097);
            c = a - INT((b * 146097) / 4);
        } else {
            b = 0;
            c = jd + 32082;
        }
        const d = INT((4 * c + 3) / 1461);
        const e = c - INT((1461 * d) / 4);
        const m = INT((5 * e + 2) / 153);
        const day = e - INT((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * INT(m / 10);
        const year = b * 100 + d - 4800 + INT(m / 10);
        return { sDay: day, sMonth: month, sYear: year };
    };

    const getNewMoonDay = (k, timeZone = 7) => {
        const T = k / 1236.85;
        const T2 = T * T;
        const T3 = T2 * T;
        const dr = Math.PI / 180;
        let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        let deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        const JdNew = Jd1 + C1 - deltat;
        return INT(JdNew + 0.5 + timeZone / 24);
    };

    const getSunLongitude = (jdn, timeZone = 7) => {
        const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
        const T2 = T * T;
        const dr = Math.PI / 180;
        const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
        let L = L0 + DL;
        L = L * dr;
        L = L - Math.PI * 2 * INT(L / (Math.PI * 2));
        return INT((L / Math.PI) * 6);
    };

    const getLunarMonth11 = (yy, timeZone = 7) => {
        const off = jdFromDate(31, 12, yy) - 2415021;
        const k = INT(off / 29.530588853);
        let nm = getNewMoonDay(k, timeZone);
        const sunLong = getSunLongitude(nm, timeZone);
        if (sunLong >= 9) {
            nm = getNewMoonDay(k - 1, timeZone);
        }
        return nm;
    };

    const getLeapMonthOffset = (a11, timeZone = 7) => {
        const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        let last = 0;
        let i = 1;
        let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        do {
            last = arc;
            i++;
            arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        } while (arc !== last && i < 14);
        return i - 1;
    };

    const convertSolar2Lunar = (dd, mm, yy, timeZone = 7) => {
        const dayNumber = jdFromDate(dd, mm, yy);
        const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
        let monthStart = getNewMoonDay(k + 1, timeZone);
        if (monthStart > dayNumber) {
            monthStart = getNewMoonDay(k, timeZone);
        }
        let nextMonthStart = getNewMoonDay(k + 1, timeZone);
        if (nextMonthStart <= monthStart) {
            nextMonthStart = getNewMoonDay(k + 2, timeZone);
        }
        const isFullMonth = nextMonthStart - monthStart === 30;

        let a11 = getLunarMonth11(yy, timeZone);
        let b11 = a11;
        let lunarYear;
        if (a11 >= monthStart) {
            lunarYear = yy;
            a11 = getLunarMonth11(yy - 1, timeZone);
        } else {
            lunarYear = yy + 1;
            b11 = getLunarMonth11(yy + 1, timeZone);
        }
        const lunarDay = dayNumber - monthStart + 1;
        const diff = INT((monthStart - a11) / 29);
        let lunarLeap = 0;
        let lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
            const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
            if (diff >= leapMonthDiff) {
                lunarMonth = diff + 10;
                if (diff === leapMonthDiff) {
                    lunarLeap = 1;
                }
            }
        }
        if (lunarMonth > 12) {
            lunarMonth = lunarMonth - 12;
        }
        if (lunarMonth >= 11 && diff < 4) {
            lunarYear -= 1;
        }
        return { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd: dayNumber };
    };

    const convertLunar2Solar = (lunarDay, lunarMonth, lunarYear, lunarLeap = 0, timeZone = 7) => {
        let a11, b11;
        if (lunarMonth < 11) {
            a11 = getLunarMonth11(lunarYear - 1, timeZone);
            b11 = getLunarMonth11(lunarYear, timeZone);
        } else {
            a11 = getLunarMonth11(lunarYear, timeZone);
            b11 = getLunarMonth11(lunarYear + 1, timeZone);
        }
        const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
        let off = lunarMonth - 11;
        if (off < 0) off += 12;
        if (b11 - a11 > 365) {
            const leapOff = getLeapMonthOffset(a11, timeZone);
            let leapMonth = leapOff - 2;
            if (leapMonth < 0) leapMonth += 12;
            if (lunarLeap !== 0 && lunarMonth !== leapMonth) {
                return { sDay: 0, sMonth: 0, sYear: 0 };
            } else if (lunarLeap !== 0 || off >= leapOff) {
                off += 1;
            }
        }
        const monthStart = getNewMoonDay(k + off, timeZone);
        return jdToDate(monthStart + lunarDay - 1);
    };

    const getNapAm = (stemIdx, branchIdx) => {
        const idx = (((6 * stemIdx - 5 * branchIdx) % 60) + 60) % 60;
        return NAP_AM_LIST[Math.floor(idx / 2)] || "Bạch Lạp Kim";
    };

    // Thay thế từ hàm resolveElementInfo đến hết file trong assets/js/lunar-engine.js
    const resolveElementInfo = (napAmStr) => {
        const text = String(napAmStr || "").trim();
        if (text.endsWith("Kim")) return { key: "metal", name: "Kim", icon: "metal.svg", label: "Hành Kim • Kim khí" };
        if (text.endsWith("Mộc"))
            return { key: "wood", name: "Mộc", icon: "wood.svg", label: "Hành Mộc • Sinh trưởng" };
        if (text.endsWith("Thủy"))
            return { key: "water", name: "Thủy", icon: "water.svg", label: "Hành Thủy • Linh hoạt" };
        if (text.endsWith("Hỏa"))
            return { key: "fire", name: "Hỏa", icon: "fire.svg", label: "Hành Hỏa • Nhiệt huyết" };
        return { key: "earth", name: "Thổ", icon: "earth.svg", label: "Hành Thổ • Vững chãi" };
    };

    const LUC_DIEU_6 = [
        {
            name: "Đại An",
            isGood: true,
            bonus: 14,
            desc: "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên lành.",
        },
        {
            name: "Lưu Niên",
            isGood: false,
            bonus: -8,
            desc: "Mưu sự khó thành, cầu lộc chưa thông, cần đề phòng khẩu thiệt.",
        },
        { name: "Tốc Hỷ", isGood: true, bonus: 12, desc: "Tin vui đến nhanh, mưu sự đại cát, tốt nhất vào buổi sáng." },
        {
            name: "Xích Khẩu",
            isGood: false,
            bonus: -10,
            desc: "Dễ xảy ra bất hòa, tranh cãi; nên cẩn trọng lời ăn tiếng nói.",
        },
        {
            name: "Tiểu Cát",
            isGood: true,
            bonus: 10,
            desc: "Cát lành, hòa hợp, mưu sự suôn sẻ và dễ gặp quý nhân phù trợ.",
        },
        {
            name: "Không Vong",
            isGood: false,
            bonus: -12,
            desc: "Cầu tài không lợi, mưu sự dễ trắc trở, không nên tiến hành việc lớn.",
        },
    ];

    const HY_THAN_BY_STEM = [
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
    ];
    const TAI_THAN_BY_STEM = [
        "Đông Nam",
        "Đông Nam",
        "Chính Đông",
        "Chính Đông",
        "Chính Bắc",
        "Chính Nam",
        "Tây Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
    ];

    const getBranchIndexFromHour = (hour24 = 0) => {
        const h = Number(hour24) % 24;
        if (h === 23 || h === 0) return 0;
        return Math.floor((h + 1) / 2);
    };

    const getDayAuspiciousStatus = (lunarMonth, dayChiIndex) => {
        const startChi = ((lunarMonth - 1) * 2) % 12;
        const offset = (dayChiIndex - startChi + 12) % 12;
        if ([0, 1, 4, 7].includes(offset)) return "good";
        if ([2, 3, 6, 8].includes(offset)) return "bad";
        return "";
    };

    const getSolarTermName = (dd, mm) => {
        const code = mm * 100 + dd;
        if (code < 105) return "Đông Chí";
        if (code < 120) return "Tiểu Hàn";
        if (code < 204) return "Đại Hàn";
        if (code < 219) return "Lập Xuân";
        if (code < 305) return "Vũ Thủy";
        if (code < 321) return "Kinh Trập";
        if (code < 405) return "Xuân Phân";
        if (code < 420) return "Thanh Minh";
        if (code < 505) return "Cốc Vũ";
        if (code < 521) return "Lập Hạ";
        if (code < 606) return "Tiểu Mãn";
        if (code < 621) return "Mang Chủng";
        if (code < 707) return "Hạ Chí";
        if (code < 723) return "Tiểu Thử";
        if (code < 807) return "Đại Thử";
        if (code < 823) return "Lập Thu";
        if (code < 908) return "Xử Thử";
        if (code < 923) return "Bạch Lộ";
        if (code < 1008) return "Thu Phân";
        if (code < 1023) return "Hàn Lộ";
        if (code < 1107) return "Sương Giáng";
        if (code < 1122) return "Lập Đông";
        if (code < 1207) return "Tiểu Tuyết";
        if (code < 1222) return "Đại Tuyết";
        return "Đông Chí";
    };

    const getHolidayBadge = (sDay, sMonth, lDay, lMonth, lLeap) => {
        const solarKey = `${sDay}/${sMonth}`;
        const lunarKey = `${lDay}/${lMonth}`;

        if (SOLAR_HOLIDAYS[solarKey]) return { badgeText: SOLAR_HOLIDAYS[solarKey], isHoliday: true };
        if (!lLeap && LUNAR_HOLIDAYS[lunarKey]) return { badgeText: LUNAR_HOLIDAYS[lunarKey], isHoliday: true };
        if (lDay === 1) return { badgeText: "Mùng 1", isHoliday: true };
        if (lDay === 15) return { badgeText: "Rằm", isHoliday: true };
        return { badgeText: "", isHoliday: false };
    };

    const getFullDayInfo = (sDay, sMonth, sYear, sHour = new Date().getHours()) => {
        const lunar = convertSolar2Lunar(sDay, sMonth, sYear);
        const { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd } = lunar;

        const yearCanIdx = (lunarYear + 6) % 10;
        const yearChiIdx = (lunarYear + 8) % 12;
        const monthCanIdx = ((yearCanIdx % 5) * 2 + lunarMonth + 1) % 10;
        const monthChiIdx = (lunarMonth + 1) % 12;
        const dayCanIdx = (jd + 9) % 10;
        const dayChiIdx = (jd + 1) % 12;
        const ratHourStemIdx = ((dayCanIdx % 5) * 2) % 10;
        const currentBranchIdx = getBranchIndexFromHour(sHour);

        const yearCanChi = `${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}`;
        const monthCanChi = `${THIEN_CAN[monthCanIdx]} ${DIA_CHI[monthChiIdx]}`;
        const dayCanChi = `${THIEN_CAN[dayCanIdx]} ${DIA_CHI[dayChiIdx]}`;
        const yearNapAm = getNapAm(yearCanIdx, yearChiIdx);
        const monthNapAm = getNapAm(monthCanIdx, monthChiIdx);
        const dayNapAm = getNapAm(dayCanIdx, dayChiIdx);

        const dateObj = new Date(sYear, sMonth - 1, sDay);
        const bilingualWeekday = `${viWeekdayFormatter.format(dateObj).toUpperCase()} • ${enWeekdayFormatter.format(dateObj).toUpperCase()}`;
        const solarMonthEnLabel = enMonthFormatter.format(new Date(sYear, sMonth - 1, 1));
        const solarMonthVnLabel = VI_TRADITIONAL_SOLAR_MONTHS[sMonth] || `THÁNG ${sMonth}`;

        const baseLunarMonthName = VI_TRADITIONAL_LUNAR_MONTHS[lunarMonth] || `THÁNG ${lunarMonth}`;
        const lunarMonthFullLabel = `${baseLunarMonthName}${lunarLeap ? " NHUẬN" : ""}${isFullMonth ? " (Đ)" : " (T)"}`;

        const fortuneStatus = getDayAuspiciousStatus(lunarMonth, dayChiIdx);
        const holidayInfo = getHolidayBadge(sDay, sMonth, lunarDay, lunarMonth, lunarLeap);
        const solarTerm = getSolarTermName(sDay, sMonth);
        const trucObj = TRUC_LIST[(dayChiIdx - monthChiIdx + 12) % 12] || TRUC_LIST[0];
        const ageHarmony = AGE_HARMONY_MAP[dayChiIdx] || AGE_HARMONY_MAP[0];
        const goodIndices = GOOD_HOUR_INDICES[dayChiIdx] || [0, 1, 3, 6, 8, 9];
        const dayLucDieuIdx = (lunarMonth + lunarDay - 2) % 6;

        const goodHoursShort = [];
        const badHoursShort = [];
        const goodHourCards = [];
        const hours12 = [];

        HOUR_SLOTS.forEach((slot, idx) => {
            const hStemIdx = (ratHourStemIdx + idx) % 10;
            const canchi = `${THIEN_CAN[hStemIdx]} ${slot.vn}`;
            const hourCanChi = `Giờ ${canchi}`;
            const napAm = getNapAm(hStemIdx, idx);
            const elemObj = resolveElementInfo(napAm);
            const isGood = goodIndices.includes(idx);
            const lucDieuObj = LUC_DIEU_6[(dayLucDieuIdx + idx) % 6] || LUC_DIEU_6[0];
            const energyScore = Math.min(98, Math.max(42, (isGood ? 78 : 58) + lucDieuObj.bonus));

            if (isGood) {
                goodHoursShort.push(slot.shortRange);
                goodHourCards.push({
                    hourCanChi,
                    range: slot.range,
                    icon: slot.icon,
                });
            } else {
                badHoursShort.push(slot.shortRange);
            }

            hours12.push({
                ...slot,
                stemIdx: hStemIdx,
                canchi,
                hourCanChi,
                napAm,
                elementKey: elemObj.key,
                elementName: elemObj.name,
                elementIcon: elemObj.icon,
                isGood,
                lucDieuName: lucDieuObj.name,
                lucDieuGood: lucDieuObj.isGood,
                lucDieuDesc: lucDieuObj.desc,
                energyScore,
            });
        });

        return {
            sDay,
            sMonth,
            sYear,
            lunarDay,
            lunarMonth,
            lunarYear,
            lunarLeap,
            isFullMonth,
            jd,
            yearChiIdx,
            monthChiIdx,
            dayChiIdx,
            currentBranchIdx,
            yearCanChi,
            monthCanChi,
            dayCanChi,
            ratHourCanChi: `${THIEN_CAN[ratHourStemIdx]} Tý`,
            yearNapAm,
            monthNapAm,
            dayNapAm,
            elementInfo: resolveElementInfo(dayNapAm),
            zodiacFile: ZODIAC_FILES[dayChiIdx] || "mouse",
            monthZodiacFile: ZODIAC_FILES[monthChiIdx] || "dog",
            yearZodiacFile: ZODIAC_FILES[yearChiIdx] || "horse",
            directions: {
                hy: HY_THAN_BY_STEM[dayCanIdx] || "Tây Bắc",
                tai: TAI_THAN_BY_STEM[dayCanIdx] || "Đông Nam",
            },
            fortuneStatus,
            badgeText: holidayInfo.badgeText,
            isHoliday: holidayInfo.isHoliday,
            solarTerm,
            trucObj,
            ageHarmony,
            goodHoursStr: goodHoursShort.join(", "),
            badHoursStr: badHoursShort.join(", "),
            goodHourCards,
            hours12,
            bilingualWeekday,
            solarMonthVnLabel,
            solarMonthEnLabel,
            lunarMonthFullLabel,
        };
    };

    window.LunarEngine = {
        THIEN_CAN,
        DIA_CHI,
        ZODIAC_FILES,
        getBranchIndexFromHour,
        convertSolar2Lunar,
        convertLunar2Solar,
        getFullDayInfo,
    };
})();
```

### month-calendar.js

```js
// assets/js/month-calendar.js
// Chuyên trách duy nhất Trang Chủ (index.html): Lưới 42 ô ngày, Tờ Lịch Bloc & Fetch ./api/thang-${month}.json
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";

    let currentYearNumber = 2026;
    let currentMonthNumber = 11;
    let selectedSolarDay = 3;

    const monthApiCache = new Map();
    let activeDayVnEvents = [];
    let activeDayIntlEvents = [];
    let currentVnEventIndex = 0;
    let currentIntlEventIndex = 0;

    const fetchMonthHistoryData = async (monthNum) => {
        const m = Number(monthNum) || 11;
        if (monthApiCache.has(m)) return monthApiCache.get(m);

        const paddedMonth = String(m).padStart(2, "0");
        const candidatePaths = [`./api/thang-${m}.json`, `./api/thang-${paddedMonth}.json`];

        for (const path of candidatePaths) {
            try {
                const res = await fetch(path);
                if (res.ok) {
                    const data = await res.json();
                    const normalized = Array.isArray(data) ? data : data?.data || data?.events || [];
                    monthApiCache.set(m, normalized);
                    return normalized;
                }
            } catch (err) {
                // Thử đường dẫn tiếp theo
            }
        }

        monthApiCache.set(m, []);
        return [];
    };

    const buildDetailUrlFromItem = (item, monthNum) => {
        if (!item) return "./detail.html";
        const rawSlug = item.image_slug || item.slug || "";
        const cleanActorFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
        const catStr = String(item.category_id || item.loai || "").toLowerCase();
        const typeFolder = catStr.includes("event") || catStr.includes("su-kien") ? "events" : "figures";

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanActorFolder,
            slug: rawSlug,
            month: String(monthNum),
        });
        return `./detail.html?${params.toString()}`;
    };

    const setCoverImageWithFallback = (imgEl, monthNum, imageSlug, altText) => {
        if (!imgEl) return;
        if (altText) imgEl.alt = altText;

        if (!imageSlug) {
            imgEl.onerror = null;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }

        const fileNameOnly = imageSlug.split("/").pop().trim();
        const cleanSlug = fileNameOnly.replace(/\.(jpg|jpeg|png|webp)$/i, "");
        const basePath = `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}`;

        imgEl.onerror = () => {
            imgEl.onerror = () => {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
            };
            imgEl.src = `${basePath}.webp`;
        };

        imgEl.src = `${basePath}.jpg`;
    };

    const renderHistoryItemToBloc = (item, monthNum, solarDay) => {
        const imgEl = document.getElementById("detail-history-img");
        const mediaLinkEl = document.getElementById("detail-history-link");
        const captionLinkEl = document.getElementById("detail-history-caption");
        const captionTextEl = document.getElementById("detail-history-caption-text");
        const quoteTextEl =
            document.getElementById("detail-quote-text") || document.querySelector(".fengshui-quote__text");
        const quoteAuthorEl =
            document.getElementById("detail-quote-author") || document.querySelector(".fengshui-quote__author");

        const paddedDay = String(solarDay).padStart(2, "0");
        const paddedMonth = String(monthNum).padStart(2, "0");

        if (!item) {
            if (imgEl) {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
            }
            if (captionTextEl) {
                captionTextEl.textContent = `Sự kiện & Nhân vật lịch sử ngày ${paddedDay}/${paddedMonth}`;
            }
            if (mediaLinkEl) mediaLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            if (captionLinkEl) captionLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            if (quoteTextEl) {
                quoteTextEl.textContent = '"Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."';
            }
            if (quoteAuthorEl) {
                quoteAuthorEl.textContent = "- Chủ tịch Hồ Chí Minh -";
            }
            return;
        }

        const occasionText = item.hien_thi_nhan_dip || item.ten || `Sự kiện lịch sử ngày ${paddedDay}/${paddedMonth}`;
        const detailHref = buildDetailUrlFromItem(item, monthNum);

        setCoverImageWithFallback(imgEl, monthNum, item.image_slug || item.slug, occasionText);

        if (captionTextEl) captionTextEl.textContent = occasionText;
        if (mediaLinkEl) mediaLinkEl.href = detailHref;
        if (captionLinkEl) captionLinkEl.href = detailHref;

        if (quoteTextEl) {
            const rawQuote = (item.quote || item.danh_ngon || "").trim();
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"')
                    ? rawQuote
                    : `"${rawQuote}"`
                : `"${occasionText}"`;
        }

        if (quoteAuthorEl) {
            const authorName = item.ten || item.tac_gia || "Lịch sử Việt Nam";
            quoteAuthorEl.textContent = `- ${authorName} -`;
        }
    };

    const updateHistoryForSelectedDate = async (solarDay, monthNum) => {
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const sameDayLabel = document.getElementById("label-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const intlLabel = document.getElementById("label-intl-events");

        const paddedDay = String(solarDay).padStart(2, "0");
        const paddedMonth = String(monthNum).padStart(2, "0");
        const targetDatePadded = `${paddedDay}/${paddedMonth}`;
        const targetDateShort = `${Number(solarDay)}/${Number(monthNum)}`;
        const targetSlugDate = `-${paddedDay}-${paddedMonth}-`;

        const allMonthItems = await fetchMonthHistoryData(monthNum);

        const matchedItems = allMonthItems.filter((entry) => {
            const displayDate = String(entry.ngay_hien_thi || entry.ngay_duong || entry.date || "").trim();
            const occasionStr = String(entry.hien_thi_nhan_dip || "");
            const slugStr = String(entry.image_slug || "");

            return (
                displayDate.startsWith(targetDatePadded) ||
                displayDate.startsWith(targetDateShort) ||
                displayDate === String(solarDay) ||
                Number(entry.day) === Number(solarDay) ||
                occasionStr.includes(`(${targetDatePadded}`) ||
                slugStr.includes(targetSlugDate)
            );
        });

        activeDayIntlEvents = matchedItems.filter((entry) => {
            const scope = String(entry.pham_vi || entry.scope || entry.category_id || "").toLowerCase();
            return Boolean(entry.is_international) || scope.includes("quoc-te") || scope.includes("international");
        });

        activeDayVnEvents = matchedItems.filter((entry) => !activeDayIntlEvents.includes(entry));
        currentVnEventIndex = 0;
        currentIntlEventIndex = 0;

        if (sameDayBtn) {
            if (activeDayVnEvents.length > 1) {
                sameDayBtn.hidden = false;
                sameDayBtn.classList.add("is-active");
                if (sameDayLabel) {
                    sameDayLabel.textContent = `Sự kiện cùng ngày (${activeDayVnEvents.length})`;
                }
            } else {
                sameDayBtn.hidden = true;
                sameDayBtn.classList.remove("is-active");
            }
        }

        if (intlBtn) {
            if (activeDayIntlEvents.length > 0) {
                intlBtn.hidden = false;
                intlBtn.classList.remove("is-active");
                if (intlLabel) {
                    intlLabel.textContent = `Sự kiện quốc tế (${activeDayIntlEvents.length})`;
                }
            } else {
                intlBtn.hidden = true;
                intlBtn.classList.remove("is-active");
            }
        }

        const primaryItem = activeDayVnEvents[0] || activeDayIntlEvents[0] || null;
        renderHistoryItemToBloc(primaryItem, monthNum, solarDay);
    };

    const syncCellToBlocCard = (cell) => {
        if (!window.LunarEngine) return;

        const sDay = Number(cell.dataset.solar) || 1;
        const sMonth = Number(cell.dataset.month) || currentMonthNumber;
        const sYear = Number(cell.dataset.year) || currentYearNumber;

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);

        document.getElementById("detail-solar-year").textContent = String(sYear);
        document.getElementById("detail-solar-month-vn").textContent = info.solarMonthVnLabel;
        document.getElementById("detail-solar-month-en").textContent = info.solarMonthEnLabel;
        document.getElementById("detail-solar-day").textContent = String(sDay);
        document.getElementById("detail-lunar-year").textContent = `NĂM ${info.yearCanChi.toUpperCase()}`;
        document.getElementById("detail-weekday").textContent = info.bilingualWeekday;

        const statusEl = document.getElementById("detail-day-status");
        if (statusEl) {
            if (info.badgeText) statusEl.textContent = `Ngày ${info.badgeText}`;
            else if (info.fortuneStatus === "good") statusEl.textContent = "Ngày Hoàng Đạo";
            else if (info.fortuneStatus === "bad") statusEl.textContent = "Ngày Hắc Đạo";
            else statusEl.textContent = "Ngày bình thường";
        }

        document.getElementById("detail-lunar-day").textContent = String(info.lunarDay);
        document.getElementById("detail-lunar-month").textContent = info.lunarMonthFullLabel;
        document.getElementById("detail-canchi-month").textContent = `Tháng ${info.monthCanChi}`;
        document.getElementById("detail-canchi-day").textContent = `Ngày ${info.dayCanChi}`;
        document.getElementById("detail-canchi-hour").textContent = `Giờ ${info.ratHourCanChi}`;
        document.getElementById("detail-element").textContent = info.dayNapAm;
        document.getElementById("detail-solar-term").textContent = info.solarTerm;
        document.getElementById("detail-truc-name").textContent = info.trucObj.name;

        document.getElementById("detail-good-hours").textContent = info.goodHoursStr;
        document.getElementById("detail-bad-hours").textContent = info.badHoursStr;
        document.getElementById("detail-truc-title").textContent = info.trucObj.name;
        document.getElementById("detail-truc-desc").textContent = info.trucObj.desc;
        document.getElementById("detail-age-good").textContent = info.ageHarmony.good;
        document.getElementById("detail-age-bad").textContent = info.ageHarmony.bad;

        updateHistoryForSelectedDate(sDay, sMonth);
    };

    const syncToolbarDropdownUI = (monthNum, yearNum) => {
        const monthDropdown = document.getElementById("cal-month-dropdown");
        const yearDropdown = document.getElementById("cal-year-dropdown");
        const monthLabel = document.getElementById("cal-month-label");
        const yearLabel = document.getElementById("cal-year-label");

        if (monthLabel) monthLabel.textContent = `Tháng ${monthNum}`;
        if (yearLabel) yearLabel.textContent = String(yearNum);

        if (monthDropdown) {
            monthDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn tháng, hiện tại là Tháng ${monthNum}`);
            monthDropdown.querySelectorAll(".month-cal__option").forEach((opt) => {
                const isSelected = Number(opt.dataset.month) === Number(monthNum);
                opt.classList.toggle("is-selected", isSelected);
                if (isSelected) opt.setAttribute("aria-selected", "true");
                else opt.removeAttribute("aria-selected");
            });
        }

        if (yearDropdown) {
            yearDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn năm, hiện tại là ${yearNum}`);
            const yearList = yearDropdown.querySelector(".month-cal__dropdown-menu--year");

            if (yearList && !yearList.querySelector(`[data-year="${yearNum}"]`)) {
                const li = document.createElement("li");
                const btn = document.createElement("button");
                btn.type = "button";
                btn.dataset.year = String(yearNum);
                btn.className = "month-cal__option";
                btn.textContent = String(yearNum);
                li.appendChild(btn);
                yearList.appendChild(li);
            }

            yearDropdown.querySelectorAll(".month-cal__option").forEach((opt) => {
                const isSelected = Number(opt.dataset.year) === Number(yearNum);
                opt.classList.toggle("is-selected", isSelected);
                if (isSelected) opt.setAttribute("aria-selected", "true");
                else opt.removeAttribute("aria-selected");
            });
        }
    };

    const renderMonthCalendarGrid = (yearNum, monthNum, preferredActiveDay = null) => {
        const grid = document.getElementById("month-cal-grid");
        if (!grid || !window.LunarEngine) return;

        currentYearNumber = Number(yearNum);
        currentMonthNumber = Number(monthNum);
        syncToolbarDropdownUI(currentMonthNumber, currentYearNumber);

        const firstDayJs = new Date(currentYearNumber, currentMonthNumber - 1, 1).getDay();
        const leadingMutedCount = (firstDayJs + 6) % 7;
        const daysInCurrentMonth = new Date(currentYearNumber, currentMonthNumber, 0).getDate();

        const prevMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
        const prevYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
        const daysInPrevMonth = new Date(prevYear, prevMonth, 0).getDate();

        const nextMonth = currentMonthNumber === 12 ? 1 : currentMonthNumber + 1;
        const nextYear = currentMonthNumber === 12 ? currentYearNumber + 1 : currentYearNumber;

        const realNow = new Date();
        const realDay = realNow.getDate();
        const realMonth = realNow.getMonth() + 1;
        const realYear = realNow.getFullYear();

        let targetActiveDay = preferredActiveDay;
        if (!targetActiveDay) {
            targetActiveDay = currentYearNumber === realYear && currentMonthNumber === realMonth ? realDay : 1;
        }
        if (targetActiveDay > daysInCurrentMonth) targetActiveDay = daysInCurrentMonth;
        selectedSolarDay = targetActiveDay;

        const fragment = document.createDocumentFragment();
        const generatedCells = [];
        let activeCellRef = null;

        for (let i = 0; i < 42; i++) {
            let cellDay;
            let cellMonth;
            let cellYear;
            let isMuted = false;

            if (i < leadingMutedCount) {
                cellDay = daysInPrevMonth - leadingMutedCount + 1 + i;
                cellMonth = prevMonth;
                cellYear = prevYear;
                isMuted = true;
            } else if (i < leadingMutedCount + daysInCurrentMonth) {
                cellDay = i - leadingMutedCount + 1;
                cellMonth = currentMonthNumber;
                cellYear = currentYearNumber;
            } else {
                cellDay = i - (leadingMutedCount + daysInCurrentMonth) + 1;
                cellMonth = nextMonth;
                cellYear = nextYear;
                isMuted = true;
            }

            const dayInfo = window.LunarEngine.getFullDayInfo(cellDay, cellMonth, cellYear);
            const isToday = cellDay === realDay && cellMonth === realMonth && cellYear === realYear;
            const isActive = !isMuted && cellDay === targetActiveDay;

            const statusTokens = [];
            if (dayInfo.fortuneStatus) statusTokens.push(dayInfo.fortuneStatus);
            if (dayInfo.isHoliday) statusTokens.push("holiday");
            if (isToday) statusTokens.push("today");

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "month-cal__cell";
            if (isMuted) btn.classList.add("month-cal__cell--muted");
            if (isToday) btn.classList.add("month-cal__cell--today");
            if (isActive) {
                btn.classList.add("month-cal__cell--active");
                btn.setAttribute("aria-current", "date");
                activeCellRef = btn;
            }

            btn.dataset.solar = String(cellDay);
            btn.dataset.month = String(cellMonth);
            btn.dataset.year = String(cellYear);
            btn.dataset.lunar = `${dayInfo.lunarDay}/${dayInfo.lunarMonth}`;
            if (statusTokens.length > 0) btn.dataset.status = statusTokens.join(" ");

            const badgeHtml = dayInfo.badgeText ? `<span class="month-cal__badge">${dayInfo.badgeText}</span>` : "";

            let dotsInnerHtml = "";
            if (dayInfo.fortuneStatus === "good") {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--good"></span>`;
            } else if (dayInfo.fortuneStatus === "bad") {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--bad"></span>`;
            }
            if (dayInfo.isHoliday) {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--holiday"></span>`;
            }

            btn.innerHTML = `
                ${badgeHtml}
                <div class="month-cal__date-head">
                    <span class="month-cal__solar">${cellDay}</span>
                    <span class="month-cal__lunar">${dayInfo.lunarDay}/${dayInfo.lunarMonth}</span>
                </div>
                <div class="month-cal__dots">${dotsInnerHtml}</div>
                <img
                    src="./assets/icons/zodiac/${dayInfo.zodiacFile}.svg"
                    alt=""
                    aria-hidden="true"
                    class="month-cal__zodiac-img"
                />
            `;

            btn.onclick = () => {
                if (isMuted) {
                    renderMonthCalendarGrid(cellYear, cellMonth, cellDay);
                    return;
                }

                generatedCells.forEach((item) => {
                    item.classList.remove("month-cal__cell--active");
                    item.removeAttribute("aria-current");
                });

                btn.classList.add("month-cal__cell--active");
                btn.setAttribute("aria-current", "date");
                selectedSolarDay = cellDay;
                syncCellToBlocCard(btn);
            };

            generatedCells.push(btn);
            fragment.appendChild(btn);
        }

        grid.innerHTML = "";
        grid.appendChild(fragment);

        if (activeCellRef) syncCellToBlocCard(activeCellRef);
    };

    const initMonthCalendar = () => {
        const grid = document.getElementById("month-cal-grid");
        if (!grid || grid.dataset.bound === "true") return;
        grid.dataset.bound = "true";

        const prevMonthBtn = document.getElementById("cal-prev-month");
        const nextMonthBtn = document.getElementById("cal-next-month");
        const todayBtn = document.getElementById("cal-today-btn");
        const calDropdowns = document.querySelectorAll(".js-cal-dropdown");
        const legendPills = document.querySelectorAll(".month-cal__legend-pill");
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");

        if (prevMonthBtn) {
            prevMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
                const targetYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null);
            };
        }

        if (nextMonthBtn) {
            nextMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 12 ? 1 : currentMonthNumber + 1;
                const targetYear = currentMonthNumber === 12 ? currentYearNumber + 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null);
            };
        }

        if (todayBtn) {
            todayBtn.onclick = () => {
                const now = new Date();
                renderMonthCalendarGrid(now.getFullYear(), now.getMonth() + 1, now.getDate());
            };
        }

        if (sameDayBtn) {
            sameDayBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayVnEvents.length) return;

                currentVnEventIndex = (currentVnEventIndex + 1) % activeDayVnEvents.length;
                sameDayBtn.classList.add("is-active");
                intlBtn?.classList.remove("is-active");

                renderHistoryItemToBloc(activeDayVnEvents[currentVnEventIndex], currentMonthNumber, selectedSolarDay);
            };
        }

        if (intlBtn) {
            intlBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayIntlEvents.length) return;

                const nextItem = activeDayIntlEvents[currentIntlEventIndex];
                currentIntlEventIndex = (currentIntlEventIndex + 1) % activeDayIntlEvents.length;
                intlBtn.classList.add("is-active");
                sameDayBtn?.classList.remove("is-active");

                renderHistoryItemToBloc(nextItem, currentMonthNumber, selectedSolarDay);
            };
        }

        calDropdowns.forEach((current) => {
            current.ontoggle = () => {
                if (current.open) {
                    document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                }
            };

            current.onclick = (e) => {
                const opt = e.target.closest(".month-cal__option");
                if (!opt) return;
                e.stopPropagation();

                const nextMonth = opt.dataset.month ? Number(opt.dataset.month) : currentMonthNumber;
                const nextYear = opt.dataset.year ? Number(opt.dataset.year) : currentYearNumber;

                current.removeAttribute("open");
                renderMonthCalendarGrid(nextYear, nextMonth, null);
            };
        });

        const highlightCellsByStatus = (statusKey) => {
            grid.querySelectorAll(".month-cal__cell").forEach((cell) => {
                if (!statusKey) {
                    cell.classList.remove("is-dimmed", "is-highlighted");
                    return;
                }
                const cellStatus = cell.dataset.status || "";
                const isMatch = cellStatus.split(" ").includes(statusKey);
                cell.classList.toggle("is-highlighted", isMatch);
                cell.classList.toggle("is-dimmed", !isMatch);
            });
        };

        legendPills.forEach((pill) => {
            const filterKey = pill.dataset.filter;
            pill.onmouseenter = () => highlightCellsByStatus(filterKey);
            pill.onmouseleave = () => highlightCellsByStatus(null);
            pill.onfocus = () => highlightCellsByStatus(filterKey);
            pill.onblur = () => highlightCellsByStatus(null);
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                renderMonthCalendarGrid(e.detail.year, e.detail.month, e.detail.day);
            }
        });

        const urlDateParam = new URLSearchParams(window.location.search).get("date");
        if (urlDateParam && /^\d{4}-\d{2}-\d{2}$/.test(urlDateParam)) {
            const [y, m, d] = urlDateParam.split("-").map(Number);
            renderMonthCalendarGrid(y, m, d);
        } else {
            renderMonthCalendarGrid(currentYearNumber, currentMonthNumber, selectedSolarDay);
        }
    };

    document.addEventListener("DOMContentLoaded", initMonthCalendar);
})();
```

### numerology-detail.js

```js
// assets/js/numerology-detail.js
// Đồng bộ schema ./api/numerology-cards.json — tái sử dụng window.AppUtils
(() => {
    const {
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        bindShareButton,
        createLightbox,
    } = window.AppUtils;

    const CARD_IMG_EXT = "webp";
    const FALLBACK_IMG_EXT = "png";

    // Bật true và điền thư mục ảnh Style 2 khi bộ thẻ thứ 2 sẵn sàng
    const ENABLE_STYLE_SWITCH = false;
    const STYLE_STORAGE_KEY = "lpt_numerology_card_style";
    const STYLE_DIRS = {
        style1: "./assets/images/numerology",
        style2: "./assets/images/numerology-celestial",
    };

    const GROUP_META = {
        life_path: {
            label: "Đường Đời",
            sub: "9 Con số nền tảng (1 – 9)",
        },
        master: {
            label: "Số Bậc Thầy",
            sub: "Tần số khuếch đại (11, 22, 33, 44, 55)",
        },
        karmic_debt: {
            label: "Nợ Nghiệp",
            sub: "Bài học tôi luyện (13, 14, 16, 19)",
        },
        compound: {
            label: "Số Hợp",
            sub: "Biến thể năng lượng đa tầng",
        },
    };

    const ELEMENT_META = {
        fire: {
            label: "Nguyên tố Lửa",
            domain: "Ý chí, đam mê & khai phá",
            icon: "./assets/icons/fire.svg",
            filtered: false,
        },
        water: {
            label: "Nguyên tố Nước",
            domain: "Trực giác, thấu cảm & chiều sâu",
            icon: "./assets/icons/water.svg",
            filtered: false,
        },
        air: {
            label: "Nguyên tố Khí",
            domain: "Sáng tạo, ngôn từ & linh hoạt",
            icon: "./assets/icons/sparkle.svg",
            filtered: true,
        },
        earth: {
            label: "Nguyên tố Đất",
            domain: "Kỷ luật, nền tảng & thịnh vượng",
            icon: "./assets/icons/earth.svg",
            filtered: false,
        },
        metal: {
            label: "Nguyên tố Kim",
            domain: "Tầm nhìn, tinh túy & bền vững",
            icon: "./assets/icons/metal.svg",
            filtered: false,
        },
    };

    let numerologyCards = [];
    let activeCard = null;
    let activeFilter = "all";
    let activeStyle = ENABLE_STYLE_SWITCH ? localStorage.getItem(STYLE_STORAGE_KEY) || "style1" : "style1";

    const getCardImgUrl = (card, ext = CARD_IMG_EXT, styleKey = activeStyle) => {
        if (styleKey === "style2" && ENABLE_STYLE_SWITCH) {
            return `${STYLE_DIRS.style2}/${card.slug}.${ext}`;
        }
        if (card.artwork?.image_base) {
            return resolveAssetUrl(card.artwork.image_base, ext);
        }
        return `${STYLE_DIRS.style1}/${card.slug}.${ext}`;
    };

    const getDetailHref = (card) => `./numerology-detail.html?slug=${encodeURIComponent(card.slug)}&num=${card.number}`;

    const renderRelatedCards = (card) => {
        const gridEl = document.getElementById("nmd-related-grid");
        if (!gridEl) return;

        const sameRoot = numerologyCards.filter((c) => Number(c.root_number) === Number(card.root_number));
        const others = sameRoot.filter((c) => c.id !== card.id);
        if (!others.length) {
            gridEl.innerHTML = "";
            return;
        }

        // Ưu tiên giữ lá gốc (1-9) nếu đang xem số hợp, sau đó lấy các số gần nhất
        const curIdx = sameRoot.findIndex((c) => c.id === card.id);
        const picked = [];
        const seen = new Set([card.id]);

        const rootCard = sameRoot.find((c) => c.number === card.root_number);
        if (rootCard && !seen.has(rootCard.id)) {
            seen.add(rootCard.id);
            picked.push(rootCard);
        }

        const offsets = [1, -1, 2, -2, 3, -3];
        offsets.forEach((step) => {
            if (picked.length >= 4) return;
            const candidate = sameRoot[(curIdx + step + sameRoot.length) % sameRoot.length];
            if (candidate && !seen.has(candidate.id)) {
                seen.add(candidate.id);
                picked.push(candidate);
            }
        });

        setText("nmd-related-heading", `Các Lá Bài Cùng Tần Số Gốc ${card.root_number}`);
        setText(
            "nmd-related-sub",
            `Những sắc thái khác nhau cùng rút gọn về năng lượng gốc Số ${card.root_number} (${card.letters.join(" • ")})`,
        );

        gridEl.innerHTML = picked
            .slice(0, 4)
            .map((target) => {
                const primaryUrl = getCardImgUrl(target, CARD_IMG_EXT);
                const fallbackUrl = getCardImgUrl(target, FALLBACK_IMG_EXT, "style1");
                const numStr = pad(target.number);
                const groupLabel = target.group?.label || GROUP_META[target.group?.code]?.label || "";

                return `
                    <a
                        href="${getDetailHref(target)}"
                        class="num-rel-card"
                        title="Số ${numStr} • ${escapeHtml(target.title)} (${escapeHtml(target.archetype)})"
                    >
                        <div class="num-rel-card__thumb">
                            <img
                                src="${primaryUrl}"
                                alt="${escapeHtml(target.artwork?.alt || `Lá bài ${target.title}`)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                class="num-rel-card__img"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
                            />
                            <span class="num-rel-card__badge">#${numStr} • ${escapeHtml(target.label)}</span>
                        </div>
                        <div class="num-rel-card__body">
                            <strong class="num-rel-card__title">${escapeHtml(target.title)}</strong>
                            <span class="num-rel-card__sub">${escapeHtml(groupLabel)} • ${escapeHtml(target.archetype)}</span>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("nmd-sidebar-list");
        const countEl = document.getElementById("nmd-sidebar-count");
        const searchVal = (document.getElementById("nmd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = numerologyCards.filter((c) => {
            const groupCode = c.group?.code || "compound";
            if (activeFilter !== "all" && groupCode !== activeFilter) return false;
            if (searchVal) {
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
                if (!haystack.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} lá`;

        listEl.innerHTML = filtered
            .map((c) => {
                const isCurrent = activeCard && c.id === activeCard.id;
                const numStr = pad(c.number);
                const groupCode = c.group?.code || "compound";
                const groupLabel = c.group?.label || GROUP_META[groupCode]?.label || "";

                return `
                    <a
                        href="${getDetailHref(c)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-group-code="${groupCode}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Số ${numStr}: ${escapeHtml(c.title)} (${escapeHtml(c.archetype)})"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>${escapeHtml(c.label)}</small>
                            <strong>${numStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${escapeHtml(c.title)}</strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(groupLabel)} • ${escapeHtml(c.archetype)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        scrollActiveIntoView(listEl);
    };

    const renderActiveCard = (card) => {
        if (!card) return;
        activeCard = card;

        const numStr = pad(card.number);
        const groupCode = card.group?.code || "compound";
        const groupMeta = GROUP_META[groupCode] || GROUP_META.compound;
        const groupLabel = card.group?.label || groupMeta.label;
        const elemMeta = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const lettersText = Array.isArray(card.letters) ? card.letters.join(" • ") : "";

        document.title = `Số ${numStr}: ${card.title} (${card.archetype}) - Thần Số Học | Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.content = `Luận giải Thần Số Học Số ${numStr} ${card.title} (${groupLabel} • ${card.archetype}): ${card.description}`;
        }

        // Prev / Next
        const idx = numerologyCards.findIndex((c) => c.id === card.id);
        const prevCard = numerologyCards[(idx - 1 + numerologyCards.length) % numerologyCards.length];
        const nextCard = numerologyCards[(idx + 1) % numerologyCards.length];

        if (prevCard) {
            const prevBtn = document.getElementById("nmd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevCard);
                prevBtn.title = `Số trước: #${pad(prevCard.number)} ${prevCard.title}`;
            }
        }
        if (nextCard) {
            const nextBtn = document.getElementById("nmd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextCard);
                nextBtn.title = `Số tiếp: #${pad(nextCard.number)} ${nextCard.title}`;
            }
        }

        // Badges Top Bar
        const groupBadge = document.getElementById("nmd-group-badge");
        if (groupBadge) {
            groupBadge.textContent = groupLabel;
            groupBadge.dataset.groupCode = groupCode;
        }
        setText("nmd-id-badge", `Số #${numStr} / ${numerologyCards.length}`);

        // Hero Card Shell & Poster Image
        const cardShell = document.getElementById("nmd-card-shell");
        if (cardShell) {
            cardShell.dataset.groupCode = groupCode;
            cardShell.dataset.element = card.element || "fire";
        }

        const primarySrc = getCardImgUrl(card, CARD_IMG_EXT);
        const fallbackSrc = getCardImgUrl(card, FALLBACK_IMG_EXT, "style1");
        const caption = card.artwork?.focal_object
            ? `Số ${numStr} • ${card.title} (${card.archetype}) — ${card.artwork.focal_object}`
            : `Số ${numStr} • ${card.title} (${card.archetype})`;

        const heroImg = document.getElementById("nmd-hero-img");
        if (heroImg) {
            delete heroImg.dataset.fb;
            heroImg.onerror = () => {
                if (heroImg.dataset.fb) return;
                heroImg.dataset.fb = "1";
                heroImg.src = fallbackSrc;
            };
            heroImg.src = primarySrc;
            heroImg.alt = card.artwork?.alt || `Lá bài Thần Số Học Số ${numStr} - ${card.title}`;
        }

        const posterEl = document.getElementById("nmd-poster-figure");
        if (posterEl) {
            posterEl.dataset.caption = caption;
            posterEl.setAttribute("aria-label", `Phóng to ${caption}`);
            posterEl.title = `Bấm hoặc nhấn Enter để phóng to — ${caption}`;
        }

        const keywordsMeta = document.getElementById("nmd-schema-keywords");
        if (keywordsMeta) {
            keywordsMeta.content = [...(card.keywords || []), card.title, card.archetype, "Thần Số Học"].join(", ");
        }

        // Cột phải Hero
        setText("nmd-group-eyebrow", `${groupLabel} • ${card.archetype}`);
        setText("nmd-main-title", `Số ${numStr} • ${card.title}`);
        setText("nmd-subtitle", `La Mã ${card.label} • Số gốc ${card.root_number} • Hành tinh ${card.planet}`);

        const metaGroupPill = document.getElementById("nmd-meta-group-pill");
        if (metaGroupPill) {
            metaGroupPill.textContent = `✦ ${groupLabel}`;
            metaGroupPill.dataset.groupCode = groupCode;
        }
        setText("nmd-meta-letters-pill", `Chữ cái: ${lettersText}`);

        const kwListEl = document.getElementById("nmd-keywords-list");
        if (kwListEl) {
            kwListEl.innerHTML = (card.keywords || [])
                .map((kw) => `<li class="numerology-hero-meta__keyword">${escapeHtml(kw)}</li>`)
                .join("");
        }

        const coupletBox = document.getElementById("nmd-couplet-box");
        if (coupletBox) {
            if (card.couplet?.opening || card.couplet?.closing) {
                setText("nmd-couplet-opening", card.couplet.opening || "");
                setText("nmd-couplet-closing", card.couplet.closing || "");
                coupletBox.hidden = false;
            } else {
                coupletBox.hidden = true;
            }
        }

        setText("nmd-hero-desc", card.description);
        setText("nmd-hero-archetype", `— Nguyên mẫu: ${card.archetype} • ${card.planet}`);

        // 4 Thẻ thông số
        setText("nmd-stat-group", groupLabel);
        setText("nmd-stat-group-sub", groupMeta.sub);

        setText("nmd-stat-root", `Số gốc ${card.root_number} • ${card.label}`);
        setText("nmd-stat-letters", `Chữ cái: ${lettersText}`);

        setText("nmd-stat-planet", card.planet);
        setText("nmd-stat-archetype", card.archetype);

        const elemIconEl = document.getElementById("nmd-stat-elem-icon");
        if (elemIconEl) {
            elemIconEl.src = elemMeta.icon;
            elemIconEl.classList.toggle("is-filtered", Boolean(elemMeta.filtered));
        }
        setText("nmd-stat-element", elemMeta.label);
        setText("nmd-stat-domain", elemMeta.domain);

        // Luận giải Bento 2 trên – 1 dưới
        setText("nmd-article-tag", `${groupLabel} • Số gốc ${card.root_number}`);
        setText("nmd-body-desc", card.description);
        setText(
            "nmd-body-symbol",
            `Hình tượng trung tâm trên thẻ bài là ${card.artwork?.focal_object || card.title}, cộng hưởng cùng hành tinh ${card.planet} và ${elemMeta.label}. Trong bảng quy đổi chữ cái Pythagoras, tần số gốc ${card.root_number} tương ứng với nhóm chữ cái ${lettersText}.`,
        );
        setText("nmd-body-lesson", card.lesson);

        renderRelatedCards(card);
        renderSidebarList();
    };

    const initNumerologyDetailPage = async () => {
        const lightbox = createLightbox();

        const rawList = await fetch("./api/numerology-cards.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        numerologyCards = Array.isArray(rawList) ? rawList : [];
        if (!numerologyCards.length) return;

        // Kích hoạt công tắc đổi 2 Style nếu đã bật cờ
        const styleSwitchEl = document.getElementById("nmd-style-switch");
        if (styleSwitchEl && ENABLE_STYLE_SWITCH) {
            styleSwitchEl.hidden = false;
            const syncStyleBtns = () => {
                styleSwitchEl.querySelectorAll("[data-set-num-style]").forEach((btn) => {
                    const isMatch = btn.dataset.setNumStyle === activeStyle;
                    btn.classList.toggle("is-active", isMatch);
                    btn.setAttribute("aria-pressed", String(isMatch));
                });
            };
            syncStyleBtns();

            styleSwitchEl.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-set-num-style]");
                if (!btn) return;
                activeStyle = btn.dataset.setNumStyle || "style1";
                localStorage.setItem(STYLE_STORAGE_KEY, activeStyle);
                syncStyleBtns();
                if (activeCard) renderActiveCard(activeCard);
            });
        }

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const numParam = Number(params.get("num") || params.get("id")) || 0;

        const targetCard =
            (numParam && numerologyCards.find((c) => Number(c.number) === numParam || Number(c.id) === numParam)) ||
            numerologyCards.find((c) => c.slug === slugParam) ||
            numerologyCards[0];

        renderActiveCard(targetCard);

        // Lightbox phóng to thẻ bài
        const posterEl = document.getElementById("nmd-poster-figure");
        const openPosterLightbox = () => {
            const heroImg = document.getElementById("nmd-hero-img");
            const imgSrc = heroImg?.currentSrc || heroImg?.src;
            lightbox.open(imgSrc, posterEl?.dataset.caption || "", {
                defaultAlt: "Thẻ bài Thần Số Học",
            });
        };

        posterEl?.addEventListener("click", openPosterLightbox);
        bindActivateKey(posterEl, openPosterLightbox);

        // Tìm kiếm & lọc 60 lá trên Sidebar
        document.getElementById("nmd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#nmd-sidebar-filters [data-nmd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.nmdFilter || "all";
                document.querySelectorAll("#nmd-sidebar-filters [data-nmd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        bindShareButton("nmd-share-btn", "nmd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initNumerologyDetailPage);
})();
```

### profile.js

```js
// copy thêm file reminder-engine.js

// assets/js/profile.js
// Điều khiển trọn bộ profile.html: Banner Bản Mệnh, Radar Thời Vận (Hôm nay / Ngày mai),
// Custom Bento Picker Ngày & 12 Canh Giờ, Gia đình 2x2, Ăn chay & Nhắc nhở, Ngày giỗ ÂL, Bảo mật & Backup JSON
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";
    const ANNIV_STORAGE_KEY = "feng_shui_lunar_anniversaries";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const STRONG_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    const HOURS_12 = [
        { key: "ty", name: "Tý", range: "23:00 - 01:00" },
        { key: "suu", name: "Sửu", range: "01:00 - 03:00" },
        { key: "dan", name: "Dần", range: "03:00 - 05:00" },
        { key: "mao", name: "Mão", range: "05:00 - 07:00" },
        { key: "thin", name: "Thìn", range: "07:00 - 09:00" },
        { key: "ty_snake", name: "Tỵ", range: "09:00 - 11:00" },
        { key: "ngo", name: "Ngọ", range: "11:00 - 13:00" },
        { key: "mui", name: "Mùi", range: "13:00 - 15:00" },
        { key: "than", name: "Thân", range: "15:00 - 17:00" },
        { key: "dau", name: "Dậu", range: "17:00 - 19:00" },
        { key: "tuat", name: "Tuất", range: "19:00 - 21:00" },
        { key: "hoi", name: "Hợi", range: "21:00 - 23:00" },
    ];

    const ELEM_VN = { metal: "Hành Kim", wood: "Hành Mộc", water: "Hành Thủy", fire: "Hành Hỏa", earth: "Hành Thổ" };

    let pickerDay = 13;
    let pickerMonth = 1;
    let pickerYear = 1987;
    let pickerYearStart = 1980;
    let pickerHourKey = "mao";
    let activeRadarMode = "today";

    const pad = (n) => String(n).padStart(2, "0");
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    const escapeHtml = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const getInitials = (name) => {
        const parts = String(name || "TV")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        return parts.length === 1
            ? parts[0].slice(0, 2).toUpperCase()
            : `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const ensureUser = () => {
        let user = window.ReminderEngine?.getStoredUser();
        if (!user) {
            user = {
                name: "Nguyễn Ngọc Lân",
                email: "ngoclan@lichphongthuy.vn",
                birthdate: "1987-01-13",
                birthHourKey: "mao",
                gender: "male",
                element: "fire",
                password: "Demo@1234",
                vegetarian: { ...window.ReminderEngine.DEFAULT_VEGETARIAN_CFG },
                reminders: { ...window.ReminderEngine.DEFAULT_REMINDER_CFG },
            };
            saveUser(user);
        }
        return user;
    };

    const saveUser = (userObj) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
        if (userObj.element && typeof window.setFengShuiTheme === "function") {
            window.setFengShuiTheme(userObj.element);
        }
        // Thông báo để auth.js tự đồng bộ lại Header
        window.dispatchEvent(new Event("template-loaded"));
    };

    const showAlert = (msg, type = "success") => {
        const box = document.getElementById("profile-alert");
        if (!box) return;
        box.dataset.type = type;
        box.textContent = msg;
        box.hidden = false;
        box.focus();
    };

    // 1. Render Custom Bento Pickers cho Ngày / Tháng / Năm / 12 Canh Giờ
    const renderBirthPickers = () => {
        const maxDays = new Date(pickerYear, pickerMonth, 0).getDate();
        if (pickerDay > maxDays) pickerDay = maxDays;
        const hourObj = HOURS_12.find((h) => h.key === pickerHourKey) || HOURS_12[3];

        setText("pf-day-text", `Ngày ${pad(pickerDay)}`);
        setText("pf-month-text", `Tháng ${pad(pickerMonth)}`);
        setText("pf-year-text", `Năm ${pickerYear}`);
        setText("pf-hour-text", `Giờ ${hourObj.name} (${hourObj.range})`);
        setText("pf-year-range-label", `${pickerYearStart} - ${pickerYearStart + 11}`);

        const dayList = document.getElementById("pf-day-list");
        if (dayList) {
            dayList.innerHTML = Array.from({ length: maxDays }, (_, i) => i + 1)
                .map(
                    (d) =>
                        `<li><button type="button" role="option" aria-selected="${d === pickerDay}" data-pf-day="${d}" class="bazi-picker__option ${d === pickerDay ? "is-selected" : ""}">${pad(d)}</button></li>`,
                )
                .join("");
        }

        const monthList = document.getElementById("pf-month-list");
        if (monthList) {
            monthList.innerHTML = Array.from({ length: 12 }, (_, i) => i + 1)
                .map(
                    (m) =>
                        `<li><button type="button" role="option" aria-selected="${m === pickerMonth}" data-pf-month="${m}" class="bazi-picker__option ${m === pickerMonth ? "is-selected" : ""}">Tháng ${pad(m)}</button></li>`,
                )
                .join("");
        }

        const yearList = document.getElementById("pf-year-list");
        if (yearList) {
            yearList.innerHTML = Array.from({ length: 12 }, (_, i) => pickerYearStart + i)
                .map(
                    (y) =>
                        `<li><button type="button" role="option" aria-selected="${y === pickerYear}" data-pf-year="${y}" class="bazi-picker__option ${y === pickerYear ? "is-selected" : ""}">${y}</button></li>`,
                )
                .join("");
        }

        const hourList = document.getElementById("pf-hour-list");
        if (hourList) {
            hourList.innerHTML = HOURS_12.map(
                (h) => `
                <li>
                    <button type="button" role="option" aria-selected="${h.key === pickerHourKey}" data-pf-hour="${h.key}" class="bazi-picker__option bazi-picker__option--row ${h.key === pickerHourKey ? "is-selected" : ""}">
                        <span>Giờ ${h.name}</span>
                        <small>${h.range}</small>
                    </button>
                </li>
            `,
            ).join("");
        }
    };

    // 2. Render Tầng 1 (Banner), Thanh Nhắc Thông Minh & Tầng 2 (Radar 4 thẻ)
    const renderTopDashboard = (user) => {
        if (!window.ReminderEngine) return;
        const destiny = window.ReminderEngine.buildUserDestinyProfile(user);

        setText("profile-hero-avatar", getInitials(user.name));
        setText("profile-hero-name", user.name);
        setText("profile-hero-email", user.email);

        if (destiny) {
            setText("profile-hero-element-pill", `Niên mệnh: ${destiny.yearNapAm}`);
            setText("profile-hero-bazi-pill", `Dụng Thần: ${ELEM_VN[destiny.yongShinKey]}`);
            setText("profile-hero-lifepath-pill", `Số chủ đạo ${destiny.lifePath}`);
            setText("profile-hero-canchi-pill", `${destiny.yearCanChi} (${destiny.lunarStr} ÂL)`);

            const zodiacSrc = `./assets/icons/zodiac/${destiny.yearZodiacFile}.svg`;
            document.getElementById("profile-hero-watermark")?.setAttribute("src", zodiacSrc);
            document.getElementById("profile-hero-zodiac-mini")?.setAttribute("src", zodiacSrc);
        }

        const baziLink = document.getElementById("profile-open-bazi-btn");
        if (baziLink) {
            baziLink.href = `./bazi.html?date=${encodeURIComponent(user.birthdate)}&hour=${encodeURIComponent(user.birthHourKey || "mao")}&gender=${encodeURIComponent(user.gender || "male")}`;
        }

        // Thanh nhắc ghim đầu trang (Smart Digest T-1 & T-0)
        const banner = document.getElementById("profile-reminder-banner");
        const state = window.ReminderEngine.getReminderState();
        const now = new Date();
        const todayKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const digest = window.ReminderEngine.buildSmartDigest(user);

        if (banner) {
            const isMutedToday = state.doneDate === todayKey || (state.snoozeUntil && Date.now() < state.snoozeUntil);
            if (user.reminders?.enabled && digest.items.length > 0 && !isMutedToday) {
                setText(
                    "profile-reminder-badge",
                    digest.hasTomorrowAlert ? "Nhắc trước ngày mai & Hôm nay" : "Nhắc nhở hôm nay",
                );
                setText("profile-reminder-title", digest.items[0].title);
                const bodyEl = document.getElementById("profile-reminder-body");
                if (bodyEl) {
                    bodyEl.innerHTML = digest.items
                        .map((i) => `<p><strong>• ${escapeHtml(i.title)}:</strong> ${escapeHtml(i.detail)}</p>`)
                        .join("");
                }
                banner.hidden = false;
            } else {
                banner.hidden = true;
            }
        }

        renderRadarCards(user);
    };

    const renderRadarCards = (user) => {
        const now = new Date();
        const targetDate =
            activeRadarMode === "tomorrow" ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) : now;
        const evalData = window.ReminderEngine.evaluatePersonalDay(targetDate, user);
        if (!evalData) return;

        const dayPrefix = activeRadarMode === "tomorrow" ? "Ngày mai" : "Hôm nay";
        setText(
            "radar-date-label",
            `${dayPrefix}: ${evalData.solarStr} • Âm lịch ${evalData.lunarStr} (Ngày ${evalData.info.dayCanChi} — ${evalData.info.dayNapAm})`,
        );

        // Card 1: Hợp / Xung & Hóa giải
        const fortuneCard = document.getElementById("radar-card-fortune");
        const badgeEl = document.getElementById("radar-fortune-badge");
        if (fortuneCard) fortuneCard.dataset.status = evalData.status;
        if (badgeEl) {
            badgeEl.textContent = `${evalData.statusLabel} (${evalData.score}/100)`;
            badgeEl.classList.toggle("is-good", evalData.status === "cat");
            badgeEl.classList.toggle("is-bad", evalData.status === "xau");
        }
        setText(
            "radar-fortune-title",
            evalData.warnings[0] ||
                evalData.tags[0] ||
                `Trực ${evalData.info.trucObj.name} • ${evalData.info.solarTerm}`,
        );
        setText("radar-fortune-desc", evalData.info.trucObj.desc);

        const remedyBox = document.getElementById("radar-remedy-box");
        if (remedyBox) {
            if (evalData.remedies.length > 0) {
                setText("radar-remedy-text", evalData.remedies.join(" "));
                remedyBox.hidden = false;
            } else {
                remedyBox.hidden = true;
            }
        }
        setText("radar-next-good-day", evalData.nextGoodDayText);

        // Card 2: Giờ tốt / Giờ tránh
        setText("radar-good-hours", evalData.goodHours.map((h) => h.shortRange).join(", "));
        setText(
            "radar-bad-hours",
            evalData.badHours
                .slice(0, 4)
                .map((h) => h.shortRange)
                .join(", "),
        );
        setText(
            "radar-hour-note",
            evalData.priorityHour
                ? `Giờ ưu tiên số 1: ${evalData.priorityHour.canchi} (${evalData.priorityHour.range} • ${evalData.priorityHour.lucDieuName})`
                : "",
        );

        // Card 3: Hướng đi & Nên/Tránh
        setText("radar-best-dir", evalData.bestDirection);
        setText("radar-avoid-dir", evalData.avoidDirection);
        const doWrap = document.getElementById("radar-do-chips");
        const dontWrap = document.getElementById("radar-dont-chips");
        if (doWrap) doWrap.innerHTML = evalData.actions.do.map((t) => `<span>${t}</span>`).join("");
        if (dontWrap) dontWrap.innerHTML = evalData.actions.dont.map((t) => `<span>${t}</span>`).join("");

        // Card 4: Ăn chay & Lễ Phật giáo
        const vegCard = document.getElementById("radar-card-vegan");
        const vegBadge = document.getElementById("radar-veg-badge");
        const nextVeg = window.ReminderEngine.findNextVeganDay(targetDate, user.vegetarian);
        if (vegCard) vegCard.classList.toggle("is-vegan-day", evalData.veg.isVegan);
        if (vegBadge) {
            vegBadge.textContent = !user.vegetarian.enabled
                ? "Đang tắt"
                : evalData.veg.isVegan
                  ? "Ngày Ăn Chay"
                  : "Ngày thường";
        }
        setText(
            "radar-veg-title",
            evalData.veg.isVegan ? `${dayPrefix} ăn chay (${evalData.lunarStr})` : `${dayPrefix} không thuộc kỳ chay`,
        );
        setText(
            "radar-veg-desc",
            evalData.veg.isVegan
                ? `Lý do: ${evalData.veg.summary}.`
                : `Đang áp dụng: ${window.ReminderEngine.VEGAN_PLANS[user.vegetarian.plan]?.label || "Tùy chỉnh"}.`,
        );
        setText(
            "radar-veg-next",
            nextVeg
                ? `Kỳ chay kế tiếp: Còn ${nextVeg.offset} ngày (${nextVeg.solarStr} • ${nextVeg.lunarDay}/${nextVeg.lunarMonth} ÂL)`
                : "Chưa chọn ngày ăn chay nào.",
        );
    };

    // 3. Render Tab 2: Danh sách Người thân 2x2
    const renderFamilyGrid = () => {
        const listEl = document.getElementById("profile-family-list");
        if (!listEl) return;

        let members = [];
        try {
            members = JSON.parse(localStorage.getItem(FAMILY_STORAGE_KEY) || "[]");
        } catch (err) {
            members = [];
        }
        setText("tab-family-count", String(members.length));

        if (!members.length) {
            listEl.innerHTML = `<div class="profile-empty">Chưa có hồ sơ người thân. Bấm <strong>+ Thêm người thân</strong> ở góc trên để lưu ngày sinh và tra Bát Tự nhanh.</div>`;
            return;
        }

        const today = new Date();
        listEl.innerHTML = members
            .map((m) => {
                const evalToday = window.ReminderEngine.evaluatePersonalDay(today, {
                    birthdate: m.birthdate,
                    birthHourKey: m.birthHourKey || "mao",
                    gender: m.gender || "female",
                });
                const d = evalToday?.destiny;
                const baziHref = `./bazi.html?date=${encodeURIComponent(m.birthdate)}&hour=${encodeURIComponent(m.birthHourKey || "mao")}&gender=${encodeURIComponent(m.gender || "female")}`;

                return `
                    <article class="profile-member-card">
                        <div class="profile-member-card__top">
                            <span class="profile-member-card__icon" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${d?.yearZodiacFile || "horse"}.svg" alt="" />
                            </span>
                            <div class="profile-member-card__info">
                                <div class="profile-member-card__name-row">
                                    <strong class="profile-member-card__name">${escapeHtml(m.name)}</strong>
                                    <span class="profile-member-card__rel">${escapeHtml(m.relation)}</span>
                                </div>
                                <span class="profile-member-card__sub">
                                    DL: ${d?.solarStr || m.birthdate} • ÂL: ${d?.lunarStr || "--"}
                                </span>
                                <span class="profile-member-card__harmony">
                                    ${d ? `${d.yearCanChi} (${d.yearNapAm})` : ""} • Hôm nay: ${evalToday?.statusLabel || "Bình hòa"}
                                </span>
                            </div>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="${baziHref}" class="btn profile-member-card__bazi-link">Xem Bát Tự &#8594;</a>
                            <button type="button" class="profile-member-card__del" data-del-family-id="${m.id}" aria-label="Xóa ${escapeHtml(m.name)}" title="Xóa hồ sơ">&#10005;</button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // 4. Render Tab 3: Lịch Ăn Chay 30 ngày tới + Đồng bộ Form
    const renderVeganTabUI = (user) => {
        const veg = user.vegetarian;
        const rem = user.reminders;

        setText("tab-vegan-status", veg.enabled ? "Bật" : "Tắt");
        document.getElementById("veg-enabled").checked = Boolean(veg.enabled);
        document.getElementById("veg-include-buddhist").checked = Boolean(veg.includeBuddhistHolidays);
        document.getElementById("veg-include-leap").checked = Boolean(veg.includeLeapMonth);

        document.querySelectorAll("[data-veg-plan]").forEach((btn) => {
            const isSel = btn.dataset.vegPlan === veg.plan;
            btn.classList.toggle("is-active", isSel);
            btn.setAttribute("aria-pressed", String(isSel));
        });

        const customWrap = document.getElementById("veg-custom-days-wrap");
        const customGrid = document.getElementById("veg-custom-days-grid");
        if (customWrap) customWrap.hidden = veg.plan !== "custom";
        if (customGrid) {
            const chosen = new Set(veg.customLunarDays || []);
            customGrid.innerHTML = Array.from({ length: 30 }, (_, i) => i + 1)
                .map(
                    (d) =>
                        `<button type="button" class="profile-custom-days__btn ${chosen.has(d) ? "is-selected" : ""}" data-custom-lunar-day="${d}" aria-pressed="${chosen.has(d)}">${d}</button>`,
                )
                .join("");
        }

        // Đồng bộ nhắc nhở
        document.getElementById("rem-enabled").checked = Boolean(rem.enabled);
        document.getElementById("rem-type-badday").checked = Boolean(rem.types.badDayForElement);
        document.getElementById("rem-type-hours").checked = Boolean(rem.types.goodBadHours);
        document.getElementById("rem-type-veg").checked = Boolean(rem.types.vegetarian);
        document.getElementById("rem-type-anniv").checked = Boolean(rem.types.lunarAnniversaries);
        document.getElementById("rem-pre-time").value = rem.preRemindTime || "20:00";
        document.getElementById("rem-quiet-start").value = rem.quietHours?.start || "22:00";
        document.getElementById("rem-quiet-end").value = rem.quietHours?.end || "06:00";
        document.getElementById("rem-interval-hours").value = String(rem.repeatIntervalHours || 2);
        document.getElementById("rem-browser-notif").checked = Boolean(rem.browserNotification);
        document.getElementById("rem-sound-alert").checked = Boolean(rem.soundAlert);

        document.querySelectorAll('input[name="remOnDayMode"]').forEach((r) => {
            r.checked = r.value === rem.onDayMode;
        });
        document.getElementById("rem-schedule-box").hidden = rem.onDayMode !== "schedule";
        document.getElementById("rem-interval-box").hidden = rem.onDayMode !== "interval";

        document.querySelectorAll("[data-rem-slot]").forEach((cb) => {
            cb.checked = (rem.customTimes || []).includes(cb.dataset.remSlot);
        });

        // Danh sách 30 ngày chay & lễ Phật giáo sắp tới
        const upcomingEl = document.getElementById("veg-upcoming-list");
        if (upcomingEl) {
            const now = new Date();
            const cards = [];
            for (let i = 0; i < 30; i++) {
                const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
                const res = window.ReminderEngine.evaluateVeganDate(probe, veg);
                if (res.isVegan) {
                    cards.push(`
                        <div class="profile-upcoming-pill">
                            <strong>${pad(probe.getDate())}/${pad(probe.getMonth() + 1)}/${probe.getFullYear()}</strong>
                            <span>${pad(res.lunarDay)}/${pad(res.lunarMonth)} Âm lịch</span>
                            <small>${escapeHtml(res.summary)}</small>
                        </div>
                    `);
                }
            }
            upcomingEl.innerHTML = cards.length
                ? cards.join("")
                : `<div class="profile-empty">Không có ngày ăn chay nào trong 30 ngày tới theo cấu hình hiện tại.</div>`;
        }
    };

    // 5. Render Tab 4: Danh sách Ngày giỗ Âm lịch
    const renderAnniversaries = () => {
        const listEl = document.getElementById("profile-anniv-list");
        if (!listEl) return;
        const list = window.ReminderEngine.getAnniversaries();
        setText("tab-anniv-count", String(list.length));

        if (!list.length) {
            listEl.innerHTML = `<div class="profile-empty">Chưa có ngày giỗ hoặc kỷ niệm Âm lịch nào được lưu.</div>`;
            return;
        }

        listEl.innerHTML = list
            .map((a) => {
                const up = window.ReminderEngine.resolveUpcomingAnniversary(a);
                return `
                    <article class="profile-member-card">
                        <div class="profile-member-card__info">
                            <div class="profile-member-card__name-row">
                                <strong class="profile-member-card__name">${escapeHtml(a.title)}</strong>
                                <span class="profile-member-card__rel">${pad(a.lunarDay)}/${pad(a.lunarMonth)} ÂL</span>
                            </div>
                            <span class="profile-member-card__sub">
                                Kỳ tới: <strong>${up?.solarStr || "--"}</strong> (Còn ${up ? up.diffDays : "--"} ngày)
                            </span>
                            <span class="profile-member-card__harmony">
                                Nhắc trước ${a.remindBefore || 3} ngày${a.note ? ` • ${escapeHtml(a.note)}` : ""}
                            </span>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="./day.html?date=${up ? `${up.targetDate.getFullYear()}-${pad(up.targetDate.getMonth() + 1)}-${pad(up.targetDate.getDate())}` : ""}" class="btn profile-member-card__bazi-link">Xem ngày này &#8594;</a>
                            <button type="button" class="profile-member-card__del" data-del-anniv-id="${a.id}" aria-label="Xóa ${escapeHtml(a.title)}">&#10005;</button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // 6. Khởi tạo toàn bộ sự kiện trang Profile
    const initProfileDashboard = async () => {
        const tablist = document.getElementById("profile-tablist");
        if (!tablist || !window.ReminderEngine) return;

        await window.ReminderEngine.loadBuddhistHolidays();
        let user = ensureUser();

        // Đánh dấu bound trước để auth.js không gắn trùng sự kiện
        tablist.dataset.bound = "true";
        document.getElementById("form-profile").dataset.bound = "true";
        document.getElementById("form-family-add").dataset.bound = "true";
        document.getElementById("profile-family-list").dataset.delBound = "true";
        document.getElementById("form-change-password").dataset.bound = "true";
        document.getElementById("profile-element-group").dataset.bound = "true";

        // Nạp giá trị ban đầu vào Form Tab 1
        const [y, m, d] = String(user.birthdate || "1987-01-13")
            .split("-")
            .map(Number);
        pickerYear = y || 1987;
        pickerMonth = m || 1;
        pickerDay = d || 13;
        pickerYearStart = Math.floor(pickerYear / 12) * 12;
        pickerHourKey = user.birthHourKey || "mao";

        document.getElementById("profile-name").value = user.name || "";
        document.getElementById("profile-email").value = user.email || "";
        document.getElementById("profile-gender-input").value = user.gender || "male";
        document.getElementById("profile-element-input").value = user.element || "fire";

        document.querySelectorAll("[data-profile-gender]").forEach((btn) => {
            const active = btn.dataset.profileGender === (user.gender || "male");
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
        document.querySelectorAll("#profile-element-group [data-select-element]").forEach((btn) => {
            const active = btn.dataset.selectElement === (user.element || "fire");
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        renderBirthPickers();
        renderTopDashboard(user);
        renderFamilyGrid();
        renderVeganTabUI(user);
        renderAnniversaries();

        // Chuyển đổi Radar Hôm nay / Ngày mai
        document.querySelectorAll("[data-radar-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeRadarMode = btn.dataset.radarDay;
                document.querySelectorAll("[data-radar-day]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                renderRadarCards(ensureUser());
            });
        });

        // Điều khiển 5 Tab Roving Tabindex (hỗ trợ cả ArrowUp/Down và ArrowLeft/Right)
        const tabs = Array.from(tablist.querySelectorAll("[data-profile-tab]"));
        const activateTab = (key, shouldFocus = false) => {
            const target = tabs.find((t) => t.dataset.profileTab === key) || tabs[0];
            tabs.forEach((btn) => {
                const sel = btn === target;
                btn.classList.toggle("is-active", sel);
                btn.setAttribute("aria-selected", String(sel));
                btn.setAttribute("tabindex", sel ? "0" : "-1");
                const panel = document.getElementById(btn.getAttribute("aria-controls"));
                if (panel) panel.hidden = !sel;
            });
            document.getElementById("profile-alert").hidden = true;
            if (shouldFocus) target.focus();
        };

        tabs.forEach((btn, idx) => {
            btn.addEventListener("click", () => activateTab(btn.dataset.profileTab, false));
            btn.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
                if (nextIdx !== -1) {
                    e.preventDefault();
                    activateTab(tabs[nextIdx].dataset.profileTab, true);
                }
            });
        });

        const hash = window.location.hash.replace("#", "");
        if (["info", "family", "vegan", "anniversary", "security"].includes(hash)) {
            activateTab(hash, false);
        }

        // Sự kiện Custom Pickers
        document.getElementById("pf-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-day]");
            if (!btn) return;
            pickerDay = Number(btn.dataset.pfDay);
            document.getElementById("pf-day-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-month]");
            if (!btn) return;
            pickerMonth = Number(btn.dataset.pfMonth);
            document.getElementById("pf-month-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-year-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-year]");
            if (!btn) return;
            pickerYear = Number(btn.dataset.pfYear);
            document.getElementById("pf-year-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart -= 12;
            renderBirthPickers();
        });
        document.getElementById("pf-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart += 12;
            renderBirthPickers();
        });
        document.getElementById("pf-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-hour]");
            if (!btn) return;
            pickerHourKey = btn.dataset.pfHour;
            document.getElementById("pf-hour-dropdown").removeAttribute("open");
            renderBirthPickers();
        });

        // Giới tính & Ngũ hành
        document.getElementById("profile-gender-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-profile-gender]");
            if (!btn) return;
            document.getElementById("profile-gender-input").value = btn.dataset.profileGender;
            document.querySelectorAll("[data-profile-gender]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
        });

        document.getElementById("profile-element-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-select-element]");
            if (!btn) return;
            const elem = btn.dataset.selectElement;
            document.getElementById("profile-element-input").value = elem;
            document.querySelectorAll("#profile-element-group [data-select-element]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
            if (typeof window.setFengShuiTheme === "function") window.setFengShuiTheme(elem);
        });

        // Submit Tab 1: Lưu Hồ sơ & Bản mệnh
        document.getElementById("form-profile")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameEl = document.getElementById("profile-name");
            const emailEl = document.getElementById("profile-email");
            if (nameEl.value.trim().length < 2) {
                showAlert("Vui lòng nhập họ và tên tối thiểu 2 ký tự.", "error");
                return;
            }
            if (!EMAIL_REGEX.test(emailEl.value.trim())) {
                showAlert("Địa chỉ email không đúng định dạng.", "error");
                return;
            }

            user = {
                ...ensureUser(),
                name: nameEl.value.trim(),
                email: emailEl.value.trim(),
                birthdate: `${pickerYear}-${pad(pickerMonth)}-${pad(pickerDay)}`,
                birthHourKey: pickerHourKey,
                gender: document.getElementById("profile-gender-input").value,
                element: document.getElementById("profile-element-input").value,
            };
            saveUser(user);
            renderTopDashboard(user);
            showAlert("Đã lưu hồ sơ, giờ sinh và đồng bộ Thời Vận thành công!");
        });

        // Tab 2: Bật/tắt Form thêm người thân + Submit + Xóa
        const toggleFamBtn = document.getElementById("btn-toggle-family-form");
        const famPanel = document.getElementById("family-add-panel");
        toggleFamBtn?.addEventListener("click", () => {
            const willOpen = famPanel.hidden;
            famPanel.hidden = !willOpen;
            toggleFamBtn.setAttribute("aria-expanded", String(willOpen));
        });

        document.getElementById("form-family-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameVal = document.getElementById("family-name").value.trim();
            const bdayVal = document.getElementById("family-birthdate").value;
            if (nameVal.length < 2 || !bdayVal) {
                showAlert("Vui lòng nhập đầy đủ tên và ngày sinh người thân.", "error");
                return;
            }
            const list = JSON.parse(localStorage.getItem(FAMILY_STORAGE_KEY) || "[]");
            list.unshift({
                id: String(Date.now()),
                name: nameVal,
                relation: document.getElementById("family-relation").value,
                birthdate: bdayVal,
                birthHourKey: document.getElementById("family-hour").value,
                gender: document.getElementById("family-gender").value,
            });
            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
            e.target.reset();
            famPanel.hidden = true;
            toggleFamBtn.setAttribute("aria-expanded", "false");
            renderFamilyGrid();
            showAlert("Đã thêm hồ sơ người thân mới!");
        });

        document.getElementById("profile-family-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-family-id]");
            if (!delBtn) return;
            const list = JSON.parse(localStorage.getItem(FAMILY_STORAGE_KEY) || "[]").filter(
                (m) => String(m.id) !== String(delBtn.dataset.delFamilyId),
            );
            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
            renderFamilyGrid();
            showAlert("Đã xóa hồ sơ khỏi danh sách người thân.");
        });

        // Tab 3: Tương tác chọn Kỳ ăn chay, ngày tùy chỉnh & chế độ nhắc lại
        let draftVegPlan = user.vegetarian.plan;
        let draftCustomDays = new Set(user.vegetarian.customLunarDays || [1, 14, 15, 30]);

        document.getElementById("veg-plans-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-veg-plan]");
            if (!btn) return;
            draftVegPlan = btn.dataset.vegPlan;
            document.querySelectorAll("[data-veg-plan]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
            document.getElementById("veg-custom-days-wrap").hidden = draftVegPlan !== "custom";
        });

        document.getElementById("veg-custom-days-grid")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-custom-lunar-day]");
            if (!btn) return;
            const dayNum = Number(btn.dataset.customLunarDay);
            if (draftCustomDays.has(dayNum)) draftCustomDays.delete(dayNum);
            else draftCustomDays.add(dayNum);
            const isSel = draftCustomDays.has(dayNum);
            btn.classList.toggle("is-selected", isSel);
            btn.setAttribute("aria-pressed", String(isSel));
        });

        document.querySelectorAll('input[name="remOnDayMode"]').forEach((r) => {
            r.addEventListener("change", () => {
                document.getElementById("rem-schedule-box").hidden = r.value !== "schedule";
                document.getElementById("rem-interval-box").hidden = r.value !== "interval";
            });
        });

        document.getElementById("rem-browser-notif")?.addEventListener("change", async (e) => {
            if (e.target.checked && "Notification" in window && Notification.permission === "default") {
                const perm = await Notification.requestPermission();
                if (perm !== "granted") {
                    e.target.checked = false;
                    showAlert("Trình duyệt chưa cấp quyền thông báo.", "error");
                }
            }
        });

        document.getElementById("form-vegan-reminders")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const selectedSlots = Array.from(document.querySelectorAll("[data-rem-slot]:checked")).map(
                (cb) => cb.dataset.remSlot,
            );
            const onDayMode = document.querySelector('input[name="remOnDayMode"]:checked')?.value || "schedule";

            user = {
                ...ensureUser(),
                vegetarian: {
                    enabled: document.getElementById("veg-enabled").checked,
                    plan: draftVegPlan,
                    customLunarDays: Array.from(draftCustomDays).sort((a, b) => a - b),
                    includeBuddhistHolidays: document.getElementById("veg-include-buddhist").checked,
                    includeLeapMonth: document.getElementById("veg-include-leap").checked,
                },
                reminders: {
                    enabled: document.getElementById("rem-enabled").checked,
                    preRemindTime: document.getElementById("rem-pre-time").value,
                    types: {
                        badDayForElement: document.getElementById("rem-type-badday").checked,
                        goodBadHours: document.getElementById("rem-type-hours").checked,
                        vegetarian: document.getElementById("rem-type-veg").checked,
                        lunarAnniversaries: document.getElementById("rem-type-anniv").checked,
                    },
                    onDayMode,
                    customTimes: selectedSlots.length ? selectedSlots : ["06:30"],
                    repeatIntervalHours: Number(document.getElementById("rem-interval-hours").value) || 2,
                    quietHours: {
                        start: document.getElementById("rem-quiet-start").value || "22:00",
                        end: document.getElementById("rem-quiet-end").value || "06:00",
                    },
                    browserNotification: document.getElementById("rem-browser-notif").checked,
                    soundAlert: document.getElementById("rem-sound-alert").checked,
                },
            };

            saveUser(user);
            renderTopDashboard(user);
            renderVeganTabUI(user);
            showAlert("Đã lưu cài đặt Lịch Ăn Chay & Trợ lý Nhắc nhở!");
        });

        document.getElementById("btn-test-reminder")?.addEventListener("click", () => {
            const curUser = ensureUser();
            const digest = window.ReminderEngine.buildSmartDigest(curUser);
            const lines = digest.items.length
                ? digest.items.map((i) => `${i.title}: ${i.detail}`)
                : ["Hôm nay và ngày mai bản mệnh bình hòa, không có cảnh báo xung khắc."];
            window.ReminderEngine.showReminderToast("Xem thử Nhắc nhở Bản mệnh", lines, {
                sound: curUser.reminders.soundAlert,
                browserNotification: curUser.reminders.browserNotification,
            });
        });

        // Nút Hoãn / Đã ghi nhớ trên thanh nhắc ghim đầu trang
        const snoozeBanner = (mins) => {
            const st = window.ReminderEngine.getReminderState();
            st.snoozeUntil = Date.now() + mins * 60000;
            window.ReminderEngine.saveReminderState(st);
            document.getElementById("profile-reminder-banner").hidden = true;
        };
        document.getElementById("profile-reminder-snooze-30")?.addEventListener("click", () => snoozeBanner(30));
        document.getElementById("profile-reminder-snooze-60")?.addEventListener("click", () => snoozeBanner(60));
        document.getElementById("profile-reminder-done-btn")?.addEventListener("click", () => {
            const st = window.ReminderEngine.getReminderState();
            const now = new Date();
            st.doneDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
            window.ReminderEngine.saveReminderState(st);
            document.getElementById("profile-reminder-banner").hidden = true;
        });

        // Tab 4: Ngày giỗ Âm lịch
        document.getElementById("form-anniv-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("anniv-title").value.trim();
            const lDay = Math.min(30, Math.max(1, Number(document.getElementById("anniv-day").value) || 1));
            const lMonth = Math.min(12, Math.max(1, Number(document.getElementById("anniv-month").value) || 1));
            if (title.length < 2) {
                showAlert("Vui lòng nhập tên ngày giỗ / sự kiện Âm lịch.", "error");
                return;
            }
            const list = window.ReminderEngine.getAnniversaries();
            list.unshift({
                id: `ann_${Date.now()}`,
                title,
                lunarDay: lDay,
                lunarMonth: lMonth,
                remindBefore: Number(document.getElementById("anniv-remind-before").value) || 3,
                note: document.getElementById("anniv-note").value.trim(),
            });
            localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(list));
            e.target.reset();
            renderAnniversaries();
            renderTopDashboard(ensureUser());
            showAlert("Đã lưu ngày giỗ Âm lịch và tự động bật lịch nhắc trước!");
        });

        document.getElementById("profile-anniv-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-anniv-id]");
            if (!delBtn) return;
            const remaining = window.ReminderEngine.getAnniversaries().filter(
                (a) => String(a.id) !== String(delBtn.dataset.delAnnivId),
            );
            localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(remaining));
            renderAnniversaries();
            renderTopDashboard(ensureUser());
            showAlert("Đã xóa ngày giỗ khỏi danh sách.");
        });

        // Tab 5: Đổi mật khẩu & Sao lưu / Khôi phục JSON
        const pwNew = document.getElementById("pw-new");
        const pwMeter = document.getElementById("pw-new-meter");
        pwNew?.addEventListener("input", () => {
            const v = pwNew.value;
            let score = 0;
            if (v.length >= 8) score++;
            if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
            if (/\d/.test(v)) score++;
            if (/[@$!%*?&#]/.test(v)) score++;
            if (pwMeter) pwMeter.value = score;
            const labels = ["Chưa nhập", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"];
            setText("pw-new-strength-text", `Độ mạnh mật khẩu mới: ${v ? labels[score] : labels[0]}`);
        });

        document.getElementById("form-change-password")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const cur = document.getElementById("pw-current").value.trim();
            const next = document.getElementById("pw-new").value.trim();
            const conf = document.getElementById("pw-confirm").value.trim();
            const curUser = ensureUser();
            if (cur !== (curUser.password || "Demo@1234")) {
                showAlert("Mật khẩu hiện tại chưa chính xác.", "error");
                return;
            }
            if (!STRONG_PW_REGEX.test(next)) {
                showAlert("Mật khẩu mới cần tối thiểu 8 ký tự gồm chữ hoa, thường, số và ký tự đặc biệt.", "error");
                return;
            }
            if (next !== conf) {
                showAlert("Mật khẩu xác nhận chưa khớp.", "error");
                return;
            }

            saveUser({ ...curUser, password: next });
            const reg = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
            const idx = reg.findIndex((u) => u.email?.toLowerCase() === curUser.email?.toLowerCase());
            if (idx !== -1) {
                reg[idx].password = next;
                localStorage.setItem(USERS_DB_KEY, JSON.stringify(reg));
            }
            e.target.reset();
            if (pwMeter) pwMeter.value = 0;
            showAlert("Đổi mật khẩu thành công!");
        });

        document.getElementById("profile-export-ics-btn")?.addEventListener("click", () => {
            window.ReminderEngine.exportPersonalIcsCalendar(ensureUser());
            showAlert("Đã xuất tệp lịch .ics (12 tháng Ăn chay, Lễ Phật & Ngày giỗ)!");
        });

        document.getElementById("btn-export-json")?.addEventListener("click", () => {
            const payload = {
                user: ensureUser(),
                family: JSON.parse(localStorage.getItem(FAMILY_STORAGE_KEY) || "[]"),
                anniversaries: window.ReminderEngine.getAnniversaries(),
                exportedAt: new Date().toISOString(),
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "lich-phong-thuy-backup.json";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showAlert("Đã tải bản sao lưu hồ sơ (.json)!");
        });

        const importInput = document.getElementById("input-import-json");
        document.getElementById("btn-import-json-trigger")?.addEventListener("click", () => importInput?.click());
        importInput?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const parsed = JSON.parse(await file.text());
                if (parsed.user) saveUser(parsed.user);
                if (Array.isArray(parsed.family)) {
                    localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(parsed.family));
                }
                if (Array.isArray(parsed.anniversaries)) {
                    localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(parsed.anniversaries));
                }
                showAlert("Khôi phục dữ liệu thành công! Đang làm mới giao diện...");
                setTimeout(() => window.location.reload(), 600);
            } catch (err) {
                showAlert("Tệp sao lưu không hợp lệ.", "error");
            }
        });
    };

    document.addEventListener("DOMContentLoaded", initProfileDashboard);
})();
```

### register.js

```js
import { showError, showSuccess, emailRegex, strongPasswordRegex } from "./validation.js";

const form = document.getElementById("form-signup");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

if (form) {
    // --- 1. XỬ LÝ KHI NGƯỜI DÙNG CLICK RA NGOÀI (BLUR) ---
    email.addEventListener("blur", () => {
        if (email.value.trim() !== "") {
            if (!emailRegex.test(email.value.trim())) {
                showError(email, "Email không đúng định dạng");
            } else {
                showSuccess(email);
            }
        }
    });

    password.addEventListener("blur", () => {
        if (password.value.trim() !== "") {
            if (!strongPasswordRegex.test(password.value.trim())) {
                showError(password, "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, thường, số và ký tự đặc biệt");
            } else {
                showSuccess(password);
            }
        }
    });

    confirmPassword.addEventListener("blur", () => {
        if (confirmPassword.value.trim() !== "") {
            if (confirmPassword.value !== password.value) {
                showError(confirmPassword, "Mật khẩu không khớp");
            } else {
                showSuccess(confirmPassword);
            }
        }
    });

    // --- 2. XÓA LỖI NGAY KHI BẮT ĐẦU GÕ LẠI (INPUT) ---
    email.addEventListener("input", () => showSuccess(email));
    password.addEventListener("input", () => showSuccess(password));
    confirmPassword.addEventListener("input", () => showSuccess(confirmPassword));

    // --- 3. XỬ LÝ KHI BẤM NÚT SIGN UP (SUBMIT) ---
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let isValid = true;

        // Check Email
        if (!emailRegex.test(email.value.trim())) {
            showError(email, "Email không đúng định dạng");
            isValid = false;
        }

        // Check Password (Mật khẩu mạnh)
        if (!strongPasswordRegex.test(password.value.trim())) {
            showError(password, "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, thường, số và ký tự đặc biệt");
            isValid = false;
        }

        // Check Confirm Password
        if (confirmPassword.value.trim() === "" || confirmPassword.value !== password.value) {
            showError(confirmPassword, "Mật khẩu không khớp");
            isValid = false;
        }

        // Chuyển trang nếu mọi thứ hợp lệ
        if (isValid) {
            console.log("Form hợp lệ, đang xử lý...");
            window.location.href = "./index-logined.html";
        }
    });
}

// --- 4. TÍNH NĂNG ẨN/HIỆN MẬT KHẨU ---
const togglePasswordIcons = document.querySelectorAll(".js-toggle-password");

togglePasswordIcons.forEach((icon) => {
    icon.addEventListener("click", function () {
        const input = this.closest(".form__text-input").querySelector(".form__input");

        if (input) {
            if (input.type === "password") {
                input.type = "text";
                this.src = "./assets/icons/eye.svg"; // Icon mắt mở
            } else {
                input.type = "password";
                this.src = "./assets/icons/eye-slash.svg"; // Icon mắt nhắm
            }
        }
    });
});
```

### reminder-engine.js

```js
// assets/js/reminder-engine.js
// Bộ máy Thời Vận Cá Nhân (Âm lịch + Bát Tự), Lịch Ăn Chay (tự xử lý tháng thiếu),
// Lễ Phật Giáo API, Nhắc Trước (T-1) / Nhắc Lại Trong Ngày (T-0) & Xuất file .ics
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const ANNIV_STORAGE_KEY = "feng_shui_lunar_anniversaries";
    const REMINDER_STATE_KEY = "feng_shui_reminder_state";

    const pad = (n) => String(n).padStart(2, "0");

    // 1. Dữ liệu Ngũ Hành, Chi Xung / Hợp & Cầu Thông Quan hóa giải xung khắc
    const ELEMENT_META = {
        metal: {
            key: "metal",
            vn: "Kim",
            name: "Hành Kim",
            genBy: "earth",
            generates: "water",
            ctrlBy: "fire",
            controls: "wood",
            dirs: ["Chính Tây", "Tây Bắc"],
            colors: "Trắng, Bạc, Vàng kim",
        },
        wood: {
            key: "wood",
            vn: "Mộc",
            name: "Hành Mộc",
            genBy: "water",
            generates: "fire",
            ctrlBy: "metal",
            controls: "earth",
            dirs: ["Chính Đông", "Đông Nam"],
            colors: "Xanh lá, Xanh ngọc, Xanh lục bảo",
        },
        water: {
            key: "water",
            vn: "Thủy",
            name: "Hành Thủy",
            genBy: "metal",
            generates: "wood",
            ctrlBy: "earth",
            controls: "fire",
            dirs: ["Chính Bắc"],
            colors: "Xanh đại dương, Đen, Xanh lam",
        },
        fire: {
            key: "fire",
            vn: "Hỏa",
            name: "Hành Hỏa",
            genBy: "wood",
            generates: "earth",
            ctrlBy: "water",
            controls: "metal",
            dirs: ["Chính Nam"],
            colors: "Đỏ chu sa, Cam ấm, Hồng, Tím",
        },
        earth: {
            key: "earth",
            vn: "Thổ",
            name: "Hành Thổ",
            genBy: "fire",
            generates: "metal",
            ctrlBy: "wood",
            controls: "water",
            dirs: ["Đông Bắc", "Tây Nam"],
            colors: "Vàng đất, Nâu trầm, Cam đất",
        },
    };

    const STEM_ELEMENTS = ["wood", "wood", "fire", "fire", "earth", "earth", "metal", "metal", "water", "water"];
    const BRANCH_KEYS = ["ty", "suu", "dan", "mao", "thin", "ty_snake", "ngo", "mui", "than", "dau", "tuat", "hoi"];
    const BRANCH_CLASH = [6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4, 5]; // Lục xung (Tý-Ngọ, Dần-Thân...)
    const BRANCH_HARM = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8]; // Tương hại (Dần-Tỵ...)
    const BRANCH_SIX_HARMONY = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2]; // Lục hợp (Dần-Hợi...)
    const BRANCH_TRINE_GROUPS = [
        [0, 4, 8],
        [1, 5, 9],
        [2, 6, 10],
        [3, 7, 11],
    ];

    const HAC_THAN_DIRS = [
        "Đông Bắc",
        "Chính Đông",
        "Đông Nam",
        "Chính Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
        "Chính Bắc",
    ];

    const TRUC_ACTIONS = {
        Kiến: { do: ["Xuất hành", "Khai trương", "Gặp đối tác"], dont: ["Động thổ", "Đào đất"] },
        Trừ: { do: ["Cầu an", "Dọn dẹp", "Khám sức khỏe"], dont: ["Khai trương lớn", "Đi xa"] },
        Mãn: { do: ["Cầu tài", "Khai trương", "Tế tự"], dont: ["Động thổ", "Kiện tụng"] },
        Bình: { do: ["Giao dịch", "Sửa chữa nhẹ", "Cưới gả"], dont: ["Tranh chấp", "Thưa kiện"] },
        Định: { do: ["Ký kết", "Thương lượng", "Nhập học"], dont: ["Xuất hành xa", "Tranh cãi"] },
        Chấp: { do: ["Tuyển dụng", "Tu bổ", "Tế tự"], dont: ["Di chuyển xa", "Mở kho"] },
        Phá: { do: ["Dọn dẹp cũ", "Chữa bệnh", "Giải hạn"], dont: ["Khai trương", "Ký hợp đồng"] },
        Nguy: { do: ["Cầu phúc", "Ăn chay tĩnh tâm", "Nghỉ ngơi"], dont: ["Đầu tư mạo hiểm", "Đi xa"] },
        Thành: { do: ["Khai trương", "Ký kết", "Nhập trạch"], dont: ["Tranh chấp", "Kiện tụng"] },
        Thu: { do: ["Thu hồi công nợ", "Tích trữ", "Cầu tài"], dont: ["Xuất tiền lớn", "An táng"] },
        Khai: { do: ["Khởi sự mới", "Xuất hành", "Gặp quý nhân"], dont: ["Kiện tụng", "An táng"] },
        Bế: { do: ["Học tập", "Tu dưỡng", "Rà soát hồ sơ"], dont: ["Khai trương", "Xuất hành xa"] },
    };

    // 2. Kỳ ăn chay chuẩn (Tháng thiếu 29 ngày tự động lùi nhóm cuối tháng)
    const VEGAN_PLANS = {
        nhi_trai: { label: "Nhị trai (2 ngày/tháng)", days: [1, 15] },
        tu_trai: { label: "Tứ trai (4 ngày/tháng)", days: [1, 14, 15, 30] },
        luc_trai: { label: "Lục trai (6 ngày/tháng)", days: [8, 14, 15, 23, 29, 30] },
        bat_trai: { label: "Bát trai (8 ngày/tháng)", days: [1, 8, 14, 15, 18, 23, 24, 30] },
        thap_trai: { label: "Thập trai (10 ngày/tháng)", days: [1, 8, 14, 15, 18, 23, 24, 28, 29, 30] },
        chay_truong: { label: "Chay trường (Hằng ngày)", days: "all" },
        custom: { label: "Tự chọn theo sức", days: [] },
    };

    // 3. Danh sách Lễ / Vía Phật Giáo Việt Nam chuẩn (dự phòng khi chưa tải được file API riêng)
    const DEFAULT_BUDDHIST_HOLIDAYS = [
        { lunarDay: 1, lunarMonth: 1, name: "Vía Đức Phật Di Lặc" },
        { lunarDay: 15, lunarMonth: 1, name: "Rằm Tháng Giêng (Thượng Nguyên)" },
        { lunarDay: 8, lunarMonth: 2, name: "Ngày Phật Thích Ca Xuất Gia" },
        { lunarDay: 15, lunarMonth: 2, name: "Ngày Phật Thích Ca Nhập Niết Bàn" },
        { lunarDay: 19, lunarMonth: 2, name: "Vía Bồ Tát Quán Thế Âm Đản Sanh" },
        { lunarDay: 21, lunarMonth: 2, name: "Vía Bồ Tát Phổ Hiền" },
        { lunarDay: 15, lunarMonth: 4, name: "Đại Lễ Phật Đản (Vesak)" },
        { lunarDay: 19, lunarMonth: 6, name: "Vía Bồ Tát Quán Thế Âm Thành Đạo" },
        { lunarDay: 13, lunarMonth: 7, name: "Vía Bồ Tát Đại Thế Chí" },
        { lunarDay: 15, lunarMonth: 7, name: "Đại Lễ Vu Lan Báo Hiếu" },
        { lunarDay: 30, lunarMonth: 7, name: "Vía Bồ Tát Địa Tạng Vương" },
        { lunarDay: 19, lunarMonth: 9, name: "Vía Bồ Tát Quán Thế Âm Xuất Gia" },
        { lunarDay: 30, lunarMonth: 9, name: "Vía Đức Phật Dược Sư" },
        { lunarDay: 15, lunarMonth: 10, name: "Rằm Tháng Mười (Hạ Nguyên)" },
        { lunarDay: 17, lunarMonth: 11, name: "Vía Đức Phật A Di Đà" },
        { lunarDay: 8, lunarMonth: 12, name: "Ngày Đức Phật Thích Ca Thành Đạo" },
    ];

    let buddhistHolidaysCache = [...DEFAULT_BUDDHIST_HOLIDAYS];
    let buddhistLoaded = false;

    const DEFAULT_VEGETARIAN_CFG = {
        enabled: true,
        plan: "tu_trai",
        customLunarDays: [1, 14, 15, 30],
        includeBuddhistHolidays: true,
        includeLeapMonth: true,
    };

    const DEFAULT_REMINDER_CFG = {
        enabled: true,
        preRemindTime: "20:00",
        types: {
            badDayForElement: true,
            goodBadHours: true,
            vegetarian: true,
            lunarAnniversaries: true,
        },
        onDayMode: "schedule", // "all_day" | "schedule" | "interval"
        customTimes: ["06:30", "11:15", "17:00"],
        repeatIntervalHours: 2,
        quietHours: { start: "22:00", end: "06:00" },
        browserNotification: false,
        soundAlert: true,
    };

    // Chuẩn hóa linh hoạt nhiều định dạng JSON API lễ Phật giáo của người dùng
    const normalizeBuddhistItems = (raw) => {
        const list = Array.isArray(raw) ? raw : raw?.data || raw?.events || raw?.holidays || [];
        const normalized = [];

        list.forEach((item) => {
            const cat = String(item.category || item.type || item.group || item.loai || "").toLowerCase();
            const title = item.name || item.ten || item.title || item.event_name || "";
            if (!title) return;

            const isBuddhist =
                cat.includes("phat") ||
                cat.includes("buddh") ||
                cat.includes("chay") ||
                /phật|bồ tát|quán thế âm|vu lan|vía|niết bàn|thành đạo|di lặc|a di đà|dược sư|địa tạng/i.test(title);

            if (cat && !isBuddhist) return;

            let lDay = Number(item.lunarDay || item.lunar_day || item.ngay_am || 0);
            let lMonth = Number(item.lunarMonth || item.lunar_month || item.thang_am || 0);

            const combined = String(item.lunarDate || item.lunar_date || item.am_lich || "");
            if ((!lDay || !lMonth) && /^\d{1,2}\/\d{1,2}/.test(combined)) {
                const [d, m] = combined.split("/").map(Number);
                lDay = d;
                lMonth = m;
            }

            if (lDay >= 1 && lDay <= 30 && lMonth >= 1 && lMonth <= 12) {
                normalized.push({ lunarDay: lDay, lunarMonth: lMonth, name: title });
            }
        });

        return normalized;
    };

    const loadBuddhistHolidays = async () => {
        if (buddhistLoaded) return buddhistHolidaysCache;
        buddhistLoaded = true;

        const candidates = ["./api/buddhist-holidays.json", "./api/holidays-2026.json", "./api/holidays-2027.json"];
        for (const path of candidates) {
            try {
                const res = await fetch(path);
                if (!res.ok) continue;
                const parsed = normalizeBuddhistItems(await res.json());
                if (parsed.length > 0) {
                    const merged = [...DEFAULT_BUDDHIST_HOLIDAYS];
                    parsed.forEach((p) => {
                        if (!merged.some((m) => m.lunarDay === p.lunarDay && m.lunarMonth === p.lunarMonth)) {
                            merged.push(p);
                        }
                    });
                    buddhistHolidaysCache = merged;
                    break;
                }
            } catch (err) {
                // Thử nguồn kế tiếp
            }
        }
        return buddhistHolidaysCache;
    };

    const getStoredUser = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const u = JSON.parse(raw);
            return {
                ...u,
                birthHourKey: u.birthHourKey || "mao",
                gender: u.gender || "male",
                vegetarian: { ...DEFAULT_VEGETARIAN_CFG, ...(u.vegetarian || {}) },
                reminders: {
                    ...DEFAULT_REMINDER_CFG,
                    ...(u.reminders || {}),
                    types: { ...DEFAULT_REMINDER_CFG.types, ...(u.reminders?.types || {}) },
                    quietHours: { ...DEFAULT_REMINDER_CFG.quietHours, ...(u.reminders?.quietHours || {}) },
                },
            };
        } catch (err) {
            return null;
        }
    };

    const getAnniversaries = () => {
        try {
            const raw = localStorage.getItem(ANNIV_STORAGE_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (err) {
            return [];
        }
    };

    const getReminderState = () => {
        try {
            return JSON.parse(localStorage.getItem(REMINDER_STATE_KEY) || "{}");
        } catch (err) {
            return {};
        }
    };

    const saveReminderState = (next) => {
        localStorage.setItem(REMINDER_STATE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("reminder-updated"));
    };

    // Tính Con số chủ đạo Pythagoras từ chuỗi YYYY-MM-DD
    const computeLifePathNumber = (birthdateStr) => {
        const digits = String(birthdateStr || "").replace(/\D/g, "");
        if (digits.length < 8) return 1;
        let sum = digits.split("").reduce((acc, ch) => acc + Number(ch), 0);
        while (sum > 9 && ![11, 22, 33].includes(sum)) {
            sum = String(sum)
                .split("")
                .reduce((acc, ch) => acc + Number(ch), 0);
        }
        return sum;
    };

    // Tính hồ sơ Bản mệnh (Nạp âm năm + Nhật Chủ & Dụng Thần Bát Tự chuẩn Lập Xuân)
    const buildUserDestinyProfile = (user) => {
        if (!window.LunarEngine || !user?.birthdate) return null;
        const [y, m, d] = String(user.birthdate).split("-").map(Number);
        if (!y || !m || !d) return null;

        const hourIdx = Math.max(0, BRANCH_KEYS.indexOf(user.birthHourKey || "mao"));
        const repHour24 = hourIdx === 0 ? 0 : hourIdx * 2 - 1;
        const info = window.LunarEngine.getFullDayInfo(d, m, y, repHour24);

        // Chuẩn Tử Bình: chuyển Trụ Năm theo mốc Tiết Lập Xuân (~04/02 Dương lịch)
        const baziYear = m < 2 || (m === 2 && d < 4) ? y - 1 : y;
        const yearStemIdx = (baziYear + 6) % 10;
        const yearChiIdx = (baziYear + 8) % 12;
        const monthStemIdx = ((yearStemIdx % 5) * 2 + info.lunarMonth + 1) % 10;
        const dayStemIdx = (info.jd + 9) % 10;
        const ratStemIdx = ((dayStemIdx % 5) * 2) % 10;
        const hourStemIdx = (ratStemIdx + hourIdx) % 10;

        // Ước lượng Cường / Nhược Nhật Chủ -> Dụng Thần / Hỷ Thần / Kỵ Thần
        const dmKey = STEM_ELEMENTS[dayStemIdx];
        const dmMeta = ELEMENT_META[dmKey];
        const pillarsElem = [
            STEM_ELEMENTS[yearStemIdx],
            STEM_ELEMENTS[monthStemIdx],
            dmKey,
            STEM_ELEMENTS[hourStemIdx],
        ];
        const supportCount = pillarsElem.filter((k) => k === dmKey || k === dmMeta.genBy).length;

        const isWeak = supportCount <= 2;
        const yongShinKey = isWeak ? dmMeta.genBy : dmMeta.generates;
        const xiShinKey = isWeak ? dmKey : dmMeta.controls;
        const jiShinKey = isWeak ? dmMeta.controls : dmMeta.genBy;

        const yearNapAmElemKey = info.yearNapAm.endsWith("Kim")
            ? "metal"
            : info.yearNapAm.endsWith("Mộc")
              ? "wood"
              : info.yearNapAm.endsWith("Thủy")
                ? "water"
                : info.yearNapAm.endsWith("Hỏa")
                  ? "fire"
                  : "earth";

        return {
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            lunarStr: `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`,
            yearCanChi: info.yearCanChi,
            yearChiIdx: info.yearChiIdx,
            baziYearChiIdx: yearChiIdx,
            yearZodiacFile: info.yearZodiacFile,
            yearNapAm: info.yearNapAm,
            yearNapAmElemKey,
            dayMasterName: `${window.LunarEngine.THIEN_CAN[dayStemIdx]} ${dmMeta.vn}`,
            dayMasterKey: dmKey,
            yongShinKey,
            xiShinKey,
            jiShinKey,
            lifePath: computeLifePathNumber(user.birthdate),
        };
    };

    // Kiểm tra 1 ngày Dương lịch có phải ngày ăn chay / Lễ Phật giáo không (Xử lý chuẩn tháng thiếu 29 ngày)
    const evaluateVeganDate = (dateObj, vegCfg = DEFAULT_VEGETARIAN_CFG) => {
        if (!window.LunarEngine) return { isVegan: false, reasons: [] };

        const d = dateObj.getDate();
        const m = dateObj.getMonth() + 1;
        const y = dateObj.getFullYear();
        const info = window.LunarEngine.getFullDayInfo(d, m, y);

        const reasons = [];
        let isVegan = false;

        if (vegCfg.enabled) {
            const allowMonth = !info.lunarLeap || vegCfg.includeLeapMonth;
            if (allowMonth) {
                const planDef = VEGAN_PLANS[vegCfg.plan] || VEGAN_PLANS.tu_trai;
                if (planDef.days === "all") {
                    isVegan = true;
                    reasons.push("Chay trường");
                } else {
                    const rawDays = vegCfg.plan === "custom" ? vegCfg.customLunarDays || [] : planDef.days;
                    // Tự động lùi nhóm ngày cuối tháng (28/29/30) khi tháng thiếu chỉ có 29 ngày
                    let effectiveDays = [...rawDays];
                    if (!info.isFullMonth && effectiveDays.includes(30)) {
                        if (effectiveDays.includes(28) && effectiveDays.includes(29)) {
                            effectiveDays = effectiveDays.filter((x) => ![28, 29, 30].includes(x)).concat([27, 28, 29]);
                        } else if (effectiveDays.includes(29)) {
                            effectiveDays = effectiveDays.filter((x) => ![29, 30].includes(x)).concat([28, 29]);
                        } else {
                            effectiveDays = effectiveDays.filter((x) => x !== 30).concat([29]);
                        }
                    }

                    if (effectiveDays.includes(info.lunarDay)) {
                        isVegan = true;
                        const shortNote =
                            !info.isFullMonth && info.lunarDay === 29 && rawDays.includes(30) ? " (tháng thiếu)" : "";
                        reasons.push(`${planDef.label.split("(")[0].trim()}${shortNote}`);
                    }
                }
            }
        }

        const matchedHolidays = [];
        if (vegCfg.includeBuddhistHolidays && !info.lunarLeap) {
            buddhistHolidaysCache.forEach((h) => {
                const targetDay = !info.isFullMonth && h.lunarDay === 30 ? 29 : h.lunarDay;
                if (h.lunarMonth === info.lunarMonth && targetDay === info.lunarDay) {
                    matchedHolidays.push(h.name);
                    isVegan = true;
                }
            });
        }

        return {
            isVegan,
            isShortMonthShift: !info.isFullMonth && info.lunarDay === 29,
            lunarDay: info.lunarDay,
            lunarMonth: info.lunarMonth,
            isFullMonth: info.isFullMonth,
            reasons,
            holidays: matchedHolidays,
            summary: [...matchedHolidays, ...reasons].join(" • "),
        };
    };

    // Chấm điểm Thời vận ngày theo Bản mệnh + Lọc giờ + Hướng + Cách hóa giải
    const evaluatePersonalDay = (dateObj, user) => {
        if (!window.LunarEngine) return null;

        const d = dateObj.getDate();
        const m = dateObj.getMonth() + 1;
        const y = dateObj.getFullYear();
        const info = window.LunarEngine.getFullDayInfo(d, m, y);
        const destiny = buildUserDestinyProfile(user);
        const veg = evaluateVeganDate(dateObj, user?.vegetarian || DEFAULT_VEGETARIAN_CFG);

        const dayStemIdx = (info.jd + 9) % 10;
        const dayElemKey = info.elementInfo.key;
        const sexagenaryIdx = (((6 * dayStemIdx - 5 * info.dayChiIdx) % 60) + 60) % 60;
        const hacThanDir = HAC_THAN_DIRS[Math.floor(sexagenaryIdx / 7) % 8] || "Chính Nam";

        let score = info.fortuneStatus === "good" ? 78 : info.fortuneStatus === "bad" ? 46 : 64;
        const tags = [];
        const warnings = [];
        const remedies = [];

        if (destiny) {
            const userChi = destiny.yearChiIdx;
            const userElemMeta = ELEMENT_META[destiny.yearNapAmElemKey];
            const yongMeta = ELEMENT_META[destiny.yongShinKey];
            const xiMeta = ELEMENT_META[destiny.xiShinKey];

            // 1. Kiểm tra Địa Chi Hợp / Xung / Hại
            if (BRANCH_CLASH[userChi] === info.dayChiIdx) {
                score -= 22;
                warnings.push(`Ngày ${info.dayCanChi} Lục Xung với tuổi ${destiny.yearCanChi}`);
            } else if (BRANCH_HARM[userChi] === info.dayChiIdx) {
                score -= 12;
                warnings.push(`Ngày ${info.dayCanChi} Tương Hại với tuổi ${destiny.yearCanChi}`);
            } else if (
                BRANCH_SIX_HARMONY[userChi] === info.dayChiIdx ||
                BRANCH_TRINE_GROUPS.some((g) => g.includes(userChi) && g.includes(info.dayChiIdx))
            ) {
                score += 14;
                tags.push(`Tam Hợp / Lục Hợp tuổi ${destiny.yearCanChi}`);
            }

            // 2. Kiểm tra Ngũ Hành khắc bản mệnh & Dụng Thần
            if (dayElemKey === userElemMeta.ctrlBy) {
                score -= 14;
                const bridgeKey = userElemMeta.genBy; // Cầu thông quan: Hành khắc sinh Cầu -> Cầu sinh Bản mệnh
                const bridgeMeta = ELEMENT_META[bridgeKey];
                warnings.push(`Ngày hành ${ELEMENT_META[dayElemKey].vn} khắc Niên mệnh ${userElemMeta.vn}`);
                remedies.push(
                    `Dùng hành ${bridgeMeta.vn} thông quan (${ELEMENT_META[dayElemKey].vn} sinh ${bridgeMeta.vn} → ${bridgeMeta.vn} sinh ${userElemMeta.vn}): ưu tiên trang phục màu ${bridgeMeta.colors}.`,
                );
            } else if (dayElemKey === destiny.yongShinKey || dayElemKey === destiny.xiShinKey) {
                score += 10;
                tags.push(`Vượng Dụng/Hỷ Thần (${ELEMENT_META[dayElemKey].name})`);
            } else if (dayElemKey === destiny.jiShinKey) {
                score -= 8;
                remedies.push(
                    `Ngày gặp Kỵ Thần Bát Tự; nên bổ sung năng lượng ${yongMeta.name} (màu ${yongMeta.colors}, hướng ${yongMeta.dirs.join(" / ")}).`,
                );
            }

            // 3. Lọc Giờ Tốt / Giờ Tránh theo tuổi & bản mệnh
            const userClashBranch = BRANCH_CLASH[userChi];
            const goodHoursList = info.hours12.filter((h) => h.isGood && h.index !== userClashBranch);
            const badHoursList = info.hours12.filter((h) => !h.isGood || h.index === userClashBranch);
            const priorityHour =
                goodHoursList.find((h) => h.elementKey === destiny.yongShinKey || h.elementKey === destiny.xiShinKey) ||
                goodHoursList[0];

            // 4. Hướng xuất hành ưu tiên
            const preferredDirs = [info.directions.tai, info.directions.hy].filter((dir) => dir !== hacThanDir);
            const matchedYongDir = preferredDirs.find((dir) => yongMeta.dirs.includes(dir));
            const bestDirection = matchedYongDir
                ? `${matchedYongDir} (Đại Cát — Trùng Dụng Thần ${yongMeta.vn})`
                : `${info.directions.tai} (Tài Thần) hoặc ${info.directions.hy} (Hỷ Thần)`;

            if (score < 58 || warnings.length > 0) {
                if (priorityHour) {
                    remedies.push(
                        `Mượn giờ lành: Dời giao dịch hoặc xuất hành sang Giờ ${priorityHour.canchi} (${priorityHour.range} — ${priorityHour.lucDieuName}).`,
                    );
                }
                remedies.push(
                    `Hạn chế tranh luận, ký kết gấp hoặc xuất hành thẳng về hướng ${hacThanDir} (Hạc Thần); ưu tiên việc nội bộ hoặc ăn chay tĩnh tâm.`,
                );
            }

            const status = score >= 74 ? "cat" : score < 58 ? "xau" : "binh_hoa";
            const statusLabel =
                status === "cat" ? "Ngày Đại Cát" : status === "xau" ? "Ngày Xấu • Cần Lưu Ý" : "Bình Hòa";
            const actions = TRUC_ACTIONS[info.trucObj.name] || TRUC_ACTIONS.Bế;

            // Quét 7 ngày tới tìm ngày tốt gần nhất nếu hôm nay xấu
            let nextGoodDayText = "";
            for (let offset = 1; offset <= 7; offset++) {
                const probe = new Date(y, m - 1, d + offset);
                const pInfo = window.LunarEngine.getFullDayInfo(
                    probe.getDate(),
                    probe.getMonth() + 1,
                    probe.getFullYear(),
                );
                if (pInfo.fortuneStatus === "good" && BRANCH_CLASH[userChi] !== pInfo.dayChiIdx) {
                    nextGoodDayText = `Ngày tốt kế tiếp hợp tuổi: ${pad(probe.getDate())}/${pad(probe.getMonth() + 1)} (${pInfo.dayCanChi} • Hoàng Đạo)`;
                    break;
                }
            }

            return {
                dateObj,
                solarStr: `${pad(d)}/${pad(m)}/${y}`,
                lunarStr: `${pad(info.lunarDay)}/${pad(info.lunarMonth)} ÂL`,
                info,
                destiny,
                veg,
                score: Math.max(25, Math.min(98, score)),
                status,
                statusLabel,
                tags,
                warnings,
                remedies,
                goodHours: goodHoursList,
                badHours: badHoursList,
                priorityHour,
                bestDirection,
                avoidDirection: `${hacThanDir} (Hạc Thần)`,
                actions,
                nextGoodDayText,
            };
        }

        return null;
    };

    // Tìm ngày ăn chay kế tiếp trong 35 ngày
    const findNextVeganDay = (fromDate, vegCfg) => {
        for (let offset = 1; offset <= 35; offset++) {
            const probe = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + offset);
            const res = evaluateVeganDate(probe, vegCfg);
            if (res.isVegan) {
                return {
                    dateObj: probe,
                    offset,
                    solarStr: `${pad(probe.getDate())}/${pad(probe.getMonth() + 1)}`,
                    ...res,
                };
            }
        }
        return null;
    };

    // Quy đổi Ngày giỗ Âm lịch -> Ngày Dương lịch sắp tới gần nhất
    const resolveUpcomingAnniversary = (anniv, fromDate = new Date()) => {
        if (!window.LunarEngine) return null;
        const todayStart = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());

        for (let yr = todayStart.getFullYear(); yr <= todayStart.getFullYear() + 1; yr++) {
            let conv = window.LunarEngine.convertLunar2Solar(Number(anniv.lunarDay), Number(anniv.lunarMonth), yr, 0);
            if ((!conv || conv.sDay === 0) && Number(anniv.lunarDay) === 30) {
                conv = window.LunarEngine.convertLunar2Solar(29, Number(anniv.lunarMonth), yr, 0);
            }
            if (conv && conv.sDay > 0) {
                const target = new Date(conv.sYear, conv.sMonth - 1, conv.sDay);
                const diffDays = Math.round((target - todayStart) / 86400000);
                if (diffDays >= 0) {
                    return {
                        targetDate: target,
                        solarStr: `${pad(conv.sDay)}/${pad(conv.sMonth)}/${conv.sYear}`,
                        diffDays,
                    };
                }
            }
        }
        return null;
    };

    // Tổng hợp Bản tin Nhắc Thông Minh (Smart Digest) cho Hôm nay (T-0) và Ngày mai (T-1)
    const buildSmartDigest = (user) => {
        if (!user || !window.LunarEngine) return { items: [], hasTomorrowAlert: false, hasTodayAlert: false };

        const now = new Date();
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const todayEval = evaluatePersonalDay(now, user);
        const tomorrowEval = evaluatePersonalDay(tomorrow, user);
        const rem = user.reminders || DEFAULT_REMINDER_CFG;
        const items = [];

        // 1. Nhắc trong ngày (T-0)
        if (todayEval) {
            if (rem.types.vegetarian && todayEval.veg.isVegan) {
                items.push({
                    scope: "today",
                    title: `Hôm nay (${todayEval.lunarStr}) là ngày ăn chay`,
                    detail: `${todayEval.veg.summary}. Giờ tốt hợp mệnh: ${todayEval.goodHours
                        .slice(0, 3)
                        .map((h) => h.shortRange)
                        .join(", ")}.`,
                });
            }
            if (rem.types.badDayForElement && todayEval.status === "xau") {
                items.push({
                    scope: "today",
                    title: `Lưu ý bản mệnh hôm nay (${todayEval.info.dayCanChi})`,
                    detail: `${todayEval.warnings[0] || "Ngày Hắc Đạo"}. ${todayEval.remedies[0] || ""}`,
                });
            }
            // Cảnh báo trước 15 phút khi sắp bước vào canh giờ xấu / xung tuổi
            if (rem.types.goodBadHours) {
                const mins = now.getMinutes();
                const nextHour24 = (now.getHours() + 1) % 24;
                if (mins >= 45 && nextHour24 % 2 === 1) {
                    const nextBrIdx = window.LunarEngine.getBranchIndexFromHour(nextHour24);
                    const nextHourObj = todayEval.info.hours12[nextBrIdx];
                    const isBad = todayEval.badHours.some((h) => h.index === nextBrIdx);
                    if (isBad && nextHourObj) {
                        items.push({
                            scope: "today",
                            title: `Sắp sang giờ nên tránh (${nextHourObj.canchi} • ${nextHourObj.range})`,
                            detail: `Còn ${60 - mins} phút nữa vào khung giờ bất lợi cho bản mệnh; nên chốt gọn việc quan trọng trước thời điểm này.`,
                        });
                    }
                }
            }
        }

        // 2. Nhắc trước cho Ngày mai (T-1)
        if (tomorrowEval) {
            if (rem.types.vegetarian && tomorrowEval.veg.isVegan) {
                items.push({
                    scope: "tomorrow",
                    title: `Nhắc trước: Ngày mai ${tomorrowEval.veg.lunarDay}/${tomorrowEval.veg.lunarMonth} ÂL bạn nhớ ăn chay nhé!`,
                    detail: `Dương lịch ${tomorrowEval.solarStr} (${tomorrowEval.veg.summary}). Nhớ chuẩn bị thực đơn chay từ tối nay.`,
                });
            }
            if (rem.types.badDayForElement && tomorrowEval.status === "xau") {
                items.push({
                    scope: "tomorrow",
                    title: `Cảnh báo sớm ngày mai (${tomorrowEval.solarStr} • ${tomorrowEval.info.dayCanChi})`,
                    detail: `${tomorrowEval.warnings[0] || "Ngày không thuận bản mệnh"}. Khắc phục: ${tomorrowEval.remedies[0] || ""} Hướng tốt: ${tomorrowEval.bestDirection}.`,
                });
            }
        }

        // 3. Nhắc Ngày giỗ Âm lịch sắp tới
        if (rem.types.lunarAnniversaries) {
            getAnniversaries().forEach((a) => {
                const up = resolveUpcomingAnniversary(a, now);
                const lead = Number(a.remindBefore || 3);
                if (up && up.diffDays <= lead) {
                    items.push({
                        scope: up.diffDays === 0 ? "today" : "tomorrow",
                        title:
                            up.diffDays === 0
                                ? `Hôm nay là ${a.title} (${a.lunarDay}/${a.lunarMonth} ÂL)`
                                : `Còn ${up.diffDays} ngày nữa đến ${a.title} (${up.solarStr})`,
                        detail: a.note ? `Ghi chú: ${a.note}` : `Nhằm ngày ${a.lunarDay}/${a.lunarMonth} Âm lịch.`,
                    });
                }
            });
        }

        return {
            items,
            hasTodayAlert: items.some((i) => i.scope === "today"),
            hasTomorrowAlert: items.some((i) => i.scope === "tomorrow"),
        };
    };

    // Phát âm chuông nhẹ bằng Web Audio API (không cần file MP3 ngoài)
    const playGentleChime = () => {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            const ctx = new Ctx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(528, ctx.currentTime);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.9);
        } catch (err) {
            // Trình duyệt chặn autoplay trước khi người dùng tương tác
        }
    };

    // Hiện Toast nổi + Web Notification (nếu bật)
    const showReminderToast = (title, lines = [], options = {}) => {
        let toast = document.getElementById("fs-reminder-toast");
        if (!toast) {
            toast = document.createElement("aside");
            toast.id = "fs-reminder-toast";
            toast.className = "fs-reminder-toast";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            document.body.appendChild(toast);
        }

        const bodyHtml = lines.map((l) => `<p>${l}</p>`).join("");
        toast.innerHTML = `
            <div class="fs-reminder-toast__head">
                <strong class="fs-reminder-toast__title">${title}</strong>
                <button type="button" class="fs-reminder-toast__close" aria-label="Đóng thông báo">&#10005;</button>
            </div>
            <div class="fs-reminder-toast__body">${bodyHtml}</div>
            <div class="fs-reminder-toast__actions">
                <button type="button" class="btn profile-digest__btn" data-toast-snooze="30">Nhắc lại sau 30p</button>
                <button type="button" class="btn profile-digest__btn profile-digest__btn--done" data-toast-done="true">Đã ghi nhớ</button>
            </div>
        `;
        toast.hidden = false;

        if (options.sound) playGentleChime();
        if (options.browserNotification && "Notification" in window && Notification.permission === "granted") {
            new Notification(title, { body: lines.join(" • ") });
        }

        toast.querySelector(".fs-reminder-toast__close")?.addEventListener("click", () => {
            toast.hidden = true;
        });
        toast.querySelector("[data-toast-snooze]")?.addEventListener("click", () => {
            const st = getReminderState();
            st.snoozeUntil = Date.now() + 30 * 60000;
            saveReminderState(st);
            toast.hidden = true;
        });
        toast.querySelector("[data-toast-done]")?.addEventListener("click", () => {
            const st = getReminderState();
            const now = new Date();
            st.doneDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
            saveReminderState(st);
            toast.hidden = true;
            document.getElementById("profile-reminder-banner")?.setAttribute("hidden", "");
        });
    };

    const isQuietTime = (now, quietHours) => {
        if (!quietHours?.start || !quietHours?.end) return false;
        const curMins = now.getHours() * 60 + now.getMinutes();
        const [sH, sM] = quietHours.start.split(":").map(Number);
        const [eH, eM] = quietHours.end.split(":").map(Number);
        const startM = sH * 60 + sM;
        const endM = eH * 60 + eM;
        return startM > endM ? curMins >= startM || curMins < endM : curMins >= startM && curMins < endM;
    };

    // Vòng lặp kiểm tra mốc giờ nhắc T-1 & T-0 mỗi 60 giây
    const runSchedulerTick = () => {
        const user = getStoredUser();
        if (!user || !user.reminders?.enabled) return;

        const now = new Date();
        const rem = user.reminders;
        if (isQuietTime(now, rem.quietHours)) return;

        const state = getReminderState();
        const todayKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        if (state.doneDate === todayKey) return;
        if (state.snoozeUntil && Date.now() < state.snoozeUntil) return;

        const curHHMM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
        const digest = buildSmartDigest(user);
        if (!digest.items.length) return;

        state.fired = state.fired || {};
        let triggerKey = "";

        // Kiểm tra mốc nhắc trước tối hôm trước (T-1)
        if (digest.hasTomorrowAlert && curHHMM === rem.preRemindTime) {
            triggerKey = `${todayKey}_pre_${curHHMM}`;
        }
        // Kiểm tra mốc nhắc trong ngày (T-0)
        else if (digest.hasTodayAlert && rem.onDayMode === "schedule" && rem.customTimes.includes(curHHMM)) {
            triggerKey = `${todayKey}_slot_${curHHMM}`;
        } else if (digest.hasTodayAlert && rem.onDayMode === "interval") {
            const step = Math.max(1, Number(rem.repeatIntervalHours || 2));
            if (now.getMinutes() === 0 && now.getHours() % step === 0) {
                triggerKey = `${todayKey}_int_${now.getHours()}`;
            }
        }

        if (triggerKey && !state.fired[triggerKey]) {
            state.fired[triggerKey] = true;
            saveReminderState(state);
            showReminderToast(
                "Nhắc nhở Lịch Phong Thủy",
                digest.items.map((i) => `${i.title} — ${i.detail}`),
                { sound: rem.soundAlert, browserNotification: rem.browserNotification },
            );
        }
    };

    // Xuất file .ics (12 tháng Ăn chay + Lễ Phật giáo + Ngày giỗ Âm lịch kèm VALARM nhắc trước)
    const exportPersonalIcsCalendar = (user) => {
        if (!window.LunarEngine) return;
        const now = new Date();
        const lines = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//Lich Phong Thuy//Personal Reminder//VI",
            "CALSCALE:GREGORIAN",
        ];

        const addEvent = (dateObj, summary, description) => {
            const y = dateObj.getFullYear();
            const m = pad(dateObj.getMonth() + 1);
            const d = pad(dateObj.getDate());
            const nextD = new Date(y, dateObj.getMonth(), dateObj.getDate() + 1);
            const dtStart = `${y}${m}${d}`;
            const dtEnd = `${nextD.getFullYear()}${pad(nextD.getMonth() + 1)}${pad(nextD.getDate())}`;
            const uid = `${dtStart}-${Math.random().toString(36).slice(2, 8)}@lichphongthuy.vn`;

            lines.push(
                "BEGIN:VEVENT",
                `UID:${uid}`,
                `DTSTART;VALUE=DATE:${dtStart}`,
                `DTEND;VALUE=DATE:${dtEnd}`,
                `SUMMARY:${summary}`,
                `DESCRIPTION:${description}`,
                "BEGIN:VALARM",
                "ACTION:DISPLAY",
                "TRIGGER:-PT4H",
                `DESCRIPTION:Nhắc trước: ${summary}`,
                "END:VALARM",
                "END:VEVENT",
            );
        };

        // 365 ngày ăn chay & Lễ Phật giáo
        for (let i = 0; i < 365; i++) {
            const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
            const veg = evaluateVeganDate(probe, user?.vegetarian || DEFAULT_VEGETARIAN_CFG);
            if (veg.isVegan) {
                addEvent(
                    probe,
                    `Ăn chay (${veg.lunarDay}/${veg.lunarMonth} ÂL): ${veg.summary}`,
                    `Ngày ăn chay & Lễ Phật giáo theo cài đặt Lịch Phong Thủy.`,
                );
            }
        }

        // Ngày giỗ Âm lịch
        getAnniversaries().forEach((a) => {
            const up = resolveUpcomingAnniversary(a, now);
            if (up) {
                addEvent(
                    up.targetDate,
                    `${a.title} (${a.lunarDay}/${a.lunarMonth} ÂL)`,
                    a.note || "Ngày giỗ / kỷ niệm Âm lịch.",
                );
            }
        });

        lines.push("END:VCALENDAR");
        const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `lich-an-chay-ban-menh-${now.getFullYear()}.ics`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const escapeHtmlSafe = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const syncHeaderNotifBell = () => {
        const root = document.getElementById("header-notif-root");
        const badgeEl = document.getElementById("header-notif-badge");
        const listEl = document.getElementById("header-notif-list");
        const subEl = document.getElementById("header-notif-summary-text");
        const triggerEl = document.getElementById("header-notif-trigger");
        const actionsEl = root?.querySelector(".header__notif-actions");
        if (!root || !badgeEl || !listEl) return;

        const user = getStoredUser();
        if (!user || !user.birthdate) {
            root.dataset.hasUnread = "false";
            badgeEl.hidden = true;
            if (actionsEl) actionsEl.hidden = true;
            if (subEl) subEl.textContent = "Chưa thiết lập ngày sinh";
            listEl.innerHTML = `
                <li class="header__notif-empty">
                    Cập nhật ngày sinh &amp; kỳ ăn chay trong <strong>Hồ sơ</strong> để nhận nhắc trước ngày tốt/xấu, giờ hợp mệnh và lịch chay.
                </li>
            `;
            return;
        }

        const digest = buildSmartDigest(user);
        const state = getReminderState();
        const now = new Date();
        const todayKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const isDoneToday = state.doneDate === todayKey;
        const isSnoozed = Boolean(state.snoozeUntil && Date.now() < state.snoozeUntil);
        const unreadCount = !user.reminders?.enabled || isDoneToday || isSnoozed ? 0 : digest.items.length;

        root.dataset.hasUnread = String(unreadCount > 0);
        badgeEl.hidden = unreadCount === 0;
        badgeEl.textContent = unreadCount > 9 ? "9+" : String(unreadCount);

        if (triggerEl) {
            triggerEl.setAttribute(
                "aria-label",
                unreadCount > 0
                    ? `Bạn có ${unreadCount} lời nhắc bản mệnh và lịch ăn chay`
                    : "Thông báo thời vận và lịch ăn chay (Không có lời nhắc mới)",
            );
        }

        if (subEl) {
            subEl.textContent = isDoneToday
                ? "Đã ghi nhớ các lời nhắc hôm nay"
                : isSnoozed
                  ? "Đang tạm hoãn thông báo"
                  : `${digest.items.length} lưu ý cho Hôm nay & Ngày mai`;
        }

        if (actionsEl) {
            actionsEl.hidden = digest.items.length === 0 || isDoneToday;
        }

        if (!digest.items.length) {
            listEl.innerHTML = `
                <li class="header__notif-empty">
                    Hôm nay và ngày mai bản mệnh bình hòa, chưa có lịch ăn chay hay cảnh báo xung khắc nào.
                </li>
            `;
        } else {
            listEl.innerHTML = digest.items
                .map((item) => {
                    const isTomorrow = item.scope === "tomorrow";
                    return `
                        <li class="header__notif-item ${isDoneToday ? "is-read" : ""}" data-scope="${item.scope}">
                            <div class="header__notif-item-top">
                                <span class="header__notif-tag ${isTomorrow ? "header__notif-tag--tomorrow" : ""}">
                                    ${isTomorrow ? "Nhắc trước ngày mai" : "Hôm nay"}
                                </span>
                            </div>
                            <strong class="header__notif-item-title">${escapeHtmlSafe(item.title)}</strong>
                            <p class="header__notif-item-desc">${escapeHtmlSafe(item.detail)}</p>
                        </li>
                    `;
                })
                .join("");
        }

        // Gắn sự kiện click 1 lần duy nhất trên vùng Popover
        if (root.dataset.notifBound !== "true") {
            root.dataset.notifBound = "true";
            root.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-notif-action]");
                if (!btn) return;
                const action = btn.dataset.notifAction;
                const st = getReminderState();

                if (action === "snooze-30") {
                    st.snoozeUntil = Date.now() + 30 * 60000;
                    saveReminderState(st);
                } else if (action === "mark-done") {
                    const cur = new Date();
                    st.doneDate = `${cur.getFullYear()}-${pad(cur.getMonth() + 1)}-${pad(cur.getDate())}`;
                    saveReminderState(st);
                    document.getElementById("profile-reminder-banner")?.setAttribute("hidden", "");
                    document.getElementById("fs-reminder-toast")?.setAttribute("hidden", "");
                }
                document.getElementById("header-notif-dropdown")?.removeAttribute("open");
            });
        }
    };

    window.ReminderEngine = {
        VEGAN_PLANS,
        BRANCH_KEYS,
        DEFAULT_VEGETARIAN_CFG,
        DEFAULT_REMINDER_CFG,
        loadBuddhistHolidays,
        getStoredUser,
        getAnniversaries,
        getReminderState,
        saveReminderState,
        buildUserDestinyProfile,
        evaluateVeganDate,
        evaluatePersonalDay,
        findNextVeganDay,
        resolveUpcomingAnniversary,
        buildSmartDigest,
        showReminderToast,
        exportPersonalIcsCalendar,
        syncHeaderNotifBell,
        requestNotificationPermission: async () => {
            if (!("Notification" in window)) return "unsupported";
            if (Notification.permission === "granted") return "granted";
            return await Notification.requestPermission();
        },
    };

    const bootReminderEngine = async () => {
        await loadBuddhistHolidays();
        syncHeaderNotifBell();
        runSchedulerTick();
    };

    document.addEventListener("DOMContentLoaded", () => {
        bootReminderEngine();
        setInterval(() => {
            syncHeaderNotifBell();
            runSchedulerTick();
        }, 60000);
    });

    window.addEventListener("template-loaded", syncHeaderNotifBell);
    window.addEventListener("reminder-updated", syncHeaderNotifBell);
})();
```

### script.js

```js
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

/**
 * Hàm tải template
 *
 * Cách dùng:
 * <div id="parent"></div>
 * <script>
 *  load("#parent", "./path-to-template.html");
 * </script>
 */
// Trong assets/js/script.js (Dòng 13 - 29)
function load(selector, path) {
    const targetEl = $(selector);
    if (!targetEl) {
        console.warn(`[load] Không tìm thấy thẻ "${selector}" trong index.html!`);
        return;
    }

    const cached = localStorage.getItem(path);
    if (cached && cached.trim() !== "") {
        targetEl.innerHTML = cached;
    }

    fetch(path)
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status} - Không tìm thấy file tại đường dẫn: ${path}`);
            }
            return res.text();
        })
        .then((html) => {
            if (html.trim() === "") {
                console.warn(`[load] File "${path}" đang RỖNG (0 ký tự). Hãy kiểm tra và bấm Ctrl+S trong VS Code!`);
                return;
            }
            if (html !== cached) {
                targetEl.innerHTML = html;
                localStorage.setItem(path, html);
            }
        })
        .catch((err) => {
            console.error(`[load] Lỗi khi nạp "${path}":`, err.message);
        })
        .finally(() => {
            window.dispatchEvent(new Event("template-loaded"));
        });
}

/**
 * Hàm kiểm tra một phần tử
 * có bị ẩn bởi display: none không
 */
function isHidden(element) {
    if (!element) return true;

    if (window.getComputedStyle(element).display === "none") {
        return true;
    }

    let parent = element.parentElement;
    while (parent) {
        if (window.getComputedStyle(parent).display === "none") {
            return true;
        }
        parent = parent.parentElement;
    }

    return false;
}

/**
 * Hàm buộc một hành động phải đợi
 * sau một khoảng thời gian mới được thực thi
 */
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, timeout);
    };
}

/**
 * Hàm tính toán vị trí arrow cho dropdown
 *
 * Cách dùng:
 * 1. Thêm class "js-dropdown-list" vào thẻ ul cấp 1
 * 2. CSS "left" cho arrow qua biến "--arrow-left-pos"
 */
const calArrowPos = debounce(() => {
    if (isHidden($(".js-dropdown-list"))) return;

    const items = $$(".js-dropdown-list > li");

    items.forEach((item) => {
        const arrowPos = item.offsetLeft + item.offsetWidth / 2;
        item.style.setProperty("--arrow-left-pos", `${arrowPos}px`);
    });
});

// Tính toán lại vị trí arrow khi resize trình duyệt
window.addEventListener("resize", calArrowPos);

// Tính toán lại vị trí arrow sau khi tải template
window.addEventListener("template-loaded", calArrowPos);

/**
 * Giữ active menu khi hover
 *
 * Cách dùng:
 * 1. Thêm class "js-menu-list" vào thẻ ul menu chính
 * 2. Thêm class "js-dropdown" vào class "dropdown" hiện tại
 *  nếu muốn reset lại item active khi ẩn menu
 */
window.addEventListener("template-loaded", handleActiveMenu);

function handleActiveMenu() {
    const dropdowns = $$(".js-dropdown");
    const menus = $$(".js-menu-list");
    const activeClass = "menu-column__item--active";

    const removeActive = (menu) => {
        menu.querySelector(`.${activeClass}`)?.classList.remove(activeClass);
    };

    const init = () => {
        menus.forEach((menu) => {
            const items = menu.children;
            if (!items.length) return;

            removeActive(menu);
            if (window.innerWidth > 991) items[0].classList.add(activeClass);

            Array.from(items).forEach((item) => {
                item.onmouseenter = () => {
                    if (window.innerWidth <= 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                };
                item.onclick = () => {
                    if (window.innerWidth > 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                    item.scrollIntoView();
                };
            });
        });
    };

    init();

    dropdowns.forEach((dropdown) => {
        dropdown.onmouseleave = () => init();
    });
}

/**
 * JS toggle
 *
 * Cách dùng:
 * <button class="js-toggle" toggle-target="#box">Click</button>
 * <div id="box">Content show/hide</div>
 */
window.addEventListener("template-loaded", initJsToggle);

// function initJsToggle() {
//     $$(".js-toggle").forEach((button) => {
//         const target = button.getAttribute("toggle-target");
//         if (!target) {
//             document.body.innerText = `Cần thêm toggle-target cho: ${button.outerHTML}`;
//         }
//         button.onclick = (e) => {
//             e.preventDefault();

//             if (!$(target)) {
//                 return (document.body.innerText = `Không tìm thấy phần tử "${target}"`);
//             }
//             const isHidden = $(target).classList.contains("hide");

//             requestAnimationFrame(() => {
//                 $(target).classList.toggle("hide", !isHidden);
//                 $(target).classList.toggle("show", isHidden);
//             });
//         };

//         document.onclick = function (e) {
//             if (!e.target.closest(target)) {
//                 const isHidden = $(target).classList.contains("hide");
//                 if (!isHidden) {
//                     button.click();
//                 }
//             }
//         };
//     });
// }

function initJsToggle() {
    $$(".js-toggle").forEach((button) => {
        // Đọc qua dataset.toggleTarget chuẩn HTML5 (hỗ trợ lùi về toggle-target cũ nếu còn sót)
        const target = button.dataset.toggleTarget || button.getAttribute("toggle-target");
        if (!target) return;

        button.onclick = (e) => {
            e.preventDefault();
            const targetEl = $(target);
            if (!targetEl) return;

            const isHidden = targetEl.classList.contains("hide");
            requestAnimationFrame(() => {
                targetEl.classList.toggle("hide", !isHidden);
                targetEl.classList.toggle("show", isHidden);
                button.setAttribute("aria-expanded", String(isHidden));
            });
        };
    });
}

window.addEventListener("template-loaded", () => {
    const links = $$(".js-dropdown-list > li > a");

    links.forEach((link) => {
        link.onclick = () => {
            if (window.innerWidth > 991) return;
            const item = link.closest("li");
            item.classList.toggle("navbar__item--active");
        };
    });
});
```

### sidebar.js

```js
// assets/js/sidebar.js
// Chuyên trách duy nhất Sidebar: Bật/tắt ngăn kéo Mobile Drawer, Khóa cuộn <body> & Đồng bộ Active Link
(() => {
    let isSidebarGlobalBound = false;

    const toggleSidebar = (forceClose = false) => {
        const sidebar = document.getElementById("calendar-sidebar");
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");
        if (!sidebar || !burgerBtn || !backdrop) return;

        const isOpen = sidebar.classList.contains("is-open");
        const nextState = forceClose ? false : !isOpen;

        sidebar.classList.toggle("is-open", nextState);
        burgerBtn.classList.toggle("is-active", nextState);
        backdrop.classList.toggle("is-active", nextState);
        burgerBtn.setAttribute("aria-expanded", String(nextState));

        document.body.style.overflow = nextState ? "hidden" : "";
    };

    const syncActiveSidebarLink = () => {
        const rawPage = window.location.pathname.split("/").pop() || "index.html";
        let targetNavPage = rawPage;
        if (rawPage === "detail.html") {
            targetNavPage = "index.html";
        } else if (rawPage === "iching-detail.html" || rawPage === "tarot-detail.html") {
            targetNavPage = "utilities.html";
        }

        const sidebarLinks = document.querySelectorAll(".sidebar__link[data-nav-page]");
        sidebarLinks.forEach((link) => {
            const isMatch = link.dataset.navPage === targetNavPage;
            link.classList.toggle("sidebar__link--active", isMatch);
            if (isMatch) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    };

    const initSidebar = () => {
        const burgerBtn = document.getElementById("burger-btn");
        const backdrop = document.getElementById("sidebar-backdrop");

        if (burgerBtn) burgerBtn.onclick = () => toggleSidebar();
        if (backdrop) backdrop.onclick = () => toggleSidebar(true);

        syncActiveSidebarLink();
    };

    if (!isSidebarGlobalBound) {
        isSidebarGlobalBound = true;

        window.addEventListener("resize", () => {
            const sidebar = document.getElementById("calendar-sidebar");
            if (window.innerWidth >= 768 && sidebar?.classList.contains("is-open")) {
                toggleSidebar(true);
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") toggleSidebar(true);
        });
    }

    document.addEventListener("DOMContentLoaded", initSidebar);
    window.addEventListener("template-loaded", initSidebar);
})();
```

### tarot-detail.js

```js
// assets/js/tarot-detail.js
// Đồng bộ schema ./api/tarot.json — tái sử dụng window.AppUtils
(() => {
    const { pad, setText, escapeHtml, scrollActiveIntoView, bindActivateKey, bindShareButton, createLightbox } =
        window.AppUtils;

    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = "webp";
    const TAROT_FALLBACK_EXT = "png";

    const SUIT_META = {
        major: {
            short: "Ẩn Chính",
            vi: "Bộ Ẩn Chính (22 lá)",
            en: "Major Arcana",
            eyebrow: "Bộ Ẩn Chính • Major Arcana",
            guideTitle: "3. Đặc Tính Bộ Ẩn Chính (Major Arcana)",
            guideDesc:
                "22 lá Bộ Ẩn Chính phản ánh những bài học tinh thần cốt lõi, bước ngoặt lớn và quy luật nhân quả dài hạn trong hành trình trưởng thành. Khi một lá Ẩn Chính xuất hiện, thông điệp thường mang tầm ảnh hưởng sâu rộng hơn những sự vụ ngắn hạn thường ngày.",
        },
        wands: {
            short: "Bộ Gậy",
            vi: "Bộ Gậy (14 lá)",
            en: "Suit of Wands",
            eyebrow: "Bộ Gậy (Hành Lửa) • Wands",
            guideTitle: "3. Đặc Tính Bộ Gậy (Wands • Nguyên Tố Lửa)",
            guideDesc:
                "Bộ Gậy gắn liền với nguyên tố Lửa — đại diện cho nhiệt huyết, cảm hứng sáng tạo, khát vọng chinh phục và tốc độ hành động. Năng lượng của Bộ Gậy thúc đẩy bạn chủ động khởi xướng dự án, thể hiện bản lĩnh cá nhân và giữ ngọn lửa đam mê bền bỉ.",
        },
        swords: {
            short: "Bộ Kiếm",
            vi: "Bộ Kiếm (14 lá)",
            en: "Suit of Swords",
            eyebrow: "Bộ Kiếm (Hành Khí) • Swords",
            guideTitle: "3. Đặc Tính Bộ Kiếm (Swords • Nguyên Tố Khí)",
            guideDesc:
                "Bộ Kiếm thuộc nguyên tố Khí — biểu trưng cho trí tuệ sắc bén, tư duy phân tích, giao tiếp minh bạch và những quyết định lý trí. Các lá Kiếm thường mời gọi bạn nhìn thẳng vào sự thật, tháo gỡ khúc mắc bằng sự khách quan và ranh giới rõ ràng.",
        },
        cups: {
            short: "Bộ Cốc",
            vi: "Bộ Cốc (14 lá)",
            en: "Suit of Cups",
            eyebrow: "Bộ Cốc (Hành Nước) • Cups",
            guideTitle: "3. Đặc Tính Bộ Cốc (Cups • Nguyên Tố Nước)",
            guideDesc:
                "Bộ Cốc mang năng lượng nguyên tố Nước — đại diện cho thế giới cảm xúc, trực giác, lòng trắc ẩn, tình thân và cảm hứng nghệ thuật. Những lá bài Bộ Cốc nhắc bạn lắng nghe trái tim, nuôi dưỡng kết nối chân thành và giữ sự hài hòa nội tâm.",
        },
        pentacles: {
            short: "Bộ Tiền",
            vi: "Bộ Tiền (14 lá)",
            en: "Suit of Pentacles",
            eyebrow: "Bộ Tiền (Hành Đất) • Pentacles",
            guideTitle: "3. Đặc Tính Bộ Tiền (Pentacles • Nguyên Tố Đất)",
            guideDesc:
                "Bộ Tiền gắn với nguyên tố Đất — biểu tượng của tài chính, sự nghiệp thực chiến, sức khỏe thể chất và những thành quả bền vững. Năng lượng Bộ Tiền đề cao sự kiên trì, tính kỷ luật và khả năng biến ý tưởng thành giá trị hữu hình dài lâu.",
        },
    };

    const ELEMENT_META = {
        fire: {
            label: "Nguyên tố Lửa",
            domain: "Ý chí, sáng tạo & hành động",
            icon: "./assets/icons/fire.svg",
            filtered: false,
        },
        water: {
            label: "Nguyên tố Nước",
            domain: "Cảm xúc, trực giác & kết nối",
            icon: "./assets/icons/water.svg",
            filtered: false,
        },
        air: {
            label: "Nguyên tố Khí",
            domain: "Trí tuệ, giao tiếp & chân lý",
            icon: "./assets/icons/sparkle.svg",
            filtered: true,
        },
        earth: {
            label: "Nguyên tố Đất",
            domain: "Tài chính, thực tiễn & nền tảng",
            icon: "./assets/icons/earth.svg",
            filtered: false,
        },
    };

    let tarotCards = [];
    let activeCard = null;
    let isUpright = true;
    let activeFilter = "all";

    const normalizeCard = (raw) => {
        const id = Number(raw.id ?? 0);
        const arcana = raw.arcana || (raw.suit && raw.suit !== "major" ? "minor" : "major");
        const groupKey = raw.suit || (arcana === "major" ? "major" : "wands");
        const element =
            raw.element ||
            (groupKey === "wands" ? "fire" : groupKey === "cups" ? "water" : groupKey === "swords" ? "air" : "earth");

        const viName = typeof raw.name === "object" ? raw.name?.vi || raw.name?.en || "" : raw.vn || raw.name || "";
        const enName = typeof raw.name === "object" ? raw.name?.en || "" : raw.en || "";
        const label = raw.label || raw.roman || String(raw.number ?? id);

        const up = raw.upright || {};
        const rev = raw.reversed || {};

        const upKeywords = Array.isArray(up.keywords)
            ? up.keywords
            : typeof raw.keywords_upright === "string"
              ? raw.keywords_upright
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
              : [];

        const revKeywords = Array.isArray(rev.keywords)
            ? rev.keywords
            : typeof raw.keywords_reversed === "string"
              ? raw.keywords_reversed
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
              : [];

        return {
            id,
            idStr: pad(id),
            arcana,
            groupKey,
            element,
            number: raw.number ?? id,
            rank: raw.rank || "",
            label,
            slug: raw.slug || `${pad(id)}-card`,
            vi: viName,
            en: enName,
            upright: {
                keywords: upKeywords,
                summary: up.summary || raw.keywords_upright || upKeywords.join(", "),
                message: up.message || raw.msg_upright || "",
                career: up.aspects?.career || raw.career || "",
            },
            reversed: {
                keywords: revKeywords,
                summary: rev.summary || raw.keywords_reversed || revKeywords.join(", "),
                message: rev.message || raw.msg_reversed || "",
                career: rev.aspects?.career || raw.career || "",
            },
        };
    };

    const getCardImgUrl = (card, ext = TAROT_IMG_EXT) => `${TAROT_IMG_DIR}/${card.groupKey}/${card.slug}.${ext}`;

    const getDetailHref = (card, upright = true) =>
        `./tarot-detail.html?slug=${encodeURIComponent(card.slug)}&orientation=${upright ? "upright" : "reversed"}`;

    const formatDisplayTitle = (card) => {
        const prefix = card.arcana === "major" && card.label ? `${card.label}. ` : "";
        return `${prefix}${card.vi}`;
    };

    const syncUrlOrientation = () => {
        if (!activeCard || !window.history?.replaceState) return;
        const url = new URL(window.location.href);
        url.searchParams.set("slug", activeCard.slug);
        url.searchParams.set("orientation", isUpright ? "upright" : "reversed");
        window.history.replaceState(null, "", url.toString());
    };

    const renderOrientationUI = () => {
        if (!activeCard) return;

        const orientationKey = isUpright ? "upright" : "reversed";
        const activeBranch = isUpright ? activeCard.upright : activeCard.reversed;
        const displayTitle = formatDisplayTitle(activeCard);
        const orientLabel = isUpright ? "Chiều Xuôi (Upright)" : "Chiều Ngược (Reversed)";

        const cardShell = document.getElementById("trd-card-shell");
        const posterEl = document.getElementById("trd-poster-figure");
        const orientBadge = document.getElementById("trd-orient-badge");
        const kwListEl = document.getElementById("trd-keywords-list");

        if (cardShell) cardShell.dataset.orientation = orientationKey;
        if (posterEl) {
            posterEl.dataset.orientation = orientationKey;
            posterEl.dataset.caption = `${displayTitle} (${activeCard.en}) — ${orientLabel}`;
            posterEl.setAttribute("aria-label", `Phóng to lá bài ${displayTitle} — ${orientLabel}`);
        }

        if (orientBadge) {
            orientBadge.dataset.orientation = orientationKey;
            orientBadge.textContent = isUpright
                ? "✦ Đang xem: Chiều Xuôi (Upright)"
                : "↺ Đang xem: Chiều Ngược (Reversed)";
        }

        if (kwListEl) {
            kwListEl.innerHTML = activeBranch.keywords
                .map((kw) => `<li class="tarot-hero-meta__keyword">${escapeHtml(kw)}</li>`)
                .join("");
        }

        setText("trd-hero-message", activeBranch.message);
        setText("trd-hero-summary", `— ${activeBranch.summary}`);
        setText("trd-stat-orient", isUpright ? "Chiều Xuôi" : "Chiều Ngược");

        document.querySelectorAll(".div-orient-switch__btn[data-set-orient]").forEach((btn) => {
            const isMatch = btn.dataset.setOrient === orientationKey;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });

        document.querySelectorAll("[data-compare-orient]").forEach((box) => {
            box.classList.toggle("is-active-orient", box.dataset.compareOrient === orientationKey);
        });
    };

    const renderRelatedCards = (card) => {
        const gridEl = document.getElementById("trd-related-grid");
        if (!gridEl) return;

        const sameSuit = tarotCards.filter((c) => c.groupKey === card.groupKey);
        const curIdx = sameSuit.findIndex((c) => c.id === card.id);
        if (curIdx === -1 || sameSuit.length <= 1) {
            gridEl.innerHTML = "";
            return;
        }

        const offsets = [-2, -1, 1, 2];
        const picked = [];
        const seen = new Set([card.id]);

        offsets.forEach((step) => {
            const candidate = sameSuit[(curIdx + step + sameSuit.length) % sameSuit.length];
            if (candidate && !seen.has(candidate.id)) {
                seen.add(candidate.id);
                picked.push(candidate);
            }
        });

        gridEl.innerHTML = picked
            .slice(0, 4)
            .map((target) => {
                const imgUrl = getCardImgUrl(target, TAROT_IMG_EXT);
                const fallbackUrl = getCardImgUrl(target, TAROT_FALLBACK_EXT);
                const title = formatDisplayTitle(target);
                return `
                    <a
                        href="${getDetailHref(target, true)}"
                        class="tarot-rel-card"
                        title="Xem chi tiết lá bài ${escapeHtml(title)} (${escapeHtml(target.en)})"
                    >
                        <div class="tarot-rel-card__thumb">
                            <img
                                src="${imgUrl}"
                                alt="Lá bài Tarot ${escapeHtml(title)} (${escapeHtml(target.en)})"
                                width="350"
                                height="600"
                                loading="lazy"
                                decoding="async"
                                class="tarot-rel-card__img"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
                            />
                            <span class="tarot-rel-card__badge">#${target.idStr} • ${escapeHtml(target.label)}</span>
                        </div>
                        <div class="tarot-rel-card__body">
                            <strong class="tarot-rel-card__title">${escapeHtml(title)}</strong>
                            <span class="tarot-rel-card__sub">${escapeHtml(target.en)}</span>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("trd-sidebar-list");
        const countEl = document.getElementById("trd-sidebar-count");
        const searchVal = (document.getElementById("trd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = tarotCards.filter((c) => {
            if (activeFilter !== "all" && c.groupKey !== activeFilter) return false;
            if (searchVal) {
                const suitMeta = SUIT_META[c.groupKey] || SUIT_META.major;
                const haystack = [
                    c.idStr,
                    String(c.id),
                    c.label,
                    c.vi,
                    c.en,
                    suitMeta.short,
                    suitMeta.en,
                    c.upright.keywords.join(" "),
                    c.reversed.keywords.join(" "),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} lá`;

        listEl.innerHTML = filtered
            .map((c) => {
                const isCurrent = activeCard && c.id === activeCard.id;
                const suitMeta = SUIT_META[c.groupKey] || SUIT_META.major;
                const title = formatDisplayTitle(c);

                return `
                    <a
                        href="${getDetailHref(c, true)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-suit="${c.groupKey}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Lá #${c.idStr}: ${escapeHtml(title)} (${escapeHtml(c.en)})"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>${escapeHtml(c.label)}</small>
                            <strong>${c.idStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${escapeHtml(title)}</strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(c.en)} • ${escapeHtml(suitMeta.short)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        scrollActiveIntoView(listEl);
    };

    const renderActiveCard = (card) => {
        if (!card) return;
        activeCard = card;

        const suitMeta = SUIT_META[card.groupKey] || SUIT_META.major;
        const elemMeta = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const displayTitle = formatDisplayTitle(card);

        document.title = `${displayTitle} (${card.en}) - Tarot Rider-Waite | Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.content = `Giải nghĩa lá bài Tarot ${displayTitle} (${card.en}): ${card.upright.summary} ${card.upright.message}`;
        }

        // Prev / Next
        const idx = tarotCards.findIndex((c) => c.id === card.id);
        const prevCard = tarotCards[(idx - 1 + tarotCards.length) % tarotCards.length];
        const nextCard = tarotCards[(idx + 1) % tarotCards.length];

        if (prevCard) {
            const prevBtn = document.getElementById("trd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevCard, true);
                prevBtn.title = `Lá trước: ${formatDisplayTitle(prevCard)} (${prevCard.en})`;
            }
        }
        if (nextCard) {
            const nextBtn = document.getElementById("trd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextCard, true);
                nextBtn.title = `Lá tiếp: ${formatDisplayTitle(nextCard)} (${nextCard.en})`;
            }
        }

        // Badges Top Bar
        const suitBadge = document.getElementById("trd-suit-badge");
        if (suitBadge) {
            suitBadge.textContent = suitMeta.short;
            suitBadge.dataset.suit = card.groupKey;
        }
        setText("trd-id-badge", `Lá #${card.idStr} / ${tarotCards.length}`);

        // Hero Card Shell & Poster Image (WebP -> PNG fallback)
        const cardShell = document.getElementById("trd-card-shell");
        if (cardShell) {
            cardShell.dataset.suit = card.groupKey;
            cardShell.dataset.element = card.element;
        }

        const heroImg = document.getElementById("trd-hero-img");
        if (heroImg) {
            const primarySrc = getCardImgUrl(card, TAROT_IMG_EXT);
            const fallbackSrc = getCardImgUrl(card, TAROT_FALLBACK_EXT);
            delete heroImg.dataset.fb;
            heroImg.onerror = () => {
                if (heroImg.dataset.fb) return;
                heroImg.dataset.fb = "1";
                heroImg.src = fallbackSrc;
            };
            heroImg.src = primarySrc;
            heroImg.alt = `Lá bài Tarot ${displayTitle} (${card.en})`;
        }

        const keywordsMeta = document.getElementById("trd-schema-keywords");
        if (keywordsMeta) {
            keywordsMeta.content = [...card.upright.keywords, card.vi, card.en, "Tarot"].join(", ");
        }

        // Cột phải Hero
        setText("trd-suit-eyebrow", suitMeta.eyebrow);
        setText("trd-main-title", displayTitle);
        setText("trd-subtitle", `${card.en} • ${elemMeta.label} • Mã #${card.idStr}`);

        // 4 Thẻ thông số
        setText("trd-stat-suit", suitMeta.en);
        setText("trd-stat-suit-vn", suitMeta.vi);

        const elemIconEl = document.getElementById("trd-stat-elem-icon");
        if (elemIconEl) {
            elemIconEl.src = elemMeta.icon;
            elemIconEl.classList.toggle("is-filtered", Boolean(elemMeta.filtered));
        }
        setText("trd-stat-element", elemMeta.label);
        setText("trd-stat-domain", elemMeta.domain);

        setText("trd-stat-roman", `${card.label} • #${card.idStr}`);
        setText("trd-stat-en", card.en);

        // Luận giải 2 chiều & Công việc
        setText("trd-article-tag", `${suitMeta.en} • ${elemMeta.label}`);
        setText("trd-up-keywords", card.upright.summary);
        setText("trd-up-msg", card.upright.message);
        setText("trd-rev-keywords", card.reversed.summary);
        setText("trd-rev-msg", card.reversed.message);

        setText("trd-career-up", card.upright.career);
        setText("trd-career-rev", card.reversed.career);
        setText("trd-suit-guide-title", suitMeta.guideTitle);
        setText("trd-suit-guide-desc", suitMeta.guideDesc);

        renderOrientationUI();
        renderRelatedCards(card);
        renderSidebarList();
    };

    const setOrientation = (nextIsUpright) => {
        isUpright = Boolean(nextIsUpright);
        renderOrientationUI();
        syncUrlOrientation();
    };

    const initTarotDetailPage = async () => {
        const lightbox = createLightbox();

        const rawList = await fetch("./api/tarot.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        tarotCards = Array.isArray(rawList) ? rawList.map(normalizeCard) : [];
        if (!tarotCards.length) return;

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const idParam = params.get("id");
        const hasValidId = idParam !== null && idParam !== "" && !Number.isNaN(Number(idParam));
        const orientParam = (params.get("orientation") || "upright").toLowerCase();
        isUpright = orientParam !== "reversed";

        const targetCard =
            (hasValidId && tarotCards.find((c) => c.id === Number(idParam))) ||
            tarotCards.find((c) => c.slug === slugParam) ||
            tarotCards.find((c) => c.id === 14) ||
            tarotCards[0];

        renderActiveCard(targetCard);

        // Công tắc gạt Xuôi / Ngược
        document.querySelectorAll(".div-orient-switch__btn[data-set-orient]").forEach((btn) => {
            btn.addEventListener("click", () => {
                setOrientation(btn.dataset.setOrient !== "reversed");
            });
        });

        // Click / Enter vào thẻ đối chiếu Xuôi / Ngược
        document.querySelectorAll("[data-compare-orient]").forEach((box) => {
            const applyOrient = () => setOrientation(box.dataset.compareOrient !== "reversed");
            box.addEventListener("click", applyOrient);
            bindActivateKey(box, applyOrient);
        });

        // Click / Enter vào thẻ Stat Trạng thái để đảo chiều nhanh
        const statOrientCard = document.getElementById("trd-stat-orient-card");
        if (statOrientCard) {
            const toggleOrient = () => setOrientation(!isUpright);
            statOrientCard.addEventListener("click", toggleOrient);
            bindActivateKey(statOrientCard, toggleOrient);
        }

        // Click / Enter vào lá bài để mở Lightbox (giữ trạng thái xoay 180°)
        const posterEl = document.getElementById("trd-poster-figure");
        const openPosterLightbox = () => {
            const heroImg = document.getElementById("trd-hero-img");
            const imgSrc = heroImg?.currentSrc || heroImg?.src;
            lightbox.open(imgSrc, posterEl?.dataset.caption || "", {
                reversed: !isUpright,
                defaultAlt: "Lá bài Tarot",
            });
        };

        posterEl?.addEventListener("click", openPosterLightbox);
        bindActivateKey(posterEl, openPosterLightbox);

        // Tìm kiếm & lọc 78 lá trên Sidebar
        document.getElementById("trd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#trd-sidebar-filters [data-trd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.trdFilter || "all";
                document.querySelectorAll("#trd-sidebar-filters [data-trd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        bindShareButton("trd-share-btn", "trd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initTarotDetailPage);
})();
```

### validation.js

```js
export function showError(inputElement, message) {
    inputElement.setCustomValidity(message); // Kích hoạt viền đỏ CSS

    const formGroup = inputElement.closest(".form__group");
    const errorElement = formGroup.querySelector(".form__error");
    if (errorElement) {
        errorElement.innerText = message;
    }
}

// Hàm xóa lỗi
export function showSuccess(inputElement) {
    inputElement.setCustomValidity(""); // Tắt viền đỏ CSS
}

// Biểu thức kiểm tra email
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Biểu thức kiểm tra mật khẩu mạnh (tối thiểu 8 ký tự, có hoa, thường, số, ký tự đặc biệt)
export const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
```

### week-calendar.js

```js
// assets/js/week-calendar.js
(() => {
    const renderActionChips = (listEl, rawCsv) => {
        if (!listEl) return;
        const items = String(rawCsv || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        listEl.innerHTML = items.map((text) => `<li class="fengshui-actions__chip">${text}</li>`).join("");
    };

    const initWeekCalendar = () => {
        const rootEl = document.getElementById("week-calendar-root");
        const app = document.getElementById("week-cal-app");
        if (!app) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        const cards = Array.from(app.querySelectorAll(".week-cal__card"));
        const legendPills = app.querySelectorAll(".month-cal__legend-pill");
        const todayBtn = document.getElementById("week-today-btn");

        const selectDayCard = (targetCard, shouldFocus = false) => {
            if (!targetCard) return;

            // 1. Đọc dữ liệu từ data-* thông qua dataset
            const {
                date,
                solar,
                weekday,
                lunar,
                canchi,
                napam,
                truc,
                term,
                zodiac,
                fortune,
                fortuneLabel,
                goodHours,
                do: doCsv,
                dont: dontCsv,
            } = targetCard.dataset;

            // 2. Đồng bộ trạng thái Active (Nền màu theme mờ 9%) & Roving Tabindex
            cards.forEach((card) => {
                const isSelected = card === targetCard;
                card.classList.toggle("week-cal__card--active", isSelected);
                card.setAttribute("tabindex", isSelected ? "0" : "-1");
                if (isSelected) card.setAttribute("aria-current", "date");
                else card.removeAttribute("aria-current");
            });

            // 3. Cập nhật Thẻ Detail bên trái (Flat UI)
            app.dataset.activeDate = date;
            document.getElementById("hero-solar-display").textContent = solar;
            document.getElementById("hero-solar-display").setAttribute("datetime", date);
            document.getElementById("hero-weekday-display").textContent = weekday;
            document.getElementById("hero-lunar-display").innerHTML =
                `Ngày ${lunar} Âm lịch • <strong>${canchi}</strong> (${napam})`;

            const fortuneTextEl = document.getElementById("hero-day-fortune-text");
            if (fortuneTextEl) fortuneTextEl.textContent = fortuneLabel;
            document.getElementById("hero-day-fortune").dataset.fortune = fortune;

            // Cập nhật 2 badge ngang Tiết khí & Trực
            document.getElementById("hero-term-val").textContent = term;
            document.getElementById("hero-truc-val").textContent = truc;

            // Cập nhật Giờ tốt & Danh sách Chip Nên làm / Không nên làm
            document.getElementById("hero-good-hours").textContent = goodHours;
            renderActionChips(document.getElementById("hero-do-list"), doCsv);
            renderActionChips(document.getElementById("hero-dont-list"), dontCsv);

            document.getElementById("hero-detail-link").href = `./index.html?date=${date}`;
            document.getElementById("hero-zodiac-img").src = `./assets/icons/zodiac/${zodiac}.svg`;

            if (shouldFocus) targetCard.focus();
        };

        cards.forEach((card, idx) => {
            card.addEventListener("click", () => selectDayCard(card));

            card.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectDayCard(cards[nextIdx], true);
                }
            });
        });

        if (todayBtn) {
            todayBtn.addEventListener("click", () => {
                const todayCard = app.querySelector(".week-cal__card--today") || cards[4];
                if (todayCard) selectDayCard(todayCard, true);
            });
        }

        // Lọc sáng Hoàng Đạo / Hắc Đạo / Hôm Nay từ thanh Legend đồng bộ
        const highlightWeekCards = (statusKey, activePill = null) => {
            legendPills.forEach((p) => {
                const isMatch = p === activePill && Boolean(statusKey);
                p.classList.toggle("is-active", isMatch);
                p.setAttribute("aria-pressed", String(isMatch));
            });

            cards.forEach((card) => {
                if (!statusKey) {
                    card.classList.remove("is-dimmed", "is-highlighted");
                    return;
                }
                const cardStatus = card.dataset.status || "";
                const isMatch = cardStatus.split(" ").includes(statusKey);
                card.classList.toggle("is-highlighted", isMatch);
                card.classList.toggle("is-dimmed", !isMatch);
            });
        };

        legendPills.forEach((pill) => {
            const filterKey = pill.dataset.filter;
            pill.addEventListener("mouseenter", () => highlightWeekCards(filterKey, pill));
            pill.addEventListener("mouseleave", () => highlightWeekCards(null));
            pill.addEventListener("focus", () => highlightWeekCards(filterKey, pill));
            pill.addEventListener("blur", () => highlightWeekCards(null));
        });
    };

    document.addEventListener("DOMContentLoaded", initWeekCalendar);
    window.addEventListener("template-loaded", initWeekCalendar);
})();
```

### year-calendar.js

```js
// assets/js/year-calendar.js
// Chuyên trách duy nhất Trang Lịch Năm (year.html): Vẽ động 12 tháng (504 ô) bằng LunarEngine, Prev/Next Năm & Bộ lọc
(() => {
    let activeYear = 2026;

    const renderFullYearGrid = (yearNum) => {
        const app = document.getElementById("year-cal-app");
        const monthsGrid = document.getElementById("year-months-grid");
        if (!app || !monthsGrid || !window.LunarEngine) return;

        activeYear = Number(yearNum);
        app.dataset.activeYear = String(activeYear);
        app.setAttribute("aria-label", `Lịch tổng hợp 12 tháng năm ${activeYear}`);
        monthsGrid.setAttribute("aria-label", `12 tháng trong năm ${activeYear}`);

        // Cập nhật tiêu đề Năm, nút Prev/Next và Dropdown
        const mainYearNum = document.getElementById("year-main-number");
        const summaryText = document.getElementById("cal-year-label");
        const prevBtn = document.getElementById("cal-prev-year");
        const nextBtn = document.getElementById("cal-next-year");
        const yearDropdown = document.getElementById("cal-year-dropdown");

        if (mainYearNum) {
            mainYearNum.textContent = String(activeYear);
            mainYearNum.setAttribute("datetime", String(activeYear));
        }
        if (summaryText) summaryText.textContent = `Năm ${activeYear}`;
        if (prevBtn) {
            prevBtn.setAttribute("aria-label", `Xem năm trước (${activeYear - 1})`);
            prevBtn.title = `Chuyển sang năm ${activeYear - 1}`;
        }
        if (nextBtn) {
            nextBtn.setAttribute("aria-label", `Xem năm sau (${activeYear + 1})`);
            nextBtn.title = `Chuyển sang năm ${activeYear + 1}`;
        }

        if (yearDropdown) {
            const yearList = document.getElementById("year-dropdown-list");
            if (yearList && !yearList.querySelector(`[data-year="${activeYear}"]`)) {
                const li = document.createElement("li");
                li.innerHTML = `<button type="button" role="option" aria-selected="false" data-year="${activeYear}" class="month-cal__option" title="Xem lịch năm ${activeYear}">Năm ${activeYear}</button>`;
                yearList.appendChild(li);
            }
            yearDropdown.querySelectorAll(".month-cal__option").forEach((opt) => {
                const isSelected = Number(opt.dataset.year) === activeYear;
                opt.classList.toggle("is-selected", isSelected);
                opt.setAttribute("aria-selected", String(isSelected));
            });
        }

        const realNow = new Date();
        const realDay = realNow.getDate();
        const realMonth = realNow.getMonth() + 1;
        const realYear = realNow.getFullYear();
        const pad = (n) => String(n).padStart(2, "0");

        const fragment = document.createDocumentFragment();
        let hasAssignedTabIndexZero = false;

        for (let m = 1; m <= 12; m++) {
            const article = document.createElement("article");
            article.className = "month-cal month-cal--mini";
            article.dataset.month = String(m);
            article.dataset.year = String(activeYear);
            article.setAttribute("aria-label", `Tháng ${m} năm ${activeYear}`);

            const firstDayJs = new Date(activeYear, m - 1, 1).getDay();
            const leadingMutedCount = (firstDayJs + 6) % 7;
            const daysInMonth = new Date(activeYear, m, 0).getDate();

            const prevMonth = m === 1 ? 12 : m - 1;
            const prevYear = m === 1 ? activeYear - 1 : activeYear;
            const daysInPrevMonth = new Date(prevYear, prevMonth, 0).getDate();

            const nextMonth = m === 12 ? 1 : m + 1;
            const nextYear = m === 12 ? activeYear + 1 : activeYear;

            let cellsHtml = "";
            for (let i = 0; i < 42; i++) {
                let cDay;
                let cMonth;
                let cYear;
                let isMuted = false;

                if (i < leadingMutedCount) {
                    cDay = daysInPrevMonth - leadingMutedCount + 1 + i;
                    cMonth = prevMonth;
                    cYear = prevYear;
                    isMuted = true;
                } else if (i < leadingMutedCount + daysInMonth) {
                    cDay = i - leadingMutedCount + 1;
                    cMonth = m;
                    cYear = activeYear;
                } else {
                    cDay = i - (leadingMutedCount + daysInMonth) + 1;
                    cMonth = nextMonth;
                    cYear = nextYear;
                    isMuted = true;
                }

                const info = window.LunarEngine.getFullDayInfo(cDay, cMonth, cYear);
                const isToday = cDay === realDay && cMonth === realMonth && cYear === realYear;
                const isDefaultActive =
                    !isMuted &&
                    ((activeYear === realYear && isToday) || (activeYear !== realYear && m === 1 && cDay === 1));

                const statusTokens = [];
                if (info.fortuneStatus) statusTokens.push(info.fortuneStatus);
                if (info.isHoliday) statusTokens.push("holiday");
                if (isToday) statusTokens.push("today");

                let dotsHtml = "";
                if (!isMuted) {
                    let innerDots = "";
                    if (info.fortuneStatus === "good") {
                        innerDots += `<i class="month-cal__dot month-cal__dot--good"></i>`;
                    }
                    if (info.isHoliday) {
                        innerDots += `<i class="month-cal__dot month-cal__dot--holiday"></i>`;
                    }
                    if (innerDots) {
                        dotsHtml = `<span class="month-cal__dots" aria-hidden="true">${innerDots}</span>`;
                    }
                }

                const isoDate = `${cYear}-${pad(cMonth)}-${pad(cDay)}`;
                const titleParts = [`${pad(cDay)}/${pad(cMonth)}/${cYear} (${info.lunarDay}/${info.lunarMonth} ÂL)`];
                if (info.badgeText) titleParts.push(info.badgeText);
                else if (info.fortuneStatus === "good") titleParts.push("Hoàng Đạo");

                const tabIndexVal = isDefaultActive && !hasAssignedTabIndexZero ? "0" : "-1";
                if (tabIndexVal === "0") hasAssignedTabIndexZero = true;

                cellsHtml += `
                    <button
                        type="button"
                        class="month-cal__cell ${isMuted ? "month-cal__cell--muted" : ""} ${isToday ? "month-cal__cell--today" : ""} ${isDefaultActive ? "month-cal__cell--active" : ""}"
                        tabindex="${tabIndexVal}"
                        ${isDefaultActive ? 'aria-current="date"' : ""}
                        data-date="${isoDate}"
                        data-solar="${cDay}"
                        data-lunar="${info.lunarDay}/${info.lunarMonth}"
                        ${statusTokens.length ? `data-status="${statusTokens.join(" ")}"` : ""}
                        title="${titleParts.join(" - ")}"
                    >
                        <span class="month-cal__solar">${cDay}</span>${dotsHtml}
                    </button>
                `;
            }

            article.innerHTML = `
                <h2 class="month-cal__mini-title">Tháng ${m}</h2>
                <div class="month-cal__weekdays" role="row">
                    <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                    <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                    <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                    <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                    <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                    <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                    <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
                </div>
                <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng ${m}">
                    ${cellsHtml}
                </div>
            `;
            fragment.appendChild(article);
        }

        monthsGrid.innerHTML = "";
        monthsGrid.appendChild(fragment);

        bindYearCellEvents(app);
    };

    const bindYearCellEvents = (app) => {
        const allCells = Array.from(app.querySelectorAll(".month-cal__cell"));

        const selectYearCell = (targetCell, shouldFocus = false) => {
            if (!targetCell) return;
            allCells.forEach((item) => {
                const isSelected = item === targetCell;
                item.classList.toggle("month-cal__cell--active", isSelected);
                item.setAttribute("tabindex", isSelected ? "0" : "-1");
                if (isSelected) item.setAttribute("aria-current", "date");
                else item.removeAttribute("aria-current");
            });
            if (shouldFocus) targetCell.focus();
        };

        allCells.forEach((cell, idx) => {
            cell.onclick = () => selectYearCell(cell);

            cell.onkeydown = (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight") nextIdx = Math.min(allCells.length - 1, idx + 1);
                if (e.key === "ArrowLeft") nextIdx = Math.max(0, idx - 1);
                if (e.key === "ArrowDown") nextIdx = Math.min(allCells.length - 1, idx + 7);
                if (e.key === "ArrowUp") nextIdx = Math.max(0, idx - 7);

                if (nextIdx !== -1 && nextIdx !== idx) {
                    e.preventDefault();
                    selectYearCell(allCells[nextIdx], true);
                }
            };
        });
    };

    const initYearCalendar = () => {
        const rootEl = document.getElementById("year-calendar-root");
        const app = document.getElementById("year-cal-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        const prevYearBtn = app.querySelector("#cal-prev-year");
        const nextYearBtn = app.querySelector("#cal-next-year");
        const todayBtn = app.querySelector("#cal-current-year-btn");
        const yearDropdown = app.querySelector("#cal-year-dropdown");
        const legendPills = app.querySelectorAll(".month-cal__legend-pill");

        if (prevYearBtn) {
            prevYearBtn.onclick = () => renderFullYearGrid(activeYear - 1);
        }

        if (nextYearBtn) {
            nextYearBtn.onclick = () => renderFullYearGrid(activeYear + 1);
        }

        if (todayBtn) {
            todayBtn.onclick = () => {
                const currentRealYear = new Date().getFullYear();
                renderFullYearGrid(currentRealYear);
                const todayCell = app.querySelector(
                    ".month-cal__cell:not(.month-cal__cell--muted).month-cal__cell--today",
                );
                if (todayCell) {
                    todayCell.focus();
                    todayCell.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            };
        }

        if (yearDropdown) {
            const summary = yearDropdown.querySelector("summary");
            yearDropdown.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(yearDropdown.open));
            };

            yearDropdown.onclick = (e) => {
                const opt = e.target.closest(".month-cal__option");
                if (!opt) return;
                e.stopPropagation();
                yearDropdown.removeAttribute("open");
                renderFullYearGrid(Number(opt.dataset.year) || 2026);
            };
        }

        const highlightYearCells = (statusKey, activePill = null) => {
            legendPills.forEach((p) => {
                const isMatch = p === activePill && Boolean(statusKey);
                p.classList.toggle("is-active", isMatch);
                p.setAttribute("aria-pressed", String(isMatch));
            });

            app.querySelectorAll(".month-cal__cell").forEach((cell) => {
                if (!statusKey) {
                    cell.classList.remove("is-dimmed", "is-highlighted");
                    return;
                }
                const cellStatus = cell.dataset.status || "";
                const isMatch = cellStatus.split(" ").includes(statusKey);
                cell.classList.toggle("is-highlighted", isMatch);
                cell.classList.toggle("is-dimmed", !isMatch);
            });
        };

        legendPills.forEach((pill) => {
            const filterKey = pill.dataset.filter;
            pill.onmouseenter = () => highlightYearCells(filterKey, pill);
            pill.onmouseleave = () => highlightYearCells(null);
            pill.onfocus = () => highlightYearCells(filterKey, pill);
            pill.onblur = () => highlightYearCells(null);
        });

        renderFullYearGrid(Number(app.dataset.activeYear) || 2026);
    };

    document.addEventListener("DOMContentLoaded", initYearCalendar);
    window.addEventListener("template-loaded", initYearCalendar);
})();
```
