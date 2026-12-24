// assets/js/phitinh-engine.js
// Lõi toán học Huyền Không Phi Tinh (100% Client-side, độc lập & tương thích LunarEngine / ReminderEngine):
// - Chế độ 1: Thời Không Phi Tinh (Niên - Nguyệt - Nhật - Thời) chuẩn Lập Xuân, 12 Tiết lệnh & Nhị Chí (Đông/Hạ Chí)
// - Chế độ 2: Tinh Bàn Nhà Ở (Vận 1–9, 24 Sơn hướng, tự động nhận diện Kiêm hướng, hỗ trợ Hạ Quái & Thế Quái Thẩm Thị)
// - Tự nhận diện 4 Đại Cách Cục, Hợp Thập, Phục Ngâm / Phản Ngâm & Cá nhân hóa theo Cung Phi Bát Trạch từ Profile
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";

    // Thứ tự chuẩn 9 cung theo vòng Lượng Thiên Xích (5 -> 6 -> 7 -> 8 -> 9 -> 1 -> 2 -> 3 -> 4)
    const LUOSHU_ORDER = [5, 6, 7, 8, 9, 1, 2, 3, 4];

    // Thứ tự hiển thị lưới 3x3 (Nam trên, Bắc dưới)
    const GRID_LUOSHU_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6];

    const PALACE_ID_BY_LUOSHU = {
        1: "N",
        2: "SW",
        3: "E",
        4: "SE",
        5: "C",
        6: "NW",
        7: "W",
        8: "NE",
        9: "S",
    };

    const PALACE_NAME_BY_LUOSHU = {
        1: "Chính Bắc",
        2: "Tây Nam",
        3: "Chính Đông",
        4: "Đông Nam",
        5: "Trung Cung",
        6: "Tây Bắc",
        7: "Chính Tây",
        8: "Đông Bắc",
        9: "Chính Nam",
    };

    const CAN_NAMES = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI_NAMES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    // 12 Tiết lệnh khởi đầu 12 tháng Phong Thủy (kinh độ Mặt Trời)
    // Tháng 1 (Dần) = 315° (Lập Xuân), ..., Tháng 11 (Tý) = 255° (Đại Tuyết), Tháng 12 (Sửu) = 285° (Tiểu Hàn)
    const TIET_NAMES = [
        "Lập Xuân",
        "Kinh Trập",
        "Thanh Minh",
        "Lập Hạ",
        "Mang Chủng",
        "Tiểu Thử",
        "Lập Thu",
        "Bạch Lộ",
        "Hàn Lộ",
        "Lập Đông",
        "Đại Tuyết",
        "Tiểu Hàn",
    ];

    // Bảng Tam Nguyên Long & Âm Dương 24 Sơn (Thẩm Thị Huyền Không Học)
    // palaceLuoshu: 1=Khảm, 8=Cấn, 3=Chấn, 4=Tốn, 9=Ly, 2=Khôn, 7=Đoài, 6=Càn
    const MOUNTAINS_FALLBACK = [
        {
            index: 0,
            name: "Tý",
            hanzi: "子",
            palaceLuoshu: 1,
            palaceId: "N",
            yuanLong: "thien",
            polarity: "yin",
            centerDeg: 0,
            substituteStar: 1,
        },
        {
            index: 1,
            name: "Quý",
            hanzi: "癸",
            palaceLuoshu: 1,
            palaceId: "N",
            yuanLong: "nhan",
            polarity: "yin",
            centerDeg: 15,
            substituteStar: 1,
        },
        {
            index: 2,
            name: "Sửu",
            hanzi: "丑",
            palaceLuoshu: 8,
            palaceId: "NE",
            yuanLong: "dia",
            polarity: "yin",
            centerDeg: 30,
            substituteStar: 7,
        },
        {
            index: 3,
            name: "Cấn",
            hanzi: "艮",
            palaceLuoshu: 8,
            palaceId: "NE",
            yuanLong: "thien",
            polarity: "yang",
            centerDeg: 45,
            substituteStar: 7,
        },
        {
            index: 4,
            name: "Dần",
            hanzi: "寅",
            palaceLuoshu: 8,
            palaceId: "NE",
            yuanLong: "nhan",
            polarity: "yang",
            centerDeg: 60,
            substituteStar: 9,
        },
        {
            index: 5,
            name: "Giáp",
            hanzi: "甲",
            palaceLuoshu: 3,
            palaceId: "E",
            yuanLong: "dia",
            polarity: "yang",
            centerDeg: 75,
            substituteStar: 1,
        },
        {
            index: 6,
            name: "Mão",
            hanzi: "卯",
            palaceLuoshu: 3,
            palaceId: "E",
            yuanLong: "thien",
            polarity: "yin",
            centerDeg: 90,
            substituteStar: 2,
        },
        {
            index: 7,
            name: "Ất",
            hanzi: "乙",
            palaceLuoshu: 3,
            palaceId: "E",
            yuanLong: "nhan",
            polarity: "yin",
            centerDeg: 105,
            substituteStar: 2,
        },
        {
            index: 8,
            name: "Thìn",
            hanzi: "辰",
            palaceLuoshu: 4,
            palaceId: "SE",
            yuanLong: "dia",
            polarity: "yin",
            centerDeg: 120,
            substituteStar: 6,
        },
        {
            index: 9,
            name: "Tốn",
            hanzi: "巽",
            palaceLuoshu: 4,
            palaceId: "SE",
            yuanLong: "thien",
            polarity: "yang",
            centerDeg: 135,
            substituteStar: 6,
        },
        {
            index: 10,
            name: "Tỵ",
            hanzi: "巳",
            palaceLuoshu: 4,
            palaceId: "SE",
            yuanLong: "nhan",
            polarity: "yang",
            centerDeg: 150,
            substituteStar: 6,
        },
        {
            index: 11,
            name: "Bính",
            hanzi: "丙",
            palaceLuoshu: 9,
            palaceId: "S",
            yuanLong: "dia",
            polarity: "yang",
            centerDeg: 165,
            substituteStar: 7,
        },
        {
            index: 12,
            name: "Ngọ",
            hanzi: "午",
            palaceLuoshu: 9,
            palaceId: "S",
            yuanLong: "thien",
            polarity: "yin",
            centerDeg: 180,
            substituteStar: 9,
        },
        {
            index: 13,
            name: "Đinh",
            hanzi: "丁",
            palaceLuoshu: 9,
            palaceId: "S",
            yuanLong: "nhan",
            polarity: "yin",
            centerDeg: 195,
            substituteStar: 9,
        },
        {
            index: 14,
            name: "Mùi",
            hanzi: "未",
            palaceLuoshu: 2,
            palaceId: "SW",
            yuanLong: "dia",
            polarity: "yin",
            centerDeg: 210,
            substituteStar: 2,
        },
        {
            index: 15,
            name: "Khôn",
            hanzi: "坤",
            palaceLuoshu: 2,
            palaceId: "SW",
            yuanLong: "thien",
            polarity: "yang",
            centerDeg: 225,
            substituteStar: 2,
        },
        {
            index: 16,
            name: "Thân",
            hanzi: "申",
            palaceLuoshu: 2,
            palaceId: "SW",
            yuanLong: "nhan",
            polarity: "yang",
            centerDeg: 240,
            substituteStar: 1,
        },
        {
            index: 17,
            name: "Canh",
            hanzi: "庚",
            palaceLuoshu: 7,
            palaceId: "W",
            yuanLong: "dia",
            polarity: "yang",
            centerDeg: 255,
            substituteStar: 9,
        },
        {
            index: 18,
            name: "Dậu",
            hanzi: "酉",
            palaceLuoshu: 7,
            palaceId: "W",
            yuanLong: "thien",
            polarity: "yin",
            centerDeg: 270,
            substituteStar: 7,
        },
        {
            index: 19,
            name: "Tân",
            hanzi: "辛",
            palaceLuoshu: 7,
            palaceId: "W",
            yuanLong: "nhan",
            polarity: "yin",
            centerDeg: 285,
            substituteStar: 7,
        },
        {
            index: 20,
            name: "Tuất",
            hanzi: "戌",
            palaceLuoshu: 6,
            palaceId: "NW",
            yuanLong: "dia",
            polarity: "yin",
            centerDeg: 300,
            substituteStar: 6,
        },
        {
            index: 21,
            name: "Càn",
            hanzi: "乾",
            palaceLuoshu: 6,
            palaceId: "NW",
            yuanLong: "thien",
            polarity: "yang",
            centerDeg: 315,
            substituteStar: 6,
        },
        {
            index: 22,
            name: "Hợi",
            hanzi: "亥",
            palaceLuoshu: 6,
            palaceId: "NW",
            yuanLong: "nhan",
            polarity: "yang",
            centerDeg: 330,
            substituteStar: 6,
        },
        {
            index: 23,
            name: "Nhâm",
            hanzi: "壬",
            palaceLuoshu: 1,
            palaceId: "N",
            yuanLong: "dia",
            polarity: "yang",
            centerDeg: 345,
            substituteStar: 2,
        },
    ];

    // Bảng Cung Phi Bát Trạch (4 hướng tốt theo từng Quái) để đối chiếu "Đại Cát Kép"
    const CUNG_PHI_GOOD_DIRS = {
        Khảm: ["SE", "E", "S", "N"],
        Ly: ["E", "SE", "N", "S"],
        Chấn: ["S", "N", "SE", "E"],
        Tốn: ["N", "S", "E", "SE"],
        Càn: ["W", "NE", "SW", "NW"],
        Khôn: ["NE", "W", "NW", "SW"],
        Cấn: ["SW", "NW", "W", "NE"],
        Đoài: ["NW", "SW", "NE", "W"],
    };

    const CUNG_PHI_STAR_BY_QUAI = {
        Khảm: { SE: "Sinh Khí", E: "Thiên Y", S: "Diên Niên", N: "Phục Vị" },
        Ly: { E: "Sinh Khí", SE: "Thiên Y", N: "Diên Niên", S: "Phục Vị" },
        Chấn: { S: "Sinh Khí", N: "Thiên Y", SE: "Diên Niên", E: "Phục Vị" },
        Tốn: { N: "Sinh Khí", S: "Thiên Y", E: "Diên Niên", SE: "Phục Vị" },
        Càn: { W: "Sinh Khí", NE: "Thiên Y", SW: "Diên Niên", NW: "Phục Vị" },
        Khôn: { NE: "Sinh Khí", W: "Thiên Y", NW: "Diên Niên", SW: "Phục Vị" },
        Cấn: { SW: "Sinh Khí", NW: "Thiên Y", W: "Diên Niên", NE: "Phục Vị" },
        Đoài: { NW: "Sinh Khí", SW: "Thiên Y", NE: "Diên Niên", W: "Phục Vị" },
    };

    const normStar = (n) => {
        const m = (((Math.round(n) - 1) % 9) + 9) % 9;
        return m + 1;
    };

    const normDeg = (deg) => ((Number(deg) % 360) + 360) % 360;

    // ==================== 1. THIÊN VĂN CƠ BẢN (JDN & KINH ĐỘ MẶT TRỜI JEAN MEEUS) ====================
    const toJDN = (day, month, year) => {
        const a = Math.floor((14 - month) / 12);
        const y = year + 4800 - a;
        const m = month + 12 * a - 3;
        return (
            day +
            Math.floor((153 * m + 2) / 5) +
            365 * y +
            Math.floor(y / 4) -
            Math.floor(y / 100) +
            Math.floor(y / 400) -
            32045
        );
    };

    // Chuyển ngày giờ GMT+7 sang Julian Day (UTC)
    const toJulianDayUTC = (year, month, day, hour = 12, minute = 0, tzOffsetHours = 7) => {
        const utcMs = Date.UTC(year, month - 1, day, hour, minute, 0) - tzOffsetHours * 3600000;
        return utcMs / 86400000 + 2440587.5;
    };

    // Kinh độ hoàng đạo biểu kiến của Mặt Trời (độ 0..360) tại thời điểm JD
    const getSunLongitudeDeg = (jd) => {
        const T = (jd - 2451545.0) / 36525.0;
        const T2 = T * T;
        const dr = Math.PI / 180;
        const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T2;
        const M = 357.52911 + 35999.05029 * T - 0.0001537 * T2;
        const Mrad = M * dr;
        const C =
            (1.914602 - 0.004817 * T - 0.000014 * T2) * Math.sin(Mrad) +
            (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
            0.000289 * Math.sin(3 * Mrad);
        const trueLong = L0 + C;
        const omega = 125.04 - 1934.136 * T;
        const appLong = trueLong - 0.00569 - 0.00478 * Math.sin(omega * dr);
        return normDeg(appLong);
    };

    // Tìm thời điểm chính xác (JD) khi Mặt Trời đạt kinh độ targetDeg gần quanh mốc ước lượng jdGuess
    const findSolarTermJD = (targetDeg, jdGuess) => {
        let jd = jdGuess;
        for (let i = 0; i < 8; i++) {
            const lon = getSunLongitudeDeg(jd);
            let diff = targetDeg - lon;
            if (diff > 180) diff -= 360;
            if (diff < -180) diff += 360;
            jd += diff * (365.2422 / 360);
            if (Math.abs(diff) < 0.0001) break;
        }
        return jd;
    };

    // JDN theo ngày lịch GMT+7 từ JD UTC
    const jdToVietnamJDN = (jd) => Math.floor(jd + 0.5 + 7 / 24);

    // Tìm ngày Giáp Tý gần nhất (trong vòng ±30 ngày) với 1 mốc JDN cho trước (dùng cho Dương Độn / Âm Độn Nhật Tinh)
    const findNearestJiaZiJDN = (targetJDN) => {
        const cycle = (((targetJDN + 49) % 60) + 60) % 60; // 0 = Giáp Tý
        const back = targetJDN - cycle;
        const forward = back + 60;
        return Math.abs(forward - targetJDN) < Math.abs(targetJDN - back) ? forward : back;
    };

    // ==================== 2. BAY CỬU CUNG LẠC THƯ (LƯỢNG THIÊN XÍCH) ====================
    /**
     * Trả về object { 1: star, 2: star, ..., 9: star } ứng với số cung Lạc Thư gốc (1..9)
     * @param {number} centerStar Sao nhập Trung Cung (1..9)
     * @param {boolean} isForward true = bay Thuận, false = bay Nghịch
     */
    const flyPalaces = (centerStar, isForward = true) => {
        const map = {};
        const step = isForward ? 1 : -1;
        for (let i = 0; i < LUOSHU_ORDER.length; i++) {
            const palaceNum = LUOSHU_ORDER[i];
            map[palaceNum] = normStar(centerStar + i * step);
        }
        return map;
    };

    // Xác định Vận (1..9) từ năm dương lịch (1864..2043, tự chu kỳ 180 năm nếu ngoài khung)
    const getPeriodFromYear = (year) => {
        const offset = (((Number(year) - 1864) % 180) + 180) % 180;
        return Math.floor(offset / 20) + 1;
    };

    const getPeriodRangeLabel = (period) => {
        const p = Math.min(9, Math.max(1, Number(period) || 9));
        const start = 1864 + (p - 1) * 20;
        return `Vận ${p} (${start}–${start + 19})`;
    };

    // ==================== 3. TÍNH TỨ TRỤ PHONG THỦY (THEO TIẾT KHÍ) & 4 LỚP PHI TINH THỜI GIAN ====================
    const getFourPillarsAndFlight = (dateObj, hour24 = null, minute = null) => {
        const d = dateObj instanceof Date ? dateObj : new Date();
        const year = d.getFullYear();
        const month = d.getMonth() + 1;
        const day = d.getDate();
        const h = hour24 !== null ? Number(hour24) : d.getHours();
        const min = minute !== null ? Number(minute) : d.getMinutes();

        // Canh giờ (23:00–00:59 là giờ Tý; từ 23:00 bước sang ngày Can Chi kế tiếp trong Huyền Không)
        const isLateRat = h >= 23;
        const branchHourIdx = Math.floor(((h + 1) % 24) / 2); // 0=Tý .. 11=Hợi

        // JD thực tế của thời điểm tra cứu (GMT+7)
        const jdNow = toJulianDayUTC(year, month, day, h, min, 7);
        const sunLon = getSunLongitudeDeg(jdNow);

        // Xác định năm Phong Thủy (đổi năm đúng thời điểm Lập Xuân = 315°)
        const lapXuanThisYearJD = findSolarTermJD(315, toJulianDayUTC(year, 2, 4, 12, 0, 7));
        const fsYear = jdNow < lapXuanThisYearJD ? year - 1 : year;

        // Can Chi Năm Phong Thủy
        const yearCanIdx = (((fsYear - 4) % 10) + 10) % 10;
        const yearChiIdx = (((fsYear - 4) % 12) + 12) % 12;

        // Tháng Phong Thủy theo 12 Tiết lệnh: 315°->Tháng 1 (Dần), ..., 285°->Tháng 12 (Sửu)
        const shiftedLon = normDeg(sunLon - 315);
        const fsMonthNum = Math.floor(shiftedLon / 30) + 1; // 1..12
        const monthChiIdx = (fsMonthNum + 1) % 12; // Tháng 1 = Dần (2), ..., Tháng 11 = Tý (0), Tháng 12 = Sửu (1)
        const monthCanIdx = ((yearCanIdx % 5) * 2 + 2 + (fsMonthNum - 1)) % 10;
        const currentTietName = TIET_NAMES[fsMonthNum - 1] || "Lập Xuân";

        // Can Chi Ngày (nếu >= 23:00 tính sang ngày mới)
        const baseJDN = toJDN(day, month, year) + (isLateRat ? 1 : 0);
        const dayCanIdx = (((baseJDN + 9) % 10) + 10) % 10;
        const dayChiIdx = (((baseJDN + 1) % 12) + 12) % 12;

        // Can Chi Giờ (Ngũ Thử Độn)
        const hourCanIdx = ((dayCanIdx % 5) * 2 + branchHourIdx) % 10;

        // --- A. NIÊN TINH (Bay Thuận quanh năm) ---
        // 2024 = 3, 2025 = 2, 2026 = 1, 2027 = 9
        const yearCenter = normStar(2027 - fsYear);
        const yearMap = flyPalaces(yearCenter, true);

        // --- B. NGUYỆT TINH (Bay Thuận quanh năm) ---
        // Tứ Chính (Tý Ngọ Mão Dậu): tháng 1 khởi 8; Tứ Mộ (Thìn Tuất Sửu Mùi): khởi 5; Tứ Sinh (Dần Thân Tỵ Hợi): khởi 2
        const monthStartByGroup = [8, 5, 2]; // theo yearChiIdx % 3: 0(Tý,Mão,Ngọ,Dậu)=8, 1(Sửu,Thìn,Mùi,Tuất)=5, 2(Dần,Tỵ,Thân,Hợi)=2
        const monthCenter = normStar(monthStartByGroup[yearChiIdx % 3] - (fsMonthNum - 1));
        const monthMap = flyPalaces(monthCenter, true);

        // --- C. NHẬT TINH (Dương Độn bay Thuận / Âm Độn bay Nghịch — theo Giáp Tý gần Đông Chí & Hạ Chí) ---
        const wsPrevJD = findSolarTermJD(270, toJulianDayUTC(year - 1, 12, 21, 12, 0, 7));
        const ssThisJD = findSolarTermJD(90, toJulianDayUTC(year, 6, 21, 12, 0, 7));
        const wsThisJD = findSolarTermJD(270, toJulianDayUTC(year, 12, 21, 12, 0, 7));

        const yangStartPrev = findNearestJiaZiJDN(jdToVietnamJDN(wsPrevJD));
        const yinStartThis = findNearestJiaZiJDN(jdToVietnamJDN(ssThisJD));
        const yangStartThis = findNearestJiaZiJDN(jdToVietnamJDN(wsThisJD));

        let isYangDun = true;
        let daysSinceAnchor = 0;

        if (baseJDN >= yangStartThis) {
            isYangDun = true;
            daysSinceAnchor = baseJDN - yangStartThis;
        } else if (baseJDN >= yinStartThis) {
            isYangDun = false;
            daysSinceAnchor = baseJDN - yinStartThis;
        } else {
            isYangDun = true;
            daysSinceAnchor = baseJDN - yangStartPrev;
        }

        // 3 Nguyên trong mỗi Độn (mỗi 60 ngày): Dương (1 -> 7 -> 4), Âm (9 -> 3 -> 6)
        const cycleIdx = Math.min(2, Math.max(0, Math.floor(daysSinceAnchor / 60)));
        const dayInCycle = ((daysSinceAnchor % 60) + 60) % 60;
        const yangStarts = [1, 7, 4];
        const yinStarts = [9, 3, 6];

        const dayCenter = isYangDun
            ? normStar(yangStarts[cycleIdx] + dayInCycle)
            : normStar(yinStarts[cycleIdx] - dayInCycle);
        const dayMap = flyPalaces(dayCenter, isYangDun);

        // --- D. THỜI TINH (Tử Bạch Quyết / Hiệp Kỷ Biện Phương Thư) ---
        // Liên tục theo ngày: Dương Độn (Tý Mão Ngọ Dậu=1, Sửu Thìn Mùi Tuất=4, Dần Tỵ Thân Hợi=7), Âm Độn (9, 6, 3)
        const hourYangStarts = [1, 4, 7];
        const hourYinStarts = [9, 6, 3];
        const hourCenter = isYangDun
            ? normStar(hourYangStarts[dayChiIdx % 3] + branchHourIdx)
            : normStar(hourYinStarts[dayChiIdx % 3] - branchHourIdx);
        const hourMap = flyPalaces(hourCenter, isYangDun);

        return {
            solar: { year, month, day, hour: h, minute: min },
            fsYear,
            fsMonthNum,
            currentTietName,
            period: getPeriodFromYear(fsYear),
            isYangDun,
            dunLabel: isYangDun ? "Dương Độn (Thuận)" : "Âm Độn (Nghịch)",
            pillars: {
                year: `${CAN_NAMES[yearCanIdx]} ${CHI_NAMES[yearChiIdx]}`,
                month: `${CAN_NAMES[monthCanIdx]} ${CHI_NAMES[monthChiIdx]}`,
                day: `${CAN_NAMES[dayCanIdx]} ${CHI_NAMES[dayChiIdx]}`,
                hour: `${CAN_NAMES[hourCanIdx]} ${CHI_NAMES[branchHourIdx]}`,
            },
            centers: {
                year: yearCenter,
                month: monthCenter,
                day: dayCenter,
                hour: hourCenter,
            },
            maps: {
                year: yearMap,
                month: monthMap,
                day: dayMap,
                hour: hourMap,
            },
        };
    };

    // ==================== 4. CÁ NHÂN HÓA CUNG PHI BÁT TRẠCH TỪ PROFILE ====================
    const getUserCungPhi = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const user = JSON.parse(raw);
            if (!user?.birthdate) return null;

            // Tận dụng trực tiếp ReminderEngine nếu đã nạp trên trang
            if (window.ReminderEngine?.buildUserDestinyProfile) {
                const destiny = window.ReminderEngine.buildUserDestinyProfile(user);
                if (destiny?.cungPhi?.quai) {
                    const quai = destiny.cungPhi.quai;
                    return {
                        name: user.name || "Bạn",
                        quai,
                        group: destiny.cungPhi.group,
                        element: destiny.cungPhi.element,
                        goodDirs: CUNG_PHI_GOOD_DIRS[quai] || [],
                        starByDir: CUNG_PHI_STAR_BY_QUAI[quai] || {},
                    };
                }
            }

            // Fallback tự tính Cung Phi theo năm sinh Âm lịch (xử lý chuẩn người sinh trước Tết) & giới tính
            const [by, bm, bd] = String(user.birthdate).split("-").map(Number);
            if (!by) return null;
            let lunarYear = by;
            if (bm && bd && window.LunarEngine?.getFullDayInfo) {
                const lInfo = window.LunarEngine.getFullDayInfo(bd, bm, by);
                if (lInfo?.lunarYear) lunarYear = lInfo.lunarYear;
            }
            let sum = String(lunarYear)
                .split("")
                .reduce((acc, ch) => acc + Number(ch), 0);
            while (sum > 9) {
                sum = String(sum)
                    .split("")
                    .reduce((acc, ch) => acc + Number(ch), 0);
            }
            const isMale = (user.gender || "male") !== "female";
            let num = isMale ? (11 - sum) % 9 : (sum + 4) % 9;
            if (num === 0) num = 9;
            if (num === 5) num = isMale ? 2 : 8;

            const quaiByNum = {
                1: { quai: "Khảm", group: "Đông Tứ Mệnh", element: "Thủy" },
                2: { quai: "Khôn", group: "Tây Tứ Mệnh", element: "Thổ" },
                3: { quai: "Chấn", group: "Đông Tứ Mệnh", element: "Mộc" },
                4: { quai: "Tốn", group: "Đông Tứ Mệnh", element: "Mộc" },
                6: { quai: "Càn", group: "Tây Tứ Mệnh", element: "Kim" },
                7: { quai: "Đoài", group: "Tây Tứ Mệnh", element: "Kim" },
                8: { quai: "Cấn", group: "Tây Tứ Mệnh", element: "Thổ" },
                9: { quai: "Ly", group: "Đông Tứ Mệnh", element: "Hỏa" },
            };
            const q = quaiByNum[num];
            if (!q) return null;

            return {
                name: user.name || "Bạn",
                quai: q.quai,
                group: q.group,
                element: q.element,
                goodDirs: CUNG_PHI_GOOD_DIRS[q.quai] || [],
                starByDir: CUNG_PHI_STAR_BY_QUAI[q.quai] || {},
            };
        } catch (err) {
            return null;
        }
    };

    // ==================== 5. CHẾ ĐỘ 1: XÂY DỰNG BẢNG THỜI KHÔNG PHI TINH + 3 HÀNH ĐỘNG NHANH ====================
    const STAR_SCORE_P9 = {
        9: 5,
        1: 4,
        8: 3,
        6: 2.5,
        4: 2,
        7: -2,
        3: -2.5,
        2: -3,
        5: -5,
    };

    const buildTimeChart = (
        dateObj,
        hour24,
        minute,
        data,
        activeLayers = { year: true, month: true, day: true, hour: true },
    ) => {
        const calc = getFourPillarsAndFlight(dateObj, hour24, minute);
        const userCungPhi = getUserCungPhi();
        const palacesList = data?.palaces || [];
        const starsList = data?.stars || [];
        const combos = data?.combinations81 || {};

        const getStarMeta = (num) =>
            starsList.find((s) => s.num === num) || { num, name: `Sao ${num}`, nature: "neutral" };

        const cells = GRID_LUOSHU_ORDER.map((luoshu) => {
            const pMeta = palacesList.find((p) => p.luoshu === luoshu) || {
                id: PALACE_ID_BY_LUOSHU[luoshu],
                luoshu,
                name: PALACE_NAME_BY_LUOSHU[luoshu],
                trigram: "",
            };

            const yStar = calc.maps.year[luoshu];
            const mStar = calc.maps.month[luoshu];
            const dStar = calc.maps.day[luoshu];
            const hStar = calc.maps.hour[luoshu];

            // Tính điểm tổng hợp theo các lớp đang bật (ưu tiên trọng số Niên > Nguyệt > Nhật > Thời)
            let score = 0;
            let weightSum = 0;
            if (activeLayers.year) {
                score += (STAR_SCORE_P9[yStar] || 0) * 1.4;
                weightSum += 1.4;
            }
            if (activeLayers.month) {
                score += (STAR_SCORE_P9[mStar] || 0) * 1.1;
                weightSum += 1.1;
            }
            if (activeLayers.day) {
                score += (STAR_SCORE_P9[dStar] || 0) * 0.85;
                weightSum += 0.85;
            }
            if (activeLayers.hour) {
                score += (STAR_SCORE_P9[hStar] || 0) * 0.65;
                weightSum += 0.65;
            }
            const normalizedScore = weightSum > 0 ? score / weightSum : 0;

            const ymCombo = combos[`${yStar}-${mStar}`] || null;
            const dhCombo = combos[`${dStar}-${hStar}`] || null;

            const isUserGoodDir = Boolean(userCungPhi && pMeta.id !== "C" && userCungPhi.goodDirs.includes(pMeta.id));
            const userGoodStarLabel = isUserGoodDir ? userCungPhi.starByDir[pMeta.id] || "Hướng tốt" : "";

            // "Đại Cát Kép": vừa là 1 trong 4 hướng tốt của chủ nhà, vừa đón Cửu Tử / Nhất Bạch / Bát Bạch ở lớp Niên hoặc Nguyệt và không bị Ngũ Hoàng
            const hasPrimeAuspicious = [yStar, mStar].some((s) => s === 9 || s === 1 || s === 8);
            const hasFiveYellow = (activeLayers.year && yStar === 5) || (activeLayers.month && mStar === 5);
            const isDoubleLucky = isUserGoodDir && hasPrimeAuspicious && !hasFiveYellow;

            let tone = "neutral";
            if (hasFiveYellow || normalizedScore <= -1.6) tone = "danger";
            else if (normalizedScore >= 1.8) tone = "good";

            return {
                palace: pMeta,
                luoshu,
                stars: { year: yStar, month: mStar, day: dStar, hour: hStar },
                starMeta: {
                    year: getStarMeta(yStar),
                    month: getStarMeta(mStar),
                    day: getStarMeta(dStar),
                    hour: getStarMeta(hStar),
                },
                ymCombo,
                dhCombo,
                score: Number(normalizedScore.toFixed(2)),
                tone,
                isUserGoodDir,
                userGoodStarLabel,
                isDoubleLucky,
            };
        });

        // Tạo 3 Thẻ Hành Động Nhanh (bỏ qua Trung Cung để chỉ rõ phương vị thực tế)
        const outerCells = cells.filter((c) => c.luoshu !== 5);

        const wealthCell = [...outerCells].sort((a, b) => {
            const aBonus = (a.stars.year === 9 ? 4 : 0) + (a.stars.month === 9 ? 3 : 0) + (a.isDoubleLucky ? 2 : 0);
            const bBonus = (b.stars.year === 9 ? 4 : 0) + (b.stars.month === 9 ? 3 : 0) + (b.isDoubleLucky ? 2 : 0);
            return b.score + bBonus - (a.score + aBonus);
        })[0];

        const studyCell = [...outerCells].sort((a, b) => {
            const calcStudy = (c) =>
                (c.stars.year === 4 || c.stars.year === 1 ? 5 : 0) +
                (c.stars.month === 4 || c.stars.month === 1 ? 4 : 0) +
                (c.stars.day === 4 || c.stars.day === 1 ? 2 : 0) -
                (c.stars.year === 5 || c.stars.month === 5 ? 6 : 0);
            return calcStudy(b) - calcStudy(a);
        })[0];

        const dangerCell = [...outerCells].sort((a, b) => {
            const calcDanger = (c) =>
                (c.stars.year === 5 ? 10 : 0) +
                (c.stars.month === 5 ? 7 : 0) +
                (c.stars.year === 2 ? 5 : 0) +
                (c.stars.month === 2 ? 4 : 0) -
                c.score;
            return calcDanger(b) - calcDanger(a);
        })[0];

        return {
            ...calc,
            userCungPhi,
            cells,
            quickActions: {
                wealth: wealthCell,
                study: studyCell,
                danger: dangerCell,
            },
        };
    };

    // ==================== 6. CHẾ ĐỘ 2: TINH BÀN NHÀ Ở (VẬN 1–9, 24 SƠN, HẠ QUÁI & THẾ QUÁI) ====================
    const resolveMountainByDegree = (deg, data) => {
        const d = normDeg(deg);
        const list = data?.mountains24?.length === 24 ? data.mountains24 : MOUNTAINS_FALLBACK;
        // Mỗi sơn rộng 15°, tâm sơn index i ở i * 15° (Tý = 0°, ±7.5°)
        const idx = Math.floor(((d + 7.5) % 360) / 15);
        const mountain = list[idx] || list[0];

        // Độ lệch so với tâm sơn (-7.5° .. +7.5°)
        let offset = d - mountain.centerDeg;
        if (offset > 180) offset -= 360;
        if (offset < -180) offset += 360;

        const absOffset = Math.abs(offset);
        // Kiêm hướng khi lệch quá 3° khỏi tâm sơn (tức vùng 3°–7.5° sát ranh giới)
        const isKiem = absOffset > 3.0;
        const isEmptyLine = absOffset >= 6.0; // Đại/Tiểu Không Vong sát vạch chia 15°

        const sittingIdx = (idx + 12) % 24;
        const sitting = list[sittingIdx];

        return {
            degree: Number(d.toFixed(1)),
            facing: mountain,
            sitting,
            offsetDeg: Number(offset.toFixed(1)),
            isKiem,
            isEmptyLine,
        };
    };

    const findMountainByPalaceAndYuanLong = (palaceLuoshu, yuanLong, list) => {
        return list.find((m) => m.palaceLuoshu === palaceLuoshu && m.yuanLong === yuanLong) || null;
    };

    const detectHouseFormations = (period, sittingPalace, facingPalace, periodMap, mountainMap, facingMap) => {
        const formations = [];
        const mAtSit = mountainMap[sittingPalace];
        const fAtSit = facingMap[sittingPalace];
        const mAtFace = mountainMap[facingPalace];
        const fAtFace = facingMap[facingPalace];

        // 1. 4 Đại Cách Cục
        if (mAtSit === period && fAtFace === period) {
            formations.push({
                code: "vuong_son_vuong_huong",
                level: "good",
                name: "Vượng Sơn Vượng Hướng",
                desc: `Đương Vận tinh (${period}) nhập đúng Tọa (Sơn) và Hướng — cách cục Đinh Tài lưỡng vượng đẹp nhất, lợi cả sức khỏe gia đạo lẫn tài lộc.`,
            });
        } else if (mAtFace === period && fAtFace === period) {
            formations.push({
                code: "song_tinh_dao_huong",
                level: "good",
                name: "Song Tinh Đáo Hướng",
                desc: `Cả Sơn tinh và Hướng tinh Đương Vận (${period}) cùng hội về mặt tiền — cực vượng tài lộc, kinh doanh sôi động; phía trước nên có minh đường thoáng và sau nhà giữ vững chãi.`,
            });
        } else if (mAtSit === period && fAtSit === period) {
            formations.push({
                code: "song_tinh_dao_toa",
                level: "neutral",
                name: "Song Tinh Đáo Tọa",
                desc: `Cả Sơn và Hướng Đương Vận (${period}) tụ về phía sau nhà — rất tốt cho nhân đinh, gia đạo và hậu phương; cần kích hoạt thêm khí lưu thông ở mặt tiền.`,
            });
        } else if (mAtFace === period && fAtSit === period) {
            formations.push({
                code: "thuong_son_ha_thuy",
                level: "warn",
                name: "Thượng Sơn Hạ Thủy",
                desc: `Sơn tinh (${period}) chạy ra trước, Hướng tinh (${period}) lùi về sau — cần bố trí công năng linh hoạt (tận dụng cửa phụ hoặc không gian mở phía sau nếu phù hợp địa hình).`,
            });
        }

        // 2. Hợp Thập (toàn bàn Sơn + Vận = 10 hoặc Hướng + Vận = 10)
        const allMountainSum10 = LUOSHU_ORDER.every((p) => mountainMap[p] + periodMap[p] === 10);
        const allFacingSum10 = LUOSHU_ORDER.every((p) => facingMap[p] + periodMap[p] === 10);
        if (allMountainSum10 || allFacingSum10) {
            formations.push({
                code: "hop_thap",
                level: "good",
                name: allMountainSum10 ? "Toàn Bàn Sơn–Vận Hợp Thập" : "Toàn Bàn Hướng–Vận Hợp Thập",
                desc: "Các cung cộng cặp đạt số 10 — cách cục quý giúp nhân duyên thuận hòa, hóa giải nhiều trở ngại nhỏ và dễ có quý nhân trợ lực.",
            });
        }

        // 3. Phục Ngâm / Phản Ngâm
        if (mountainMap[5] === 5 || facingMap[5] === 5) {
            const isMountainFuYin = LUOSHU_ORDER.every((p) => mountainMap[p] === p);
            const isFacingFuYin = LUOSHU_ORDER.every((p) => facingMap[p] === p);
            const isMountainFanYin = LUOSHU_ORDER.every((p) => mountainMap[p] + p === 10);
            const isFacingFanYin = LUOSHU_ORDER.every((p) => facingMap[p] + p === 10);

            if (isMountainFuYin || isFacingFuYin) {
                formations.push({
                    code: "phuc_ngam",
                    level: "warn",
                    name: "Cục Phục Ngâm",
                    desc: "Các sao rơi trùng vị trí Nguyên Đán Bàn — nhịp vận dễ lặp lại hoặc trì trệ, nên bố trí ánh sáng và thông gió linh hoạt.",
                });
            }
            if (isMountainFanYin || isFacingFanYin) {
                formations.push({
                    code: "phan_ngam",
                    level: "warn",
                    name: "Cục Phản Ngâm",
                    desc: "Các sao bay nghịch đối lập Nguyên Đán Bàn — năng lượng biến động nhanh, nên chú trọng giữ tĩnh ở các cung gặp sao 5 và sao 2.",
                });
            }
        }

        return formations;
    };

    /**
     * Lập Tinh Bàn Nhà Ở (Huyền Không Trạch Bàn)
     * @param {Object} opts { period, degree, useSubstitute, annualYear, monthlyDate }
     */
    const buildHouseChart = (opts = {}, data = null) => {
        const period = Math.min(9, Math.max(1, Number(opts.period) || 9));
        const list = data?.mountains24?.length === 24 ? data.mountains24 : MOUNTAINS_FALLBACK;
        const resolved = resolveMountainByDegree(opts.degree ?? 180, data);

        // Chế độ Hạ Quái hay Thế Quái (nếu opts.useSubstitute === "auto" thì tự bật khi isKiem)
        const isSubstitute = opts.useSubstitute === "auto" ? resolved.isKiem : Boolean(opts.useSubstitute);

        // 1. Vận Bàn (luôn bay Thuận)
        const periodMap = flyPalaces(period, true);

        // 2. Sơn Tinh (dựa vào sao Vận Bàn đang đóng tại Tọa cung)
        const rawMountainStar = periodMap[resolved.sitting.palaceLuoshu];
        let mountainCenter = rawMountainStar;
        let mountainForward = true;

        if (rawMountainStar === 5) {
            mountainCenter = 5;
            mountainForward = resolved.sitting.polarity === "yang";
        } else {
            const matchedSit = findMountainByPalaceAndYuanLong(rawMountainStar, resolved.sitting.yuanLong, list);
            mountainForward = matchedSit ? matchedSit.polarity === "yang" : true;
            mountainCenter = isSubstitute && matchedSit ? matchedSit.substituteStar : rawMountainStar;
        }
        const mountainMap = flyPalaces(mountainCenter, mountainForward);

        // 3. Hướng Tinh (dựa vào sao Vận Bàn đang đóng tại Hướng cung)
        const rawFacingStar = periodMap[resolved.facing.palaceLuoshu];
        let facingCenter = rawFacingStar;
        let facingForward = true;

        if (rawFacingStar === 5) {
            facingCenter = 5;
            facingForward = resolved.facing.polarity === "yang";
        } else {
            const matchedFace = findMountainByPalaceAndYuanLong(rawFacingStar, resolved.facing.yuanLong, list);
            facingForward = matchedFace ? matchedFace.polarity === "yang" : true;
            facingCenter = isSubstitute && matchedFace ? matchedFace.substituteStar : rawFacingStar;
        }
        const facingMap = flyPalaces(facingCenter, facingForward);

        // 4. Lưu Niên (chồng thêm lên tinh bàn nhà để soi kích hoạt năm đang xem)
        const annualYear = Number(opts.annualYear) || new Date().getFullYear();
        const annualCenter = normStar(2027 - annualYear);
        const annualMap = flyPalaces(annualCenter, true);

        const formations = detectHouseFormations(
            period,
            resolved.sitting.palaceLuoshu,
            resolved.facing.palaceLuoshu,
            periodMap,
            mountainMap,
            facingMap,
        );

        const userCungPhi = getUserCungPhi();
        const palacesList = data?.palaces || [];
        const starsList = data?.stars || [];
        const combos = data?.combinations81 || {};
        const getStarMeta = (num) =>
            starsList.find((s) => s.num === num) || { num, name: `Sao ${num}`, nature: "neutral" };

        const cells = GRID_LUOSHU_ORDER.map((luoshu) => {
            const pMeta = palacesList.find((p) => p.luoshu === luoshu) || {
                id: PALACE_ID_BY_LUOSHU[luoshu],
                luoshu,
                name: PALACE_NAME_BY_LUOSHU[luoshu],
                trigram: "",
            };

            const mStar = mountainMap[luoshu];
            const fStar = facingMap[luoshu];
            const pStar = periodMap[luoshu];
            const aStar = annualMap[luoshu];

            const mfCombo = combos[`${mStar}-${fStar}`] || null;
            const isSittingPalace = luoshu === resolved.sitting.palaceLuoshu;
            const isFacingPalace = luoshu === resolved.facing.palaceLuoshu;

            const isUserGoodDir = Boolean(userCungPhi && pMeta.id !== "C" && userCungPhi.goodDirs.includes(pMeta.id));
            const userGoodStarLabel = isUserGoodDir ? userCungPhi.starByDir[pMeta.id] || "Hướng tốt" : "";

            // Đánh giá sắc thái ô cung trong Vận 9 hiện tại
            const hasDanger =
                mStar === 5 || fStar === 5 || (mStar === 2 && fStar === 5) || (mStar === 5 && fStar === 2);
            const hasPrime = mStar === 9 || fStar === 9 || fStar === 1 || mStar === 1;
            const isDoubleLucky = isUserGoodDir && hasPrime && !hasDanger;

            let tone = "neutral";
            if (hasDanger || mfCombo?.rating === "bad") tone = "danger";
            else if (mfCombo?.rating === "good" || hasPrime) tone = "good";

            return {
                palace: pMeta,
                luoshu,
                stars: { mountain: mStar, facing: fStar, period: pStar, annual: aStar },
                starMeta: {
                    mountain: getStarMeta(mStar),
                    facing: getStarMeta(fStar),
                    period: getStarMeta(pStar),
                    annual: getStarMeta(aStar),
                },
                mfCombo,
                isSittingPalace,
                isFacingPalace,
                tone,
                isUserGoodDir,
                userGoodStarLabel,
                isDoubleLucky,
            };
        });

        return {
            period,
            periodLabel: getPeriodRangeLabel(period),
            annualYear,
            isSubstitute,
            chartTypeLabel: isSubstitute ? "Thế Quái (Kiêm hướng)" : "Hạ Quái (Chính hướng)",
            resolved,
            flight: {
                mountain: { center: mountainCenter, raw: rawMountainStar, forward: mountainForward },
                facing: { center: facingCenter, raw: rawFacingStar, forward: facingForward },
                annual: { center: annualCenter, forward: true },
            },
            formations,
            userCungPhi,
            cells,
        };
    };

    window.PhiTinhEngine = {
        LUOSHU_ORDER,
        GRID_LUOSHU_ORDER,
        PALACE_ID_BY_LUOSHU,
        PALACE_NAME_BY_LUOSHU,
        normStar,
        normDeg,
        flyPalaces,
        getPeriodFromYear,
        getPeriodRangeLabel,
        getFourPillarsAndFlight,
        resolveMountainByDegree,
        getUserCungPhi,
        buildTimeChart,
        buildHouseChart,
    };
})();
