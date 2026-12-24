// assets/js/dungsu-engine.js
// Lõi Trạch Nhật (Lịch Dụng Sự) & Tính Trùng Tang cho dungsu.html:
// - Quét dải ngày (30/60/90 ngày) theo 8 mục đích dụng sự chuẩn Ngọc Hạp Thông Thư
// - Đối chiếu 5 lớp: Hoàng/Hắc Đạo, 12 Trực Kiến Trừ, Ngày Đại Kỵ (Tam Nương, Nguyệt Kỵ, Sát Chủ, Thọ Tử),
//   Hợp/Xung Tuổi Gia Chủ (Ngũ Hành Nạp Âm + Địa Chi) & Giờ Hoàng Đạo đã lọc xung tuổi
// - Công cụ bấm đốt Trùng Tang (Nam thuận từ Dần, Nữ nghịch từ Thân)
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";

    const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const WEEKDAYS_VN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

    const HOUR_RANGES = [
        "23:00–01:00",
        "01:00–03:00",
        "03:00–05:00",
        "05:00–07:00",
        "07:00–09:00",
        "09:00–11:00",
        "11:00–13:00",
        "13:00–15:00",
        "15:00–17:00",
        "17:00–19:00",
        "19:00–21:00",
        "21:00–23:00",
    ];

    const TRUC_NAMES = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế"];

    const NAP_AM_30 = [
        { name: "Hải Trung Kim", el: "metal" },
        { name: "Lư Trung Hỏa", el: "fire" },
        { name: "Đại Lâm Mộc", el: "wood" },
        { name: "Lộ Bàng Thổ", el: "earth" },
        { name: "Kiếm Phong Kim", el: "metal" },
        { name: "Sơn Đầu Hỏa", el: "fire" },
        { name: "Giản Hạ Thủy", el: "water" },
        { name: "Thành Đầu Thổ", el: "earth" },
        { name: "Bạch Lạp Kim", el: "metal" },
        { name: "Dương Liễu Mộc", el: "wood" },
        { name: "Tuyền Trung Thủy", el: "water" },
        { name: "Ốc Thượng Thổ", el: "earth" },
        { name: "Tích Lịch Hỏa", el: "fire" },
        { name: "Tùng Bách Mộc", el: "wood" },
        { name: "Trường Lưu Thủy", el: "water" },
        { name: "Sa Trung Kim", el: "metal" },
        { name: "Sơn Hạ Hỏa", el: "fire" },
        { name: "Bình Địa Mộc", el: "wood" },
        { name: "Bích Thượng Thổ", el: "earth" },
        { name: "Kim Bạch Kim", el: "metal" },
        { name: "Phú Đăng Hỏa", el: "fire" },
        { name: "Thiên Hà Thủy", el: "water" },
        { name: "Đại Trạch Thổ", el: "earth" },
        { name: "Thoa Xuyến Kim", el: "metal" },
        { name: "Tang Đố Mộc", el: "wood" },
        { name: "Đại Khê Thủy", el: "water" },
        { name: "Sa Trung Thổ", el: "earth" },
        { name: "Thiên Thượng Hỏa", el: "fire" },
        { name: "Thạch Lựu Mộc", el: "wood" },
        { name: "Đại Hải Thủy", el: "water" },
    ];

    const ELEM_VN = { metal: "Kim", wood: "Mộc", water: "Thủy", fire: "Hỏa", earth: "Thổ" };
    const ELEM_GEN = { wood: "fire", fire: "earth", earth: "metal", metal: "water", water: "wood" };
    const ELEM_OVERCOME = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };

    // 6 Ngày Hoàng Đạo theo Tháng Âm lịch (index Địa Chi 0..11)
    const HOANG_DAO_DAYS_BY_MONTH = {
        1: [0, 1, 4, 5, 7, 10],
        7: [0, 1, 4, 5, 7, 10],
        2: [2, 3, 6, 7, 9, 0],
        8: [2, 3, 6, 7, 9, 0],
        3: [4, 5, 8, 9, 11, 2],
        9: [4, 5, 8, 9, 11, 2],
        4: [6, 7, 10, 11, 1, 4],
        10: [6, 7, 10, 11, 1, 4],
        5: [8, 9, 0, 1, 3, 6],
        11: [8, 9, 0, 1, 3, 6],
        6: [10, 11, 2, 3, 5, 8],
        12: [10, 11, 2, 3, 5, 8],
    };

    // Giờ Hoàng Đạo theo Chi ngày
    const HOANG_DAO_HOURS_BY_BRANCH = {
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

    const TAM_NUONG_DAYS = new Set([3, 7, 13, 18, 22, 27]);
    const NGUYET_KY_DAYS = new Set([5, 14, 23]);

    // Sát Chủ theo tháng Âm lịch (index Địa Chi 0..11)
    const SAT_CHU_BRANCH_BY_MONTH = {
        1: 5, // Tỵ
        2: 0, // Tý
        3: 7, // Mùi
        4: 3, // Mão
        5: 8, // Thân
        6: 10, // Tuất
        7: 11, // Hợi
        8: 1, // Sửu
        9: 6, // Ngọ
        10: 9, // Dậu
        11: 2, // Dần
        12: 4, // Thìn
    };

    // Thọ Tử theo tháng Âm lịch (Can Chi chính xác chuẩn Ngọc Hạp)
    const THO_TU_BY_MONTH = {
        1: "Bính Tuất",
        2: "Nhâm Thìn",
        3: "Tân Hợi",
        4: "Đinh Tỵ",
        5: "Mậu Tý",
        6: "Bính Ngọ",
        7: "Ất Sửu",
        8: "Quý Mùi",
        9: "Giáp Dần",
        10: "Mậu Thân",
        11: "Tân Mão",
        12: "Tân Dậu",
    };

    const TAM_HOP = [
        [8, 0, 4],
        [2, 6, 10],
        [5, 9, 1],
        [11, 3, 7],
    ];
    const LUC_HOP = [
        [0, 1],
        [2, 11],
        [3, 10],
        [4, 9],
        [5, 8],
        [6, 7],
    ];
    const LUC_XUNG = [
        [0, 6],
        [1, 7],
        [2, 8],
        [3, 9],
        [4, 10],
        [5, 11],
    ];
    const LUC_HAI = [
        [0, 7],
        [1, 6],
        [2, 5],
        [3, 4],
        [8, 11],
        [9, 10],
    ];

    // 8 Mục đích Dụng Sự và bộ Trực tốt/xấu tương ứng
    const PURPOSES = {
        khaitruong: {
            id: "khaitruong",
            name: "Khai trương / Mở hàng",
            group: "Kinh doanh",
            goodTruc: ["Khai", "Thành", "Mãn", "Định", "Thu"],
            badTruc: ["Phá", "Bế", "Nguy", "Trừ"],
            note: "Ưu tiên ngày Hoàng Đạo trực Khai, Thành, Mãn, tránh Sát Chủ, Nguyệt Kỵ và ngày xung tuổi chủ.",
        },
        cuoihoi: {
            id: "cuoihoi",
            name: "Cưới hỏi / Ăn hỏi",
            group: "Hỷ sự",
            goodTruc: ["Thành", "Định", "Khai", "Mãn", "Bình"],
            badTruc: ["Phá", "Bế", "Nguy", "Chấp", "Thu"],
            note: "Ưu tiên ngày cát hòa, tránh tuyệt đối Tam Nương, Nguyệt Kỵ, Thọ Tử và ngày lục xung với cô dâu chú rể.",
        },
        dongtho: {
            id: "dongtho",
            name: "Động thổ / Xây dựng",
            group: "Nhà cửa",
            goodTruc: ["Định", "Thành", "Khai", "Mãn", "Chấp"],
            badTruc: ["Phá", "Bế", "Nguy", "Thu"],
            note: "Tránh ngày Sát Chủ, Thọ Tử, trực Phá/Bế và tuổi gia chủ cần xét thêm Kim Lâu – Hoang Ốc – Tam Tai.",
        },
        nhaptrach: {
            id: "nhaptrach",
            name: "Nhập trạch / Về nhà mới",
            group: "Nhà cửa",
            goodTruc: ["Thành", "Khai", "Mãn", "Định", "Bình"],
            badTruc: ["Phá", "Bế", "Nguy", "Trừ"],
            note: "Chọn ngày sinh nhập hoặc tỷ hòa với mệnh gia chủ, hành lễ vào giờ Hoàng Đạo buổi sáng là tốt nhất.",
        },
        xuathanh: {
            id: "xuathanh",
            name: "Xuất hành / Đi xa",
            group: "Di chuyển",
            goodTruc: ["Khai", "Thành", "Mãn", "Bình", "Định", "Trừ"],
            badTruc: ["Phá", "Bế", "Nguy"],
            note: "Tránh ngày Nguyệt Kỵ (5, 14, 23), Tam Nương và giờ xung tuổi khi khởi hành chặng đường dài.",
        },
        muaxe: {
            id: "muaxe",
            name: "Mua xe / Tài sản lớn",
            group: "Tài sản",
            goodTruc: ["Thành", "Khai", "Thu", "Mãn", "Định"],
            badTruc: ["Phá", "Nguy", "Bế"],
            note: "Ưu tiên ngày có hành tương sinh với bản mệnh chủ xe để giữ sự bình an và bền bỉ khi sử dụng.",
        },
        kyket: {
            id: "kyket",
            name: "Ký hợp đồng / Cầu tài",
            group: "Kinh doanh",
            goodTruc: ["Thành", "Khai", "Định", "Chấp", "Thu"],
            badTruc: ["Phá", "Bế", "Nguy"],
            note: "Trực Thành, Khai, Chấp rất thuận cho việc chốt giao kèo, ký kết dài hạn và thu hồi công nợ.",
        },
        antang: {
            id: "antang",
            name: "An táng / Cải táng",
            group: "Hiếu sự",
            goodTruc: ["Trừ", "Phá", "Bế", "Định", "Thành"],
            badTruc: ["Kiến", "Mãn", "Nguy"],
            note: "Hiếu sự ưu tiên trực Trừ, Bế, Định; tránh tuyệt đối ngày Sát Chủ, Thọ Tử và kiểm tra thêm bảng Trùng Tang.",
        },
    };

    const pad = (n) => String(n).padStart(2, "0");
    const hasPair = (pairs, a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

    // Tính Can Chi ngày chuẩn theo Julian Day Number (dự phòng khi LunarEngine thiếu)
    const getJdn = (d, m, y) => {
        const a = Math.floor((14 - m) / 12);
        const yy = y + 4800 - a;
        const mm = m + 12 * a - 3;
        return (
            d +
            Math.floor((153 * mm + 2) / 5) +
            365 * yy +
            Math.floor(yy / 4) -
            Math.floor(yy / 100) +
            Math.floor(yy / 400) -
            32045
        );
    };

    const getCanChiFromStr = (str) => {
        const parts = String(str || "")
            .trim()
            .split(/\s+/);
        const sIdx = STEMS.indexOf(parts[0]);
        const bIdx = BRANCHES.indexOf(parts[1]);
        if (sIdx === -1 || bIdx === -1) return null;
        return { stemIdx: sIdx, branchIdx: bIdx, canChi: `${STEMS[sIdx]} ${BRANCHES[bIdx]}` };
    };

    const getNapAmByCanChi = (stemIdx, branchIdx) => {
        // Giải hệ x ≡ stemIdx (mod 10), x ≡ branchIdx (mod 12) trên 0..59
        for (let i = 0; i < 60; i++) {
            if (i % 10 === stemIdx && i % 12 === branchIdx) {
                return NAP_AM_30[Math.floor(i / 2)];
            }
        }
        return NAP_AM_30[0];
    };

    const getYearMeta = (year) => {
        const y = Number(year);
        const stemIdx = (((y - 4) % 10) + 10) % 10;
        const branchIdx = (((y - 4) % 12) + 12) % 12;
        const idx60 = (((y - 4) % 60) + 60) % 60;
        const napAm = NAP_AM_30[Math.floor(idx60 / 2)];
        return {
            year: y,
            stemIdx,
            branchIdx,
            stem: STEMS[stemIdx],
            branch: BRANCHES[branchIdx],
            canChi: `${STEMS[stemIdx]} ${BRANCHES[branchIdx]}`,
            napAm: napAm.name,
            element: napAm.el,
            elementVn: ELEM_VN[napAm.el],
        };
    };

    const parseHostBirth = (raw) => {
        const text = String(raw || "").trim();
        if (!text) return null;

        if (/^\d{4}$/.test(text)) {
            const yr = Number(text);
            if (yr < 1920 || yr > 2100) return null;
            return { lunarYear: yr, meta: getYearMeta(yr), note: `Tuổi ${getYearMeta(yr).canChi} (${yr} ÂL)` };
        }

        let d = 0,
            m = 0,
            y = 0;
        const dmy = text.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        const ymd = text.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
        if (dmy) {
            d = Number(dmy[1]);
            m = Number(dmy[2]);
            y = Number(dmy[3]);
        } else if (ymd) {
            y = Number(ymd[1]);
            m = Number(ymd[2]);
            d = Number(ymd[3]);
        } else {
            return null;
        }
        if (y < 1920 || y > 2100 || m < 1 || m > 12) return null;
        const maxDayInMonth = new Date(y, m, 0).getDate();
        if (d < 1 || d > maxDayInMonth) return null;

        let lunarYear = y;
        try {
            if (window.LunarEngine?.getFullDayInfo) {
                const info = window.LunarEngine.getFullDayInfo(d, m, y);
                if (info?.lunarYear) lunarYear = info.lunarYear;
            }
        } catch (err) {
            // Fallback
        }
        const meta = getYearMeta(lunarYear);
        return {
            lunarYear,
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            meta,
            note:
                lunarYear < y
                    ? `DL ${pad(d)}/${pad(m)}/${y} (Sinh trước Tết → ${meta.canChi} ${lunarYear})`
                    : `DL ${pad(d)}/${pad(m)}/${y} → ${meta.canChi} ${lunarYear}`,
        };
    };

    const getStoredHost = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            const user = raw ? JSON.parse(raw) : null;
            if (!user?.birthdate) return null;
            const parsed = parseHostBirth(user.birthdate);
            if (!parsed) return null;
            return { user, parsed };
        } catch (err) {
            return null;
        }
    };

    // ==================== 1. ĐÁNH GIÁ 1 NGÀY THEO MỤC ĐÍCH & TUỔI GIA CHỦ ====================
    const evaluateDayForPurpose = (dateObj, purposeId, hostMeta = null) => {
        const purpose = PURPOSES[purposeId] || PURPOSES.khaitruong;
        const d = dateObj.getDate();
        const m = dateObj.getMonth() + 1;
        const y = dateObj.getFullYear();

        let lunarDay = d;
        let lunarMonth = m;
        let lunarYear = y;
        let isLunarLeap = false;
        let dayCanChi = "";
        let dayNapAmName = "";
        let trucName = "";
        let solarTerm = "";
        let isHoangDao = false;

        if (window.LunarEngine && typeof window.LunarEngine.getFullDayInfo === "function") {
            const info = window.LunarEngine.getFullDayInfo(d, m, y);
            if (info) {
                lunarDay = info.lunarDay || d;
                lunarMonth = Math.abs(info.lunarMonth || m);
                lunarYear = info.lunarYear || y;
                isLunarLeap = Boolean(info.lunarLeap);
                dayCanChi = info.dayCanChi || "";
                dayNapAmName = info.dayNapAm || "";
                trucName = info.trucObj?.name || "";
                solarTerm = info.solarTerm || "";
            }
        }

        let cc = getCanChiFromStr(dayCanChi);
        if (!cc) {
            const jdn = getJdn(d, m, y);
            const sIdx = (((jdn + 9) % 10) + 10) % 10;
            const bIdx = (((jdn + 1) % 12) + 12) % 12;
            cc = { stemIdx: sIdx, branchIdx: bIdx, canChi: `${STEMS[sIdx]} ${BRANCHES[bIdx]}` };
            dayCanChi = cc.canChi;
        }

        const napAmObj = getNapAmByCanChi(cc.stemIdx, cc.branchIdx);
        if (!dayNapAmName) dayNapAmName = napAmObj.name;

        const mKey = ((lunarMonth - 1) % 12) + 1;
        if (!trucName) {
            const mBranch = (mKey + 1) % 12; // T1=Dần(2)
            trucName = TRUC_NAMES[(cc.branchIdx - mBranch + 12) % 12];
        }

        const hdList = HOANG_DAO_DAYS_BY_MONTH[mKey] || [];
        isHoangDao = hdList.includes(cc.branchIdx);

        // Chấm điểm 5 lớp Trạch Nhật (thang 100 điểm)
        let score = 50;
        const reasons = [];
        const badFlags = [];

        // Lớp 1: Hoàng Đạo / Hắc Đạo
        if (isHoangDao) {
            score += 18;
            reasons.push({ type: "good", title: "Ngày Hoàng Đạo", desc: `Ngày ${dayCanChi} thuộc lục thần Hoàng Đạo trong tháng ${lunarMonth} Âm lịch.` });
        } else {
            score -= 8;
            reasons.push({ type: "neutral", title: "Ngày Hắc Đạo", desc: "Không nằm trong nhóm 6 ngày Hoàng Đạo của tháng; nếu cần vẫn chọn giờ Hoàng Đạo hóa giải." });
        }

        // Lớp 2: 12 Trực Kiến Trừ theo đúng việc
        if (purpose.goodTruc.includes(trucName)) {
            score += 18;
            reasons.push({ type: "good", title: `Trực ${trucName} hợp việc`, desc: `Trực ${trucName} rất thuận lợi cho việc ${purpose.name.toLowerCase()}.` });
        } else if (purpose.badTruc.includes(trucName)) {
            score -= 18;
            badFlags.push(`Trực ${trucName} kỵ việc`);
            reasons.push({ type: "bad", title: `Trực ${trucName} bất lợi`, desc: `Trực ${trucName} không thuận cho ${purpose.name.toLowerCase()}, nên ưu tiên ngày khác.` });
        } else {
            score += 4;
            reasons.push({ type: "neutral", title: `Trực ${trucName} (Bình hòa)`, desc: `Trực ${trucName} ở mức trung tính với việc ${purpose.name.toLowerCase()}.` });
        }

        // Lớp 3: 4 Ngày Đại Kỵ Cổ Truyền
        if (TAM_NUONG_DAYS.has(lunarDay)) {
            score -= 22;
            badFlags.push("Tam Nương");
            reasons.push({ type: "bad", title: "Phạm ngày Tam Nương", desc: `Mùng ${lunarDay} Âm lịch thuộc nhóm Tam Nương (3, 7, 13, 18, 22, 27), kỵ khởi sự lớn.` });
        }
        if (NGUYET_KY_DAYS.has(lunarDay)) {
            score -= 22;
            badFlags.push("Nguyệt Kỵ");
            reasons.push({ type: "bad", title: "Phạm ngày Nguyệt Kỵ", desc: `Ngày ${lunarDay} Âm lịch phạm Nguyệt Kỵ (5, 14, 23 — "đi chơi còn lỗ nữa là đi buôn").` });
        }
        if (SAT_CHU_BRANCH_BY_MONTH[mKey] === cc.branchIdx) {
            score -= 28;
            badFlags.push("Sát Chủ");
            reasons.push({ type: "bad", title: "Phạm ngày Sát Chủ", desc: `Tháng ${lunarMonth} Âm lịch gặp ngày chi ${BRANCHES[cc.branchIdx]} phạm Sát Chủ, đại kỵ động thổ – cưới hỏi – an táng.` });
        }
        if (THO_TU_BY_MONTH[mKey] === dayCanChi) {
            score -= 28;
            badFlags.push("Thọ Tử");
            reasons.push({ type: "bad", title: "Phạm ngày Thọ Tử", desc: `Ngày ${dayCanChi} trong tháng ${lunarMonth} Âm lịch là ngày Thọ Tử, trăm việc đều kỵ.` });
        }

        // Lớp 4: Đối chiếu Bản mệnh & Địa Chi Gia chủ
        let hostMatchLabel = "Chưa nhập tuổi";
        let hostConflict = false;
        if (hostMeta) {
            const isXung = hasPair(LUC_XUNG, cc.branchIdx, hostMeta.branchIdx);
            const isHai = hasPair(LUC_HAI, cc.branchIdx, hostMeta.branchIdx);
            const isLucHop = hasPair(LUC_HOP, cc.branchIdx, hostMeta.branchIdx);
            const isTamHop =
                cc.branchIdx !== hostMeta.branchIdx &&
                TAM_HOP.some((g) => g.includes(cc.branchIdx) && g.includes(hostMeta.branchIdx));

            if (isXung) {
                score -= 30;
                hostConflict = true;
                hostMatchLabel = `Xung tuổi ${hostMeta.branch}`;
                badFlags.push("Xung tuổi gia chủ");
                reasons.push({ type: "bad", title: `Xung trực tiếp tuổi ${hostMeta.canChi}`, desc: `Ngày chi ${BRANCHES[cc.branchIdx]} Lục Xung với tuổi ${hostMeta.branch} của gia chủ — nên tránh dùng.` });
            } else if (isLucHop || isTamHop) {
                score += 14;
                hostMatchLabel = isLucHop ? "Lục Hợp tuổi chủ" : "Tam Hợp tuổi chủ";
                reasons.push({ type: "good", title: `${hostMatchLabel} (${hostMeta.canChi})`, desc: `Chi ngày ${BRANCHES[cc.branchIdx]} ${isLucHop ? "Lục Hợp" : "Tam Hợp"} với tuổi ${hostMeta.branch}, rất đắc nhân hòa.` });
            } else if (isHai) {
                score -= 10;
                hostMatchLabel = `Hại tuổi ${hostMeta.branch}`;
                reasons.push({ type: "bad", title: `Tương Hại tuổi ${hostMeta.branch}`, desc: `Ngày chi ${BRANCHES[cc.branchIdx]} phạm Lục Hại với gia chủ, giảm độ suôn sẻ.` });
            } else {
                score += 4;
                hostMatchLabel = "Bình hòa tuổi chủ";
            }

            // Ngũ Hành Nạp Âm ngày <-> gia chủ
            if (ELEM_GEN[napAmObj.el] === hostMeta.element) {
                score += 8;
                reasons.push({ type: "good", title: "Nạp Âm ngày sinh Bản mệnh", desc: `Ngày hành ${ELEM_VN[napAmObj.el]} tương sinh cho mệnh ${hostMeta.elementVn} của gia chủ.` });
            } else if (napAmObj.el === hostMeta.element) {
                score += 5;
            } else if (ELEM_OVERCOME[napAmObj.el] === hostMeta.element) {
                score -= 8;
                reasons.push({ type: "bad", title: "Nạp Âm ngày khắc Bản mệnh", desc: `Ngày hành ${ELEM_VN[napAmObj.el]} khắc mệnh ${hostMeta.elementVn}, nên chọn giờ tốt bổ trợ.` });
            }
        }

        // Lớp 5: Giờ Hoàng Đạo trong ngày (đã lọc bỏ giờ xung tuổi gia chủ)
        const rawHdHours = HOANG_DAO_HOURS_BY_BRANCH[cc.branchIdx] || [0, 3, 6, 9];
        const goodHours = rawHdHours
            .filter((hIdx) => !hostMeta || !hasPair(LUC_XUNG, hIdx, hostMeta.branchIdx))
            .map((hIdx) => ({
                branch: BRANCHES[hIdx],
                range: HOUR_RANGES[hIdx],
                label: `${BRANCHES[hIdx]} (${HOUR_RANGES[hIdx]})`,
            }));

        score = Math.max(0, Math.min(100, score));
        const hasSevereBad = badFlags.some((f) => ["Sát Chủ", "Thọ Tử", "Tam Nương", "Nguyệt Kỵ", "Xung tuổi gia chủ"].includes(f));
        if (hasSevereBad) score = Math.min(score, 54);

        let grade = "neutral";
        let gradeLabel = "Trung bình";
        if (score >= 82 && !hasSevereBad) {
            grade = "great";
            gradeLabel = "Đại Cát";
        } else if (score >= 68 && !hasSevereBad) {
            grade = "good";
            gradeLabel = "Cát lành";
        } else if (score < 55 || hasSevereBad) {
            grade = "bad";
            gradeLabel = "Nên tránh";
        }

        return {
            date: new Date(y, m - 1, d),
            isoDate: `${y}-${pad(m)}-${pad(d)}`,
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            weekday: WEEKDAYS_VN[dateObj.getDay()],
            lunarDay,
            lunarMonth,
            lunarYear,
            isLunarLeap,
            lunarStr: `${pad(lunarDay)}/${pad(lunarMonth)}/${lunarYear}${isLunarLeap ? " (Nhuận)" : ""} ÂL`,
            dayCanChi,
            dayNapAm: dayNapAmName,
            dayElement: napAmObj.el,
            dayElementVn: ELEM_VN[napAmObj.el],
            trucName,
            solarTerm,
            isHoangDao,
            score,
            grade,
            gradeLabel,
            hasSevereBad,
            hostMatchLabel,
            hostConflict,
            badFlags,
            reasons,
            goodHours,
            purpose,
        };
    };

    // Quét dải ngày liên tiếp
    const scanDateRange = ({ startDate = new Date(), daysCount = 45, purposeId = "khaitruong", hostMeta = null } = {}) => {
        const results = [];
        const base = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        for (let i = 0; i < daysCount; i++) {
            const probe = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
            results.push(evaluateDayForPurpose(probe, purposeId, hostMeta));
        }
        return results;
    };

    // ==================== 2. CÔNG CỤ TÍNH TRÙNG TANG (HIẾU SỰ) ====================
    // Quy tắc bấm đốt cổ truyền:
    // - Nam: khởi 10 tuổi tại Dần (2), đi thuận (+1)
    // - Nữ: khởi 10 tuổi tại Thân (8), đi nghịch (-1)
    // - Tứ Mộ (Sửu, Thìn, Mùi, Tuất) = Nhập Mộ | Tứ Sinh (Dần, Tỵ, Thân, Hợi) = Thiên Di | Tứ Chính (Tý, Mão, Ngọ, Dậu) = Trùng Tang
    const classifyTrungTangPalace = (branchIdx) => {
        if ([1, 4, 7, 10].includes(branchIdx)) {
            return { key: "nhap_mo", palaceLabel: "Nhập Mộ", tone: "good", desc: "Cung Tứ Mộ — mồ yên mả đẹp, có tác dụng hóa giải." };
        }
        if ([2, 5, 8, 11].includes(branchIdx)) {
            return { key: "thien_di", palaceLabel: "Thiên Di", tone: "neutral", desc: "Cung Tứ Sinh — xuất ngoại, ra đi thanh thản, không phạm Trùng." };
        }
        return { key: "trung_tang", palaceLabel: "Trùng Tang", tone: "bad", desc: "Cung Tứ Chính — rơi vào cung Trùng Tang, cần lưu tâm khi chọn ngày giờ an táng." };
    };

    const calculateTrungTang = ({ gender = "male", tuoiMu = 70, deathMonth = 1, deathDay = 1, deathHourIdx = 0 }) => {
        const isMale = gender !== "female";
        const dir = isMale ? 1 : -1;
        const startIdx = isMale ? 2 : 8; // Nam: Dần(2), Nữ: Thân(8)
        const age = Math.max(1, Math.min(120, Number(tuoiMu) || 1));
        const m = Math.max(1, Math.min(12, Number(deathMonth) || 1));
        const d = Math.max(1, Math.min(30, Number(deathDay) || 1));
        const h = Math.max(0, Math.min(11, Number(deathHourIdx) || 0));

        // Bước 1: Tính cung Tuổi
        let agePos = startIdx;
        if (age < 10) {
            agePos = (startIdx + dir * (age - 1) + 120) % 12;
        } else {
            const tens = Math.floor(age / 10);
            const ones = age % 10;
            const tensPos = (startIdx + dir * (tens - 1) + 120) % 12;
            agePos = (tensPos + dir * ones + 120) % 12;
        }

        // Bước 2–4: Từ cung liền trước nhảy sang cung kế tiếp đếm Tháng -> Ngày -> Giờ
        const monthPos = (agePos + dir * m + 120) % 12;
        const dayPos = (monthPos + dir * d + 120) % 12;
        const hourPos = (dayPos + dir * (h + 1) + 120) % 12;

        const steps = [
            { stepLabel: "Cung Tuổi mụ", label: "Cung Tuổi mụ", input: `${age} tuổi (${isMale ? "Nam" : "Nữ"})`, branchIdx: agePos, branch: BRANCHES[agePos], ...classifyTrungTangPalace(agePos) },
            { stepLabel: "Cung Tháng mất (ÂL)", label: "Cung Tháng mất (ÂL)", input: `Tháng ${m} Âm lịch`, branchIdx: monthPos, branch: BRANCHES[monthPos], ...classifyTrungTangPalace(monthPos) },
            { stepLabel: "Cung Ngày mất (ÂL)", label: "Cung Ngày mất (ÂL)", input: `Ngày ${d} Âm lịch`, branchIdx: dayPos, branch: BRANCHES[dayPos], ...classifyTrungTangPalace(dayPos) },
            { stepLabel: "Cung Giờ mất", label: "Cung Giờ mất", input: `Giờ ${BRANCHES[h]} (${HOUR_RANGES[h]})`, branchIdx: hourPos, branch: BRANCHES[hourPos], ...classifyTrungTangPalace(hourPos) },
        ];

        const trungCount = steps.filter((s) => s.key === "trung_tang").length;
        const nhapMoCount = steps.filter((s) => s.key === "nhap_mo").length;
        const thienDiCount = steps.filter((s) => s.key === "thien_di").length;

        let verdictTone = "good";
        let verdictTitle = "Bình an — Không phạm Trùng Tang";
        let verdictDesc =
            "Cả 4 cung Tuổi, Tháng, Ngày, Giờ đều rơi vào Nhập Mộ hoặc Thiên Di. Gia đình an tâm tổ chức hậu sự trang nghiêm, giữ tâm thanh tịnh.";

        if (trungCount > 0 && nhapMoCount >= 2) {
            verdictTone = "neutral";
            verdictTitle = `Có ${trungCount} cung Trùng nhưng được ${nhapMoCount} cung Nhập Mộ hóa giải`;
            verdictDesc =
                "Theo phép bấm cổ truyền, gặp nhiều cung Nhập Mộ (đặc biệt rơi vào Ngày hoặc Giờ) giúp chế hóa đáng kể cung Trùng. Chỉ cần chọn giờ khâm liệm, an táng tránh Sát Chủ và tuổi xung với người mất.";
        } else if (trungCount === 1) {
            verdictTone = "neutral";
            verdictTitle = "Phạm 1 cung Trùng (Nhẹ)";
            verdictDesc =
                nhapMoCount > 0
                    ? "Có 1 cung Trùng nhưng đồng thời có cung Nhập Mộ tiết chế. Gia đình chọn ngày giờ an táng tốt, làm việc thiện hồi hướng là yên ổn."
                    : "Chỉ vướng 1 cung Trùng mức nhẹ. Nên tham khảo thêm ngày giờ hạ huyệt đẹp ở tab Lọc Ngày Tốt (mục An táng / Cải táng) và giữ tâm an hòa.";
        } else if (trungCount === 2) {
            verdictTone = "bad";
            verdictTitle = `Phạm ${trungCount} cung Trùng Tang`;
            verdictDesc =
                "Có 2 mốc rơi vào cung Tứ Chính. Theo tập tục truyền thống, gia đình nên cẩn trọng chọn giờ nhập quan – di quan – hạ huyệt hợp tuổi và nhờ thầy/chùa hướng dẫn nghi lễ cầu siêu, hồi hướng công đức.";
        } else if (trungCount >= 3) {
            verdictTone = "bad";
            verdictTitle = `Phạm Trùng Tang nặng (${trungCount}/4 cung)`;
            verdictDesc =
                "Nhiều mốc rơi vào cung Tứ Chính. Kết quả mang tính tham khảo học thuật để gia đình cẩn trọng chọn ngày giờ an táng chuẩn xác, tránh Sát Chủ – Thọ Tử và tụng kinh cầu siêu cho người đã khuất.";
        }

        return {
            steps,
            trungCount,
            nhapMoCount,
            thienDiCount,
            verdictTone,
            verdictTitle,
            verdictDesc,
        };
    };

    window.DungSuEngine = {
        PURPOSES,
        BRANCHES,
        HOUR_RANGES,
        getYearMeta,
        parseHostBirth,
        getStoredHost,
        evaluateDayForPurpose,
        scanDateRange,
        calculateTrungTang,
    };
})();
