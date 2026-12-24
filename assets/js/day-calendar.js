// assets/js/day-calendar.js
// Chuyên trách Trang Chi Tiết Ngày (day.html):
// - Đồng bộ URL ?date=YYYY-MM-DD (giữ ngày khi F5, nút Hôm nay dọn URL sạch)
// - Nút Chia sẻ hoạt động đầy đủ (Clipboard API + fallback + đổi icon ✓ & hiện pill "Đã sao chép link!")
// - Đồng bộ 6 chip Giờ Hoàng/Hắc Đạo + Bento Tooltip + mở Modal khi click & tính động Nhị Thập Bát Tú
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

    let viewingDate = new Date();
    let activeHourFilter = "all";
    let currentDayHoursData = [];
    let currentDayContext = null;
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

    const fullViDateFormatter = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });

    // ==================== 1. ĐỒNG BỘ URL (?date=YYYY-MM-DD) & COPY LINK ====================
    const syncDateToUrl = (dateObj, { clear = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            if (clear) {
                url.searchParams.delete("date");
            } else {
                const iso = `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}`;
                url.searchParams.set("date", iso);
            }
            window.history.replaceState(
                { date: url.searchParams.get("date") || "" },
                "",
                `${url.pathname}${url.search}${url.hash}`,
            );
        } catch (err) {
            // Bỏ qua nếu mở trực tiếp qua file://
        }
    };

    const parseDateFromUrl = () => {
        const raw = new URLSearchParams(window.location.search).get("date");
        if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
        const [y, m, d] = raw.split("-").map(Number);
        if (y < MIN_YEAR || y > MAX_YEAR || m < 1 || m > 12) return null;
        const maxD = new Date(y, m, 0).getDate();
        if (d < 1 || d > maxD) return null;
        return new Date(y, m - 1, d);
    };

    const copyTextSafe = async (text) => {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (e) {
                // Chuyển xuống fallback textarea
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

    // ==================== 2. DỮ LIỆU NGÀY LỄ (api/holidays/) ====================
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

    const getHolidayNamesForDate = (sDay, sMonth, sYear, dayInfo) => {
        if (!holidaysList.length) return [];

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
            if (type === "solar") return Number(item.month) === sMonth && Number(item.day) === sDay;
            if (type === "lunar") {
                if (dayInfo.lunarLeap) return false;
                const lastDay = dayInfo.isFullMonth ? 30 : 29;
                if (item.rule?.type === "last_day_of_lunar_year") {
                    return dayInfo.lunarMonth === 12 && dayInfo.lunarDay === lastDay;
                }
                if (item.rule?.type === "last_day_of_lunar_month") {
                    return dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === lastDay;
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
                if (item.rule?.slug) return termSlug === item.rule.slug && getPrevTermSlug() !== item.rule.slug;
                return Number(item.month) === sMonth && Number(item.day) === sDay;
            }
            return false;
        });

        const score = (it) =>
            (it.is_day_off ? 100 : 0) +
            (it.tradition === "vietnam" ? 30 : 0) +
            (it.is_major ? 20 : 0) +
            (it.show_on_grid ? 10 : 0);

        return matched
            .sort((a, b) => score(b) - score(a))
            .map((it) => it.name?.vi || it.short_label)
            .filter(Boolean);
    };

    // ==================== 3. BẢNG DỮ LIỆU PHONG THỦY, 12 SAO GIỜ & 28 TÚ ====================
    const STEM_TO_ELEMENT = ["wood", "wood", "fire", "fire", "earth", "earth", "metal", "metal", "water", "water"];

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

    // 12 Thần Sát Hoàng Đạo / Hắc Đạo theo Canh Giờ (đồng bộ 100% với index.html)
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

    // Nhị Thập Bát Tú (28 sao chuẩn theo lịch cổ truyền: (jd + 11) % 28)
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

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${escapeHtml(title)}</strong>
            <span class="bento-tooltip__desc">${escapeHtml(desc)}</span>
            <span class="bento-tooltip__tag">${escapeHtml(tagLabel)} &#8594;</span>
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
        if (window.SolarTermsShared?.getTermRangeForDate) {
            return window.SolarTermsShared.getTermRangeForDate(dd, mm, yy);
        }
        return {
            name: "Lập Xuân",
            icon: "term-spring.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "",
            advice: "",
            start: `04/02/${yy}`,
            end: `18/02/${yy}`,
        };
    };

    // ==================== 4. MODAL GIẢI NGHĨA (ĐỒNG BỘ ANIMATION HƯỚNG, TIẾT KHÍ, LỤC DIỆU) ====================
    let lastFocusedBeforeModal = null;

    const closeDayTermModal = () => {
        const modal = document.getElementById("day-term-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openDayTermModal = (colType, hourIdx, seoHref, extraKey = "") => {
        const modal = document.getElementById("day-term-modal");
        if (!modal) return;
        lastFocusedBeforeModal = document.activeElement;

        const catEl = document.getElementById("day-term-modal-category");
        const titleEl = document.getElementById("day-term-modal-title");
        const visualEl = document.getElementById("day-term-modal-visual");
        const pillsEl = document.getElementById("day-term-modal-pills");
        const descEl = document.getElementById("day-term-modal-desc");
        const adviceEl = document.getElementById("day-term-modal-advice");
        const seoLinkEl = document.getElementById("day-term-modal-seo-link");
        const seoLabelEl = document.getElementById("day-term-modal-seo-label");

        if (visualEl) {
            visualEl.classList.remove("is-zodiac-filtered");
            delete visualEl.dataset.dirCode;
            delete visualEl.dataset.termAnim;
            delete visualEl.dataset.lucdieuSlug;
            delete visualEl.dataset.modalKind;
        }

        if (colType === "direction" && currentDayContext) {
            const deityCode = extraKey || "hy";
            const deity = DIRECTION_DEITIES[deityCode] || DIRECTION_DEITIES.hy;
            const dirVal = currentDayContext.directions[deityCode] || "Đông Nam";

            if (catEl) catEl.textContent = "Hướng Xuất Hành Theo Thiên Can";
            if (titleEl) titleEl.textContent = `${deity.name} • Hướng ${dirVal}`;
            if (visualEl) {
                visualEl.classList.add("is-zodiac-filtered");
                visualEl.dataset.dirCode = deityCode;
                visualEl.innerHTML = `
                    <img src="${deity.icon}" alt="" />
                    <strong>Hướng ${escapeHtml(dirVal)}</strong>
                `;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(deity.status)}</span>
                    <span class="day-term-modal__pill">Ngày: ${escapeHtml(currentDayContext.dayCanChi)}</span>
                    <span class="day-term-modal__pill">Phương vị: ${escapeHtml(dirVal)}</span>
                `;
            }
            if (descEl) descEl.textContent = deity.desc;
            if (adviceEl) {
                adviceEl.textContent = `${deity.advice} (Trong ngày ${currentDayContext.dayCanChi} - ${currentDayContext.dayNapAm}, hướng ${deity.name} nằm tại phương ${dirVal}).`;
            }
            if (seoLabelEl) seoLabelEl.textContent = "Tra cứu Hướng Xuất Hành & Cát Thần";
        } else if (colType === "solarterm" && currentDayContext) {
            const term = currentDayContext.termRange;
            const curY = viewingDate.getFullYear();

            if (window.SolarTermsShared?.openTermModal) {
                window.SolarTermsShared.openTermModal(term, {
                    year: curY,
                    startDate: term.start,
                    endDate: term.end,
                    category: "Nhị Thập Tứ Tiết Khí",
                    ctaLabel: `Xem bảng 24 Tiết Khí năm ${curY}`,
                    ctaHref: `./year.html?year=${curY}#year-terms-section`,
                });
                return;
            }
        } else {
            const rowData = currentDayHoursData[hourIdx];
            if (!rowData) return;

            const daoImgPath = rowData.isHoangDao
                ? "./assets/icons/fengshui/hoang-dao.svg"
                : "./assets/icons/fengshui/hac-dao.svg";

            if (colType === "time") {
                if (catEl) catEl.textContent = "Canh Giờ Âm Lịch";
                if (titleEl) titleEl.textContent = `Giờ ${rowData.hCanChi} (${rowData.h.range})`;
                if (visualEl) {
                    visualEl.classList.add("is-zodiac-filtered");
                    visualEl.dataset.modalKind = "time";
                    visualEl.innerHTML = `
                        <img src="./assets/icons/zodiac/${rowData.h.icon}" alt="" />
                        <strong>${escapeHtml(rowData.h.animalName)}</strong>
                    `;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">
                            <img src="${daoImgPath}" alt="" />
                            <span>Sao ${escapeHtml(rowData.hourStar.name)} • ${rowData.isHoangDao ? "Hoàng Đạo" : "Hắc Đạo"}</span>
                        </span>
                        <span class="day-term-modal__pill">Hợp tuổi: ${escapeHtml(rowData.branchRel.good)}</span>
                        <span class="day-term-modal__pill">Xung tuổi: ${escapeHtml(rowData.branchRel.clash)}</span>
                    `;
                }
                if (descEl) {
                    descEl.textContent = `Canh giờ ${rowData.hCanChi} (${rowData.h.range}) ứng với sao ${rowData.hourStar.name} (${rowData.isHoangDao ? "Hoàng Đạo" : "Hắc Đạo"}). ${rowData.hourStar.note}`;
                }
                if (adviceEl) {
                    adviceEl.textContent = `${rowData.h.baguaAdvice} • Hợp tuổi: ${rowData.branchRel.good}; riêng tuổi ${rowData.branchRel.clash} (Lục Xung) nên thận trọng việc đại sự. ${rowData.harmonyObj.note}`;
                }
                if (seoLabelEl) seoLabelEl.textContent = "Xem trên Đồng hồ 12 Canh Giờ";
            } else if (colType === "napam") {
                if (catEl) catEl.textContent = "Nạp Âm Lục Thập Hoa Giáp";
                if (titleEl) titleEl.textContent = rowData.hNapAm;
                if (visualEl) {
                    visualEl.dataset.modalKind = "napam";
                    visualEl.innerHTML = `
                        <img src="./assets/icons/${rowData.elemIcon}" alt="" />
                        <strong>${escapeHtml(rowData.elemShort)}</strong>
                    `;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(rowData.elemShort)}</span>
                        <span class="day-term-modal__pill">Hợp mệnh: ${escapeHtml(rowData.harmonyObj.good)}</span>
                        <span class="day-term-modal__pill">Kỵ mệnh: ${escapeHtml(rowData.harmonyObj.bad)}</span>
                    `;
                }
                if (descEl) descEl.textContent = rowData.napAmObj.meaning;
                if (adviceEl) {
                    adviceEl.textContent = `Giờ ${rowData.hCanChi} mang nạp âm ${rowData.hNapAm} (${rowData.elemShort}). ${rowData.harmonyObj.note}`;
                }
                if (seoLabelEl) seoLabelEl.textContent = `Tìm hiểu chuyên sâu về ${rowData.hNapAm}`;
            } else if (colType === "lucdieu") {
                if (catEl) catEl.textContent = "Khổng Minh Lục Diệu";
                if (titleEl) titleEl.textContent = `Sao ${rowData.starObj.name} • Giờ ${rowData.hCanChi}`;
                if (visualEl) {
                    visualEl.classList.add("is-zodiac-filtered");
                    visualEl.dataset.lucdieuSlug = rowData.starObj.slug;
                    visualEl.innerHTML = `
                        <img src="${rowData.starObj.icon}" alt="" />
                        <strong>Giờ ${escapeHtml(rowData.h.chi)} (${escapeHtml(rowData.h.short.replace("-", "–"))}h)</strong>
                    `;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">${rowData.starObj.isGood ? "Cát Tinh (Tốt)" : "Hung Tinh (Xấu)"}</span>
                        <span class="day-term-modal__pill">Hợp mệnh: ${escapeHtml(rowData.harmonyObj.good)}</span>
                        <span class="day-term-modal__pill">Lưu ý mệnh: ${escapeHtml(rowData.harmonyObj.bad)}</span>
                    `;
                }
                if (descEl) descEl.textContent = rowData.starObj.desc;
                if (adviceEl) {
                    adviceEl.textContent = `${rowData.starObj.advice} • Ngũ hành giờ thuộc ${rowData.elemShort}: Rất tốt cho người mệnh ${rowData.harmonyObj.good}, người mệnh ${rowData.harmonyObj.bad} nên lưu ý.`;
                }
                if (seoLabelEl) seoLabelEl.textContent = "Tra cứu thuật Khổng Minh Lục Diệu";
            } else if (colType === "wuxing") {
                if (catEl) catEl.textContent = "Bát Tự Ngũ Hành Tứ Trụ";
                if (titleEl) titleEl.textContent = `Ngũ Hành Giờ ${rowData.hCanChi}`;
                if (visualEl) {
                    visualEl.innerHTML = buildWuXingSvgHtml(
                        rowData.activeElementsForHour,
                        rowData.hourElementKey,
                        true,
                    );
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">Hội tụ (Sáng): ${escapeHtml(rowData.activeNames)}</span>
                        <span class="day-term-modal__pill">Đang khuyết (Chìm): ${escapeHtml(rowData.missingNames)}</span>
                    `;
                }
                if (descEl) {
                    descEl.textContent = `Tứ Trụ tại thời điểm này gồm: Năm ${rowData.yearCanChi} • Tháng ${rowData.monthCanChi} • Ngày ${rowData.dayCanChi} • Giờ ${rowData.hCanChi}. Các đỉnh sáng trên biểu đồ là các hành xuất hiện trong Thiên Can của 4 trụ.`;
                }
                if (adviceEl) {
                    adviceEl.textContent =
                        rowData.missingNames === "Không khuyết"
                            ? "Khung giờ này hội tụ đầy đủ Ngũ Hành cân bằng, rất tốt cho các hoạt động tổng hợp."
                            : `Khung giờ này đang khuyết hành ${rowData.missingNames}. Người có Dụng Thần hoặc bản mệnh hợp với ${rowData.harmonyObj.good} sẽ rất vượng khí khi hành sự vào giờ này.`;
                }
                if (seoLabelEl) seoLabelEl.textContent = "Lập Lá Số Bát Tự Chuyên Sâu";
            } else {
                if (catEl) catEl.textContent = "Phương Vị Bát Quái & Linh Vật";
                if (titleEl) titleEl.textContent = `Quẻ ${rowData.baguaName} • Hướng ${rowData.baguaDir}`;
                if (visualEl) {
                    visualEl.classList.add("is-zodiac-filtered");
                    visualEl.dataset.modalKind = "bagua";
                    visualEl.innerHTML = `
                        <img src="./assets/icons/zodiac/${rowData.h.icon}" alt="" />
                        <strong>${escapeHtml(rowData.h.animalName)}</strong>
                    `;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">Quẻ ${escapeHtml(rowData.baguaName)}</span>
                        <span class="day-term-modal__pill">Phương vị: ${escapeHtml(rowData.baguaDir)}</span>
                        <span class="day-term-modal__pill">Hợp mệnh: ${escapeHtml(rowData.harmonyObj.good)}</span>
                    `;
                }
                if (descEl) descEl.textContent = rowData.h.baguaDesc;
                if (adviceEl) adviceEl.textContent = `${rowData.h.baguaAdvice} (${rowData.harmonyObj.note})`;
                if (seoLabelEl) seoLabelEl.textContent = "Tra cứu Bát Quái & 12 Linh Vật";
            }
        }

        if (seoLinkEl) seoLinkEl.href = seoHref || "./utilities.html";
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("day-term-modal-close")?.focus();
    };

    // ==================== 5. MẶT TRỜI 4 MIỀN & LỊCH SỬ TRONG NGÀY ====================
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

    const setCoverImageWithFallback = (imgEl, itemOrMonth, imageSlug, altText) => {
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

        const candidates =
            itemOrMonth && typeof itemOrMonth === "object"
                ? window.HistoryEngine?.buildCoverCandidates(itemOrMonth) || []
                : window.HistoryEngine?.buildCoverCandidates(itemOrMonth, imageSlug) || [];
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
        const quoteTextEl = document.getElementById("detail-quote-text");
        const quoteAuthorEl = document.getElementById("detail-quote-author");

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
            if (quoteAuthorEl) quoteAuthorEl.textContent = "- Chủ tịch Hồ Chí Minh -";
            return;
        }

        displayedHistoryItemKey = item.itemKey || "";
        const occasionText = item.hien_thi_nhan_dip || item.ten || `Sự kiện lịch sử ngày ${paddedDay}/${paddedMonth}`;
        const detailHref = window.HistoryEngine
            ? window.HistoryEngine.buildDetailUrl(item, monthNum, solarDay)
            : `./detail.html?day=${paddedDay}&month=${paddedMonth}`;

        setCoverImageWithFallback(imgEl, item, item.coverPath || item.image_slug || item.slug, occasionText);
        animateCaptionText(captionTextEl, occasionText);

        if (mediaLinkEl) mediaLinkEl.href = detailHref;
        if (captionLinkEl) captionLinkEl.href = detailHref;
        if (quoteTextEl) {
            const raw = (item.quote || item.danh_ngon || "").trim();
            quoteTextEl.textContent = raw
                ? raw.startsWith('"') || raw.startsWith("“")
                    ? raw
                    : `“${raw}”`
                : `“${occasionText}”`;
        }
        if (quoteAuthorEl) {
            quoteAuthorEl.textContent = `- ${item.ten || item.tac_gia || "Lịch sử Việt Nam"} -`;
        }
    };

    const updateHistoryForDay = async (solarDay, monthNum, { silentRefresh = false } = {}) => {
        if (!window.HistoryEngine) return;
        const reqId = ++historyRequestToken;

        if (!historyHydrationBound) {
            historyHydrationBound = true;
            window.HistoryEngine.onAllMonthsHydrated(() => {
                updateHistoryForDay(viewingDate.getDate(), viewingDate.getMonth() + 1, { silentRefresh: true });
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

        renderHistoryItemToBloc(activeDayVnEvents[0] || activeDayIntlEvents[0] || null, monthNum, solarDay);
    };

    const applyHourRowsFilter = () => {
        document.querySelectorAll(".day-hour-row").forEach((row) => {
            const fortune = row.dataset.hourFortune || "normal";
            const isDimmed = activeHourFilter !== "all" && activeHourFilter !== fortune;
            row.classList.toggle("is-dimmed", isDimmed);
        });
    };

    // ==================== 6. RENDER 6 CHIP GIỜ HOÀNG ĐẠO / HẮC ĐẠO (ĐỒNG BỘ index.html) ====================
    const renderDayHourChips = () => {
        const goodContainer = document.getElementById("detail-good-hours");
        const badContainer = document.getElementById("detail-bad-hours");
        if (!goodContainer || !badContainer || !currentDayHoursData.length) return;

        const buildChipHtml = (rowData) => {
            const { h, hIdx, hCanChi, hNapAm, starObj, hourStar, branchRel, isHoangDao } = rowData;
            const daoLabel = isHoangDao ? "Hoàng Đạo" : "Hắc Đạo";
            const chipMod = isHoangDao ? "good" : "bad";
            const shortTime = `${h.chi} (${h.short.replace("-", "–")})`;

            const adviceLine = isHoangDao
                ? `Cát chung theo ngày (${hourStar.note}) Riêng tuổi ${branchRel.clash} (Lục Xung) nên thận trọng việc đại sự.`
                : `Hung chung theo ngày (${hourStar.note}) Tuổi hợp (${branchRel.good}) vẫn có thể xử lý việc thường ngày nhẹ nhàng.`;

            return `
                <a
                    href="./clock.html?branch=${h.key}"
                    class="fengshui-hours__chip fengshui-hours__chip--${chipMod} has-bento-tooltip"
                    data-col-modal="time"
                    data-hour-idx="${hIdx}"
                    aria-label="Giờ ${escapeHtml(hCanChi)} (${escapeHtml(h.range)}), ${daoLabel} sao ${escapeHtml(hourStar.name)}, hợp tuổi ${escapeHtml(branchRel.good)}, xung tuổi ${escapeHtml(branchRel.clash)}"
                >
                    <span>${escapeHtml(shortTime)}</span>
                    <span class="bento-tooltip" role="tooltip">
                        <strong class="bento-tooltip__title">
                            ✦ Giờ ${escapeHtml(hCanChi)} (${escapeHtml(h.range)})
                        </strong>
                        <span class="bento-tooltip__meta">
                            <b>Sao ${escapeHtml(hourStar.name)}</b> (${daoLabel}) • ${escapeHtml(hNapAm)} • Cung ${escapeHtml(starObj.name)}
                        </span>
                        <span class="bento-tooltip__desc">${escapeHtml(adviceLine)}</span>
                        <span class="bento-tooltip__ages">
                            <span class="bento-tooltip__age bento-tooltip__age--good">Hợp tuổi: <b>${escapeHtml(branchRel.good)}</b></span>
                            <span class="bento-tooltip__age bento-tooltip__age--bad">Xung tuổi: <b>${escapeHtml(branchRel.clash)}</b></span>
                        </span>
                        <span class="bento-tooltip__tag">Bấm xem luận giải canh giờ này &#8594;</span>
                    </span>
                </a>
            `;
        };

        const goodRows = currentDayHoursData.filter((r) => r.isHoangDao);
        const badRows = currentDayHoursData.filter((r) => !r.isHoangDao);

        goodContainer.innerHTML = goodRows.map(buildChipHtml).join("");
        badContainer.innerHTML = badRows.map(buildChipHtml).join("");
    };

    // ==================== 7. RENDER TOÀN TRANG CHI TIẾT NGÀY ====================
    const renderDayPage = (dateObj, { syncUrl = false, clearUrl = false } = {}) => {
        if (!window.LunarEngine) return;

        viewingDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
        if (clearUrl) syncDateToUrl(viewingDate, { clear: true });
        else if (syncUrl) syncDateToUrl(viewingDate);

        const sDay = viewingDate.getDate();
        const sMonth = viewingDate.getMonth() + 1;
        const sYear = viewingDate.getFullYear();
        const isoDateStr = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;

        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        const holidayNames = getHolidayNamesForDate(sDay, sMonth, sYear, info);

        const yearStemIdx = (info.lunarYear + 6) % 10;
        const monthStemIdx = (yearStemIdx * 2 + info.lunarMonth + 1) % 10;
        const dayStemIdx = (info.jd + 9) % 10;
        const ratHourStemIdx = ((dayStemIdx % 5) * 2) % 10;
        const thanhLongStart = ((info.dayChiIdx % 6) * 2 + 8) % 12;

        setText("day-toolbar-heading", fullViDateFormatter.format(viewingDate));

        // 1. CỘT TRÁI — TỜ LỊCH BLOC
        setText("detail-solar-year", String(sYear));
        setText("detail-solar-month-vn", info.solarMonthVnLabel);
        setText("detail-solar-month-en", info.solarMonthEnLabel);
        setText("detail-solar-day", String(sDay));
        setText("detail-lunar-year", `NĂM ${info.yearCanChi.toUpperCase()}`);
        setText("detail-weekday", info.bilingualWeekday);

        const statusEl = document.getElementById("detail-day-status");
        if (statusEl) {
            if (holidayNames.length > 0) {
                const extra = holidayNames.length - 1;
                statusEl.textContent = extra > 0 ? `${holidayNames[0]} (+${extra})` : holidayNames[0];
                statusEl.title = holidayNames.join(" • ");
            } else if (info.badgeText) {
                statusEl.textContent = `Ngày ${info.badgeText}`;
                statusEl.title = `Ngày ${info.badgeText}`;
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

        // Trực & Nhị Thập Bát Tú (tính động theo Julian Day)
        setText("detail-truc-title", info.trucObj.name);
        setText("detail-truc-desc", info.trucObj.desc);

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
            const hourStarIdx = (hIdx - thanhLongStart + 12) % 12;
            const hourStar = HOUR_STARS_12[hourStarIdx] || HOUR_STARS_12[0];
            const branchRel = HOUR_BRANCH_RELATIONS[hIdx] || HOUR_BRANCH_RELATIONS[0];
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
                hourStar,
                branchRel,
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

        // Render 6 chip Giờ Hoàng Đạo & 6 chip Giờ Hắc Đạo đồng bộ với index.html
        renderDayHourChips();

        // 3. CỘT PHẢI — KHỐI 1: HƯỚNG XUẤT HÀNH (Gắn data-dir-code để chạy animation 3 vị thần)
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
                            data-dir-code="${code}"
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
                                <span class="day-dir-box__label">${escapeHtml(d.name)} (${code === "hac" ? "Xấu" : "Tốt"})</span>
                            </div>

                            <div class="day-dir-box__body">
                                <strong class="day-dir-box__value">${escapeHtml(dirVal)}</strong>
                                <span class="day-dir-box__sub">${escapeHtml(d.sub)}</span>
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

        // 4. CỘT PHẢI — KHỐI 2: THÔNG TIN TIẾT KHÍ
        setText("day-term-summary-sub", `Tiết ${termRange.name} (${termRange.season}) — ${termRange.meaning}`);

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
                                <span class="day-solarterm-box__label">${escapeHtml(b.label)}</span>
                            </div>

                            <div class="day-solarterm-box__body">
                                <strong class="day-solarterm-box__val">${escapeHtml(b.val)}</strong>
                                <span class="day-solarterm-box__sub">${escapeHtml(b.sub)}</span>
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

        // 5. CỘT PHẢI — KHỐI 3: KHỔNG MINH LỤC DIỆU
        setText("day-lucdieu-day-badge", dayLucDieuObj.name);
        setText("day-lucdieu-summary", `Ngày ${dayLucDieuObj.name} — ${dayLucDieuObj.desc}`);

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
                                <strong class="day-lucdieu-cell__name">${escapeHtml(starObj.name)}</strong>
                                <img src="${starObj.icon}" alt="" aria-hidden="true" class="day-lucdieu-cell__icon" />
                            </div>

                            <span class="day-lucdieu-cell__time">Giờ ${escapeHtml(h.chi)} (${escapeHtml(h.short.replace("-", "–"))}h)</span>

                            <span class="day-lucdieu-cell__harmony">
                                Hợp: <strong>${escapeHtml(harmonyObj.good)}</strong>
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
        setText("day-sun-date-label", `${pad(sDay)}/${pad(sMonth)}/${sYear}`);
        setText("day-sun-length-label", sunInfo.dayLengthLabel);

        const sunRowsEl = document.getElementById("day-sun-rows");
        if (sunRowsEl) {
            sunRowsEl.innerHTML = sunInfo.rows
                .map(
                    (r) => `
                        <div class="day-sun-table__row" role="row">
                            <span class="day-sun-table__region" role="cell">${escapeHtml(r.region)}</span>
                            <span class="day-sun-table__place" role="cell">${escapeHtml(r.place)}</span>
                            <span class="day-sun-table__time" role="cell">
                                <img
                                    src="./assets/icons/weather/sun-rise.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-sun-table__time-icon"
                                />
                                <span>${escapeHtml(r.riseStr)}</span>
                            </span>
                            <span class="day-sun-table__time" role="cell">
                                <img
                                    src="./assets/icons/weather/sun-set.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="day-sun-table__time-icon"
                                />
                                <span>${escapeHtml(r.setStr)}</span>
                            </span>
                        </div>
                    `,
                )
                .join("");
        }

        // 7. TẦNG DƯỚI: 12 CANH GIỜ FULL-WIDTH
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
                        hourStar,
                        branchRel,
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
                                <strong>${escapeHtml(hCanChi)}</strong>
                                <span>${escapeHtml(h.range)}</span>
                                ${buildBentoTooltipHtml(
                                    `Giờ ${hCanChi} (${h.range})`,
                                    `Sao ${hourStar.name} (${isHoangDao ? "Hoàng Đạo" : "Hắc Đạo"}). Hợp tuổi ${branchRel.good}, xung tuổi ${branchRel.clash}.`,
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
                                    <strong>${escapeHtml(hNapAm)}</strong>
                                    <small>${escapeHtml(elemShort)} • Hợp: ${escapeHtml(harmonyObj.good)}</small>
                                </span>
                                ${buildBentoTooltipHtml(
                                    hNapAm,
                                    `${napAmObj.meaning} Rất tốt cho người mệnh ${harmonyObj.good}.`,
                                    "✦ Bấm để mở thẻ giải nghĩa Nạp Âm",
                                )}
                            </a>

                            <!-- CỘT 3: KHỔNG MINH LỤC DIỆU & HOÀNG/HẮC ĐẠO -->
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
                                    <span>${escapeHtml(starObj.name)}</span>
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
                                    <strong>Quẻ ${escapeHtml(baguaName)}</strong>
                                    <small>Hướng ${escapeHtml(baguaDir)}</small>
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

    // ==================== 8. KHỞI TẠO & GẮN SỰ KIỆN ====================
    const initDayCalendarPage = async () => {
        const prevBtn = document.getElementById("day-prev-btn");
        const nextBtn = document.getElementById("day-next-btn");
        const todayBtn = document.getElementById("day-today-btn");
        const sameDayBtn = document.getElementById("btn-same-day-events");
        const intlBtn = document.getElementById("btn-intl-events");
        const shareBtn = document.getElementById("day-share-btn");
        const shareToast = document.getElementById("day-share-toast");
        const mainDayContainer = document.getElementById("main");

        if (prevBtn) {
            prevBtn.onclick = () => {
                const prev = new Date(viewingDate);
                prev.setDate(prev.getDate() - 1);
                renderDayPage(prev, { syncUrl: true });
            };
        }

        if (nextBtn) {
            nextBtn.onclick = () => {
                const next = new Date(viewingDate);
                next.setDate(next.getDate() + 1);
                renderDayPage(next, { syncUrl: true });
            };
        }

        if (todayBtn) {
            todayBtn.onclick = () => renderDayPage(new Date(), { clearUrl: true });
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

                const wasActive = intlBtn.classList.contains("is-active");
                if (wasActive && activeDayIntlEvents.length > 1) {
                    currentIntlEventIndex = (currentIntlEventIndex + 1) % activeDayIntlEvents.length;
                }
                intlBtn.classList.add("is-active");
                sameDayBtn?.classList.remove("is-active");
                renderHistoryItemToBloc(
                    activeDayIntlEvents[currentIntlEventIndex],
                    viewingDate.getMonth() + 1,
                    viewingDate.getDate(),
                );
            };
        }

        if (shareBtn) {
            let shareResetTimer = null;
            shareBtn.setAttribute("aria-haspopup", "dialog");
            shareBtn.onclick = async () => {
                const y = viewingDate.getFullYear();
                const m = pad(viewingDate.getMonth() + 1);
                const d = pad(viewingDate.getDate());
                const shareUrl = `${window.location.origin}${window.location.pathname}?date=${y}-${m}-${d}`;
                const title = `Lịch Ngày ${d}/${m}/${y}`;
                const lunarDay = document.getElementById("detail-lunar-day")?.textContent?.trim() || "";
                const lunarMonth = document.getElementById("detail-lunar-month")?.textContent?.trim() || "";
                const canChiDay = document.getElementById("detail-canchi-day")?.textContent?.trim() || "";
                const dayStatus = document.getElementById("detail-day-status")?.textContent?.trim() || "";
                const metaParts = [lunarDay && lunarMonth ? `ÂL ${lunarDay} ${lunarMonth}` : "", canChiDay, dayStatus]
                    .filter(Boolean)
                    .join(" • ");

                if (typeof window.BentoUI?.openShareModal === "function") {
                    window.BentoUI.openShareModal({
                        badge: `Lịch Ngày • ${d}/${m}`,
                        title,
                        text: metaParts ? `${title} (${metaParts})` : title,
                        url: shareUrl,
                    });
                    return;
                }

                // Fallback khi BentoUI chưa sẵn sàng: dùng .ui-ico thay cho SVG inline
                const copied = await copyTextSafe(shareUrl);
                shareBtn.classList.add("is-copied");
                shareBtn.innerHTML = '<i class="ui-ico ui-ico--check" aria-hidden="true"></i>';
                shareBtn.title = copied
                    ? `Đã sao chép link ngày ${d}/${m}/${y}!`
                    : "Không thể tự sao chép trên trình duyệt này";

                if (shareToast) {
                    shareToast.textContent = copied
                        ? `✓ Đã sao chép link ${d}/${m}/${y}`
                        : "Hãy sao chép trên thanh địa chỉ";
                    shareToast.hidden = false;
                }

                clearTimeout(shareResetTimer);
                shareResetTimer = setTimeout(() => {
                    shareBtn.classList.remove("is-copied");
                    shareBtn.innerHTML = '<i class="ui-ico ui-ico--share" aria-hidden="true"></i>';
                    shareBtn.title = "Chia sẻ ngày này";
                    if (shareToast) shareToast.hidden = true;
                }, 2200);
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

        const HOUR_FILTER_KEYS = ["all", "good", "bad"];
        const hourFilterContainer = document.getElementById("day-hour-filter");

        const syncHourFilterUI = (filterKey) => {
            const safeKey = HOUR_FILTER_KEYS.includes(filterKey) ? filterKey : "all";
            activeHourFilter = safeKey;
            const activeIdx = HOUR_FILTER_KEYS.indexOf(safeKey);
            if (!hourFilterContainer) return;

            if (window.BentoPicker?.syncSegmented) {
                window.BentoPicker.syncSegmented(hourFilterContainer, activeIdx);
                return;
            }

            hourFilterContainer.style.setProperty("--seg-count", String(HOUR_FILTER_KEYS.length));
            hourFilterContainer.style.setProperty("--seg-index", String(activeIdx));
            hourFilterContainer.querySelectorAll("[data-day-hour-filter]").forEach((btn, idx) => {
                const isMatch = idx === activeIdx;
                btn.classList.toggle("is-active", isMatch);
                btn.setAttribute("aria-selected", String(isMatch));
            });
        };

        hourFilterContainer?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-day-hour-filter]");
            if (!btn) return;
            syncHourFilterUI(btn.dataset.dayHourFilter || "all");
            applyHourRowsFilter();
        });

        syncHourFilterUI(activeHourFilter);

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                renderDayPage(new Date(e.detail.year, e.detail.month - 1, e.detail.day), { syncUrl: true });
            }
        });

        await loadHolidaysData();

        const urlDate = parseDateFromUrl();
        if (urlDate) {
            renderDayPage(urlDate);
        } else {
            renderDayPage(new Date());
        }
    };

    document.addEventListener("DOMContentLoaded", initDayCalendarPage);
})();
