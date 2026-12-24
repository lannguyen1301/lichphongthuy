// assets/js/xemtuoi-engine.js
// Lõi Xem Tuổi Hợp – Xung chuẩn học thuật cho xemtuoi.html:
// - Chế độ 1: Vợ Chồng / Tình Duyên (5 tiêu chí: Ngũ Hành Nạp Âm, Thiên Can, Địa Chi, Cung Phi Bát Trạch, Thiên Mệnh Năm Sinh)
// - Chế độ 2: Hợp Tác Làm Ăn (4 tiêu chí trọng tâm kinh doanh + gợi ý phân vai đứng tên / hợp tác)
// - Chế độ 3: Chọn Năm Sinh Con (đối chiếu đồng thời Cha + Mẹ + Năm dự sinh trong 10 năm liên tiếp)
// - Tự đổi năm Âm sinh trước Tết qua LunarEngine & đồng bộ danh sách Người thân từ Hồ sơ
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";

    const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const ZODIAC_FILES = [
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

    const KUA_META = {
        1: { kua: 1, name: "Khảm", group: "dong", groupLabel: "Đông Tứ Mệnh", el: "water", elVn: "Thủy" },
        2: { kua: 2, name: "Khôn", group: "tay", groupLabel: "Tây Tứ Mệnh", el: "earth", elVn: "Thổ" },
        3: { kua: 3, name: "Chấn", group: "dong", groupLabel: "Đông Tứ Mệnh", el: "wood", elVn: "Mộc" },
        4: { kua: 4, name: "Tốn", group: "dong", groupLabel: "Đông Tứ Mệnh", el: "wood", elVn: "Mộc" },
        6: { kua: 6, name: "Càn", group: "tay", groupLabel: "Tây Tứ Mệnh", el: "metal", elVn: "Kim" },
        7: { kua: 7, name: "Đoài", group: "tay", groupLabel: "Tây Tứ Mệnh", el: "metal", elVn: "Kim" },
        8: { kua: 8, name: "Cấn", group: "tay", groupLabel: "Tây Tứ Mệnh", el: "earth", elVn: "Thổ" },
        9: { kua: 9, name: "Ly", group: "dong", groupLabel: "Đông Tứ Mệnh", el: "fire", elVn: "Hỏa" },
    };

    // Ma trận phối Cung Phi Bát Trạch đối xứng giữa 2 người
    const KUA_PAIR_MATRIX = {
        1: {
            1: "phucvi",
            2: "tuyetmenh",
            3: "thieny",
            4: "sinhkhi",
            6: "lucsat",
            7: "hoahai",
            8: "nguquy",
            9: "diennien",
        },
        2: {
            1: "tuyetmenh",
            2: "phucvi",
            3: "hoahai",
            4: "nguquy",
            6: "diennien",
            7: "thieny",
            8: "sinhkhi",
            9: "lucsat",
        },
        3: {
            1: "thieny",
            2: "hoahai",
            3: "phucvi",
            4: "diennien",
            6: "nguquy",
            7: "tuyetmenh",
            8: "lucsat",
            9: "sinhkhi",
        },
        4: {
            1: "sinhkhi",
            2: "nguquy",
            3: "diennien",
            4: "phucvi",
            6: "hoahai",
            7: "lucsat",
            8: "tuyetmenh",
            9: "thieny",
        },
        6: {
            1: "lucsat",
            2: "diennien",
            3: "nguquy",
            4: "hoahai",
            6: "phucvi",
            7: "sinhkhi",
            8: "thieny",
            9: "tuyetmenh",
        },
        7: {
            1: "hoahai",
            2: "thieny",
            3: "tuyetmenh",
            4: "lucsat",
            6: "sinhkhi",
            7: "phucvi",
            8: "diennien",
            9: "nguquy",
        },
        8: {
            1: "nguquy",
            2: "sinhkhi",
            3: "lucsat",
            4: "tuyetmenh",
            6: "thieny",
            7: "diennien",
            8: "phucvi",
            9: "hoahai",
        },
        9: {
            1: "diennien",
            2: "lucsat",
            3: "sinhkhi",
            4: "thieny",
            6: "tuyetmenh",
            7: "nguquy",
            8: "hoahai",
            9: "phucvi",
        },
    };

    const DU_NIEN_META = {
        sinhkhi: {
            name: "Sinh Khí",
            tone: "good",
            score: 25,
            desc: "Phúc lộc vẹn toàn, càng gắn bó càng phát đạt và dễ nâng đỡ nhau thăng tiến.",
        },
        diennien: {
            name: "Diên Niên",
            tone: "good",
            score: 24,
            desc: "Bền vững, hòa thuận, dễ đồng lòng trong mọi quyết định dài hạn.",
        },
        thieny: {
            name: "Thiên Y",
            tone: "good",
            score: 22,
            desc: "Gặp thiên thời và quý nhân, sức khỏe – gia đạo êm ấm, làm việc ăn ý.",
        },
        phucvi: {
            name: "Phục Vị",
            tone: "good",
            score: 18,
            desc: "Bình ổn, thấu hiểu, ít sóng gió và giữ được sự kiên trì lâu dài.",
        },
        hoahai: {
            name: "Họa Hại",
            tone: "neutral",
            score: 9,
            desc: "Dễ gặp bất đồng nhỏ lặt vặt; cần rõ ràng nguyên tắc và nhường nhịn nhau.",
        },
        lucsat: {
            name: "Lục Sát",
            tone: "bad",
            score: 5,
            desc: "Dễ phát sinh hiểu lầm về tình cảm hoặc giao tiếp; cần thẳng thắn và minh bạch.",
        },
        nguquy: {
            name: "Ngũ Quỷ",
            tone: "bad",
            score: 3,
            desc: "Tính khí dễ xung khắc, hay tranh luận gay gắt; cần chọn người trung gian hoặc hóa giải hướng nhà/năm sinh con.",
        },
        tuyetmenh: {
            name: "Tuyệt Mệnh",
            tone: "bad",
            score: 0,
            desc: "Cung Phi đối nghịch mạnh; trong hôn nhân nên hóa giải bằng hướng nhà, bếp và năm sinh con hợp cả hai.",
        },
    };

    const STEM_HOP = [
        [0, 5],
        [1, 6],
        [2, 7],
        [3, 8],
        [4, 9],
    ];
    const STEM_XUNG = [
        [0, 6],
        [1, 7],
        [2, 8],
        [3, 9],
    ];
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
    const TUONG_HINH = [
        [0, 3],
        [2, 5],
        [5, 8],
        [2, 8],
        [1, 10],
        [10, 7],
        [1, 7],
    ];

    const pad = (n) => String(n).padStart(2, "0");
    const hasPair = (pairs, a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

    const getPersonMeta = (lunarYear, gender = "male") => {
        const y = Number(lunarYear);
        const stemIdx = (((y - 4) % 10) + 10) % 10;
        const branchIdx = (((y - 4) % 12) + 12) % 12;
        const idx60 = (((y - 4) % 60) + 60) % 60;
        const napAm = NAP_AM_30[Math.floor(idx60 / 2)];

        const s = ((((y - 1) % 9) + 9) % 9) + 1;
        const isFemale = gender === "female" || gender === "nu";
        let kuaNum = isFemale ? (s + 4) % 9 : (11 - s) % 9;
        if (kuaNum === 0) kuaNum = 9;
        if (kuaNum === 5) kuaNum = isFemale ? 8 : 2;
        const kua = KUA_META[kuaNum];

        let zodiacFile = ZODIAC_FILES[branchIdx];
        try {
            if (window.ReminderEngine?.buildUserDestinyProfile) {
                const probe = window.ReminderEngine.buildUserDestinyProfile({
                    birthdate: `${y}-06-15`,
                    gender: isFemale ? "female" : "male",
                });
                if (probe?.yearZodiacFile) zodiacFile = probe.yearZodiacFile;
            }
        } catch (err) {
            // Giữ fallback
        }

        return {
            year: y,
            gender: isFemale ? "female" : "male",
            genderLabel: isFemale ? "Nữ mạng" : "Nam mạng",
            stemIdx,
            branchIdx,
            stem: STEMS[stemIdx],
            branch: BRANCHES[branchIdx],
            canChi: `${STEMS[stemIdx]} ${BRANCHES[branchIdx]}`,
            napAm: napAm.name,
            element: napAm.el,
            elementVn: ELEM_VN[napAm.el],
            kua,
            zodiacFile,
        };
    };

    const parseBirthInput = (raw) => {
        const text = String(raw || "").trim();
        if (!text) return null;

        if (/^\d{4}$/.test(text)) {
            const yr = Number(text);
            if (yr < 1920 || yr > 2100) return null;
            const meta = getPersonMeta(yr, "male");
            return {
                lunarYear: yr,
                solarStr: "",
                beforeTet: false,
                canChi: meta.canChi,
                note: `Âm lịch ${yr} (${meta.canChi} — ${meta.napAm})`,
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

        let lunarYear = y;
        try {
            if (window.LunarEngine?.getFullDayInfo) {
                const info = window.LunarEngine.getFullDayInfo(d, m, y);
                if (info?.lunarYear) lunarYear = info.lunarYear;
            }
        } catch (err) {
            // Fallback
        }
        const beforeTet = lunarYear < y;
        const meta = getPersonMeta(lunarYear, "male");
        return {
            lunarYear,
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            beforeTet,
            canChi: meta.canChi,
            note: beforeTet
                ? `DL ${pad(d)}/${pad(m)}/${y} (Sinh trước Tết → Âm lịch ${lunarYear} ${meta.canChi})`
                : `DL ${pad(d)}/${pad(m)}/${y} → Âm lịch ${lunarYear} (${meta.canChi})`,
        };
    };

    const evalElements = (elA, elB, labelA, labelB, maxScore) => {
        if (ELEM_GEN[elA] === elB || ELEM_GEN[elB] === elA) {
            const dir = ELEM_GEN[elA] === elB ? `${labelA} sinh ${labelB}` : `${labelB} sinh ${labelA}`;
            return {
                score: maxScore,
                max: maxScore,
                tone: "good",
                label: "Tương Sinh (Đại cát)",
                desc: `${dir} — năng lượng bổ trợ lẫn nhau rất vượng.`,
            };
        }
        if (elA === elB) {
            return {
                score: Math.round(maxScore * 0.8),
                max: maxScore,
                tone: "good",
                label: "Bình Hòa (Tỷ hòa)",
                desc: `Cùng hành ${ELEM_VN[elA]} — dễ đồng điệu quan điểm và giữ sự ổn định.`,
            };
        }
        if (ELEM_OVERCOME[elA] === elB || ELEM_OVERCOME[elB] === elA) {
            const dir = ELEM_OVERCOME[elA] === elB ? `${labelA} khắc ${labelB}` : `${labelB} khắc ${labelA}`;
            return {
                score: Math.round(maxScore * 0.15),
                max: maxScore,
                tone: "bad",
                label: "Tương Khắc",
                desc: `${dir} — cần nhường nhịn hoặc bổ sung hành trung gian để hóa giải.`,
            };
        }
        return {
            score: Math.round(maxScore * 0.55),
            max: maxScore,
            tone: "neutral",
            label: "Bình ổn",
            desc: `Hành ${ELEM_VN[elA]} và ${ELEM_VN[elB]} không sinh không khắc.`,
        };
    };

    const evalStems = (pA, pB, maxScore) => {
        if (hasPair(STEM_HOP, pA.stemIdx, pB.stemIdx)) {
            return {
                score: maxScore,
                max: maxScore,
                tone: "good",
                label: "Thiên Can Tương Hợp",
                desc: `${pA.stem} hợp ${pB.stem} — rất thuận về ý chí, dễ đồng thuận và hỗ trợ nhau.`,
            };
        }
        if (hasPair(STEM_XUNG, pA.stemIdx, pB.stemIdx)) {
            return {
                score: 0,
                max: maxScore,
                tone: "bad",
                label: "Thiên Can Tương Xung",
                desc: `${pA.stem} xung ${pB.stem} — đôi khi trái chiều quan điểm, cần trao đổi rõ ràng.`,
            };
        }
        return {
            score: Math.round(maxScore * 0.65),
            max: maxScore,
            tone: "neutral",
            label: "Bình hòa",
            desc: `Thiên Can ${pA.stem} và ${pB.stem} bình ổn, không xung phá.`,
        };
    };

    const evalBranches = (pA, pB, maxScore) => {
        const isLucHop = hasPair(LUC_HOP, pA.branchIdx, pB.branchIdx);
        const isTamHop =
            pA.branchIdx !== pB.branchIdx && TAM_HOP.some((g) => g.includes(pA.branchIdx) && g.includes(pB.branchIdx));
        const isXung = hasPair(LUC_XUNG, pA.branchIdx, pB.branchIdx);
        const isHai = hasPair(LUC_HAI, pA.branchIdx, pB.branchIdx);
        const isHinh = hasPair(TUONG_HINH, pA.branchIdx, pB.branchIdx);

        if (isLucHop) {
            return {
                score: maxScore,
                max: maxScore,
                tone: "good",
                label: "Lục Hợp (Quý nhân)",
                desc: `${pA.branch} – ${pB.branch} thuộc cặp Lục Hợp, cực kỳ gắn kết và nâng đỡ nhau.`,
            };
        }
        if (isTamHop) {
            return {
                score: maxScore,
                max: maxScore,
                tone: "good",
                label: "Tam Hợp (Đại cát)",
                desc: `${pA.branch} – ${pB.branch} cùng bộ Tam Hợp, dễ chung chí hướng và gặt hái thành công.`,
            };
        }
        if (isXung) {
            return {
                score: 0,
                max: maxScore,
                tone: "bad",
                label: "Lục Xung (Tứ Hành Xung)",
                desc: `${pA.branch} xung trực tiếp ${pB.branch} — dễ va chạm về nhịp sống hoặc cách xử lý việc.`,
            };
        }
        if (isHai || isHinh) {
            return {
                score: Math.round(maxScore * 0.25),
                max: maxScore,
                tone: "bad",
                label: isHai ? "Lục Hại" : "Tương Hình",
                desc: `${pA.branch} và ${pB.branch} gặp ${isHai ? "Lục Hại" : "Tương Hình"}, cần giữ sự tin tưởng và tránh nóng vội.`,
            };
        }
        return {
            score: Math.round(maxScore * 0.65),
            max: maxScore,
            tone: "neutral",
            label: pA.branchIdx === pB.branchIdx ? "Đồng Chi (Bình hòa)" : "Bình hòa",
            desc: `Địa Chi ${pA.branch} và ${pB.branch} ổn định, không xung không hại.`,
        };
    };

    // ==================== 1. ĐÁNH GIÁ VỢ CHỒNG HOẶC LÀM ĂN (2 NGƯỜI) ====================
    const evaluatePair = ({
        yearA,
        genderA = "male",
        nameA = "Người 1",
        yearB,
        genderB = "female",
        nameB = "Người 2",
        mode = "marriage",
    }) => {
        const pA = getPersonMeta(yearA, genderA);
        const pB = getPersonMeta(yearB, genderB);
        const isBusiness = mode === "business";

        const napAmRes = evalElements(
            pA.element,
            pB.element,
            `${pA.napAm} (${pA.elementVn})`,
            `${pB.napAm} (${pB.elementVn})`,
            isBusiness ? 30 : 25,
        );
        const stemRes = evalStems(pA, pB, isBusiness ? 20 : 15);
        const branchRes = evalBranches(pA, pB, isBusiness ? 25 : 20);

        const duNienKey = KUA_PAIR_MATRIX[pA.kua.kua][pB.kua.kua];
        const duNien = DU_NIEN_META[duNienKey];
        const kuaMax = isBusiness ? 25 : 25;
        const kuaRes = {
            score: duNien.score,
            max: kuaMax,
            tone: duNien.tone,
            label: `${duNien.name} (${pA.kua.name} – ${pB.kua.name})`,
            desc: duNien.desc,
        };

        const criteria = [
            { key: "napAm", title: "1. Ngũ Hành Nạp Âm (Bản Mệnh)", ...napAmRes },
            { key: "stem", title: "2. Thiên Can Năm Sinh", ...stemRes },
            { key: "branch", title: "3. Địa Chi (Con Giáp)", ...branchRes },
            { key: "kua", title: "4. Cung Phi Bát Trạch", ...kuaRes },
        ];

        // Hôn nhân xét thêm tiêu chí thứ 5: Ngũ Hành Cung Phi (Thiên Mệnh Năm Sinh - 15đ)
        if (!isBusiness) {
            const tmRes = evalElements(
                pA.kua.el,
                pB.kua.el,
                `Cung ${pA.kua.name} (${pA.kua.elVn})`,
                `Cung ${pB.kua.name} (${pB.kua.elVn})`,
                15,
            );
            criteria.push({ key: "thienMenh", title: "5. Thiên Mệnh Năm Sinh (Hành Cung Phi)", ...tmRes });
        }

        const totalScore = criteria.reduce((sum, c) => sum + c.score, 0);

        let grade = "neutral";
        let gradeLabel = "Khá (Hài hòa)";
        if (totalScore >= 80) {
            grade = "great";
            gradeLabel = "Đại Cát (Rất hợp)";
        } else if (totalScore >= 65) {
            grade = "good";
            gradeLabel = "Tốt (Hợp tuổi)";
        } else if (totalScore < 50) {
            grade = "bad";
            gradeLabel = "Có xung khắc (Cần hóa giải)";
        }

        // Gợi ý hóa giải / ứng dụng thực tế
        const adviceList = [];
        if (isBusiness) {
            if (totalScore >= 70) {
                adviceList.push(
                    "Hai tuổi có nền tảng tương trợ rất tốt, thuận lợi hùn vốn, đồng sáng lập hoặc ký kết hợp tác dài hạn.",
                );
            } else {
                adviceList.push(
                    "Nên phân định rõ trách nhiệm, tài chính bằng hợp đồng minh bạch ngay từ đầu và tránh ra quyết định lúc nóng giận.",
                );
            }
            if (napAmRes.tone === "bad") {
                adviceList.push(
                    `Bản mệnh ${pA.elementVn} – ${pB.elementVn} tương khắc: nếu mở rộng nhóm, nên mời thêm đối tác mang hành trung gian để làm cầu nối hòa khí.`,
                );
            }
            adviceList.push(
                "Khi khởi sự khai trương hoặc ký hợp đồng lớn, nên chọn ngày đẹp ở trang Lịch Dụng Sự ưu tiên hợp tuổi người đứng đại diện pháp luật.",
            );
        } else {
            if (totalScore >= 75) {
                adviceList.push(
                    "Tỷ lệ hòa hợp cao trên cả Bản Mệnh và Cung Phi, nền tảng gia đạo vững vàng và dễ hỗ trợ nhau trong cuộc sống.",
                );
            } else {
                adviceList.push(
                    "Trong hôn nhân, tuổi hợp chỉ là điều kiện thuận lợi ban đầu; sự tôn trọng, lắng nghe và chọn năm sinh con hợp mệnh cả hai có sức hóa giải rất mạnh.",
                );
            }
            if (kuaRes.tone === "bad") {
                adviceList.push(
                    `Cung Phi gặp ${duNien.name}: ưu tiên chọn hướng nhà hợp người trụ cột và xoay hướng Bếp (Tọa Hung Hướng Cát) hợp người còn lại tại trang Bát Trạch.`,
                );
            }
            adviceList.push(
                "Có thể chuyển ngay sang tab Chọn Năm Sinh Con phía trên để tìm năm sinh bé giúp trung hòa bản mệnh của cả bố và mẹ.",
            );
        }

        return {
            mode,
            pA: { ...pA, displayName: nameA || "Người 1" },
            pB: { ...pB, displayName: nameB || "Người 2" },
            score: totalScore,
            grade,
            gradeLabel,
            criteria,
            adviceList,
        };
    };

    // ==================== 2. CHỌN NĂM SINH CON HỢP CẢ CHA & MẸ ====================
    const evaluateBabyYear = (fatherYear, motherYear, babyYear) => {
        const dad = getPersonMeta(fatherYear, "male");
        const mom = getPersonMeta(motherYear, "female");
        const baby = getPersonMeta(babyYear, "male");

        const dadEl = evalElements(baby.element, dad.element, `Con (${baby.elementVn})`, `Cha (${dad.elementVn})`, 20);
        const momEl = evalElements(baby.element, mom.element, `Con (${baby.elementVn})`, `Mẹ (${mom.elementVn})`, 20);
        const dadBr = evalBranches(baby, dad, 18);
        const momBr = evalBranches(baby, mom, 18);
        const dadSt = evalStems(baby, dad, 12);
        const momSt = evalStems(baby, mom, 12);

        let score = dadEl.score + momEl.score + dadBr.score + momBr.score + dadSt.score + momSt.score;

        const hasXungDad = hasPair(LUC_XUNG, baby.branchIdx, dad.branchIdx);
        const hasXungMom = hasPair(LUC_XUNG, baby.branchIdx, mom.branchIdx);
        if (hasXungDad || hasXungMom) {
            score = Math.min(score, 58);
        }

        // Điểm cộng đặc biệt nếu bé đóng vai trò hành trung gian hóa giải khi Cha Mẹ khắc mệnh nhau
        let bridgeNote = "";
        const parentsConflict =
            ELEM_OVERCOME[dad.element] === mom.element || ELEM_OVERCOME[mom.element] === dad.element;
        if (
            parentsConflict &&
            ((ELEM_GEN[dad.element] === baby.element && ELEM_GEN[baby.element] === mom.element) ||
                (ELEM_GEN[mom.element] === baby.element && ELEM_GEN[baby.element] === dad.element))
        ) {
            score = Math.min(100, score + 8);
            bridgeNote = `Mệnh ${baby.elementVn} của bé đứng giữa thông quan, hóa giải cực đẹp thế khắc mệnh giữa Cha (${dad.elementVn}) và Mẹ (${mom.elementVn})!`;
        }

        let grade = "neutral";
        let gradeLabel = "Bình hòa";
        if (score >= 80 && !hasXungDad && !hasXungMom) {
            grade = "great";
            gradeLabel = "Đại Cát (Rất nên chọn)";
        } else if (score >= 66 && !hasXungDad && !hasXungMom) {
            grade = "good";
            gradeLabel = "Tốt";
        } else if (score < 54 || hasXungDad || hasXungMom) {
            grade = "bad";
            gradeLabel = "Có xung tuổi";
        }

        return {
            dad,
            mom,
            baby,
            score,
            grade,
            gradeLabel,
            bridgeNote,
            hasXungDad,
            hasXungMom,
            details: [
                { title: `Ngũ Hành Con ↔ Cha (${dad.canChi})`, ...dadEl },
                { title: `Ngũ Hành Con ↔ Mẹ (${mom.canChi})`, ...momEl },
                { title: `Địa Chi Con ↔ Cha (${dad.branch})`, ...dadBr },
                { title: `Địa Chi Con ↔ Mẹ (${mom.branch})`, ...momBr },
                { title: `Thiên Can Con ↔ Cha (${dad.stem})`, ...dadSt },
                { title: `Thiên Can Con ↔ Mẹ (${mom.stem})`, ...momSt },
            ],
        };
    };

    const scanBabyYears = (fatherYear, motherYear, startYear, count = 10) => {
        const list = [];
        for (let i = 0; i < count; i++) {
            list.push(evaluateBabyYear(fatherYear, motherYear, startYear + i));
        }
        return list;
    };

    const getProfileAndFamily = () => {
        try {
            const rawUser = localStorage.getItem(USER_STORAGE_KEY);
            const user = rawUser ? JSON.parse(rawUser) : null;
            const isLoggedIn = Boolean(user && typeof user === "object");

            let selfParsed = null;
            let selfGender = "male";
            if (isLoggedIn) {
                selfGender = user.gender === "female" || user.gender === "nu" ? "female" : "male";
                if (user.birthdate) selfParsed = parseBirthInput(user.birthdate);
            }

            let familyRaw = [];
            if (window.ReminderEngine?.getFamilyList) {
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
                        gender: fm.gender === "female" || fm.gender === "nu" ? "female" : "male",
                        parsed: p,
                    });
                });
            }

            return { isLoggedIn, user, selfParsed, selfGender, family };
        } catch (err) {
            return { isLoggedIn: false, user: null, selfParsed: null, selfGender: "male", family: [] };
        }
    };

    window.XemTuoiEngine = {
        getPersonMeta,
        parseBirthInput,
        evaluatePair,
        evaluateBabyYear,
        scanBabyYears,
        getProfileAndFamily,
    };
})();
