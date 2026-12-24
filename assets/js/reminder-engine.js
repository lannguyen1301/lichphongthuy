// assets/js/reminder-engine.js
// Bộ máy Thời Vận Cá Nhân (Âm lịch + Bát Tự 4 Trụ + Tử Vi Mệnh-Thân-Cục + 4 Hạn Năm + Thần Số Học Đầy Đủ + Cung Phi + Hoàng Đạo + Kinh Dịch + Nhịp Sinh Học),
// Nối thật API ./api/holidays/buddhism.json & fasting-presets.json,
// Chấm Hợp/Xung Người thân, Nhắc Trước (T-1) / Trong Ngày (T-0), Chuông Header & Xuất .ics
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";
    const ANNIV_STORAGE_KEY = "feng_shui_lunar_anniversaries";
    const REMINDER_STATE_KEY = "feng_shui_reminder_state";

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtmlSafe = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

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
    const BRANCH_ELEMENTS = [
        "water",
        "earth",
        "wood",
        "wood",
        "earth",
        "fire",
        "fire",
        "earth",
        "metal",
        "metal",
        "earth",
        "water",
    ];
    const BRANCH_KEYS = ["ty", "suu", "dan", "mao", "thin", "ty_snake", "ngo", "mui", "than", "dau", "tuat", "hoi"];
    const BRANCH_CLASH = [6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4, 5];
    const BRANCH_HARM = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8];
    const BRANCH_DESTRUCT = [9, 4, 11, 6, 1, 8, 3, 10, 5, 0, 7, 2];
    const BRANCH_SIX_HARMONY = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
    const BRANCH_TRINE_GROUPS = [
        [0, 4, 8],
        [1, 5, 9],
        [2, 6, 10],
        [3, 7, 11],
    ];

    const TAM_TAI_MAP = {
        0: [2, 3, 4],
        4: [2, 3, 4],
        8: [2, 3, 4], // Thân - Tý - Thìn -> Dần, Mão, Thìn
        2: [8, 9, 10],
        6: [8, 9, 10],
        10: [8, 9, 10], // Dần - Ngọ - Tuất -> Thân, Dậu, Tuất
        5: [11, 0, 1],
        9: [11, 0, 1],
        1: [11, 0, 1], // Tỵ - Dậu - Sửu -> Hợi, Tý, Sửu
        11: [5, 6, 7],
        3: [5, 6, 7],
        7: [5, 6, 7], // Hợi - Mão - Mùi -> Tỵ, Ngọ, Mùi
    };

    const PENALTY_PAIRS = [
        [0, 3],
        [2, 5],
        [5, 8],
        [2, 8],
        [1, 10],
        [10, 7],
        [1, 7],
    ];

    const HOANG_OC_6 = [
        { name: "Nhất Cát", isBad: false, note: "Cát lợi — thuận xây dựng, an cư lạc nghiệp" },
        { name: "Nhị Nghi", isBad: false, note: "Cát lợi — hưng vượng, nhà cửa sinh tài" },
        { name: "Tam Địa Sát", isBad: true, note: "Phạm Hoang Ốc — dễ hao tổn sức khỏe nếu động thổ" },
        { name: "Tứ Tấn Tài", isBad: false, note: "Cát lợi — phúc lộc song toàn, thuận khởi công" },
        { name: "Ngũ Thọ Tử", isBad: true, note: "Phạm Hoang Ốc — tránh đứng tên xây cất, nên mượn tuổi" },
        { name: "Lục Hoang Ốc", isBad: true, note: "Phạm Hoang Ốc — khó tụ khí, nên trì hoãn hoặc mượn tuổi" },
    ];

    const CUC_MAP = {
        1: { name: "Kim Tứ Cục", key: "metal", num: 4 },
        2: { name: "Thủy Nhị Cục", key: "water", num: 2 },
        3: { name: "Hỏa Lục Cục", key: "fire", num: 6 },
        4: { name: "Thổ Ngũ Cục", key: "earth", num: 5 },
        5: { name: "Mộc Tam Cục", key: "wood", num: 3 },
    };

    const MENH_CHU_BY_CHI = [
        "Tham Lang",
        "Cự Môn",
        "Lộc Tồn",
        "Văn Khúc",
        "Liêm Trinh",
        "Vũ Khúc",
        "Phá Quân",
        "Vũ Khúc",
        "Liêm Trinh",
        "Văn Khúc",
        "Lộc Tồn",
        "Cự Môn",
    ];

    const THAN_CHU_BY_CHI = [
        "Linh Tinh",
        "Thiên Tướng",
        "Thiên Lương",
        "Thiên Đồng",
        "Văn Xương",
        "Thiên Cơ",
        "Hỏa Tinh",
        "Thiên Tướng",
        "Thiên Lương",
        "Thiên Đồng",
        "Văn Xương",
        "Thiên Cơ",
    ];

    const PYTHAGORAS_LETTER_VAL = {
        A: 1,
        J: 1,
        S: 1,
        B: 2,
        K: 2,
        T: 2,
        C: 3,
        L: 3,
        U: 3,
        D: 4,
        M: 4,
        V: 4,
        E: 5,
        N: 5,
        W: 5,
        F: 6,
        O: 6,
        X: 6,
        G: 7,
        P: 7,
        Y: 7,
        H: 8,
        Q: 8,
        Z: 8,
        I: 9,
        R: 9,
    };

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

    // Bảng Cung Phi Bát Trạch chuẩn (Lạc Thư 1..9)
    const CUNG_PHI_MAP = {
        1: {
            quai: "Khảm",
            element: "Thủy",
            elementKey: "water",
            group: "Đông Tứ Mệnh",
            good: [
                { dir: "Đông Nam", star: "Sinh Khí" },
                { dir: "Chính Đông", star: "Thiên Y" },
                { dir: "Chính Nam", star: "Diên Niên" },
                { dir: "Chính Bắc", star: "Phục Vị" },
            ],
            bad: ["Tây Nam", "Đông Bắc", "Tây Bắc", "Chính Tây"],
        },
        2: {
            quai: "Khôn",
            element: "Thổ",
            elementKey: "earth",
            group: "Tây Tứ Mệnh",
            good: [
                { dir: "Đông Bắc", star: "Sinh Khí" },
                { dir: "Chính Tây", star: "Thiên Y" },
                { dir: "Tây Bắc", star: "Diên Niên" },
                { dir: "Tây Nam", star: "Phục Vị" },
            ],
            bad: ["Chính Bắc", "Đông Nam", "Chính Đông", "Chính Nam"],
        },
        3: {
            quai: "Chấn",
            element: "Mộc",
            elementKey: "wood",
            group: "Đông Tứ Mệnh",
            good: [
                { dir: "Chính Nam", star: "Sinh Khí" },
                { dir: "Chính Bắc", star: "Thiên Y" },
                { dir: "Đông Nam", star: "Diên Niên" },
                { dir: "Chính Đông", star: "Phục Vị" },
            ],
            bad: ["Chính Tây", "Tây Bắc", "Tây Nam", "Đông Bắc"],
        },
        4: {
            quai: "Tốn",
            element: "Mộc",
            elementKey: "wood",
            group: "Đông Tứ Mệnh",
            good: [
                { dir: "Chính Bắc", star: "Sinh Khí" },
                { dir: "Chính Nam", star: "Thiên Y" },
                { dir: "Chính Đông", star: "Diên Niên" },
                { dir: "Đông Nam", star: "Phục Vị" },
            ],
            bad: ["Đông Bắc", "Tây Nam", "Chính Tây", "Tây Bắc"],
        },
        6: {
            quai: "Càn",
            element: "Kim",
            elementKey: "metal",
            group: "Tây Tứ Mệnh",
            good: [
                { dir: "Chính Tây", star: "Sinh Khí" },
                { dir: "Đông Bắc", star: "Thiên Y" },
                { dir: "Tây Nam", star: "Diên Niên" },
                { dir: "Tây Bắc", star: "Phục Vị" },
            ],
            bad: ["Chính Nam", "Chính Đông", "Chính Bắc", "Đông Nam"],
        },
        7: {
            quai: "Đoài",
            element: "Kim",
            elementKey: "metal",
            group: "Tây Tứ Mệnh",
            good: [
                { dir: "Tây Bắc", star: "Sinh Khí" },
                { dir: "Tây Nam", star: "Thiên Y" },
                { dir: "Đông Bắc", star: "Diên Niên" },
                { dir: "Chính Tây", star: "Phục Vị" },
            ],
            bad: ["Chính Đông", "Chính Nam", "Đông Nam", "Chính Bắc"],
        },
        8: {
            quai: "Cấn",
            element: "Thổ",
            elementKey: "earth",
            group: "Tây Tứ Mệnh",
            good: [
                { dir: "Tây Nam", star: "Sinh Khí" },
                { dir: "Tây Bắc", star: "Thiên Y" },
                { dir: "Chính Tây", star: "Diên Niên" },
                { dir: "Đông Bắc", star: "Phục Vị" },
            ],
            bad: ["Đông Nam", "Chính Bắc", "Chính Nam", "Chính Đông"],
        },
        9: {
            quai: "Ly",
            element: "Hỏa",
            elementKey: "fire",
            group: "Đông Tứ Mệnh",
            good: [
                { dir: "Chính Đông", star: "Sinh Khí" },
                { dir: "Đông Nam", star: "Thiên Y" },
                { dir: "Chính Bắc", star: "Diên Niên" },
                { dir: "Chính Nam", star: "Phục Vị" },
            ],
            bad: ["Tây Bắc", "Chính Tây", "Đông Bắc", "Tây Nam"],
        },
    };

    const KING_WEN_MATRIX = [
        [1, 10, 13, 25, 44, 6, 33, 12],
        [43, 58, 49, 17, 28, 47, 31, 45],
        [14, 38, 30, 21, 50, 64, 56, 35],
        [34, 54, 55, 51, 32, 40, 62, 16],
        [9, 61, 37, 42, 57, 59, 53, 20],
        [5, 60, 63, 3, 48, 29, 39, 8],
        [26, 41, 22, 27, 18, 4, 52, 23],
        [11, 19, 36, 24, 46, 7, 15, 2],
    ];

    const TRIGRAM_NAMES = [
        "",
        "Càn (Trời)",
        "Đoài (Đầm)",
        "Ly (Lửa)",
        "Chấn (Sấm)",
        "Tốn (Gió)",
        "Khảm (Nước)",
        "Cấn (Núi)",
        "Khôn (Đất)",
    ];

    const BIO_CYCLES = [
        { key: "phys", name: "Thể chất", period: 23, color: "#2563eb" },
        { key: "emo", name: "Tình cảm", period: 28, color: "#10b981" },
        { key: "intel", name: "Trí tuệ", period: 33, color: "#f97316" },
        { key: "intuit", name: "Trực giác", period: 38, color: "#8b5cf6" },
    ];

    const VEGAN_PLANS = {
        nhi_trai: { label: "Nhị trai (2 ngày/tháng)", days: [1, 15], shortDays: [1, 15] },
        tam_trai: { label: "Tam trai (3 ngày/tháng)", days: [1, 15, 30], shortDays: [1, 15, 29] },
        tu_trai: { label: "Tứ trai (4 ngày/tháng)", days: [1, 14, 15, 30], shortDays: [1, 14, 15, 29] },
        luc_trai: {
            label: "Lục trai (6 ngày/tháng)",
            days: [8, 14, 15, 23, 29, 30],
            shortDays: [8, 14, 15, 23, 28, 29],
        },
        bat_trai: {
            label: "Bát trai (8 ngày/tháng)",
            days: [1, 8, 14, 15, 18, 23, 24, 30],
            shortDays: [1, 8, 14, 15, 18, 23, 24, 29],
        },
        thap_trai: {
            label: "Thập trai (10 ngày/tháng)",
            days: [1, 8, 14, 15, 18, 23, 24, 28, 29, 30],
            shortDays: [1, 8, 14, 15, 18, 23, 24, 27, 28, 29],
        },
        chay_truong: { label: "Chay trường (Hằng ngày)", days: "all", shortDays: "all" },
        custom: { label: "Tự chọn theo sức", days: [], shortDays: [] },
    };

    let buddhistHolidaysCache = [];
    let buddhistLoaded = false;
    let ichingMapCache = null;
    let ichingLoadPromise = null;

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
            biorhythmCritical: true,
        },
        onDayMode: "schedule",
        customTimes: ["06:30", "11:15", "17:00"],
        repeatIntervalHours: 2,
        quietHours: { start: "22:00", end: "06:00" },
        browserNotification: false,
        soundAlert: true,
    };

    const DEFAULT_USER_TEMPLATE = {
        name: "Nguyễn Ngọc Lân",
        email: "ngoclan@lichphongthuy.vn",
        phone: "",
        birthdate: "1987-01-13",
        birthdateConfirmed: true,
        inputCalendar: "solar",
        birthHourKnown: true,
        birthHourPrecision: "exact",
        birthHourKey: "mao",
        gender: "male",
        element: "fire",
        profileCompleted: true,
        password: "Demo@1234",
    };

    const normalizeBuddhistItems = (raw) => {
        const list = Array.isArray(raw) ? raw : raw?.data || raw?.events || raw?.holidays || [];
        const normalized = [];

        list.forEach((item) => {
            const title =
                typeof item.name === "object"
                    ? item.name?.vi || item.name?.en || ""
                    : item.name || item.ten || item.title || "";
            if (!title) return;

            const isLunar = !item.calendar_type || item.calendar_type === "lunar";
            if (!isLunar) return;

            const lDay = Number(item.day || item.lunarDay || item.lunar_day || 0);
            const lMonth = Number(item.month || item.lunarMonth || item.lunar_month || 0);
            const lastDayRule = item.rule?.type === "last_day_of_lunar_month" || lDay === 30;

            if (lDay >= 1 && lDay <= 30 && lMonth >= 1 && lMonth <= 12) {
                normalized.push({ lunarDay: lDay, lunarMonth: lMonth, name: title, lastDayRule });
            }
        });

        return normalized;
    };

    const loadBuddhistHolidays = async () => {
        if (buddhistLoaded) return buddhistHolidaysCache;
        buddhistLoaded = true;

        try {
            const res = await fetch("./api/holidays/buddhism.json");
            if (res.ok) {
                const parsed = normalizeBuddhistItems(await res.json());
                if (parsed.length > 0) buddhistHolidaysCache = parsed;
            }
        } catch (err) {
            // Giữ mảng rỗng nếu thiếu API
        }

        try {
            const presetRes = await fetch("./api/holidays/fasting-presets.json");
            if (presetRes.ok) {
                const presets = await presetRes.json();
                if (Array.isArray(presets)) {
                    presets.forEach((p) => {
                        if (!p.id || p.id === "none") return;
                        VEGAN_PLANS[p.id] = {
                            label: p.label || VEGAN_PLANS[p.id]?.label || p.id,
                            days: p.mode === "every_day" ? "all" : p.full_month_days || [],
                            shortDays: p.mode === "every_day" ? "all" : p.short_month_days || p.full_month_days || [],
                        };
                    });
                }
            }
        } catch (err) {
            // Giữ VEGAN_PLANS mặc định
        }

        return buddhistHolidaysCache;
    };

    const loadIchingIndex = async () => {
        if (ichingMapCache) return ichingMapCache;
        if (ichingLoadPromise) return ichingLoadPromise;

        ichingLoadPromise = (async () => {
            const map = new Map();
            for (const path of ["./api/iching.json", "./api/iching-cards.json", "./api/iching-card.json"]) {
                try {
                    const res = await fetch(path);
                    if (!res.ok) continue;
                    const data = await res.json();
                    const list = Array.isArray(data) ? data : data?.data || [];
                    list.forEach((item) => {
                        const id = Number(item.id ?? item.number);
                        if (id >= 1 && id <= 64) {
                            map.set(id, {
                                id,
                                name: typeof item.name === "object" ? item.name.full || item.name.short : item.name,
                                slug: item.slug || `${pad(id)}`,
                                fortune: item.fortune?.label || item.status?.label || "Bình Hòa",
                                advice: item.meaning?.advice || item.advice || "",
                            });
                        }
                    });
                    if (map.size > 0) break;
                } catch (err) {
                    // Thử path kế tiếp
                }
            }
            ichingMapCache = map;
            return ichingMapCache;
        })();

        return ichingLoadPromise;
    };

    const getStoredUser = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            if (!raw) return null;
            const u = JSON.parse(raw);
            return {
                ...DEFAULT_USER_TEMPLATE,
                ...u,
                birthHourPrecision: ["exact", "estimated", "unknown"].includes(u.birthHourPrecision)
                    ? u.birthHourPrecision
                    : u.birthHourKnown === false || u.birthHourKey === "unknown"
                      ? "unknown"
                      : "exact",
                birthHourKnown:
                    u.birthHourPrecision !== "unknown" && u.birthHourKnown !== false && u.birthHourKey !== "unknown",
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

    const getFamilyList = () => {
        try {
            const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (err) {
            return [];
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

    // ==================== BỘ TÍNH THẦN SỐ HỌC PYTHAGORAS ĐẦY ĐỦ (HỌ TÊN + NGÀY SINH) ====================
    const reducePythagoras = (num, keepMaster = true) => {
        let sum = Number(num) || 0;
        while (sum > 9 && !(keepMaster && (sum === 11 || sum === 22 || sum === 33))) {
            sum = String(sum)
                .split("")
                .reduce((acc, ch) => acc + Number(ch), 0);
        }
        return sum || 1;
    };

    const computeLifePathNumber = (birthdateStr) => {
        const digits = String(birthdateStr || "").replace(/\D/g, "");
        if (digits.length < 8) return 1;
        const sum = digits.split("").reduce((acc, ch) => acc + Number(ch), 0);
        return reducePythagoras(sum, true);
    };

    const calcFullNumerology = (fullName = "", birthdateStr = "", targetDate = new Date()) => {
        const lifePath = computeLifePathNumber(birthdateStr);
        const [, bm, bd] = String(birthdateStr || "")
            .split("-")
            .map(Number);
        const attitude = bm && bd ? reducePythagoras(bd + bm, false) : 1;
        const personalYear = bm && bd ? reducePythagoras(bd + bm + targetDate.getFullYear(), false) : 1;
        const personalMonth = reducePythagoras(personalYear + (targetDate.getMonth() + 1), false);

        const cleanName = String(fullName || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toUpperCase()
            .replace(/[^A-Z\s]/g, " ")
            .trim();

        const words = cleanName.split(/\s+/).filter(Boolean);
        let totalSum = 0;
        let vowelSum = 0;
        let consonantSum = 0;

        const isBaseVowel = (ch) => ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U";

        words.forEach((word) => {
            for (let i = 0; i < word.length; i++) {
                const ch = word[i];
                const val = PYTHAGORAS_LETTER_VAL[ch] || 0;
                if (!val) continue;
                totalSum += val;
                const prev = word[i - 1] || "";
                const next = word[i + 1] || "";
                const isYAsVowel = ch === "Y" && !isBaseVowel(prev) && !isBaseVowel(next);
                if (isBaseVowel(ch) || isYAsVowel) vowelSum += val;
                else consonantSum += val;
            }
        });

        const hasName = totalSum > 0;
        return {
            hasName,
            lifePath,
            expression: hasName ? reducePythagoras(totalSum, true) : lifePath,
            soulUrge: hasName && vowelSum > 0 ? reducePythagoras(vowelSum, true) : lifePath,
            personality: hasName && consonantSum > 0 ? reducePythagoras(consonantSum, true) : lifePath,
            attitude,
            personalYear,
            personalMonth,
        };
    };

    // ==================== BỘ TÍNH TỬ VI CƠ BẢN (MỆNH – THÂN – CỤC) & 4 HẠN NĂM ====================
    const calcTuViCore = (lunarYear, lunarMonth, hourChiIdx, hourKnown = true, gender = "male") => {
        if (!window.LunarEngine || !lunarYear) return null;
        const CAN = window.LunarEngine.THIEN_CAN;
        const CHI = window.LunarEngine.DIA_CHI;

        const yCan = (lunarYear + 6) % 10;
        const yChi = (lunarYear + 8) % 12;
        const isYangYear = yCan % 2 === 0;
        const yinYangLabel = `${isYangYear ? "Dương" : "Âm"} ${gender === "female" ? "Nữ" : "Nam"}`;
        const thanChu = THAN_CHU_BY_CHI[yChi] || "";

        if (!hourKnown) {
            return {
                hourKnown: false,
                yinYangLabel,
                amDuongLy: "Cần giờ sinh để lập Cung Mệnh – Thân",
                menhCanChi: "Ẩn giờ sinh",
                thanChi: "Ẩn giờ sinh",
                cucName: "Chưa định Cục",
                cucKey: "earth",
                menhChu: "—",
                thanChu,
            };
        }

        const safeMonth = Math.min(12, Math.max(1, Number(lunarMonth) || 1));
        const safeHour = Math.min(11, Math.max(0, Number(hourChiIdx) || 0));
        const menhChi = (2 + (safeMonth - 1) - safeHour + 24) % 12;
        const thanChi = (2 + (safeMonth - 1) + safeHour) % 12;

        // Ngũ Hổ Độn tìm Thiên Can cung Mệnh
        const danCan = ((yCan % 5) * 2 + 2) % 10;
        const offsetFromDan = (menhChi - 2 + 12) % 12;
        const menhCan = (danCan + offsetFromDan) % 10;

        // Ngũ Hành Cục từ Nạp Âm (menhCan, menhChi)
        const canVal = Math.floor(menhCan / 2) + 1;
        const chiVal = Math.floor(menhChi / 2) % 3;
        let napAmSum = canVal + chiVal;
        if (napAmSum > 5) napAmSum -= 5;
        const cuc = CUC_MAP[napAmSum] || CUC_MAP[3];

        const isYangMenh = menhChi % 2 === 0;
        const amDuongLy = isYangYear === isYangMenh ? "Âm Dương thuận lý" : "Âm Dương nghịch lý";

        return {
            hourKnown: true,
            yinYangLabel,
            amDuongLy,
            menhCanChi: `${CAN[menhCan]} ${CHI[menhChi]}`,
            menhChiName: CHI[menhChi],
            thanChi: CHI[thanChi],
            cucName: cuc.name,
            cucKey: cuc.key,
            cucNum: cuc.num,
            menhChu: MENH_CHU_BY_CHI[menhChi] || "",
            thanChu,
        };
    };

    const calcAnnualAfflictions = (lunarYear, targetYear = new Date().getFullYear()) => {
        if (!window.LunarEngine || !lunarYear) return null;
        const CAN = window.LunarEngine.THIEN_CAN;
        const CHI = window.LunarEngine.DIA_CHI;

        const tuoiMu = Math.max(1, targetYear - lunarYear + 1);
        const bChi = (lunarYear + 8) % 12;
        const tCan = (targetYear + 6) % 10;
        const tChi = (targetYear + 8) % 12;
        const targetYearCanChi = `${CAN[tCan]} ${CHI[tChi]}`;

        // 1. Tam Tai
        const ttList = TAM_TAI_MAP[bChi] || [];
        const ttIdx = ttList.indexOf(tChi);
        const tamTai =
            ttIdx !== -1
                ? {
                      key: "tamtai",
                      label: "Tam Tai",
                      isBad: true,
                      status: `Phạm năm thứ ${ttIdx + 1}`,
                      detail:
                          ttIdx === 1
                              ? "Năm giữa Tam Tai — tránh mở rộng mạo hiểm, giữ nền tảng sẵn có."
                              : "Thận trọng khi khởi sự lớn, đi xa và giấy tờ tài chính.",
                  }
                : {
                      key: "tamtai",
                      label: "Tam Tai",
                      isBad: false,
                      status: "Không phạm",
                      detail: `Năm ${targetYearCanChi} bình an, không rơi vào chu kỳ 3 năm Tam Tai.`,
                  };

        // 2. Thái Tuế
        const isPenalty = PENALTY_PAIRS.some(([a, b]) => (a === bChi && b === tChi) || (b === bChi && a === tChi));
        let thaiTue;
        if (bChi === tChi) {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: true,
                status: "Trực Thái Tuế",
                detail: "Năm bản mệnh — dễ có biến động lớn, nên giữ tâm bình tĩnh và hành sự chắc chắn.",
            };
        } else if (BRANCH_CLASH[bChi] === tChi) {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: true,
                status: "Xung Thái Tuế",
                detail: "Địa chi Lục Xung — đề phòng thay đổi công việc, di chuyển hoặc tranh chấp.",
            };
        } else if (BRANCH_HARM[bChi] === tChi) {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: true,
                status: "Hại Thái Tuế",
                detail: "Chú ý lời ăn tiếng nói, quan hệ hợp tác và kiểm tra kỹ hợp đồng.",
            };
        } else if (BRANCH_DESTRUCT[bChi] === tChi) {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: true,
                status: "Phá Thái Tuế",
                detail: "Dễ gặp trục trặc nhỏ giữa chừng — nên có phương án dự phòng tài chính.",
            };
        } else if (isPenalty) {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: true,
                status: "Hình Thái Tuế",
                detail: "Giữ kỷ luật pháp lý, tránh nóng nảy hay vướng vào thị phi.",
            };
        } else {
            thaiTue = {
                key: "thaitue",
                label: "Thái Tuế",
                isBad: false,
                status: "Không phạm",
                detail: `Tuổi ${CHI[bChi]} không phạm Thái Tuế trong năm ${targetYearCanChi}.`,
            };
        }

        // 3. Kim Lâu
        const klRem = tuoiMu % 9;
        const klMap = {
            1: { status: "Kim Lâu Thân", detail: "Kỵ đứng tên xây nhà, cưới hỏi cho bản thân." },
            3: { status: "Kim Lâu Thê", detail: "Hạn liên quan đến người bạn đời nếu tiến hành đại sự." },
            6: { status: "Kim Lâu Tử", detail: "Cân nhắc mượn tuổi khi khởi công xây dựng để giữ hòa khí gia đạo." },
            8: { status: "Kim Lâu Lục Súc", detail: "Thận trọng khi đầu tư trang trại, kinh doanh lớn." },
        };
        const kimLau = klMap[klRem]
            ? { key: "kimlau", label: "Kim Lâu", isBad: true, ...klMap[klRem] }
            : {
                  key: "kimlau",
                  label: "Kim Lâu",
                  isBad: false,
                  status: "Không phạm",
                  detail: `Tuổi mụ ${tuoiMu} không phạm Kim Lâu — thuận lợi đại sự.`,
              };

        // 4. Hoang Ốc
        const hoIdx = tuoiMu >= 10 ? (Math.floor(tuoiMu / 10) - 1 + (tuoiMu % 10)) % 6 : (tuoiMu - 1) % 6;
        const hoObj = HOANG_OC_6[hoIdx] || HOANG_OC_6[0];
        const hoangOc = {
            key: "hoangoc",
            label: "Hoang Ốc",
            isBad: hoObj.isBad,
            status: hoObj.name,
            detail: hoObj.note,
        };

        const items = [tamTai, thaiTue, kimLau, hoangOc];
        const warnCount = items.filter((i) => i.isBad).length;

        return {
            targetYear,
            targetYearCanChi,
            tuoiMu,
            warnCount,
            items,
        };
    };

    const calcCungPhi = (lunarYear, gender = "male") => {
        const rem = lunarYear % 9 || 9;
        let num = gender === "female" ? (rem + 4) % 9 || 9 : (11 - rem) % 9 || 9;
        if (num === 5) num = gender === "female" ? 8 : 2;
        return { number: num, ...(CUNG_PHI_MAP[num] || CUNG_PHI_MAP[2]) };
    };

    const getWesternZodiac = (month, day) => {
        const code = month * 100 + day;
        if (code >= 1222 || code <= 119)
            return {
                slug: "capricorn",
                name: "Ma Kết",
                symbol: "♑",
                element: "Đất",
                planet: "Sao Thổ",
                range: "22/12 – 19/01",
            };
        if (code <= 218)
            return {
                slug: "aquarius",
                name: "Bảo Bình",
                symbol: "♒",
                element: "Khí",
                planet: "Sao Thiên Vương",
                range: "20/01 – 18/02",
            };
        if (code <= 320)
            return {
                slug: "pisces",
                name: "Song Ngư",
                symbol: "♓",
                element: "Nước",
                planet: "Sao Hải Vương",
                range: "19/02 – 20/03",
            };
        if (code <= 419)
            return {
                slug: "aries",
                name: "Bạch Dương",
                symbol: "♈",
                element: "Lửa",
                planet: "Sao Hỏa",
                range: "21/03 – 19/04",
            };
        if (code <= 520)
            return {
                slug: "taurus",
                name: "Kim Ngưu",
                symbol: "♉",
                element: "Đất",
                planet: "Sao Kim",
                range: "20/04 – 20/05",
            };
        if (code <= 621)
            return {
                slug: "gemini",
                name: "Song Tử",
                symbol: "♊",
                element: "Khí",
                planet: "Sao Thủy",
                range: "21/05 – 21/06",
            };
        if (code <= 722)
            return {
                slug: "cancer",
                name: "Cự Giải",
                symbol: "♋",
                element: "Nước",
                planet: "Mặt Trăng",
                range: "22/06 – 22/07",
            };
        if (code <= 822)
            return {
                slug: "leo",
                name: "Sư Tử",
                symbol: "♌",
                element: "Lửa",
                planet: "Mặt Trời",
                range: "23/07 – 22/08",
            };
        if (code <= 922)
            return {
                slug: "virgo",
                name: "Xử Nữ",
                symbol: "♍",
                element: "Đất",
                planet: "Sao Thủy",
                range: "23/08 – 22/09",
            };
        if (code <= 1023)
            return {
                slug: "libra",
                name: "Thiên Bình",
                symbol: "♎",
                element: "Khí",
                planet: "Sao Kim",
                range: "23/09 – 23/10",
            };
        if (code <= 1121)
            return {
                slug: "scorpio",
                name: "Bọ Cạp",
                symbol: "♏",
                element: "Nước",
                planet: "Sao Diêm Vương",
                range: "24/10 – 21/11",
            };
        return {
            slug: "sagittarius",
            name: "Nhân Mã",
            symbol: "♐",
            element: "Lửa",
            planet: "Sao Mộc",
            range: "22/11 – 21/12",
        };
    };

    const calcBiorhythmSnapshot = (birthdateStr, targetDate = new Date()) => {
        const [y, m, d] = String(birthdateStr || "")
            .split("-")
            .map(Number);
        if (!y || !m || !d) return null;
        const birth = new Date(y, m - 1, d);
        const target = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
        const daysAlive = Math.floor((target - birth) / 86400000);
        const isFutureBirth = daysAlive < 0;

        let sum = 0;
        const items = BIO_CYCLES.map((c) => {
            const rad = (2 * Math.PI * daysAlive) / c.period;
            const pct = isFutureBirth ? 0 : Math.round(Math.sin(rad) * 100);
            const isRising = isFutureBirth ? true : Math.cos(rad) >= 0;
            sum += pct;
            const isCritical = !isFutureBirth && Math.abs(pct) <= 12;
            const isPeak = !isFutureBirth && pct >= 75;
            return { ...c, pct, isRising, isCritical, isPeak };
        });

        return {
            daysAlive,
            isFutureBirth,
            avgPct: Math.round(sum / items.length),
            items,
            criticalItems: items.filter((i) => i.isCritical),
            peakItems: items.filter((i) => i.isPeak),
        };
    };

    const calcBirthHexagram = (yearChiIdx, lunarMonth, lunarDay, hourChiIdx, hourKnown) => {
        const yNum = (yearChiIdx || 0) + 1;
        const upper = (yNum + lunarMonth + lunarDay) % 8 || 8;
        const lowerSeed = hourKnown ? yNum + lunarMonth + lunarDay + (hourChiIdx + 1) : lunarMonth + lunarDay;
        const lower = lowerSeed % 8 || 8;
        const hexId = KING_WEN_MATRIX[upper - 1]?.[lower - 1] || 14;
        const cached = ichingMapCache?.get(hexId);
        return {
            id: hexId,
            upperName: TRIGRAM_NAMES[upper],
            lowerName: TRIGRAM_NAMES[lower],
            name: cached?.name || `Quẻ số ${pad(hexId)}`,
            fortune: cached?.fortune || "Chu Dịch",
            href: `./iching-detail.html?num=${hexId}`,
        };
    };

    // Tóm tắt Bát Tự (4 Trụ + tỷ lệ 5 Hành thiếu/vượng + Dụng/Hỷ/Kỵ Thần)
    const calcBaziSummary = (user) => {
        if (!window.LunarEngine || !user?.birthdate) return null;
        const [y, m, d] = String(user.birthdate).split("-").map(Number);
        if (!y || !m || !d) return null;

        const CAN = window.LunarEngine.THIEN_CAN;
        const CHI = window.LunarEngine.DIA_CHI;
        const hourKnown = user.birthHourKnown !== false && user.birthHourKey !== "unknown";
        const hourIdx = hourKnown ? Math.max(0, BRANCH_KEYS.indexOf(user.birthHourKey || "mao")) : 3;
        const repHour24 = hourIdx === 0 ? 0 : hourIdx * 2 - 1;
        const info = window.LunarEngine.getFullDayInfo(d, m, y, repHour24);

        const baziYear = m < 2 || (m === 2 && d < 4) ? y - 1 : y;
        const yearStemIdx = (baziYear + 6) % 10;
        const yearChiIdx = (baziYear + 8) % 12;
        const monthStemIdx = ((yearStemIdx % 5) * 2 + info.lunarMonth + 1) % 10;
        const monthChiIdx = (info.lunarMonth + 1) % 12;
        const dayStemIdx = (info.jd + 9) % 10;
        const dayChiIdx = info.dayChiIdx;
        const ratStemIdx = ((dayStemIdx % 5) * 2) % 10;
        const hourStemIdx = (ratStemIdx + hourIdx) % 10;

        const dmKey = STEM_ELEMENTS[dayStemIdx];
        const dmMeta = ELEMENT_META[dmKey];

        const pillars = [
            {
                key: "year",
                label: "Trụ Năm",
                can: CAN[yearStemIdx],
                chi: CHI[yearChiIdx],
                canEl: STEM_ELEMENTS[yearStemIdx],
                chiEl: BRANCH_ELEMENTS[yearChiIdx],
                hidden: false,
            },
            {
                key: "month",
                label: "Trụ Tháng",
                can: CAN[monthStemIdx],
                chi: CHI[monthChiIdx],
                canEl: STEM_ELEMENTS[monthStemIdx],
                chiEl: BRANCH_ELEMENTS[monthChiIdx],
                hidden: false,
            },
            {
                key: "day",
                label: "Trụ Ngày (Nhật Chủ)",
                can: CAN[dayStemIdx],
                chi: CHI[dayChiIdx],
                canEl: dmKey,
                chiEl: BRANCH_ELEMENTS[dayChiIdx],
                isDayMaster: true,
                hidden: false,
            },
            hourKnown
                ? {
                      key: "hour",
                      label: "Trụ Giờ",
                      can: CAN[hourStemIdx],
                      chi: CHI[hourIdx],
                      canEl: STEM_ELEMENTS[hourStemIdx],
                      chiEl: BRANCH_ELEMENTS[hourIdx],
                      hidden: false,
                  }
                : {
                      key: "hour",
                      label: "Trụ Giờ",
                      can: "Ẩn",
                      chi: "giờ",
                      canEl: "",
                      chiEl: "",
                      hidden: true,
                  },
        ];

        const counts = { metal: 0, wood: 0, water: 0, fire: 0, earth: 0 };
        pillars.forEach((p) => {
            if (p.hidden) return;
            if (p.canEl) counts[p.canEl]++;
            if (p.chiEl) counts[p.chiEl]++;
        });
        const totalChars = hourKnown ? 8 : 6;
        const elemOrder = ["wood", "fire", "earth", "metal", "water"];
        const elementStats = elemOrder.map((k) => ({
            key: k,
            vn: ELEMENT_META[k].vn,
            name: ELEMENT_META[k].name,
            count: counts[k],
            pct: Math.round((counts[k] / totalChars) * 100),
        }));

        const missingElements = elementStats.filter((e) => e.count === 0).map((e) => e.vn);
        const pillarsElem = hourKnown
            ? [STEM_ELEMENTS[yearStemIdx], STEM_ELEMENTS[monthStemIdx], dmKey, STEM_ELEMENTS[hourStemIdx]]
            : [STEM_ELEMENTS[yearStemIdx], STEM_ELEMENTS[monthStemIdx], dmKey];
        const supportCount = pillarsElem.filter((k) => k === dmKey || k === dmMeta.genBy).length;
        const isWeak = hourKnown ? supportCount <= 2 : supportCount <= 1;
        const yongShinKey = isWeak ? dmMeta.genBy : dmMeta.generates;
        const xiShinKey = isWeak ? dmKey : dmMeta.controls;
        const jiShinKey = isWeak ? dmMeta.controls : dmMeta.genBy;

        return {
            mode: hourKnown ? "Tứ Trụ" : "Tam Trụ (ẩn giờ)",
            hourKnown,
            dayMasterName: `${CAN[dayStemIdx]} ${dmMeta.vn}`,
            dayMasterKey: dmKey,
            strengthLabel: isWeak ? "Thân Nhược (cần bổ trợ)" : "Thân Vượng (cần tiết khí)",
            yongShinKey,
            xiShinKey,
            jiShinKey,
            yongShinMeta: ELEMENT_META[yongShinKey],
            xiShinMeta: ELEMENT_META[xiShinKey],
            jiShinMeta: ELEMENT_META[jiShinKey],
            pillars,
            elementStats,
            missingElements,
        };
    };

    // Hồ sơ Bản mệnh đầy đủ (Tứ Trụ + Tử Vi + 4 Hạn Năm + Thần Số Học + Cung Phi + Hoàng Đạo + Kinh Dịch)
    const buildUserDestinyProfile = (user) => {
        if (!window.LunarEngine || !user?.birthdate) return null;
        const [y, m, d] = String(user.birthdate).split("-").map(Number);
        if (!y || !m || !d) return null;

        const hourKnown = user.birthHourKnown !== false && user.birthHourKey !== "unknown";
        const hourIdx = hourKnown ? Math.max(0, BRANCH_KEYS.indexOf(user.birthHourKey || "mao")) : 3;
        const repHour24 = hourIdx === 0 ? 0 : hourIdx * 2 - 1;
        const info = window.LunarEngine.getFullDayInfo(d, m, y, repHour24);
        const baziSummary = calcBaziSummary(user);

        const yearNapAmElemKey = info.yearNapAm.endsWith("Kim")
            ? "metal"
            : info.yearNapAm.endsWith("Mộc")
              ? "wood"
              : info.yearNapAm.endsWith("Thủy")
                ? "water"
                : info.yearNapAm.endsWith("Hỏa")
                  ? "fire"
                  : "earth";

        const numerology = calcFullNumerology(user.name || "", user.birthdate);
        const tuViCore = calcTuViCore(info.lunarYear, info.lunarMonth, hourIdx, hourKnown, user.gender || "male");
        const annualAfflictions = calcAnnualAfflictions(info.lunarYear, new Date().getFullYear());

        return {
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            lunarStr: `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`,
            lunarYear: info.lunarYear,
            lunarMonth: info.lunarMonth,
            lunarDay: info.lunarDay,
            calculationMode: baziSummary?.mode || (hourKnown ? "Tứ Trụ" : "Tam Trụ (ẩn giờ)"),
            hourKnown,
            yearCanChi: info.yearCanChi,
            yearChiIdx: info.yearChiIdx,
            baziYearChiIdx: ((m < 2 || (m === 2 && d < 4) ? y - 1 : y) + 8) % 12,
            yearZodiacFile: info.yearZodiacFile,
            yearNapAm: info.yearNapAm,
            yearNapAmElemKey,
            dayMasterName: baziSummary?.dayMasterName || "",
            dayMasterKey: baziSummary?.dayMasterKey || "fire",
            yongShinKey: baziSummary?.yongShinKey || "wood",
            xiShinKey: baziSummary?.xiShinKey || "fire",
            jiShinKey: baziSummary?.jiShinKey || "metal",
            baziSummary,
            tuViCore,
            annualAfflictions,
            numerology,
            lifePath: numerology.lifePath,
            cungPhi: calcCungPhi(info.lunarYear, user.gender || "male"),
            westernZodiac: getWesternZodiac(m, d),
            birthHexagram: calcBirthHexagram(info.yearChiIdx, info.lunarMonth, info.lunarDay, hourIdx, hourKnown),
        };
    };

    const evaluateCompatibility = (ownerDestiny, memberDestiny) => {
        if (!ownerDestiny || !memberDestiny) return null;
        let score = 68;
        const notes = [];

        const c1 = ownerDestiny.yearChiIdx;
        const c2 = memberDestiny.yearChiIdx;
        if (BRANCH_SIX_HARMONY[c1] === c2) {
            score += 20;
            notes.push("Lục Hợp Địa Chi");
        } else if (BRANCH_TRINE_GROUPS.some((g) => g.includes(c1) && g.includes(c2))) {
            score += 18;
            notes.push("Tam Hợp Địa Chi");
        } else if (BRANCH_CLASH[c1] === c2) {
            score -= 22;
            notes.push("Lục Xung (cần nhường nhịn)");
        } else if (BRANCH_HARM[c1] === c2) {
            score -= 12;
            notes.push("Tương Hại nhẹ");
        } else {
            notes.push("Địa Chi bình hòa");
        }

        const e1 = ELEMENT_META[ownerDestiny.yearNapAmElemKey];
        const e2 = ELEMENT_META[memberDestiny.yearNapAmElemKey];
        if (e1 && e2) {
            if (e1.generates === e2.key || e2.generates === e1.key) {
                score += 14;
                notes.push(`Ngũ hành Tương Sinh (${e1.vn} – ${e2.vn})`);
            } else if (e1.key === e2.key) {
                score += 8;
                notes.push(`Đồng hành (${e1.vn})`);
            } else if (e1.controls === e2.key || e2.controls === e1.key) {
                score -= 12;
                notes.push(`Ngũ hành Tương Khắc (${e1.vn} – ${e2.vn})`);
            }
        }

        score = Math.max(30, Math.min(98, score));
        const level = score >= 80 ? "good" : score < 55 ? "caution" : "neutral";
        const label = score >= 80 ? "Rất hợp" : score < 55 ? "Cần dung hòa" : "Bình hòa";
        return { score, level, label, summary: notes.join(" • ") };
    };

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
                    let effectiveDays =
                        !info.isFullMonth && vegCfg.plan !== "custom" && Array.isArray(planDef.shortDays)
                            ? [...planDef.shortDays]
                            : [...rawDays];

                    if (!info.isFullMonth && vegCfg.plan === "custom" && effectiveDays.includes(30)) {
                        effectiveDays = effectiveDays.filter((x) => x !== 30);
                        if (!effectiveDays.includes(29)) effectiveDays.push(29);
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
                const targetDay = !info.isFullMonth && (h.lastDayRule || h.lunarDay === 30) ? 29 : h.lunarDay;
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

    const evaluatePersonalDay = (dateObj, user) => {
        if (!window.LunarEngine) return null;

        const d = dateObj.getDate();
        const m = dateObj.getMonth() + 1;
        const y = dateObj.getFullYear();
        const info = window.LunarEngine.getFullDayInfo(d, m, y);
        const destiny = buildUserDestinyProfile(user);
        const veg = evaluateVeganDate(dateObj, user?.vegetarian || DEFAULT_VEGETARIAN_CFG);
        const bio = user?.birthdate ? calcBiorhythmSnapshot(user.birthdate, dateObj) : null;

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

            if (dayElemKey === userElemMeta.ctrlBy) {
                score -= 14;
                const bridgeKey = userElemMeta.genBy;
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

            const userClashBranch = BRANCH_CLASH[userChi];
            const goodHoursList = info.hours12.filter((h) => h.isGood && h.index !== userClashBranch);
            const badHoursList = info.hours12.filter((h) => !h.isGood || h.index === userClashBranch);
            const priorityHour =
                goodHoursList.find((h) => h.elementKey === destiny.yongShinKey || h.elementKey === destiny.xiShinKey) ||
                goodHoursList[0];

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
                bio,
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

    const buildSmartDigest = (user) => {
        if (!user || !window.LunarEngine) return { items: [], hasTomorrowAlert: false, hasTodayAlert: false };

        const now = new Date();
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const todayEval = evaluatePersonalDay(now, user);
        const tomorrowEval = evaluatePersonalDay(tomorrow, user);
        const rem = user.reminders || DEFAULT_REMINDER_CFG;
        const items = [];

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
            if (rem.types.biorhythmCritical !== false && todayEval.bio?.criticalItems?.length) {
                const names = todayEval.bio.criticalItems.map((c) => `${c.name} (${c.pct}%)`).join(", ");
                items.push({
                    scope: "today",
                    title: "Nhịp Sinh Học chạm Ngày Giao Điểm (0%)",
                    detail: `Chu kỳ ${names} đang đổi pha hôm nay — nên làm việc điều độ, tránh quyết định vội vàng.`,
                });
            }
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

        if (tomorrowEval) {
            if (rem.types.vegetarian && tomorrowEval.veg.isVegan) {
                items.push({
                    scope: "tomorrow",
                    title: `Nhắc trước: Ngày mai ${tomorrowEval.veg.lunarDay}/${tomorrowEval.veg.lunarMonth} ÂL ăn chay`,
                    detail: `Dương lịch ${tomorrowEval.solarStr} (${tomorrowEval.veg.summary}). Nhớ chuẩn bị thực đơn chay từ tối nay.`,
                });
            }
            if (rem.types.badDayForElement && tomorrowEval.status === "xau") {
                items.push({
                    scope: "tomorrow",
                    title: `Cảnh báo sớm ngày mai (${tomorrowEval.solarStr} • ${tomorrowEval.info.dayCanChi})`,
                    detail: `${tomorrowEval.warnings[0] || "Ngày không thuận bản mệnh"}. Hướng tốt: ${tomorrowEval.bestDirection}.`,
                });
            }
        }

        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        getFamilyList().forEach((m) => {
            const [, bm, bd] = String(m.birthdate || "")
                .split("-")
                .map(Number);
            if (!bm || !bd) return;
            let nextBday = new Date(todayStart.getFullYear(), bm - 1, bd);
            if (nextBday < todayStart) nextBday = new Date(todayStart.getFullYear() + 1, bm - 1, bd);
            const diff = Math.round((nextBday - todayStart) / 86400000);
            if (diff >= 0 && diff <= 3) {
                items.push({
                    scope: diff === 0 ? "today" : "tomorrow",
                    title:
                        diff === 0
                            ? `Hôm nay là sinh nhật ${m.name} (${pad(bd)}/${pad(bm)})`
                            : `Còn ${diff} ngày nữa đến sinh nhật ${m.name} (${pad(bd)}/${pad(bm)})`,
                    detail: `Quan hệ: ${m.relation || "Người thân"}. Đừng quên gửi lời chúc hoặc chuẩn bị quà nhỏ nhé!`,
                });
            }
        });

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

    let sharedChimeCtx = null;

    const playGentleChime = () => {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!sharedChimeCtx || sharedChimeCtx.state === "closed") {
                sharedChimeCtx = new Ctx();
            }
            if (sharedChimeCtx.state === "suspended") {
                sharedChimeCtx.resume().catch(() => {});
            }
            const now = sharedChimeCtx.currentTime;
            const osc = sharedChimeCtx.createOscillator();
            const gain = sharedChimeCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(528, now);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
            osc.connect(gain);
            gain.connect(sharedChimeCtx.destination);
            osc.start(now);
            osc.stop(now + 0.9);
        } catch (err) {
            // Trình duyệt chặn autoplay
        }
    };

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

        const bodyHtml = lines.map((l) => `<p>${escapeHtmlSafe(l)}</p>`).join("");
        toast.innerHTML = `
            <div class="fs-reminder-toast__head">
                <strong class="fs-reminder-toast__title">${escapeHtmlSafe(title)}</strong>
                <button type="button" class="fs-reminder-toast__close" aria-label="Đóng thông báo"><i class="ui-ico ui-ico--close" aria-hidden="true"></i></button>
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

        if (digest.hasTomorrowAlert && curHHMM === rem.preRemindTime) {
            triggerKey = `${todayKey}_pre_${curHHMM}`;
        } else if (digest.hasTodayAlert && rem.onDayMode === "schedule" && rem.customTimes.includes(curHHMM)) {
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

        for (let i = 0; i < 365; i++) {
            const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
            const veg = evaluateVeganDate(probe, user?.vegetarian || DEFAULT_VEGETARIAN_CFG);
            if (veg.isVegan) {
                addEvent(
                    probe,
                    `Ăn chay (${veg.lunarDay}/${veg.lunarMonth} ÂL): ${veg.summary}`,
                    "Ngày ăn chay & Lễ Phật giáo theo cài đặt Lịch Phong Thủy.",
                );
            }
        }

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
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `lich-an-chay-ban-menh-${now.getFullYear()}.ics`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    };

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

        if (actionsEl) actionsEl.hidden = digest.items.length === 0 || isDoneToday;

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
        ELEMENT_META,
        DEFAULT_VEGETARIAN_CFG,
        DEFAULT_REMINDER_CFG,
        DEFAULT_USER_TEMPLATE,
        loadBuddhistHolidays,
        loadIchingIndex,
        getStoredUser,
        getFamilyList,
        getAnniversaries,
        getReminderState,
        saveReminderState,
        calcBiorhythmSnapshot,
        calcBaziSummary,
        calcTuViCore,
        calcAnnualAfflictions,
        calcFullNumerology,
        buildUserDestinyProfile,
        evaluateCompatibility,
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
        await Promise.all([loadBuddhistHolidays(), loadIchingIndex()]);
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
