// assets/js/bazi.js
// Trang Bát Tự (bazi.html): Dùng chung BentoPicker, SegmentedControl, ElementIcons & DayTermModal
// Đã đồng bộ key Hồ sơ (feng_shui_user_session), Trụ Năm chuẩn Lập Xuân, màu Nhật Chủ & A11y bàn phím
(() => {
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;
    const PROFILE_STORAGE_KEYS = [
        "feng_shui_user_session",
        "lpt_user_profile",
        "lpt_auth_user",
        "lpt_user",
        "feng_shui_user",
        "user_profile",
        "currentUser",
        "auth_user",
    ];

    let calendarMode = "solar"; // "solar" | "lunar"
    let selectedDay = 13;
    let selectedMonth = 11;
    let selectedYear = 2026;
    let yearGridStart = 2016;
    let selectedHourKey = "hoi"; // BRANCH_META key | "unknown"
    let selectedGender = "male"; // "male" | "female"
    let selectedLongitude = 106.6;
    let currentBaziChart = null;
    let barObserver = null;
    let lastFocusedBeforeModal = null;

    const pad = (n) => String(n).padStart(2, "0");

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
    };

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
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(ta);
            return ok;
        } catch (err) {
            return false;
        }
    };

    const REGIONS_LIST = [
        { lon: 106.6, label: "Miền Nam • TP.HCM (106.6°Đ)", note: "+06p 24s" },
        { lon: 105.8, label: "Miền Bắc • Hà Nội (105.8°Đ)", note: "+03p 12s" },
        { lon: 108.2, label: "Miền Trung • Đà Nẵng (108.2°Đ)", note: "+12p 48s" },
        { lon: 105.7, label: "Tây Nam Bộ • Cần Thơ (105.7°Đ)", note: "+02p 48s" },
    ];

    const SOLAR_MONTH_META = [
        "Đông • Sửu",
        "Xuân • Dần",
        "Xuân • Mão",
        "Xuân • Thìn",
        "Hạ • Tỵ",
        "Hạ • Ngọ",
        "Hạ • Mùi",
        "Thu • Thân",
        "Thu • Dậu",
        "Thu • Tuất",
        "Đông • Hợi",
        "Đông • Tý",
    ];

    const LUNAR_MONTH_META = [
        "Giêng • Dần",
        "Xuân • Mão",
        "Xuân • Thìn",
        "Hạ • Tỵ",
        "Hạ • Ngọ",
        "Hạ • Mùi",
        "Thu • Thân",
        "Thu • Dậu",
        "Thu • Tuất",
        "Đông • Hợi",
        "Đông • Tý",
        "Chạp • Sửu",
    ];

    const STEM_META = [
        { name: "Giáp", element: "wood", polarity: 1, vnElem: "Dương Mộc", icon: "wood.svg" },
        { name: "Ất", element: "wood", polarity: 0, vnElem: "Âm Mộc", icon: "wood.svg" },
        { name: "Bính", element: "fire", polarity: 1, vnElem: "Dương Hỏa", icon: "fire.svg" },
        { name: "Đinh", element: "fire", polarity: 0, vnElem: "Âm Hỏa", icon: "fire.svg" },
        { name: "Mậu", element: "earth", polarity: 1, vnElem: "Dương Thổ", icon: "earth.svg" },
        { name: "Kỷ", element: "earth", polarity: 0, vnElem: "Âm Thổ", icon: "earth.svg" },
        { name: "Canh", element: "metal", polarity: 1, vnElem: "Dương Kim", icon: "metal.svg" },
        { name: "Tân", element: "metal", polarity: 0, vnElem: "Âm Kim", icon: "metal.svg" },
        { name: "Nhâm", element: "water", polarity: 1, vnElem: "Dương Thủy", icon: "water.svg" },
        { name: "Quý", element: "water", polarity: 0, vnElem: "Âm Thủy", icon: "water.svg" },
    ];

    const BRANCH_META = [
        {
            name: "Tý",
            key: "ty",
            range: "23:00 - 01:00",
            element: "water",
            vnElem: "Thủy",
            zodiac: "mouse.svg",
            animal: "Chuột",
            hiddenStems: [9],
        },
        {
            name: "Sửu",
            key: "suu",
            range: "01:00 - 03:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "buffalo.svg",
            animal: "Trâu",
            hiddenStems: [5, 9, 7],
        },
        {
            name: "Dần",
            key: "dan",
            range: "03:00 - 05:00",
            element: "wood",
            vnElem: "Mộc",
            zodiac: "tiger.svg",
            animal: "Hổ",
            hiddenStems: [0, 2, 4],
        },
        {
            name: "Mão",
            key: "mao",
            range: "05:00 - 07:00",
            element: "wood",
            vnElem: "Mộc",
            zodiac: "cat.svg",
            animal: "Mèo",
            hiddenStems: [1],
        },
        {
            name: "Thìn",
            key: "thin",
            range: "07:00 - 09:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "dragon.svg",
            animal: "Rồng",
            hiddenStems: [4, 1, 9],
        },
        {
            name: "Tỵ",
            key: "ty_snake",
            range: "09:00 - 11:00",
            element: "fire",
            vnElem: "Hỏa",
            zodiac: "snake.svg",
            animal: "Rắn",
            hiddenStems: [2, 4, 6],
        },
        {
            name: "Ngọ",
            key: "ngo",
            range: "11:00 - 13:00",
            element: "fire",
            vnElem: "Hỏa",
            zodiac: "horse.svg",
            animal: "Ngựa",
            hiddenStems: [3, 5],
        },
        {
            name: "Mùi",
            key: "mui",
            range: "13:00 - 15:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "goat.svg",
            animal: "Dê",
            hiddenStems: [5, 3, 1],
        },
        {
            name: "Thân",
            key: "than",
            range: "15:00 - 17:00",
            element: "metal",
            vnElem: "Kim",
            zodiac: "monkey.svg",
            animal: "Khỉ",
            hiddenStems: [6, 8, 4],
        },
        {
            name: "Dậu",
            key: "dau",
            range: "17:00 - 19:00",
            element: "metal",
            vnElem: "Kim",
            zodiac: "rooster.svg",
            animal: "Gà",
            hiddenStems: [7],
        },
        {
            name: "Tuất",
            key: "tuat",
            range: "19:00 - 21:00",
            element: "earth",
            vnElem: "Thổ",
            zodiac: "dog.svg",
            animal: "Chó",
            hiddenStems: [4, 7, 3],
        },
        {
            name: "Hợi",
            key: "hoi",
            range: "21:00 - 23:00",
            element: "water",
            vnElem: "Thủy",
            zodiac: "pig.svg",
            animal: "Hợi",
            hiddenStems: [8, 0],
        },
    ];

    const DAY_MASTER_PROFILES = [
        {
            title: "Giáp Mộc (Dương Mộc)",
            archetype: "Hình tượng: Cây đại thụ vươn thẳng giữa rừng",
            desc: "Người Nhật Chủ Giáp Mộc có tố chất lãnh đạo bẩm sinh, chính trực, nhân hậu và giàu ý chí vươn lên. Hợp đảm nhận vai trò tiên phong và xây dựng nền tảng.",
        },
        {
            title: "Ất Mộc (Âm Mộc)",
            archetype: "Hình tượng: Cỏ hoa, dây leo mềm mại mà dẻo dai",
            desc: "Người Nhật Chủ Ất Mộc khéo léo, linh hoạt, giàu lòng trắc ẩn và có khả năng thích nghi tuyệt vời trước mọi biến động của hoàn cảnh.",
        },
        {
            title: "Bính Hỏa (Dương Hỏa)",
            archetype: "Hình tượng: Ánh mặt trời rực rỡ quang minh",
            desc: "Người Nhật Chủ Bính Hỏa nhiệt huyết, hào sảng, truyền cảm hứng mạnh mẽ và luôn tỏa năng lượng tích cực đến tập thể xung quanh.",
        },
        {
            title: "Đinh Hỏa (Âm Hỏa)",
            archetype: "Hình tượng: Ngọn đèn ấm áp, ánh sao đêm tinh anh",
            desc: "Người Nhật Chủ Đinh Hỏa sâu sắc, tinh tế, trực giác nhạy bén và luôn giữ được ngọn lửa đam mê bền bỉ trong nghiên cứu, sáng tạo.",
        },
        {
            title: "Mậu Thổ (Dương Thổ)",
            archetype: "Hình tượng: Núi lớn, tường thành vững chãi",
            desc: "Người Nhật Chủ Mậu Thổ điềm đạm, trọng chữ tín, bao dung và là điểm tựa vững chắc đáng tin cậy trong công việc lẫn gia đình.",
        },
        {
            title: "Kỷ Thổ (Âm Thổ)",
            archetype: "Hình tượng: Đất phù sa màu mỡ nuôi dưỡng vạn vật",
            desc: "Người Nhật Chủ Kỷ Thổ chu đáo, tỉ mỉ, giàu nội lực và có biệt tài tổ chức, điều phối nguồn lực êm thấm, hiệu quả.",
        },
        {
            title: "Canh Kim (Dương Kim)",
            archetype: "Hình tượng: Thanh kiếm báu, kim loại nguyên khối",
            desc: "Người Nhật Chủ Canh Kim quyết đoán, nghĩa khí, thẳng thắn và có năng lực giải quyết dứt điểm những thử thách gai góc nhất.",
        },
        {
            title: "Tân Kim (Âm Kim)",
            archetype: "Hình tượng: Châu ngọc, vàng trang sức tinh xảo",
            desc: "Người Nhật Chủ Tân Kim tinh tế, trọng danh dự, sắc sảo và có gu thẩm mỹ cao. Bề ngoài ôn nhu nhưng nội tâm cực kỳ kiên định.",
        },
        {
            title: "Nhâm Thủy (Dương Thủy)",
            archetype: "Hình tượng: Đại dương bao la, dòng sông lớn",
            desc: "Người Nhật Chủ Nhâm Thủy thông tuệ, tầm nhìn phóng khoáng, tư duy chiến lược sắc bén và không ngừng vươn ra biển lớn.",
        },
        {
            title: "Quý Thủy (Âm Thủy)",
            archetype: "Hình tượng: Mưa xuân, sương sớm thuần khiết",
            desc: "Người Nhật Chủ Quý Thủy mưu lược, nhẹ nhàng, giàu trí tưởng tượng và thấu hiểu tâm lý người khác một cách tự nhiên.",
        },
    ];

    const ELEMENT_INFO_MAP = {
        metal: {
            name: "Hành Kim",
            short: "Kim",
            icon: "metal.svg",
            genBy: "earth",
            generates: "water",
            ctrlBy: "fire",
            controls: "wood",
            directions: "Chính Tây, Tây Bắc",
            colors: "Trắng, Bạc, Vàng kim, Xám ánh kim",
            numbers: "Số 4, Số 9 (Hệ Kim)",
            career: "Tài chính, Công nghệ, Kỹ thuật, Cơ khí, Quản trị hệ thống",
        },
        wood: {
            name: "Hành Mộc",
            short: "Mộc",
            icon: "wood.svg",
            genBy: "water",
            generates: "fire",
            ctrlBy: "metal",
            controls: "earth",
            directions: "Chính Đông, Đông Nam",
            colors: "Xanh lục bảo, Xanh lá cây, Xanh ngọc",
            numbers: "Số 3, Số 8 (Hệ Mộc)",
            career: "Giáo dục, Kiến trúc, Nội thất, Y dược, Sáng tạo nội dung",
        },
        water: {
            name: "Hành Thủy",
            short: "Thủy",
            icon: "water.svg",
            genBy: "metal",
            generates: "wood",
            ctrlBy: "earth",
            controls: "fire",
            directions: "Chính Bắc",
            colors: "Xanh đại dương, Đen, Xanh lam đậm",
            numbers: "Số 1, Số 6 (Hệ Thủy)",
            career: "Thương mại, Logistics, Truyền thông, Phần mềm, Ngoại giao",
        },
        fire: {
            name: "Hành Hỏa",
            short: "Hỏa",
            icon: "fire.svg",
            genBy: "wood",
            generates: "earth",
            ctrlBy: "water",
            controls: "metal",
            directions: "Chính Nam",
            colors: "Đỏ chu sa, Cam ấm, Hồng, Tím",
            numbers: "Số 2, Số 7 (Hệ Hỏa)",
            career: "Marketing, Năng lượng, Nghệ thuật, Ẩm thực, Lãnh đạo",
        },
        earth: {
            name: "Hành Thổ",
            short: "Thổ",
            icon: "earth.svg",
            genBy: "fire",
            generates: "metal",
            ctrlBy: "wood",
            controls: "water",
            directions: "Trung Cung, Đông Bắc, Tây Nam",
            colors: "Vàng đất, Nâu trầm, Cam đất, Be",
            numbers: "Số 5, Số 0 (Hệ Thổ)",
            career: "Bất động sản, Xây dựng, Quản lý dự án, Nông nghiệp, Tư vấn",
        },
    };

    const LIFE_STAGES_12 = [
        "Trường Sinh",
        "Mộc Dục",
        "Quan Đới",
        "Lâm Quan",
        "Đế Vượng",
        "Suy",
        "Bệnh",
        "Tử",
        "Mộ",
        "Tuyệt",
        "Thai",
        "Dưỡng",
    ];
    const CHANGSHENG_START_BRANCH = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

    const TEN_GODS_DESC = {
        "Nhật Chủ": "Ngôi vị trung tâm đại diện cho chính bản thân người xem (Nhật Nguyên) trong lá số Bát Tự Tử Bình.",
        "Tỷ Kiên":
            "Đại diện cho bạn bè đồng trang lứa, ý chí tự lập, lòng tự trọng và sự kiên định giữ vững lập trường.",
        "Kiếp Tài":
            "Đại diện cho sự quyết liệt, nhạy bén nắm bắt cơ hội, tinh thần cạnh tranh nhưng cần quản lý tài chính chặt chẽ.",
        "Thực Thần":
            "Cát tinh của phúc lộc, tài năng nghệ thuật, tư duy thông tuệ, sống lạc quan và tạo ra giá trị bền vững.",
        "Thương Quan":
            "Đại diện cho sự sáng tạo đột phá, tài hùng biện sắc sảo, dám nghĩ dám làm và phá vỡ lối mòn cũ.",
        "Thiên Tài":
            "Đại diện cho tài lộc mở rộng, nhạy bén đầu tư, kinh doanh thương mại, giao tế rộng rãi và hào phóng.",
        "Chính Tài":
            "Đại diện cho nguồn tài chính vững chắc, sự cần mẫn, thực tế, trọng chữ tín và quản lý tài sản an toàn.",
        "Thất Sát":
            "Đại diện cho quyền uy, bản lĩnh vượt khó, tinh thần kỷ luật thép và khả năng xoay chuyển cục diện lớn.",
        "Chính Quan":
            "Cát tinh của danh tiếng, chức vị, sự chuẩn mực, thượng tôn pháp luật và tinh thần trách nhiệm cao.",
        "Thiên Ấn":
            "Đại diện cho trực giác nhạy bén, tư duy độc lập, chiều sâu tâm linh và năng lực nghiên cứu chuyên biệt.",
        "Chính Ấn": "Cát tinh của học vấn, quý nhân phù trợ, lòng nhân từ, sự che chở và uy tín học thuật.",
    };

    const getYearCanChi = (y) => {
        if (!window.LunarEngine) return "";
        return `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
    };

    const getMaxDaysForSelection = () => {
        if (calendarMode === "solar") {
            return new Date(selectedYear, selectedMonth, 0).getDate();
        }
        if (window.LunarEngine?.convertLunar2Solar) {
            const d30 = window.LunarEngine.convertLunar2Solar(30, selectedMonth, selectedYear, 0);
            if (d30 && d30.sDay > 0) {
                const verify = window.LunarEngine.getFullDayInfo(d30.sDay, d30.sMonth, d30.sYear);
                return verify.lunarDay === 30 ? 30 : 29;
            }
        }
        return 29;
    };

    const resolveEffectiveSolarDate = () => {
        if (calendarMode === "solar") {
            const maxD = new Date(selectedYear, selectedMonth, 0).getDate();
            return { sYear: selectedYear, sMonth: selectedMonth, sDay: Math.min(selectedDay, maxD) };
        }
        const maxLunarD = getMaxDaysForSelection();
        const safeDay = Math.min(selectedDay, maxLunarD);
        const conv = window.LunarEngine.convertLunar2Solar(safeDay, selectedMonth, selectedYear, 0);
        if (conv && conv.sDay > 0) return conv;
        return { sYear: selectedYear, sMonth: selectedMonth, sDay: safeDay };
    };

    const syncSegmented = (containerId, activeIndex) => {
        if (window.BentoPicker?.syncSegmented) {
            window.BentoPicker.syncSegmented(containerId, activeIndex);
            return;
        }
        const container = document.getElementById(containerId);
        if (!container) return;
        const items = Array.from(container.querySelectorAll(".segmented-control__item"));
        const safeIdx = Math.max(0, Math.min(items.length - 1, activeIndex));
        container.style.setProperty("--seg-count", String(items.length || 2));
        container.style.setProperty("--seg-index", String(safeIdx));
        items.forEach((btn, idx) => {
            const isAct = idx === safeIdx;
            btn.classList.toggle("is-active", isAct);
            btn.setAttribute("aria-pressed", String(isAct));
        });
    };

    // Đọc đồng bộ hồ sơ từ ReminderEngine / feng_shui_user_session (khớp profile.js & auth.js)
    const readSavedProfile = () => {
        const candidates = [];
        if (typeof window.ReminderEngine?.getStoredUser === "function") {
            candidates.push(window.ReminderEngine.getStoredUser());
        }
        if (typeof window.Auth?.getCurrentUser === "function") candidates.push(window.Auth.getCurrentUser());
        if (typeof window.Auth?.getUser === "function") candidates.push(window.Auth.getUser());

        PROFILE_STORAGE_KEYS.forEach((key) => {
            try {
                const raw = localStorage.getItem(key);
                if (raw) candidates.push(JSON.parse(raw));
            } catch (e) {
                // ignore
            }
        });

        for (const obj of candidates) {
            if (!obj || typeof obj !== "object") continue;
            const src = obj.profile && typeof obj.profile === "object" ? { ...obj, ...obj.profile } : obj;
            const rawDate = src.birthdate || src.dob || src.birthDate || src.birthday || src.dateOfBirth || "";

            let y = Number(src.birthYear || 0);
            let m = Number(src.birthMonth || 0);
            let d = Number(src.birthDay || 0);

            if (typeof rawDate === "string" && /^\d{4}-\d{1,2}-\d{1,2}$/.test(rawDate.trim())) {
                [y, m, d] = rawDate.trim().split("-").map(Number);
            } else if (typeof rawDate === "string" && /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(rawDate.trim())) {
                [d, m, y] = rawDate.trim().split("/").map(Number);
            }

            if (y >= MIN_YEAR && y <= MAX_YEAR && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
                const gRaw = String(src.gender || "").toLowerCase();
                const gender = gRaw === "female" || gRaw === "nu" || gRaw === "nữ" ? "female" : "male";
                const rawHour =
                    src.birthHourKnown === false
                        ? "unknown"
                        : src.birthHourKey || src.birthHour || src.hourKey || src.hour || "";
                const hourKey = rawHour === "unknown" || BRANCH_META.some((b) => b.key === rawHour) ? rawHour : "";
                return { y, m, d, gender, hourKey };
            }
        }
        return null;
    };

    const resolveTenGod = (dayStemIdx, targetStemIdx) => {
        const dm = STEM_META[dayStemIdx];
        const tg = STEM_META[targetStemIdx];
        const samePol = dm.polarity === tg.polarity;
        const elemInfo = ELEMENT_INFO_MAP[dm.element];

        if (tg.element === dm.element) return samePol ? "Tỷ Kiên" : "Kiếp Tài";
        if (tg.element === elemInfo.generates) return samePol ? "Thực Thần" : "Thương Quan";
        if (tg.element === elemInfo.controls) return samePol ? "Thiên Tài" : "Chính Tài";
        if (tg.element === elemInfo.ctrlBy) return samePol ? "Thất Sát" : "Chính Quan";
        return samePol ? "Thiên Ấn" : "Chính Ấn";
    };

    const resolveLifeStage = (dayStemIdx, branchIdx) => {
        const startBranch = CHANGSHENG_START_BRANCH[dayStemIdx];
        const isYang = STEM_META[dayStemIdx].polarity === 1;
        const offset = isYang ? (branchIdx - startBranch + 12) % 12 : (startBranch - branchIdx + 12) % 12;
        return LIFE_STAGES_12[offset] || "Dưỡng";
    };

    const getNapAmByStemBranch = (stemIdx, branchIdx) => {
        const NAP_AM_30 = [
            "Hải Trung Kim",
            "Lư Trung Hỏa",
            "Đại Lâm Mộc",
            "Lộ Bàng Thổ",
            "Kiếm Phong Kim",
            "Sơn Đầu Hỏa",
            "Giản Hạ Thủy",
            "Thành Đầu Thổ",
            "Bạch Lạp Kim",
            "Dương Liễu Mộc",
            "Tuyền Trung Thủy",
            "Ốc Thượng Thổ",
            "Tích Lịch Hỏa",
            "Tùng Bách Mộc",
            "Trường Lưu Thủy",
            "Sa Trung Kim",
            "Sơn Hạ Hỏa",
            "Bình Địa Mộc",
            "Bích Thượng Thổ",
            "Kim Bạch Kim",
            "Phú Đăng Hỏa",
            "Thiên Hà Thủy",
            "Đại Trạch Thổ",
            "Thoa Xuyến Kim",
            "Tang Đố Mộc",
            "Đại Khê Thủy",
            "Sa Trung Thổ",
            "Thiên Thượng Hỏa",
            "Thạch Lựu Mộc",
            "Đại Hải Thủy",
        ];
        const sexagenaryIdx = (((6 * stemIdx - 5 * branchIdx) % 60) + 60) % 60;
        return NAP_AM_30[Math.floor(sexagenaryIdx / 2)] || "Thiên Hà Thủy";
    };

    const buildBentoTooltipHtml = (title, desc, tagLabel) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${title}</strong>
            <span class="bento-tooltip__desc">${desc}</span>
            <span class="bento-tooltip__tag">${tagLabel} &#8594;</span>
        </span>
    `;

    const buildWuXingSvgHtml = (activeElementsSet, dayMasterKey, isLarge = false) => {
        const cls = (elKey) => {
            const state = activeElementsSet.has(elKey) ? "is-active" : "is-dimmed";
            const masterCls = elKey === dayMasterKey ? "is-hour-element" : "";
            return `${state} ${masterCls}`.trim();
        };

        return `
            <svg class="wuxing-mini ${isLarge ? "wuxing-mini--lg" : ""}" viewBox="0 0 120 120" role="img" aria-label="Biểu đồ Bát Tự Ngũ Hành">
                <circle class="wuxing-mini__cycle" cx="60" cy="60" r="39" />
                <polygon class="wuxing-mini__star" points="60,21 83,91 23,48 97,48 37,91" />
                <g class="wuxing-mini__node wuxing-mini__node--fire ${cls("fire")}"><circle cx="60" cy="21" r="15.5" /><text x="60" y="21">Hỏa</text></g>
                <g class="wuxing-mini__node wuxing-mini__node--earth ${cls("earth")}"><circle cx="97" cy="48" r="15.5" /><text x="97" y="48">Thổ</text></g>
                <g class="wuxing-mini__node wuxing-mini__node--metal ${cls("metal")}"><circle cx="83" cy="91" r="15.5" /><text x="83" y="91">Kim</text></g>
                <g class="wuxing-mini__node wuxing-mini__node--water ${cls("water")}"><circle cx="37" cy="91" r="15.5" /><text x="37" y="91">Thủy</text></g>
                <g class="wuxing-mini__node wuxing-mini__node--wood ${cls("wood")}"><circle cx="23" cy="48" r="15.5" /><text x="23" y="48">Mộc</text></g>
            </svg>
        `;
    };

    const buildRemediesList = (yongObj, xiObj, jiObj) => [
        {
            label: "Phương vị & Hướng đại lợi",
            tag: `Theo ${yongObj.short} & ${xiObj.short}`,
            icon: "./assets/icons/weather/region-compass.svg",
            val: `${yongObj.directions} • ${xiObj.directions}`,
            sub: "Ưu tiên chọn hướng bàn làm việc, hướng nhà hoặc xuất hành theo phương vị Dụng Thần.",
            modalCat: "Ứng Dụng Phương Vị Cải Vận",
            modalPills: [
                `Dụng Thần: ${yongObj.directions}`,
                `Hỷ Thần: ${xiObj.directions}`,
                `Tiết chế: ${jiObj.directions}`,
            ],
            modalDesc: `Hướng ${yongObj.directions} thuộc năng lượng ${yongObj.name} (Dụng Thần chủ đạo), kết hợp hướng ${xiObj.directions} của ${xiObj.name} (Hỷ Thần) giúp dẫn khí cát lành và nâng cao sự tập trung.`,
            modalAdvice: `Bố trí lưng ghế vững chắc và xoay mặt bàn làm việc, hướng ngồi họp hoặc hướng xuất hành mở đầu công việc về ${yongObj.directions}. Hạn chế ngồi quay lâu về hướng ${jiObj.directions} (${jiObj.name} – Kỵ Thần).`,
        },
        {
            label: "Màu sắc & Trang phục bổ khuyết",
            tag: "Năng lượng Dụng Thần",
            icon: "./assets/icons/theme.svg",
            val: yongObj.colors,
            sub: `Có thể kết hợp thêm gam màu ${xiObj.colors.toLowerCase()} của Hỷ Thần trong không gian sống.`,
            modalCat: "Ứng Dụng Màu Sắc Bản Mệnh",
            modalPills: [`Màu chủ đạo: ${yongObj.name}`, `Màu phụ trợ: ${xiObj.name}`, `Hạn chế: ${jiObj.name}`],
            modalDesc: `Nhóm màu ${yongObj.colors} mang tần số ${yongObj.name} giúp cân bằng trực tiếp phần khí đang thiếu hụt trong mệnh cục, phối cùng ${xiObj.colors.toLowerCase()} tạo cảm giác hài hòa và tăng sức hút cá nhân.`,
            modalAdvice: `Ưu tiên gam màu này cho trang phục những dịp quan trọng (ký kết, phỏng vấn), phụ kiện cá nhân, hình nền thiết bị và vật dụng trên bàn làm việc. Nên tiết chế gam màu ${jiObj.colors.toLowerCase()} làm màu chủ đạo diện tích lớn.`,
        },
        {
            label: "Con số Hà Đồ may mắn",
            tag: "Tần số tương hợp",
            icon: "./assets/icons/sparkle.svg",
            val: `${yongObj.numbers} • ${xiObj.numbers}`,
            sub: "Ứng dụng khi chọn số tầng, số phòng hoặc các mốc thời gian khởi sự quan trọng.",
            modalCat: "Ứng Dụng Con Số Hà Đồ",
            modalPills: [yongObj.numbers, xiObj.numbers, `Bổ trợ ${yongObj.short} – ${xiObj.short}`],
            modalDesc: `Theo quy luật Hà Đồ Ngũ Hành, ${yongObj.numbers} tương ứng với ${yongObj.name} và ${xiObj.numbers} tương ứng với ${xiObj.name} — hai nhóm số tạo cộng hưởng tích cực với Dụng – Hỷ Thần của lá số.`,
            modalAdvice: `Có thể tham khảo ưu tiên các con số này khi chọn số tầng căn hộ, số phòng làm việc, biển số hoặc chia nhóm mục tiêu nhỏ trong kế hoạch công việc hàng tháng.`,
        },
        {
            label: "Lĩnh vực & Thói quen vượng khí",
            tag: "Ứng dụng đời sống",
            icon: "./assets/icons/fengshui/tai-than.svg",
            val: yongObj.career,
            sub: `Chủ động kết nối với đối tác hoặc quý nhân có bản mệnh vượng ${yongObj.name} và ${xiObj.name}.`,
            modalCat: "Định Hướng Lĩnh Vực & Thói Quen",
            modalPills: [`Ngành vượng ${yongObj.short}`, `Trợ lực ${xiObj.short}`, "Ứng dụng thực tế"],
            modalDesc: `Các lĩnh vực thuộc tính ${yongObj.name} như ${yongObj.career} cùng nhóm ngành hỗ trợ của ${xiObj.name} (${xiObj.career}) giúp bạn dễ phát huy đúng thế mạnh và gặp nhiều quý nhân hơn.`,
            modalAdvice: `Ngay cả khi đang làm lĩnh vực khác, bạn vẫn có thể lồng ghép yếu tố ${yongObj.name} vào vai trò công việc, môi trường làm việc hoặc hợp tác với cộng sự vượng ${yongObj.name} – ${xiObj.name} để tạo đội ngũ cân bằng.`,
        },
    ];

    const renderBaziYearGrid = (searchQuery = "") => {
        const yearListEl = document.getElementById("bazi-year-list");
        if (!yearListEl || !window.BentoPicker) return;

        const trimmed = String(searchQuery || "").trim();
        yearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, yearGridStart));
        const rangeEnd = Math.min(MAX_YEAR, yearGridStart + 11);

        const rangeLabelEl = document.getElementById("bazi-year-range-label");
        const navEl = rangeLabelEl?.closest(".bento-picker__nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        setText("bazi-year-range-label", `${yearGridStart} – ${rangeEnd}`);

        const prevBtn = document.getElementById("bazi-year-prev-range");
        const nextBtn = document.getElementById("bazi-year-next-range");
        if (prevBtn) prevBtn.disabled = yearGridStart <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = yearGridStart >= MAX_YEAR - 11;

        yearListEl.innerHTML = window.BentoPicker.renderYearsHtml({
            selectedYear,
            startYear: yearGridStart,
            minYear: MIN_YEAR,
            maxYear: MAX_YEAR,
            query: trimmed,
            getSubLabel: getYearCanChi,
            dataAttr: "data-bazi-year",
        });
    };

    // 1. Render 5 Custom Bento Pickers dùng window.BentoPicker
    const renderCustomBaziPickers = () => {
        const dayListEl = document.getElementById("bazi-day-list");
        const monthListEl = document.getElementById("bazi-month-list");
        const yearListEl = document.getElementById("bazi-year-list");
        const hourListEl = document.getElementById("bazi-hour-list");
        const regionListEl = document.getElementById("bazi-region-list");

        const isLunar = calendarMode === "lunar";
        const suffix = isLunar ? "(ÂL)" : "(DL)";
        const maxDays = getMaxDaysForSelection();
        if (selectedDay > maxDays) selectedDay = maxDays;

        setText("bazi-label-day", `Ngày sinh ${suffix}`);
        setText("bazi-label-month", `Tháng sinh ${suffix}`);
        setText("bazi-label-year", `Năm sinh ${suffix}`);
        setText("bazi-day-pop-head", isLunar ? "Chọn ngày sinh Âm lịch" : "Chọn ngày sinh Dương lịch");
        setText("bazi-month-pop-head", isLunar ? "Chọn tháng Âm lịch (1 – 12)" : "Chọn tháng Dương lịch (1 – 12)");

        const isUnknownHour = selectedHourKey === "unknown";
        const hourObj = BRANCH_META.find((b) => b.key === selectedHourKey) || BRANCH_META[11];
        const regionObj = REGIONS_LIST.find((r) => r.lon === selectedLongitude) || REGIONS_LIST[0];

        setText("bazi-day-text", `Ngày ${pad(selectedDay)}`);
        setText("bazi-month-text", `Tháng ${selectedMonth}`);
        setText("bazi-year-text", `Năm ${selectedYear}`);
        setText("bazi-hour-text", isUnknownHour ? "Chưa rõ giờ (Tam Trụ)" : `Giờ ${hourObj.name} (${hourObj.range})`);
        setText("bazi-region-text", regionObj.label);

        yearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, yearGridStart));

        syncSegmented("bazi-cal-mode-switch", isLunar ? 1 : 0);
        syncSegmented("bazi-gender-switch", selectedGender === "female" ? 1 : 0);

        if (dayListEl && window.BentoPicker) {
            dayListEl.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay,
                maxDays,
                totalSlots: isLunar ? 30 : 31,
                dataAttr: "data-bazi-day",
            });
        }

        if (monthListEl && window.BentoPicker) {
            monthListEl.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth,
                metaList: isLunar ? LUNAR_MONTH_META : SOLAR_MONTH_META,
                dataAttr: "data-bazi-month",
            });
        }

        renderBaziYearGrid(document.getElementById("bazi-year-search")?.value || "");

        if (hourListEl) {
            const unknownHtml = `
                <li class="bento-picker__full-row">
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isUnknownHour}"
                        data-bazi-hour="unknown"
                        class="bento-picker__option bento-picker__option--row bento-picker__option--dashed ${isUnknownHour ? "is-selected" : ""}"
                    >
                        <span>Chưa rõ giờ sinh</span>
                        <small>Lập Tam Trụ (3 cột)</small>
                    </button>
                </li>
            `;

            const branchesHtml = BRANCH_META.map((b) => {
                const isSel = b.key === selectedHourKey;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-bazi-hour="${b.key}"
                            class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}"
                        >
                            <span>Giờ ${b.name}</span>
                            <small>${b.range}</small>
                        </button>
                    </li>
                `;
            }).join("");

            hourListEl.innerHTML = unknownHtml + branchesHtml;
        }

        if (regionListEl) {
            regionListEl.innerHTML = REGIONS_LIST.map((r) => {
                const isSel = r.lon === selectedLongitude;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-bazi-lon="${r.lon}"
                            class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}"
                        >
                            <span>${r.label}</span>
                            <small>${r.note}</small>
                        </button>
                    </li>
                `;
            }).join("");
        }
    };

    const triggerBarsScrollAnimation = () => {
        const elemBars = document.getElementById("bazi-elements-bars");
        const tenGodBars = document.getElementById("bazi-tengods-bars");
        if (!elemBars) return;

        elemBars.classList.remove("is-in-view");
        tenGodBars?.classList.remove("is-in-view");

        if (barObserver) barObserver.disconnect();
        barObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        requestAnimationFrame(() => {
                            elemBars.classList.add("is-in-view");
                            tenGodBars?.classList.add("is-in-view");
                        });
                    }
                });
            },
            { threshold: 0.18 },
        );
        barObserver.observe(elemBars);
    };

    const renderBoundaryNotice = (solarDate, dayInfo, baziYear, isUnknownHour) => {
        const noticeEl = document.getElementById("bazi-boundary-notice");
        if (!noticeEl) return;

        const notes = [];
        const { sYear, sMonth, sDay } = solarDate;
        const baziYearCanChi = getYearCanChi(baziYear);

        if (sMonth === 2 && sDay >= 2 && sDay <= 6) {
            notes.push({
                badge: "Ranh giới Lập Xuân",
                text: `Ngày <strong>${pad(sDay)}/${pad(sMonth)}/${sYear}</strong> nằm sát tiết <strong>Lập Xuân</strong> (thường giao tiết ngày 03–05/02 DL). Trong Tử Bình Bát Tự, Trụ Năm đổi theo Lập Xuân chứ không theo Mùng 1 Tết — hiện hệ thống tính Trụ Năm <strong>${baziYearCanChi}</strong>.`,
            });
        } else if (baziYear !== sYear) {
            notes.push({
                badge: "Lưu ý Trụ Năm",
                text: `Ngày Dương lịch <strong>${pad(sDay)}/${pad(sMonth)}/${sYear}</strong> nằm trước tiết Lập Xuân nên Trụ Năm tính theo <strong>${baziYearCanChi} (${baziYear})</strong>.`,
            });
        }

        if (selectedHourKey === "ty") {
            notes.push({
                badge: "Ranh giới Giờ Tý",
                text: `Canh <strong>Giờ Tý (23:00 – 01:00)</strong> giao nhau qua nửa đêm: Tý sớm (00:00–01:00) thuộc ngày mới; Tý muộn (23:00–24:00) có trường phái giữ Trụ Ngày cũ hoặc chuyển sang ngày mới. Bạn nên đối chiếu cả hai nếu sinh sau 23:00.`,
            });
        }

        if (isUnknownHour) {
            notes.push({
                badge: "Chế độ Tam Trụ",
                text: `Bạn đang chọn <strong>Chưa rõ giờ sinh</strong> — hệ thống lập chuẩn <strong>Tam Trụ (6 chữ: Năm · Tháng · Ngày)</strong> và bỏ qua Trụ Giờ khi tính Ngũ Hành, Dụng Thần để tránh sai lệch.`,
            });
        }

        if (!notes.length) {
            noticeEl.hidden = true;
            noticeEl.innerHTML = "";
            return;
        }

        noticeEl.hidden = false;
        noticeEl.innerHTML = notes
            .map(
                (n) => `
                    <div class="bazi-boundary-notice__item">
                        <span class="bazi-boundary-notice__badge">${n.badge}</span>
                        <span>${n.text}</span>
                    </div>
                `,
            )
            .join("");
    };

    const calculateBaziChart = () => {
        if (!window.LunarEngine) return null;

        const solarDate = resolveEffectiveSolarDate();
        const { sDay, sMonth, sYear } = solarDate;
        const isUnknownHour = selectedHourKey === "unknown";
        const hourIdx = isUnknownHour
            ? 6
            : Math.max(
                  0,
                  BRANCH_META.findIndex((b) => b.key === selectedHourKey),
              );
        const representativeHour24 = isUnknownHour ? 12 : hourIdx === 0 ? 0 : hourIdx * 2 - 1;

        const dayInfo = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear, representativeHour24);

        // Chuẩn hóa Trụ Năm theo mốc Lập Xuân (đồng bộ với reminder-engine.js)
        const baziYear = sMonth < 2 || (sMonth === 2 && sDay < 4) ? sYear - 1 : sYear;
        const yearStemIdx = (((baziYear + 6) % 10) + 10) % 10;
        const yearBranchIdx = (((baziYear + 8) % 12) + 12) % 12;
        const monthStemIdx = ((yearStemIdx % 5) * 2 + dayInfo.lunarMonth + 1) % 10;
        const monthBranchIdx = dayInfo.monthChiIdx;
        const dayStemIdx = (dayInfo.jd + 9) % 10;
        const dayBranchIdx = dayInfo.dayChiIdx;
        const ratHourStemIdx = ((dayStemIdx % 5) * 2) % 10;
        const hourStemIdx = (ratHourStemIdx + hourIdx) % 10;
        const hourBranchIdx = hourIdx;

        const baziYearNapAm = getNapAmByStemBranch(yearStemIdx, yearBranchIdx);
        const baziYearZodiac = BRANCH_META[yearBranchIdx]?.zodiac || `${dayInfo.yearZodiacFile}.svg`;

        const thaiStemIdx = (monthStemIdx + 1) % 10;
        const thaiBranchIdx = (monthBranchIdx + 3) % 12;
        const thaiNguyenCanChi = `${STEM_META[thaiStemIdx].name} ${BRANCH_META[thaiBranchIdx].name}`;

        const diffMinutesFloat = (selectedLongitude - 105.0) * 4;
        const sign = diffMinutesFloat >= 0 ? "+" : "-";
        const absMins = Math.floor(Math.abs(diffMinutesFloat));
        const absSecs = Math.round((Math.abs(diffMinutesFloat) - absMins) * 60);
        const trueSolarLabel = `${sign}${pad(absMins)} phút ${pad(absSecs)} giây (${selectedLongitude}°Đ)`;

        const rawPillars = [
            {
                id: "year",
                shortTitle: "TRỤ NĂM",
                fullTitle: "Trụ Năm (Niên Trụ)",
                subRole: "Gốc rễ Tổ tiên & Thời niên thiếu",
                stemIdx: yearStemIdx,
                branchIdx: yearBranchIdx,
                isDayMaster: false,
                isUnknown: false,
            },
            {
                id: "month",
                shortTitle: "TRỤ THÁNG",
                fullTitle: "Trụ Tháng (Nguyệt Trụ)",
                subRole: "Nguyệt Lệnh, Sự nghiệp & Cha mẹ",
                stemIdx: monthStemIdx,
                branchIdx: monthBranchIdx,
                isDayMaster: false,
                isUnknown: false,
            },
            {
                id: "day",
                shortTitle: "TRỤ NGÀY",
                fullTitle: "Trụ Ngày (Nhật Chủ)",
                subRole: "Bản thân (Nhật Nguyên) & Phối ngẫu",
                stemIdx: dayStemIdx,
                branchIdx: dayBranchIdx,
                isDayMaster: true,
                isUnknown: false,
            },
            {
                id: "hour",
                shortTitle: "TRỤ GIỜ",
                fullTitle: "Trụ Giờ (Thời Trụ)",
                subRole: "Hậu vận, Con cái & Thành tựu",
                stemIdx: hourStemIdx,
                branchIdx: hourBranchIdx,
                isDayMaster: false,
                isUnknown: isUnknownHour,
            },
        ];

        const elementScores = { metal: 0, wood: 0, water: 0, fire: 0, earth: 0 };

        const pillars = rawPillars.map((p) => {
            if (p.isUnknown) {
                return {
                    ...p,
                    canchi: "Chưa xác định",
                    tenGod: "Khuyết giờ",
                    napAm: "Chưa rõ giờ sinh",
                    lifeStage: "--",
                    hiddenDetails: [],
                };
            }

            const stemObj = STEM_META[p.stemIdx];
            const branchObj = BRANCH_META[p.branchIdx];
            const tenGod = p.isDayMaster ? "Nhật Chủ" : resolveTenGod(dayStemIdx, p.stemIdx);
            const napAm = getNapAmByStemBranch(p.stemIdx, p.branchIdx);
            const lifeStage = resolveLifeStage(dayStemIdx, p.branchIdx);

            const weightMultiplier = p.id === "month" ? 1.5 : 1;
            elementScores[stemObj.element] += 12 * weightMultiplier;
            elementScores[branchObj.element] += 14 * weightMultiplier;

            const hiddenDetails = branchObj.hiddenStems.map((hStemIdx, idx) => {
                const hStem = STEM_META[hStemIdx];
                const hGod = resolveTenGod(dayStemIdx, hStemIdx);
                const hiddenWeight = idx === 0 ? 7 : idx === 1 ? 4 : 2;
                elementScores[hStem.element] += hiddenWeight;
                return { stemName: hStem.name, vnElem: hStem.vnElem, element: hStem.element, tenGod: hGod };
            });

            return {
                ...p,
                stemObj,
                branchObj,
                canchi: `${stemObj.name} ${branchObj.name}`,
                tenGod,
                napAm,
                lifeStage,
                hiddenDetails,
            };
        });

        const totalScore = Object.values(elementScores).reduce((a, b) => a + b, 0) || 100;
        const elementPercentages = {};
        const activeElementsSet = new Set();
        const missingElements = [];

        ["metal", "wood", "water", "fire", "earth"].forEach((key) => {
            const pct = Math.round((elementScores[key] / totalScore) * 100);
            elementPercentages[key] = pct;
            if (pct > 0) activeElementsSet.add(key);
            else missingElements.push(ELEMENT_INFO_MAP[key].short);
        });

        const dmElemKey = STEM_META[dayStemIdx].element;
        const dmElemInfo = ELEMENT_INFO_MAP[dmElemKey];
        const supportPct = (elementPercentages[dmElemKey] || 0) + (elementPercentages[dmElemInfo.genBy] || 0);

        const tenGodGroups = [
            { name: "Ấn Tinh", sub: "Chính / Thiên Ấn", pct: elementPercentages[dmElemInfo.genBy] || 0 },
            { name: "Tỷ Kiếp", sub: "Tỷ Kiên / Kiếp Tài", pct: elementPercentages[dmElemKey] || 0 },
            { name: "Thực Thương", sub: "Thực / Thương Quan", pct: elementPercentages[dmElemInfo.generates] || 0 },
            { name: "Tài Tinh", sub: "Chính / Thiên Tài", pct: elementPercentages[dmElemInfo.controls] || 0 },
            { name: "Quan Sát", sub: "Chính Quan / Thất Sát", pct: elementPercentages[dmElemInfo.ctrlBy] || 0 },
        ];

        const scopeNote = isUnknownHour ? " (tính trên Tam Trụ)" : "";
        let strengthState = "Thân Cân Bằng";
        let yongShinKey = dmElemInfo.generates;
        let xiShinKey = dmElemInfo.controls;
        let jiShinKey = dmElemInfo.ctrlBy;
        let strengthAdvice = "";

        if (supportPct < 45) {
            strengthState = "Thân Nhược (Cần Sinh Trợ)";
            yongShinKey = dmElemInfo.genBy;
            xiShinKey = dmElemKey;
            jiShinKey = dmElemInfo.controls;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) có lực lượng Tỷ/Ấn đạt ${supportPct}%${scopeNote} — Thân Nhược. Dụng Thần ưu tiên là ${ELEMENT_INFO_MAP[yongShinKey].name} (Ấn Tinh sinh trợ) và Hỷ Thần là ${ELEMENT_INFO_MAP[xiShinKey].name} (Tỷ Kiếp tương trợ).`;
        } else if (supportPct > 56) {
            strengthState = "Thân Vượng (Cần Tiết Tú)";
            yongShinKey = dmElemInfo.generates;
            xiShinKey = dmElemInfo.controls;
            jiShinKey = dmElemInfo.genBy;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) có lực lượng Tỷ/Ấn đạt ${supportPct}%${scopeNote} — Thân Vượng. Dụng Thần ưu tiên là ${ELEMENT_INFO_MAP[yongShinKey].name} (Thực Thương khơi thông) và Hỷ Thần là ${ELEMENT_INFO_MAP[xiShinKey].name} (Tài Tinh).`;
        } else {
            strengthState = "Trung Hòa (Mệnh Cục Cân Bằng)";
            yongShinKey = dmElemInfo.generates;
            xiShinKey = dmElemInfo.genBy;
            jiShinKey = dmElemInfo.ctrlBy;
            strengthAdvice = `Nhật Chủ ${STEM_META[dayStemIdx].name} (${dmElemInfo.short}) đạt ngưỡng Trung Hòa lý tưởng (${supportPct}%${scopeNote}). Nên duy trì sự lưu thông qua ${ELEMENT_INFO_MAP[yongShinKey].name} và ${ELEMENT_INFO_MAP[xiShinKey].name}.`;
        }

        const isYangYear = STEM_META[yearStemIdx].polarity === 1;
        const isForwardLuck = (selectedGender === "male" && isYangYear) || (selectedGender === "female" && !isYangYear);
        const startAge = ((dayInfo.lunarDay + dayInfo.lunarMonth) % 7) + 2;
        const currentAge = Math.max(1, new Date().getFullYear() - sYear + 1);

        const luckCycles8 = Array.from({ length: 8 }, (_, idx) => {
            const step = idx + 1;
            const stepOffset = isForwardLuck ? step : -step;
            const lStemIdx = (monthStemIdx + stepOffset + 100) % 10;
            const lBranchIdx = (monthBranchIdx + stepOffset + 120) % 12;
            const lStem = STEM_META[lStemIdx];
            const lBranch = BRANCH_META[lBranchIdx];
            const ageFrom = startAge + idx * 10;
            const ageTo = ageFrom + 9;
            const yearFrom = sYear + ageFrom;
            const yearTo = sYear + ageTo;
            const isCurrentLuck = currentAge >= ageFrom && currentAge <= ageTo;

            return {
                step,
                ageRange: `${ageFrom} – ${ageTo} tuổi`,
                yearRange: `${yearFrom} – ${yearTo}`,
                canchi: `${lStem.name} ${lBranch.name}`,
                stemObj: lStem,
                branchObj: lBranch,
                tenGod: resolveTenGod(dayStemIdx, lStemIdx),
                napAm: getNapAmByStemBranch(lStemIdx, lBranchIdx),
                lifeStage: resolveLifeStage(dayStemIdx, lBranchIdx),
                isCurrentLuck: isCurrentLuck || (idx === 0 && currentAge < startAge),
            };
        });

        const remedies = buildRemediesList(
            ELEMENT_INFO_MAP[yongShinKey],
            ELEMENT_INFO_MAP[xiShinKey],
            ELEMENT_INFO_MAP[jiShinKey],
        );

        return {
            solarDate,
            baziYear,
            baziYearNapAm,
            baziYearZodiac,
            isUnknownHour,
            dayInfo,
            dayStemIdx,
            dayBranchIdx,
            dayMasterMeta: STEM_META[dayStemIdx],
            dayMasterProfile: DAY_MASTER_PROFILES[dayStemIdx],
            thaiNguyenCanChi,
            trueSolarLabel,
            isYangYear,
            isForwardLuck,
            pillars,
            elementPercentages,
            tenGodGroups,
            activeElementsSet,
            missingElements,
            supportPct,
            strengthState,
            strengthAdvice,
            yongShinKey,
            xiShinKey,
            jiShinKey,
            remedies,
            luckCycles8,
        };
    };

    const renderBaziPage = () => {
        const chart = calculateBaziChart();
        if (!chart) return;
        currentBaziChart = chart;

        const {
            solarDate,
            baziYear,
            baziYearNapAm,
            baziYearZodiac,
            isUnknownHour,
            dayInfo,
            dayMasterMeta,
            dayMasterProfile,
            thaiNguyenCanChi,
            trueSolarLabel,
            isYangYear,
            isForwardLuck,
            pillars,
            elementPercentages,
            tenGodGroups,
            activeElementsSet,
            missingElements,
            strengthState,
            strengthAdvice,
            yongShinKey,
            xiShinKey,
            jiShinKey,
            remedies,
            luckCycles8,
        } = chart;

        const previewEl = document.getElementById("bazi-cal-preview");
        if (previewEl) {
            previewEl.innerHTML =
                calendarMode === "solar"
                    ? `Âm lịch tương ứng: <strong>${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)}/${dayInfo.lunarYear} (${dayInfo.yearCanChi})</strong>`
                    : `Dương lịch quy đổi: <strong>${pad(solarDate.sDay)}/${pad(solarDate.sMonth)}/${solarDate.sYear}</strong>`;
        }

        renderBoundaryNotice(solarDate, dayInfo, baziYear, isUnknownHour);

        const genderText = `${isYangYear ? "Dương" : "Âm"} ${selectedGender === "male" ? "Nam" : "Nữ"} • ${isForwardLuck ? "Thuận hành" : "Nghịch hành"}`;
        setText("bazi-gender-destiny-tag", genderText);
        setText("bazi-solar-term-badge", `Tiết ${dayInfo.solarTerm}`);
        setAttr("bazi-daymaster-icon-box", "data-element", dayMasterMeta.element);
        setAttr("bazi-daymaster-icon", "src", `./assets/icons/${dayMasterMeta.icon}`);
        setAttr("bazi-daymaster-icon", "data-element", dayMasterMeta.element);
        setAttr("bazi-daymaster-icon", "data-element-anim", "always");
        setText("bazi-daymaster-name", dayMasterProfile.title);
        setText("bazi-daymaster-archetype", dayMasterProfile.archetype);
        setText("bazi-daymaster-desc", dayMasterProfile.desc);

        setText(
            "bazi-meta-lunar",
            `${pad(dayInfo.lunarDay)}/${pad(dayInfo.lunarMonth)} ${dayInfo.yearCanChi} (${dayInfo.isFullMonth ? "Đủ" : "Thiếu"})`,
        );
        setText("bazi-meta-year-napam", baziYearNapAm);
        setText("bazi-meta-thainguyen", `${thaiNguyenCanChi} • Trực ${dayInfo.trucObj.name}`);
        setText("bazi-meta-truesolar", isUnknownHour ? "Chưa nhập giờ sinh" : trueSolarLabel);

        const isoDate = `${solarDate.sYear}-${pad(solarDate.sMonth)}-${pad(solarDate.sDay)}`;
        setAttr("bazi-jump-day-link", "href", `./day.html?date=${isoDate}`);
        setAttr("bazi-master-watermark", "src", `./assets/icons/zodiac/${baziYearZodiac}`);

        setText(
            "heading-four-pillars",
            isUnknownHour ? "Bàn Lá Số Tam Trụ (Khuyết Trụ Giờ)" : "Bàn Lá Số Tứ Trụ Bát Tự (8 Chữ Can Chi)",
        );
        const nowY = new Date().getFullYear();
        const nowInfo = window.LunarEngine.getFullDayInfo(15, 6, nowY);
        setText("bazi-current-liunian-pill", `Lưu niên hiện tại: ${nowY} ${nowInfo.yearCanChi} (${nowInfo.yearNapAm})`);

        // 1. Render 4 Cột Tứ Trụ (có role="button" & tabindex="0" cho bàn phím)
        const pillarsGridEl = document.getElementById("bazi-pillars-grid");
        if (pillarsGridEl) {
            pillarsGridEl.innerHTML = pillars
                .map((p, idx) => {
                    if (p.isUnknown) {
                        return `
                            <article class="bazi-pillar-col bazi-pillar-col--unknown has-bento-tooltip" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="pillar" data-pillar-idx="${idx}">
                                <header class="bazi-pillar-col__head">
                                    <span class="bazi-pillar-col__pillar-name">${p.shortTitle}</span>
                                    <span class="bazi-pillar-col__ten-god">Khuyết giờ</span>
                                </header>
                                <div class="bazi-pillar-col__unknown-body">
                                    <strong>Chưa rõ giờ sinh</strong>
                                    <p>Hệ thống đang lập Tam Trụ (Năm · Tháng · Ngày). Chọn canh giờ sinh để hoàn thiện 8 chữ Tứ Trụ.</p>
                                </div>
                                <footer class="bazi-pillar-col__foot">
                                    <strong class="bazi-pillar-col__napam">Tam Trụ (6 chữ)</strong>
                                    <span class="bazi-pillar-col__stage-pill">Bấm xem hướng dẫn</span>
                                </footer>
                                ${buildBentoTooltipHtml(
                                    "Khuyết Trụ Giờ (Tam Trụ)",
                                    "Bát Tự vẫn luận được bản chất Nhật Chủ và xu hướng Ngũ Hành qua 3 trụ Năm – Tháng – Ngày.",
                                    "✦ Bấm xem cách xác định giờ sinh",
                                )}
                            </article>
                        `;
                    }

                    const hiddenChipsHtml = p.hiddenDetails
                        .map(
                            (h) =>
                                `<span class="bazi-pillar-col__hidden-chip">${h.stemName} <em>(${h.tenGod})</em></span>`,
                        )
                        .join("");

                    return `
                        <article class="bazi-pillar-col ${p.isDayMaster ? "bazi-pillar-col--daymaster" : ""} has-bento-tooltip" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="pillar" data-pillar-idx="${idx}">
                            <span class="bazi-pillar-col__bg-wrap" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${p.branchObj.zodiac}" alt="" class="bazi-pillar-col__watermark" />
                            </span>

                            <header class="bazi-pillar-col__head">
                                <span class="bazi-pillar-col__pillar-name">${p.shortTitle}</span>
                                <span class="bazi-pillar-col__ten-god ${p.isDayMaster ? "bazi-pillar-col__ten-god--master" : ""}">${p.tenGod}</span>
                            </header>

                            <div class="bazi-pillar-col__main-chars">
                                <div class="bazi-pillar-col__stem-box">
                                    <div class="bazi-pillar-col__char-info">
                                        <small>Thiên Can (${p.stemObj.vnElem})</small>
                                        <strong>${p.stemObj.name}</strong>
                                    </div>
                                    <span class="bazi-pillar-col__char-icon">
                                        <img src="./assets/icons/${p.stemObj.icon}" alt="" aria-hidden="true" />
                                    </span>
                                </div>

                                <div class="bazi-pillar-col__branch-box">
                                    <div class="bazi-pillar-col__char-info">
                                        <small>Địa Chi (${p.branchObj.vnElem})</small>
                                        <strong>${p.branchObj.name}</strong>
                                    </div>
                                    <span class="bazi-pillar-col__char-icon bazi-pillar-col__char-icon--zodiac">
                                        <img src="./assets/icons/zodiac/${p.branchObj.zodiac}" alt="" aria-hidden="true" />
                                    </span>
                                </div>
                            </div>

                            <div class="bazi-pillar-col__hidden-stems">
                                <span class="bazi-pillar-col__section-label">Tàng Can (Thập Thần)</span>
                                <div class="bazi-pillar-col__hidden-list">${hiddenChipsHtml}</div>
                            </div>

                            <footer class="bazi-pillar-col__foot">
                                <strong class="bazi-pillar-col__napam">${p.napAm}</strong>
                                <span class="bazi-pillar-col__stage-pill">Trường sinh: ${p.lifeStage}</span>
                            </footer>

                            ${buildBentoTooltipHtml(
                                `${p.fullTitle}: ${p.canchi}`,
                                `${p.subRole}. Nạp âm ${p.napAm}, sao ${p.tenGod}, vận ${p.lifeStage}.`,
                                `✦ Bấm để mở luận giải ${p.fullTitle}`,
                            )}
                        </article>
                    `;
                })
                .join("");
        }

        // 2. Biểu đồ Ngũ Hành + 5 Thanh % + 5 Nhóm Thập Thần
        setText(
            "bazi-missing-badge",
            missingElements.length > 0 ? `Khuyết: ${missingElements.join(", ")}` : "Hội Tụ Đủ 5 Hành",
        );

        const svgBoxEl = document.getElementById("bazi-wuxing-svg-container");
        if (svgBoxEl) svgBoxEl.innerHTML = buildWuXingSvgHtml(activeElementsSet, dayMasterMeta.element, false);

        setText(
            "bazi-wuxing-summary-note",
            `Dụng Thần cần ưu tiên: ${ELEMENT_INFO_MAP[yongShinKey].name} & ${ELEMENT_INFO_MAP[xiShinKey].name}.`,
        );

        const barsContainer = document.getElementById("bazi-elements-bars");
        if (barsContainer) {
            const orderKeys = ["metal", "wood", "water", "fire", "earth"];
            barsContainer.innerHTML = orderKeys
                .map((key, idx) => {
                    const info = ELEMENT_INFO_MAP[key];
                    const pct = elementPercentages[key] || 0;
                    let stateLabel = "Cân bằng";
                    if (pct === 0) stateLabel = "Đang khuyết";
                    else if (pct >= 30) stateLabel = "Thịnh vượng";
                    else if (pct <= 12) stateLabel = "Hơi yếu";

                    return `
                        <div class="bazi-element-row has-el-icon-hover">
                            <div class="bazi-element-row__top">
                                <span class="bazi-element-row__name">
                                    <img
                                        src="./assets/icons/${info.icon}"
                                        alt=""
                                        aria-hidden="true"
                                        class="el-icon"
                                        data-element="${key}"
                                        data-element-anim="hover"
                                    />
                                    <span>${info.name}</span>
                                </span>
                                <div class="bazi-element-row__meta">
                                    <span class="bazi-element-row__state">${stateLabel}</span>
                                    <strong>${pct}%</strong>
                                </div>
                            </div>
                            <div class="bazi-element-row__track">
                                <div class="bazi-element-row__fill bazi-element-row__fill--${key}" style="--target-w: ${Math.max(4, pct)}%; transition-delay: ${idx * 0.08}s"></div>
                            </div>
                        </div>
                    `;
                })
                .join("");
        }

        const tenGodBarsEl = document.getElementById("bazi-tengods-bars");
        if (tenGodBarsEl) {
            tenGodBarsEl.innerHTML = tenGodGroups
                .map(
                    (g, idx) => `
                        <div class="bazi-tengods-row">
                            <span class="bazi-tengods-row__label">
                                <span>${g.name}</span>
                                <small>${g.sub}</small>
                            </span>
                            <div class="bazi-tengods-row__track">
                                <div class="bazi-tengods-row__fill" style="--target-w: ${Math.max(4, g.pct)}%; transition-delay: ${idx * 0.08}s"></div>
                            </div>
                            <strong class="bazi-tengods-row__val">${g.pct}%</strong>
                        </div>
                    `,
                )
                .join("");
        }

        triggerBarsScrollAnimation();

        // 3. Dụng Thần, Hỷ Thần, Kỵ Thần & 4 Hộp Cải Vận
        setText("bazi-strength-badge", strengthState);
        setText("bazi-strength-subtitle", strengthAdvice);

        const yongObj = ELEMENT_INFO_MAP[yongShinKey];
        const xiObj = ELEMENT_INFO_MAP[xiShinKey];
        const jiObj = ELEMENT_INFO_MAP[jiShinKey];

        const godsGridEl = document.getElementById("bazi-gods-grid");
        if (godsGridEl) {
            const godItems = [
                {
                    mod: "yong",
                    role: "Dụng Thần (Chủ đạo)",
                    key: yongShinKey,
                    obj: yongObj,
                    desc: "Nguyên tố quan trọng nhất giúp điều hầu và cân bằng toàn bộ lá số Bát Tự.",
                },
                {
                    mod: "xi",
                    role: "Hỷ Thần (Trợ lực)",
                    key: xiShinKey,
                    obj: xiObj,
                    desc: "Nguyên tố cát lành tương trợ cho Dụng Thần, mang lại quý nhân và cơ hội thuận lợi.",
                },
                {
                    mod: "ji",
                    role: "Kỵ Thần (Cần tiết chế)",
                    key: jiShinKey,
                    obj: jiObj,
                    desc: "Nguyên tố dễ gây mất cân bằng mệnh cục; nên tiết chế màu sắc hoặc phương vị thuộc hành này.",
                },
            ];

            godsGridEl.innerHTML = godItems
                .map(
                    (g) => `
                        <article class="bazi-god-box bazi-god-box--${g.mod} has-bento-tooltip has-el-icon-hover" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="god" data-god-role="${g.role}" data-god-key="${g.key}">
                            <span class="bazi-god-box__bg-wrap" aria-hidden="true">
                                <img src="./assets/icons/${g.obj.icon}" alt="" class="bazi-god-box__watermark" />
                            </span>
                            <div class="bazi-god-box__top">
                                <span class="bazi-god-box__icon-wrap">
                                    <img
                                        src="./assets/icons/${g.obj.icon}"
                                        alt=""
                                        aria-hidden="true"
                                        class="el-icon"
                                        data-element="${g.key}"
                                        data-element-anim="hover"
                                    />
                                </span>
                                <span class="bazi-god-box__role">${g.role}</span>
                            </div>
                            <strong class="bazi-god-box__elem">${g.obj.name}</strong>
                            <p class="bazi-god-box__desc">${g.desc}</p>
                            ${buildBentoTooltipHtml(`${g.role}: ${g.obj.name}`, `${g.desc} Hướng hợp: ${g.obj.directions}.`, `✦ Bấm để mở thẻ phân tích ${g.role}`)}
                        </article>
                    `,
                )
                .join("");
        }

        const remedyGridEl = document.getElementById("bazi-remedy-grid");
        if (remedyGridEl) {
            remedyGridEl.innerHTML = remedies
                .map(
                    (r, idx) => `
                        <article class="bazi-remedy-box has-bento-tooltip" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="remedy" data-remedy-idx="${idx}">
                            <span class="bazi-remedy-box__bg-wrap" aria-hidden="true">
                                <img src="${r.icon}" alt="" class="bazi-remedy-box__watermark" />
                            </span>
                            <div class="bazi-remedy-box__head">
                                <div class="bazi-remedy-box__title-wrap">
                                    <span class="bazi-remedy-box__icon-wrap"><img src="${r.icon}" alt="" aria-hidden="true" /></span>
                                    <span class="bazi-remedy-box__label">${r.label}</span>
                                </div>
                                <span class="bazi-remedy-box__tag">${r.tag}</span>
                            </div>
                            <strong class="bazi-remedy-box__val">${r.val}</strong>
                            <p class="bazi-remedy-box__sub">${r.sub}</p>
                            ${buildBentoTooltipHtml(r.label, `${r.val}. ${r.sub}`, "✦ Bấm để xem hướng dẫn ứng dụng chi tiết")}
                        </article>
                    `,
                )
                .join("");
        }

        // 4. Chu kỳ 8 Đại Vận (Bento Sole 3 - 4 - 1)
        setText(
            "bazi-luck-direction-note",
            `Mệnh ${genderText} — Đại Vận khởi từ Trụ Tháng (${pillars[1].canchi}), mỗi đại vận cai quản 10 năm cuộc đời.`,
        );

        const luckGridEl = document.getElementById("bazi-luck-grid");
        if (luckGridEl) {
            luckGridEl.innerHTML = luckCycles8
                .map((lk, idx) => {
                    const zodiacImgPath = `./assets/icons/zodiac/${lk.branchObj.zodiac}`;
                    if (idx === 7) {
                        return `
                            <article class="bazi-luck-card bazi-luck-card--wide ${lk.isCurrentLuck ? "is-current-luck" : ""} has-bento-tooltip" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="luck" data-luck-idx="${idx}">
                                <span class="bazi-luck-card__bg-wrap" aria-hidden="true"><img src="${zodiacImgPath}" alt="" class="bazi-luck-card__watermark" /></span>
                                <div class="bazi-luck-card__wide-left">
                                    <div class="bazi-luck-card__top">
                                        <span class="bazi-luck-card__step">Đại Vận ${lk.step} • Hậu Vận Viên Mãn</span>
                                        <span class="bazi-luck-card__ages">${lk.ageRange} (${lk.yearRange})</span>
                                    </div>
                                    <div class="bazi-luck-card__mid">
                                        <span class="bazi-luck-card__zodiac-box"><img src="${zodiacImgPath}" alt="" aria-hidden="true" /></span>
                                        <div class="bazi-luck-card__canchi-group">
                                            <strong class="bazi-luck-card__canchi">${lk.canchi}</strong>
                                            <span class="bazi-luck-card__tengod">Sao chủ vận: ${lk.tenGod}</span>
                                        </div>
                                    </div>
                                    <div class="bazi-luck-card__foot">
                                        <span class="bazi-luck-card__napam">Nạp âm: ${lk.napAm}</span>
                                        <span class="bazi-luck-card__stage">Vận: ${lk.lifeStage}</span>
                                    </div>
                                </div>
                                <div class="bazi-luck-card__wide-right">
                                    <strong>Tổng kết Hậu Vận &amp; Lời khuyên Dưỡng Sinh</strong>
                                    <p>Giai đoạn ${lk.ageRange} đi qua đại vận <b>${lk.canchi}</b> (${lk.napAm}), sao chủ đạo là <b>${lk.tenGod}</b>. Đây là thời kỳ thu hoạch phúc đức, an hưởng gia đạo và truyền trao kinh nghiệm cho thế hệ kế thừa.</p>
                                </div>
                                ${buildBentoTooltipHtml(`Đại Vận ${lk.step}: ${lk.canchi} (${lk.yearRange})`, `Giai đoạn ${lk.ageRange}. Sao chủ vận: ${lk.tenGod}, Nạp âm ${lk.napAm}, Vòng trường sinh: ${lk.lifeStage}.`, `✦ Bấm để xem chi tiết Đại Vận ${lk.canchi}`)}
                            </article>
                        `;
                    }

                    return `
                        <article class="bazi-luck-card ${lk.isCurrentLuck ? "is-current-luck" : ""} has-bento-tooltip" role="button" tabindex="0" aria-haspopup="dialog" data-bazi-modal="luck" data-luck-idx="${idx}">
                            <span class="bazi-luck-card__bg-wrap" aria-hidden="true"><img src="${zodiacImgPath}" alt="" class="bazi-luck-card__watermark" /></span>
                            <div class="bazi-luck-card__top">
                                <span class="bazi-luck-card__step">Đại Vận ${lk.step}</span>
                                <span class="bazi-luck-card__ages">${lk.ageRange}</span>
                            </div>
                            <div class="bazi-luck-card__mid">
                                <span class="bazi-luck-card__zodiac-box"><img src="${zodiacImgPath}" alt="" aria-hidden="true" /></span>
                                <div class="bazi-luck-card__canchi-group">
                                    <strong class="bazi-luck-card__canchi">${lk.canchi}</strong>
                                    <span class="bazi-luck-card__tengod">${lk.tenGod}</span>
                                </div>
                            </div>
                            <div class="bazi-luck-card__foot">
                                <span class="bazi-luck-card__napam">${lk.napAm}</span>
                                <span class="bazi-luck-card__stage">${lk.lifeStage}</span>
                            </div>
                            ${buildBentoTooltipHtml(`Đại Vận ${lk.step}: ${lk.canchi} (${lk.yearRange})`, `Giai đoạn ${lk.ageRange}. Sao chủ vận: ${lk.tenGod}, Nạp âm ${lk.napAm}, Vòng trường sinh: ${lk.lifeStage}.`, `✦ Bấm để xem chi tiết Đại Vận ${lk.canchi}`)}
                        </article>
                    `;
                })
                .join("");
        }
    };

    const closeBaziModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("bazi-term-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-bazi-modal-open");
        document.body.classList.remove("is-bazi-modal-open");
        document.body.style.overflow = "";
        if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openBaziModal = (triggerEl) => {
        const modal = document.getElementById("bazi-term-modal");
        if (!modal || !currentBaziChart) return;

        lastFocusedBeforeModal = document.activeElement;
        const modalType = triggerEl.dataset.baziModal;
        const catEl = document.getElementById("bazi-term-modal-category");
        const titleEl = document.getElementById("bazi-term-modal-title");
        const visualEl = document.getElementById("bazi-term-modal-visual");
        const pillsEl = document.getElementById("bazi-term-modal-pills");
        const descEl = document.getElementById("bazi-term-modal-desc");
        const adviceEl = document.getElementById("bazi-term-modal-advice");

        visualEl?.classList.remove("is-zodiac-filtered");
        visualEl?.removeAttribute("data-modal-kind");

        if (modalType === "pillar") {
            const pIdx = Number(triggerEl.dataset.pillarIdx || 0);
            const p = currentBaziChart.pillars[pIdx];
            if (!p) return;

            if (p.isUnknown) {
                if (catEl) catEl.textContent = "Chế Độ Tam Trụ (Khuyết Giờ Sinh)";
                if (titleEl) titleEl.textContent = "Trụ Giờ (Thời Trụ) • Chưa xác định";
                if (visualEl) {
                    visualEl.dataset.modalKind = "time";
                    visualEl.innerHTML = `<img src="./assets/icons/clock.svg" alt="" /><strong>Tam Trụ (6 chữ)</strong>`;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">Đang lập theo 3 trụ</span>
                        <span class="day-term-modal__pill">Năm · Tháng · Ngày</span>
                    `;
                }
                if (descEl) {
                    descEl.textContent =
                        "Khi chưa rõ giờ sinh chính xác, không nên chọn đại một canh giờ vì có thể làm lệch tỷ lệ Ngũ Hành và Dụng Thần. Chế độ Tam Trụ giúp bạn xem đúng cốt lõi Nhật Chủ và Nguyệt Lệnh dựa trên 6 chữ đã biết.";
                }
                if (adviceEl) {
                    adviceEl.textContent =
                        "Bạn có thể hỏi lại người thân về khung buổi sinh (sáng sớm, trưa, chiều hay tối khuya) hoặc kiểm tra giấy chứng sinh gốc để đối chiếu chọn đúng 1 trong 12 Canh Giờ.";
                }
            } else {
                if (catEl) catEl.textContent = p.fullTitle;
                if (titleEl) titleEl.textContent = `${p.canchi} • ${p.napAm}`;
                visualEl?.classList.add("is-zodiac-filtered");
                if (visualEl) {
                    visualEl.innerHTML = `<img src="./assets/icons/zodiac/${p.branchObj.zodiac}" alt="" /><strong>Linh vật ${p.branchObj.animal} (${p.branchObj.name})</strong>`;
                }
                if (pillsEl) {
                    pillsEl.innerHTML = `
                        <span class="day-term-modal__pill day-term-modal__pill--highlight">Thập Thần: ${p.tenGod}</span>
                        <span class="day-term-modal__pill">Trường sinh: ${p.lifeStage}</span>
                        <span class="day-term-modal__pill">Nạp âm: ${p.napAm}</span>
                    `;
                }
                if (descEl) {
                    descEl.textContent = `${p.fullTitle} (${p.subRole}) gồm Thiên Can ${p.stemObj.name} (${p.stemObj.vnElem}) kết hợp Địa Chi ${p.branchObj.name} (${p.branchObj.vnElem}). ${TEN_GODS_DESC[p.tenGod] || ""}`;
                }
                const hiddenSummary = p.hiddenDetails.map((h) => `${h.stemName} (${h.tenGod})`).join(", ");
                if (adviceEl) {
                    adviceEl.textContent = `Bên trong Địa Chi ${p.branchObj.name} tàng ẩn các Thiên Can: ${hiddenSummary}. Trạng thái năng lượng trên Vòng Trường Sinh đạt ngưỡng "${p.lifeStage}".`;
                }
            }
        } else if (modalType === "god") {
            const role = triggerEl.dataset.godRole || "Dụng Thần";
            const elemKey = triggerEl.dataset.godKey || "earth";
            const info = ELEMENT_INFO_MAP[elemKey];

            if (catEl) catEl.textContent = "Phân Tích Dụng Thần & Cải Vận";
            if (titleEl) titleEl.textContent = `${role} • ${info.name}`;
            if (visualEl) {
                visualEl.innerHTML = `<img src="./assets/icons/${info.icon}" alt="" class="el-icon" data-element="${elemKey}" data-element-anim="always" /><strong>${info.name}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">${currentBaziChart.strengthState}</span>
                    <span class="day-term-modal__pill">Hướng: ${info.directions}</span>
                    <span class="day-term-modal__pill">${info.numbers}</span>
                `;
            }
            if (descEl) descEl.textContent = currentBaziChart.strengthAdvice;
            if (adviceEl) {
                adviceEl.textContent = `Ứng dụng ${info.name}: Ưu tiên màu sắc (${info.colors}), phương hướng (${info.directions}) và các ngành nghề/hoạt động gắn với ${info.career}.`;
            }
        } else if (modalType === "remedy") {
            const rIdx = Number(triggerEl.dataset.remedyIdx || 0);
            const r = currentBaziChart.remedies?.[rIdx];
            if (!r) return;

            if (catEl) catEl.textContent = r.modalCat;
            if (titleEl) titleEl.textContent = r.label;
            visualEl?.classList.add("is-zodiac-filtered");
            if (visualEl) {
                visualEl.dataset.modalKind = "remedy";
                visualEl.innerHTML = `<img src="${r.icon}" alt="" /><strong>${r.tag}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = r.modalPills
                    .map(
                        (text, i) =>
                            `<span class="day-term-modal__pill ${i === 0 ? "day-term-modal__pill--highlight" : ""}">${text}</span>`,
                    )
                    .join("");
            }
            if (descEl) descEl.textContent = r.modalDesc;
            if (adviceEl) adviceEl.textContent = r.modalAdvice;
        } else if (modalType === "luck") {
            const lIdx = Number(triggerEl.dataset.luckIdx || 0);
            const lk = currentBaziChart.luckCycles8[lIdx];
            if (!lk) return;

            if (catEl) catEl.textContent = `Chu Kỳ Đại Vận 10 Năm (Đại Vận ${lk.step})`;
            if (titleEl) titleEl.textContent = `Đại Vận ${lk.canchi} (${lk.ageRange})`;
            visualEl?.classList.add("is-zodiac-filtered");
            if (visualEl) {
                visualEl.innerHTML = `<img src="./assets/icons/zodiac/${lk.branchObj.zodiac}" alt="" /><strong>${lk.yearRange}</strong>`;
            }
            if (pillsEl) {
                pillsEl.innerHTML = `
                    <span class="day-term-modal__pill day-term-modal__pill--highlight">Sao chủ vận: ${lk.tenGod}</span>
                    <span class="day-term-modal__pill">Nạp âm: ${lk.napAm}</span>
                    <span class="day-term-modal__pill">Vận: ${lk.lifeStage}</span>
                `;
            }
            if (descEl) {
                descEl.textContent = `Trong 10 năm từ ${lk.ageRange} (${lk.yearRange}), đại vận đi qua can chi ${lk.canchi} với sao ${lk.tenGod} làm chủ đạo. ${TEN_GODS_DESC[lk.tenGod] || ""}`;
            }
            if (adviceEl) {
                adviceEl.textContent = `Giai đoạn này mang nạp âm ${lk.napAm} và khí vận ${lk.lifeStage}. Hãy kết hợp năng lượng Dụng Thần (${ELEMENT_INFO_MAP[currentBaziChart.yongShinKey].name}) để tối ưu hóa quyết định sự nghiệp và tài chính.`;
            }
        }

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "bazi-term-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-bazi-modal-open");
        document.body.classList.add("is-bazi-modal-open");
        document.getElementById("bazi-term-modal-close")?.focus();
    };

    const initBaziPage = () => {
        const mainEl = document.getElementById("main");
        if (!mainEl || !window.LunarEngine) return;
        if (mainEl.dataset.baziBound === "true") return;
        mainEl.dataset.baziBound = "true";

        window.BentoPicker?.bind();

        const params = new URLSearchParams(window.location.search);
        const dateParam = params.get("date") || params.get("dob");
        const calParam = params.get("cal");
        const hourParam = params.get("hour");
        const genderParam = params.get("gender");
        const lonParam = Number(params.get("lon"));

        calendarMode = calParam === "lunar" ? "lunar" : "solar";

        if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
            const [y, m, d] = dateParam.split("-").map(Number);
            selectedYear = Math.min(MAX_YEAR, Math.max(MIN_YEAR, y));
            selectedMonth = Math.min(12, Math.max(1, m));
            selectedDay = Math.min(31, Math.max(1, d));
        } else {
            const now = new Date();
            selectedYear = now.getFullYear();
            selectedMonth = now.getMonth() + 1;
            selectedDay = now.getDate();
            const brIdx = window.LunarEngine.getBranchIndexFromHour(now.getHours());
            selectedHourKey = BRANCH_META[brIdx]?.key || "hoi";
        }

        if (hourParam === "unknown" || (hourParam && BRANCH_META.some((b) => b.key === hourParam))) {
            selectedHourKey = hourParam;
        }
        if (genderParam === "female" || genderParam === "male") {
            selectedGender = genderParam;
        }
        if (REGIONS_LIST.some((r) => r.lon === lonParam)) {
            selectedLongitude = lonParam;
        }

        yearGridStart = Math.floor((selectedYear - 1900) / 12) * 12 + 1900;
        renderCustomBaziPickers();

        document.getElementById("bazi-cal-mode-switch")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-cal-mode]");
            if (!btn) return;
            const nextMode = btn.dataset.baziCalMode === "lunar" ? "lunar" : "solar";
            if (nextMode === calendarMode) return;

            if (nextMode === "lunar") {
                const info = window.LunarEngine.getFullDayInfo(selectedDay, selectedMonth, selectedYear);
                selectedYear = info.lunarYear;
                selectedMonth = info.lunarMonth;
                selectedDay = info.lunarDay;
            } else {
                const solar = resolveEffectiveSolarDate();
                selectedYear = solar.sYear;
                selectedMonth = solar.sMonth;
                selectedDay = solar.sDay;
            }

            calendarMode = nextMode;
            yearGridStart = Math.floor((selectedYear - 1900) / 12) * 12 + 1900;
            renderCustomBaziPickers();
            renderBaziPage();
        });

        const yearSearchInput = document.getElementById("bazi-year-search");

        document.getElementById("bazi-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-day]");
            if (!btn || btn.disabled) return;
            e.stopPropagation();
            selectedDay = Number(btn.dataset.baziDay);
            window.BentoPicker?.closeAll();
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-month]");
            if (!btn) return;
            e.stopPropagation();
            selectedMonth = Number(btn.dataset.baziMonth);
            window.BentoPicker?.closeAll();
            renderCustomBaziPickers();
            renderBaziPage();
        });

        const yearDropdownEl = document.getElementById("bazi-year-dropdown");

        yearDropdownEl?.addEventListener("toggle", () => {
            if (yearDropdownEl.open) {
                if (yearSearchInput) yearSearchInput.value = "";
                yearGridStart = Math.floor((selectedYear - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                renderBaziYearGrid("");
            }
        });

        yearDropdownEl?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedYear = Number(btn.dataset.baziYear);
            yearGridStart = Math.floor((selectedYear - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            if (yearSearchInput) yearSearchInput.value = "";
            window.BentoPicker?.closeAll();
            renderCustomBaziPickers();
            renderBaziPage();
        });

        yearSearchInput?.addEventListener("input", () => {
            renderBaziYearGrid(yearSearchInput.value);
        });

        yearSearchInput?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#bazi-year-list [data-bazi-year]");
            if (firstMatch) {
                firstMatch.click();
                return;
            }
            const typed = Number(yearSearchInput.value.trim());
            if (Number.isInteger(typed) && typed >= MIN_YEAR && typed <= MAX_YEAR) {
                selectedYear = typed;
                yearGridStart = Math.floor((typed - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                yearSearchInput.value = "";
                window.BentoPicker?.closeAll();
                renderCustomBaziPickers();
                renderBaziPage();
            }
        });

        document.getElementById("bazi-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            yearGridStart = Math.max(MIN_YEAR, yearGridStart - 12);
            renderBaziYearGrid("");
        });

        document.getElementById("bazi-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            yearGridStart = Math.min(MAX_YEAR - 11, yearGridStart + 12);
            renderBaziYearGrid("");
        });

        document.getElementById("bazi-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-hour]");
            if (!btn) return;
            e.stopPropagation();
            selectedHourKey = btn.dataset.baziHour || "hoi";
            window.BentoPicker?.closeAll();
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-region-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-lon]");
            if (!btn) return;
            e.stopPropagation();
            selectedLongitude = Number(btn.dataset.baziLon) || 106.6;
            window.BentoPicker?.closeAll();
            renderCustomBaziPickers();
            renderBaziPage();
        });

        document.getElementById("bazi-gender-switch")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bazi-gender]");
            if (!btn) return;
            const nextGender = btn.dataset.baziGender === "female" ? "female" : "male";
            if (nextGender === selectedGender) return;
            selectedGender = nextGender;
            syncSegmented("bazi-gender-switch", selectedGender === "female" ? 1 : 0);
            renderBaziPage();
        });

        const profileBtn = document.getElementById("bazi-profile-btn");
        if (profileBtn) {
            let profileTimer = null;
            profileBtn.onclick = () => {
                const profile = readSavedProfile();
                clearTimeout(profileTimer);

                if (profile) {
                    calendarMode = "solar";
                    selectedYear = profile.y;
                    selectedMonth = profile.m;
                    selectedDay = profile.d;
                    selectedGender = profile.gender;
                    if (profile.hourKey) selectedHourKey = profile.hourKey;
                    yearGridStart = Math.floor((selectedYear - 1900) / 12) * 12 + 1900;

                    renderCustomBaziPickers();
                    renderBaziPage();
                    profileBtn.classList.add("is-filled");
                    setText("bazi-profile-label", "Đã điền từ Hồ sơ");
                } else {
                    setText("bazi-profile-label", "Chưa có ngày sinh Hồ sơ");
                }

                profileTimer = setTimeout(() => {
                    profileBtn.classList.remove("is-filled");
                    setText("bazi-profile-label", "Điền từ Hồ sơ");
                }, 2200);
            };
        }

        const nowBtn = document.getElementById("bazi-now-btn");
        if (nowBtn) {
            nowBtn.onclick = () => {
                const now = new Date();
                calendarMode = "solar";
                selectedYear = now.getFullYear();
                selectedMonth = now.getMonth() + 1;
                selectedDay = now.getDate();
                const brIdx = window.LunarEngine.getBranchIndexFromHour(now.getHours());
                selectedHourKey = BRANCH_META[brIdx]?.key || "hoi";
                yearGridStart = Math.floor((selectedYear - 1900) / 12) * 12 + 1900;
                renderCustomBaziPickers();
                renderBaziPage();
            };
        }

        const shareBtn = document.getElementById("bazi-share-btn");
        const shareLabel = document.getElementById("bazi-share-label");
        if (shareBtn) {
            let shareTimer = null;
            shareBtn.setAttribute("aria-haspopup", "dialog");
            shareBtn.onclick = async () => {
                const solar = resolveEffectiveSolarDate();
                const isoDate = `${solar.sYear}-${pad(solar.sMonth)}-${pad(solar.sDay)}`;
                const shareUrl = `${window.location.origin}${window.location.pathname}?date=${isoDate}&hour=${selectedHourKey}&gender=${selectedGender}&lon=${selectedLongitude}`;

                try {
                    window.history.replaceState(null, "", shareUrl);
                } catch {
                    // Bỏ qua khi mở qua file://
                }

                const chart = currentBaziChart;
                const dmTitle = chart?.dayMasterProfile?.title || "Lá số Bát Tự";
                const yongName = chart ? ELEMENT_INFO_MAP[chart.yongShinKey]?.name || "" : "";
                const xiName = chart ? ELEMENT_INFO_MAP[chart.xiShinKey]?.name || "" : "";
                const sharePayload = {
                    badge: `Bát Tự Tử Bình • ${pad(solar.sDay)}/${pad(solar.sMonth)}/${solar.sYear}`,
                    title: `Lá số Bát Tự — Nhật Chủ ${dmTitle}`,
                    text: chart
                        ? `${chart.strengthState}${yongName ? ` • Dụng Thần: ${yongName}` : ""}${xiName ? ` • Hỷ Thần: ${xiName}` : ""}`
                        : "Phân tích Tứ Trụ, Ngũ Hành, Dụng Thần và 8 Đại Vận tại Lịch Phong Thủy.",
                    url: shareUrl,
                };

                if (typeof window.BentoUI?.openShareModal === "function") {
                    window.BentoUI.openShareModal(sharePayload);
                    return;
                }

                const ok =
                    typeof window.BentoUI?.copyTextSafe === "function"
                        ? await window.BentoUI.copyTextSafe(shareUrl)
                        : await copyTextSafe(shareUrl);
                if (shareLabel) {
                    shareLabel.textContent = ok ? "Đã sao chép link!" : "Sao chép trên thanh URL";
                    clearTimeout(shareTimer);
                    shareTimer = setTimeout(() => {
                        shareLabel.textContent = "Chia sẻ lá số";
                    }, 2200);
                }
            };
        }

        mainEl.addEventListener("click", (e) => {
            const triggerEl = e.target.closest("[data-bazi-modal]");
            if (!triggerEl) return;
            openBaziModal(triggerEl);
        });

        mainEl.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const triggerEl = e.target.closest("[data-bazi-modal]");
            if (!triggerEl) return;
            e.preventDefault();
            openBaziModal(triggerEl);
        });

        document.getElementById("bazi-term-modal-close")?.addEventListener("click", closeBaziModal);
        document.getElementById("bazi-term-modal-cancel")?.addEventListener("click", closeBaziModal);
        document.getElementById("bazi-term-modal-backdrop")?.addEventListener("click", closeBaziModal);

        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("bazi-term-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closeBaziModal();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "bazi-term-modal") closeBaziModal({ restoreFocus: false });
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (e.detail) {
                calendarMode = "solar";
                selectedYear = e.detail.year;
                selectedMonth = e.detail.month;
                selectedDay = e.detail.day;
                yearGridStart = Math.floor((selectedYear - 1900) / 12) * 12 + 1900;
                renderCustomBaziPickers();
                renderBaziPage();
            }
        });

        renderBaziPage();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initBaziPage);
    } else {
        initBaziPage();
    }
    window.addEventListener("template-loaded", initBaziPage);
})();
