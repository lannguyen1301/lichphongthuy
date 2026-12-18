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
    // Chuẩn Nam Phái Tân Biên: "Giáp Mậu Canh ngưu dương (Sửu 1 / Mùi 7), Lục Tân phùng mã hổ (Ngọ 6 / Dần 2)"
    const THIEN_KHOI_BY_CAN = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3];
    const THIEN_VIET_BY_CAN = [7, 8, 9, 9, 7, 8, 7, 2, 5, 5];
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
        placeStar("hoa_tinh", thGroup.hoaStart + hourChiIdx * dir);
        placeStar("linh_tinh", thGroup.linhStart - hourChiIdx * dir);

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
