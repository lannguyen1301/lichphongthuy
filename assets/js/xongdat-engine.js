// assets/js/xongdat-engine.js
// Lõi tính Xem Tuổi Xông Đất (Xông Nhà Đầu Xuân) chuẩn học thuật:
// - Đầy đủ 60 Lục Thập Hoa Giáp & Ngũ Hành Nạp Âm
// - Chấm điểm minh bạch 6 tiêu chí (thang 100 điểm): Ngũ Hành, Thiên Can, Địa Chi đối chiếu với cả Gia chủ lẫn Năm mới
// - Cảnh báo Tam Tai & Phạm Thái Tuế, đồng bộ tự động Gia chủ + Người thân từ Hồ sơ
// - Tự quy đổi ngày Mùng 1 Tết Dương lịch, Giờ Hoàng Đạo sáng Mùng 1 & Hướng Hỷ Thần / Tài Thần
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";

    // Index 0..9 bắt đầu từ Giáp -> khớp ((year - 4) % 10 + 10) % 10
    const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    // Index 0..11 bắt đầu từ Tý -> khớp ((year - 4) % 12 + 12) % 12
    const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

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

    // 30 cặp Nạp Âm chuẩn Lục Thập Hoa Giáp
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

    const ELEM_VN = {
        metal: "Kim",
        wood: "Mộc",
        water: "Thủy",
        fire: "Hỏa",
        earth: "Thổ",
    };

    const ELEM_GEN = {
        wood: "fire",
        fire: "earth",
        earth: "metal",
        metal: "water",
        water: "wood",
    };

    const ELEM_OVERCOME = {
        wood: "earth",
        earth: "water",
        water: "fire",
        fire: "metal",
        metal: "wood",
    };

    // Thiên Can Hợp (cách 5) & Xung (cách 6, trừ Mậu-Kỷ trung cung)
    const STEM_HOP_PAIRS = [
        [0, 5],
        [1, 6],
        [2, 7],
        [3, 8],
        [4, 9],
    ];
    const STEM_XUNG_PAIRS = [
        [0, 6],
        [1, 7],
        [2, 8],
        [3, 9],
    ];

    // Địa Chi Tam Hợp, Lục Hợp, Lục Xung, Lục Hại, Tương Hình
    const TAM_HOP_GROUPS = [
        [8, 0, 4], // Thân - Tý - Thìn
        [2, 6, 10], // Dần - Ngọ - Tuất
        [5, 9, 1], // Tỵ - Dậu - Sửu
        [11, 3, 7], // Hợi - Mão - Mùi
    ];
    const LUC_HOP_PAIRS = [
        [0, 1], // Tý - Sửu
        [2, 11], // Dần - Hợi
        [3, 10], // Mão - Tuất
        [4, 9], // Thìn - Dậu
        [5, 8], // Tỵ - Thân
        [6, 7], // Ngọ - Mùi
    ];
    const LUC_XUNG_PAIRS = [
        [0, 6], // Tý - Ngọ
        [1, 7], // Sửu - Mùi
        [2, 8], // Dần - Thân
        [3, 9], // Mão - Dậu
        [4, 10], // Thìn - Tuất
        [5, 11], // Tỵ - Hợi
    ];
    const LUC_HAI_PAIRS = [
        [0, 7], // Tý - Mùi
        [1, 6], // Sửu - Ngọ
        [2, 5], // Dần - Tỵ
        [3, 4], // Mão - Thìn
        [8, 11], // Thân - Hợi
        [9, 10], // Dậu - Tuất
    ];
    const TUONG_HINH_PAIRS = [
        [0, 3], // Tý - Mão
        [2, 5],
        [5, 8],
        [2, 8], // Dần - Tỵ - Thân
        [1, 10],
        [10, 7],
        [1, 7], // Sửu - Tuất - Mùi
    ];

    const TAM_TAI_GROUPS = [
        { birth: [8, 0, 4], disaster: [2, 3, 4] },
        { birth: [2, 6, 10], disaster: [8, 9, 10] },
        { birth: [5, 9, 1], disaster: [11, 0, 1] },
        { birth: [11, 3, 7], disaster: [5, 6, 7] },
    ];

    // Giờ Hoàng Đạo theo Địa Chi ngày (index 0..11)
    const HOANG_DAO_BY_BRANCH = {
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

    // Hỷ Thần & Tài Thần theo Thiên Can ngày (index 0..9: Giáp..Quý)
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

    const FALLBACK_ZODIAC_FILES = [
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

    const pad = (n) => String(n).padStart(2, "0");

    const hasPair = (pairs, a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

    const getYearMeta = (year) => {
        const y = Number(year);
        const stemIdx = (((y - 4) % 10) + 10) % 10;
        const branchIdx = (((y - 4) % 12) + 12) % 12;
        const idx60 = (((y - 4) % 60) + 60) % 60;
        const napAm = NAP_AM_30[Math.floor(idx60 / 2)];

        // Ưu tiên lấy đúng tên file icon con giáp từ ReminderEngine nếu có
        let zodiacFile = FALLBACK_ZODIAC_FILES[branchIdx];
        try {
            if (window.ReminderEngine && typeof window.ReminderEngine.buildUserDestinyProfile === "function") {
                const probe = window.ReminderEngine.buildUserDestinyProfile({
                    birthdate: `${y}-06-15`,
                    gender: "male",
                });
                if (probe?.yearZodiacFile) zodiacFile = probe.yearZodiacFile;
            }
        } catch (err) {
            // Giữ fallback
        }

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
            zodiacFile,
        };
    };

    const convertSolarToLunarYear = (day, month, year) => {
        try {
            if (window.LunarEngine && typeof window.LunarEngine.getFullDayInfo === "function") {
                const info = window.LunarEngine.getFullDayInfo(day, month, year);
                if (info && info.lunarYear) {
                    return { lunarDay: info.lunarDay, lunarMonth: info.lunarMonth, lunarYear: info.lunarYear };
                }
            }
            if (window.Solar && typeof window.Solar.fromYmd === "function") {
                const lunar = window.Solar.fromYmd(year, month, day).getLunar();
                if (lunar && typeof lunar.getYear === "function") {
                    return {
                        lunarDay: lunar.getDay(),
                        lunarMonth: Math.abs(lunar.getMonth()),
                        lunarYear: lunar.getYear(),
                    };
                }
            }
        } catch (err) {
            // Fallback
        }
        return { lunarDay: day, lunarMonth: month, lunarYear: year };
    };

    // Phân tích đầu vào linh hoạt: "1986" | "13/01/1987" | "1987-01-13"
    const parseBirthInput = (raw) => {
        const text = String(raw || "").trim();
        if (!text) return null;

        if (/^\d{4}$/.test(text)) {
            const yr = Number(text);
            if (yr < 1920 || yr > 2100) return null;
            const meta = getYearMeta(yr);
            return {
                mode: "lunarYear",
                lunarYear: yr,
                solarDateStr: "",
                beforeTet: false,
                meta,
                note: `Năm sinh Âm lịch ${yr} (${meta.canChi} — ${meta.napAm})`,
            };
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

        const lunar = convertSolarToLunarYear(d, m, y);
        const beforeTet = lunar.lunarYear < y;
        const meta = getYearMeta(lunar.lunarYear);

        return {
            mode: "solarDate",
            solarDateStr: `${pad(d)}/${pad(m)}/${y}`,
            lunarDay: lunar.lunarDay,
            lunarMonth: lunar.lunarMonth,
            lunarYear: lunar.lunarYear,
            beforeTet,
            meta,
            note: beforeTet
                ? `DL ${pad(d)}/${pad(m)}/${y} (Sinh trước Tết → Âm lịch ${lunar.lunarYear} ${meta.canChi})`
                : `DL ${pad(d)}/${pad(m)}/${y} → Âm lịch ${lunar.lunarYear} (${meta.canChi})`,
        };
    };

    const checkTamTai = (birthBranchIdx, targetBranchIdx) => {
        const g = TAM_TAI_GROUPS.find((item) => item.birth.includes(birthBranchIdx));
        if (!g) return { has: false, label: "Không phạm" };
        const pos = g.disaster.indexOf(targetBranchIdx);
        if (pos === -1) return { has: false, label: "Không phạm" };
        return { has: true, label: `Phạm Tam Tai (Năm ${pos + 1}/3)` };
    };

    // ==================== CHẤM ĐIỂM 6 TIÊU CHÍ (THANG 100 ĐIỂM) ====================
    const evaluateGuestForHost = (hostLunarYear, guestLunarYear, targetYear, extra = {}) => {
        const host = getYearMeta(hostLunarYear);
        const guest = getYearMeta(guestLunarYear);
        const target = getYearMeta(targetYear);

        const criteria = [];
        let total = 0;

        // 1. Ngũ Hành Khách <-> Gia chủ (tối đa 20đ)
        let elHostScore = 10;
        let elHostStatus = "neutral";
        let elHostLabel = "Bình hòa";
        let elHostDesc = `${guest.elementVn} và ${host.elementVn} không sinh không khắc.`;

        if (ELEM_GEN[guest.element] === host.element) {
            elHostScore = 20;
            elHostStatus = "good";
            elHostLabel = "Tương sinh nhập (Đại cát)";
            elHostDesc = `Mệnh Khách (${guest.napAm}) sinh cho Gia chủ (${host.napAm}), rất vượng khí đầu năm.`;
        } else if (guest.element === host.element) {
            elHostScore = 16;
            elHostStatus = "good";
            elHostLabel = "Tỷ hòa (Cùng hành)";
            elHostDesc = `Cùng hành ${guest.elementVn}, đồng thanh tương ứng, dễ tạo hòa khí.`;
        } else if (ELEM_GEN[host.element] === guest.element) {
            elHostScore = 13;
            elHostStatus = "good";
            elHostLabel = "Tương sinh xuất";
            elHostDesc = `Gia chủ (${host.elementVn}) sinh Khách (${guest.elementVn}), ở mức khá tốt.`;
        } else if (ELEM_OVERCOME[host.element] === guest.element) {
            elHostScore = 6;
            elHostStatus = "neutral";
            elHostLabel = "Gia chủ khắc Khách";
            elHostDesc = `Chủ khắc Khách, không đại kỵ nhưng độ hanh thông giảm nhẹ.`;
        } else if (ELEM_OVERCOME[guest.element] === host.element) {
            elHostScore = 0;
            elHostStatus = "bad";
            elHostLabel = "Tương khắc (Kỵ)";
            elHostDesc = `Mệnh Khách (${guest.elementVn}) khắc Gia chủ (${host.elementVn}), nên tránh chọn.`;
        }
        total += elHostScore;
        criteria.push({
            key: "elHost",
            title: "Ngũ Hành Khách ↔ Gia chủ",
            score: elHostScore,
            max: 20,
            status: elHostStatus,
            label: elHostLabel,
            desc: elHostDesc,
        });

        // 2. Thiên Can Khách <-> Gia chủ (tối đa 15đ)
        let stemHostScore = 10;
        let stemHostStatus = "neutral";
        let stemHostLabel = "Bình hòa";
        let stemHostDesc = `Can ${guest.stem} và ${host.stem} bình ổn, không xung khắc.`;
        if (hasPair(STEM_HOP_PAIRS, guest.stemIdx, host.stemIdx)) {
            stemHostScore = 15;
            stemHostStatus = "good";
            stemHostLabel = "Thiên Can Tương Hợp";
            stemHostDesc = `${guest.stem} hợp ${host.stem} — mở đầu thuận lợi, dễ gặp quý nhân.`;
        } else if (hasPair(STEM_XUNG_PAIRS, guest.stemIdx, host.stemIdx)) {
            stemHostScore = 0;
            stemHostStatus = "bad";
            stemHostLabel = "Thiên Can Tương Xung";
            stemHostDesc = `${guest.stem} xung ${host.stem}, dễ phát sinh trắc trở hoặc bất đồng.`;
        }
        total += stemHostScore;
        criteria.push({
            key: "stemHost",
            title: "Thiên Can Khách ↔ Gia chủ",
            score: stemHostScore,
            max: 15,
            status: stemHostStatus,
            label: stemHostLabel,
            desc: stemHostDesc,
        });

        // 3. Địa Chi Khách <-> Gia chủ (tối đa 20đ)
        let brHostScore = 12;
        let brHostStatus = "neutral";
        let brHostLabel = "Bình hòa";
        let brHostDesc = `Tuổi ${guest.branch} và ${host.branch} không xung không hại.`;
        const isHostTamHop =
            guest.branchIdx !== host.branchIdx &&
            TAM_HOP_GROUPS.some((g) => g.includes(guest.branchIdx) && g.includes(host.branchIdx));
        const isHostLucHop = hasPair(LUC_HOP_PAIRS, guest.branchIdx, host.branchIdx);
        const isHostXung = hasPair(LUC_XUNG_PAIRS, guest.branchIdx, host.branchIdx);
        const isHostHai = hasPair(LUC_HAI_PAIRS, guest.branchIdx, host.branchIdx);
        const isHostHinh = hasPair(TUONG_HINH_PAIRS, guest.branchIdx, host.branchIdx);

        if (isHostLucHop) {
            brHostScore = 20;
            brHostStatus = "good";
            brHostLabel = "Lục Hợp (Đại cát)";
            brHostDesc = `${guest.branch} – ${host.branch} thuộc cặp Lục Hợp quý nhân, cực kỳ tốt khi xông nhà.`;
        } else if (isHostTamHop) {
            brHostScore = 20;
            brHostStatus = "good";
            brHostLabel = "Tam Hợp (Đại cát)";
            brHostDesc = `${guest.branch} – ${host.branch} cùng bộ Tam Hợp, giúp gia đạo hưng vượng.`;
        } else if (isHostXung) {
            brHostScore = 0;
            brHostStatus = "bad";
            brHostLabel = "Lục Xung (Đại kỵ)";
            brHostDesc = `${guest.branch} xung trực tiếp với ${host.branch} của Gia chủ — tuyệt đối tránh.`;
        } else if (isHostHai || isHostHinh) {
            brHostScore = 4;
            brHostStatus = "bad";
            brHostLabel = isHostHai ? "Tương Hại" : "Tương Hình";
            brHostDesc = `${guest.branch} và ${host.branch} phạm ${isHostHai ? "Lục Hại" : "Tương Hình"}, không nên ưu tiên.`;
        }
        total += brHostScore;
        criteria.push({
            key: "brHost",
            title: "Địa Chi Khách ↔ Gia chủ",
            score: brHostScore,
            max: 20,
            status: brHostStatus,
            label: brHostLabel,
            desc: brHostDesc,
        });

        // 4. Ngũ Hành Khách <-> Năm mới (tối đa 15đ)
        let elYearScore = 10;
        let elYearStatus = "neutral";
        let elYearLabel = "Bình hòa";
        let elYearDesc = `Hành ${guest.elementVn} bình hòa với năm ${target.canChi} (${target.elementVn}).`;
        if (ELEM_GEN[guest.element] === target.element || ELEM_GEN[target.element] === guest.element) {
            elYearScore = 15;
            elYearStatus = "good";
            elYearLabel = "Tương sinh với năm mới";
            elYearDesc = `Mệnh ${guest.elementVn} tương sinh với hành ${target.elementVn} của năm ${target.canChi}.`;
        } else if (guest.element === target.element) {
            elYearScore = 12;
            elYearStatus = "good";
            elYearLabel = "Tỷ hòa năm mới";
            elYearDesc = `Cùng hành ${guest.elementVn} với năm ${target.canChi}, giữ vận ổn định.`;
        } else if (ELEM_OVERCOME[guest.element] === target.element || ELEM_OVERCOME[target.element] === guest.element) {
            elYearScore = 3;
            elYearStatus = "bad";
            elYearLabel = "Tương khắc năm mới";
            elYearDesc = `Hành ${guest.elementVn} khắc với năm ${target.canChi} (${target.elementVn}).`;
        }
        total += elYearScore;
        criteria.push({
            key: "elYear",
            title: `Ngũ Hành Khách ↔ Năm ${target.canChi}`,
            score: elYearScore,
            max: 15,
            status: elYearStatus,
            label: elYearLabel,
            desc: elYearDesc,
        });

        // 5. Thiên Can Khách <-> Năm mới (tối đa 10đ)
        let stemYearScore = 7;
        let stemYearStatus = "neutral";
        let stemYearLabel = "Bình hòa";
        let stemYearDesc = `Can ${guest.stem} bình ổn với Can ${target.stem} của năm ${targetYear}.`;
        if (hasPair(STEM_HOP_PAIRS, guest.stemIdx, target.stemIdx)) {
            stemYearScore = 10;
            stemYearStatus = "good";
            stemYearLabel = "Tương Hợp năm mới";
            stemYearDesc = `${guest.stem} hợp ${target.stem} — đón vượng khí trực tiếp của năm ${target.canChi}.`;
        } else if (hasPair(STEM_XUNG_PAIRS, guest.stemIdx, target.stemIdx)) {
            stemYearScore = 0;
            stemYearStatus = "bad";
            stemYearLabel = "Xung Thiên Can năm";
            stemYearDesc = `${guest.stem} xung ${target.stem} của năm mới, giảm cát khí.`;
        }
        total += stemYearScore;
        criteria.push({
            key: "stemYear",
            title: `Thiên Can Khách ↔ Năm ${target.canChi}`,
            score: stemYearScore,
            max: 10,
            status: stemYearStatus,
            label: stemYearLabel,
            desc: stemYearDesc,
        });

        // 6. Địa Chi Khách <-> Năm mới (tối đa 20đ)
        let brYearScore = 12;
        let brYearStatus = "neutral";
        let brYearLabel = "Bình hòa";
        let brYearDesc = `Tuổi ${guest.branch} không xung phá Thái Tuế năm ${target.branch}.`;
        let thaiTueWarning = "";

        const isYearTamHop =
            guest.branchIdx !== target.branchIdx &&
            TAM_HOP_GROUPS.some((g) => g.includes(guest.branchIdx) && g.includes(target.branchIdx));
        const isYearLucHop = hasPair(LUC_HOP_PAIRS, guest.branchIdx, target.branchIdx);
        const isYearXung = hasPair(LUC_XUNG_PAIRS, guest.branchIdx, target.branchIdx);
        const isYearTrinh = guest.branchIdx === target.branchIdx;
        const isYearHai = hasPair(LUC_HAI_PAIRS, guest.branchIdx, target.branchIdx);
        const isYearHinh = hasPair(TUONG_HINH_PAIRS, guest.branchIdx, target.branchIdx);

        if (isYearLucHop) {
            brYearScore = 20;
            brYearStatus = "good";
            brYearLabel = "Lục Hợp Thái Tuế (Đại cát)";
            brYearDesc = `${guest.branch} Lục Hợp với năm ${target.branch}, rất đắc thiên thời.`;
        } else if (isYearTamHop) {
            brYearScore = 20;
            brYearStatus = "good";
            brYearLabel = "Tam Hợp Thái Tuế (Đại cát)";
            brYearDesc = `${guest.branch} Tam Hợp với năm ${target.branch}, dễ hanh thông mọi việc.`;
        } else if (isYearXung) {
            brYearScore = 0;
            brYearStatus = "bad";
            brYearLabel = "Xung Thái Tuế (Đại kỵ)";
            brYearDesc = `${guest.branch} xung trực tiếp năm ${target.branch}, phạm Xung Thái Tuế.`;
            thaiTueWarning = "Xung Thái Tuế";
        } else if (isYearTrinh) {
            brYearScore = 4;
            brYearStatus = "bad";
            brYearLabel = "Trực Thái Tuế (Năm tuổi)";
            brYearDesc = `Tuổi ${guest.branch} gặp đúng năm tuổi ${target.branch}, nên nhường người khác xông nhà.`;
            thaiTueWarning = "Năm tuổi (Trực Thái Tuế)";
        } else if (isYearHai || isYearHinh) {
            brYearScore = 5;
            brYearStatus = "bad";
            brYearLabel = isYearHai ? "Hại Thái Tuế" : "Hình Thái Tuế";
            brYearDesc = `Tuổi ${guest.branch} phạm ${isYearHai ? "Hại" : "Hình"} Thái Tuế năm ${target.branch}.`;
            thaiTueWarning = isYearHai ? "Hại Thái Tuế" : "Hình Thái Tuế";
        }
        total += brYearScore;
        criteria.push({
            key: "brYear",
            title: `Địa Chi Khách ↔ Năm ${target.canChi}`,
            score: brYearScore,
            max: 20,
            status: brYearStatus,
            label: brYearLabel,
            desc: brYearDesc,
        });

        // Kiểm tra Tam Tai của Khách trong năm xông đất
        const tamTai = checkTamTai(guest.branchIdx, target.branchIdx);
        const warnings = [];
        if (thaiTueWarning) warnings.push(thaiTueWarning);
        if (tamTai.has) {
            warnings.push(tamTai.label);
            total = Math.max(0, total - 8);
        }

        // Nếu có đại kỵ Lục Xung với gia chủ hoặc Xung Thái Tuế -> giới hạn trần điểm để tránh lọt nhóm Tốt
        const hasFatal = isHostXung || isYearXung;
        if (hasFatal) total = Math.min(total, 52);

        let grade = "neutral";
        let gradeLabel = "Khá (Dùng được)";
        if (total >= 80 && !hasFatal) {
            grade = "great";
            gradeLabel = "Đại Cát";
        } else if (total >= 68 && !hasFatal) {
            grade = "good";
            gradeLabel = "Tốt";
        } else if (total < 55 || hasFatal) {
            grade = "bad";
            gradeLabel = "Nên tránh";
        }

        const tuoiMu = targetYear - guestLunarYear + 1;

        return {
            host,
            guest,
            target,
            score: total,
            grade,
            gradeLabel,
            tuoiMu,
            tamTai,
            warnings,
            criteria,
            ...extra,
        };
    };

    // Tìm Top tuổi xông đất đẹp nhất cho gia chủ trong năm targetYear (ưu tiên khách 18–68 tuổi)
    const getTopCandidates = (hostLunarYear, targetYear, { minAge = 18, maxAge = 68, limit = 12 } = {}) => {
        const results = [];
        const minBirthYear = Math.max(1930, targetYear - maxAge + 1);
        const maxBirthYear = targetYear - minAge + 1;

        for (let y = maxBirthYear; y >= minBirthYear; y--) {
            // Bỏ qua nếu trùng chính năm sinh gia chủ khi chọn danh sách khách ngoài
            if (y === Number(hostLunarYear)) continue;
            const evaluated = evaluateGuestForHost(hostLunarYear, y, targetYear);
            if (evaluated.grade !== "bad") {
                results.push(evaluated);
            }
        }

        results.sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            if (a.warnings.length !== b.warnings.length) return a.warnings.length - b.warnings.length;
            // Ưu tiên độ tuổi sung sức 28–55 nếu bằng điểm
            const distA = Math.abs(a.tuoiMu - 40);
            const distB = Math.abs(b.tuoiMu - 40);
            return distA - distB;
        });

        return results.slice(0, limit);
    };

    // Tính thông tin Mùng 1 Tết (Ngày Dương lịch, Can Chi ngày, Giờ Hoàng Đạo mở cửa & Hướng Hỷ/Tài Thần)
    const getTetOpeningInfo = (targetYear) => {
        const target = getYearMeta(targetYear);
        let solarStr = "";
        let dayCanChi = "";
        let goodMorningHours = [];
        let hyThan = "";
        let taiThan = "";

        try {
            if (window.LunarEngine && typeof window.LunarEngine.convertLunar2Solar === "function") {
                const conv = window.LunarEngine.convertLunar2Solar(1, 1, targetYear, 0);
                if (conv && conv.sDay > 0) {
                    solarStr = `${pad(conv.sDay)}/${pad(conv.sMonth)}/${conv.sYear}`;
                    const full = window.LunarEngine.getFullDayInfo(conv.sDay, conv.sMonth, conv.sYear);
                    if (full && full.dayCanChi) {
                        dayCanChi = full.dayCanChi;
                        const parts = full.dayCanChi.trim().split(/\s+/);
                        const sIdx = STEMS.indexOf(parts[0]);
                        const bIdx = BRANCHES.indexOf(parts[1]);
                        if (sIdx !== -1) {
                            hyThan = HY_THAN_BY_STEM[sIdx];
                            taiThan = TAI_THAN_BY_STEM[sIdx];
                        }
                        if (bIdx !== -1 && HOANG_DAO_BY_BRANCH[bIdx]) {
                            // Ưu tiên các giờ đẹp từ Giao thừa đến hết trưa (Tý -> Ngọ: index 0..6)
                            goodMorningHours = HOANG_DAO_BY_BRANCH[bIdx]
                                .filter((hIdx) => hIdx <= 6)
                                .map((hIdx) => `Giờ ${BRANCHES[hIdx]} (${HOUR_RANGES[hIdx]})`);
                        }
                    }
                }
            }
        } catch (err) {
            console.warn("[XongDatEngine] Không đọc được Mùng 1 Tết:", err);
        }

        return {
            year: targetYear,
            canChi: target.canChi,
            napAm: target.napAm,
            element: target.element,
            elementVn: target.elementVn,
            solarStr: solarStr || `Mùng 1 Tết ${target.canChi}`,
            dayCanChi,
            goodMorningHours,
            hyThan,
            taiThan,
        };
    };

    // Đọc Hồ sơ Gia chủ & Danh sách Người thân từ localStorage (đồng bộ trực tiếp profile.html)
    const getProfileAndFamily = () => {
        try {
            const rawUser = localStorage.getItem(USER_STORAGE_KEY);
            const user = rawUser ? JSON.parse(rawUser) : null;
            const isLoggedIn = Boolean(user && typeof user === "object");

            let selfParsed = null;
            if (isLoggedIn && user.birthdate) {
                selfParsed = parseBirthInput(user.birthdate);
            }

            let familyRaw = [];
            if (window.ReminderEngine && typeof window.ReminderEngine.getFamilyList === "function") {
                familyRaw = window.ReminderEngine.getFamilyList();
            } else {
                const rawFam = localStorage.getItem(FAMILY_STORAGE_KEY);
                const parsedFam = rawFam ? JSON.parse(rawFam) : [];
                familyRaw = Array.isArray(parsedFam) ? parsedFam : [];
            }

            const family = [];
            if (isLoggedIn && Array.isArray(familyRaw)) {
                familyRaw.forEach((fm, idx) => {
                    const p = parseBirthInput(fm?.birthdate);
                    if (!p) return;
                    family.push({
                        id: fm.id || `fam_${idx}`,
                        name: fm.name || `Người thân ${idx + 1}`,
                        relation: fm.relation || "Người thân",
                        parsed: p,
                    });
                });
            }

            return { isLoggedIn, user, selfParsed, family };
        } catch (err) {
            return { isLoggedIn: false, user: null, selfParsed: null, family: [] };
        }
    };

    window.XongDatEngine = {
        getYearMeta,
        parseBirthInput,
        evaluateGuestForHost,
        getTopCandidates,
        getTetOpeningInfo,
        getProfileAndFamily,
    };
})();
