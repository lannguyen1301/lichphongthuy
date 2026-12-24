// assets/js/clock.js
// Chuyên trách Trang Đồng hồ (clock.html):
// - Nạp 24 thành phố từ ./api/world-cities.json + bản đồ thế giới động world.svg (pan/zoom, tô sáng quốc gia, chấm đỏ radar)
// - Vòng cung quỹ đạo Mặt trời / Mặt trăng chạy theo giờ mọc–lặn thực tế từ Open-Meteo (Phương án C)
// - Tự tính chênh lệch UTC/DST theo Intl.DateTimeFormat & đếm ngược chuyển canh giờ từng giây
// - Gợi ý Việc nên/không nên làm + Hướng xuất hành theo từng canh giờ, tự cá nhân hóa theo Profile (feng_shui_user_session)
// - Hover Bento Tooltip trên pill trạng thái + 12 canh giờ, bấm mở Modal giải thích 4 Trụ & Hành sự
// - Mobile (< 768px): Bottom Sheet chọn 24 thành phố không tự bật bàn phím ảo + đồng bộ đóng chéo ui:close-overlays
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const FALLBACK_PIN_ICON = "./assets/icons/weather/location-pin.svg";

    // Cấu hình Bản đồ Thế giới SimpleMaps (viewBox="0 0 2000 857", phép chiếu Robinson)
    const WORLD_MAP_URL = "./assets/images/maps/world.svg";
    const WORLD_MAP_WIDTH = 2000;
    const WORLD_MAP_HEIGHT = 857;

    const ROBINSON_TABLE = [
        [1.0, 0.0],
        [0.9986, 0.062],
        [0.9954, 0.124],
        [0.99, 0.186],
        [0.9822, 0.248],
        [0.973, 0.31],
        [0.96, 0.372],
        [0.9427, 0.434],
        [0.9216, 0.4958],
        [0.8962, 0.5571],
        [0.8679, 0.6176],
        [0.835, 0.6769],
        [0.7986, 0.7346],
        [0.7597, 0.7903],
        [0.7186, 0.8435],
        [0.6732, 0.8936],
        [0.6213, 0.9394],
        [0.5722, 0.9761],
        [0.5322, 1.0],
    ];

    // Ánh xạ mã thành phố -> id / name / class quốc gia bên trong world.svg
    const CITY_COUNTRY_ALIASES = {
        hcm: ["VN", "Vietnam", "Viet Nam"],
        hn: ["VN", "Vietnam", "Viet Nam"],
        han: ["VN", "Vietnam", "Viet Nam"],
        dn: ["VN", "Vietnam", "Viet Nam"],
        dad: ["VN", "Vietnam", "Viet Nam"],
        tyo: ["JP", "Japan"],
        osa: ["JP", "Japan"],
        sel: ["KR", "South Korea", "Republic of Korea"],
        sin: ["SG", "Singapore"],
        bkk: ["TH", "Thailand"],
        mnl: ["PH", "Philippines"],
        sha: ["CN", "China"],
        bjs: ["CN", "China"],
        pek: ["CN", "China"],
        tpe: ["TW", "Taiwan"],
        hkg: ["HK", "Hong Kong", "CN", "China"],
        bom: ["IN", "India"],
        del: ["IN", "India"],
        dxb: ["AE", "United Arab Emirates"],
        ist: ["TR", "Turkey", "Türkiye"],
        lon: ["GB", "UK", "United Kingdom"],
        par: ["FR", "France"],
        ber: ["DE", "Germany"],
        muc: ["DE", "Germany"],
        nyc: ["US", "United States", "United States of America"],
        cal: ["US", "United States", "United States of America"],
        lax: ["US", "United States", "United States of America"],
        sfo: ["US", "United States", "United States of America"],
        can: ["CA", "Canada"],
        tor: ["CA", "Canada"],
        bue: ["AR", "Argentina"],
        syd: ["AU", "Australia"],
        mel: ["AU", "Australia"],
        kul: ["MY", "Malaysia"],
        jkt: ["ID", "Indonesia"],
        mow: ["RU", "Russia", "Russian Federation"],
    };

    // Dự phòng ánh xạ theo tên quốc gia tiếng Việt trong world-cities.json
    const COUNTRY_VN_ALIASES = {
        "việt nam": ["VN", "Vietnam", "Viet Nam"],
        "nhật bản": ["JP", "Japan"],
        "hàn quốc": ["KR", "South Korea", "Republic of Korea"],
        singapore: ["SG", "Singapore"],
        "thái lan": ["TH", "Thailand"],
        philippines: ["PH", "Philippines"],
        "trung quốc": ["CN", "China"],
        "đài loan": ["TW", "Taiwan"],
        "hồng kông": ["HK", "Hong Kong", "CN", "China"],
        "ấn độ": ["IN", "India"],
        "các tiểu vương quốc ả rập thống nhất": ["AE", "United Arab Emirates"],
        uae: ["AE", "United Arab Emirates"],
        "thổ nhĩ kỳ": ["TR", "Turkey", "Türkiye"],
        "vương quốc anh": ["GB", "UK", "United Kingdom"],
        anh: ["GB", "UK", "United Kingdom"],
        pháp: ["FR", "France"],
        đức: ["DE", "Germany"],
        "hoa kỳ": ["US", "United States", "United States of America"],
        mỹ: ["US", "United States", "United States of America"],
        canada: ["CA", "Canada"],
        argentina: ["AR", "Argentina"],
        brazil: ["BR", "Brazil"],
        úc: ["AU", "Australia"],
        australia: ["AU", "Australia"],
        nga: ["RU", "Russia", "Russian Federation"],
        indonesia: ["ID", "Indonesia"],
        malaysia: ["MY", "Malaysia"],
        "new zealand": ["NZ", "New Zealand"],
        "thụy sĩ": ["CH", "Switzerland"],
        "hà lan": ["NL", "Netherlands"],
        ý: ["IT", "Italy"],
        "tây ban nha": ["ES", "Spain"],
    };

    // Thông số hình học vòng cung Mặt trời / Mặt trăng (khớp viewBox="0 0 1040 340")
    const SOLAR_ARC = {
        cx: 520,
        cy: 296,
        rx: 430,
        ry: 258,
    };

    let clockInterval = null;
    let lastRenderedBranchKey = "";
    let selectedBranchIndex = -1;
    let citiesData = [];
    let activeCityObj = null;
    let latestClockContext = null;

    let worldMapSvg = null;
    let worldMapPin = null;
    let worldMapReadyPromise = null;
    let lastFocusedCity = null;

    let currentSolarState = {
        sunrise: "06:00",
        sunset: "18:00",
    };

    const DEFAULT_CITIES_FALLBACK = [
        {
            id: "hcm",
            name: "TP. Hồ Chí Minh",
            country: "Việt Nam",
            region: "Việt Nam",
            tz: "Asia/Ho_Chi_Minh",
            lat: 10.7769,
            lon: 106.7009,
            featured: true,
            map_query: "District 1, Ho Chi Minh City, Vietnam",
            quote: "Thuận thiên hành sự, chọn đúng thời cơ. Mọi việc khởi đầu vào giờ lành đều hanh thông.",
        },
        {
            id: "tyo",
            name: "Tokyo",
            country: "Nhật Bản",
            region: "Châu Á",
            tz: "Asia/Tokyo",
            lat: 35.6762,
            lon: 139.6503,
            featured: true,
            map_query: "Tokyo Tower, Tokyo, Japan",
            quote: "Kỷ luật và tĩnh tâm trong từng canh giờ tạo nên nền tảng bền vững cho mọi đại sự.",
        },
        {
            id: "sel",
            name: "Seoul",
            country: "Hàn Quốc",
            region: "Châu Á",
            tz: "Asia/Seoul",
            lat: 37.5665,
            lon: 126.978,
            featured: true,
            map_query: "N Seoul Tower, Seoul, South Korea",
            quote: "Nhịp sống năng động hòa cùng nét cổ kính Á Đông, hợp để khởi tạo ý tưởng sáng tạo.",
        },
        {
            id: "lon",
            name: "London",
            country: "Vương quốc Anh",
            region: "Châu Âu",
            tz: "Europe/London",
            lat: 51.5074,
            lon: -0.1278,
            featured: true,
            map_query: "Big Ben, London, UK",
            quote: "Kinh tuyến gốc Greenwich chia nhịp thời gian toàn cầu, giữ sự chuẩn mực trong từng quyết định.",
        },
        {
            id: "par",
            name: "Paris",
            country: "Pháp",
            region: "Châu Âu",
            tz: "Europe/Paris",
            lat: 48.8566,
            lon: 2.3522,
            featured: true,
            map_query: "Eiffel Tower, Paris, France",
            quote: "Kinh đô Ánh Sáng hài hòa nghệ thuật và tri thức, hợp nuôi dưỡng cảm hứng và giao tiếp.",
        },
        {
            id: "nyc",
            name: "New York",
            country: "Hoa Kỳ",
            region: "Châu Mỹ",
            tz: "America/New_York",
            lat: 40.7128,
            lon: -74.006,
            featured: true,
            map_query: "Manhattan, New York, USA",
            quote: "Thành phố không ngủ ở bờ Đông, chủ động nắm bắt thời điểm vàng để bứt phá.",
        },
    ];

    const CHI_NAMES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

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

    const ELEMENT_HARMONY_GENERAL = {
        metal: { good: "Thủy, Kim", bad: "Mộc" },
        wood: { good: "Hỏa, Mộc", bad: "Thổ" },
        water: { good: "Mộc, Thủy", bad: "Hỏa" },
        fire: { good: "Thổ, Hỏa", bad: "Kim" },
        earth: { good: "Kim, Thổ", bad: "Thủy" },
    };

    // Lục Hợp Địa Chi (0=Tý..11=Hợi)
    const LUC_HOP_MAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

    const HOUR_BRANCH_META = [
        { bagua: "Quẻ Khảm • Chính Bắc", goodAges: "Thìn, Thân, Sửu", clashAge: "Ngọ" },
        { bagua: "Quẻ Cấn • Đông Bắc", goodAges: "Tỵ, Dậu, Tý", clashAge: "Mùi" },
        { bagua: "Quẻ Cấn • Đông Bắc", goodAges: "Ngọ, Tuất, Hợi", clashAge: "Thân" },
        { bagua: "Quẻ Chấn • Chính Đông", goodAges: "Mùi, Hợi, Tuất", clashAge: "Dậu" },
        { bagua: "Quẻ Tốn • Đông Nam", goodAges: "Tý, Thân, Dậu", clashAge: "Tuất" },
        { bagua: "Quẻ Tốn • Đông Nam", goodAges: "Sửu, Dậu, Thân", clashAge: "Hợi" },
        { bagua: "Quẻ Ly • Chính Nam", goodAges: "Dần, Tuất, Mùi", clashAge: "Tý" },
        { bagua: "Quẻ Khôn • Tây Nam", goodAges: "Mão, Hợi, Ngọ", clashAge: "Sửu" },
        { bagua: "Quẻ Khôn • Tây Nam", goodAges: "Tý, Thìn, Tỵ", clashAge: "Dần" },
        { bagua: "Quẻ Đoài • Chính Tây", goodAges: "Sửu, Tỵ, Thìn", clashAge: "Mão" },
        { bagua: "Quẻ Càn • Tây Bắc", goodAges: "Dần, Ngọ, Mão", clashAge: "Thìn" },
        { bagua: "Quẻ Càn • Tây Bắc", goodAges: "Mão, Mùi, Dần", clashAge: "Tỵ" },
    ];

    const LUC_DIEU_ACTIONS = {
        "Đại An": {
            doGood: "Xuất hành, ký kết hợp đồng, khai trương, cầu bình an",
            doBad: "Gặp gỡ thân tình, sắp xếp kế hoạch, cầu an nội bộ",
            dont: "Hành sự vội vàng thiếu kiểm tra giấy tờ",
        },
        "Tốc Hỷ": {
            doGood: "Gặp đối tác, thương thảo, mở hàng, gửi lời mời hợp tác",
            doBad: "Trò chuyện kết nối, chốt việc nhỏ nhanh gọn",
            dont: "Trì hoãn quyết định hoặc bỏ lỡ tin vui đang tới",
        },
        "Tiểu Cát": {
            doGood: "Giao dịch tài chính, cầu tài, gặp quý nhân, làm việc nhóm",
            doBad: "Chăm sóc khách hàng, duy trì công việc thường nhật",
            dont: "Đầu tư mạo hiểm vượt quá kế hoạch ban đầu",
        },
        "Lưu Niên": {
            doGood: "Rà soát hồ sơ, hoàn thiện việc tồn đọng, nghiên cứu",
            doBad: "Sắp xếp sổ sách, chuẩn bị tài liệu, tự học",
            dont: "Thúc ép tiến độ lớn, kiện tụng hay tranh cãi khẩu thiệt",
        },
        "Xích Khẩu": {
            doGood: "Làm việc độc lập, xử lý kỹ thuật, giữ hòa khí giao tiếp",
            doBad: "Kiểm tra lại điều khoản hợp đồng, giữ lời ăn tiếng nói",
            dont: "Tranh luận gay gắt, ký cam kết nhạy cảm, vay mượn lớn",
        },
        "Không Vong": {
            doGood: "Nghỉ ngơi, lập kế hoạch nội bộ, thiền định, việc thiện",
            doBad: "Tĩnh dưỡng, rà soát rủi ro, chuẩn bị cho canh giờ sau",
            dont: "Khai trương, khởi công lớn, xuất tiền đầu tư mạo hiểm",
        },
    };

    const SEASON_BY_LUNAR_MONTH = (m) => {
        if (m >= 1 && m <= 3) return "Mùa Xuân";
        if (m >= 4 && m <= 6) return "Mùa Hạ";
        if (m >= 7 && m <= 9) return "Mùa Thu";
        return "Mùa Đông";
    };

    const pad = (n) => String(n).padStart(2, "0");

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

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    // ==================== 1. ĐỌC PROFILE NGƯỜI DÙNG (TỪ auth.js) & TÍNH TƯƠNG HỢP ====================
    const getUserProfileMeta = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const user = JSON.parse(raw);
            if (!user || typeof user !== "object") return null;

            const elementKey = ELEMENT_VN[user.element] ? user.element : "fire";
            const elementName = ELEMENT_VN[elementKey];

            let chiIdx = -1;
            let yearCanChi = "";

            if (user.birthdate && /^\d{4}-\d{2}-\d{2}$/.test(user.birthdate)) {
                const [by, bm, bd] = user.birthdate.split("-").map(Number);
                if (window.LunarEngine?.getFullDayInfo) {
                    const birthInfo = window.LunarEngine.getFullDayInfo(bd, bm, by);
                    chiIdx = birthInfo.yearChiIdx;
                    yearCanChi = birthInfo.yearCanChi || `Tuổi ${CHI_NAMES[chiIdx]}`;
                } else {
                    chiIdx = (((by + 8) % 12) + 12) % 12;
                    yearCanChi = `Tuổi ${CHI_NAMES[chiIdx]}`;
                }
            }

            const shortName = String(user.name || "Bạn")
                .trim()
                .split(/\s+/)
                .slice(-2)
                .join(" ");

            return {
                fullName: user.name || "Thành viên",
                shortName,
                elementKey,
                elementName,
                chiIdx,
                chiName: chiIdx >= 0 ? CHI_NAMES[chiIdx] : "",
                yearCanChi,
            };
        } catch (err) {
            return null;
        }
    };

    const buildHourGuidance = (hourObj, dayInfo, userProfile) => {
        const branchMeta = HOUR_BRANCH_META[hourObj.index] || HOUR_BRANCH_META[0];
        const ldActions = LUC_DIEU_ACTIONS[hourObj.lucDieuName] || LUC_DIEU_ACTIONS["Đại An"];
        const harmonyGen = ELEMENT_HARMONY_GENERAL[hourObj.elementKey] || ELEMENT_HARMONY_GENERAL.earth;
        const dirTai = dayInfo?.directions?.tai || "Đông Nam";
        const dirHy = dayInfo?.directions?.hy || "Tây Bắc";
        const directionLine = `${branchMeta.bagua} • Tài Thần: ${dirTai}, Hỷ Thần: ${dirHy}`;

        const baseDo = hourObj.isGood ? ldActions.doGood : ldActions.doBad;
        const baseDont = ldActions.dont;

        if (!userProfile) {
            const verdictType = hourObj.isGood && hourObj.lucDieuGood ? "good" : hourObj.isGood ? "neutral" : "bad";
            const verdictLabel = hourObj.isGood
                ? hourObj.lucDieuGood
                    ? "Giờ Hoàng Đạo • Đại Cát"
                    : "Giờ Hoàng Đạo • Cát vừa"
                : "Giờ Hắc Đạo • Thận trọng";

            return {
                isPersonalized: false,
                verdictType,
                verdictLabel,
                summaryLine: `Hợp mệnh ${harmonyGen.good} (lưu ý mệnh ${harmonyGen.bad}) • Hợp tuổi ${branchMeta.goodAges}, xung tuổi ${branchMeta.clashAge}.`,
                doText: baseDo,
                dontText: baseDont,
                directionLine,
                directionShort: `${branchMeta.bagua} (Tài: ${dirTai})`,
            };
        }

        let score = (hourObj.isGood ? 1 : -1) + (hourObj.lucDieuGood ? 1 : -1);
        const reasons = [];

        const hEl = hourObj.elementKey;
        const uEl = userProfile.elementKey;
        if (ELEMENT_GENERATES[hEl] === uEl) {
            score += 2;
            reasons.push(`Giờ ${ELEMENT_VN[hEl]} sinh mệnh ${userProfile.elementName}`);
        } else if (hEl === uEl) {
            score += 1;
            reasons.push(`Tương hợp mệnh ${userProfile.elementName}`);
        } else if (ELEMENT_CONQUERS[hEl] === uEl) {
            score -= 2;
            reasons.push(`Giờ ${ELEMENT_VN[hEl]} khắc mệnh ${userProfile.elementName}`);
        } else if (ELEMENT_GENERATES[uEl] === hEl) {
            reasons.push(`Mệnh ${userProfile.elementName} sinh xuất nhẹ`);
        }

        let isAgeClash = false;
        if (userProfile.chiIdx >= 0) {
            const uChi = userProfile.chiIdx;
            const hChi = hourObj.index;
            if ((uChi + 6) % 12 === hChi) {
                score -= 3;
                isAgeClash = true;
                reasons.push(`Lục Xung tuổi ${userProfile.chiName}`);
            } else if (LUC_HOP_MAP[uChi] === hChi) {
                score += 2;
                reasons.push(`Lục Hợp tuổi ${userProfile.chiName}`);
            } else if (uChi !== hChi && (hChi - uChi + 12) % 4 === 0) {
                score += 2;
                reasons.push(`Tam Hợp tuổi ${userProfile.chiName}`);
            }
        }

        let verdictType = "neutral";
        let verdictLabel = "✦ Bình hòa với bạn";
        let tailoredDo = baseDo;
        let tailoredDont = baseDont;

        if (!isAgeClash && score >= 3) {
            verdictType = "good";
            verdictLabel = "✦ Rất hợp tuổi & mệnh của bạn";
            tailoredDo = ldActions.doGood;
        } else if (!isAgeClash && score >= 1) {
            verdictType = "good";
            verdictLabel = "✦ Khá thuận lợi cho bạn";
        } else if (isAgeClash || score <= -2) {
            verdictType = "bad";
            verdictLabel = isAgeClash ? "⚠ Xung tuổi — Nên thận trọng" : "⚠ Khí giờ chưa hợp mệnh";
            tailoredDo = "Xử lý việc quen thuộc, rà soát kỹ hồ sơ, giữ tâm bình hòa";
            tailoredDont = `Khởi sự việc lớn, ký kết gấp hoặc tranh luận (${baseDont.toLowerCase()})`;
        }

        const profileTag = userProfile.yearCanChi
            ? `${userProfile.shortName} (${userProfile.yearCanChi} • Mệnh ${userProfile.elementName})`
            : `${userProfile.shortName} (Mệnh ${userProfile.elementName})`;

        const reasonText = reasons.length
            ? reasons.join(", ")
            : hourObj.isGood
              ? "Khí giờ Hoàng Đạo ổn định"
              : "Khí giờ Hắc Đạo nên đi chậm chắc";

        return {
            isPersonalized: true,
            verdictType,
            verdictLabel,
            summaryLine: `${profileTag}: ${reasonText}.`,
            doText: tailoredDo,
            dontText: tailoredDont,
            directionLine,
            directionShort: `${branchMeta.bagua} (Tài: ${dirTai})`,
        };
    };

    const buildAdviceTooltipInnerHtml = (hourObj, guidance, footerTag) => `
        <strong class="bento-tooltip__title">
            ✦ Giờ ${escapeHtml(hourObj.canchi)} (${escapeHtml(hourObj.range)})
        </strong>
        <span class="clock-tooltip-verdict clock-tooltip-verdict--${guidance.verdictType}">
            ${escapeHtml(guidance.verdictLabel)}
        </span>
        <span class="bento-tooltip__desc">${escapeHtml(guidance.summaryLine)}</span>
        <span class="clock-tooltip-actions">
            <span class="clock-tooltip-actions__row clock-tooltip-actions__row--do">
                <b>Nên:</b> ${escapeHtml(guidance.doText)}
            </span>
            <span class="clock-tooltip-actions__row clock-tooltip-actions__row--dont">
                <b>Tránh:</b> ${escapeHtml(guidance.dontText)}
            </span>
            <span class="clock-tooltip-actions__row">
                <b>Hướng:</b> ${escapeHtml(guidance.directionShort)}
            </span>
        </span>
        <span class="bento-tooltip__tag">${escapeHtml(footerTag)}</span>
    `;

    // ==================== 2. ĐỒNG BỘ URL & MÚI GIỜ TỰ ĐỘNG DST ====================
    const syncClockUrl = (cityId, branchKey = "") => {
        try {
            const url = new URL(window.location.href);
            if (!cityId || cityId === "hcm") url.searchParams.delete("city");
            else url.searchParams.set("city", cityId);

            if (!branchKey) url.searchParams.delete("branch");
            else url.searchParams.set("branch", branchKey);

            window.history.replaceState({ cityId, branchKey }, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua nếu mở trực tiếp qua file://
        }
    };

    const getZonedDateParts = (timeZone, date = new Date()) => {
        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23",
        });
        const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
        return {
            year: Number(parts.year),
            month: Number(parts.month),
            day: Number(parts.day),
            hour: Number(parts.hour) % 24,
            minute: Number(parts.minute),
            second: Number(parts.second),
        };
    };

    const getTimezoneOffsetMinutes = (timeZone, date = new Date()) => {
        try {
            const p = getZonedDateParts(timeZone, date);
            const asUtcMs = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
            const realUtcMs = Date.UTC(
                date.getUTCFullYear(),
                date.getUTCMonth(),
                date.getUTCDate(),
                date.getUTCHours(),
                date.getUTCMinutes(),
                date.getUTCSeconds(),
            );
            return Math.round((asUtcMs - realUtcMs) / 60000);
        } catch (err) {
            return 420;
        }
    };

    const formatUtcOffset = (offsetMinutes) => {
        const sign = offsetMinutes >= 0 ? "+" : "-";
        const abs = Math.abs(offsetMinutes);
        const h = Math.floor(abs / 60);
        const m = abs % 60;
        return m ? `UTC${sign}${h}:${pad(m)}` : `UTC${sign}${h}`;
    };

    const formatHourDiffFromBase = (targetOffsetMin, baseOffsetMin = 420) => {
        const diffMin = targetOffsetMin - baseOffsetMin;
        if (diffMin === 0) return "";
        const sign = diffMin > 0 ? "+" : "-";
        const abs = Math.abs(diffMin);
        const h = Math.floor(abs / 60);
        const m = abs % 60;
        return m ? `${sign}${h}h${pad(m)}` : `${sign}${h}h`;
    };

    const getPeriodMeta = (hour24) => {
        if (hour24 >= 5 && hour24 < 11) return { label: "Sáng", isDay: true };
        if (hour24 >= 11 && hour24 < 14) return { label: "Trưa", isDay: true };
        if (hour24 >= 14 && hour24 < 18) return { label: "Chiều", isDay: true };
        if (hour24 >= 18 && hour24 < 22) return { label: "Tối", isDay: false };
        return { label: "Đêm", isDay: false };
    };

    const formatCoordLabel = (lat, lon, cityName) => {
        const latVal = Number(lat) || 0;
        const lonVal = Number(lon) || 0;
        const latStr = `${Math.abs(latVal).toFixed(2)}°${latVal >= 0 ? "N" : "S"}`;
        const lonStr = `${Math.abs(lonVal).toFixed(2)}°${lonVal >= 0 ? "E" : "W"}`;
        return `${latStr}, ${lonStr} • ${cityName}`;
    };

    // ==================== 3. BẢN ĐỒ THẾ GIỚI SVG CHUYỂN ĐỘNG (world.svg) & VÒNG CUNG MẶT TRỜI ====================
    const projectLatLonToWorldSvg = (lat, lon) => {
        const absLat = Math.min(90, Math.abs(Number(lat) || 0));
        const idx = Math.min(17, Math.floor(absLat / 5));
        const frac = (absLat - idx * 5) / 5;

        const [x1, y1] = ROBINSON_TABLE[idx];
        const [x2, y2] = ROBINSON_TABLE[idx + 1];

        const rx = x1 + (x2 - x1) * frac;
        const ry = (y1 + (y2 - y1) * frac) * (Number(lat) >= 0 ? 1 : -1);

        return {
            x: 989.15 + 5.6266 * rx * (Number(lon) || 0),
            y: 505.2 - 513.68 * ry,
        };
    };

    const collectCountryAliases = (city) => {
        if (!city) return [];
        const cityKey = String(city.id || city.code || "")
            .trim()
            .toLowerCase();
        const countryVnKey = String(city.country || "")
            .trim()
            .toLowerCase();

        const rawList = [
            ...(CITY_COUNTRY_ALIASES[cityKey] || []),
            ...(COUNTRY_VN_ALIASES[countryVnKey] || []),
            city.country_en,
            city.country_code,
        ];

        return Array.from(new Set(rawList.filter(Boolean).map((s) => String(s).trim().toLowerCase())));
    };

    const ensureWorldMapLoaded = () => {
        if (worldMapReadyPromise) return worldMapReadyPromise;

        const canvas = document.getElementById("clock-world-canvas");
        if (!canvas) return Promise.resolve(null);

        worldMapReadyPromise = fetch(WORLD_MAP_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
            })
            .then((svgText) => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(svgText, "image/svg+xml");
                const svg = doc.querySelector("svg");
                if (!svg) return null;

                // Chuẩn hóa viewBox (file gốc SimpleMaps viết chữ thường "viewbox")
                svg.removeAttribute("viewbox");
                svg.setAttribute("viewBox", `0 0 ${WORLD_MAP_WIDTH} ${WORLD_MAP_HEIGHT}`);
                svg.removeAttribute("width");
                svg.removeAttribute("height");
                svg.removeAttribute("fill");
                svg.removeAttribute("stroke");
                svg.removeAttribute("stroke-width");
                svg.classList.add("clock-hero__world-svg");

                // Tạo cụm chấm đỏ radar gắn trực tiếp trong không gian tọa độ SVG
                const SVG_NS = "http://www.w3.org/2000/svg";
                const pinGroup = document.createElementNS(SVG_NS, "g");
                pinGroup.setAttribute("class", "clock-hero__world-pin");
                pinGroup.style.opacity = "0";

                const pulse1 = document.createElementNS(SVG_NS, "circle");
                pulse1.setAttribute("class", "clock-hero__pin-pulse");
                pulse1.setAttribute("cx", "0");
                pulse1.setAttribute("cy", "0");
                pulse1.setAttribute("r", "12");

                const pulse2 = document.createElementNS(SVG_NS, "circle");
                pulse2.setAttribute("class", "clock-hero__pin-pulse clock-hero__pin-pulse--delay");
                pulse2.setAttribute("cx", "0");
                pulse2.setAttribute("cy", "0");
                pulse2.setAttribute("r", "12");

                const halo = document.createElementNS(SVG_NS, "circle");
                halo.setAttribute("class", "clock-hero__pin-halo");
                halo.setAttribute("cx", "0");
                halo.setAttribute("cy", "0");
                halo.setAttribute("r", "11");

                const core = document.createElementNS(SVG_NS, "circle");
                core.setAttribute("class", "clock-hero__pin-core");
                core.setAttribute("cx", "0");
                core.setAttribute("cy", "0");
                core.setAttribute("r", "5.5");

                pinGroup.append(pulse1, pulse2, halo, core);
                svg.appendChild(pinGroup);

                canvas.innerHTML = "";
                canvas.appendChild(svg);

                worldMapSvg = svg;
                worldMapPin = pinGroup;

                window.addEventListener("resize", () => {
                    if (lastFocusedCity) focusWorldMapOnCity(lastFocusedCity, true);
                });

                return svg;
            })
            .catch((err) => {
                console.warn("Không nạp được world.svg:", err);
                return null;
            });

        return worldMapReadyPromise;
    };

    const highlightActiveCountry = (city) => {
        if (!worldMapSvg) return;

        worldMapSvg.querySelectorAll('path[data-active="true"]').forEach((p) => p.removeAttribute("data-active"));

        const aliases = collectCountryAliases(city);
        if (!aliases.length) return;

        worldMapSvg.querySelectorAll("path").forEach((path) => {
            const pId = (path.getAttribute("id") || "").trim().toLowerCase();
            const pName = (path.getAttribute("name") || "").trim().toLowerCase();
            const pClass = (path.getAttribute("class") || "").trim().toLowerCase();

            if (aliases.includes(pId) || aliases.includes(pName) || aliases.includes(pClass)) {
                path.setAttribute("data-active", "true");
            }
        });
    };

    const focusWorldMapOnCity = (city, instant = false) => {
        const mapBg = document.getElementById("clock-map-bg");
        const canvas = document.getElementById("clock-world-canvas");
        if (!mapBg || !canvas || !worldMapSvg || !worldMapPin || !city) return;

        const stageW = mapBg.clientWidth;
        const stageH = mapBg.clientHeight;
        if (!stageW || !stageH) {
            requestAnimationFrame(() => focusWorldMapOnCity(city, instant));
            return;
        }

        const { x, y } = projectLatLonToWorldSvg(city.lat, city.lon);

        // Độ zoom bản đồ: 1.75 = zoom vừa thoáng (3A), có thể nâng lên 2.3 nếu muốn zoom cận (3B)
        const isMobile = stageW < 640;
        const zoom = isMobile ? 1.45 : 1.75;
        const baseScale = Math.max(stageW / WORLD_MAP_WIDTH, stageH / WORLD_MAP_HEIGHT);
        const scale = baseScale * zoom;

        // Chủ động đẩy chấm đỏ & quốc gia ra khoảng trống 2 cánh trái/phải, né cụm số đồng hồ ở giữa
        let targetX;
        let targetY;

        if (isMobile) {
            targetX = stageW * 0.5;
            targetY = stageH * 0.22;
        } else {
            const placeOnRight = x >= 1150;
            const edgeRatio = stageW >= 1024 ? 0.14 : 0.17;
            targetX = stageW * (placeOnRight ? 1 - edgeRatio : edgeRatio);
            targetY = stageH * 0.48;
        }

        const scaledW = WORLD_MAP_WIDTH * scale;
        const scaledH = WORLD_MAP_HEIGHT * scale;

        // Khóa biên để không bao giờ lộ mép trống ngoài bản đồ
        const minTx = Math.min(0, stageW - scaledW);
        const minTy = Math.min(0, stageH - scaledH);

        const tx = Math.min(0, Math.max(minTx, targetX - x * scale));
        const ty = Math.min(0, Math.max(minTy, targetY - y * scale));

        const pinScale = Math.max(0.7, Math.min(1.15, 1 / scale));
        worldMapPin.setAttribute(
            "transform",
            `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${pinScale.toFixed(3)})`,
        );
        worldMapPin.style.opacity = "1";

        if (instant) {
            canvas.classList.add("is-instant");
        } else {
            canvas.classList.remove("is-instant");
        }

        canvas.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

        if (instant) {
            requestAnimationFrame(() => canvas.classList.remove("is-instant"));
        }
    };

    const renderCityVisualBackdrop = (city) => {
        if (!city) return;

        // Giữ cố định icon location-pin ở pill tọa độ (tránh lỗi 404 landmarks)
        const coordIcon = document.getElementById("clock-coord-icon");
        if (coordIcon) {
            coordIcon.onerror = null;
            coordIcon.src = FALLBACK_PIN_ICON;
        }

        setText("clock-coord-text", formatCoordLabel(city.lat, city.lon, city.name));
        const coordBadge = document.getElementById("clock-coord-badge");
        if (coordBadge) {
            const q = encodeURIComponent(city.map_query || `${city.name}, ${city.country}`);
            coordBadge.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
        }

        const isFirstLoad = !lastFocusedCity;
        lastFocusedCity = city;

        ensureWorldMapLoaded().then((svg) => {
            if (!svg || !lastFocusedCity) return;
            highlightActiveCountry(lastFocusedCity);
            focusWorldMapOnCity(lastFocusedCity, isFirstLoad);
        });
    };

    const parseTimeToMinutes = (timeStr, fallbackMinutes) => {
        if (!timeStr || typeof timeStr !== "string") return fallbackMinutes;
        const match = timeStr.match(/(\d{1,2}):(\d{2})/);
        if (!match) return fallbackMinutes;
        return Number(match[1]) * 60 + Number(match[2]);
    };

    const updateSolarArc = (timeZone, sunriseStr = null, sunsetStr = null, zonedParts = null) => {
        const wrap = document.getElementById("clock-solar-wrap");
        const orb = document.getElementById("clock-solar-orb");
        const progressPath = document.getElementById("clock-solar-progress");
        const startLabel = document.getElementById("clock-solar-start");
        const endLabel = document.getElementById("clock-solar-end");
        if (!wrap || !orb || !progressPath) return;

        if (sunriseStr) currentSolarState.sunrise = sunriseStr;
        if (sunsetStr) currentSolarState.sunset = sunsetStr;

        const sunriseMin = parseTimeToMinutes(currentSolarState.sunrise, 360);
        const sunsetMin = parseTimeToMinutes(currentSolarState.sunset, 1080);
        const parts = zonedParts || getZonedDateParts(timeZone || "Asia/Ho_Chi_Minh");
        const nowMin = parts.hour * 60 + parts.minute;

        const isDay = nowMin >= sunriseMin && nowMin <= sunsetMin;
        let progress = 0;

        if (isDay) {
            const dayLength = Math.max(1, sunsetMin - sunriseMin);
            progress = (nowMin - sunriseMin) / dayLength;
            wrap.classList.remove("is-night");
            if (startLabel) startLabel.textContent = currentSolarState.sunrise;
            if (endLabel) endLabel.textContent = currentSolarState.sunset;
        } else {
            const nightLength = Math.max(1, 1440 - sunsetMin + sunriseMin);
            const elapsedNight = nowMin > sunsetMin ? nowMin - sunsetMin : 1440 - sunsetMin + nowMin;
            progress = elapsedNight / nightLength;
            wrap.classList.add("is-night");
            if (startLabel) startLabel.textContent = currentSolarState.sunset;
            if (endLabel) endLabel.textContent = currentSolarState.sunrise;
        }

        const t = Math.min(1, Math.max(0, progress));
        const angle = Math.PI * (1 - t);
        const x = SOLAR_ARC.cx + SOLAR_ARC.rx * Math.cos(angle);
        const y = SOLAR_ARC.cy - SOLAR_ARC.ry * Math.sin(angle);

        orb.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);

        if (t <= 0.005) {
            progressPath.setAttribute("d", "");
        } else {
            const startX = SOLAR_ARC.cx - SOLAR_ARC.rx;
            const startY = SOLAR_ARC.cy;
            progressPath.setAttribute(
                "d",
                `M ${startX} ${startY} A ${SOLAR_ARC.rx} ${SOLAR_ARC.ry} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`,
            );
        }
    };

    // ==================== 4. RENDER DROPDOWN 24 THÀNH PHỐ & DẢI 6 THẺ QUỐC TẾ ====================
    const renderCityDropdownMenu = (query = "") => {
        const menuEl = document.getElementById("clock-loc-menu");
        if (!menuEl || !citiesData.length) return;

        const q = normalizeSearch(query);
        const now = new Date();
        const activeId = activeCityObj?.id || "hcm";

        const filtered = citiesData.filter((c) => {
            if (!q) return true;
            const hay = normalizeSearch(`${c.name} ${c.country} ${c.region || ""} ${(c.landmarks || []).join(" ")}`);
            return hay.includes(q);
        });

        if (!filtered.length) {
            menuEl.innerHTML = `<li class="clock-hero__loc-empty">Không tìm thấy thành phố khớp "${escapeHtml(query)}"</li>`;
            return;
        }

        menuEl.innerHTML = filtered
            .map((c) => {
                const isSel = c.id === activeId;
                const utcLabel = formatUtcOffset(getTimezoneOffsetMinutes(c.tz, now));
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            class="clock-hero__loc-option ${isSel ? "is-selected" : ""}"
                            data-city-id="${escapeHtml(c.id)}"
                            title="${escapeHtml(c.name)}, ${escapeHtml(c.country)} (${utcLabel})"
                        >
                            <span class="clock-hero__loc-opt-main">
                                <strong>${escapeHtml(c.name)}</strong>
                                <em>${escapeHtml(c.country)}</em>
                            </span>
                            <small>${utcLabel}</small>
                        </button>
                    </li>
                `;
            })
            .join("");
    };

    const renderWorldStripCards = () => {
        const gridEl = document.getElementById("clock-world-grid");
        if (!gridEl || !citiesData.length) return;

        const featured = citiesData.filter((c) => c.featured).slice(0, 6);
        const stripCities = featured.length ? [...featured] : citiesData.slice(0, 6);

        if (activeCityObj && !stripCities.some((c) => c.id === activeCityObj.id)) {
            stripCities[stripCities.length - 1] = activeCityObj;
        }

        const activeId = activeCityObj?.id || "hcm";
        const vnOffset = getTimezoneOffsetMinutes("Asia/Ho_Chi_Minh");

        gridEl.innerHTML = stripCities
            .map((c) => {
                const isActive = c.id === activeId;
                const offsetMin = getTimezoneOffsetMinutes(c.tz);
                const utcStr = formatUtcOffset(offsetMin);
                const diffStr = formatHourDiffFromBase(offsetMin, vnOffset);
                const metaLabel = diffStr ? `${diffStr} • ${utcStr}` : utcStr;

                return `
                    <button
                        type="button"
                        class="clock-world-card ${isActive ? "is-active" : ""}"
                        tabindex="${isActive ? "0" : "-1"}"
                        aria-pressed="${isActive}"
                        aria-controls="hero-clock-time"
                        data-city-id="${escapeHtml(c.id)}"
                        data-tz="${escapeHtml(c.tz)}"
                        title="Xem giờ ${escapeHtml(c.name)}, ${escapeHtml(c.country)} (${metaLabel})"
                    >
                        <div class="clock-world-card__top">
                            <span class="clock-world-card__city">${escapeHtml(c.name)}</span>
                            <span class="clock-world-card__utc">${metaLabel}</span>
                        </div>
                        <div class="clock-world-card__bottom">
                            <time class="clock-world-card__time" datetime="00:00" data-world-tz="${escapeHtml(c.tz)}">--:--</time>
                            <span class="clock-world-card__tag" data-world-period="${escapeHtml(c.tz)}">
                                <img
                                    src="./assets/icons/fengshui/hoang-dao.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="clock-world-card__period-icon"
                                />
                                <span>Sáng</span>
                            </span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    const updateWorldClockStrip = (format = "24") => {
        document.querySelectorAll(".clock-world-card").forEach((card) => {
            const tz = card.dataset.tz;
            if (!tz) return;
            const parts = getZonedDateParts(tz);
            const timeEl = card.querySelector("[data-world-tz]");
            const periodEl = card.querySelector("[data-world-period]");
            const period = getPeriodMeta(parts.hour);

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
                const iconEl = periodEl.querySelector("img");
                const txtEl = periodEl.querySelector("span");
                if (iconEl) {
                    iconEl.src = period.isDay
                        ? "./assets/icons/fengshui/hoang-dao.svg"
                        : "./assets/icons/fengshui/hac-dao.svg";
                }
                if (txtEl) txtEl.textContent = period.label;
            }
        });
    };

    // ==================== 5. ĐẾM NGƯỢC SANG CANH GIỜ KẾ TIẾP ====================
    const updateNextBranchCountdown = (parts, dayInfo) => {
        const countdownEl = document.getElementById("clock-next-branch-countdown");
        if (!countdownEl || !dayInfo?.hours12) return;

        const isFirstHour = parts.hour % 2 === 1;
        const totalRemainingSec = (isFirstHour ? 7200 : 3600) - (parts.minute * 60 + parts.second);
        const safeSec = Math.max(1, totalRemainingSec);

        const remH = Math.floor(safeSec / 3600);
        const remM = Math.floor((safeSec % 3600) / 60);
        const remS = safeSec % 60;

        const curIdx = dayInfo.currentBranchIdx;
        let nextHourObj;
        if (curIdx === 11) {
            const tomorrow = new Date(parts.year, parts.month - 1, parts.day + 1);
            const tInfo = window.LunarEngine.getFullDayInfo(
                tomorrow.getDate(),
                tomorrow.getMonth() + 1,
                tomorrow.getFullYear(),
                0,
            );
            nextHourObj = tInfo.hours12[0];
        } else {
            nextHourObj = dayInfo.hours12[curIdx + 1];
        }

        const timePart = remH > 0 ? `${remH}g ${pad(remM)}p ${pad(remS)}s` : `${pad(remM)}p ${pad(remS)}s`;
        const nextFortune = nextHourObj?.isGood ? "Hoàng Đạo" : "Hắc Đạo";
        countdownEl.textContent = `Còn ${timePart} → Giờ ${nextHourObj?.canchi || ""} (${nextFortune})`;
    };

    // ==================== 6. NĂNG LƯỢNG, GỢI Ý HÀNH SỰ & LƯỚI 12 CANH GIỜ ====================
    const updateSelectedHourDetail = (hourObj, dayInfo) => {
        if (!hourObj || !dayInfo) return;

        const userProfile = getUserProfileMeta();
        const guidance = buildHourGuidance(hourObj, dayInfo, userProfile);

        setText("detail-selected-hour-name", `Giờ ${hourObj.canchi} (${hourObj.range})`);
        setText("detail-selected-hour-napam", hourObj.napAm);
        if (dayInfo.directions) {
            setText("detail-selected-directions", `${dayInfo.directions.tai} • ${dayInfo.directions.hy}`);
        }
        setText("detail-selected-solarterm", `${dayInfo.solarTerm} • Trực ${dayInfo.trucObj.name}`);

        const energyCard = document.getElementById("clock-energy-card");
        const energyIcon = document.getElementById("clock-energy-icon");
        const energyBadge = document.getElementById("clock-energy-lucdieu");
        const energyMeter = document.getElementById("clock-energy-meter");

        if (energyCard) energyCard.dataset.element = hourObj.elementKey;
        if (energyIcon) energyIcon.src = `./assets/icons/${hourObj.elementIcon}`;
        setText("clock-energy-label", `Năng lượng Giờ ${hourObj.canchi}`);
        if (energyBadge) {
            energyBadge.textContent = `${hourObj.lucDieuName} • ${hourObj.energyScore}%`;
            energyBadge.dataset.fortune = hourObj.lucDieuGood ? "good" : "bad";
        }
        if (energyMeter) {
            energyMeter.value = hourObj.energyScore;
            energyMeter.textContent = `${hourObj.energyScore}%`;
        }
        setText("clock-energy-desc", `Hành ${hourObj.napAm} • Cung ${hourObj.lucDieuName}: ${hourObj.lucDieuDesc}`);

        const adviceBox = document.getElementById("clock-advice-box");
        const guestCta = document.getElementById("clock-advice-guest-cta");
        if (adviceBox) adviceBox.dataset.verdict = guidance.verdictType;
        setText(
            "clock-advice-title",
            guidance.isPersonalized ? `Gợi ý riêng • Giờ ${hourObj.canchi}` : `Gợi ý hành sự • Giờ ${hourObj.canchi}`,
        );
        setText("clock-advice-verdict", guidance.verdictLabel);
        setText("clock-advice-personal", guidance.summaryLine);
        setText("clock-advice-do", guidance.doText);
        setText("clock-advice-dont", guidance.dontText);
        setText("clock-advice-dir", guidance.directionLine);
        if (guestCta) guestCta.hidden = guidance.isPersonalized;
    };

    const renderZodiacGrid = (dayInfo) => {
        const grid = document.getElementById("clock-zodiac-grid");
        if (!grid || !dayInfo?.hours12) return;

        const userProfile = getUserProfileMeta();
        const activeFilter =
            document.querySelector(".clock-zodiac-section__filter-btn.is-active")?.dataset.hourFilter || "all";
        const focusTargetIdx = selectedBranchIndex !== -1 ? selectedBranchIndex : dayInfo.currentBranchIdx;

        grid.innerHTML = dayInfo.hours12
            .map((h) => {
                const isCurrent = h.index === dayInfo.currentBranchIdx;
                const isSelected = h.index === focusTargetIdx;
                const fortuneKey = h.isGood ? "good" : "bad";
                const fortuneLabel = h.isGood ? "Hoàng Đạo" : "Hắc Đạo";
                const fortuneIconPath = h.isGood
                    ? "./assets/icons/fengshui/hoang-dao.svg"
                    : "./assets/icons/fengshui/hac-dao.svg";
                const isDimmed = activeFilter !== "all" && activeFilter !== fortuneKey;
                const tabIdx = h.index === focusTargetIdx ? "0" : "-1";

                const guidance = buildHourGuidance(h, dayInfo, userProfile);
                const tooltipTag = guidance.isPersonalized
                    ? "Bấm để soi chi tiết ở tầng trên →"
                    : "Bấm để chọn • Đăng nhập để cá nhân hóa →";

                const statusBadgeHtml = isCurrent
                    ? `<span class="clock-zodiac-card__state-pill clock-zodiac-card__state-pill--live">Đang diễn ra</span>`
                    : isSelected
                      ? `<span class="clock-zodiac-card__state-pill clock-zodiac-card__state-pill--view">Đang xem</span>`
                      : "";

                return `
                    <button
                        type="button"
                        class="clock-zodiac-card has-bento-tooltip ${isCurrent ? "is-current" : ""} ${isSelected ? "is-selected" : ""} ${isDimmed ? "is-dimmed" : ""}"
                        tabindex="${tabIdx}"
                        ${isCurrent ? 'aria-current="time"' : ""}
                        aria-controls="clock-energy-card"
                        aria-label="Giờ ${escapeHtml(h.canchi)}, từ ${escapeHtml(h.range)}, ${fortuneLabel}, ${escapeHtml(guidance.verdictLabel)}"
                        data-branch-index="${h.index}"
                        data-branch="${h.key}"
                        data-fortune="${fortuneKey}"
                    >
                        <span class="clock-zodiac-card__bg" aria-hidden="true">
                            <img
                                src="./assets/icons/zodiac/${h.icon}"
                                alt=""
                                class="clock-zodiac-card__img"
                            />
                        </span>

                        <div class="clock-zodiac-card__top" aria-hidden="true">
                            <span class="clock-zodiac-card__name-wrap">
                                <span class="clock-zodiac-card__name">Giờ ${escapeHtml(h.vn)}</span>
                                ${statusBadgeHtml}
                            </span>
                            <span class="clock-zodiac-card__utc">${escapeHtml(h.range)}</span>
                        </div>

                        <div class="clock-zodiac-card__mid" aria-hidden="true">
                            <strong class="clock-zodiac-card__canchi">${escapeHtml(h.canchi)}</strong>
                            <span class="clock-zodiac-card__element-tag">
                                ${escapeHtml(h.napAm)} • ${h.energyScore}%
                            </span>
                        </div>

                        <div class="clock-zodiac-card__bottom" aria-hidden="true">
                            <span class="clock-zodiac-card__lucdieu">${escapeHtml(h.lucDieuName)}</span>
                            <span class="clock-zodiac-card__fortune clock-zodiac-card__fortune--${fortuneKey}">
                                <img
                                    src="${fortuneIconPath}"
                                    alt=""
                                    class="clock-zodiac-card__dao-icon"
                                    data-dao-type="${fortuneKey}"
                                />
                                <span>${fortuneLabel}</span>
                            </span>
                        </div>

                        <span class="bento-tooltip clock-advice-tooltip" role="tooltip">
                            ${buildAdviceTooltipInnerHtml(h, guidance, tooltipTag)}
                        </span>
                    </button>
                `;
            })
            .join("");

        const syncCardTooltipPlacement = (cardEl) => {
            if (!cardEl) return;
            const headerEl = document.getElementById("header");
            const headerBottom = headerEl ? headerEl.getBoundingClientRect().bottom : 84;
            const rect = cardEl.getBoundingClientRect();
            const spaceAbove = rect.top - headerBottom;
            // Nếu khoảng trống phía trên thẻ < 250px -> lật tooltip xuống dưới để không đè Header
            cardEl.classList.toggle("is-tooltip-bottom", spaceAbove < 250);
        };

        const cards = Array.from(grid.querySelectorAll(".clock-zodiac-card"));
        cards.forEach((card, idx) => {
            card.addEventListener("mouseenter", () => syncCardTooltipPlacement(card));
            card.addEventListener("focusin", () => syncCardTooltipPlacement(card));
            card.onclick = () => {
                selectedBranchIndex = Number(card.dataset.branchIndex);
                const chosen = dayInfo.hours12[selectedBranchIndex];
                updateSelectedHourDetail(chosen, dayInfo);
                renderZodiacGrid(dayInfo);
                syncClockUrl(
                    activeCityObj?.id || "hcm",
                    selectedBranchIndex === dayInfo.currentBranchIdx ? "" : chosen?.key || "",
                );
            };

            card.onkeydown = (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectedBranchIndex = Number(cards[nextIdx].dataset.branchIndex);
                    const chosen = dayInfo.hours12[selectedBranchIndex];
                    updateSelectedHourDetail(chosen, dayInfo);
                    renderZodiacGrid(dayInfo);
                    syncClockUrl(
                        activeCityObj?.id || "hcm",
                        selectedBranchIndex === dayInfo.currentBranchIdx ? "" : chosen?.key || "",
                    );
                    grid.querySelector(`[data-branch-index="${selectedBranchIndex}"]`)?.focus();
                }
            };
        });
    };

    // ==================== 7. MODAL GIẢI THÍCH 4 TRỤ & HÀNH SỰ CÁ NHÂN HÓA ====================
    let lastFocusedBeforePillarModal = null;

    const closePillarModal = () => {
        const modal = document.getElementById("clock-pillar-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-clock-overlay-open");
        document.body.classList.remove("is-clock-overlay-open");
        document.body.style.overflow = "";
        if (lastFocusedBeforePillarModal && typeof lastFocusedBeforePillarModal.focus === "function") {
            lastFocusedBeforePillarModal.focus();
            lastFocusedBeforePillarModal = null;
        }
    };

    const openPillarModal = (pillarKey, customHourObj = null) => {
        const modal = document.getElementById("clock-pillar-modal");
        if (!modal || !latestClockContext) return;
        lastFocusedBeforePillarModal = document.activeElement;

        const { parts, dayInfo, currentHourInfo } = latestClockContext;
        const targetHour = customHourObj || currentHourInfo;
        const userProfile = getUserProfileMeta();
        const isoDate = `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`;
        const visualEl = document.getElementById("clock-pillar-modal-visual");
        const pillsEl = document.getElementById("clock-pillar-modal-pills");
        const linkEl = document.getElementById("clock-pillar-modal-link");

        let category = "Bát Tự Tứ Trụ Tức Thời";
        let title = "";
        let iconPath = "";
        let iconCaption = "";
        let pills = [];
        let desc = "";
        let adviceTitle = "Gợi ý ứng dụng & Hướng xuất hành";
        let advice = "";
        let ctaHref = `./bazi.html?date=${isoDate}&hour=${targetHour?.key || "ty"}`;
        let ctaLabel = "Mở trọn lá số Bát Tự cho khoảnh khắc này";

        if ((pillarKey === "hour" || pillarKey === "advice") && targetHour) {
            const g = buildHourGuidance(targetHour, dayInfo, userProfile);
            category = g.isPersonalized ? `Hành sự cá nhân hóa • ${userProfile.shortName}` : "Trụ Giờ & Gợi Ý Hành Sự";
            title = `Giờ ${targetHour.canchi} (${targetHour.range})`;
            iconPath = `./assets/icons/zodiac/${targetHour.icon}`;
            iconCaption = `Canh giờ ${targetHour.vn}`;
            pills = [
                g.verdictLabel,
                targetHour.isGood ? "Giờ Hoàng Đạo" : "Giờ Hắc Đạo",
                `${targetHour.napAm} • ${targetHour.lucDieuName} (${targetHour.energyScore}%)`,
            ];
            desc = `${g.summaryLine} Nên làm: ${g.doText}. Nên tránh: ${g.dontText}.`;
            adviceTitle = g.isPersonalized
                ? "Hướng cát lành & Ứng dụng cho bản mệnh của bạn"
                : "Hướng xuất hành & Mẹo cá nhân hóa";
            advice = g.isPersonalized
                ? `Phương vị giờ: ${g.directionLine}. ${targetHour.lucDieuDesc}`
                : `Phương vị giờ: ${g.directionLine}. Đăng nhập và cập nhật ngày sinh tại trang Hồ sơ để nhận đánh giá ngắn gọn theo đúng tuổi & bản mệnh của riêng bạn.`;
            ctaHref = g.isPersonalized ? `./day.html?date=${isoDate}` : `./sign-in.html`;
            ctaLabel = g.isPersonalized ? "Xem đầy đủ 12 canh giờ ngày hôm nay" : "Đăng nhập để cá nhân hóa theo tuổi";
        } else if (pillarKey === "day") {
            const fortuneLabel =
                dayInfo.fortuneStatus === "good"
                    ? "Ngày Hoàng Đạo"
                    : dayInfo.fortuneStatus === "bad"
                      ? "Ngày Hắc Đạo"
                      : "Ngày Bình Thường";
            category = "Trụ Ngày (Nhật Chủ) • Trọng tâm trong ngày";
            title = `Ngày ${dayInfo.dayCanChi} (${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ÂL)`;
            iconPath = `./assets/icons/zodiac/${dayInfo.zodiacFile}.svg`;
            iconCaption = `Ngày ${dayInfo.dayCanChi}`;
            pills = [fortuneLabel, `Nạp âm: ${dayInfo.dayNapAm}`, `Trực ${dayInfo.trucObj.name}`];
            desc = `Trụ Ngày là trung tâm của Tứ Trụ, quyết định năng lượng chủ đạo suốt 24 giờ hôm nay (${dayInfo.elementInfo.label}). Hôm nay thuộc Trực ${dayInfo.trucObj.name}: ${dayInfo.trucObj.desc}`;
            advice = `Tuổi hợp hôm nay: ${dayInfo.ageHarmony.good} • Tuổi xung cần lưu ý: ${dayInfo.ageHarmony.bad}. Hướng xuất hành tốt: Tài Thần ${dayInfo.directions.tai}, Hỷ Thần ${dayInfo.directions.hy}.`;
            ctaHref = `./day.html?date=${isoDate}`;
            ctaLabel = "Mở trang Chi Tiết Ngày hôm nay";
        } else if (pillarKey === "month") {
            const seasonLabel = SEASON_BY_LUNAR_MONTH(dayInfo.lunarMonth);
            category = "Trụ Tháng (Nguyệt Lệnh) • Khí tiết theo mùa";
            title = `Tháng ${dayInfo.monthCanChi} (Tháng ${dayInfo.lunarMonth} ÂL)`;
            iconPath = `./assets/icons/zodiac/${dayInfo.monthZodiacFile}.svg`;
            iconCaption = `${seasonLabel} • Tiết ${dayInfo.solarTerm}`;
            pills = [
                dayInfo.isFullMonth ? "Tháng Đủ (30 ngày)" : "Tháng Thiếu (29 ngày)",
                `Nạp âm: ${dayInfo.monthNapAm}`,
                `Tiết ${dayInfo.solarTerm}`,
            ];
            desc = `Trụ Tháng (Nguyệt Lệnh) nắm giữ tiết khí và độ vượng suy của Ngũ Hành trong suốt cả tháng. Hiện đang là tháng ${dayInfo.monthCanChi}, nạp âm ${dayInfo.monthNapAm}, rơi vào tiết ${dayInfo.solarTerm} (${seasonLabel}).`;
            advice = `Hiểu Nguyệt Lệnh giúp bạn sắp xếp kế hoạch trung hạn, công việc kinh doanh và chế độ dưỡng sinh hài hòa theo thời tiết tự nhiên.`;
            ctaHref = `./index.html?date=${isoDate}`;
            ctaLabel = "Xem tổng quan Lịch Tháng này";
        } else {
            const animalName = ANIMAL_VN_NAMES[dayInfo.yearChiIdx] || "Con Ngựa";
            category = "Trụ Năm (Niên Trụ) • Đại vận cả năm";
            title = `Năm ${dayInfo.yearCanChi} (${dayInfo.lunarYear})`;
            iconPath = `./assets/icons/zodiac/${dayInfo.yearZodiacFile}.svg`;
            iconCaption = `Sinh tiêu: ${animalName}`;
            pills = [`Năm ${dayInfo.lunarYear}`, `Nạp âm: ${dayInfo.yearNapAm}`, animalName];
            desc = `Trụ Năm (Niên Trụ) phản ánh bức tranh vận khí tổng thể trong suốt 12 tháng của năm ${dayInfo.yearCanChi}, mang nạp âm ${dayInfo.yearNapAm}.`;
            advice = `Kết hợp Trụ Năm cùng ngày giờ sinh cá nhân trên trang Bát Tự để xem độ tương sinh – tương khắc và định hướng mục tiêu lớn trong năm.`;
            ctaHref = `./year.html`;
            ctaLabel = "Xem Lịch Tổng Hợp 12 Tháng";
        }

        setText("clock-pillar-modal-category", category);
        setText("clock-pillar-modal-title", title);
        setText("clock-pillar-modal-desc", desc);
        setText("clock-pillar-modal-advice-title", adviceTitle);
        setText("clock-pillar-modal-advice", advice);
        setText("clock-pillar-modal-link-label", ctaLabel);
        if (linkEl) linkEl.href = ctaHref;

        if (visualEl) {
            visualEl.dataset.modalKind = "time";
            visualEl.innerHTML = `<img src="${iconPath}" alt="" /><strong>${escapeHtml(iconCaption)}</strong>`;
        }

        if (pillsEl) {
            pillsEl.innerHTML = pills
                .map(
                    (p, i) =>
                        `<span class="day-term-modal__pill ${i === 0 ? "day-term-modal__pill--highlight" : ""}">${escapeHtml(p)}</span>`,
                )
                .join("");
        }

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "clock-pillar-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-clock-overlay-open");
        document.body.classList.add("is-clock-overlay-open");
        document.getElementById("clock-pillar-modal-close")?.focus();
    };

    // ==================== 8. THỜI TIẾT & MẶT TRỜI MỌC/LẶN (Open-Meteo) ====================
    const fetchWeatherAndSun = async (lat, lon, tz, cityId) => {
        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=${encodeURIComponent(tz)}`;
            const res = await fetch(url);
            if (!res.ok) return;
            const data = await res.json();

            // Chặn ghi đè nếu người dùng đã bấm đổi sang thành phố khác khi API đang tải
            if (cityId && activeCityObj && activeCityObj.id !== cityId) return;

            if (data.current_weather) {
                const temp = Math.round(data.current_weather.temperature);
                const isDay = data.current_weather.is_day === 1;
                setText("clock-weather-temp", `${temp}°C`);
                const iconEl = document.getElementById("clock-weather-icon");
                if (iconEl) {
                    iconEl.src = isDay
                        ? "./assets/icons/fengshui/hoang-dao.svg"
                        : "./assets/icons/fengshui/hac-dao.svg";
                }
            }

            if (data.daily?.sunrise?.[0] && data.daily?.sunset?.[0]) {
                const rise = data.daily.sunrise[0].split("T")[1];
                const set = data.daily.sunset[0].split("T")[1];
                const [rH, rM] = rise.split(":").map(Number);
                const [sH, sM] = set.split(":").map(Number);
                const totalMins = sH * 60 + sM - (rH * 60 + rM);
                const dH = Math.floor(totalMins / 60);
                const dM = totalMins % 60;
                setText("clock-sun-times", `${rise} - ${set} (${dH}h ${pad(dM)}m)`);
                updateSolarArc(tz, rise, set);
            }
        } catch (err) {
            // Giữ giá trị mặc định nếu không có kết nối mạng
        }
    };

    // ==================== 9. KHỞI TẠO TOÀN TRANG ĐỒNG HỒ ====================
    const loadCitiesData = async () => {
        try {
            const res = await fetch("./api/world-cities.json");
            if (res.ok) {
                const json = await res.json();
                if (Array.isArray(json) && json.length) return json;
            }
        } catch (err) {
            // Dùng danh sách dự phòng
        }
        return DEFAULT_CITIES_FALLBACK;
    };

    const initClockPage = async () => {
        const rootEl = document.getElementById("clock-calendar-root");
        const app = document.getElementById("clock-bento-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        citiesData = await loadCitiesData();

        const params = new URLSearchParams(window.location.search);
        const cityParam = params.get("city") || "hcm";
        const branchParam = params.get("branch") || "";

        activeCityObj = citiesData.find((c) => c.id === cityParam) || citiesData[0];

        if (branchParam) {
            const branchKeys = [
                "ty",
                "suu",
                "dan",
                "mao",
                "thin",
                "ty_snake",
                "ngo",
                "mui",
                "than",
                "dau",
                "tuat",
                "hoi",
            ];
            const foundIdx = branchKeys.indexOf(branchParam);
            if (foundIdx !== -1) selectedBranchIndex = foundIdx;
        }

        const refreshHeroBranchTooltip = (currentHourInfo, dayInfo) => {
            const tooltipEl = document.getElementById("clock-branch-tooltip");
            if (!tooltipEl || !currentHourInfo || !dayInfo) return;
            const userProfile = getUserProfileMeta();
            const guidance = buildHourGuidance(currentHourInfo, dayInfo, userProfile);
            tooltipEl.innerHTML = buildAdviceTooltipInnerHtml(
                currentHourInfo,
                guidance,
                "Bấm để mở hộp thoại luận giải đầy đủ →",
            );
        };

        const tickClock = () => {
            const tz = app.dataset.timezone || activeCityObj?.tz || "Asia/Ho_Chi_Minh";
            const format = app.dataset.activeFormat || "24";
            const parts = getZonedDateParts(tz);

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

            updateSolarArc(tz, null, null, parts);
            updateWorldClockStrip(format);

            const currentBranchIdx = window.LunarEngine.getBranchIndexFromHour(parts.hour);
            const branchRenderKey = `${parts.year}-${parts.month}-${parts.day}-${currentBranchIdx}-${tz}`;

            if (branchRenderKey !== lastRenderedBranchKey) {
                lastRenderedBranchKey = branchRenderKey;
                const dayInfo = window.LunarEngine.getFullDayInfo(parts.day, parts.month, parts.year, parts.hour);
                const currentHourInfo = dayInfo.hours12[currentBranchIdx];
                latestClockContext = { parts, dayInfo, currentHourInfo };

                const statusPill = document.getElementById("clock-branch-pill");
                const statusIcon = document.getElementById("clock-branch-status-icon");
                if (statusPill && currentHourInfo) {
                    statusPill.dataset.fortune = currentHourInfo.isGood ? "good" : "bad";
                }
                if (statusIcon && currentHourInfo) {
                    statusIcon.src = currentHourInfo.isGood
                        ? "./assets/icons/fengshui/hoang-dao.svg"
                        : "./assets/icons/fengshui/hac-dao.svg";
                }
                if (currentHourInfo) {
                    setText(
                        "clock-branch-status-text",
                        `Đang là Giờ ${currentHourInfo.canchi} • ${currentHourInfo.isGood ? "Hoàng Đạo" : "Hắc Đạo"}`,
                    );
                    refreshHeroBranchTooltip(currentHourInfo, dayInfo);
                }

                const solarDateEl = document.getElementById("clock-meta-solar-date");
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
                setText(
                    "clock-meta-lunar-date",
                    `Âm lịch: ${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ${dayInfo.yearCanChi}`,
                );

                // Cập nhật 4 Ô Bento Tứ Trụ
                if (currentHourInfo) {
                    const hourIconPath = `./assets/icons/zodiac/${currentHourInfo.icon}`;
                    setText("pillar-hour-range", currentHourInfo.range);
                    setText("pillar-hour-canchi", currentHourInfo.canchi);
                    setText(
                        "pillar-hour-lucdieu",
                        `Cung: ${currentHourInfo.lucDieuName} (${currentHourInfo.energyScore}%)`,
                    );
                    setText("pillar-hour-napam", `Hành: ${currentHourInfo.napAm}`);
                    setText("pillar-hour-fortune", currentHourInfo.isGood ? "Hoàng Đạo" : "Hắc Đạo");
                    document.getElementById("pillar-hour-icon")?.setAttribute("src", hourIconPath);
                    document.getElementById("pillar-hour-bg")?.setAttribute("src", hourIconPath);
                }

                const dayZodiacPath = `./assets/icons/zodiac/${dayInfo.zodiacFile}.svg`;
                setText("pillar-day-truc", `Trực: ${dayInfo.trucObj.name}`);
                setText("pillar-day-canchi", dayInfo.dayCanChi);
                setText("pillar-day-element-sub", dayInfo.elementInfo.label);
                setText("pillar-day-napam", `Hành: ${dayInfo.dayNapAm}`);
                setText("pillar-day-lunar", `Ngày ${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ÂL`);
                document.getElementById("pillar-day-icon")?.setAttribute("src", dayZodiacPath);
                document.getElementById("pillar-day-bg")?.setAttribute("src", dayZodiacPath);

                const monthZodiacPath = `./assets/icons/zodiac/${dayInfo.monthZodiacFile}.svg`;
                setText("pillar-month-num", `Tháng ${dayInfo.lunarMonth} ÂL (${dayInfo.isFullMonth ? "Đủ" : "Thiếu"})`);
                setText("pillar-month-canchi", dayInfo.monthCanChi);
                setText("pillar-month-term-sub", `Tiết ${dayInfo.solarTerm}`);
                setText("pillar-month-napam", `Hành: ${dayInfo.monthNapAm}`);
                setText("pillar-month-season", SEASON_BY_LUNAR_MONTH(dayInfo.lunarMonth));
                document.getElementById("pillar-month-icon")?.setAttribute("src", monthZodiacPath);
                document.getElementById("pillar-month-bg")?.setAttribute("src", monthZodiacPath);

                const yearZodiacPath = `./assets/icons/zodiac/${dayInfo.yearZodiacFile}.svg`;
                const yearAnimalName = ANIMAL_VN_NAMES[dayInfo.yearChiIdx] || "Con Ngựa";
                setText("pillar-year-solar", `Năm ${dayInfo.lunarYear}`);
                setText("pillar-year-canchi", dayInfo.yearCanChi);
                setText("pillar-year-animal-sub", `Sinh tiêu: ${yearAnimalName}`);
                setText("pillar-year-napam", `Hành: ${dayInfo.yearNapAm}`);
                setText("pillar-year-badge", yearAnimalName);
                document.getElementById("pillar-year-icon")?.setAttribute("src", yearZodiacPath);
                document.getElementById("pillar-year-bg")?.setAttribute("src", yearZodiacPath);

                const targetHour = selectedBranchIndex !== -1 ? dayInfo.hours12[selectedBranchIndex] : currentHourInfo;
                updateSelectedHourDetail(targetHour, dayInfo);
                renderZodiacGrid(dayInfo);

                const announcer = document.getElementById("clock-sr-announcer");
                if (announcer && currentHourInfo) {
                    announcer.textContent = `Đang xem giờ ${activeCityObj?.name || tz}, Giờ ${currentHourInfo.canchi}, ${currentHourInfo.isGood ? "Giờ Hoàng Đạo" : "Giờ Hắc Đạo"}`;
                }
            }

            if (latestClockContext?.dayInfo) {
                updateNextBranchCountdown(parts, latestClockContext.dayInfo);
            }
        };

        const applyCitySelection = (cityObj, { syncUrl = true, resetBranch = true } = {}) => {
            if (!cityObj) return;
            activeCityObj = cityObj;

            app.dataset.activeCity = cityObj.id;
            app.dataset.timezone = cityObj.tz;

            // Reset tạm giờ mọc–lặn trong lúc chờ Open-Meteo trả về cho thành phố mới
            currentSolarState = { sunrise: "06:00", sunset: "18:00" };

            const utcLabel = formatUtcOffset(getTimezoneOffsetMinutes(cityObj.tz));
            setText("clock-loc-label", `${cityObj.name}, ${cityObj.country}`);
            const cityHeading = document.getElementById("clock-city-heading");
            if (cityHeading) {
                cityHeading.innerHTML = `${escapeHtml(cityObj.name)},<br />${escapeHtml(cityObj.country)}`;
            }
            setText("clock-meta-utc", utcLabel);
            setText(
                "clock-city-advice",
                `"${cityObj.quote || "Thuận thiên hành sự, chọn đúng thời cơ. Mọi việc khởi đầu vào giờ lành đều hanh thông."}"`,
            );

            const mapLink = document.getElementById("clock-city-map-link");
            if (mapLink) {
                const q = encodeURIComponent(cityObj.map_query || `${cityObj.name}, ${cityObj.country}`);
                mapLink.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
            }

            document.getElementById("schema-lat")?.setAttribute("content", String(cityObj.lat));
            document.getElementById("schema-lon")?.setAttribute("content", String(cityObj.lon));

            renderCityVisualBackdrop(cityObj);
            renderCityDropdownMenu(document.getElementById("clock-loc-search")?.value || "");
            renderWorldStripCards();

            if (resetBranch) selectedBranchIndex = -1;
            if (syncUrl) syncClockUrl(cityObj.id, "");

            lastRenderedBranchKey = "";
            tickClock();
            fetchWeatherAndSun(cityObj.lat, cityObj.lon, cityObj.tz, cityObj.id);
        };

        // Sự kiện 12h / 24h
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

        // Bấm vào pill trạng thái giờ hiện tại hoặc nút "Luận giải đầy đủ" -> Mở Modal hành sự
        document.getElementById("clock-branch-pill")?.addEventListener("click", () => {
            if (latestClockContext?.currentHourInfo) {
                openPillarModal("advice", latestClockContext.currentHourInfo);
            }
        });

        document.getElementById("clock-advice-modal-btn")?.addEventListener("click", () => {
            if (!latestClockContext?.dayInfo) return;
            const targetHour =
                selectedBranchIndex !== -1
                    ? latestClockContext.dayInfo.hours12[selectedBranchIndex]
                    : latestClockContext.currentHourInfo;
            openPillarModal("advice", targetHour);
        });

        // Sự kiện Dropdown Khu vực + Tìm kiếm (Bottom Sheet trên Mobile, không tự bật bàn phím ảo)
        const locDropdown = document.getElementById("clock-loc-dropdown");
        const locSearch = document.getElementById("clock-loc-search");
        const locMenu = document.getElementById("clock-loc-menu");

        if (locDropdown) {
            const summary = locDropdown.querySelector("summary");
            const isMobileClock = () =>
                window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

            const ensureClockBackdrop = () => {
                let bd = document.getElementById("clock-sheet-backdrop");
                if (!bd) {
                    bd = document.createElement("div");
                    bd.id = "clock-sheet-backdrop";
                    bd.className = "clock-sheet-backdrop";
                    bd.setAttribute("aria-hidden", "true");
                    bd.addEventListener("click", () => locDropdown.removeAttribute("open"));
                    document.body.appendChild(bd);
                }
                return bd;
            };

            const syncClockCitySheet = () => {
                const isOpen = locDropdown.open;
                const isSheet = isOpen && isMobileClock();
                const heroCard = locDropdown.closest(".clock-hero");
                const bd = isSheet ? ensureClockBackdrop() : document.getElementById("clock-sheet-backdrop");

                // Ẩn toàn bộ tooltip ngay khi dropdown thành phố mở (tránh đè & chặn click)
                app.classList.toggle("has-open-loc-dropdown", isOpen);
                heroCard?.classList.toggle("has-open-clock-sheet", isSheet);
                bd?.classList.toggle("is-active", isSheet);
                document.documentElement.classList.toggle("is-clock-overlay-open", isSheet);
                document.body.classList.toggle("is-clock-overlay-open", isSheet);
            };

            // Tạm ẩn tooltip ngay khi chuột tiến vào vùng nút chọn thành phố
            locDropdown.addEventListener("mouseenter", () => app.classList.add("is-loc-hovered"));
            locDropdown.addEventListener("mouseleave", () => app.classList.remove("is-loc-hovered"));
            locDropdown.addEventListener("focusin", () => app.classList.add("is-loc-hovered"));
            locDropdown.addEventListener("focusout", (e) => {
                if (!locDropdown.contains(e.relatedTarget)) {
                    app.classList.remove("is-loc-hovered");
                }
            });

            locDropdown.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(locDropdown.open));
                syncClockCitySheet();
                if (locDropdown.open) {
                    window.dispatchEvent(
                        new CustomEvent("ui:close-overlays", {
                            detail: { except: "clock-loc", source: locDropdown },
                        }),
                    );
                    renderCityDropdownMenu(locSearch?.value || "");
                    if (!isMobileClock()) {
                        setTimeout(() => locSearch?.focus(), 40);
                    }
                }
            };

            // Đóng dropdown khi click ra ngoài hoặc bấm phím Esc trên Desktop
            document.addEventListener("click", (e) => {
                if (!locDropdown.open) return;
                const clickPath = typeof e.composedPath === "function" ? e.composedPath() : [];
                if (!locDropdown.contains(e.target) && !clickPath.includes(locDropdown)) {
                    locDropdown.removeAttribute("open");
                }
            });
            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && locDropdown.open) {
                    locDropdown.removeAttribute("open");
                    summary?.focus();
                }
            });

            window.addEventListener("ui:close-overlays", (e) => {
                if (e.detail?.except !== "clock-loc" && locDropdown.open) {
                    locDropdown.removeAttribute("open");
                }
            });
            window.addEventListener("resize", syncClockCitySheet);
        }

        locSearch?.addEventListener("input", () => {
            renderCityDropdownMenu(locSearch.value);
        });

        locMenu?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-city-id]");
            if (!opt) return;
            const found = citiesData.find((c) => c.id === opt.dataset.cityId);
            if (found) applyCitySelection(found);
            if (locSearch) locSearch.value = "";
            locDropdown?.removeAttribute("open");
        });

        // Dải 6 Thẻ Giờ Quốc Tế
        const worldGrid = document.getElementById("clock-world-grid");
        worldGrid?.addEventListener("click", (e) => {
            const card = e.target.closest(".clock-world-card");
            if (!card) return;
            const found = citiesData.find((c) => c.id === card.dataset.cityId);
            if (found) applyCitySelection(found);
        });

        worldGrid?.addEventListener("keydown", (e) => {
            const card = e.target.closest(".clock-world-card");
            if (!card) return;
            const cards = Array.from(worldGrid.querySelectorAll(".clock-world-card"));
            const idx = cards.indexOf(card);
            let nextIdx = -1;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % cards.length;
            if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + cards.length) % cards.length;
            if (nextIdx !== -1) {
                e.preventDefault();
                const target = cards[nextIdx];
                const found = citiesData.find((c) => c.id === target.dataset.cityId);
                if (found) {
                    applyCitySelection(found);
                    worldGrid.querySelector(`[data-city-id="${found.id}"]`)?.focus();
                }
            }
        });

        // Bộ lọc Hoàng Đạo / Hắc Đạo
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

        // Mở Modal giải thích 4 Trụ Tứ Trụ
        app.querySelectorAll("[data-pillar-modal]").forEach((card) => {
            card.addEventListener("click", () => openPillarModal(card.dataset.pillarModal));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openPillarModal(card.dataset.pillarModal);
                }
            });
        });

        document.getElementById("clock-pillar-modal-close")?.addEventListener("click", closePillarModal);
        document.getElementById("clock-pillar-modal-cancel")?.addEventListener("click", closePillarModal);
        document.getElementById("clock-pillar-modal-backdrop")?.addEventListener("click", closePillarModal);
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("clock-pillar-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closePillarModal();
        });
        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "clock-pillar-modal") closePillarModal();
        });

        // Tự cập nhật lại gợi ý hành sự ngay lập tức khi đăng nhập / đăng xuất / đổi Profile
        const handleProfileChanged = () => {
            if (!latestClockContext?.dayInfo) return;
            const { dayInfo, currentHourInfo } = latestClockContext;
            const targetHour = selectedBranchIndex !== -1 ? dayInfo.hours12[selectedBranchIndex] : currentHourInfo;
            refreshHeroBranchTooltip(currentHourInfo, dayInfo);
            updateSelectedHourDetail(targetHour, dayInfo);
            renderZodiacGrid(dayInfo);
        };

        window.addEventListener("reminder-updated", handleProfileChanged);
        window.addEventListener("storage", (e) => {
            if (e.key === USER_STORAGE_KEY) handleProfileChanged();
        });

        applyCitySelection(activeCityObj, { syncUrl: false, resetBranch: false });

        if (clockInterval) clearInterval(clockInterval);
        clockInterval = setInterval(tickClock, 1000);
    };

    document.addEventListener("DOMContentLoaded", initClockPage);
    window.addEventListener("template-loaded", initClockPage);
})();
