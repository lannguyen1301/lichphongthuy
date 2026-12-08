// assets/js/year-calendar.js
// Chuyên trách Trang Lịch Năm (year.html):
// - Đồng bộ chọn năm 1900–2100 kèm ô tìm kiếm, đồng bộ URL (?year=YYYY) & converter-jump-to-date
// - Tầng 1: Hero Tổng Quan Vận Niên (Can Chi, Nạp Âm, Linh vật, Mùng 1 Tết, Nhuận, Thống kê & Cá nhân hóa Profile)
// - Tầng 2: Bộ lọc Spotlight 12 tháng (Lễ & Tết, Mùng 1 & Rằm, Hoàng/Hắc Đạo, 24 Tiết khí, Nghỉ lễ dài) + Đổi 4 cột / 4 Quý
// - Tầng 3: Lưới 12 Tháng sạch (không ô số xám thừa), dòng tháng Âm lịch, tooltip hover & click sang day.html / index.html
// - Tầng 4: Danh sách Lễ – Tết + Đếm ngược (bấm cuộn & nháy sáng trên lưới) + Bảng 24 Tiết Khí 4 mùa mở Modal giải nghĩa
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const WEEKDAY_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const WEEKDAY_VN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const CHI_NAMES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const ELEMENT_VN = {
        metal: "Kim",
        wood: "Mộc",
        water: "Thủy",
        fire: "Hỏa",
        earth: "Thổ",
    };

    const ELEMENT_GENERATES = {
        wood: "fire",
        fire: "earth",
        earth: "metal",
        metal: "water",
        water: "wood",
    };

    const ELEMENT_CONQUERS = {
        wood: "earth",
        earth: "water",
        water: "fire",
        fire: "metal",
        metal: "wood",
    };

    const LUC_HOP_MAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

    // Quy tắc Tam Tai theo Tam Hợp Địa Chi (0=Tý..11=Hợi)
    const getTamTaiYears = (birthChiIdx) => {
        if ([8, 0, 4].includes(birthChiIdx)) return [2, 3, 4]; // Thân-Tý-Thìn -> Dần-Mão-Thìn
        if ([2, 6, 10].includes(birthChiIdx)) return [8, 9, 10]; // Dần-Ngọ-Tuất -> Thân-Dậu-Tuất
        if ([5, 9, 1].includes(birthChiIdx)) return [11, 0, 1]; // Tỵ-Dậu-Sửu -> Hợi-Tý-Sửu
        return [5, 6, 7]; // Hợi-Mão-Mùi -> Tỵ-Ngọ-Mùi
    };

    const SOLAR_TERMS_24 = [
        {
            name: "Lập Xuân",
            seasonKey: "spring",
            icon: "term-spring.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            advice: "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
        },
        {
            name: "Vũ Thủy",
            seasonKey: "spring",
            icon: "term-rain.svg",
            animGroup: "rain",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Mưa xuân — Hơi ẩm tăng dần, những cơn mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            advice: "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
        },
        {
            name: "Kinh Trập",
            seasonKey: "spring",
            icon: "term-thunder.svg",
            animGroup: "thunder",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            advice: "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
        },
        {
            name: "Xuân Phân",
            seasonKey: "spring",
            icon: "term-spring-equinox.svg",
            animGroup: "snow",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa, tiết trời ôn ấm.",
            advice: "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
        },
        {
            name: "Thanh Minh",
            seasonKey: "spring",
            icon: "term-spring-clear.svg",
            animGroup: "sprout",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Trời trong sáng — Khí trời quang đãng, gắn liền với truyền thống tảo mộ, hướng về cội nguồn.",
            advice: "Hợp đi tảo mộ, tri ân tổ tiên, du xuân ngoài trời và khởi sự việc thiện lành.",
        },
        {
            name: "Cốc Vũ",
            seasonKey: "spring",
            icon: "term-grain-rain.svg",
            animGroup: "rain",
            season: "Cuối Xuân • Hành Mộc",
            meaning: "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu và cây trồng phát triển vượt bậc.",
            advice: "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
        },

        {
            name: "Lập Hạ",
            seasonKey: "summer",
            icon: "term-summer-sun.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Bắt đầu mùa hạ — Nắng vàng rực rỡ, nhiệt độ tăng cao, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            advice: "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
        },
        {
            name: "Tiểu Mãn",
            seasonKey: "summer",
            icon: "term-grain.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy, báo hiệu mùa màng sắp thu hoạch.",
            advice: "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
        },
        {
            name: "Mang Chủng",
            seasonKey: "summer",
            icon: "term-grain-ear.svg",
            animGroup: "sprout",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            advice: "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
        },
        {
            name: "Hạ Chí",
            seasonKey: "summer",
            icon: "term-summer-solstice.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            advice: "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
        },
        {
            name: "Tiểu Thử",
            seasonKey: "summer",
            icon: "term-summer-minor-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm theo những cơn mưa dông mùa hạ.",
            advice: "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
        },
        {
            name: "Đại Thử",
            seasonKey: "summer",
            icon: "term-summer-major-heat.svg",
            animGroup: "sun",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, năng lượng Hỏa vượng.",
            advice: "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
        },

        {
            name: "Lập Thu",
            seasonKey: "autumn",
            icon: "term-autumn-wind.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            advice: "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
        },
        {
            name: "Xử Thử",
            seasonKey: "autumn",
            icon: "term-autumn-cool.svg",
            animGroup: "wind",
            season: "Mùa Thu • Hành Kim",
            meaning: "Dứt nắng nóng (Mưa ngâu) — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            advice: "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
        },
        {
            name: "Bạch Lộ",
            seasonKey: "autumn",
            icon: "term-dew.svg",
            animGroup: "rain",
            season: "Mùa Thu • Hành Kim",
            meaning: "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành những giọt sương trắng trên lá.",
            advice: "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
        },
        {
            name: "Thu Phân",
            seasonKey: "autumn",
            icon: "term-autumn-day-night.svg",
            animGroup: "snow",
            season: "Mùa Thu • Hành Kim",
            meaning: "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo nhất trong năm.",
            advice: "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
        },
        {
            name: "Hàn Lộ",
            seasonKey: "autumn",
            icon: "term-cold-dew.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày và lạnh buốt trên cây cỏ.",
            advice: "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
        },
        {
            name: "Sương Giáng",
            seasonKey: "autumn",
            icon: "term-frost.svg",
            animGroup: "rain",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi bước sang mùa đông.",
            advice: "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
        },

        {
            name: "Lập Đông",
            seasonKey: "winter",
            icon: "term-winter-snow.svg",
            animGroup: "wind",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            advice: "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
        },
        {
            name: "Tiểu Tuyết",
            seasonKey: "winter",
            icon: "term-winter-minor-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            advice: "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
        },
        {
            name: "Đại Tuyết",
            seasonKey: "winter",
            icon: "term-winter-major-snow.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            advice: "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
        },
        {
            name: "Đông Chí",
            seasonKey: "winter",
            icon: "term-winter-solstice.svg",
            animGroup: "snow",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Giữa đông — Ngày ngắn nhất và đêm dài nhất trong năm; từ sau Đông Chí dương khí hồi sinh.",
            advice: "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
        },
        {
            name: "Tiểu Hàn",
            seasonKey: "winter",
            icon: "term-winter-minor-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            advice: "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
        },
        {
            name: "Đại Hàn",
            seasonKey: "winter",
            icon: "term-winter-major-cold.svg",
            animGroup: "sun",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Rét cực điểm — Tiết khí cuối cùng của chu kỳ năm, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            advice: "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
        },
    ];

    const SEASONS_META = [
        { key: "spring", title: "Mùa Xuân", sub: "Hành Mộc" },
        { key: "summer", title: "Mùa Hạ", sub: "Hành Hỏa" },
        { key: "autumn", title: "Mùa Thu", sub: "Hành Kim" },
        { key: "winter", title: "Mùa Đông", sub: "Hành Thủy" },
    ];

    const TERM_BY_NAME = Object.fromEntries(SOLAR_TERMS_24.map((t) => [t.name, t]));

    // Dự phòng danh sách lễ Việt Nam khi không tải được JSON
    const FALLBACK_SOLAR_HOLIDAYS = {
        "1/1": { title: "Tết Dương Lịch", isDayOff: true },
        "3/2": { title: "Ngày thành lập Đảng CSVN", isDayOff: false },
        "14/2": { title: "Lễ Tình Nhân (Valentine)", isDayOff: false },
        "8/3": { title: "Quốc tế Phụ nữ", isDayOff: false },
        "30/4": { title: "Ngày Giải phóng miền Nam", isDayOff: true },
        "1/5": { title: "Quốc tế Lao động", isDayOff: true },
        "19/5": { title: "Ngày sinh Chủ tịch Hồ Chí Minh", isDayOff: false },
        "1/6": { title: "Quốc tế Thiếu nhi", isDayOff: false },
        "27/7": { title: "Ngày Thương binh – Liệt sĩ", isDayOff: false },
        "2/9": { title: "Quốc khánh Việt Nam", isDayOff: true },
        "20/10": { title: "Ngày Phụ nữ Việt Nam", isDayOff: false },
        "20/11": { title: "Ngày Nhà giáo Việt Nam", isDayOff: false },
        "22/12": { title: "Ngày thành lập QĐND Việt Nam", isDayOff: false },
        "25/12": { title: "Lễ Giáng Sinh (Noel)", isDayOff: false },
    };

    const FALLBACK_LUNAR_HOLIDAYS = {
        "1/1": { title: "Mùng 1 Tết Nguyên Đán", isDayOff: true },
        "2/1": { title: "Mùng 2 Tết Nguyên Đán", isDayOff: true },
        "3/1": { title: "Mùng 3 Tết Nguyên Đán", isDayOff: true },
        "10/1": { title: "Ngày Vía Thần Tài", isDayOff: false },
        "15/1": { title: "Tết Nguyên Tiêu (Rằm tháng Giêng)", isDayOff: false },
        "3/3": { title: "Tết Hàn Thực", isDayOff: false },
        "10/3": { title: "Giỗ Tổ Hùng Vương", isDayOff: true },
        "15/4": { title: "Đại lễ Phật Đản", isDayOff: false },
        "5/5": { title: "Tết Đoan Ngọ", isDayOff: false },
        "15/7": { title: "Lễ Vu Lan (Rằm tháng 7)", isDayOff: false },
        "15/8": { title: "Tết Trung Thu", isDayOff: false },
        "23/12": { title: "Ông Công Ông Táo", isDayOff: false },
    };

    let activeYear = new Date().getFullYear();
    let activeSpotlight = "all";
    let activeHolidayTab = "all";
    let currentYearModel = null;
    let holidaysData = [];
    let holidaysLoaded = false;
    const yearModelCache = new Map();

    const pad = (n) => String(n).padStart(2, "0");
    const toIsoDate = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
    const isSolarLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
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

    const parseYearFromUrl = () => {
        const raw = new URLSearchParams(window.location.search).get("year");
        const num = Number(raw);
        if (Number.isInteger(num) && num >= MIN_YEAR && num <= MAX_YEAR) return num;
        return null;
    };

    const syncYearToUrl = (year, { clear = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            if (clear) url.searchParams.delete("year");
            else url.searchParams.set("year", String(year));
            window.history.replaceState({ year }, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua nếu mở trực tiếp qua file://
        }
    };

    const getUserProfileMeta = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const user = JSON.parse(raw);
            if (!user || typeof user !== "object") return null;

            const elementKey = ELEMENT_VN[user.element] ? user.element : "fire";
            let chiIdx = -1;
            let yearCanChi = "";
            if (user.birthdate && /^\d{4}-\d{2}-\d{2}$/.test(user.birthdate)) {
                const [by, bm, bd] = user.birthdate.split("-").map(Number);
                if (user.inputCalendar === "lunar") {
                    chiIdx = (((by + 8) % 12) + 12) % 12;
                    yearCanChi = `Tuổi ${CHI_NAMES[chiIdx]}`;
                } else if (window.LunarEngine?.getFullDayInfo) {
                    const bInfo = window.LunarEngine.getFullDayInfo(bd, bm, by);
                    chiIdx = bInfo.yearChiIdx;
                    yearCanChi = bInfo.yearCanChi || `Tuổi ${CHI_NAMES[chiIdx]}`;
                }
            }

            const shortName = String(user.name || "Bạn")
                .trim()
                .split(/\s+/)
                .slice(-2)
                .join(" ");

            return {
                shortName,
                elementKey,
                elementName: ELEMENT_VN[elementKey],
                chiIdx,
                chiName: chiIdx >= 0 ? CHI_NAMES[chiIdx] : "",
                yearCanChi,
            };
        } catch (err) {
            return null;
        }
    };

    const loadHolidaysData = async () => {
        if (holidaysLoaded) return holidaysData;
        const sources = ["./api/holidays/vietnam.json", "./api/holidays/buddhism.json"];
        const results = await Promise.all(
            sources.map((url) =>
                fetch(url)
                    .then((res) => (res.ok ? res.json() : []))
                    .catch(() => []),
            ),
        );
        holidaysData = results.flat().filter((item) => item && typeof item === "object");
        holidaysLoaded = true;
        return holidaysData;
    };

    // Khớp sự kiện lễ cho một ngày cụ thể (bỏ qua loại solar_term vì đã có bảng 24 Tiết khí riêng)
    const matchDayHolidays = (sYear, sMonth, sDay, weekday, dayInfo) => {
        const list = [];
        const nthOccurrence = Math.ceil(sDay / 7);

        if (holidaysData.length) {
            holidaysData.forEach((item) => {
                const type = item.calendar_type;
                if (type === "solar_term") return;

                let matched = false;
                if (type === "solar") {
                    matched = Number(item.month) === sMonth && Number(item.day) === sDay;
                } else if (type === "lunar" && !dayInfo.lunarLeap) {
                    const lastDay = dayInfo.isFullMonth ? 30 : 29;
                    if (item.rule?.type === "last_day_of_lunar_year") {
                        matched = dayInfo.lunarMonth === 12 && dayInfo.lunarDay === lastDay;
                    } else if (item.rule?.type === "last_day_of_lunar_month") {
                        matched = dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === lastDay;
                    } else {
                        matched = dayInfo.lunarMonth === Number(item.month) && dayInfo.lunarDay === Number(item.day);
                    }
                } else if (type === "nth_weekday" && item.rule) {
                    matched =
                        Number(item.month) === sMonth &&
                        weekday === Number(item.rule.weekday) &&
                        nthOccurrence === Number(item.rule.nth);
                }

                if (matched) {
                    const title = item.name?.vi || item.short_label;
                    if (title && !list.some((x) => x.title === title)) {
                        list.push({
                            title,
                            calType: type === "lunar" ? "lunar" : "solar",
                            isDayOff: Boolean(item.is_day_off),
                            isMajor: Boolean(item.is_major || item.is_day_off),
                        });
                    }
                }
            });
        } else {
            const sKey = `${sDay}/${sMonth}`;
            const lKey = `${dayInfo.lunarDay}/${dayInfo.lunarMonth}`;
            if (FALLBACK_SOLAR_HOLIDAYS[sKey]) {
                const h = FALLBACK_SOLAR_HOLIDAYS[sKey];
                list.push({ title: h.title, calType: "solar", isDayOff: h.isDayOff, isMajor: true });
            }
            if (!dayInfo.lunarLeap && FALLBACK_LUNAR_HOLIDAYS[lKey]) {
                const h = FALLBACK_LUNAR_HOLIDAYS[lKey];
                list.push({ title: h.title, calType: "lunar", isDayOff: h.isDayOff, isMajor: true });
            }
        }

        return list;
    };

    // ==================== 1. XÂY DỰNG MÔ HÌNH DỮ LIỆU TOÀN NĂM (CÓ CACHE) ====================
    const getYearModel = (year) => {
        if (yearModelCache.has(year)) return yearModelCache.get(year);

        const now = new Date();
        const todayIso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const midYearInfo = window.LunarEngine.getFullDayInfo(1, 6, year);

        // Lấy thông tin ngày 31/12 năm trước để phát hiện chuyển Tiết khí chính xác từ 1/1
        let prevTermName = window.LunarEngine.getFullDayInfo(31, 12, year - 1).solarTerm;

        const months = [];
        const allDaysFlat = [];
        const allHolidays = [];
        const termsInYear = new Map();

        let goodDayCount = 0;
        let lunarLeapMonthNum = 0;
        let tetIso = "";

        for (let m = 1; m <= 12; m++) {
            const daysInMonth = new Date(year, m, 0).getDate();
            const firstWeekdayMon0 = (new Date(year, m - 1, 1).getDay() + 6) % 7;
            const monthDays = [];
            let hasLeapInMonth = false;

            for (let d = 1; d <= daysInMonth; d++) {
                const dateObj = new Date(year, m - 1, d);
                const weekday = dateObj.getDay(); // 0=CN..6=T7
                const colMon0 = (weekday + 6) % 7;
                const iso = toIsoDate(year, m, d);
                const info = window.LunarEngine.getFullDayInfo(d, m, year);

                if (info.lunarLeap) {
                    lunarLeapMonthNum = info.lunarMonth;
                    hasLeapInMonth = true;
                }
                if (info.lunarMonth === 1 && info.lunarDay === 1 && !info.lunarLeap && !tetIso) {
                    tetIso = iso;
                }

                const fortune =
                    info.fortuneStatus === "good" ? "good" : info.fortuneStatus === "bad" ? "bad" : "normal";
                if (fortune === "good") goodDayCount += 1;

                const isTermStart = info.solarTerm !== prevTermName;
                prevTermName = info.solarTerm;

                if (isTermStart && !termsInYear.has(info.solarTerm)) {
                    termsInYear.set(info.solarTerm, {
                        name: info.solarTerm,
                        iso,
                        dateStr: `${pad(d)}/${pad(m)}`,
                        fullDateStr: `${pad(d)}/${pad(m)}/${year}`,
                        meta: TERM_BY_NAME[info.solarTerm] || SOLAR_TERMS_24[0],
                    });
                }

                const dayHolidays = matchDayHolidays(year, m, d, weekday, info);
                const isLunarKey = info.lunarDay === 1 || info.lunarDay === 15;
                const isDayOff = dayHolidays.some((h) => h.isDayOff);

                const dayRec = {
                    year,
                    month: m,
                    day: d,
                    iso,
                    dateObj,
                    weekday,
                    colMon0,
                    isToday: iso === todayIso,
                    isSunday: weekday === 0,
                    isSaturday: weekday === 6,
                    lunarDay: info.lunarDay,
                    lunarMonth: info.lunarMonth,
                    lunarLeap: info.lunarLeap,
                    lunarShort: `${info.lunarDay}/${info.lunarMonth}${info.lunarLeap ? "N" : ""}`,
                    dayCanChi: info.dayCanChi,
                    dayNapAm: info.dayNapAm,
                    trucName: info.trucObj.name,
                    solarTerm: info.solarTerm,
                    fortune,
                    isLunarKey,
                    isTermStart,
                    holidays: dayHolidays,
                    isHoliday: dayHolidays.length > 0,
                    isDayOff,
                    isLongWeekend: false,
                };

                dayHolidays.forEach((h) => {
                    allHolidays.push({
                        iso,
                        dateObj,
                        dateStr: `${pad(d)}/${pad(m)}`,
                        weekdayShort: WEEKDAY_SHORT[weekday],
                        lunarShort: dayRec.lunarShort,
                        title: h.title,
                        calType: h.calType,
                        isDayOff: h.isDayOff,
                    });
                });

                monthDays.push(dayRec);
                allDaysFlat.push(dayRec);
            }

            const firstLunarM = monthDays[0].lunarMonth;
            const lastLunarM = monthDays[monthDays.length - 1].lunarMonth;
            const fmtLunarM = (lm) => (lm === 1 ? "Giêng" : lm === 12 ? "Chạp" : String(lm));
            const lunarRangeLabel =
                firstLunarM === lastLunarM
                    ? `Tháng ${fmtLunarM(firstLunarM)} ÂL`
                    : `Tháng ${fmtLunarM(firstLunarM)} – ${fmtLunarM(lastLunarM)} ÂL`;

            months.push({
                month: m,
                quarter: Math.ceil(m / 3),
                firstWeekdayMon0,
                daysInMonth,
                lunarRangeLabel,
                hasLeapInMonth,
                isCurrentMonth: year === now.getFullYear() && m === now.getMonth() + 1,
                days: monthDays,
            });
        }

        // Xác định các đợt Nghỉ lễ dài (Long Weekend >= 3 ngày liên tiếp gồm ngày nghỉ lễ + T7/CN)
        let longWeekendClusters = 0;
        let runStart = -1;
        const markCluster = (startIdx, endIdx) => {
            const len = endIdx - startIdx + 1;
            if (len < 3) return;
            let hasHolidayOff = false;
            for (let k = startIdx; k <= endIdx; k++) {
                if (allDaysFlat[k].isDayOff) {
                    hasHolidayOff = true;
                    break;
                }
            }
            if (hasHolidayOff) {
                longWeekendClusters += 1;
                for (let k = startIdx; k <= endIdx; k++) {
                    allDaysFlat[k].isLongWeekend = true;
                }
            }
        };

        allDaysFlat.forEach((rec, idx) => {
            const isOff = rec.isDayOff || rec.isSaturday || rec.isSunday;
            if (isOff) {
                if (runStart === -1) runStart = idx;
            } else if (runStart !== -1) {
                markCluster(runStart, idx - 1);
                runStart = -1;
            }
        });
        if (runStart !== -1) markCluster(runStart, allDaysFlat.length - 1);

        const model = {
            year,
            isSolarLeap: isSolarLeapYear(year),
            totalDays: isSolarLeapYear(year) ? 366 : 365,
            yearCanChi: midYearInfo.yearCanChi,
            yearNapAm: midYearInfo.yearNapAm,
            yearChiIdx: midYearInfo.yearChiIdx,
            yearZodiacFile: midYearInfo.yearZodiacFile,
            yearElementKey: midYearInfo.elementInfo?.key || "water",
            yearElementName: midYearInfo.elementInfo?.name || "Thủy",
            lunarLeapMonthNum,
            tetIso,
            goodDayCount,
            holidayCount: allHolidays.length,
            longWeekendClusters,
            months,
            allHolidays,
            termsInYear,
        };

        yearModelCache.set(year, model);
        return model;
    };

    // ==================== 2. RENDER TOOLBAR & DROPDOWN CHỌN NĂM (1900 - 2100) ====================
    const renderYearDropdownList = (query = "") => {
        const listEl = document.getElementById("year-dropdown-list");
        if (!listEl) return;

        const q = String(query || "")
            .trim()
            .toLowerCase();
        const items = [];

        for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
            const can = window.LunarEngine.THIEN_CAN[(y + 6) % 10];
            const chi = window.LunarEngine.DIA_CHI[(y + 8) % 12];
            const canChi = `${can} ${chi}`;
            if (q && !`${y} ${canChi}`.toLowerCase().includes(q)) continue;
            items.push({ y, canChi });
        }

        if (!items.length) {
            listEl.innerHTML = `<li class="year-cal-app__year-empty">Không tìm thấy năm khớp "${escapeHtml(query)}"</li>`;
            return;
        }

        listEl.innerHTML = items
            .map(({ y, canChi }) => {
                const isSel = y === activeYear;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-year="${y}"
                            class="year-cal-app__year-opt ${isSel ? "is-selected" : ""}"
                        >
                            <span>Năm ${y}</span>
                            <small>${escapeHtml(canChi)}</small>
                        </button>
                    </li>
                `;
            })
            .join("");
    };

    const renderToolbar = (model) => {
        const app = document.getElementById("year-cal-app");
        if (app) {
            app.dataset.activeYear = String(model.year);
            app.setAttribute("aria-label", `Lịch tổng hợp 12 tháng năm ${model.year} (${model.yearCanChi})`);
        }

        document.title = `Lịch Năm ${model.year} (${model.yearCanChi}) - Lịch Phong Thủy`;

        const numEl = document.getElementById("year-main-number");
        if (numEl) {
            numEl.textContent = String(model.year);
            numEl.setAttribute("datetime", String(model.year));
        }

        setText("year-main-canchi", `Năm ${model.yearCanChi} • ${model.yearNapAm}`);
        setText("cal-year-label", `Năm ${model.year}`);

        const prevBtn = document.getElementById("cal-prev-year");
        const nextBtn = document.getElementById("cal-next-year");
        if (prevBtn) {
            prevBtn.disabled = model.year <= MIN_YEAR;
            prevBtn.title = `Chuyển sang năm ${model.year - 1}`;
        }
        if (nextBtn) {
            nextBtn.disabled = model.year >= MAX_YEAR;
            nextBtn.title = `Chuyển sang năm ${model.year + 1}`;
        }

        renderYearDropdownList(document.getElementById("year-search-input")?.value || "");
    };

    // ==================== 3. RENDER TẦNG 1: HERO TỔNG QUAN VẬN NIÊN ====================
    let yearStatRafIds = [];

    const animateYearStatNumbers = (targets) => {
        yearStatRafIds.forEach((id) => cancelAnimationFrame(id));
        yearStatRafIds = [];

        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        const startOrigin = performance.now();
        const duration = 760;

        targets.forEach(({ id, value }, idx) => {
            const el = document.getElementById(id);
            if (!el) return;
            const endVal = Math.max(0, Number(value) || 0);

            if (prefersReduced) {
                el.textContent = String(endVal);
                return;
            }

            const myStart = startOrigin + idx * 90;
            el.textContent = "0";

            const tick = (now) => {
                if (now < myStart) {
                    yearStatRafIds.push(requestAnimationFrame(tick));
                    return;
                }
                const progress = Math.min(1, (now - myStart) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = String(Math.round(endVal * eased));

                if (progress < 1) {
                    yearStatRafIds.push(requestAnimationFrame(tick));
                } else {
                    el.textContent = String(endVal);
                }
            };

            yearStatRafIds.push(requestAnimationFrame(tick));
        });
    };

    const renderTier1Hero = (model) => {
        const zodiacPath = `./assets/icons/zodiac/${model.yearZodiacFile}.svg`;
        document.getElementById("year-hero-zodiac-icon")?.setAttribute("src", zodiacPath);
        document.getElementById("year-hero-zodiac-bg")?.setAttribute("src", zodiacPath);

        setText("year-hero-element-pill", `Mệnh ${model.yearElementName}`);
        setText("year-hero-leap-pill", model.isSolarLeap ? "Năm nhuận Dương lịch (366 ngày)" : "Năm thường Dương lịch");
        setText("year-hero-canchi", `${model.year} • ${model.yearCanChi}`);
        setText("year-hero-napam", `Nạp âm: ${model.yearNapAm}`);

        if (model.tetIso) {
            const [ty, tm, td] = model.tetIso.split("-");
            setText("year-hero-tet", `${td}/${tm}/${ty}`);
        } else {
            setText("year-hero-tet", "--/--/----");
        }

        setText("year-hero-days", `${model.totalDays} ngày`);
        setText(
            "year-hero-lunar-leap",
            model.lunarLeapMonthNum ? `Nhuận Tháng ${model.lunarLeapMonthNum} ÂL` : "Không có tháng nhuận",
        );

        setText(
            "year-stat-good-sub",
            `~${Math.round((model.goodDayCount / model.totalDays) * 100)}% số ngày trong năm`,
        );
        animateYearStatNumbers([
            { id: "year-stat-good", value: model.goodDayCount },
            { id: "year-stat-holidays", value: model.holidayCount },
            { id: "year-stat-longwknd", value: model.longWeekendClusters },
        ]);

        // Đánh giá cá nhân hóa theo Profile (nếu đã đăng nhập)
        const card = document.getElementById("year-personal-card");
        const tagsEl = document.getElementById("year-personal-tags");
        const ctaEl = document.getElementById("year-personal-cta");
        const profile = getUserProfileMeta();

        if (!profile) {
            if (card) card.dataset.verdict = "neutral";
            setText("year-personal-eyebrow", "✦ Đánh giá vận niên theo tuổi & mệnh");
            setText("year-personal-badge", "Chưa đăng nhập");
            setText(
                "year-personal-desc",
                `Đăng nhập để đối chiếu trực tiếp năm ${model.yearCanChi} (${model.yearNapAm}) với tuổi và bản mệnh của riêng bạn (Ngũ hành, Thái Tuế, Tam Tai).`,
            );
            if (tagsEl) tagsEl.innerHTML = "";
            if (ctaEl) {
                ctaEl.href = "./sign-in.html";
                ctaEl.textContent = "Đăng nhập cá nhân hóa →";
            }
            return;
        }

        let score = 0;
        const tags = [];
        const notes = [];

        const yEl = model.yearElementKey;
        const uEl = profile.elementKey;
        if (ELEMENT_GENERATES[yEl] === uEl) {
            score += 2;
            tags.push({ text: `Năm ${ELEMENT_VN[yEl]} sinh ${profile.elementName}`, tone: "good" });
            notes.push(`Thiên khí năm ${model.yearCanChi} tương sinh nuôi dưỡng bản mệnh ${profile.elementName}`);
        } else if (yEl === uEl) {
            score += 1;
            tags.push({ text: `Tương hợp mệnh ${profile.elementName}`, tone: "good" });
            notes.push(`Ngũ hành năm đồng khí với mệnh ${profile.elementName}`);
        } else if (ELEMENT_CONQUERS[yEl] === uEl) {
            score -= 2;
            tags.push({ text: `Năm ${ELEMENT_VN[yEl]} khắc ${profile.elementName}`, tone: "warn" });
            notes.push(`Năm thuộc hành ${ELEMENT_VN[yEl]} có phần khắc chế mệnh ${profile.elementName}`);
        } else {
            tags.push({ text: `Mệnh ${profile.elementName} bình hòa`, tone: "neutral" });
            notes.push(`Ngũ hành năm và bản mệnh ${profile.elementName} ở trạng thái cân bằng`);
        }

        if (profile.chiIdx >= 0) {
            const uChi = profile.chiIdx;
            const yChi = model.yearChiIdx;

            if (uChi === yChi) {
                score -= 1;
                tags.push({ text: "Năm Tuổi (Trực Thái Tuế)", tone: "warn" });
                notes.push("gặp năm tuổi Trực Thái Tuế nên đi chậm chắc và giữ ổn định");
            } else if ((uChi + 6) % 12 === yChi) {
                score -= 2;
                tags.push({ text: "Xung Thái Tuế (Lục Xung)", tone: "warn" });
                notes.push("phạm Lục Xung Thái Tuế nên cẩn trọng thay đổi lớn và đầu tư mạo hiểm");
            } else if (LUC_HOP_MAP[uChi] === yChi) {
                score += 2;
                tags.push({ text: `Lục Hợp tuổi ${profile.chiName}`, tone: "good" });
                notes.push("được Lục Hợp trợ lực, thuận lợi mở rộng quan hệ và hợp tác");
            } else if ((yChi - uChi + 12) % 4 === 0) {
                score += 2;
                tags.push({ text: `Tam Hợp tuổi ${profile.chiName}`, tone: "good" });
                notes.push("rơi vào năm Tam Hợp quý nhân hỗ trợ hanh thông");
            }

            const tamTaiList = getTamTaiYears(uChi);
            const ttIdx = tamTaiList.indexOf(yChi);
            if (ttIdx !== -1) {
                score -= 1;
                tags.push({ text: `Tam Tai năm thứ ${ttIdx + 1}`, tone: "warn" });
            } else {
                tags.push({ text: "Không phạm Tam Tai", tone: "good" });
            }
        }

        const verdict = score >= 2 ? "good" : score <= -2 ? "bad" : "neutral";
        const badgeText =
            verdict === "good" ? "✦ Vận khí thuận lợi" : verdict === "bad" ? "⚠ Nên thận trọng" : "✦ Vận khí bình hòa";

        if (card) card.dataset.verdict = verdict;
        setText(
            "year-personal-eyebrow",
            `✦ Vận niên ${model.year} cho ${profile.shortName}${profile.yearCanChi ? ` (${profile.yearCanChi})` : ""}`,
        );
        setText("year-personal-badge", badgeText);
        setText("year-personal-desc", `${notes.join("; ")}.`);

        if (tagsEl) {
            tagsEl.innerHTML = tags
                .map(
                    (t) =>
                        `<span class="year-personal-card__tag ${t.tone !== "neutral" ? `year-personal-card__tag--${t.tone}` : ""}">${escapeHtml(t.text)}</span>`,
                )
                .join("");
        }
        if (ctaEl) {
            ctaEl.href = `./bazi.html`;
            ctaEl.textContent = "Xem trọn lá số Bát Tự →";
        }
    };

    // ==================== 4. RENDER TẦNG 3: LƯỚI 12 THÁNG & SPOTLIGHT FILTER ====================
    const replayMonthsWaveAnimation = () => {
        const gridEl = document.getElementById("year-months-grid");
        if (!gridEl) return;
        gridEl.classList.remove("is-animating");
        void gridEl.offsetWidth;
        gridEl.classList.add("is-animating");
    };

    const renderTier3MonthsGrid = (model) => {
        const gridEl = document.getElementById("year-months-grid");
        if (!gridEl) return;

        const quarterRoman = ["", "Quý I", "Quý II", "Quý III", "Quý IV"];

        gridEl.innerHTML = model.months
            .map((mObj) => {
                const emptyCellsHtml = Array.from(
                    { length: mObj.firstWeekdayMon0 },
                    () => `<span class="month-cal__cell month-cal__cell--empty" aria-hidden="true"></span>`,
                ).join("");

                const dayCellsHtml = mObj.days
                    .map((day) => {
                        const tokens = [day.fortune];
                        if (day.isToday) tokens.push("today");
                        if (day.isHoliday) tokens.push("holiday");
                        if (day.isLunarKey) tokens.push("lunar-key");
                        if (day.isTermStart) tokens.push("term");
                        if (day.isLongWeekend) tokens.push("long-weekend");

                        const tipAlign =
                            day.colMon0 <= 1 ? "year-tip--left" : day.colMon0 >= 5 ? "year-tip--right" : "";

                        const dots = [];
                        if (day.isHoliday) dots.push('<i class="month-cal__dot month-cal__dot--holiday"></i>');
                        else if (day.isLunarKey) dots.push('<i class="month-cal__dot month-cal__dot--lunar"></i>');
                        if (day.fortune === "good") dots.push('<i class="month-cal__dot month-cal__dot--good"></i>');
                        if (day.isTermStart) dots.push('<i class="month-cal__dot month-cal__dot--term"></i>');

                        const fortuneLabel =
                            day.fortune === "good" ? "Hoàng Đạo" : day.fortune === "bad" ? "Hắc Đạo" : "Bình Thường";

                        const extraLines = [];
                        if (day.holidays.length) {
                            extraLines.push(`Lễ: ${day.holidays.map((h) => h.title).join(", ")}`);
                        }
                        if (day.isTermStart) {
                            extraLines.push(`Khởi tiết: ${day.solarTerm}`);
                        }

                        const cellCls = [
                            "month-cal__cell",
                            "has-bento-tooltip",
                            tipAlign,
                            day.isToday ? "month-cal__cell--today" : "",
                            day.isSunday ? "month-cal__cell--sun" : "",
                        ]
                            .filter(Boolean)
                            .join(" ");

                        return `
                            <a
                                href="./day.html?date=${day.iso}"
                                class="${cellCls}"
                                data-date="${day.iso}"
                                data-status="${tokens.join(" ")}"
                                ${day.isToday ? 'aria-current="date"' : ""}
                                aria-label="${WEEKDAY_VN[day.weekday]} ${pad(day.day)}/${pad(day.month)}/${day.year}, Âm lịch ${day.lunarShort}, ngày ${day.dayCanChi}, ${fortuneLabel}"
                            >
                                <span class="month-cal__solar">${day.day}</span>
                                ${dots.length ? `<span class="month-cal__dots" aria-hidden="true">${dots.join("")}</span>` : ""}
                                <span class="bento-tooltip" role="tooltip">
                                    <strong class="bento-tooltip__title">
                                        ✦ ${WEEKDAY_VN[day.weekday]}, ${pad(day.day)}/${pad(day.month)}/${day.year}
                                    </strong>
                                    <span class="bento-tooltip__desc">
                                        Âm lịch: <b>${escapeHtml(day.lunarShort)}</b> • Ngày <b>${escapeHtml(day.dayCanChi)}</b> (${escapeHtml(fortuneLabel)} • Trực ${escapeHtml(day.trucName)})
                                    </span>
                                    ${extraLines.length ? `<span class="bento-tooltip__desc">${escapeHtml(extraLines.join(" • "))}</span>` : ""}
                                    <span class="bento-tooltip__tag">Bấm xem Chi Tiết Ngày &#8594;</span>
                                </span>
                            </a>
                        `;
                    })
                    .join("");

                const firstDayIso = toIsoDate(model.year, mObj.month, 1);

                return `
                    <article
                        class="month-cal month-cal--mini ${mObj.isCurrentMonth ? "is-current-month" : ""}"
                        style="--month-idx: ${mObj.month - 1}"
                        data-month="${mObj.month}"
                        data-year="${model.year}"
                        aria-label="Tháng ${mObj.month} năm ${model.year}"
                    >
                        <header class="month-cal__mini-head">
                            <a
                                href="./index.html?date=${firstDayIso}"
                                class="month-cal__mini-title-link"
                                title="Mở Lịch Tháng ${mObj.month}/${model.year} chi tiết"
                            >
                                <h2 class="month-cal__mini-title">Tháng ${mObj.month}</h2>
                                <span class="month-cal__mini-lunar">${escapeHtml(mObj.lunarRangeLabel)}</span>
                            </a>

                            <div class="month-cal__mini-tags">
                                <span class="month-cal__quarter-tag">${quarterRoman[mObj.quarter]}</span>
                                ${mObj.isCurrentMonth ? '<span class="month-cal__now-tag">Tháng này</span>' : ""}
                                ${mObj.hasLeapInMonth ? '<span class="month-cal__leap-tag">Nhuận</span>' : ""}
                            </div>
                        </header>

                        <div class="month-cal__weekdays" role="row">
                            <span class="month-cal__weekday" role="columnheader" title="Thứ Hai">Hai</span>
                            <span class="month-cal__weekday" role="columnheader" title="Thứ Ba">Ba</span>
                            <span class="month-cal__weekday" role="columnheader" title="Thứ Tư">Tư</span>
                            <span class="month-cal__weekday" role="columnheader" title="Thứ Năm">Năm</span>
                            <span class="month-cal__weekday" role="columnheader" title="Thứ Sáu">Sáu</span>
                            <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader" title="Thứ Bảy">Bảy</span>
                            <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader" title="Chủ Nhật">CN</span>
                        </div>

                        <div class="month-cal__grid" role="group" aria-label="Các ngày trong Tháng ${mObj.month}">
                            ${emptyCellsHtml}
                            ${dayCellsHtml}
                        </div>
                    </article>
                `;
            })
            .join("");

        applySpotlightFilter();
        replayMonthsWaveAnimation();
    };

    const applySpotlightFilter = () => {
        const cells = document.querySelectorAll("#year-months-grid .month-cal__cell[data-date]");
        const statusEl = document.getElementById("year-spotlight-status");

        if (activeSpotlight === "all") {
            cells.forEach((cell) => cell.classList.remove("is-spotlight-match", "is-spotlight-dimmed"));
            if (statusEl) {
                statusEl.textContent =
                    "Rê chuột vào từng ô ngày để xem Âm lịch & Can Chi; bấm vào ngày để mở trang Chi Tiết Ngày.";
            }
            return;
        }

        let matchCount = 0;
        cells.forEach((cell) => {
            const tokens = (cell.dataset.status || "").split(" ");
            const matched = tokens.includes(activeSpotlight);
            cell.classList.toggle("is-spotlight-match", matched);
            cell.classList.toggle("is-spotlight-dimmed", !matched);
            if (matched) matchCount += 1;
        });

        const labelMap = {
            holiday: "Ngày Lễ & Tết",
            "lunar-key": "Mùng 1 & Rằm",
            good: "Ngày Hoàng Đạo",
            bad: "Ngày Hắc Đạo",
            term: "Ngày giao Tiết khí",
            "long-weekend": "Ngày thuộc Kỳ nghỉ lễ dài",
        };
        if (statusEl) {
            statusEl.textContent = `Đang làm nổi bật ${matchCount} ${labelMap[activeSpotlight] || "ngày phù hợp"} trong năm ${activeYear}.`;
        }
    };

    // ==================== 5. RENDER TẦNG 4: LỄ – TẾT & BẢNG 24 TIẾT KHÍ ====================
    const renderTier4Holidays = (model) => {
        const listEl = document.getElementById("year-holidays-list");
        if (!listEl) return;

        const filtered = model.allHolidays.filter((h) => {
            if (activeHolidayTab === "dayoff") return h.isDayOff;
            if (activeHolidayTab === "lunar") return h.calType === "lunar";
            if (activeHolidayTab === "solar") return h.calType === "solar";
            return true;
        });

        setText("year-holidays-count", `${filtered.length} sự kiện`);

        if (!filtered.length) {
            listEl.innerHTML = `<p class="week-agenda__empty">Không có sự kiện nào thuộc nhóm lọc này.</p>`;
            return;
        }

        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);

        listEl.innerHTML = filtered
            .map((h) => {
                const diffDays = Math.round((h.dateObj - todayStart) / 86400000);
                let countdownLabel = "";
                let isPast = false;

                if (diffDays === 0) countdownLabel = "Hôm nay";
                else if (diffDays > 0) countdownLabel = `Còn ${diffDays} ngày`;
                else {
                    countdownLabel = `Đã qua`;
                    isPast = true;
                }

                return `
                    <button
                        type="button"
                        class="year-holiday-item ${isPast ? "is-past" : ""}"
                        data-locate-date="${h.iso}"
                        title="Bấm để định vị ngày ${h.dateStr} trên lưới 12 tháng"
                    >
                        <span class="year-holiday-item__left">
                            <span class="year-holiday-item__date">
                                <strong>${escapeHtml(h.dateStr)}</strong>
                                <span>${escapeHtml(h.weekdayShort)}</span>
                            </span>
                            <span class="year-holiday-item__info">
                                <strong>${escapeHtml(h.title)}</strong>
                                <span>Ngày ${escapeHtml(h.lunarShort)} Âm lịch</span>
                            </span>
                        </span>

                        <span class="year-holiday-item__right">
                            <span class="year-holiday-item__countdown ${isPast ? "year-holiday-item__countdown--past" : ""}">
                                ${escapeHtml(countdownLabel)}
                            </span>
                            <span class="year-holiday-item__badge ${h.isDayOff ? "year-holiday-item__badge--dayoff" : ""}">
                                ${h.isDayOff ? "Nghỉ lễ" : h.calType === "lunar" ? "Âm lịch" : "Dương lịch"}
                            </span>
                        </span>
                    </button>
                `;
            })
            .join("");
    };

    const renderTier4SolarTerms = (model) => {
        const container = document.getElementById("year-terms-seasons");
        if (!container) return;

        const now = new Date();
        const currentTermName =
            model.year === now.getFullYear()
                ? window.LunarEngine.getFullDayInfo(now.getDate(), now.getMonth() + 1, now.getFullYear()).solarTerm
                : "";

        container.innerHTML = SEASONS_META.map((season) => {
            const seasonTerms = SOLAR_TERMS_24.filter((t) => t.seasonKey === season.key);
            const chipsHtml = seasonTerms
                .map((t) => {
                    const found = model.termsInYear.get(t.name);
                    const dateStr = found ? found.dateStr : "--/--";
                    const isCurrent = t.name === currentTermName;
                    return `
                        <button
                            type="button"
                            class="year-term-chip ${isCurrent ? "is-current-term" : ""}"
                            data-open-term="${escapeHtml(t.name)}"
                            data-term-anim="${escapeHtml(t.animGroup || "wind")}"
                            aria-haspopup="dialog"
                            title="Tiết ${escapeHtml(t.name)} (${dateStr}/${model.year}) — Bấm xem chi tiết"
                        >
                            <img src="./assets/icons/weather/${t.icon}" alt="" aria-hidden="true" />
                            <span class="year-term-chip__text">
                                <strong>${escapeHtml(t.name)}</strong>
                                <small>${escapeHtml(dateStr)}</small>
                            </span>
                        </button>
                    `;
                })
                .join("");

            return `
                <div class="year-season-box">
                    <div class="year-season-box__head">
                        <h3>${escapeHtml(season.title)}</h3>
                        <span>${escapeHtml(season.sub)}</span>
                    </div>
                    <div class="year-season-box__grid">${chipsHtml}</div>
                </div>
            `;
        }).join("");
    };

    // ==================== 6. MODAL GIẢI NGHĨA TIẾT KHÍ ====================
    const closeYearTermModal = () => {
        const modal = document.getElementById("year-term-modal");
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    const openYearTermModal = (termName) => {
        const modal = document.getElementById("year-term-modal");
        const meta = TERM_BY_NAME[termName];
        if (!modal || !meta || !currentYearModel) return;

        const found = currentYearModel.termsInYear.get(termName);
        const visualEl = document.getElementById("year-term-modal-visual");
        const pillsEl = document.getElementById("year-term-modal-pills");
        const linkEl = document.getElementById("year-term-modal-seo-link");

        setText("year-term-modal-category", `Nhị Thập Tứ Tiết Khí • Năm ${currentYearModel.year}`);
        setText("year-term-modal-title", `Tiết ${meta.name}`);
        setText("year-term-modal-desc", `Tiết ${meta.name}: ${meta.meaning}`);
        setText("year-term-modal-advice", meta.advice);

        if (visualEl) {
            visualEl.dataset.termAnim = meta.animGroup || "wind";
            visualEl.innerHTML = `<img src="./assets/icons/weather/${meta.icon}" alt="" /><strong>${escapeHtml(meta.season)}</strong>`;
        }
        if (pillsEl) {
            pillsEl.innerHTML = `
                <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(meta.season)}</span>
                ${found ? `<span class="day-term-modal__pill">Khởi tiết: ${escapeHtml(found.fullDateStr)}</span>` : ""}
                <span class="day-term-modal__pill">Năm ${escapeHtml(currentYearModel.yearCanChi)}</span>
            `;
        }
        if (linkEl) {
            linkEl.href = found ? `./day.html?date=${found.iso}` : `./utilities.html?term=${toSlug(meta.name)}`;
            setText(
                "year-term-modal-seo-label",
                found ? `Xem ngày khởi tiết (${found.dateStr}/${currentYearModel.year})` : "Tra cứu 24 Tiết Khí",
            );
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
    };

    // ==================== 7. HÀM RENDER TỔNG & ĐIỀU PHỐI SỰ KIỆN ====================
    const renderFullYear = (year, { syncUrl = false, clearUrl = false } = {}) => {
        if (!window.LunarEngine) return;
        activeYear = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));

        if (clearUrl) syncYearToUrl(activeYear, { clear: true });
        else if (syncUrl) syncYearToUrl(activeYear);

        currentYearModel = getYearModel(activeYear);

        renderToolbar(currentYearModel);
        renderTier1Hero(currentYearModel);
        renderTier3MonthsGrid(currentYearModel);
        renderTier4Holidays(currentYearModel);
        renderTier4SolarTerms(currentYearModel);

        const announcer = document.getElementById("year-sr-announcer");
        if (announcer) {
            announcer.textContent = `Đã tải lịch năm ${currentYearModel.year}, năm ${currentYearModel.yearCanChi}, nạp âm ${currentYearModel.yearNapAm}.`;
        }
    };

    const locateAndFlashDateCell = (isoStr) => {
        const cell = document.querySelector(`#year-months-grid .month-cal__cell[data-date="${isoStr}"]`);
        if (!cell) return;

        document.querySelectorAll("#year-months-grid .is-flash-focus").forEach((el) => {
            el.classList.remove("is-flash-focus");
        });

        cell.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
            cell.classList.add("is-flash-focus");
            setTimeout(() => cell.classList.remove("is-flash-focus"), 2400);
        }, 320);
    };

    const initYearCalendar = async () => {
        const rootEl = document.getElementById("year-calendar-root");
        const app = document.getElementById("year-cal-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        await loadHolidaysData();

        const initialYear = parseYearFromUrl() || new Date().getFullYear();
        renderFullYear(initialYear, { syncUrl: false });

        // Nút Năm trước / Năm sau / Về Năm Nay
        document.getElementById("cal-prev-year")?.addEventListener("click", () => {
            if (activeYear > MIN_YEAR) renderFullYear(activeYear - 1, { syncUrl: true });
        });

        document.getElementById("cal-next-year")?.addEventListener("click", () => {
            if (activeYear < MAX_YEAR) renderFullYear(activeYear + 1, { syncUrl: true });
        });

        document.getElementById("cal-current-year-btn")?.addEventListener("click", () => {
            renderFullYear(new Date().getFullYear(), { clearUrl: true });
        });

        // Dropdown chọn năm 1900 - 2100 + tìm kiếm nhanh
        const yearDropdown = document.getElementById("cal-year-dropdown");
        const yearSearch = document.getElementById("year-search-input");
        const yearList = document.getElementById("year-dropdown-list");

        if (yearDropdown) {
            const summary = yearDropdown.querySelector("summary");
            yearDropdown.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(yearDropdown.open));
                if (yearDropdown.open) {
                    renderYearDropdownList(yearSearch?.value || "");
                    setTimeout(() => {
                        yearSearch?.focus();
                        yearList?.querySelector(".is-selected")?.scrollIntoView({ block: "center" });
                    }, 30);
                }
            });
        }

        yearSearch?.addEventListener("input", () => {
            renderYearDropdownList(yearSearch.value);
        });

        yearSearch?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const typed = Number(yearSearch.value.trim());
                if (Number.isInteger(typed) && typed >= MIN_YEAR && typed <= MAX_YEAR) {
                    renderFullYear(typed, { syncUrl: true });
                    yearSearch.value = "";
                    yearDropdown?.removeAttribute("open");
                }
            }
        });

        yearList?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-year]");
            if (!btn) return;
            const targetYear = Number(btn.dataset.year);
            if (targetYear) renderFullYear(targetYear, { syncUrl: true });
            if (yearSearch) yearSearch.value = "";
            yearDropdown?.removeAttribute("open");
        });

        // Tầng 2: Bộ lọc Spotlight 12 tháng
        const spotlightWrap = document.getElementById("year-spotlight-filters");
        spotlightWrap?.addEventListener("click", (e) => {
            const pill = e.target.closest("[data-filter]");
            if (!pill) return;
            activeSpotlight = pill.dataset.filter || "all";
            spotlightWrap.querySelectorAll("[data-filter]").forEach((p) => {
                const isMatch = p === pill;
                p.classList.toggle("is-active", isMatch);
                p.setAttribute("aria-pressed", String(isMatch));
            });
            applySpotlightFilter();
        });

        // Tầng 2: Chuyển bố cục 4 cột <-> Theo 4 Quý
        app.querySelectorAll("[data-layout-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const mode = btn.dataset.layoutMode || "4col";
                app.dataset.layout = mode;
                app.querySelectorAll("[data-layout-mode]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
            });
        });

        // Tầng 4: Lọc tab Ngày lễ & click sự kiện -> cuộn + nháy ô ngày trên lưới 12 tháng
        const holTabsWrap = document.getElementById("year-holiday-tabs");
        holTabsWrap?.addEventListener("click", (e) => {
            const tab = e.target.closest("[data-hol-tab]");
            if (!tab || !currentYearModel) return;
            activeHolidayTab = tab.dataset.holTab || "all";
            holTabsWrap.querySelectorAll("[data-hol-tab]").forEach((t) => {
                const isMatch = t === tab;
                t.classList.toggle("is-active", isMatch);
                t.setAttribute("aria-pressed", String(isMatch));
            });
            renderTier4Holidays(currentYearModel);
        });

        document.getElementById("year-holidays-list")?.addEventListener("click", (e) => {
            const item = e.target.closest("[data-locate-date]");
            if (!item) return;
            locateAndFlashDateCell(item.dataset.locateDate);
        });

        // Tầng 4: Mở Modal 24 Tiết khí
        document.getElementById("year-terms-seasons")?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-open-term]");
            if (!chip) return;
            openYearTermModal(chip.dataset.openTerm);
        });

        document.getElementById("year-term-modal-close")?.addEventListener("click", closeYearTermModal);
        document.getElementById("year-term-modal-cancel")?.addEventListener("click", closeYearTermModal);
        document.getElementById("year-term-modal-backdrop")?.addEventListener("click", closeYearTermModal);
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("year-term-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closeYearTermModal();
        });

        // Đồng bộ Bộ Đổi Ngày & thay đổi Profile đăng nhập
        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail?.year) return;
            renderFullYear(e.detail.year, { syncUrl: true });
            const iso = toIsoDate(e.detail.year, e.detail.month, e.detail.day);
            setTimeout(() => locateAndFlashDateCell(iso), 120);
        });

        const handleProfileChange = () => {
            if (currentYearModel) renderTier1Hero(currentYearModel);
        };
        window.addEventListener("reminder-updated", handleProfileChange);
        window.addEventListener("storage", (e) => {
            if (e.key === USER_STORAGE_KEY) handleProfileChange();
        });
    };

    document.addEventListener("DOMContentLoaded", initYearCalendar);
    window.addEventListener("template-loaded", initYearCalendar);
})();
