// assets/js/month-calendar.js
// Chuyên trách Trang Chủ (index.html):
// - Mặc định mở đúng ngày hiện tại (new Date()) + đồng bộ URL ?date=YYYY-MM-DD (giữ ngày khi F5 & Chia sẻ)
// - Bento Picker Tháng (3x4) & Năm (cụm 12 năm động 1900 - 2100, năm 2026 nằm trong 2020 - 2031)
// - Nạp ngày lễ từ ./api/holidays/vietnam.json & ./api/holidays/buddhism.json + Bento Tooltip chọn lọc cho ô có lễ
// - Chip Giờ Hoàng Đạo / Hắc Đạo kèm Bento Tooltip giải thích Sao, Nạp Âm, Tuổi hợp & Tuổi xung
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const initNow = new Date();
    let currentYearNumber = initNow.getFullYear();
    let currentMonthNumber = initNow.getMonth() + 1;
    let selectedSolarDay = initNow.getDate();

    const getYearWindowStart = (year) => {
        const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));
        const start = Math.floor((clamped - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        return Math.min(start, MAX_YEAR - 11);
    };

    let yearWindowStart = getYearWindowStart(currentYearNumber);

    const monthApiCache = new Map();
    let activeDayVnEvents = [];
    let activeDayIntlEvents = [];
    let currentVnEventIndex = 0;
    let currentIntlEventIndex = 0;

    let holidaysList = [];
    let holidaysLoaded = false;

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    // 12 Thần Sát Hoàng Đạo / Hắc Đạo theo Canh Giờ (khởi Thanh Long theo Địa Chi ngày)
    const HOUR_STARS_12 = [
        { name: "Thanh Long", isGood: true, note: "Cát tinh bậc nhất, rất tốt cho khởi sự, xuất hành, ký kết." },
        { name: "Minh Đường", isGood: true, note: "Quý nhân phù trợ, hợp gặp gỡ đối tác, bàn việc công danh." },
        { name: "Thiên Hình", isGood: false, note: "Dễ phát sinh tranh cãi, trở ngại; tránh kiện tụng, việc lớn." },
        { name: "Chu Tước", isGood: false, note: "Dễ gặp thị phi khẩu thiệt; nên giữ lời ăn tiếng nói cẩn trọng." },
        { name: "Kim Quỹ", isGood: true, note: "Vượng tài lộc và hôn nhân, hợp giao dịch, cầu tài, đính ước." },
        { name: "Bảo Quang", isGood: true, note: "Cát khí ôn hòa, thuận lợi cho học tập, chữa bệnh, việc gia đạo." },
        { name: "Bạch Hổ", isGood: false, note: "Sát khí mạnh, nên tránh động thổ, khởi công, đi xa mạo hiểm." },
        { name: "Ngọc Đường", isGood: true, note: "Cát tinh hanh thông, hợp khai trương, chuyển nhà, ký hợp đồng." },
        { name: "Thiên Lao", isGood: false, note: "Dễ bị ràng buộc, chậm tiến độ; chỉ hợp xử lý việc nội bộ." },
        { name: "Huyền Vũ", isGood: false, note: "Dễ hao tổn, thất thoát; cẩn trọng giấy tờ, tiền bạc khi giao dịch." },
        { name: "Tư Mệnh", isGood: true, note: "Khí vận ổn định, hợp làm việc vào buổi chiều tối, tổng kết." },
        { name: "Câu Trần", isGood: false, note: "Dễ chậm trễ, vướng mắc; nên ưu tiên nghỉ ngơi hoặc việc nhẹ." },
    ];

    // Tam Hợp + Lục Hợp & Lục Xung cho 12 Địa Chi canh giờ (0: Tý -> 11: Hợi)
    const HOUR_BRANCH_RELATIONS = [
        { good: "Thìn, Thân, Sửu", clash: "Ngọ" },
        { good: "Tỵ, Dậu, Tý", clash: "Mùi" },
        { good: "Ngọ, Tuất, Hợi", clash: "Thân" },
        { good: "Mùi, Hợi, Tuất", clash: "Dậu" },
        { good: "Tý, Thân, Dậu", clash: "Tuất" },
        { good: "Sửu, Dậu, Thân", clash: "Hợi" },
        { good: "Dần, Tuất, Mùi", clash: "Tý" },
        { good: "Mão, Hợi, Ngọ", clash: "Sửu" },
        { good: "Tý, Thìn, Tỵ", clash: "Dần" },
        { good: "Sửu, Tỵ, Thìn", clash: "Mão" },
        { good: "Dần, Ngọ, Mão", clash: "Thìn" },
        { good: "Mão, Mùi, Dần", clash: "Tỵ" },
    ];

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
            doList: ["Cầu phúc", "Tế tự", "Sửa kho", "Tu dưỡng"],
            dontList: ["Khai trương", "Xuất hành", "Động thổ"],
        },
    };

    // ==================== 1. ĐỒNG BỘ URL QUERY (?date=YYYY-MM-DD) ====================
    const syncDateToUrl = (year, month, day, { clear = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            if (clear) {
                url.searchParams.delete("date");
            } else {
                url.searchParams.set("date", `${year}-${pad(month)}-${pad(day)}`);
            }
            window.history.replaceState({ year, month, day }, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua nếu mở trực tiếp bằng giao thức file:// bị hạn chế history
        }
    };

    const parseDateFromUrl = () => {
        const raw = new URLSearchParams(window.location.search).get("date");
        if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
        const [y, m, d] = raw.split("-").map(Number);
        if (y < MIN_YEAR || y > MAX_YEAR || m < 1 || m > 12) return null;
        const maxD = new Date(y, m, 0).getDate();
        if (d < 1 || d > maxD) return null;
        return { year: y, month: m, day: d };
    };

    // ==================== 2. NẠP & KHỚP DỮ LIỆU NGÀY LỄ TỪ api/holidays/ ====================
    const loadHolidaysData = async () => {
        if (holidaysLoaded) return holidaysList;
        const sources = ["./api/holidays/vietnam.json", "./api/holidays/buddhism.json"];
        const results = await Promise.all(
            sources.map((url) =>
                fetch(url)
                    .then((res) => (res.ok ? res.json() : []))
                    .catch(() => []),
            ),
        );
        holidaysList = results.flat().filter((item) => item && typeof item === "object");
        holidaysLoaded = true;
        return holidaysList;
    };

    const getHolidayPriorityScore = (item) => {
        let score = 0;
        if (item.is_day_off) score += 100;
        if (item.tradition === "vietnam") score += 30;
        if (item.is_major) score += 20;
        if (item.show_on_grid) score += 10;
        if (item.category === "public_holiday") score += 15;
        else if (item.category === "traditional") score += 8;
        else if (item.category === "major") score += 6;
        return score;
    };

    const getHolidayTagMeta = (item) => {
        if (item.is_day_off) return { label: "Nghỉ lễ toàn quốc", mod: "dayoff" };
        if (item.tradition === "buddhism") return { label: "Lễ Phật giáo", mod: "buddhism" };
        if (item.category === "international") return { label: "Sự kiện Quốc tế", mod: "intl" };
        if (item.category === "traditional") return { label: "Lễ Truyền thống", mod: "trad" };
        return { label: "Kỷ niệm Việt Nam", mod: "vn" };
    };

    const getHolidaysForDate = (sDay, sMonth, sYear, dayInfo) => {
        if (!holidaysList.length) {
            if (dayInfo.badgeText) {
                return [
                    {
                        short_label: dayInfo.badgeText,
                        name: { vi: dayInfo.badgeText },
                        show_on_grid: true,
                        is_major: false,
                        is_day_off: false,
                        tradition: "vietnam",
                    },
                ];
            }
            return [];
        }

        const dateObj = new Date(sYear, sMonth - 1, sDay);
        const weekday = dateObj.getDay();
        const nthOccurrence = Math.ceil(sDay / 7);
        const termSlug = toSlug(dayInfo.solarTerm);

        let prevTermSlug = null;
        const getPrevTermSlug = () => {
            if (prevTermSlug !== null) return prevTermSlug;
            const prevDate = new Date(sYear, sMonth - 1, sDay - 1);
            const prevInfo = window.LunarEngine.getFullDayInfo(
                prevDate.getDate(),
                prevDate.getMonth() + 1,
                prevDate.getFullYear(),
            );
            prevTermSlug = toSlug(prevInfo.solarTerm);
            return prevTermSlug;
        };

        const matched = holidaysList.filter((item) => {
            const type = item.calendar_type;

            if (type === "solar") {
                return Number(item.month) === sMonth && Number(item.day) === sDay;
            }

            if (type === "lunar") {
                if (dayInfo.lunarLeap) return false;
                const lastDayOfMonth = dayInfo.isFullMonth ? 30 : 29;
                if (item.rule?.type === "last_day_of_lunar_year") {
                    return dayInfo.lunarMonth === 12 && dayInfo.lunarDay === lastDayOfMonth;
                }
                if (item.rule?.type === "last_day_of_lunar_month") {
                    return dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === lastDayOfMonth;
                }
                return dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === Number(item.day);
            }

            if (type === "nth_weekday" && item.rule) {
                return (
                    Number(item.month) === sMonth &&
                    weekday === Number(item.rule.weekday) &&
                    nthOccurrence === Number(item.rule.nth)
                );
            }

            if (type === "solar_term") {
                if (item.rule?.slug) {
                    return termSlug === item.rule.slug && getPrevTermSlug() !== item.rule.slug;
                }
                return Number(item.month) === sMonth && Number(item.day) === sDay;
            }

            return false;
        });

        return matched.sort((a, b) => getHolidayPriorityScore(b) - getHolidayPriorityScore(a));
    };

    const resolveCellHolidayDisplay = (sDay, sMonth, sYear, dayInfo) => {
        const matched = getHolidaysForDate(sDay, sMonth, sYear, dayInfo);
        const gridItem = matched.find((item) => item.show_on_grid);

        let badgeText = "";
        let isHoliday = false;

        if (gridItem) {
            badgeText = gridItem.short_label || gridItem.name?.vi || "";
            isHoliday = true;
        } else if (dayInfo.lunarDay === 1 && !dayInfo.lunarLeap) {
            badgeText = "Mùng 1";
            isHoliday = true;
        } else if (dayInfo.lunarDay === 15 && !dayInfo.lunarLeap) {
            badgeText = "Rằm";
            isHoliday = true;
        } else if (matched.length > 0) {
            isHoliday = true;
        }

        const fullNames = matched.map((item) => item.name?.vi || item.short_label).filter(Boolean);
        return {
            badgeText,
            isHoliday,
            matched,
            fullNames,
            primaryName: fullNames[0] || badgeText,
        };
    };

    // Tạo Bento Tooltip chọn lọc cho các ô có Ngày Lễ / Ngày Vía / Mùng 1 / Rằm
    const buildCellHolidayTooltipHtml = (sDay, sMonth, sYear, dayInfo, holidayDisplay) => {
        if (!holidayDisplay.isHoliday) return "";

        const dateLine = `${pad(sDay)}/${pad(sMonth)}/${sYear} • ÂL ${dayInfo.lunarDay}/${dayInfo.lunarMonth} (${dayInfo.dayCanChi})`;

        if (holidayDisplay.matched.length > 0) {
            const primary = holidayDisplay.matched[0];
            const primaryName = primary.name?.vi || primary.short_label || "Ngày lễ";
            const primaryTag = getHolidayTagMeta(primary);
            const summaryText =
                primary.summary ||
                `Sự kiện diễn ra ngày ${pad(sDay)}/${pad(sMonth)} Dương lịch (nhằm ${dayInfo.lunarDay}/${dayInfo.lunarMonth} Âm lịch).`;

            const extraItems = holidayDisplay.matched.slice(1, 3);
            const extraHtml = extraItems.length
                ? `
                    <span class="month-cal__tip-extra">
                        ${extraItems
                            .map((item) => {
                                const tMeta = getHolidayTagMeta(item);
                                return `<span class="month-cal__tip-extra-row">• <b>${escapeHtml(item.name?.vi || item.short_label)}</b> <em>(${escapeHtml(tMeta.label)})</em></span>`;
                            })
                            .join("")}
                    </span>
                `
                : "";

            return `
                <span class="bento-tooltip month-cal__tip" role="tooltip">
                    <span class="month-cal__tip-head">
                        <span class="month-cal__tip-pill month-cal__tip-pill--${primaryTag.mod}">${escapeHtml(primaryTag.label)}</span>
                        <span class="month-cal__tip-date">${escapeHtml(dateLine)}</span>
                    </span>
                    <strong class="bento-tooltip__title">✦ ${escapeHtml(primaryName)}</strong>
                    <span class="bento-tooltip__desc">${escapeHtml(summaryText)}</span>
                    ${extraHtml}
                    <span class="bento-tooltip__tag">Bấm để xem chi tiết trên tờ Lịch Bloc</span>
                </span>
            `;
        }

        // Trường hợp Mùng 1 hoặc Rằm không trùng lễ lớn trong JSON
        const isMung1 = dayInfo.lunarDay === 1;
        const lunarTitle = isMung1
            ? `Mùng 1 tháng ${dayInfo.lunarMonth} Âm lịch`
            : `Rằm tháng ${dayInfo.lunarMonth} Âm lịch`;
        const lunarDesc = isMung1
            ? "Ngày Sóc đầu tháng Âm lịch — Dịp thắp hương gia tiên, ăn chay và khởi đầu tháng mới bình an."
            : "Ngày Vọng trăng tròn giữa tháng Âm lịch — Dịp lễ Phật, cúng gia tiên, ăn chay và cầu an gia đạo.";

        return `
            <span class="bento-tooltip month-cal__tip" role="tooltip">
                <span class="month-cal__tip-head">
                    <span class="month-cal__tip-pill month-cal__tip-pill--trad">Ngày Âm lịch</span>
                    <span class="month-cal__tip-date">${escapeHtml(dateLine)}</span>
                </span>
                <strong class="bento-tooltip__title">✦ ${escapeHtml(lunarTitle)}</strong>
                <span class="bento-tooltip__desc">${escapeHtml(lunarDesc)}</span>
                <span class="bento-tooltip__tag">Bấm để xem chi tiết trên tờ Lịch Bloc</span>
            </span>
        `;
    };

    // ==================== 3. LỊCH SỬ NGÀY NÀY NĂM XƯA ====================
    const fetchMonthHistoryData = async (monthNum) => {
        const m = Number(monthNum) || 1;
        if (monthApiCache.has(m)) return monthApiCache.get(m);

        const paddedMonth = pad(m);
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

    // ==================== 4. RENDER 6 CHIP GIỜ HOÀNG ĐẠO / HẮC ĐẠO + BENTO TOOLTIP ====================
    const renderHourChipsWithTooltips = (info, isoDateStr) => {
        const goodContainer = document.getElementById("detail-good-hours");
        const badContainer = document.getElementById("detail-bad-hours");
        if (!goodContainer || !badContainer || !Array.isArray(info.hours12)) return;

        const thanhLongStart = ((info.dayChiIdx % 6) * 2 + 8) % 12;

        const buildChipHtml = (h) => {
            const starIdx = (h.index - thanhLongStart + 12) % 12;
            const starObj = HOUR_STARS_12[starIdx] || HOUR_STARS_12[0];
            const rel = HOUR_BRANCH_RELATIONS[h.index] || HOUR_BRANCH_RELATIONS[0];
            const daoLabel = h.isGood ? "Hoàng Đạo" : "Hắc Đạo";
            const chipMod = h.isGood ? "good" : "bad";
            const shortTime = h.shortRange.replace(/-/g, "–");

            const adviceLine = h.isGood
                ? `Cát chung theo ngày (${starObj.note}) Riêng tuổi ${rel.clash} (Lục Xung) nên thận trọng việc đại sự.`
                : `Hung chung theo ngày (${starObj.note}) Tuổi hợp (${rel.good}) vẫn có thể xử lý việc thường ngày nhẹ nhàng.`;

            return `
                <a
                    href="./day.html?date=${isoDateStr}"
                    class="fengshui-hours__chip fengshui-hours__chip--${chipMod} has-bento-tooltip"
                    aria-label="Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)}), ${daoLabel} sao ${escapeHtml(starObj.name)}, hợp tuổi ${escapeHtml(rel.good)}, xung tuổi ${escapeHtml(rel.clash)}"
                >
                    <span>${escapeHtml(shortTime)}</span>
                    <span class="bento-tooltip" role="tooltip">
                        <strong class="bento-tooltip__title">
                            ✦ Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)})
                        </strong>
                        <span class="bento-tooltip__meta">
                            <b>Sao ${escapeHtml(starObj.name)}</b> (${daoLabel}) • ${escapeHtml(h.napAm)} • Cung ${escapeHtml(h.lucDieuName)}
                        </span>
                        <span class="bento-tooltip__desc">${escapeHtml(adviceLine)}</span>
                        <span class="bento-tooltip__ages">
                            <span class="bento-tooltip__age bento-tooltip__age--good">Hợp tuổi: <b>${escapeHtml(rel.good)}</b></span>
                            <span class="bento-tooltip__age bento-tooltip__age--bad">Xung tuổi: <b>${escapeHtml(rel.clash)}</b></span>
                        </span>
                        <span class="bento-tooltip__tag">Bấm xem trọn 12 canh giờ &#8594;</span>
                    </span>
                </a>
            `;
        };

        const goodHours = info.hours12.filter((h) => h.isGood);
        const badHours = info.hours12.filter((h) => !h.isGood);

        goodContainer.innerHTML = goodHours.map(buildChipHtml).join("");
        badContainer.innerHTML = badHours.map(buildChipHtml).join("");
    };

    // ==================== 5. ĐỒNG BỘ Ô NGÀY ĐANG CHỌN SANG TỜ LỊCH BLOC CỘT TRÁI ====================
    const syncCellToBlocCard = (cell) => {
        if (!window.LunarEngine) return;

        const sDay = Number(cell.dataset.solar) || 1;
        const sMonth = Number(cell.dataset.month) || currentMonthNumber;
        const sYear = Number(cell.dataset.year) || currentYearNumber;
        const isoDateStr = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        const holidayDisplay = resolveCellHolidayDisplay(sDay, sMonth, sYear, info);

        document.getElementById("detail-solar-year").textContent = String(sYear);
        document.getElementById("detail-solar-month-vn").textContent = info.solarMonthVnLabel;
        document.getElementById("detail-solar-month-en").textContent = info.solarMonthEnLabel;
        document.getElementById("detail-solar-day").textContent = String(sDay);
        document.getElementById("detail-lunar-year").textContent = `NĂM ${info.yearCanChi.toUpperCase()}`;
        document.getElementById("detail-weekday").textContent = info.bilingualWeekday;

        const statusEl = document.getElementById("detail-day-status");
        if (statusEl) {
            if (holidayDisplay.fullNames.length > 0) {
                const extraCount = holidayDisplay.fullNames.length - 1;
                statusEl.textContent =
                    extraCount > 0 ? `${holidayDisplay.primaryName} (+${extraCount})` : holidayDisplay.primaryName;
                statusEl.title = holidayDisplay.fullNames.join(" • ");
            } else if (holidayDisplay.badgeText) {
                statusEl.textContent = `Ngày ${holidayDisplay.badgeText}`;
                statusEl.title = `Ngày ${holidayDisplay.badgeText}`;
            } else if (info.fortuneStatus === "good") {
                statusEl.textContent = "Ngày Hoàng Đạo";
                statusEl.title = "Ngày Hoàng Đạo (Tốt)";
            } else if (info.fortuneStatus === "bad") {
                statusEl.textContent = "Ngày Hắc Đạo";
                statusEl.title = "Ngày Hắc Đạo (Xấu)";
            } else {
                statusEl.textContent = "Ngày bình thường";
                statusEl.title = "Ngày bình thường";
            }
        }

        document.getElementById("detail-lunar-day").textContent = String(info.lunarDay);
        document.getElementById("detail-lunar-month").textContent = info.lunarMonthFullLabel;
        document.getElementById("detail-canchi-month").textContent = `Tháng ${info.monthCanChi}`;
        document.getElementById("detail-canchi-day").textContent = `Ngày ${info.dayCanChi}`;
        document.getElementById("detail-canchi-hour").textContent = `Giờ ${info.ratHourCanChi}`;
        document.getElementById("detail-element").textContent = info.dayNapAm;
        document.getElementById("detail-solar-term").textContent = info.solarTerm;
        document.getElementById("detail-truc-name").textContent = info.trucObj.name;

        renderHourChipsWithTooltips(info, isoDateStr);

        document.getElementById("detail-truc-title").textContent = info.trucObj.name;
        document.getElementById("detail-truc-desc").textContent = info.trucObj.desc;
        document.getElementById("detail-age-good").textContent = info.ageHarmony.good;
        document.getElementById("detail-age-bad").textContent = info.ageHarmony.bad;

        const actionSet = TRUC_ACTIONS_MAP[info.trucObj.name] || TRUC_ACTIONS_MAP["Bế"];
        const doListEl = document.getElementById("detail-do-list");
        const dontListEl = document.getElementById("detail-dont-list");
        if (doListEl) {
            doListEl.innerHTML = actionSet.doList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }
        if (dontListEl) {
            dontListEl.innerHTML = actionSet.dontList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }

        updateHistoryForSelectedDate(sDay, sMonth);
    };

    // ==================== 6. BENTO PICKER THÁNG (3x4) & NĂM (4x3 ĐỘNG) ====================
    const renderMonthPickerOptions = (activeMonth) => {
        const monthList = document.getElementById("cal-month-list");
        if (!monthList) return;

        let html = "";
        for (let m = 1; m <= 12; m++) {
            const isSelected = m === Number(activeMonth);
            html += `
                <li role="presentation">
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isSelected}"
                        data-month="${m}"
                        class="month-cal__picker-option ${isSelected ? "is-selected" : ""}"
                    >
                        Tháng ${m}
                    </button>
                </li>
            `;
        }
        monthList.innerHTML = html;
    };

    const renderYearPickerOptions = (activeYear) => {
        const yearList = document.getElementById("cal-year-list");
        const rangeLabel = document.getElementById("cal-year-range-label");
        const prevRangeBtn = document.getElementById("cal-year-prev-range");
        const nextRangeBtn = document.getElementById("cal-year-next-range");
        if (!yearList) return;

        const start = Math.max(MIN_YEAR, Math.min(yearWindowStart, MAX_YEAR - 11));
        yearWindowStart = start;
        const end = Math.min(MAX_YEAR, start + 11);

        if (rangeLabel) rangeLabel.textContent = `${start} – ${end}`;
        if (prevRangeBtn) prevRangeBtn.disabled = start <= MIN_YEAR;
        if (nextRangeBtn) nextRangeBtn.disabled = end >= MAX_YEAR;

        let html = "";
        for (let y = start; y <= end; y++) {
            const isSelected = y === Number(activeYear);
            html += `
                <li role="presentation">
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isSelected}"
                        data-year="${y}"
                        class="month-cal__picker-option ${isSelected ? "is-selected" : ""}"
                    >
                        ${y}
                    </button>
                </li>
            `;
        }
        yearList.innerHTML = html;
    };

    const syncToolbarDropdownUI = (monthNum, yearNum) => {
        const monthDropdown = document.getElementById("cal-month-dropdown");
        const yearDropdown = document.getElementById("cal-year-dropdown");
        const monthLabel = document.getElementById("cal-month-label");
        const yearLabel = document.getElementById("cal-year-label");

        if (monthLabel) monthLabel.textContent = `Tháng ${monthNum}`;
        if (yearLabel) yearLabel.textContent = `Năm ${yearNum}`;

        if (monthDropdown) {
            monthDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn tháng, hiện tại là Tháng ${monthNum}`);
            renderMonthPickerOptions(monthNum);
        }

        if (yearDropdown) {
            yearDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn năm, hiện tại là Năm ${yearNum}`);
            yearWindowStart = getYearWindowStart(yearNum);
            renderYearPickerOptions(yearNum);
        }
    };

    // ==================== 7. VẼ LƯỚI 42 Ô NGÀY ====================
    const renderMonthCalendarGrid = (
        yearNum,
        monthNum,
        preferredActiveDay = null,
        { syncUrl = false, clearUrl = false } = {},
    ) => {
        const grid = document.getElementById("month-cal-grid");
        if (!grid || !window.LunarEngine) return;

        currentYearNumber = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(yearNum)));
        currentMonthNumber = Math.min(12, Math.max(1, Number(monthNum)));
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

        if (clearUrl) {
            syncDateToUrl(currentYearNumber, currentMonthNumber, selectedSolarDay, { clear: true });
        } else if (syncUrl) {
            syncDateToUrl(currentYearNumber, currentMonthNumber, selectedSolarDay);
        }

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
            const holidayDisplay = resolveCellHolidayDisplay(cellDay, cellMonth, cellYear, dayInfo);
            const isToday = cellDay === realDay && cellMonth === realMonth && cellYear === realYear;
            const isActive = !isMuted && cellDay === targetActiveDay;

            const statusTokens = [];
            if (dayInfo.fortuneStatus) statusTokens.push(dayInfo.fortuneStatus);
            if (holidayDisplay.isHoliday) statusTokens.push("holiday");
            if (isToday) statusTokens.push("today");

            const colIdx = i % 7;
            const rowIdx = Math.floor(i / 7);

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

            // Chỉ gắn Bento Tooltip chọn lọc cho các ô có Ngày Lễ / Ngày Vía / Mùng 1 / Rằm
            const tooltipHtml = buildCellHolidayTooltipHtml(cellDay, cellMonth, cellYear, dayInfo, holidayDisplay);
            if (tooltipHtml) {
                btn.classList.add("has-bento-tooltip", "month-cal__cell--has-holiday");
                if (colIdx <= 1) btn.classList.add("month-cal__cell--tip-left");
                else if (colIdx >= 5) btn.classList.add("month-cal__cell--tip-right");
                if (rowIdx === 0) btn.classList.add("month-cal__cell--tip-bottom");
            }

            btn.dataset.solar = String(cellDay);
            btn.dataset.month = String(cellMonth);
            btn.dataset.year = String(cellYear);
            btn.dataset.lunar = `${dayInfo.lunarDay}/${dayInfo.lunarMonth}`;
            if (statusTokens.length > 0) btn.dataset.status = statusTokens.join(" ");

            const cellLabelParts = [
                `Ngày ${pad(cellDay)}/${pad(cellMonth)}/${cellYear}`,
                `Âm lịch ${dayInfo.lunarDay}/${dayInfo.lunarMonth} (${dayInfo.dayCanChi})`,
            ];
            if (holidayDisplay.fullNames.length > 0) {
                cellLabelParts.push(holidayDisplay.fullNames.join(", "));
            }
            btn.setAttribute("aria-label", cellLabelParts.join(" — "));
            if (!tooltipHtml) {
                btn.title = cellLabelParts.join(" — ");
            }

            const badgeHtml = holidayDisplay.badgeText
                ? `<span class="month-cal__badge">${escapeHtml(holidayDisplay.badgeText)}</span>`
                : "";

            let dotsInnerHtml = "";
            if (dayInfo.fortuneStatus === "good") {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--good"></span>`;
            } else if (dayInfo.fortuneStatus === "bad") {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--bad"></span>`;
            }
            if (holidayDisplay.isHoliday) {
                dotsInnerHtml += `<span class="month-cal__dot month-cal__dot--holiday"></span>`;
            }

            btn.innerHTML = `
                <span class="month-cal__bg-wrap" aria-hidden="true">
                    <img
                        src="./assets/icons/zodiac/${dayInfo.zodiacFile}.svg"
                        alt=""
                        class="month-cal__zodiac-img"
                    />
                </span>
                ${badgeHtml}
                <div class="month-cal__date-head">
                    <span class="month-cal__solar">${cellDay}</span>
                    <span class="month-cal__lunar">${dayInfo.lunarDay}/${dayInfo.lunarMonth}</span>
                </div>
                <div class="month-cal__dots">${dotsInnerHtml}</div>
                ${tooltipHtml}
            `;

            btn.onclick = () => {
                if (isMuted) {
                    renderMonthCalendarGrid(cellYear, cellMonth, cellDay, { syncUrl: true });
                    return;
                }

                generatedCells.forEach((item) => {
                    item.classList.remove("month-cal__cell--active");
                    item.removeAttribute("aria-current");
                });

                btn.classList.add("month-cal__cell--active");
                btn.setAttribute("aria-current", "date");
                selectedSolarDay = cellDay;
                syncDateToUrl(currentYearNumber, currentMonthNumber, selectedSolarDay);
                syncCellToBlocCard(btn);
            };

            generatedCells.push(btn);
            fragment.appendChild(btn);
        }

        grid.innerHTML = "";
        grid.appendChild(fragment);

        if (activeCellRef) syncCellToBlocCard(activeCellRef);
    };

    // ==================== 8. KHỞI TẠO & GẮN SỰ KIỆN TRANG CHỦ ====================
    const initMonthCalendar = async () => {
        const grid = document.getElementById("month-cal-grid");
        if (!grid || grid.dataset.bound === "true") return;
        grid.dataset.bound = "true";

        const prevMonthBtn = document.getElementById("cal-prev-month");
        const nextMonthBtn = document.getElementById("cal-next-month");
        const todayBtn = document.getElementById("cal-today-btn");
        const monthDropdown = document.getElementById("cal-month-dropdown");
        const yearDropdown = document.getElementById("cal-year-dropdown");
        const prevYearRangeBtn = document.getElementById("cal-year-prev-range");
        const nextYearRangeBtn = document.getElementById("cal-year-next-range");
        const calDropdowns = document.querySelectorAll(".js-cal-dropdown");
        const legendPills = document.querySelectorAll(".month-cal__legend-pill");
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const shareBtn = document.getElementById("home-share-btn") || document.querySelector(".bloc-card__share-btn");

        if (prevMonthBtn) {
            prevMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
                const targetYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null, { syncUrl: true });
            };
        }

        if (nextMonthBtn) {
            nextMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 12 ? 1 : currentMonthNumber + 1;
                const targetYear = currentMonthNumber === 12 ? currentYearNumber + 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null, { syncUrl: true });
            };
        }

        if (todayBtn) {
            todayBtn.onclick = () => {
                const now = new Date();
                renderMonthCalendarGrid(now.getFullYear(), now.getMonth() + 1, now.getDate(), { clearUrl: true });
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

        if (shareBtn) {
            let shareResetTimer = null;
            shareBtn.onclick = async () => {
                const isoDate = `${currentYearNumber}-${pad(currentMonthNumber)}-${pad(selectedSolarDay)}`;
                const shareUrl = `${window.location.origin}${window.location.pathname}?date=${isoDate}`;
                try {
                    if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(shareUrl);
                    }
                    shareBtn.classList.add("is-copied");
                    shareBtn.title = `Đã sao chép link ngày ${pad(selectedSolarDay)}/${pad(currentMonthNumber)}/${currentYearNumber}!`;
                    clearTimeout(shareResetTimer);
                    shareResetTimer = setTimeout(() => {
                        shareBtn.classList.remove("is-copied");
                        shareBtn.title = "Sao chép liên kết ngày đang xem";
                    }, 2000);
                } catch (err) {
                    // Trình duyệt chặn quyền clipboard
                }
            };
        }

        calDropdowns.forEach((current) => {
            const summary = current.querySelector("summary");
            current.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(current.open));
                if (current.open) {
                    document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                    if (current === yearDropdown) {
                        yearWindowStart = getYearWindowStart(currentYearNumber);
                        renderYearPickerOptions(currentYearNumber);
                    }
                }
            };
        });

        monthDropdown?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-month]");
            if (!opt) return;
            e.stopPropagation();
            const nextMonth = Number(opt.dataset.month);
            monthDropdown.removeAttribute("open");
            renderMonthCalendarGrid(currentYearNumber, nextMonth, null, { syncUrl: true });
        });

        yearDropdown?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-year]");
            if (!opt) return;
            e.stopPropagation();
            const nextYear = Number(opt.dataset.year);
            yearDropdown.removeAttribute("open");
            renderMonthCalendarGrid(nextYear, currentMonthNumber, null, { syncUrl: true });
        });

        if (prevYearRangeBtn) {
            prevYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = Math.max(MIN_YEAR, yearWindowStart - 12);
                renderYearPickerOptions(currentYearNumber);
            };
        }

        if (nextYearRangeBtn) {
            nextYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = Math.min(MAX_YEAR - 11, yearWindowStart + 12);
                renderYearPickerOptions(currentYearNumber);
            };
        }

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
                renderMonthCalendarGrid(e.detail.year, e.detail.month, e.detail.day, { syncUrl: true });
            }
        });

        // 1. Nạp ngày lễ từ api/holidays/ trước khi vẽ để badge & tooltip lên ngay lần đầu
        await loadHolidaysData();

        // 2. Ưu tiên đọc ?date=YYYY-MM-DD trên URL; nếu không có thì mặc định đúng ngày hôm nay
        const urlDate = parseDateFromUrl();
        if (urlDate) {
            renderMonthCalendarGrid(urlDate.year, urlDate.month, urlDate.day);
        } else {
            const now = new Date();
            renderMonthCalendarGrid(now.getFullYear(), now.getMonth() + 1, now.getDate());
        }
    };

    document.addEventListener("DOMContentLoaded", initMonthCalendar);
})();
