# tuvi-engine.js & tuvi-data.js

## tuvi-engine.js

```js
// assets/js/tuvi-engine.js
// Lõi thuật toán Lập Lá Số Tử Vi ~110 sao chuẩn Nam Phái (Tử Vi Đẩu Số Tân Biên)
// Phụ thuộc: window.LunarEngine (assets/js/lunar-engine.js) & window.TuViData (assets/js/tuvi-data.js)
(() => {
    const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const HOUR_KEYS = ["ty", "suu", "dan", "mao", "thin", "ty_snake", "ngo", "mui", "than", "dau", "tuat", "hoi"];
    const HOUR_RANGES = [
        "23:00 - 01:00",
        "01:00 - 03:00",
        "03:00 - 05:00",
        "05:00 - 07:00",
        "07:00 - 09:00",
        "09:00 - 11:00",
        "11:00 - 13:00",
        "13:00 - 15:00",
        "15:00 - 17:00",
        "17:00 - 19:00",
        "19:00 - 21:00",
        "21:00 - 23:00",
    ];

    const mod12 = (n) => ((n % 12) + 12) % 12;
    const mod10 = (n) => ((n % 10) + 10) % 10;
    const pad2 = (n) => String(n ?? 0).padStart(2, "0");

    // Chuyển key giờ (vd "dau") hoặc số (0..11) về chỉ số Địa Chi 0..11
    const normalizeHourIndex = (hourInput) => {
        if (typeof hourInput === "number" && Number.isFinite(hourInput)) {
            return mod12(Math.floor(hourInput));
        }
        const key = String(hourInput || "")
            .trim()
            .toLowerCase();
        const idx = HOUR_KEYS.indexOf(key);
        if (idx !== -1) return idx;
        const parsed = Number(key);
        return Number.isFinite(parsed) ? mod12(Math.floor(parsed)) : 0;
    };

    // Bảng Ngũ Hành Nạp Âm (60 Hoa Giáp -> hành kim/moc/thuy/hoa/tho)
    const NAP_AM_ELEMENT_BY_PAIR = [
        "kim",
        "hoa",
        "moc",
        "tho",
        "kim",
        "hoa",
        "thuy",
        "tho",
        "kim",
        "moc",
        "thuy",
        "tho",
        "hoa",
        "moc",
        "thuy",
        "kim",
        "hoa",
        "moc",
        "tho",
        "kim",
        "hoa",
        "thuy",
        "tho",
        "kim",
        "moc",
        "thuy",
        "tho",
        "hoa",
        "moc",
        "thuy",
    ];

    const ELEMENT_TO_CUC = { thuy: 2, moc: 3, kim: 4, tho: 5, hoa: 6 };

    const getNapAmElement = (canIdx, chiIdx) => {
        const idx60 = (((6 * canIdx - 5 * chiIdx) % 60) + 60) % 60;
        return NAP_AM_ELEMENT_BY_PAIR[Math.floor(idx60 / 2)] || "tho";
    };

    // Quan hệ sinh khắc Ngũ Hành giữa Mệnh & Cục
    const SHENG_MAP = { moc: "hoa", hoa: "tho", tho: "kim", kim: "thuy", thuy: "moc" };
    const KE_MAP = { moc: "tho", tho: "thuy", thuy: "hoa", hoa: "kim", kim: "moc" };

    const evaluateMenhCucRelation = (menhEl, cucEl) => {
        if (menhEl === cucEl) {
            return {
                code: "ty_hoa",
                label: "Mệnh Cục Tỷ Hòa",
                summary: "Bản mệnh và hoàn cảnh tương đồng, dễ tìm thấy sự ổn định và thuận lợi xây nền tảng.",
            };
        }
        if (SHENG_MAP[cucEl] === menhEl) {
            return {
                code: "cuc_sinh_menh",
                label: "Cục Sinh Mệnh (Rất tốt)",
                summary: "Hoàn cảnh bên ngoài nâng đỡ bản mệnh, dễ gặp thời thế thuận lợi và quý nhân trợ giúp.",
            };
        }
        if (SHENG_MAP[menhEl] === cucEl) {
            return {
                code: "menh_sinh_cuc",
                label: "Mệnh Sinh Cục",
                summary: "Thường bỏ nhiều tâm sức cho công việc và người xung quanh; chịu khó cống hiến sẽ gặt uy tín.",
            };
        }
        if (KE_MAP[menhEl] === cucEl) {
            return {
                code: "menh_khac_cuc",
                label: "Mệnh Khắc Cục",
                summary: "Có bản lĩnh chế ngự hoàn cảnh, thích tự xoay xở vượt khó để khẳng định bản thân.",
            };
        }
        return {
            code: "cuc_khac_menh",
            label: "Cục Khắc Mệnh",
            summary:
                "Thời cuộc hay tạo áp lực và thử thách rèn luyện; cần linh hoạt thích nghi và chọn đúng thời điểm.",
        };
    };

    // ==================== BẢNG TRA CHUẨN NAM PHÁI ====================
    // Mệnh Chủ theo Chi cung Mệnh (0=Tý .. 11=Hợi)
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

    // Thân Chủ theo Chi năm sinh (0=Tý .. 11=Hợi) — Nam Phái chuẩn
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

    // Các bảng theo Can năm sinh (0=Giáp .. 9=Quý)
    const LOC_TON_BY_CAN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    const THIEN_KHOI_BY_CAN = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
    const THIEN_VIET_BY_CAN = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
    const THIEN_QUAN_BY_CAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
    const THIEN_PHUC_BY_CAN = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
    const LUU_HA_BY_CAN = [9, 10, 7, 8, 5, 6, 4, 3, 11, 2];
    const THIEN_TRU_BY_CAN = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];
    const VAN_TINH_BY_CAN = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];

    // Tứ Hóa theo Can năm sinh chuẩn Nam Phái: [Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ]
    const TU_HOA_BY_CAN = [
        ["liem_trinh", "pha_quan", "vu_khuc", "thai_duong"], // Giáp
        ["thien_co", "thien_luong", "tu_vi", "thai_am"], // Ất
        ["thien_dong", "thien_co", "van_xuong", "liem_trinh"], // Bính
        ["thai_am", "thien_dong", "thien_co", "cu_mon"], // Đinh
        ["tham_lang", "thai_am", "huu_bat", "thien_co"], // Mậu
        ["vu_khuc", "tham_lang", "thien_luong", "van_khuc"], // Kỷ
        ["thai_duong", "vu_khuc", "thai_am", "thien_dong"], // Canh (Nhật Vũ Âm Đồng)
        ["cu_mon", "thai_duong", "van_khuc", "van_xuong"], // Tân
        ["thien_luong", "tu_vi", "ta_phu", "vu_khuc"], // Nhâm (Lương Tử Tả Vũ)
        ["pha_quan", "cu_mon", "thai_am", "tham_lang"], // Quý
    ];

    const VONG_BAC_SI = [
        "bac_si",
        "luc_si",
        "thanh_long",
        "tieu_hao",
        "tuong_quan",
        "tau_thu",
        "phi_liem",
        "hy_than",
        "benh_phu",
        "dai_hao",
        "phuc_binh",
        "quan_phu_bs",
    ];

    const VONG_THAI_TUE = [
        "thai_tue",
        "thieu_duong",
        "tang_mon",
        "thieu_am",
        "quan_phu_tt",
        "tu_phu",
        "tue_pha",
        "long_duc",
        "bach_ho",
        "phuc_duc_star",
        "dieu_khach",
        "truc_phu",
    ];

    const VONG_TRUONG_SINH = [
        "truong_sinh",
        "moc_duc",
        "quan_doi",
        "lam_quan",
        "de_vuong",
        "suy",
        "benh_ts",
        "tu_ts",
        "mo_ts",
        "tuyet_ts",
        "thai_ts",
        "duong_ts",
    ];

    // Âm Sát theo tháng Âm lịch (1..12)
    const AM_SAT_BY_MONTH = [2, 0, 10, 8, 6, 4, 2, 0, 10, 8, 6, 4];

    // Triệt Lộ theo Can năm sinh % 5
    const TRIET_BY_CAN5 = [
        [8, 9], // Giáp, Kỷ -> Thân, Dậu
        [6, 7], // Ất, Canh -> Ngọ, Mùi
        [4, 5], // Bính, Tân -> Thìn, Tỵ
        [2, 3], // Đinh, Nhâm -> Dần, Mão
        [0, 1], // Mậu, Quý -> Tý, Sửu
    ];

    // Nhóm Tam Hợp theo Chi (0..11):
    // 0: Thân-Tý-Thìn, 1: Tỵ-Dậu-Sửu, 2: Dần-Ngọ-Tuất, 3: Hợi-Mão-Mùi
    const getTamHopGroup = (chiIdx) => {
        if ([8, 0, 4].includes(chiIdx)) return "than_ty_thin";
        if ([5, 9, 1].includes(chiIdx)) return "ty_dau_suu";
        if ([2, 6, 10].includes(chiIdx)) return "dan_ngo_tuat";
        return "hoi_mao_mui";
    };

    const TAM_HOP_STARS = {
        than_ty_thin: { ma: 2, dao: 9, cai: 4, kiepSat: 5, hoaStart: 2, linhStart: 10, tieuVanStart: 10 },
        ty_dau_suu: { ma: 11, dao: 6, cai: 1, kiepSat: 2, hoaStart: 3, linhStart: 10, tieuVanStart: 7 },
        dan_ngo_tuat: { ma: 8, dao: 3, cai: 10, kiepSat: 11, hoaStart: 1, linhStart: 3, tieuVanStart: 4 },
        hoi_mao_mui: { ma: 5, dao: 0, cai: 7, kiepSat: 8, hoaStart: 9, linhStart: 10, tieuVanStart: 1 },
    };

    // Cô Thần / Quả Tú theo Tam Hội mùa
    const getCoQuaPos = (chiIdx) => {
        if ([11, 0, 1].includes(chiIdx)) return { co: 2, qua: 10 };
        if ([2, 3, 4].includes(chiIdx)) return { co: 5, qua: 1 };
        if ([5, 6, 7].includes(chiIdx)) return { co: 8, qua: 4 };
        return { co: 11, qua: 7 };
    };

    // Phá Toái theo nhóm tứ chính / tứ sinh / tứ mộ
    const getPhaToaiPos = (chiIdx) => {
        if ([0, 3, 6, 9].includes(chiIdx)) return 5; // Tỵ
        if ([2, 5, 8, 11].includes(chiIdx)) return 9; // Dậu
        return 1; // Sửu
    };

    // An vị trí sao Tử Vi theo Ngày Âm (1..30) và Số Cục (2..6)
    const calcTuViPos = (lunarDay, cucNum) => {
        const d = Math.max(1, Math.min(30, Number(lunarDay) || 1));
        const rem = d % cucNum;
        const x = rem === 0 ? 0 : cucNum - rem;
        const q = (d + x) / cucNum;
        const base = mod12(2 + q - 1);
        if (x === 0) return base;
        return x % 2 === 1 ? mod12(base - x) : mod12(base + x);
    };

    // Helper lấy Tam Hợp, Xung Chiếu và Nhị Hợp / Giáp Cung của một vị trí Địa Chi
    const getRelatedPalaces = (chiIdx) => {
        const c = mod12(chiIdx);
        return {
            self: c,
            opposite: mod12(c + 6),
            triads: [mod12(c + 4), mod12(c + 8)],
            tamPhuongTuChinh: [c, mod12(c + 4), mod12(c + 6), mod12(c + 8)],
            neighbors: [mod12(c - 1), mod12(c + 1)],
        };
    };

    // ==================== NHẬN DIỆN CÁCH CỤC KINH ĐIỂN NAM PHÁI ====================
    const detectPatterns = (palaces, menhPos, thanPos, tuanPair, trietPair) => {
        const patterns = [];
        const rel = getRelatedPalaces(menhPos);
        const menhPalace = palaces[menhPos];
        const oppPalace = palaces[rel.opposite];

        const hasInPalace = (pos, starId) => palaces[pos].starIds.has(starId);
        const hasAnyInPalace = (pos, ids) => ids.some((id) => palaces[pos].starIds.has(id));
        const hasInTamPhuong = (starId) => rel.tamPhuongTuChinh.some((p) => palaces[p].starIds.has(starId));
        const countInTamPhuong = (ids) => ids.filter((id) => hasInTamPhuong(id)).length;

        const menhChinhIds = menhPalace.chinhTinh.map((s) => s.id);
        const effectiveChinhIds = menhChinhIds.length > 0 ? menhChinhIds : oppPalace.chinhTinh.map((s) => s.id);

        // 1. Mệnh Vô Chính Diệu
        if (menhChinhIds.length === 0) {
            const hasTuanTriet = tuanPair.includes(menhPos) || trietPair.includes(menhPos);
            patterns.push({
                id: "vo_chinh_dieu",
                name: hasTuanTriet ? "Mệnh Vô Chính Diệu đắc Tuần / Triệt" : "Mệnh Vô Chính Diệu",
                type: hasTuanTriet ? "good" : "neutral",
                desc: hasTuanTriet
                    ? "Mệnh không có chính tinh nhưng được Tuần/Triệt án ngữ làm sáng cung, biến hóa linh hoạt, dễ tạo thành tựu bất ngờ."
                    : "Cung Mệnh mượn chính tinh cung Thiên Di xung chiếu; người linh hoạt, giỏi thích nghi môi trường và hợp đi xa lập nghiệp.",
            });
        }

        // 2. Tử Phủ Vũ Tướng
        if (
            ["tu_vi", "thien_phu", "vu_khuc", "thien_tuong"].some((id) => effectiveChinhIds.includes(id)) &&
            countInTamPhuong(["tu_vi", "thien_phu", "vu_khuc", "thien_tuong"]) >= 3
        ) {
            patterns.push({
                id: "tu_phu_vu_tuong",
                name: "Cách Tử Phủ Vũ Tướng",
                type: "good",
                desc: "Bộ sao quản trị, lãnh đạo và tài lộc vững chắc; thiên hướng ổn định, nắm quyền điều hành và tích lũy bền vững.",
            });
        }

        // 3. Sát Phá Lang
        if (
            ["that_sat", "pha_quan", "tham_lang"].some((id) => effectiveChinhIds.includes(id)) &&
            countInTamPhuong(["that_sat", "pha_quan", "tham_lang"]) === 3
        ) {
            patterns.push({
                id: "sat_pha_lang",
                name: "Cách Sát Phá Tham (Sát Phá Lang)",
                type: "special",
                desc: "Cách cục tiên phong, hành động quyết liệt, thích đột phá và sáng tạo; cuộc đời nhiều bước ngoặt lớn tạo nên bản lĩnh.",
            });
        }

        // 4. Cơ Nguyệt Đồng Lương
        if (
            ["thien_co", "thai_am", "thien_dong", "thien_luong"].some((id) => effectiveChinhIds.includes(id)) &&
            countInTamPhuong(["thien_co", "thai_am", "thien_dong", "thien_luong"]) >= 3
        ) {
            patterns.push({
                id: "co_nguyet_dong_luong",
                name: "Cách Cơ Nguyệt Đồng Lương",
                type: "good",
                desc: "Cách cục trí tuệ, mưu lược và nhân hậu; rất hợp công chức, chuyên gia, cố vấn, giáo dục, công nghệ và quản trị hệ thống.",
            });
        }

        // 5. Cự Nhật
        if (
            (hasInPalace(menhPos, "cu_mon") && hasInPalace(menhPos, "thai_duong")) ||
            (hasInPalace(menhPos, "cu_mon") && hasInPalace(rel.opposite, "thai_duong")) ||
            (hasInPalace(menhPos, "thai_duong") && hasInPalace(rel.opposite, "cu_mon"))
        ) {
            patterns.push({
                id: "cu_nhat",
                name: "Cách Cự Nhật (Ánh Sáng Soi Rõ)",
                type: "good",
                desc: "Thái Dương xua tan ám khí của Cự Môn, giúp ăn nói sắc sảo, có uy tín công chúng, hợp ngoại giao, luật, truyền thông hoặc kinh doanh quốc tế.",
            });
        }

        // 6. Nhật Nguyệt Tịnh Minh / Minh Châu Xuất Hải
        if (hasInPalace(3, "thai_duong") && hasInPalace(11, "thai_am") && menhPos === 7 && menhChinhIds.length === 0) {
            patterns.push({
                id: "minh_chau_xuat_hai",
                name: "Minh Châu Xuất Hải",
                type: "good",
                desc: "Mệnh Vô Chính Diệu tại Mùi được Thái Dương tại Mão và Thái Âm tại Hợi cùng chiếu sáng; thông minh xuất chúng, thanh danh hiển đạt.",
            });
        }

        // 7. Tam Kỳ Gia Hội (Khoa - Quyền - Lộc hội tam phương)
        if (countInTamPhuong(["hoa_loc", "hoa_quyen", "hoa_khoa"]) === 3) {
            patterns.push({
                id: "tam_ky_gia_hoi",
                name: "Tam Kỳ Gia Hội (Khoa – Quyền – Lộc)",
                type: "good",
                desc: "Đủ cả 3 cát hóa hội chiếu về Mệnh: có tài lộc, quyền uy lẫn danh tiếng, gặp hung dễ hóa cát, vận trình rất hanh thông.",
            });
        }

        // 8. Song Lộc Triều Viên (Lộc Tồn + Hóa Lộc hội chiếu)
        if (hasInTamPhuong("loc_ton") && hasInTamPhuong("hoa_loc")) {
            patterns.push({
                id: "song_loc",
                name: "Song Lộc Triều Viên (Lộc Tồn – Hóa Lộc)",
                type: "good",
                desc: "Tài khí cực vượng, dễ có nhiều nguồn thu nhập song song, thuận lợi kinh doanh đầu tư và tích lũy tài sản.",
            });
        }

        // 9. Lộc Mã Giao Trì
        if (hasInTamPhuong("thien_ma") && (hasInTamPhuong("loc_ton") || hasInTamPhuong("hoa_loc"))) {
            patterns.push({
                id: "loc_ma_giao_tri",
                name: "Lộc Mã Giao Trì",
                type: "good",
                desc: "Thiên Mã gặp Lộc hội chiếu: càng năng động, đi xa, mở rộng giao thương hoặc làm dự án đa khu vực càng phát tài.",
            });
        }

        // 10. Tả Hữu / Xương Khúc / Khôi Việt giáp hoặc hội Mệnh
        const lucCatCount = countInTamPhuong([
            "ta_phu",
            "huu_bat",
            "van_xuong",
            "van_khuc",
            "thien_khoi",
            "thien_viet",
        ]);
        if (lucCatCount >= 4) {
            patterns.push({
                id: "quan_than_khanh_hoi",
                name: "Lục Cát Hội Chiếu (Quý Nhân Phù Trợ)",
                type: "good",
                desc: `Tam phương cung Mệnh quy tụ tới ${lucCatCount}/6 Cát Tinh (Tả Hữu, Xương Khúc, Khôi Việt): học hành thuận lợi, dễ có người nâng đỡ và cộng sự đắc lực.`,
            });
        }

        // 11. Hỏa Tham / Linh Tham
        if (
            hasInPalace(menhPos, "tham_lang") &&
            (hasInPalace(menhPos, "hoa_tinh") || hasInPalace(menhPos, "linh_tinh"))
        ) {
            patterns.push({
                id: "hoa_linh_tham",
                name: "Hỏa Tham / Linh Tham Cách",
                type: "special",
                desc: "Tham Lang đồng cung Hỏa/Linh: sức bật cực mạnh, dễ gặp cơ hội bứt phá tài chính bất ngờ nếu biết nắm thời cơ và quản trị kỷ luật.",
            });
        }

        // 12. Phủ Tướng Triều Viên
        if (hasInPalace(rel.triads[0], "thien_phu") && hasInPalace(rel.triads[1], "thien_tuong")) {
            patterns.push({
                id: "phu_tuong_trieu_vien",
                name: "Phủ Tướng Triều Viên",
                type: "good",
                desc: "Thiên Phủ và Thiên Tướng cùng chầu về Mệnh ở thế tam hợp: cốt cách đĩnh đạc, tài chính vững và uy tín xã hội cao.",
            });
        }

        // 13. Mệnh – Thân Đồng Cung
        if (menhPos === thanPos) {
            patterns.push({
                id: "menh_than_dong_cung",
                name: "Mệnh Thân Đồng Cung",
                type: "neutral",
                desc: "Tính cách nhất quán từ tiền vận tới hậu vận, lập trường kiên định, tự quyết định vận mệnh bằng năng lực bản thân.",
            });
        }

        // 14. Lưu ý Lục Sát / Hóa Kỵ hội nhiều
        const satCount = countInTamPhuong([
            "kinh_duong",
            "da_la",
            "hoa_tinh",
            "linh_tinh",
            "dia_khong",
            "dia_kiep",
            "hoa_ky",
        ]);
        if (satCount >= 4) {
            patterns.push({
                id: "sat_tinh_hoi_tu",
                name: "Sát Tinh Hội Tụ Tam Phương",
                type: "caution",
                desc: `Tam phương Mệnh hội ${satCount} sát/kỵ tinh: cuộc đời giàu tính thử thách, rèn ý chí mạnh; nên ưu tiên quản trị rủi ro, tránh nóng vội và giữ chữ tín.`,
            });
        }

        // 15. Tuần hoặc Triệt đóng Mệnh (khi có chính tinh)
        if (menhChinhIds.length > 0 && (tuanPair.includes(menhPos) || trietPair.includes(menhPos))) {
            const tags = [];
            if (tuanPair.includes(menhPos)) tags.push("Tuần");
            if (trietPair.includes(menhPos)) tags.push("Triệt");
            patterns.push({
                id: "tuan_triet_menh",
                name: `${tags.join(" – ")} Án Ngữ Cung Mệnh`,
                type: "caution",
                desc: "Tiền vận thường phải tự lực vượt qua nhiều rào cản ban đầu; càng kiên trì tích lũy kinh nghiệm thì trung niên về sau càng vững vàng.",
            });
        }

        return patterns;
    };

    // ==================== CHẤM ĐIỂM NĂNG LƯỢNG TỪNG CUNG (0..100) ====================
    const scorePalace = (palace, data) => {
        let score = 64;
        palace.chinhTinh.forEach((s) => {
            const bInfo = data.BRIGHTNESS_LABELS[s.brightness];
            if (bInfo) score += bInfo.score;
            else score += 4;
        });

        palace.catTinh.forEach((s) => {
            if (["hoa_loc", "hoa_quyen", "hoa_khoa", "loc_ton"].includes(s.id)) score += 6;
            else if (
                ["ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet", "thien_ma"].includes(s.id)
            )
                score += 4;
            else score += 1.5;
        });

        palace.satTinh.forEach((s) => {
            if (["dia_khong", "dia_kiep", "hoa_ky"].includes(s.id)) score -= s.brightness === "D" ? 3 : 6;
            else if (["kinh_duong", "da_la", "hoa_tinh", "linh_tinh"].includes(s.id))
                score -= s.brightness === "M" || s.brightness === "D" ? 2 : 5;
            else score -= 1.5;
        });

        if (palace.chinhTinh.length === 0) score -= 4;
        if (palace.hasTuan || palace.hasTriet) {
            score += palace.chinhTinh.length === 0 ? 5 : -3;
        }

        const clamped = Math.max(25, Math.min(98, Math.round(score)));
        const rating =
            clamped >= 80 ? "Rất vượng" : clamped >= 68 ? "Khá tốt" : clamped >= 54 ? "Trung bình" : "Nhiều thử thách";
        return { score: clamped, rating };
    };

    // ==================== HÀM CHÍNH: LẬP TRỌN BỘ LÁ SỐ TỬ VI 110 SAO ====================
    const buildChart = (options = {}) => {
        const data = window.TuViData;
        const lunarEngine = window.LunarEngine;
        if (!data || !lunarEngine) {
            console.error("[TuViEngine] Cần nạp lunar-engine.js và tuvi-data.js trước tuvi-engine.js");
            return null;
        }

        const now = new Date();
        const gender = options.gender === "female" ? "female" : "male";
        const name = String(options.name || "Đương số").trim() || "Đương số";
        const calendarMode = options.calendarMode === "lunar" ? "lunar" : "solar";
        const leapRule = options.leapRule === "same" ? "same" : "split15";
        const hourChiIdx = normalizeHourIndex(options.hourChiIdx ?? options.hourKey ?? 0);
        const viewYear = Math.max(1900, Math.min(2100, Number(options.viewYear) || now.getFullYear()));

        let sDay = Number(options.day) || 13;
        let sMonth = Number(options.month) || 1;
        let sYear = Number(options.year) || 1987;
        let lunarDay, lunarMonth, lunarYear, lunarLeap;

        if (calendarMode === "lunar") {
            lunarDay = Math.max(1, Math.min(30, sDay));
            lunarMonth = Math.max(1, Math.min(12, sMonth));
            lunarYear = Math.max(1900, Math.min(2100, sYear));
            lunarLeap = options.isLeap ? 1 : 0;
            let conv = lunarEngine.convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap);
            if (!conv || !conv.sDay) {
                lunarLeap = 0;
                conv = lunarEngine.convertLunar2Solar(lunarDay, lunarMonth, lunarYear, 0);
            }
            sDay = conv?.sDay || 1;
            sMonth = conv?.sMonth || 1;
            sYear = conv?.sYear || lunarYear;
        } else {
            const conv = lunarEngine.convertSolar2Lunar(sDay, sMonth, sYear);
            lunarDay = conv.lunarDay;
            lunarMonth = conv.lunarMonth;
            lunarYear = conv.lunarYear;
            lunarLeap = conv.lunarLeap ? 1 : 0;
        }

        // Quy tắc tháng nhuận Nam Phái: mùng 1..15 giữ tháng đó, từ 16 trở đi tính sang tháng sau
        const calcLunarMonth =
            lunarLeap && leapRule === "split15" && lunarDay > 15 ? (lunarMonth % 12) + 1 : lunarMonth;

        const fullDayInfo = lunarEngine.getFullDayInfo(sDay, sMonth, sYear, hourChiIdx * 2);
        const yearCanIdx = mod10(lunarYear + 6);
        const yearChiIdx = mod12(lunarYear + 8);
        const isYangYear = yearCanIdx % 2 === 0;
        const isClockwise = (isYangYear && gender === "male") || (!isYangYear && gender === "female");
        const dir = isClockwise ? 1 : -1;

        const yinYangGender = `${isYangYear ? "Dương" : "Âm"} ${gender === "male" ? "Nam" : "Nữ"}`;

        // 1. An Cung Mệnh & Cung Thân
        const menhPos = mod12(2 + (calcLunarMonth - 1) - hourChiIdx);
        const thanPos = mod12(2 + (calcLunarMonth - 1) + hourChiIdx);

        // 2. Ngũ Hổ Độn -> Can của 12 cung & Số Cục
        const danCanIdx = mod10((yearCanIdx % 5) * 2 + 2);
        const palaceCans = Array.from({ length: 12 }, (_, chiIdx) => mod10(danCanIdx + mod12(chiIdx - 2)));

        const menhCanIdx = palaceCans[menhPos];
        const cucElement = getNapAmElement(menhCanIdx, menhPos);
        const cucNum = ELEMENT_TO_CUC[cucElement] || 2;
        const cucInfo = data.CUC_META[cucNum];

        const menhNapAmElement = getNapAmElement(yearCanIdx, yearChiIdx);
        const menhCucRelation = evaluateMenhCucRelation(menhNapAmElement, cucElement);

        const amDuongThuan = isYangYear === (menhPos % 2 === 0);
        const amDuongLabel = amDuongThuan ? "Âm Dương Thuận Lý" : "Âm Dương Nghịch Lý";

        // 3. Tuần & Triệt
        const tuanDiff = mod12(yearChiIdx - yearCanIdx);
        const tuanPair = [mod12(tuanDiff - 2), mod12(tuanDiff - 1)];
        const trietPair = TRIET_BY_CAN5[yearCanIdx % 5];

        // 4. Khởi tạo mảng 12 Cung theo Địa Chi (0=Tý .. 11=Hợi)
        const palaces = Array.from({ length: 12 }, (_, chiIdx) => {
            const palaceOffset = mod12(chiIdx - menhPos);
            const meta = data.PALACES_META[palaceOffset];
            const canIdx = palaceCans[chiIdx];
            return {
                chiIdx,
                chiName: DIA_CHI[chiIdx],
                canIdx,
                canName: THIEN_CAN[canIdx],
                canChi: `${THIEN_CAN[canIdx]} ${DIA_CHI[chiIdx]}`,
                palaceOffset,
                key: meta.key,
                name: meta.name,
                shortName: meta.shortName,
                role: meta.role,
                isMenh: chiIdx === menhPos,
                isThan: chiIdx === thanPos,
                hasTuan: tuanPair.includes(chiIdx),
                hasTriet: trietPair.includes(chiIdx),
                daiVanStart: 0,
                daiVanEnd: 0,
                tieuVanChi: "",
                luuNguyet: 0,
                chinhTinh: [],
                catTinh: [],
                satTinh: [],
                trungTinh: [],
                truongSinh: null,
                luuNien: [],
                allStars: [],
                starIds: new Set(),
                score: 0,
                rating: "",
            };
        });

        const starPositions = {};

        const placeStar = (starId, chiIdx, extra = {}) => {
            const pos = mod12(chiIdx);
            const def = data.STARS[starId];
            if (!def) return;

            const brightnessArr = data.STAR_BRIGHTNESS[starId];
            const brightness = brightnessArr ? brightnessArr[pos] || "" : "";
            const brightnessLabel = brightness ? data.BRIGHTNESS_LABELS[brightness]?.code || brightness : "";

            const item = {
                id: def.id,
                name: def.name,
                element: def.element,
                category: def.category,
                group: def.group,
                brightness,
                brightnessLabel,
                ...extra,
            };

            const p = palaces[pos];
            p.starIds.add(starId);
            p.allStars.push(item);

            if (def.category === "chinh") p.chinhTinh.push(item);
            else if (def.category === "cat") p.catTinh.push(item);
            else if (def.category === "sat") p.satTinh.push(item);
            else if (def.category === "truongsinh") p.truongSinh = item;
            else if (def.category === "luu") p.luuNien.push(item);
            else p.trungTinh.push(item);

            starPositions[starId] = pos;
        };

        // ==================== AN 14 CHÍNH TINH ====================
        const tuViPos = calcTuViPos(lunarDay, cucNum);
        const thienPhuPos = mod12(4 - tuViPos);

        // Vòng Tử Vi (6 sao - nghịch)
        placeStar("tu_vi", tuViPos);
        placeStar("thien_co", tuViPos - 1);
        placeStar("thai_duong", tuViPos - 3);
        placeStar("vu_khuc", tuViPos - 4);
        placeStar("thien_dong", tuViPos - 5);
        placeStar("liem_trinh", tuViPos - 8);

        // Vòng Thiên Phủ (8 sao - thuận)
        placeStar("thien_phu", thienPhuPos);
        placeStar("thai_am", thienPhuPos + 1);
        placeStar("tham_lang", thienPhuPos + 2);
        placeStar("cu_mon", thienPhuPos + 3);
        placeStar("thien_tuong", thienPhuPos + 4);
        placeStar("thien_luong", thienPhuPos + 5);
        placeStar("that_sat", thienPhuPos + 6);
        placeStar("pha_quan", thienPhuPos + 10);

        // ==================== AN SAO THEO THÁNG SINH (8 sao) ====================
        const taPhuPos = mod12(4 + calcLunarMonth - 1);
        const huuBatPos = mod12(10 - (calcLunarMonth - 1));
        const thienRieuPos = mod12(1 + calcLunarMonth - 1);

        placeStar("ta_phu", taPhuPos);
        placeStar("huu_bat", huuBatPos);
        placeStar("thien_hinh", 9 + calcLunarMonth - 1);
        placeStar("thien_rieu", thienRieuPos);
        placeStar("thien_y", thienRieuPos);
        placeStar("thien_giai", 8 + calcLunarMonth - 1);
        placeStar("dia_giai", 7 + calcLunarMonth - 1);
        placeStar("am_sat", AM_SAT_BY_MONTH[calcLunarMonth - 1]);

        // ==================== AN SAO THEO GIỜ SINH (8 sao) ====================
        const vanXuongPos = mod12(10 - hourChiIdx);
        const vanKhucPos = mod12(4 + hourChiIdx);
        const thGroup = TAM_HOP_STARS[getTamHopGroup(yearChiIdx)];

        placeStar("van_xuong", vanXuongPos);
        placeStar("van_khuc", vanKhucPos);
        placeStar("dia_kiep", 11 + hourChiIdx);
        placeStar("dia_khong", 11 - hourChiIdx);
        placeStar("thai_phu", 6 + hourChiIdx);
        placeStar("phong_cao", 2 + hourChiIdx);
        placeStar("hoa_tinh", thGroup.hoaStart + hourChiIdx);
        placeStar("linh_tinh", thGroup.linhStart + hourChiIdx);

        // ==================== AN SAO THEO NGÀY SINH (4 sao) ====================
        placeStar("tam_thai", taPhuPos + lunarDay - 1);
        placeStar("bat_toa", huuBatPos - (lunarDay - 1));
        placeStar("an_quang", vanXuongPos + lunarDay - 2);
        placeStar("thien_quy", vanKhucPos - (lunarDay - 2));

        // ==================== AN VÒNG LỘC TỒN & BÁC SĨ + CAN NĂM SINH (24 sao) ====================
        const locTonPos = LOC_TON_BY_CAN[yearCanIdx];
        placeStar("loc_ton", locTonPos);
        placeStar("kinh_duong", locTonPos + 1);
        placeStar("da_la", locTonPos - 1);

        VONG_BAC_SI.forEach((starId, step) => {
            placeStar(starId, locTonPos + step * dir);
        });

        placeStar("thien_khoi", THIEN_KHOI_BY_CAN[yearCanIdx]);
        placeStar("thien_viet", THIEN_VIET_BY_CAN[yearCanIdx]);
        placeStar("thien_quan", THIEN_QUAN_BY_CAN[yearCanIdx]);
        placeStar("thien_phuc", THIEN_PHUC_BY_CAN[yearCanIdx]);
        placeStar("luu_ha", LUU_HA_BY_CAN[yearCanIdx]);
        placeStar("thien_tru", THIEN_TRU_BY_CAN[yearCanIdx]);
        placeStar("quoc_an", locTonPos + 8);
        placeStar("duong_phu", locTonPos - 7);
        placeStar("van_tinh", VAN_TINH_BY_CAN[yearCanIdx]);

        // ==================== AN TỨ HÓA (4 sao — đặt sau khi đã an Chính Tinh, Tả Hữu, Xương Khúc) ====================
        const tuHoaTargets = TU_HOA_BY_CAN[yearCanIdx];
        const tuHoaIds = ["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"];
        const tuHoaSummary = [];
        tuHoaIds.forEach((hoaId, idx) => {
            const targetStarId = tuHoaTargets[idx];
            const targetPos = starPositions[targetStarId];
            if (targetPos !== undefined) {
                placeStar(hoaId, targetPos, { attachedTo: targetStarId });
                tuHoaSummary.push({
                    hoaId,
                    hoaName: data.STARS[hoaId].name,
                    starId: targetStarId,
                    starName: data.STARS[targetStarId]?.name || targetStarId,
                    chiIdx: targetPos,
                    palaceName: palaces[targetPos].name,
                });
            }
        });

        // ==================== AN VÒNG THÁI TUẾ & SAO THEO CHI NĂM SINH + CỐ ĐỊNH (36 sao) ====================
        VONG_THAI_TUE.forEach((starId, step) => {
            placeStar(starId, yearChiIdx + step);
        });

        const coQua = getCoQuaPos(yearChiIdx);
        const hongLoanPos = mod12(3 - yearChiIdx);
        const phuongCacPos = mod12(10 - yearChiIdx);

        placeStar("long_tri", 4 + yearChiIdx);
        placeStar("phuong_cac", phuongCacPos);
        placeStar("giai_than", phuongCacPos);
        placeStar("thien_khoc", 6 - yearChiIdx);
        placeStar("thien_hu", 6 + yearChiIdx);
        placeStar("thien_duc", 9 + yearChiIdx);
        placeStar("nguyet_duc", 5 + yearChiIdx);
        placeStar("hong_loan", hongLoanPos);
        placeStar("thien_hy", hongLoanPos + 6);
        placeStar("thien_ma", thGroup.ma);
        placeStar("dao_hoa", thGroup.dao);
        placeStar("hoa_cai", thGroup.cai);
        placeStar("kiep_sat", thGroup.kiepSat);
        placeStar("co_than", coQua.co);
        placeStar("qua_tu", coQua.qua);
        placeStar("pha_toai", getPhaToaiPos(yearChiIdx));
        placeStar("thien_khong", yearChiIdx + 1);
        placeStar("thien_tai", menhPos + yearChiIdx);
        placeStar("thien_tho", thanPos + yearChiIdx);
        placeStar("dau_quan", yearChiIdx - (calcLunarMonth - 1) + hourChiIdx);
        placeStar("thien_thuong", menhPos + 5); // Nô Bộc
        placeStar("thien_su", menhPos + 7); // Tật Ách
        placeStar("thien_la", 4); // Thìn
        placeStar("dia_vong", 10); // Tuất

        // ==================== AN VÒNG TRƯỜNG SINH (12 sao) ====================
        VONG_TRUONG_SINH.forEach((starId, step) => {
            placeStar(starId, cucInfo.startTruongSinh + step * dir);
        });

        // ==================== ĐẠI VẬN (12 ĐẠI HẠN 10 NĂM) & TIỂU VẬN / NGUYỆT HẠN ====================
        const tuoiMu = Math.max(1, viewYear - lunarYear + 1);
        const viewCanIdx = mod10(viewYear + 6);
        const viewChiIdx = mod12(viewYear + 8);
        let activeDaiVanChi = menhPos;

        for (let step = 0; step < 12; step++) {
            const pIdx = mod12(menhPos + step * dir);
            const startAge = cucNum + step * 10;
            const endAge = startAge + 9;
            palaces[pIdx].daiVanStart = startAge;
            palaces[pIdx].daiVanEnd = endAge;
            if (tuoiMu >= startAge && tuoiMu <= endAge) {
                activeDaiVanChi = pIdx;
            }
        }

        // Tiểu Vận: Nam đi thuận (+1), Nữ đi nghịch (-1) từ cung khởi theo Tam Hợp tuổi
        const tieuVanDir = gender === "male" ? 1 : -1;
        let activeTieuVanChi = thGroup.tieuVanStart;
        for (let step = 0; step < 12; step++) {
            const pIdx = mod12(thGroup.tieuVanStart + step * tieuVanDir);
            const chiForStep = mod12(yearChiIdx + step);
            palaces[pIdx].tieuVanChi = DIA_CHI[chiForStep];
            if (chiForStep === viewChiIdx) {
                activeTieuVanChi = pIdx;
            }
        }

        // Lưu Nguyệt (Tháng 1..12 trong năm xem hạn)
        const month1Pos = mod12(activeTieuVanChi - (calcLunarMonth - 1) + hourChiIdx);
        for (let m = 0; m < 12; m++) {
            palaces[mod12(month1Pos + m)].luuNguyet = m + 1;
        }

        // ==================== AN 9 SAO LƯU NIÊN THEO NĂM XEM HẠN ====================
        const viewTamHop = TAM_HOP_STARS[getTamHopGroup(viewChiIdx)];
        const luuLocPos = LOC_TON_BY_CAN[viewCanIdx];

        placeStar("luu_thai_tue", viewChiIdx);
        placeStar("luu_tang_mon", viewChiIdx + 2);
        placeStar("luu_bach_ho", viewChiIdx + 8);
        placeStar("luu_thien_khoc", 6 - viewChiIdx);
        placeStar("luu_thien_hu", 6 + viewChiIdx);
        placeStar("luu_thien_ma", viewTamHop.ma);
        placeStar("luu_loc_ton", luuLocPos);
        placeStar("luu_kinh_duong", luuLocPos + 1);
        placeStar("luu_da_la", luuLocPos - 1);

        // ==================== CHẤM ĐIỂM, CÁCH CỤC & LUẬN GIẢI TỔNG QUAN ====================
        palaces.forEach((p) => {
            const res = scorePalace(p, data);
            p.score = res.score;
            p.rating = res.rating;
        });

        const patterns = detectPatterns(palaces, menhPos, thanPos, tuanPair, trietPair);
        const thanPalace = palaces[thanPos];
        const menhPalace = palaces[menhPos];
        const oppMenhPalace = palaces[mod12(menhPos + 6)];

        const natalStarCount = palaces.reduce(
            (sum, p) =>
                sum +
                p.chinhTinh.length +
                p.catTinh.length +
                p.satTinh.length +
                p.trungTinh.length +
                (p.truongSinh ? 1 : 0),
            0,
        );

        const mainStarDesc = menhPalace.chinhTinh.length
            ? menhPalace.chinhTinh
                  .map((s) => `${s.name}${s.brightnessLabel ? ` (${s.brightnessLabel})` : ""}`)
                  .join(" – ")
            : `Vô Chính Diệu (mượn ${oppMenhPalace.chinhTinh.map((s) => s.name).join(" – ")} xung chiếu)`;

        const overviewTtsText = [
            `Lá số Tử Vi Nam Phái của ${name}, ${yinYangGender}, tuổi ${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}, bản mệnh ${fullDayInfo.yearNapAm}, ${cucInfo.name}.`,
            `${amDuongLabel}, ${menhCucRelation.label}.`,
            `Cung Mệnh an tại ${menhPalace.canChi}, chính tinh ${mainStarDesc}.`,
            data.THAN_CU_NOTES[thanPalace.key] || "",
            patterns.length ? `Cách cục nổi bật: ${patterns.map((p) => p.name).join(", ")}.` : "",
            `Năm xem hạn ${viewYear} (${THIEN_CAN[viewCanIdx]} ${DIA_CHI[viewChiIdx]}, ${tuoiMu} tuổi âm): Đại Vận đang ở cung ${palaces[activeDaiVanChi].name}, Tiểu Vận tại cung ${palaces[activeTieuVanChi].name}.`,
        ]
            .filter(Boolean)
            .join(" ");

        return {
            meta: {
                name,
                gender,
                genderLabel: gender === "male" ? "Nam" : "Nữ",
                yinYangGender,
                isClockwise,
                solar: {
                    day: sDay,
                    month: sMonth,
                    year: sYear,
                    formatted: `${pad2(sDay)}/${pad2(sMonth)}/${sYear}`,
                },
                lunar: {
                    day: lunarDay,
                    month: lunarMonth,
                    calcMonth: calcLunarMonth,
                    year: lunarYear,
                    leap: Boolean(lunarLeap),
                    formatted: `${pad2(lunarDay)}/${pad2(lunarMonth)}/${lunarYear}${lunarLeap ? " (Nhuận)" : ""}`,
                },
                hour: {
                    chiIdx: hourChiIdx,
                    key: HOUR_KEYS[hourChiIdx],
                    name: `Giờ ${DIA_CHI[hourChiIdx]}`,
                    range: HOUR_RANGES[hourChiIdx],
                    canChi: fullDayInfo.hours12?.[hourChiIdx]?.canchi || DIA_CHI[hourChiIdx],
                },
                yearCanChi: `${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}`,
                monthCanChi: fullDayInfo.monthCanChi,
                dayCanChi: fullDayInfo.dayCanChi,
                napAm: fullDayInfo.yearNapAm,
                napAmElement: menhNapAmElement,
                cuc: cucInfo,
                amDuongThuan,
                amDuongLabel,
                menhCucRelation,
                menhPos,
                thanPos,
                menhChi: DIA_CHI[menhPos],
                thanChi: DIA_CHI[thanPos],
                thanCuPalace: thanPalace.name,
                thanCuNote: data.THAN_CU_NOTES[thanPalace.key] || "",
                menhChu: MENH_CHU_BY_CHI[menhPos],
                thanChu: THAN_CHU_BY_CHI[yearChiIdx],
                tuanPair,
                trietPair,
                tuanLabel: `${DIA_CHI[tuanPair[0]]} – ${DIA_CHI[tuanPair[1]]}`,
                trietLabel: `${DIA_CHI[trietPair[0]]} – ${DIA_CHI[trietPair[1]]}`,
                viewYear,
                viewYearCanChi: `${THIEN_CAN[viewCanIdx]} ${DIA_CHI[viewChiIdx]}`,
                tuoiMu,
                activeDaiVanChi,
                activeTieuVanChi,
                natalStarCount,
                luuNienStarCount: 9,
            },
            tuHoa: tuHoaSummary,
            patterns,
            palaces,
            starPositions,
            overviewTtsText,
        };
    };

    window.TuViEngine = {
        THIEN_CAN,
        DIA_CHI,
        HOUR_KEYS,
        HOUR_RANGES,
        normalizeHourIndex,
        getRelatedPalaces,
        buildChart,
    };
})();
```

## tuvi-data.js

```js
// assets/js/tuvi-data.js
// Kho dữ liệu chuẩn Nam Phái (Tử Vi Đẩu Số Tân Biên):
// - 14 Chính Tinh + 96 Phụ Tinh (= 110 sao bản mệnh) + 9 sao Lưu Niên + Tuần / Triệt
// - Bảng độ sáng Miếu (M) / Vượng (V) / Đắc (Đ) / Bình (B) / Hãm (H) theo 12 cung Địa Chi (0=Tý .. 11=Hợi)
// - Từ điển 12 Cung chức năng, 5 Cục, 20 Cách Cục kinh điển (sẵn sàng cho Modal chi tiết & TTSReader)
(() => {
    const BRIGHTNESS_LABELS = {
        M: { code: "M", name: "Miếu Địa", level: "high", score: 12 },
        V: { code: "V", name: "Vượng Địa", level: "high", score: 8 },
        D: { code: "Đ", name: "Đắc Địa", level: "mid", score: 4 },
        B: { code: "B", name: "Bình Hòa", level: "neutral", score: 0 },
        H: { code: "H", name: "Hãm Địa", level: "low", score: -9 },
    };

    const ELEMENT_META = {
        kim: { key: "kim", name: "Kim", label: "Hành Kim", cssClass: "is-kim" },
        moc: { key: "moc", name: "Mộc", label: "Hành Mộc", cssClass: "is-moc" },
        thuy: { key: "thuy", name: "Thủy", label: "Hành Thủy", cssClass: "is-thuy" },
        hoa: { key: "hoa", name: "Hỏa", label: "Hành Hỏa", cssClass: "is-hoa" },
        tho: { key: "tho", name: "Thổ", label: "Hành Thổ", cssClass: "is-tho" },
    };

    const CUC_META = {
        2: { num: 2, name: "Thủy Nhị Cục", element: "thuy", startTruongSinh: 8 },
        3: { num: 3, name: "Mộc Tam Cục", element: "moc", startTruongSinh: 11 },
        4: { num: 4, name: "Kim Tứ Cục", element: "kim", startTruongSinh: 5 },
        5: { num: 5, name: "Thổ Ngũ Cục", element: "tho", startTruongSinh: 8 },
        6: { num: 6, name: "Hỏa Lục Cục", element: "hoa", startTruongSinh: 2 },
    };

    // Thứ tự 12 Cung chức năng (đi thuận từ cung Mệnh theo chiều Địa Chi: 0=Mệnh, 1=Phụ Mẫu, ... 11=Huynh Đệ)
    const PALACES_META = [
        {
            key: "menh",
            name: "Mệnh",
            shortName: "MỆNH",
            role: "Gốc rễ tính cách, khí chất, năng lực bẩm sinh và xu hướng vận mệnh suốt đời.",
        },
        {
            key: "phu_mau",
            name: "Phụ Mẫu",
            shortName: "PHỤ MẪU",
            role: "Duyên phận cha mẹ, phúc ấm gia đình, cấp trên và người nâng đỡ thế hệ trước.",
        },
        {
            key: "phuc_duc",
            name: "Phúc Đức",
            shortName: "PHÚC ĐỨC",
            role: "Đời sống tinh thần, âm phần dòng họ, hậu vận và khả năng hưởng thụ bình an.",
        },
        {
            key: "dien_trach",
            name: "Điền Trạch",
            shortName: "ĐIỀN TRẠCH",
            role: "Nhà cửa, đất đai, tài sản tích lũy lâu dài và sự yên ấm chốn cư ngụ.",
        },
        {
            key: "quan_loc",
            name: "Quan Lộc",
            shortName: "QUAN LỘC",
            role: "Sự nghiệp, công danh, định hướng nghề nghiệp, vị thế và khả năng thăng tiến.",
        },
        {
            key: "no_boc",
            name: "Nô Bộc",
            shortName: "NÔ BỘC",
            role: "Bạn bè, đồng nghiệp, cộng sự, khách hàng và mức độ đắc lực của nhân sự dưới quyền.",
        },
        {
            key: "thien_di",
            name: "Thiên Di",
            shortName: "THIÊN DI",
            role: "Hoạt động bên ngoài, xuất ngoại, giao tiếp xã hội và cơ hội khi lập nghiệp phương xa.",
        },
        {
            key: "tat_ach",
            name: "Tật Ách",
            shortName: "TẬT ÁCH",
            role: "Thể trạng sức khỏe, điểm yếu cơ thể cần phòng ngừa và khả năng vượt qua tai ách.",
        },
        {
            key: "tai_bach",
            name: "Tài Bạch",
            shortName: "TÀI BẠCH",
            role: "Dòng tiền, năng lực kiếm tiền, quản lý tài chính và mức độ tụ tán của tài lộc.",
        },
        {
            key: "tu_tuc",
            name: "Tử Tức",
            shortName: "TỬ TỨC",
            role: "Đường con cái, duyên phận với thế hệ kế thừa, học trò hoặc dự án tâm huyết.",
        },
        {
            key: "phu_the",
            name: "Phu Thê",
            shortName: "PHU THÊ",
            role: "Tình duyên, hôn nhân, tiêu chuẩn bạn đời và sự hòa hợp đời sống vợ chồng.",
        },
        {
            key: "huynh_de",
            name: "Huynh Đệ",
            shortName: "HUYNH ĐỆ",
            role: "Anh chị em ruột thịt, bạn thân chí cốt và dòng tiền mặt lưu động gần gũi.",
        },
    ];

    const THAN_CU_NOTES = {
        menh: "Thân cư Mệnh: Người có chủ kiến rõ rệt, tự lực vươn lên, hậu vận gắn liền với bản lĩnh tự thân.",
        phuc_duc: "Thân cư Phúc Đức: Trọng đời sống tinh thần và gia đạo, hậu vận càng tu tâm tích đức càng an nhàn.",
        quan_loc:
            "Thân cư Quan Lộc: Đặt trọng tâm vào sự nghiệp và danh tiếng, trung niên về sau càng hăng say cống hiến.",
        thien_di: "Thân cư Thiên Di: Hợp đi xa, dịch chuyển, mở rộng quan hệ xã hội; ra ngoài dễ gặp đất dụng võ.",
        tai_bach: "Thân cư Tài Bạch: Có đầu óc kinh tế thực tế, coi trọng giá trị tài chính và sự độc lập về tiền bạc.",
        phu_the:
            "Thân cư Phu Thê: Đặt nặng tình cảm gia đình, cuộc sống và sự nghiệp chịu ảnh hưởng lớn từ người bạn đời.",
    };

    // Bảng độ sáng theo 12 cung Địa Chi [Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi]
    // Ký hiệu: M=Miếu, V=Vượng, D=Đắc, B=Bình, H=Hãm
    const STAR_BRIGHTNESS = {
        // 14 Chính Tinh
        tu_vi: ["B", "D", "M", "V", "D", "V", "M", "D", "V", "B", "D", "V"],
        thien_co: ["M", "H", "V", "V", "M", "B", "M", "H", "V", "V", "M", "B"],
        thai_duong: ["H", "H", "V", "M", "V", "V", "M", "D", "B", "H", "H", "H"],
        vu_khuc: ["V", "M", "D", "H", "M", "B", "V", "M", "D", "H", "M", "B"],
        thien_dong: ["V", "H", "M", "D", "B", "M", "H", "H", "V", "B", "B", "M"],
        liem_trinh: ["V", "D", "M", "H", "V", "H", "V", "D", "M", "H", "V", "H"],
        thien_phu: ["M", "M", "M", "B", "V", "D", "V", "M", "D", "B", "M", "D"],
        thai_am: ["M", "M", "H", "H", "H", "H", "H", "D", "V", "M", "M", "M"],
        tham_lang: ["V", "M", "D", "H", "M", "H", "V", "M", "D", "H", "M", "H"],
        cu_mon: ["V", "H", "M", "M", "H", "H", "V", "H", "M", "M", "H", "D"],
        thien_tuong: ["M", "D", "M", "H", "V", "D", "M", "D", "M", "H", "V", "D"],
        thien_luong: ["M", "V", "M", "V", "M", "H", "M", "V", "D", "H", "M", "H"],
        that_sat: ["V", "D", "M", "H", "V", "B", "V", "D", "M", "H", "V", "B"],
        pha_quan: ["M", "V", "H", "H", "V", "H", "M", "V", "H", "H", "V", "H"],

        // Lục Sát & Phụ Tinh quan trọng có Miếu/Đắc/Hãm chuẩn Nam Phái
        kinh_duong: ["H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D", "H"],
        da_la: ["H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D", "H"],
        hoa_tinh: ["H", "D", "M", "D", "H", "D", "M", "H", "H", "H", "D", "H"],
        linh_tinh: ["H", "H", "M", "D", "D", "D", "M", "H", "H", "H", "D", "H"],
        dia_khong: ["H", "H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D"],
        dia_kiep: ["H", "H", "D", "H", "H", "D", "H", "H", "D", "H", "H", "D"],
        van_xuong: ["D", "M", "H", "D", "D", "M", "H", "D", "D", "M", "H", "D"],
        van_khuc: ["D", "M", "H", "D", "D", "M", "H", "D", "D", "M", "H", "D"],
        thien_ma: ["", "", "V", "", "", "V", "", "", "V", "", "", "V"],
        thien_hinh: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        thien_rieu: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        thien_khoc: ["D", "D", "H", "D", "H", "H", "D", "D", "H", "D", "H", "H"],
        thien_hu: ["D", "D", "H", "D", "H", "H", "D", "D", "H", "D", "H", "H"],
        dai_hao: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        tieu_hao: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        tang_mon: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
        bach_ho: ["H", "H", "D", "D", "H", "H", "H", "H", "D", "D", "H", "H"],
    };

    // Từ điển trọn bộ 110 sao bản mệnh + 9 sao Lưu Niên + Tuần / Triệt
    // Định dạng: id: [name, element, category, group, shortDesc, fullDesc]
    // category: "chinh" | "cat" | "sat" | "trung" | "truongsinh" | "luu"
    const RAW_STARS = {
        // === 1. 14 CHÍNH TINH ===
        tu_vi: [
            "Tử Vi",
            "tho",
            "chinh",
            "Chính Tinh",
            "Đế tinh chủ quyền uy, lãnh đạo và che chở giải ách",
            "Sao đứng đầu Bắc Đẩu, tượng trưng cho bậc quân vương, khí chất đĩnh đạc, có tầm nhìn bao quát và năng lực điều phối. Đắc Tả Hữu, Khôi Việt, Xương Khúc thì quyền uy hiển hách; cô quân thiếu phụ tá dễ thành tự phụ.",
        ],
        thien_co: [
            "Thiên Cơ",
            "moc",
            "chinh",
            "Chính Tinh",
            "Thiện tinh chủ trí tuệ, mưu lược, linh hoạt và cơ biến",
            "Chủ về đầu óc phân tích, chiến lược, sáng tạo và khả năng thích ứng cao. Thích hợp vai trò cố vấn, kỹ thuật, công nghệ, hoạch định; hãm địa dễ suy nghĩ nhiều, thiếu kiên định.",
        ],
        thai_duong: [
            "Thái Dương",
            "hoa",
            "chinh",
            "Chính Tinh",
            "Quý tinh chủ quang minh, danh vọng, bác ái và cha/chồng",
            "Tượng trưng cho Mặt Trời tỏa sáng, nhiệt thành, thẳng thắn, trọng công danh và chữ tín. Cư Dần–Ngọ rực rỡ dễ thành danh lớn; cư Tuất–Sửu tối ánh cần nỗ lực bền bỉ và chăm sóc mắt, tim mạch.",
        ],
        vu_khuc: [
            "Vũ Khúc",
            "kim",
            "chinh",
            "Chính Tinh",
            "Tài tinh chủ tiền bạc, quyết đoán, thực tế và kỷ luật",
            "Chính tài tinh mạnh nhất về quản trị tài chính, kinh doanh, kỹ nghệ và hành động dứt khoát. Quả quyết, bền bỉ nhưng đôi khi hơi khô khan, cần mềm mỏng trong quan hệ gia đạo.",
        ],
        thien_dong: [
            "Thiên Đồng",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Phúc tinh chủ nhân hậu, nghệ thuật, an nhàn và hóa giải",
            "Tính tình ôn hòa, giàu cảm xúc, yêu cái đẹp và thích cuộc sống tự do, thanh thản. Hợp lĩnh vực dịch vụ, văn hóa, giáo dục, nghệ thuật; gặp sát tinh thúc đẩy lại dễ bứt phá thành công.",
        ],
        liem_trinh: [
            "Liêm Trinh",
            "hoa",
            "chinh",
            "Chính Tinh",
            "Tù tinh kiêm thứ đào hoa, chủ nguyên tắc, ngoại giao và sắc bén",
            "Sao giàu cá tính, thông minh, giỏi xử lý tình huống phức tạp, có duyên nghệ thuật và năng lực quản trị pháp lý/nhân sự. Đắc địa thanh liêm uy tín; hãm gặp sát kỵ cần giữ mình khỏi thị phi, kiện tụng.",
        ],
        thien_phu: [
            "Thiên Phủ",
            "tho",
            "chinh",
            "Chính Tinh",
            "Lệnh tinh chủ kho tàng, ổn định, bao dung và quản trị tài sản",
            "Đứng đầu Nam Đẩu, tượng trưng cho kho lộc vững chắc, phong thái điềm đạm, giỏi giữ gìn và phát triển tài sản. Rất kỵ Không Kiếp, Tuần Triệt làm lộ kho; gặp Lộc Tồn, Tả Hữu thì giàu sang bền vững.",
        ],
        thai_am: [
            "Thái Âm",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Phú tinh chủ điền sản, tinh tế, nội tâm sâu sắc và mẹ/vợ",
            "Tượng trưng cho ánh Trăng dịu dàng, giàu thẩm mỹ, khéo tích lũy bất động sản và tài sản ngầm. Đắc sáng ở Tuất–Sửu thì phú quý thanh cao; cư Mão–Ngọ yếu sáng dễ đa sầu, hay vất vả về đêm.",
        ],
        tham_lang: [
            "Tham Lang",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Chính đào hoa chủ giao tiếp, tham vọng, đa tài và trải nghiệm",
            "Năng động, khéo ứng xử, nhiều khát vọng và am hiểu đa lĩnh vực (kể cả huyền học, ẩm thực, thương mại). Gặp Hỏa Linh thành cách Hỏa Tham/Linh Tham bộc phát giàu nhanh.",
        ],
        cu_mon: [
            "Cự Môn",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Ám tinh chủ ngôn luận, nghiên cứu sâu, phản biện và thị phi",
            "Sắc sảo về lý luận, ăn nói thuyết phục, hợp luật sư, giảng dạy, truyền thông, nghiên cứu chuyên sâu. Đắc Hóa Lộc/Hóa Quyền thì tài ăn nói sinh tiền; hãm gặp Kỵ dễ vướng hiểu lầm lời nói.",
        ],
        thien_tuong: [
            "Thiên Tướng",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Ấn tinh chủ trung hậu, điều hành, công minh và trọng chữ tín",
            "Tượng trưng cho chiếc ấn tín quyền lực, phong thái đoan chính, thích giúp đỡ người khác và rất đáng tin cậy trong vai trò điều hành, trợ lý cấp cao. Kỵ Tuần Triệt án ngữ làm giảm sức ấn.",
        ],
        thien_luong: [
            "Thiên Lương",
            "moc",
            "chinh",
            "Chính Tinh",
            "Ấm tinh chủ phúc thọ, che chở, đạo đức và y dược/giáo dục",
            "Cốt cách thanh cao, giàu lòng trắc ẩn, có khả năng giải trừ tai ách và sống thọ. Hợp nghề y, sư phạm, tư vấn, công tác xã hội hoặc giám sát kiểm tra.",
        ],
        that_sat: [
            "Thất Sát",
            "kim",
            "chinh",
            "Chính Tinh",
            "Tướng tinh chủ tiên phong, độc lập, bản lĩnh thép và biến động lớn",
            "Quyết liệt, dám nghĩ dám làm, không ngại thử thách và thích tự mở lối đi riêng. Miếu Vượng tại Dần Thân Tý Ngọ dễ lập đại nghiệp; tính khí mạnh mẽ nên cần tiết chế nóng vội.",
        ],
        pha_quan: [
            "Phá Quân",
            "thuy",
            "chinh",
            "Chính Tinh",
            "Hao tinh chủ khai phá, đổi mới, phá cũ lập mới và sáng tạo táo bạo",
            "Tiên phong cải cách, không chịu khuôn mẫu cũ kỹ, sẵn sàng thay đổi lớn để tạo đột phá. Cư Tý Ngọ thành Anh Tinh Nhập Miếu rất uy dũng; cần quản trị rủi ro tài chính chặt chẽ.",
        ],

        // === 2. LỤC CÁT TINH & LỘC MÃ (8 sao) ===
        ta_phu: [
            "Tả Phù",
            "tho",
            "cat",
            "Lục Cát",
            "Trợ tinh đắc lực bên trái, tăng quý nhân và lực lượng ủng hộ",
            "Đem lại bạn bè, cộng sự trung thành và cơ hội mở rộng quy mô. Đồng cung hoặc tam hợp Hữu Bật, Tử Vi giúp công danh hanh thông vượt bậc.",
        ],
        huu_bat: [
            "Hữu Bật",
            "thuy",
            "cat",
            "Lục Cát",
            "Trợ tinh mềm dẻo bên phải, chủ mưu trí và hậu thuẫn khéo léo",
            "Giúp hóa giải trắc trở bằng sự uyển chuyển, có quý nhân âm thầm hỗ trợ. Cư cung Phu Thê cần lưu ý tránh duyên ngoài luồng nếu hội thêm nhiều đào hoa.",
        ],
        van_xuong: [
            "Văn Xương",
            "kim",
            "cat",
            "Lục Cát",
            "Khoa giáp tinh chủ học vấn, bằng cấp, văn chương và tư duy chuẩn mực",
            "Tăng trí nhớ, khả năng thi cử, viết lách và khí chất nho nhã. Gặp Thái Dương, Thiên Lương, Hóa Khoa cực lợi cho con đường học thuật và công danh.",
        ],
        van_khuc: [
            "Văn Khúc",
            "thuy",
            "cat",
            "Lục Cát",
            "Tài nghệ tinh chủ hùng biện, nghệ thuật, tinh xảo và trực giác",
            "Giỏi ăn nói, thẩm mỹ tinh tế, sáng tạo nghệ thuật và linh hoạt xử thế. Hội Văn Xương thành Xương Khúc tài hoa xuất chúng.",
        ],
        thien_khoi: [
            "Thiên Khôi",
            "hoa",
            "cat",
            "Lục Cát",
            "Dương quý nhân chủ đầu bảng, cơ hội công khai và cấp trên nâng đỡ",
            "Biểu tượng cho sự xuất sắc, dễ đứng đầu trong tập thể và gặp quý nhân nam giới hoặc lãnh đạo trực tiếp dìu dắt.",
        ],
        thien_viet: [
            "Thiên Việt",
            "hoa",
            "cat",
            "Lục Cát",
            "Âm quý nhân chủ cơ duyên bất ngờ, trợ lực ngầm và giải nguy",
            "Mang tới sự giúp đỡ đúng lúc khó khăn, đặc biệt có duyên với quý nhân nữ giới hoặc các mối nhân duyên kín đáo.",
        ],
        loc_ton: [
            "Lộc Tồn",
            "tho",
            "cat",
            "Lộc Mã",
            "Thiên lộc chủ của cải bền vững, tích tụ tài sản và giải ách",
            "Bản chất là kho trời ban, giúp kinh tế vững vàng và cứu giải bệnh tật. Luôn có Kình Đà kẹp hai bên nên người có Lộc Tồn thường cẩn trọng, đôi khi hơi cô độc.",
        ],
        thien_ma: [
            "Thiên Mã",
            "hoa",
            "cat",
            "Lộc Mã",
            "Dịch mã chủ dịch chuyển, năng động, thăng tiến và bứt tốc",
            "Đem lại cơ hội đi xa, xuất ngoại, chuyển đổi công việc thuận lợi. Gặp Lộc Tồn hoặc Hóa Lộc thành Lộc Mã Giao Trì, càng đi xa càng phát tài.",
        ],

        // === 3. TỨ HÓA (4 sao) ===
        hoa_loc: [
            "Hóa Lộc",
            "moc",
            "cat",
            "Tứ Hóa",
            "Chủ tài lộc hanh thông, duyên bán hàng và nguồn thu dồi dào",
            "Biến hóa năng lượng chính tinh thành tiền tài, phúc lộc và sự dễ chịu trong giao tiếp. Đóng cung nào làm cung đó thêm sung túc, thuận lợi.",
        ],
        hoa_quyen: [
            "Hóa Quyền",
            "moc",
            "cat",
            "Tứ Hóa",
            "Chủ quyền lực, quyết đoán, năng lực kiểm soát và thăng chức",
            "Tăng sức ảnh hưởng, bản lĩnh lãnh đạo và ý chí vươn lên mạnh mẽ; đóng ở đâu thể hiện sự chủ động nắm quyền ở đó.",
        ],
        hoa_khoa: [
            "Hóa Khoa",
            "thuy",
            "cat",
            "Tứ Hóa",
            "Đệ nhất giải thần chủ danh tiếng, học vị, uy tín và cứu nguy",
            "Đem lại tiếng thơm, trí tuệ sáng suốt và khả năng hóa giải mạnh mẽ tai ách, bệnh tật cũng như thị phi.",
        ],
        hoa_ky: [
            "Hóa Kỵ",
            "thuy",
            "sat",
            "Tứ Hóa",
            "Chủ trắc trở, đa nghi, đố kỵ, khẩu thiệt và bài học phải vượt qua",
            "Gây áp lực tâm lý, hiểu lầm hoặc cản trở tiến độ; tuy nhiên nếu đi cùng tinh hệ nghiên cứu/kỹ thuật lại tạo sự tập trung cực sâu để đạt chuyên môn đỉnh cao.",
        ],

        // === 4. LỤC SÁT TINH (6 sao) ===
        kinh_duong: [
            "Kình Dương",
            "kim",
            "sat",
            "Lục Sát",
            "Hình sát chủ mạnh bạo, quyết liệt, va chạm và thương tích",
            "Tạo ý chí sắt đá, dám tranh đấu nhưng dễ nóng nảy, gây sứt mẻ quan hệ hoặc xây xát thân thể. Đắc địa ở Thìn Tuất Sửu Mùi thì uy quyền, hợp võ nghiệp/kỹ thuật.",
        ],
        da_la: [
            "Đà La",
            "kim",
            "sat",
            "Lục Sát",
            "Ám sát chủ trì trệ, cản trở ngầm, bền bỉ và dễ vướng tiểu nhân",
            "Làm mọi việc kéo dài, hay phải xử lý trục trặc ngầm; mặt tích cực là tạo sự kiên nhẫn, chịu đựng bền bỉ và sâu sắc trong chuyên môn.",
        ],
        hoa_tinh: [
            "Hỏa Tinh",
            "hoa",
            "sat",
            "Lục Sát",
            "Bạo sát chủ nóng nảy, bùng phát nhanh và biến động đột ngột",
            "Tính khí bộc trực, hành động thần tốc, dễ nổi nóng nhất thời. Gặp Tham Lang ở Miếu Vượng thành đại cách phát nhanh bất ngờ.",
        ],
        linh_tinh: [
            "Linh Tinh",
            "hoa",
            "sat",
            "Lục Sát",
            "Âm hỏa chủ sắc sảo, cố chấp, nội tâm dữ dội và biến cố ngầm",
            "Không ồn ào như Hỏa Tinh nhưng có sức công phá ngầm và ghi nhớ rất lâu. Miếu địa gặp Tham Lang hoặc Thất Sát lại thành tài thao lược.",
        ],
        dia_khong: [
            "Địa Không",
            "hoa",
            "sat",
            "Lục Sát",
            "Không tinh chủ biến ảo, phá cách, tư duy đột phá nhưng dễ hao tán",
            "Làm thăng trầm bất ngờ về tài sản lẫn kế hoạch, nhưng ban cho trí tưởng tượng khác thường, hợp sáng tạo, công nghệ mới, triết học hoặc tâm linh.",
        ],
        dia_kiep: [
            "Địa Kiếp",
            "hoa",
            "sat",
            "Lục Sát",
            "Kiếp sát chủ thử thách dữ dội, đột biến và khả năng tái sinh mạnh",
            "Dễ gây tổn thất nhanh nếu chủ quan, song khi đắc địa (Dần Thân Tỵ Hợi) cùng chính tinh vững lại tạo bản lĩnh đột phá phi thường.",
        ],

        // === 5. VÒNG BÁC SĨ (12 sao) ===
        bac_si: [
            "Bác Sĩ",
            "thuy",
            "cat",
            "Vòng Bác Sĩ",
            "Thông minh, học rộng, hiền hòa và giải ách",
            "Đồng cung Lộc Tồn, tăng trí tuệ, sự điềm tĩnh và may mắn trong học hành, nghiên cứu.",
        ],
        luc_si: [
            "Lực Sĩ",
            "hoa",
            "cat",
            "Vòng Bác Sĩ",
            "Sức mạnh thực thi, quyền uy và năng lượng dồi dào",
            "Tăng thể lực, sự quyết đoán và khả năng gánh vác trọng trách.",
        ],
        thanh_long: [
            "Thanh Long",
            "thuy",
            "cat",
            "Vòng Bác Sĩ",
            "Cát tinh chủ hỷ sự, thăng tiến và lưu thông hanh thông",
            "Rất tốt cho thi cử, cưới hỏi, mở rộng công việc; gặp Hóa Kỵ ở Thìn Tuất thành Thanh Long hóa Kỵ rất đẹp.",
        ],
        tieu_hao: [
            "Tiểu Hao",
            "hoa",
            "sat",
            "Vòng Bác Sĩ",
            "Chi tiêu vặt, hào phóng và luân chuyển dòng tiền",
            "Hay tốn khoản nhỏ lặt vặt, thích đổi mới; đắc địa ở Dần Mão Thân Dậu giúp buôn bán lưu thông tốt.",
        ],
        tuong_quan: [
            "Tướng Quân",
            "moc",
            "cat",
            "Vòng Bác Sĩ",
            "Oai phong, dũng cảm, có khí chất chỉ huy",
            "Tính thẳng thắn, gan dạ, thích dẫn đầu; tránh tự mãn để giữ hòa khí.",
        ],
        tau_thu: [
            "Tấu Thư",
            "kim",
            "cat",
            "Vòng Bác Sĩ",
            "Khéo ăn nói, văn thư giấy tờ hanh thông, thính giác tốt",
            "Lợi cho việc viết lách, trình bày, ký kết hợp đồng và nghệ thuật ngôn từ.",
        ],
        phi_liem: [
            "Phi Liêm",
            "hoa",
            "sat",
            "Vòng Bác Sĩ",
            "Nhanh chóng bất ngờ, dễ gặp lời đồn và cô đơn",
            "Tăng tốc độ diễn biến sự việc (tốt nhanh mà rủi cũng nhanh), cần giữ bình tĩnh trước tin đồn.",
        ],
        hy_than: [
            "Hỷ Thần",
            "hoa",
            "cat",
            "Vòng Bác Sĩ",
            "Tin vui, duyên lành, hoan hỷ và giảm bớt u buồn",
            "Đem lại niềm vui bất ngờ, thuận lợi cưới hỏi, gặp gỡ và thiện cảm từ người xung quanh.",
        ],
        benh_phu: [
            "Bệnh Phù",
            "tho",
            "sat",
            "Vòng Bác Sĩ",
            "Sức khỏe suy nhược nhẹ, uể oải, dễ mệt mỏi",
            "Nhắc chú ý nghỉ ngơi, điều độ sinh hoạt và phòng bệnh vặt kéo dài.",
        ],
        dai_hao: [
            "Đại Hao",
            "hoa",
            "sat",
            "Vòng Bác Sĩ",
            "Hao tán lớn, phóng khoáng, thay đổi mạnh về tài sản",
            "Dễ chi khoản lớn hoặc đầu tư mạo hiểm; đắc địa Song Hao (Dần Mão Thân Dậu) lại hợp kinh doanh dòng tiền lớn.",
        ],
        phuc_binh: [
            "Phục Binh",
            "hoa",
            "sat",
            "Vòng Bác Sĩ",
            "Trở ngại ẩn giấu, cạnh tranh ngầm, cần đề phòng bất ngờ",
            "Nhắc cẩn trọng khi ký kết, chọn bạn làm ăn và tránh chủ quan trước đối thủ ngầm.",
        ],
        quan_phu_bs: [
            "Quan Phủ",
            "hoa",
            "sat",
            "Vòng Bác Sĩ",
            "Thủ tục hành chính, kiện tụng, kiểm tra pháp lý",
            "Chủ về công vụ, giấy tờ pháp lý; cần minh bạch sổ sách, quy định để tránh rắc rối.",
        ],

        // === 6. VÒNG THÁI TUẾ (12 sao) ===
        thai_tue: [
            "Thái Tuế",
            "hoa",
            "trung",
            "Vòng Thái Tuế",
            "Chính trực, lý lẽ sắc bén, trọng công bằng nhưng dễ va chạm",
            "Người đứng trong vòng Tuế Hổ Phù có chí khí, nguyên tắc rõ ràng; đi cùng sát tinh dễ vướng tranh chấp pháp lý.",
        ],
        thieu_duong: [
            "Thiếu Dương",
            "hoa",
            "cat",
            "Vòng Thái Tuế",
            "Thông minh, rộng lượng, sáng suốt và biết nhường nhịn",
            "Tăng năng lượng dương tích cực, tháo vát và có khả năng giải trừ hung họa nhỏ.",
        ],
        tang_mon: [
            "Tang Môn",
            "moc",
            "sat",
            "Vòng Thái Tuế",
            "Lo âu, ưu tư, hay suy nghĩ sâu và dễ có chuyện buồn gia đạo",
            "Tạo chiều sâu nội tâm, giỏi dự phòng rủi ro nhưng hay đa sầu; đắc địa Dần Mão Thân Dậu thì biến lo thành nghị lực.",
        ],
        thieu_am: [
            "Thiếu Âm",
            "thuy",
            "cat",
            "Vòng Thái Tuế",
            "Nhân hậu, dịu dàng, nhẫn nhịn và biết đối nhân xử thế",
            "Giúp hòa giải mâu thuẫn, tăng duyên phúc và sự điềm đạm trong xử lý công việc.",
        ],
        quan_phu_tt: [
            "Quan Phù",
            "hoa",
            "trung",
            "Vòng Thái Tuế",
            "Lý luận chặt chẽ, liên quan pháp luật, công quyền và tranh luận",
            "Giúp sắc sảo trong phân tích đúng sai, hợp ngành luật/kiểm toán; hội sát kỵ cần tránh kiện tụng.",
        ],
        tu_phu: [
            "Tử Phù",
            "hoa",
            "sat",
            "Vòng Thái Tuế",
            "Trở ngại, tiêu hao tinh thần và rắc rối nhỏ",
            "Báo hiệu sự trì hoãn hoặc chuyện không như ý, cần kiên nhẫn và tránh nóng nảy.",
        ],
        tue_pha: [
            "Tuế Phá",
            "hoa",
            "sat",
            "Vòng Thái Tuế",
            "Bướng bỉnh, hay phản biện, phá vỡ lối mòn và dễ đau răng miệng",
            "Thường không hài lòng với hiện tại nên có động lực cải tiến, nhưng cần giữ lời nói mềm mỏng.",
        ],
        long_duc: [
            "Long Đức",
            "thuy",
            "cat",
            "Vòng Thái Tuế",
            "Đức hạnh, hiền lành, nhường nhịn và được quý nhân độ trì",
            "Một trong bộ Tứ Đức giải ách tốt, lấy đức thắng hung, gặp khó dễ có người cứu giúp.",
        ],
        bach_ho: [
            "Bạch Hổ",
            "kim",
            "sat",
            "Vòng Thái Tuế",
            "Quyết đoán, bản lĩnh, năng lực hành động cao nhưng dễ thương tích/huyết quang",
            "Đắc địa Dần Mão Thân Dậu thành Hổ Khiếu Tây Phương rất uy dũng; hãm địa nhắc chú ý máu huyết, xương khớp, xe cộ.",
        ],
        phuc_duc_star: [
            "Phúc Đức",
            "tho",
            "cat",
            "Vòng Thái Tuế",
            "Thiện tâm, hay làm việc phúc và hưởng bình an tinh thần",
            "Tăng phúc khí, giúp hóa giải bớt hung sát và mang lại tâm thế an nhiên.",
        ],
        dieu_khach: [
            "Điếu Khách",
            "hoa",
            "sat",
            "Vòng Thái Tuế",
            "Nói năng mạnh bạo, thích giao du, dễ hao tiền vì vui chơi/đỏ đen",
            "Khéo giao tiếp, thích sự sôi nổi nhưng cần kiểm soát chi tiêu và tránh mạo hiểm thiếu tính toán.",
        ],
        truc_phu: [
            "Trực Phù",
            "hoa",
            "sat",
            "Vòng Thái Tuế",
            "Thẳng thắn, hay chịu thiệt hoặc vướng phiền toái đột xuất",
            "Nhắc giữ tâm ngay thẳng nhưng cần khéo léo để tránh bị hiểu lầm hay vạ lây.",
        ],

        // === 7. PHỤ TINH THEO CHI NĂM SINH & CỐ ĐỊNH (24 sao) ===
        long_tri: [
            "Long Trì",
            "thuy",
            "cat",
            "Phụ Tinh",
            "Thanh cao, khéo tay, nhà cửa đẹp và thuận lợi công danh",
            "Hội Phượng Các thành Long Phượng rất lợi thi cử, hôn nhân, mỹ thuật và bất động sản.",
        ],
        phuong_cac: [
            "Phượng Các",
            "tho",
            "cat",
            "Phụ Tinh",
            "Phong nhã, thẩm mỹ tinh tế, dễ có danh thơm và nhà đẹp",
            "Mang cốt cách sang trọng, tai thính, giỏi nghệ thuật và tăng cát khí cho Điền Trạch, Quan Lộc.",
        ],
        giai_than: [
            "Giải Thần",
            "moc",
            "cat",
            "Phụ Tinh",
            "Giải trừ tai ách, hóa giải hiểu lầm và giảm nhẹ bệnh tật",
            "Đồng cung Phượng Các, giúp xoa dịu xung đột và hóa dữ thành lành.",
        ],
        thien_khoc: [
            "Thiên Khốc",
            "kim",
            "sat",
            "Phụ Tinh",
            "Giàu cảm xúc, tiếng nói vang nhưng hay u sầu, dễ gặp chuyện buồn",
            "Đắc địa Tý Ngọ Mão Dậu thì tiếng tăm vang xa (hùng biện, diễn thuyết); hãm địa dễ bi quan.",
        ],
        thien_hu: [
            "Thiên Hư",
            "thuy",
            "sat",
            "Phụ Tinh",
            "Hay lo xa, hư hao hoặc kỳ vọng quá thực tế",
            "Đi cùng Thiên Khốc thành Khốc Hư: đắc địa tài ba nổi tiếng, hãm địa cần rèn tâm lý vững vàng.",
        ],
        thien_duc: [
            "Thiên Đức",
            "hoa",
            "cat",
            "Phụ Tinh",
            "Phúc tinh ôn hòa, giàu lòng nhân ái, giải ách trừ hung",
            "Giúp con người hướng thiện, gặp hung hóa cát và dễ được người đời quý mến.",
        ],
        nguyet_duc: [
            "Nguyệt Đức",
            "hoa",
            "cat",
            "Phụ Tinh",
            "Hiền hòa, thanh lịch, giải trừ tai họa nhẹ nhàng",
            "Cùng Thiên Đức tạo năng lượng thiện lành, tăng duyên tốt và bình an.",
        ],
        hong_loan: [
            "Hồng Loan",
            "thuy",
            "cat",
            "Đào Hoa",
            "Chính duyên hôn nhân, duyên dáng, khéo léo và hỷ sự",
            "Chủ về nhân duyên đẹp, tình cảm gắn bó, năng khiếu thẩm mỹ và tin vui cưới hỏi/sinh nở.",
        ],
        thien_hy: [
            "Thiên Hỷ",
            "thuy",
            "cat",
            "Đào Hoa",
            "Vui vẻ, lạc quan, tin mừng và có duyên với mọi người",
            "Luôn xung chiếu Hồng Loan, mang lại không khí hòa ái, hỷ tín và sức hút tự nhiên.",
        ],
        dao_hoa: [
            "Đào Hoa",
            "moc",
            "cat",
            "Đào Hoa",
            "Sức hút cá nhân, nghệ thuật, duyên công chúng và tình cảm sớm",
            "Rất lợi cho nghệ thuật, thương hiệu cá nhân và giao tiếp; gặp nhiều sát tinh cần giữ ranh giới tình cảm.",
        ],
        hoa_cai: [
            "Hoa Cái",
            "kim",
            "trung",
            "Phụ Tinh",
            "Sang trọng, chăm chút ngoại hình, tự tôn và có căn duyên tâm linh",
            "Thích sự tinh tế, chỉn chu, thường có gu thẩm mỹ riêng và dễ tiếp cận triết lý, huyền học.",
        ],
        kiep_sat: [
            "Kiếp Sát",
            "hoa",
            "sat",
            "Phụ Tinh",
            "Sắc bén, phản xạ nhanh nhưng dễ gặp sự cố đột ngột hoặc hao tổn",
            "Tạo sự quyết liệt, nhanh nhạy; cần đề phòng mất mát tài sản nhỏ hoặc va chạm bất ngờ.",
        ],
        co_than: [
            "Cô Thần",
            "tho",
            "sat",
            "Phụ Tinh",
            "Tự lập cao, kín đáo, ít chia sẻ và thiên hướng cô độc nội tâm",
            "Rất giỏi tự chủ tài chính/nhà cửa (giữ của tốt), nhưng trong tình cảm cần mở lòng nhiều hơn.",
        ],
        qua_tu: [
            "Quả Tú",
            "tho",
            "sat",
            "Phụ Tinh",
            "Khó tính, hướng nội, tự trọng cao và hay suy tư một mình",
            "Cùng Cô Thần thành Cô Quả: vững vàng độc lập, giữ điền sản bền nhưng dễ muộn duyên hoặc ít giao du.",
        ],
        pha_toai: [
            "Phá Toái",
            "hoa",
            "sat",
            "Phụ Tinh",
            "Hay làm gián đoạn việc lớn, dễ nói thẳng mất lòng và đau họng",
            "Nhắc kiên trì theo đuổi mục tiêu đến cùng, tránh bỏ dở giữa chừng.",
        ],
        thien_khong: [
            "Thiên Không",
            "hoa",
            "sat",
            "Phụ Tinh",
            "Thông minh sắc sảo, ngộ tính cao nhưng dễ trắng tay nếu tham quá",
            "Khác Địa Không, Thiên Không luôn đi cùng Thiếu Dương: người rất nhanh trí, hợp học đạo lý, sáng tạo; cần biết điểm dừng để giữ thành quả.",
        ],
        thien_tai: [
            "Thiên Tài",
            "tho",
            "cat",
            "Phụ Tinh",
            "Tài năng thiên bẩm, thông minh ứng biến nhanh",
            "Đóng cung nào tăng khả năng sáng tạo, năng khiếu và độ nhạy bén ở cung đó.",
        ],
        thien_tho: [
            "Thiên Thọ",
            "tho",
            "cat",
            "Phụ Tinh",
            "Đôn hậu, điềm đạm, tăng tuổi thọ và sự bền bỉ",
            "Giảm bớt tính nóng nảy của các sao mạnh, giúp hậu vận vững chắc và sống lâu.",
        ],
        dau_quan: [
            "Đẩu Quân",
            "hoa",
            "trung",
            "Phụ Tinh",
            "Chặt chẽ, nguyên tắc, giỏi giữ của và định mốc Nguyệt Hạn",
            "Tính tình nghiêm túc, chi tiêu tính toán kỹ, rất giỏi kiểm soát ngân sách và kế hoạch.",
        ],
        thien_thuong: [
            "Thiên Thương",
            "tho",
            "sat",
            "Phụ Tinh",
            "Thử thách qua bạn bè, cộng sự hoặc hao tổn tinh thần ở hạn",
            "Cố định tại cung Nô Bộc, nhắc cẩn trọng chọn đối tác và hạn chế cho vay mượn thiếu ràng buộc.",
        ],
        thien_su: [
            "Thiên Sứ",
            "thuy",
            "sat",
            "Phụ Tinh",
            "Thử thách về sức khỏe, tai ách khi gặp hạn xấu hội tụ",
            "Cố định tại cung Tật Ách, nhắc coi trọng khám sức khỏe định kỳ và giữ lối sống lành mạnh.",
        ],
        thien_la: [
            "Thiên La",
            "tho",
            "sat",
            "Phụ Tinh",
            "Lưới trời tại cung Thìn, tạo sự ràng buộc và thử thách sức bền",
            "Khiến tiến độ chậm hơn dự tính nhưng rèn sự chắc chắn; gặp sát tinh cần cẩn trọng pháp lý.",
        ],
        dia_vong: [
            "Địa Võng",
            "tho",
            "sat",
            "Phụ Tinh",
            "Lưới đất tại cung Tuất, chủ sự trói buộc hoàn cảnh cần nỗ lực bứt phá",
            "Nhắc kiên nhẫn gỡ từng nút thắt, tránh nóng vội hành động cảm tính.",
        ],

        // === 8. PHỤ TINH THEO CAN NĂM SINH (7 sao ngoài Khôi Việt & Lộc Tồn) ===
        thien_quan: [
            "Thiên Quan",
            "hoa",
            "cat",
            "Quý Nhân",
            "Quý nhân công danh, tín ngưỡng, nhân hậu và giải ách",
            "Đem lại uy tín nghề nghiệp, dễ gặp người tốt dẫn đường và bảo hộ bình an.",
        ],
        thien_phuc: [
            "Thiên Phúc",
            "tho",
            "cat",
            "Quý Nhân",
            "Phúc tinh hiền lành, sống thọ, gặp nguy hóa an",
            "Tăng hậu vận an lành, hay làm việc thiện và dễ hưởng may mắn bất ngờ.",
        ],
        luu_ha: [
            "Lưu Hà",
            "thuy",
            "sat",
            "Phụ Tinh",
            "Lưu loát tài ăn nói nhưng nhắc phòng sông nước, huyết quang",
            "Mặt tốt là tư duy và lời nói trôi chảy; mặt xấu nhắc cẩn trọng khi đi đường thủy, sinh nở hoặc tai nạn.",
        ],
        thien_tru: [
            "Thiên Trù",
            "tho",
            "cat",
            "Phụ Tinh",
            "Lộc ăn uống, ẩm thực tinh tế và cuộc sống đủ đầy",
            "Có duyên với ẩm thực, tiệc tùng, nghề F&B và ít khi thiếu thốn nhu yếu phẩm.",
        ],
        quoc_an: [
            "Quốc Ấn",
            "tho",
            "cat",
            "Quý Nhân",
            "Chứng chỉ, dấu ấn quyền lực, bằng cấp và chức vị chính danh",
            "Cực lợi cho thi cử, bổ nhiệm, ký duyệt giấy tờ và khẳng định vị thế chuyên môn.",
        ],
        duong_phu: [
            "Đường Phù",
            "moc",
            "cat",
            "Phụ Tinh",
            "Nhà cửa khang trang, địa vị xã hội và sự công nhận",
            "Tốt cho Điền Trạch và Quan Lộc, biểu tượng cho cơ ngơi vững chãi và danh giá.",
        ],
        van_tinh: [
            "Văn Tinh",
            "hoa",
            "cat",
            "Quý Nhân",
            "Lưu Niên Văn Tinh — thông minh, sáng dạ, hợp thi cử và nghiên cứu",
            "Giúp tiếp thu nhanh, giỏi phân tích học thuật và tăng duyên khoa bảng.",
        ],

        // === 9. PHỤ TINH THEO THÁNG SINH (6 sao ngoài Tả Hữu) ===
        thien_hinh: [
            "Thiên Hình",
            "hoa",
            "sat",
            "Phụ Tinh",
            "Kỷ luật sắt, pháp luật, y khoa phẫu thuật và hình khắc",
            "Đắc địa Dần Mão Thân Dậu rất hợp ngành luật, quân đội, bác sĩ phẫu thuật; hãm địa nhắc tránh va chạm pháp lý, dao kéo.",
        ],
        thien_rieu: [
            "Thiên Riêu",
            "thuy",
            "sat",
            "Đào Hoa",
            "Mê lực bí ẩn, nghệ thuật, tâm linh và tình cảm sâu đậm",
            "Tạo sức hút mạnh, giỏi thẩm mỹ/huyền học nhưng dễ đa tình hoặc vướng cảm xúc phức tạp.",
        ],
        thien_y: [
            "Thiên Y",
            "thuy",
            "cat",
            "Phụ Tinh",
            "Y dược, chữa lành, sạch sẽ và chăm sóc sức khỏe",
            "Đồng cung Thiên Riêu, có duyên với ngành y dược, dinh dưỡng và gặp thầy gặp thuốc khi ốm đau.",
        ],
        thien_giai: [
            "Thiên Giải",
            "hoa",
            "cat",
            "Giải Thần",
            "Cứu giải tai họa, giảm nhẹ bệnh tật và hóa giải trắc trở",
            "Một trong bộ Giải Thần mạnh, giúp xoay chuyển tình thế khó khăn theo hướng êm đẹp.",
        ],
        dia_giai: [
            "Địa Giải",
            "tho",
            "cat",
            "Giải Thần",
            "Hóa giải hung họa thực tế, bình an nhà cửa và công việc",
            "Giảm bớt tác hại của sát tinh, đem lại sự ổn định và may mắn trong đời sống thường ngày.",
        ],
        am_sat: [
            "Âm Sát",
            "thuy",
            "sat",
            "Phụ Tinh",
            "Trực giác nhạy với tâm linh, dễ gặp thị phi ngầm hoặc giật mình",
            "Nhắc giữ tâm sáng, sinh hoạt điều độ và tránh tin vào lời đồn thiếu kiểm chứng.",
        ],

        // === 10. PHỤ TINH THEO NGÀY SINH (4 sao) ===
        tam_thai: [
            "Tam Thai",
            "tho",
            "cat",
            "Phụ Tinh",
            "Phong thái đường hoàng, danh vị, thuận lợi thăng tiến",
            "Cùng Bát Tọa (Thai Tọa) mang lại sự thong dong, chỗ đứng vững và dễ được kính trọng.",
        ],
        bat_toa: [
            "Bát Tọa",
            "moc",
            "cat",
            "Phụ Tinh",
            "Đĩnh đạc, bền vững, có địa vị và cuộc sống ổn định",
            "Hỗ trợ tốt cho cung Mệnh, Quan Lộc, Điền Trạch; giúp công việc có nền tảng lâu dài.",
        ],
        an_quang: [
            "Ân Quang",
            "moc",
            "cat",
            "Quý Nhân",
            "Ơn trên nâng đỡ, trọng nghĩa tình, hiếu thuận và giải ách",
            "Đem lại quý nhân giúp đỡ vô điều kiện, được ghi nhận công lao và có duyên với đạo lý.",
        ],
        thien_quy: [
            "Thiên Quý",
            "tho",
            "cat",
            "Quý Nhân",
            "Quý nhân phù trợ, thanh cao, được tin tưởng và ban thưởng",
            "Cùng Ân Quang (Quang Quý) là cặp sao phúc thiện rất mạnh, cứu nguy lúc ngặt nghèo.",
        ],

        // === 11. PHỤ TINH THEO GIỜ SINH (2 sao ngoài Xương Khúc, Không Kiếp, Hỏa Linh) ===
        thai_phu: [
            "Thai Phụ",
            "kim",
            "cat",
            "Quý Nhân",
            "Vinh hiển, bằng cấp, danh dự và được tiến cử",
            "Hỗ trợ mạnh cho Văn Xương, Văn Khúc trong thi cử, học vị và khen thưởng.",
        ],
        phong_cao: [
            "Phong Cáo",
            "tho",
            "cat",
            "Quý Nhân",
            "Sắc phong, chứng nhận, thăng chức và uy tín xã hội",
            "Cùng Thai Phụ (Thai Cáo) chủ về giấy khen, chứng chỉ nghề nghiệp và danh vọng.",
        ],

        // === 12. VÒNG TRƯỜNG SINH (12 sao) ===
        truong_sinh: [
            "Trường Sinh",
            "thuy",
            "truongsinh",
            "Vòng Trường Sinh",
            "Khởi sinh dồi dào, phát triển bền vững, nhân hậu và sống thọ",
            "Giai đoạn sinh trưởng mạnh mẽ, giúp tăng phúc thọ, sức sống và sự nảy nở của cung đóng.",
        ],
        moc_duc: [
            "Mộc Dục",
            "thuy",
            "truongsinh",
            "Vòng Trường Sinh",
            "Chỉnh trang, thẩm mỹ, nghệ thuật nhưng dễ thay đổi sớm",
            "Thích làm đẹp, có duyên nghệ thuật và tình cảm; cần giữ sự kiên định trước cám dỗ.",
        ],
        quan_doi: [
            "Quan Đới",
            "kim",
            "truongsinh",
            "Vòng Trường Sinh",
            "Trưởng thành, có chí tiến thủ, ham học hỏi và ưa danh vị",
            "Giai đoạn đội mũ trưởng thành, hăng hái khẳng định năng lực và vị thế.",
        ],
        lam_quan: [
            "Lâm Quan",
            "kim",
            "truongsinh",
            "Vòng Trường Sinh",
            "Vững vàng sự nghiệp, đĩnh đạc, tự tin và có lộc công danh",
            "Giai đoạn chín muồi về năng lực, dễ đạt thành tựu thực tế và được trọng dụng.",
        ],
        de_vuong: [
            "Đế Vượng",
            "kim",
            "truongsinh",
            "Vòng Trường Sinh",
            "Đỉnh cao khí lực, uy thế mạnh, giàu nghị lực và năng lực lãnh đạo",
            "Vượng khí cực thịnh, tăng sức mạnh cho chính tinh và độ bền bỉ của cung đóng.",
        ],
        suy: [
            "Suy",
            "thuy",
            "truongsinh",
            "Vòng Trường Sinh",
            "Điềm tĩnh, chín chắn, thiên về giữ gìn hơn là mạo hiểm",
            "Năng lượng lắng dịu, thích hợp củng cố nền tảng, tránh ôm đồm quá sức.",
        ],
        benh_ts: [
            "Bệnh",
            "hoa",
            "truongsinh",
            "Vòng Trường Sinh",
            "Nhạy cảm, giàu lòng trắc ẩn nhưng thể lực dễ mệt",
            "Nhắc giữ gìn sức khỏe, cân bằng cảm xúc và tránh làm việc quá độ.",
        ],
        tu_ts: [
            "Tử",
            "hoa",
            "truongsinh",
            "Vòng Trường Sinh",
            "Trầm lắng, sâu sắc, kiên nhẫn và thích nghiên cứu chiều sâu",
            "Ít phô trương, tư duy nội tâm mạnh, cần tránh suy nghĩ bi quan kéo dài.",
        ],
        mo_ts: [
            "Mộ",
            "tho",
            "truongsinh",
            "Vòng Trường Sinh",
            "Tích lũy kho tàng, kín đáo, giỏi giữ của và bền bỉ",
            "Rất tốt khi đóng ở Tài Bạch, Điền Trạch vì giữ tiền và tích sản cực chắc.",
        ],
        tuyet_ts: [
            "Tuyệt",
            "tho",
            "truongsinh",
            "Vòng Trường Sinh",
            "Khép chu kỳ cũ để tái sinh mới, ứng biến khôn ngoan",
            "Tư duy linh hoạt, dễ xoay chuyển cục diện đột ngột khi gặp cát tinh trợ lực.",
        ],
        thai_ts: [
            "Thai",
            "tho",
            "truongsinh",
            "Vòng Trường Sinh",
            "Mầm sống mới, giàu ý tưởng, dễ tin người và khởi đầu sáng tạo",
            "Mang hạt giống sáng tạo và duyên con cái; cần sàng lọc thông tin kỹ để tránh cả tin.",
        ],
        duong_ts: [
            "Dưỡng",
            "moc",
            "truongsinh",
            "Vòng Trường Sinh",
            "Nuôi dưỡng, chăm sóc, cần mẫn và tích lũy âm thầm",
            "Bền bỉ vun đắp từ gốc, càng về sau càng thấy rõ thành quả chắc chắn.",
        ],

        // === 13. 9 SAO LƯU NIÊN (THEO NĂM XEM HẠN) ===
        luu_thai_tue: [
            "L.Thái Tuế",
            "hoa",
            "luu",
            "Lưu Niên",
            "Trọng tâm biến động lớn nhất của năm xem hạn",
            "Đóng cung nào thì các sự việc thuộc cung đó trở thành tâm điểm chính trong năm.",
        ],
        luu_tang_mon: [
            "L.Tang Môn",
            "moc",
            "luu",
            "Lưu Niên",
            "Nỗi lo, áp lực tinh thần hoặc biến động gia sự trong năm",
            "Nhắc quan tâm sức khỏe người thân và giữ tinh thần vững vàng trước thay đổi.",
        ],
        luu_bach_ho: [
            "L.Bạch Hổ",
            "kim",
            "luu",
            "Lưu Niên",
            "Áp lực công việc cao, nhắc đề phòng va chạm hoặc giấy tờ trong năm",
            "Cần đi đứng cẩn thận, chú ý sức khỏe và tránh tranh cãi căng thẳng.",
        ],
        luu_thien_khoc: [
            "L.Thiên Khốc",
            "kim",
            "luu",
            "Lưu Niên",
            "Dễ xúc động, lo lắng hoặc có tin tức gây xáo trộn tâm lý",
            "Cần giải tỏa căng thẳng lành mạnh và trao đổi thẳng thắn với người thân.",
        ],
        luu_thien_hu: [
            "L.Thiên Hư",
            "thuy",
            "luu",
            "Lưu Niên",
            "Kế hoạch trong năm dễ gặp phần hư hao hoặc chậm hơn dự kiến",
            "Nên đặt mục tiêu thực tế, dự phòng ngân sách và thời gian.",
        ],
        luu_thien_ma: [
            "L.Thiên Mã",
            "hoa",
            "luu",
            "Lưu Niên",
            "Cơ hội đi lại, công tác, chuyển chỗ hoặc đổi hướng mới trong năm",
            "Càng năng động di chuyển hoặc mở rộng thị trường càng dễ gặt hái kết quả.",
        ],
        luu_loc_ton: [
            "L.Lộc Tồn",
            "tho",
            "luu",
            "Lưu Niên",
            "Điểm tụ tài lộc và cơ hội tăng thu nhập nổi bật của năm",
            "Cung có Lưu Lộc Tồn dễ sinh lợi, gặp may về tiền bạc hoặc quý nhân tài chính.",
        ],
        luu_kinh_duong: [
            "L.Kình Dương",
            "kim",
            "luu",
            "Lưu Niên",
            "Cạnh tranh mạnh, áp lực hành động gấp hoặc dễ xây xát trong năm",
            "Giữ bình tĩnh trong quyết định lớn và chú ý an toàn khi di chuyển.",
        ],
        luu_da_la: [
            "L.Đà La",
            "kim",
            "luu",
            "Lưu Niên",
            "Trì trệ ngắn hạn hoặc vướng mắc thủ tục cần kiên nhẫn tháo gỡ",
            "Tránh nóng vội đốt cháy giai đoạn; rà soát kỹ từng chi tiết trước khi chốt việc.",
        ],

        // === 14. TUẦN & TRIỆT (DẤU ẤN CUNG) ===
        tuan: [
            "Tuần",
            "hoa",
            "trung",
            "Không Vong",
            "Tuần Trung Không Vong — ảnh hưởng mạnh suốt đời, nhất là hậu vận",
            "Làm giảm bớt sức mạnh chính tinh miếu vượng nhưng lại hóa giải hiệu quả hung tinh, sát tinh và làm sáng cung Vô Chính Diệu.",
        ],
        triet: [
            "Triệt",
            "kim",
            "trung",
            "Không Vong",
            "Triệt Lộ Không Vong — cản phá mạnh tiền vận (trước 30 tuổi), hậu vận giảm dần",
            "Tạo nhiều thử thách rèn giũa giai đoạn đầu đời, đặc biệt giảm uy lực sát tinh; từ trung niên trở đi đường đi thông thoáng dần.",
        ],
    };

    const STARS = {};
    Object.entries(RAW_STARS).forEach(([id, tuple]) => {
        STARS[id] = {
            id,
            name: tuple[0],
            element: tuple[1],
            category: tuple[2],
            group: tuple[3],
            short: tuple[4],
            desc: tuple[5],
        };
    });

    window.TuViData = {
        BRIGHTNESS_LABELS,
        ELEMENT_META,
        CUC_META,
        PALACES_META,
        THAN_CU_NOTES,
        STAR_BRIGHTNESS,
        STARS,
    };
})();
```
