// assets/js/month-calendar.js
// Chuyên trách Trang Chủ (index.html):
// - Mặc định mở đúng ngày hiện tại + đồng bộ URL ?date=YYYY-MM-DD (giữ ngày khi F5 & Chia sẻ)
// - Bento Picker Tháng (3x4 kèm Mùa/Địa Chi) & Năm (3x4 kèm Can Chi + tìm nhanh) đồng bộ Bát Tự
// - Nạp ngày lễ từ ./api/holidays/vietnam.json & ./api/holidays/buddhism.json + Bento Tooltip chọn lọc
// - Gộp lịch sử Việt Nam & Quốc tế (./api/world-events.json), ưu tiên ảnh bìa .webp -> .jpg + Crossfade mượt
(() => {
    const DEFAULT_COVER_IMG =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
                <defs>
                    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#f7f1e3"/>
                        <stop offset="100%" stop-color="#e9dcc2"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="675" fill="url(#bg)"/>
                <rect x="28" y="28" width="1144" height="619" rx="18" fill="none" stroke="#c8a96e" stroke-width="2" stroke-dasharray="10 8" opacity="0.7"/>
                <circle cx="600" cy="220" r="70" fill="none" stroke="#b68d40" stroke-width="2.5" opacity="0.55"/>
                <circle cx="600" cy="220" r="50" fill="none" stroke="#b68d40" stroke-width="1.5" opacity="0.4"/>
                <path d="M600 162 L613 220 L600 278 L587 220 Z" fill="#b68d40" opacity="0.45"/>
                <text x="600" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#7c5d2b" letter-spacing="2">TƯ LIỆU LỊCH SỬ VIỆT NAM</text>
                <text x="600" y="378" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#9a7d4a">Ảnh bìa đang được cập nhật</text>
            </svg>`,
        );
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const SHARE_SVG_ICON = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
    `;

    const CHECK_SVG_ICON = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    `;

    const initNow = new Date();
    let currentYearNumber = initNow.getFullYear();
    let currentMonthNumber = initNow.getMonth() + 1;
    let selectedSolarDay = initNow.getDate();
    let pinnedLegendFilter = "";

    const getYearWindowStart = (year) => {
        const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));
        const start = Math.floor((clamped - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        return Math.min(start, MAX_YEAR - 11);
    };

    let yearWindowStart = getYearWindowStart(currentYearNumber);

    const monthApiCache = new Map();
    let worldEventsCache = null;
    let historyRequestToken = 0;
    let activeDayVnEvents = [];
    let activeDayIntlEvents = [];
    let currentVnEventIndex = 0;
    let currentIntlEventIndex = 0;

    let holidaysList = [];
    let holidaysLoaded = false;

    const pad = (n) => String(n).padStart(2, "0");

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text ?? "";
    };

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

    const copyTextSafe = async (text) => {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (e) {
                // fallback bên dưới
            }
        }
        try {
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
        } catch (err) {
            return false;
        }
    };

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

    // Nhị Thập Bát Tú (28 sao đồng bộ với day-calendar.js: (jd + 11) % 28)
    const NHI_THAP_BAT_TU_28 = [
        {
            title: "Sao Giác (Mộc)",
            isGood: true,
            desc: "Cát tinh thuận lợi cho cưới gả, xuất hành, xây dựng, thi cử và khởi sự công danh.",
        },
        {
            title: "Sao Cang (Kim)",
            isGood: false,
            desc: "Không hợp cưới gả, động thổ hay khởi công lớn; nên ưu tiên công việc nội bộ ổn định.",
        },
        {
            title: "Sao Đê (Thổ)",
            isGood: false,
            desc: "Kỵ cưới hỏi, khởi tạo, đi thuyền xa; hợp xử lý công việc thường nhật nhẹ nhàng.",
        },
        {
            title: "Sao Phòng (Nhật)",
            isGood: true,
            desc: "Đại cát cho khởi công, cưới gả, nhập trạch, khai trương và giao kết đối tác.",
        },
        {
            title: "Sao Tâm (Nguyệt)",
            isGood: false,
            desc: "Nên tránh khởi sự việc lớn, động thổ hay tranh chấp; hợp tu dưỡng, nghỉ ngơi.",
        },
        {
            title: "Sao Vĩ (Hỏa)",
            isGood: true,
            desc: "Rất tốt cho xây dựng, cưới hỏi, mở cửa hàng, khai trương và thu hút tài lộc.",
        },
        {
            title: "Sao Cơ (Thủy)",
            isGood: true,
            desc: "Thuận lợi cho sửa chữa, khởi công, khai trương, xuất hành và mở rộng giao thương.",
        },
        {
            title: "Sao Đẩu (Mộc)",
            isGood: true,
            desc: "Cát tinh tốt cho tạo tác, trồng trọt, ký kết, nhập học và mưu cầu công danh.",
        },
        {
            title: "Sao Ngưu (Kim)",
            isGood: false,
            desc: "Kỵ cưới gả, động thổ; nên cẩn trọng trong các quyết định đầu tư mạo hiểm.",
        },
        {
            title: "Sao Nữ (Thổ)",
            isGood: false,
            desc: "Không lợi cho cưới hỏi, tranh tụng hay khởi công lớn; hợp học tập và sắp xếp việc nhà.",
        },
        {
            title: "Sao Hư (Nhật)",
            isGood: false,
            desc: "Dễ gặp hao hụt nếu khởi tạo lớn; nên giữ ổn định, tránh mở kho hay xây dựng.",
        },
        {
            title: "Sao Nguy (Nguyệt)",
            isGood: false,
            desc: "Cẩn trọng khi đi xa, trèo cao hay khởi công; thích hợp giải quyết việc tồn đọng.",
        },
        {
            title: "Sao Thất (Hỏa)",
            isGood: true,
            desc: "Đại cát cho khởi công xây dựng, cưới gả, khai trương, nhập trạch và cầu tài.",
        },
        {
            title: "Sao Bích (Thủy)",
            isGood: true,
            desc: "Cát tinh vượng học thuật, khởi tạo, cưới gả, ký kết hợp đồng và mở rộng sự nghiệp.",
        },
        {
            title: "Sao Khuê (Mộc)",
            isGood: false,
            desc: "Hợp đọc sách, nghiên cứu, sửa sang nhỏ; kỵ khởi công lớn và khai trương.",
        },
        {
            title: "Sao Lâu (Kim)",
            isGood: true,
            desc: "Tốt cho cưới hỏi, khởi tạo, lập giao ước, trồng trọt và gặp gỡ quý nhân.",
        },
        {
            title: "Sao Vị (Thổ)",
            isGood: true,
            desc: "Đại cát cho dựng nhà, cưới gả, khai trương, cầu tài và các việc trọng đại.",
        },
        {
            title: "Sao Mão (Nhật)",
            isGood: false,
            desc: "Kỵ xây dựng, mở cửa mới hay xuất hành xa; nên ưu tiên bảo toàn nguồn lực.",
        },
        {
            title: "Sao Tất (Nguyệt)",
            isGood: true,
            desc: "Cát tinh rất tốt cho khởi công, cưới gả, mở đường, khai trương và đón tin vui.",
        },
        {
            title: "Sao Chủy (Hỏa)",
            isGood: false,
            desc: "Xây dựng, chôn cất, đi xa, cưới gả đều không tốt; nên thận trọng lời ăn tiếng nói.",
        },
        {
            title: "Sao Sâm (Thủy)",
            isGood: true,
            desc: "Khởi công tạo tác nhiều việc tốt lành: xây cất nhà, trổ cửa, nhập học, đi thuyền.",
        },
        {
            title: "Sao Tỉnh (Mộc)",
            isGood: true,
            desc: "Thuận lợi cho tế tự, xây dựng, khai trương, trồng trọt và thi cử cầu danh.",
        },
        {
            title: "Sao Quỷ (Kim)",
            isGood: false,
            desc: "Kỵ cưới hỏi, khởi công xây nhà; chỉ hợp cúng tế, làm việc thiện và rà soát sổ sách.",
        },
        {
            title: "Sao Liễu (Thổ)",
            isGood: false,
            desc: "Tránh động thổ, sửa nhà, đi xa; nên giữ tâm thái bình hòa, xử lý việc nhẹ nhàng.",
        },
        {
            title: "Sao Tinh (Nhật)",
            isGood: false,
            desc: "Hợp khởi tạo nhẹ hoặc tu sửa; tránh cưới gả và giao dịch tài chính rủi ro.",
        },
        {
            title: "Sao Trương (Nguyệt)",
            isGood: true,
            desc: "Đại cát cho khởi công, cưới hỏi, khai trương, nhập trạch và tiệc mừng sum họp.",
        },
        {
            title: "Sao Dực (Hỏa)",
            isGood: false,
            desc: "Không lợi cho xây dựng, cưới gả hay xuất hành xa; hợp học hỏi và hoạch định kế hoạch.",
        },
        {
            title: "Sao Chẩn (Thủy)",
            isGood: true,
            desc: "Tốt cho xuất hành, cưới hỏi, khởi công, nhập học và mở rộng mối quan hệ hợp tác.",
        },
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

    // ==================== 3. LỊCH SỬ NGÀY NÀY NĂM XƯA (DÙNG CHUNG HISTORY ENGINE - CÁCH A) ====================
    let displayedHistoryItemKey = "";
    let historyHydrationBound = false;

    const revealCoverSmoothly = (imgEl, nextSrc, altText, finishLoading) => {
        const mediaLinkEl = imgEl.parentElement;
        const prevSrc = imgEl.currentSrc || imgEl.getAttribute("src") || "";
        const hasPrevImg = Boolean(prevSrc && imgEl.complete && imgEl.naturalWidth > 0);
        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        let resolvedNext = nextSrc;
        if (nextSrc && !nextSrc.startsWith("data:")) {
            try {
                resolvedNext = new URL(nextSrc, window.location.href).href;
            } catch (e) {
                resolvedNext = nextSrc;
            }
        }

        if (altText) imgEl.alt = altText;

        mediaLinkEl?.querySelectorAll(".bloc-card__img--ghost").forEach((el) => el.remove());
        if (imgEl._ghostTimer) {
            clearTimeout(imgEl._ghostTimer);
            imgEl._ghostTimer = null;
        }

        if (hasPrevImg && prevSrc === resolvedNext) {
            finishLoading();
            return;
        }

        if (prefersReduced) {
            imgEl.classList.remove("is-entering");
            imgEl.src = nextSrc;
            finishLoading();
            return;
        }

        if (hasPrevImg && mediaLinkEl) {
            const ghost = document.createElement("img");
            ghost.src = prevSrc;
            ghost.alt = "";
            ghost.setAttribute("aria-hidden", "true");
            ghost.className = "bloc-card__img bloc-card__img--ghost";
            mediaLinkEl.appendChild(ghost);

            imgEl.classList.remove("is-entering");
            imgEl.src = nextSrc;
            void imgEl.offsetWidth;
            imgEl.classList.add("is-entering");
            finishLoading();

            const cleanup = () => {
                imgEl.classList.remove("is-entering");
                ghost.remove();
                if (imgEl._ghostTimer) {
                    clearTimeout(imgEl._ghostTimer);
                    imgEl._ghostTimer = null;
                }
            };
            imgEl.addEventListener("animationend", cleanup, { once: true });
            imgEl._ghostTimer = setTimeout(cleanup, 460);
            return;
        }

        imgEl.classList.remove("is-entering");
        imgEl.src = nextSrc;
        void imgEl.offsetWidth;
        imgEl.classList.add("is-entering");
        finishLoading();
        imgEl._ghostTimer = setTimeout(() => {
            imgEl.classList.remove("is-entering");
            imgEl._ghostTimer = null;
        }, 460);
    };

    const setCoverImageWithFallback = (imgEl, coverMonth, imageSlug, altText) => {
        if (!imgEl) return;
        const mediaBoxEl = document.getElementById("bloc-media-box") || imgEl.closest(".bloc-card__media");
        const reqToken = String(Date.now() + Math.random());
        imgEl.dataset.coverReq = reqToken;

        const isStale = () => imgEl.dataset.coverReq !== reqToken;
        const hasLoadedOnce = Boolean(imgEl.getAttribute("src") && imgEl.naturalWidth > 0);

        if (imgEl._skeletonTimer) {
            clearTimeout(imgEl._skeletonTimer);
            imgEl._skeletonTimer = null;
        }

        const finishLoading = () => {
            if (isStale()) return;
            if (imgEl._skeletonTimer) {
                clearTimeout(imgEl._skeletonTimer);
                imgEl._skeletonTimer = null;
            }
            mediaBoxEl?.classList.remove("is-loading");
        };

        if (!hasLoadedOnce) {
            mediaBoxEl?.classList.add("is-loading");
        } else {
            imgEl._skeletonTimer = setTimeout(() => {
                if (!isStale()) mediaBoxEl?.classList.add("is-loading");
            }, 220);
        }

        const candidates = window.HistoryEngine?.buildCoverCandidates(coverMonth, imageSlug) || [];
        if (!candidates.length) {
            revealCoverSmoothly(imgEl, DEFAULT_COVER_IMG, altText, finishLoading);
            return;
        }

        let idx = 0;
        const tryNext = () => {
            if (isStale()) return;
            if (idx >= candidates.length) {
                revealCoverSmoothly(imgEl, DEFAULT_COVER_IMG, altText, finishLoading);
                return;
            }

            const url = candidates[idx++];
            const preloader = new Image();
            preloader.onload = () => {
                if (isStale()) return;
                revealCoverSmoothly(imgEl, url, altText, finishLoading);
            };
            preloader.onerror = tryNext;
            preloader.src = url;
        };

        tryNext();
    };

    const animateCaptionText = (el, text) => {
        if (!el) return;
        if (el.textContent === text) return;
        el.textContent = text;
        el.classList.remove("is-swapping");
        void el.offsetWidth;
        el.classList.add("is-swapping");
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
            displayedHistoryItemKey = "";
            const defaultLabel = `Sự kiện & Nhân vật lịch sử ngày ${paddedDay}/${paddedMonth}`;
            setCoverImageWithFallback(imgEl, monthNum, "", defaultLabel);
            animateCaptionText(captionTextEl, defaultLabel);
            const fallbackHref = `./detail.html?day=${paddedDay}&month=${paddedMonth}`;
            if (mediaLinkEl) mediaLinkEl.href = fallbackHref;
            if (captionLinkEl) captionLinkEl.href = fallbackHref;
            if (quoteTextEl) {
                quoteTextEl.textContent = '"Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."';
            }
            if (quoteAuthorEl) {
                quoteAuthorEl.textContent = "- Chủ tịch Hồ Chí Minh -";
            }
            return;
        }

        displayedHistoryItemKey = item.itemKey || "";
        const occasionText = item.hien_thi_nhan_dip || item.ten || `Sự kiện lịch sử ngày ${paddedDay}/${paddedMonth}`;
        const coverMonth = item.coverMonth || item._sourceMonth || monthNum;
        const detailHref = window.HistoryEngine
            ? window.HistoryEngine.buildDetailUrl(item, monthNum, solarDay)
            : `./detail.html?day=${paddedDay}&month=${paddedMonth}`;

        setCoverImageWithFallback(imgEl, coverMonth, item.image_slug || item.slug, occasionText);
        animateCaptionText(captionTextEl, occasionText);
        if (mediaLinkEl) mediaLinkEl.href = detailHref;
        if (captionLinkEl) captionLinkEl.href = detailHref;

        if (quoteTextEl) {
            const rawQuote = (item.quote || item.danh_ngon || "").trim();
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"') || rawQuote.startsWith("“")
                    ? rawQuote
                    : `“${rawQuote}”`
                : `“${occasionText}”`;
        }

        if (quoteAuthorEl) {
            const authorName = item.ten || item.tac_gia || "Lịch sử Việt Nam";
            quoteAuthorEl.textContent = `- ${authorName} -`;
        }
    };

    const updateHistoryForSelectedDate = async (solarDay, monthNum, { silentRefresh = false } = {}) => {
        if (!window.HistoryEngine) return;
        const reqId = ++historyRequestToken;

        if (!historyHydrationBound) {
            historyHydrationBound = true;
            window.HistoryEngine.onAllMonthsHydrated(() => {
                updateHistoryForSelectedDate(selectedSolarDay, currentMonthNumber, { silentRefresh: true });
            });
        }

        const sameDayBtn = document.getElementById("btn-same-day-events");
        const sameDayLabel = document.getElementById("label-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const intlLabel = document.getElementById("label-intl-events");

        const { vn, intl } = await window.HistoryEngine.getDayEvents(solarDay, monthNum);
        if (reqId !== historyRequestToken) return;

        const prevKey = displayedHistoryItemKey;
        const wasIntlActive = Boolean(intlBtn?.classList.contains("is-active"));

        activeDayVnEvents = vn;
        activeDayIntlEvents = intl;

        const hasVn = activeDayVnEvents.length > 0;
        const hasIntl = activeDayIntlEvents.length > 0;

        let keptCurrent = false;
        if (silentRefresh && prevKey) {
            const vnIdx = activeDayVnEvents.findIndex((it) => it.itemKey === prevKey);
            const intlIdx = activeDayIntlEvents.findIndex((it) => it.itemKey === prevKey);
            if (vnIdx !== -1 && !wasIntlActive) {
                currentVnEventIndex = vnIdx;
                currentIntlEventIndex = 0;
                keptCurrent = true;
            } else if (intlIdx !== -1 && wasIntlActive) {
                currentIntlEventIndex = intlIdx;
                currentVnEventIndex = 0;
                keptCurrent = true;
            }
        }

        if (!keptCurrent) {
            currentVnEventIndex = 0;
            currentIntlEventIndex = 0;
        }

        const showIntlNow = keptCurrent ? wasIntlActive : hasIntl && !hasVn;

        if (sameDayBtn) {
            const showVnBtn = activeDayVnEvents.length > 1 || (activeDayVnEvents.length === 1 && hasIntl);
            sameDayBtn.hidden = !showVnBtn;
            sameDayBtn.classList.toggle("is-active", showVnBtn && hasVn && !showIntlNow);
            if (sameDayLabel && showVnBtn) {
                sameDayLabel.textContent =
                    activeDayVnEvents.length > 1
                        ? `Sự kiện cùng ngày (${activeDayVnEvents.length})`
                        : "Sự kiện Việt Nam (1)";
            }
        }

        if (intlBtn) {
            intlBtn.hidden = !hasIntl;
            intlBtn.classList.toggle("is-active", showIntlNow);
            if (intlLabel && hasIntl) {
                intlLabel.textContent = `Sự kiện quốc tế (${activeDayIntlEvents.length})`;
            }
        }

        if (keptCurrent) return;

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

        setText("detail-solar-year", String(sYear));
        setText("detail-solar-month-vn", info.solarMonthVnLabel);
        setText("detail-solar-month-en", info.solarMonthEnLabel);
        setText("detail-solar-day", String(sDay));
        setText("detail-lunar-year", `NĂM ${info.yearCanChi.toUpperCase()}`);
        setText("detail-weekday", info.bilingualWeekday);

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

        setText("detail-lunar-day", String(info.lunarDay));
        setText("detail-lunar-month", info.lunarMonthFullLabel);
        setText("detail-canchi-month", `Tháng ${info.monthCanChi}`);
        setText("detail-canchi-day", `Ngày ${info.dayCanChi}`);
        setText("detail-canchi-hour", `Giờ ${info.ratHourCanChi}`);
        setText("detail-element", info.dayNapAm);
        setText("detail-solar-term", info.solarTerm);
        setText("detail-truc-name", info.trucObj.name);

        renderHourChipsWithTooltips(info, isoDateStr);

        setText("detail-truc-title", info.trucObj.name);
        setText("detail-truc-desc", info.trucObj.desc);

        // Tính động Nhị Thập Bát Tú theo Julian Day (đồng bộ day-calendar.js)
        const mansionIdx = (((info.jd + 11) % 28) + 28) % 28;
        const mansionObj = NHI_THAP_BAT_TU_28[mansionIdx] || NHI_THAP_BAT_TU_28[20];
        setText("detail-star-title", mansionObj.title);
        setText("detail-star-desc", mansionObj.desc);
        const starBadgeEl = document.getElementById("detail-star-badge");
        if (starBadgeEl) {
            starBadgeEl.textContent = mansionObj.isGood ? "Kiết" : "Hung";
            starBadgeEl.classList.toggle("fengshui-card__badge--good", mansionObj.isGood);
            starBadgeEl.classList.toggle("fengshui-card__badge--bad", !mansionObj.isGood);
        }

        setText("detail-age-good", info.ageHarmony.good);
        setText("detail-age-bad", info.ageHarmony.bad);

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

    // ==================== 6. BENTO PICKER THÁNG (3x4) & NĂM (3x4 + CAN CHI ĐỒNG BỘ BAZI) ====================
    const renderMonthPickerOptions = (activeMonth) => {
        const monthList = document.getElementById("cal-month-list");
        if (!monthList) return;

        if (window.BentoPicker?.renderMonthsHtml) {
            monthList.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: Number(activeMonth),
                metaList: window.BentoPicker.SOLAR_MONTH_META || [],
                dataAttr: "data-month",
            });
            return;
        }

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
                        class="bento-picker__option ${isSelected ? "is-selected" : ""}"
                    >
                        Tháng ${pad(m)}
                    </button>
                </li>
            `;
        }
        monthList.innerHTML = html;
    };

    const renderYearPickerOptions = (activeYear, searchQuery = "") => {
        const yearList = document.getElementById("cal-year-list");
        const yearNav = document.getElementById("cal-year-nav");
        const rangeLabel = document.getElementById("cal-year-range-label");
        const prevRangeBtn = document.getElementById("cal-year-prev-range");
        const nextRangeBtn = document.getElementById("cal-year-next-range");
        if (!yearList) return;

        const start = Math.max(MIN_YEAR, Math.min(yearWindowStart, MAX_YEAR - 11));
        yearWindowStart = start;
        const end = Math.min(MAX_YEAR, start + 11);
        const trimmedQuery = String(searchQuery || "").trim();

        if (yearNav) yearNav.hidden = Boolean(trimmedQuery);
        if (rangeLabel) rangeLabel.textContent = `${start} – ${end}`;
        if (prevRangeBtn) prevRangeBtn.disabled = start <= MIN_YEAR;
        if (nextRangeBtn) nextRangeBtn.disabled = end >= MAX_YEAR;

        if (window.BentoPicker?.renderYearsHtml) {
            yearList.innerHTML = window.BentoPicker.renderYearsHtml({
                selectedYear: Number(activeYear),
                startYear: start,
                minYear: MIN_YEAR,
                maxYear: MAX_YEAR,
                query: trimmedQuery,
                getSubLabel: window.BentoPicker.getYearCanChi,
                dataAttr: "data-year",
            });
            return;
        }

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
                        class="bento-picker__option ${isSelected ? "is-selected" : ""}"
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
        const yearSearch = document.getElementById("cal-year-search");
        const prevMonthBtn = document.getElementById("cal-prev-month");
        const nextMonthBtn = document.getElementById("cal-next-month");

        setText("cal-month-label", `Tháng ${pad(monthNum)}`);
        setText("cal-year-label", `Năm ${yearNum}`);

        if (prevMonthBtn) prevMonthBtn.disabled = yearNum <= MIN_YEAR && monthNum <= 1;
        if (nextMonthBtn) nextMonthBtn.disabled = yearNum >= MAX_YEAR && monthNum >= 12;

        if (monthDropdown) {
            monthDropdown
                .querySelector(".bento-picker__summary")
                ?.setAttribute("aria-label", `Chọn tháng, hiện tại là Tháng ${pad(monthNum)}`);
            renderMonthPickerOptions(monthNum);
        }

        if (yearDropdown) {
            yearDropdown
                .querySelector(".bento-picker__summary")
                ?.setAttribute("aria-label", `Chọn năm, hiện tại là Năm ${yearNum}`);
            if (yearSearch) yearSearch.value = "";
            yearWindowStart = getYearWindowStart(yearNum);
            renderYearPickerOptions(yearNum, "");
        }
    };

    const highlightCellsByStatus = (statusKey) => {
        const grid = document.getElementById("month-cal-grid");
        if (!grid) return;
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
                    if (cellYear < MIN_YEAR || cellYear > MAX_YEAR) return;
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

        if (pinnedLegendFilter) highlightCellsByStatus(pinnedLegendFilter);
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
        const yearSearchInput = document.getElementById("cal-year-search");
        const prevYearRangeBtn = document.getElementById("cal-year-prev-range");
        const nextYearRangeBtn = document.getElementById("cal-year-next-range");
        const legendPills = document.querySelectorAll(".month-cal__legend-pill");
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const shareBtn = document.getElementById("home-share-btn") || document.querySelector(".bloc-card__share-btn");

        if (prevMonthBtn) {
            prevMonthBtn.onclick = () => {
                if (currentYearNumber <= MIN_YEAR && currentMonthNumber <= 1) return;
                const targetMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
                const targetYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null, { syncUrl: true });
            };
        }

        if (nextMonthBtn) {
            nextMonthBtn.onclick = () => {
                if (currentYearNumber >= MAX_YEAR && currentMonthNumber >= 12) return;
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

                const wasActive = sameDayBtn.classList.contains("is-active");
                if (wasActive && activeDayVnEvents.length > 1) {
                    currentVnEventIndex = (currentVnEventIndex + 1) % activeDayVnEvents.length;
                }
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

                const wasActive = intlBtn.classList.contains("is-active");
                if (wasActive && activeDayIntlEvents.length > 1) {
                    currentIntlEventIndex = (currentIntlEventIndex + 1) % activeDayIntlEvents.length;
                }
                intlBtn.classList.add("is-active");
                sameDayBtn?.classList.remove("is-active");

                renderHistoryItemToBloc(
                    activeDayIntlEvents[currentIntlEventIndex],
                    currentMonthNumber,
                    selectedSolarDay,
                );
            };
        }

        if (shareBtn) {
            let shareResetTimer = null;
            const isMobileShare = () =>
                window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

            const buildSharePayload = () => {
                const dd = pad(selectedSolarDay);
                const mm = pad(currentMonthNumber);
                const isoDate = `${currentYearNumber}-${mm}-${dd}`;
                const url = `${window.location.origin}${window.location.pathname}?date=${isoDate}`;
                const title = `Lịch Vạn Niên ngày ${dd}/${mm}/${currentYearNumber}`;
                const lunarDay = document.getElementById("detail-lunar-day")?.textContent?.trim() || "";
                const lunarMonth = document.getElementById("detail-lunar-month")?.textContent?.trim() || "";
                const canChiDay = document.getElementById("detail-canchi-day")?.textContent?.trim() || "";
                const dayStatus = document.getElementById("detail-day-status")?.textContent?.trim() || "";
                const metaParts = [lunarDay && lunarMonth ? `ÂL ${lunarDay} ${lunarMonth}` : "", canChiDay, dayStatus]
                    .filter(Boolean)
                    .join(" • ");
                return {
                    url,
                    title,
                    subtitle: `${dd}/${mm}/${currentYearNumber}${metaParts ? ` • ${metaParts}` : ""}`,
                    text: metaParts ? `${title} (${metaParts})` : title,
                };
            };

            const ensureShareSheet = () => {
                let backdrop = document.getElementById("bento-share-backdrop");
                if (!backdrop) {
                    backdrop = document.createElement("div");
                    backdrop.id = "bento-share-backdrop";
                    backdrop.className = "bento-share-backdrop";
                    backdrop.setAttribute("aria-hidden", "true");
                    document.body.appendChild(backdrop);
                }

                let sheet = document.getElementById("bento-share-sheet");
                if (!sheet) {
                    sheet = document.createElement("div");
                    sheet.id = "bento-share-sheet";
                    sheet.className = "bento-share-sheet";
                    sheet.setAttribute("role", "dialog");
                    sheet.setAttribute("aria-modal", "false");
                    sheet.setAttribute("aria-labelledby", "bento-share-title");
                    sheet.hidden = true;
                    sheet.innerHTML = `
                        <header class="bento-share-sheet__head">
                            <div>
                                <h3 class="bento-share-sheet__title" id="bento-share-title">Chia sẻ tờ lịch này</h3>
                                <p class="bento-share-sheet__sub" id="bento-share-sub"></p>
                            </div>
                            <button type="button" class="bento-share-sheet__close" data-share-close aria-label="Đóng hộp chia sẻ">&#10005;</button>
                        </header>
                        <div class="bento-share-sheet__grid">
                            <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-sheet__item" data-share-channel="facebook">
                                <span class="bento-share-sheet__ico bento-share-sheet__ico--fb" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z"/></svg>
                                </span>
                                <span class="bento-share-sheet__label">Facebook</span>
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-sheet__item" data-share-channel="threads">
                                <span class="bento-share-sheet__ico bento-share-sheet__ico--threads" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 0-3.5 6.06"/><path d="M15.8 11.6c0-2.5-1.5-4.1-3.8-4.1-2.1 0-3.5 1.2-3.7 2.8"/><path d="M15.8 11.6c0 2.7-1.6 4.4-4 4.4-1.8 0-3-1-3-2.3 0-1.4 1.3-2.3 3.2-2.3 1.4 0 2.7.4 3.8 1.1"/><path d="M15.8 11.6c1.5.5 2.7 1.5 2.7 3.2 0 1.8-1.4 3.2-3.5 3.2"/></svg>
                                </span>
                                <span class="bento-share-sheet__label">Threads</span>
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-sheet__item" data-share-channel="x">
                                <span class="bento-share-sheet__ico bento-share-sheet__ico--x" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>
                                </span>
                                <span class="bento-share-sheet__label">X</span>
                            </a>
                            <button type="button" class="bento-share-sheet__item" data-share-channel="native" hidden>
                                <span class="bento-share-sheet__ico bento-share-sheet__ico--native" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                                </span>
                                <span class="bento-share-sheet__label">Zalo / Khác</span>
                            </button>
                            <button type="button" class="bento-share-sheet__item" data-share-channel="copy">
                                <span class="bento-share-sheet__ico bento-share-sheet__ico--link" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                </span>
                                <span class="bento-share-sheet__label">Chép link</span>
                            </button>
                        </div>
                    `;
                    document.body.appendChild(sheet);
                }

                if (sheet.dataset.bound !== "true") {
                    sheet.dataset.bound = "true";
                    backdrop.addEventListener("click", closeShareSheet);
                    sheet.querySelector("[data-share-close]")?.addEventListener("click", closeShareSheet);

                    sheet.addEventListener("click", async (e) => {
                        const item = e.target.closest("[data-share-channel]");
                        if (!item) return;
                        const channel = item.dataset.shareChannel;
                        const payload = buildSharePayload();

                        if (channel === "native" && typeof navigator.share === "function") {
                            try {
                                await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
                                closeShareSheet();
                            } catch (err) {
                                // Người dùng bấm hủy hộp thoại chia sẻ hệ thống
                            }
                            return;
                        }

                        if (channel === "copy") {
                            const copied = await copyTextSafe(payload.url);
                            const labelEl = item.querySelector(".bento-share-sheet__label");
                            item.classList.add("is-copied");
                            if (labelEl) labelEl.textContent = copied ? "Đã chép!" : "Chép URL";
                            shareBtn.classList.add("is-copied");
                            shareBtn.innerHTML = CHECK_SVG_ICON;

                            clearTimeout(shareResetTimer);
                            shareResetTimer = setTimeout(() => {
                                item.classList.remove("is-copied");
                                if (labelEl) labelEl.textContent = "Chép link";
                                shareBtn.classList.remove("is-copied");
                                shareBtn.innerHTML = SHARE_SVG_ICON;
                                closeShareSheet();
                            }, 1300);
                            return;
                        }

                        setTimeout(closeShareSheet, 120);
                    });

                    document.addEventListener("click", (e) => {
                        if (sheet.hidden) return;
                        if (!sheet.contains(e.target) && !shareBtn.contains(e.target)) closeShareSheet();
                    });

                    document.addEventListener("keydown", (e) => {
                        if (e.key === "Escape" && !sheet.hidden) {
                            closeShareSheet();
                            shareBtn.focus();
                        }
                    });

                    window.addEventListener("ui:close-overlays", (e) => {
                        if (e.detail?.except !== "share-sheet") closeShareSheet();
                    });

                    window.addEventListener("resize", () => {
                        if (!sheet.hidden) positionShareSheet(sheet);
                    });
                }

                return { sheet, backdrop };
            };

            const positionShareSheet = (sheet) => {
                if (isMobileShare()) {
                    sheet.style.top = "";
                    sheet.style.right = "";
                    sheet.style.left = "";
                    sheet.setAttribute("aria-modal", "true");
                    return;
                }
                const rect = shareBtn.getBoundingClientRect();
                const topPos = Math.min(window.innerHeight - 190, Math.max(12, rect.bottom + 10));
                const rightPos = Math.max(12, window.innerWidth - rect.right);
                sheet.style.top = `${Math.round(topPos)}px`;
                sheet.style.right = `${Math.round(rightPos)}px`;
                sheet.style.left = "auto";
                sheet.setAttribute("aria-modal", "false");
            };

            const closeShareSheet = () => {
                const sheet = document.getElementById("bento-share-sheet");
                const backdrop = document.getElementById("bento-share-backdrop");
                if (!sheet || sheet.hidden) return;
                sheet.hidden = true;
                backdrop?.classList.remove("is-active");
                shareBtn.setAttribute("aria-expanded", "false");
                document.documentElement.classList.remove("is-share-sheet-open");
                document.body.classList.remove("is-share-sheet-open");
            };

            const openShareSheet = () => {
                const { sheet, backdrop } = ensureShareSheet();
                const payload = buildSharePayload();

                window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "share-sheet" } }));

                const subEl = sheet.querySelector("#bento-share-sub");
                if (subEl) subEl.textContent = payload.subtitle;

                const fbLink = sheet.querySelector('[data-share-channel="facebook"]');
                const threadsLink = sheet.querySelector('[data-share-channel="threads"]');
                const xLink = sheet.querySelector('[data-share-channel="x"]');
                const nativeBtn = sheet.querySelector('[data-share-channel="native"]');

                if (fbLink)
                    fbLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(payload.url)}`;
                if (threadsLink) {
                    threadsLink.href = `https://www.threads.net/intent/post?text=${encodeURIComponent(`${payload.text}\n${payload.url}`)}`;
                }
                if (xLink) {
                    xLink.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(payload.text)}&url=${encodeURIComponent(payload.url)}`;
                }
                if (nativeBtn) {
                    nativeBtn.hidden = typeof navigator.share !== "function";
                }

                positionShareSheet(sheet);
                sheet.hidden = false;
                shareBtn.setAttribute("aria-expanded", "true");

                const mobile = isMobileShare();
                backdrop.classList.toggle("is-active", mobile);
                document.documentElement.classList.toggle("is-share-sheet-open", mobile);
                document.body.classList.toggle("is-share-sheet-open", mobile);
            };

            shareBtn.setAttribute("aria-haspopup", "dialog");
            shareBtn.setAttribute("aria-expanded", "false");
            shareBtn.onclick = (e) => {
                e.stopPropagation();
                const sheet = document.getElementById("bento-share-sheet");
                if (sheet && !sheet.hidden) closeShareSheet();
                else openShareSheet();
            };
        }

        // Bộ chọn Tháng & Năm dùng chung qua BentoPicker (đồng bộ Bát Tự & Lịch Năm)
        window.BentoPicker?.bind();

        yearDropdown?.addEventListener("toggle", () => {
            if (!yearDropdown.open) return;
            if (yearSearchInput) yearSearchInput.value = "";
            yearWindowStart = getYearWindowStart(currentYearNumber);
            renderYearPickerOptions(currentYearNumber, "");
        });

        yearSearchInput?.addEventListener("input", () => {
            renderYearPickerOptions(currentYearNumber, yearSearchInput.value);
        });

        yearSearchInput?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = yearDropdown?.querySelector("#cal-year-list [data-year]");
            if (firstMatch) firstMatch.click();
        });

        monthDropdown?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-month]");
            if (!opt) return;
            e.stopPropagation();
            const nextMonth = Number(opt.dataset.month);
            window.BentoPicker?.closeAll();
            monthDropdown.removeAttribute("open");
            renderMonthCalendarGrid(currentYearNumber, nextMonth, null, { syncUrl: true });
        });

        yearDropdown?.addEventListener("click", (e) => {
            if (e.target.closest("#cal-year-search")) {
                e.stopPropagation();
                return;
            }
            const opt = e.target.closest("[data-year]");
            if (!opt) return;
            e.stopPropagation();
            const nextYear = Number(opt.dataset.year);
            if (yearSearchInput) yearSearchInput.value = "";
            window.BentoPicker?.closeAll();
            yearDropdown.removeAttribute("open");
            renderMonthCalendarGrid(nextYear, currentMonthNumber, null, { syncUrl: true });
        });

        if (prevYearRangeBtn) {
            prevYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = Math.max(MIN_YEAR, yearWindowStart - 12);
                renderYearPickerOptions(currentYearNumber, "");
            };
        }

        if (nextYearRangeBtn) {
            nextYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = Math.min(MAX_YEAR - 11, yearWindowStart + 12);
                renderYearPickerOptions(currentYearNumber, "");
            };
        }

        // Bộ lọc chú thích: hỗ trợ cả hover (PC) lẫn bấm ghim bật/tắt (Mobile/Touch + bàn phím)
        legendPills.forEach((pill) => {
            const filterKey = pill.dataset.filter || "";
            pill.setAttribute("aria-pressed", "false");
            pill.onmouseenter = () => highlightCellsByStatus(filterKey);
            pill.onmouseleave = () => highlightCellsByStatus(pinnedLegendFilter || null);
            pill.onfocus = () => highlightCellsByStatus(filterKey);
            pill.onblur = () => highlightCellsByStatus(pinnedLegendFilter || null);
            pill.onclick = () => {
                pinnedLegendFilter = pinnedLegendFilter === filterKey ? "" : filterKey;
                legendPills.forEach((p) => {
                    const isPinned = p.dataset.filter === pinnedLegendFilter && Boolean(pinnedLegendFilter);
                    p.classList.toggle("is-active", isPinned);
                    p.setAttribute("aria-pressed", String(isPinned));
                });
                highlightCellsByStatus(pinnedLegendFilter || null);
            };
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                renderMonthCalendarGrid(e.detail.year, e.detail.month, e.detail.day, { syncUrl: true });
            }
        });

        await loadHolidaysData();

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
