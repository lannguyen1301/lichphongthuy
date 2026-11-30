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
