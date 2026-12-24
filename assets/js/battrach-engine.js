// assets/js/battrach-engine.js
// Lõi Phong Thủy Bát Trạch Minh Cảnh (battrach.html):
// - Tính Cung Phi (Quái Mệnh) chuẩn mọi thế kỷ (Nam 5 -> Khôn, Nữ 5 -> Cấn), tự đổi năm Âm sinh trước Tết
// - Phối đầy đủ 8 Du Niên (Sinh Khí, Thiên Y, Diên Niên, Phục Vị, Họa Hại, Lục Sát, Ngũ Quỷ, Tuyệt Mệnh)
// - Quy đổi độ số la bàn (0°–359°) sang 8 Hướng & 24 Sơn Hướng chính xác
// - Phối công năng thực tế 6 không gian: Cửa chính, Bếp (Tọa Hung Hướng Cát), Bàn thờ, Giường ngủ, Bàn làm việc, WC
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";

    const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const KUA_META = {
        1: {
            kua: 1,
            name: "Khảm",
            hanzi: "坎",
            group: "dong",
            groupLabel: "Đông Tứ Mệnh",
            element: "water",
            elementVn: "Thủy",
            homeDir: "N",
        },
        2: {
            kua: 2,
            name: "Khôn",
            hanzi: "坤",
            group: "tay",
            groupLabel: "Tây Tứ Mệnh",
            element: "earth",
            elementVn: "Thổ",
            homeDir: "SW",
        },
        3: {
            kua: 3,
            name: "Chấn",
            hanzi: "震",
            group: "dong",
            groupLabel: "Đông Tứ Mệnh",
            element: "wood",
            elementVn: "Mộc",
            homeDir: "E",
        },
        4: {
            kua: 4,
            name: "Tốn",
            hanzi: "巽",
            group: "dong",
            groupLabel: "Đông Tứ Mệnh",
            element: "wood",
            elementVn: "Mộc",
            homeDir: "SE",
        },
        6: {
            kua: 6,
            name: "Càn",
            hanzi: "乾",
            group: "tay",
            groupLabel: "Tây Tứ Mệnh",
            element: "metal",
            elementVn: "Kim",
            homeDir: "NW",
        },
        7: {
            kua: 7,
            name: "Đoài",
            hanzi: "兌",
            group: "tay",
            groupLabel: "Tây Tứ Mệnh",
            element: "metal",
            elementVn: "Kim",
            homeDir: "W",
        },
        8: {
            kua: 8,
            name: "Cấn",
            hanzi: "艮",
            group: "tay",
            groupLabel: "Tây Tứ Mệnh",
            element: "earth",
            elementVn: "Thổ",
            homeDir: "NE",
        },
        9: {
            kua: 9,
            name: "Ly",
            hanzi: "離",
            group: "dong",
            groupLabel: "Đông Tứ Mệnh",
            element: "fire",
            elementVn: "Hỏa",
            homeDir: "S",
        },
    };

    // trigramLines: [hào sơ (trong), hào nhị (giữa), hào thượng (ngoài)] — 1 = Dương (nét liền), 0 = Âm (nét đứt)
    const DIRECTIONS = [
        { code: "N", name: "Chính Bắc", short: "Bắc", trigram: "Khảm", trigramHanzi: "坎", trigramLines: [0, 1, 0], centerDeg: 0, range: "337.5° – 22.5°" },
        { code: "NE", name: "Đông Bắc", short: "Đ.Bắc", trigram: "Cấn", trigramHanzi: "艮", trigramLines: [0, 0, 1], centerDeg: 45, range: "22.5° – 67.5°" },
        { code: "E", name: "Chính Đông", short: "Đông", trigram: "Chấn", trigramHanzi: "震", trigramLines: [1, 0, 0], centerDeg: 90, range: "67.5° – 112.5°" },
        { code: "SE", name: "Đông Nam", short: "Đ.Nam", trigram: "Tốn", trigramHanzi: "巽", trigramLines: [0, 1, 1], centerDeg: 135, range: "112.5° – 157.5°" },
        { code: "S", name: "Chính Nam", short: "Nam", trigram: "Ly", trigramHanzi: "離", trigramLines: [1, 0, 1], centerDeg: 180, range: "157.5° – 202.5°" },
        { code: "SW", name: "Tây Nam", short: "T.Nam", trigram: "Khôn", trigramHanzi: "坤", trigramLines: [0, 0, 0], centerDeg: 225, range: "202.5° – 247.5°" },
        { code: "W", name: "Chính Tây", short: "Tây", trigram: "Đoài", trigramHanzi: "兌", trigramLines: [1, 1, 0], centerDeg: 270, range: "247.5° – 292.5°" },
        { code: "NW", name: "Tây Bắc", short: "T.Bắc", trigram: "Càn", trigramHanzi: "乾", trigramLines: [1, 1, 1], centerDeg: 315, range: "292.5° – 337.5°" },
    ];

    const MOUNTAINS_24 = [
        { name: "Tý", dir: "N" },
        { name: "Quý", dir: "N" },
        { name: "Sửu", dir: "NE" },
        { name: "Cấn", dir: "NE" },
        { name: "Dần", dir: "NE" },
        { name: "Giáp", dir: "E" },
        { name: "Mão", dir: "E" },
        { name: "Ất", dir: "E" },
        { name: "Thìn", dir: "SE" },
        { name: "Tốn", dir: "SE" },
        { name: "Tỵ", dir: "SE" },
        { name: "Bính", dir: "S" },
        { name: "Ngọ", dir: "S" },
        { name: "Đinh", dir: "S" },
        { name: "Mùi", dir: "SW" },
        { name: "Khôn", dir: "SW" },
        { name: "Thân", dir: "SW" },
        { name: "Canh", dir: "W" },
        { name: "Dậu", dir: "W" },
        { name: "Tân", dir: "W" },
        { name: "Tuất", dir: "NW" },
        { name: "Càn", dir: "NW" },
        { name: "Hợi", dir: "NW" },
        { name: "Nhâm", dir: "N" },
    ];

    const STARS_INFO = {
        sinhkhi: {
            key: "sinhkhi",
            name: "Sinh Khí",
            star: "Tham Lang (Mộc)",
            isGood: true,
            rank: 1,
            short: "Tài lộc • Công danh",
            desc: "Cát tinh mạnh nhất về sinh sôi tài lộc, thăng tiến sự nghiệp và thu hút danh tiếng. Rất hợp làm hướng Cửa chính, phòng khách và bàn làm việc.",
            remedy: "Giữ phương vị này thông thoáng, sáng sủa, có thể đặt cây xanh hoặc vật phẩm tụ khí.",
        },
        thieny: {
            key: "thieny",
            name: "Thiên Y",
            star: "Cự Môn (Thổ)",
            isGood: true,
            rank: 2,
            short: "Sức khỏe • Quý nhân",
            desc: "Chủ về sức khỏe dồi dào, trường thọ, hay gặp quý nhân phò trợ. Rất hợp làm hướng phòng ngủ chính, hướng quay miệng bếp và phòng dưỡng sinh.",
            remedy: "Ưu tiên giữ sạch sẽ, yên tĩnh, ánh sáng dịu ấm để dưỡng khí trường.",
        },
        diennien: {
            key: "diennien",
            name: "Diên Niên",
            star: "Vũ Khúc (Kim)",
            isGood: true,
            rank: 3,
            short: "Gia đạo • Hòa thuận",
            desc: "Chủ về ổn định bền vững, tình cảm vợ chồng khăng khít, ngoại giao thuận lợi. Rất tốt cho Cửa chính, phòng ngủ vợ chồng và không gian sinh hoạt chung.",
            remedy: "Bố trí cân đối, hài hòa, tránh vật sắc nhọn chĩa thẳng vào phương vị này.",
        },
        phucvi: {
            key: "phucvi",
            name: "Phục Vị",
            star: "Tả Phù (Mộc)",
            isGood: true,
            rank: 4,
            short: "Tĩnh tâm • Học hành",
            desc: "Chủ về sự bình yên, củng cố sức mạnh tinh thần, thuận thi cử và nghiên cứu. Cực kỳ phù hợp đặt Bàn thờ, bàn học và góc làm việc tập trung.",
            remedy: "Giữ không gian gọn gàng, tĩnh lặng, hạn chế ồn ào hoặc kho chứa đồ bừa bộn.",
        },
        hoahai: {
            key: "hoahai",
            name: "Họa Hại",
            star: "Lộc Tồn (Thổ)",
            isGood: false,
            rank: 5,
            short: "Thị phi • Trở ngại nhỏ",
            desc: "Hung tinh mức nhẹ nhất trong Tứ Hung, dễ gây hao hụt lặt vặt hoặc lời ra tiếng vào. Phù hợp làm tọa đặt bếp (Tọa hung hướng cát) hoặc nhà kho.",
            remedy: "Nếu cửa chính gặp Họa Hại, nên đặt thảm chùi chân hành tương sinh, giữ lối vào sáng sủa và đặt bếp tọa hung hướng về Thiên Y / Sinh Khí để hóa giải.",
        },
        lucsat: {
            key: "lucsat",
            name: "Lục Sát",
            star: "Văn Khúc (Thủy)",
            isGood: false,
            rank: 6,
            short: "Bất hòa • Trắc trở",
            desc: "Chủ về xáo trộn tình cảm, dễ hiểu lầm trong quan hệ hoặc kiện tụng. Thích hợp bố trí khu vệ sinh, phòng giặt hoặc tọa bếp trấn sát.",
            remedy: "Tránh đặt phòng ngủ vợ chồng hoặc bàn thờ tại đây; nếu nhà hướng Lục Sát hãy xoay bếp nhìn về Diên Niên / Phục Vị và bố trí bình phong nhẹ sau cửa.",
        },
        nguquy: {
            key: "nguquy",
            name: "Ngũ Quỷ",
            star: "Liêm Trinh (Hỏa)",
            isGood: false,
            rank: 7,
            short: "Hao tài • Nóng nảy",
            desc: "Chủ về dễ nóng tính, trục trặc công việc hoặc hao tổn ngoài dự tính. Dùng rất hiệu quả làm tọa đặt Bếp nấu hoặc Nhà vệ sinh để lấy hỏa/thủy chế sát.",
            remedy: "Nếu cửa chính phạm Ngũ Quỷ, dùng nguyên tắc 'Đa cát thắng tiểu hung': đặt bếp tọa Ngũ Quỷ nhìn về Sinh Khí, và dùng màu sắc trung hòa ngũ hành ở sảnh vào.",
        },
        tuyetmenh: {
            key: "tuyetmenh",
            name: "Tuyệt Mệnh",
            star: "Phá Quân (Kim)",
            isGood: false,
            rank: 8,
            short: "Đại hung • Hao sức",
            desc: "Hung tinh nặng nhất về sức khỏe và bất ổn dài hạn. Tuyệt đối tránh đặt phòng ngủ, bàn thờ; nên dùng làm khu vệ sinh, nhà kho để trấn áp.",
            remedy: "Nếu nhà bắt buộc hướng Tuyệt Mệnh, nên mở thêm cửa phụ hướng Thiên Y/Sinh Khí (nếu được), xoay hướng bếp về Thiên Y và đối chiếu thêm Trạch Bàn Huyền Không Phi Tinh Vận 9.",
        },
    };

    const BAT_TRACH_MATRIX = {
        1: {
            SE: "sinhkhi",
            E: "thieny",
            S: "diennien",
            N: "phucvi",
            W: "hoahai",
            NW: "lucsat",
            NE: "nguquy",
            SW: "tuyetmenh",
        },
        2: {
            NE: "sinhkhi",
            W: "thieny",
            NW: "diennien",
            SW: "phucvi",
            E: "hoahai",
            S: "lucsat",
            SE: "nguquy",
            N: "tuyetmenh",
        },
        3: {
            S: "sinhkhi",
            N: "thieny",
            SE: "diennien",
            E: "phucvi",
            SW: "hoahai",
            NE: "lucsat",
            NW: "nguquy",
            W: "tuyetmenh",
        },
        4: {
            N: "sinhkhi",
            S: "thieny",
            E: "diennien",
            SE: "phucvi",
            NW: "hoahai",
            W: "lucsat",
            SW: "nguquy",
            NE: "tuyetmenh",
        },
        6: {
            W: "sinhkhi",
            NE: "thieny",
            SW: "diennien",
            NW: "phucvi",
            SE: "hoahai",
            N: "lucsat",
            E: "nguquy",
            S: "tuyetmenh",
        },
        7: {
            NW: "sinhkhi",
            SW: "thieny",
            NE: "diennien",
            W: "phucvi",
            N: "hoahai",
            SE: "lucsat",
            S: "nguquy",
            E: "tuyetmenh",
        },
        8: {
            SW: "sinhkhi",
            NW: "thieny",
            W: "diennien",
            NE: "phucvi",
            S: "hoahai",
            E: "lucsat",
            N: "nguquy",
            SE: "tuyetmenh",
        },
        9: {
            E: "sinhkhi",
            SE: "thieny",
            N: "diennien",
            S: "phucvi",
            NE: "hoahai",
            SW: "lucsat",
            W: "nguquy",
            NW: "tuyetmenh",
        },
    };

    const pad = (n) => String(n).padStart(2, "0");

    const normalizeDeg = (deg) => {
        const n = Number(deg);
        if (!Number.isFinite(n)) return 0;
        return ((Math.round(n) % 360) + 360) % 360;
    };

    const getCanChiYear = (year) => {
        const y = Number(year);
        return `${STEMS[(((y - 4) % 10) + 10) % 10]} ${BRANCHES[(((y - 4) % 12) + 12) % 12]}`;
    };

    const parseBirthInput = (raw) => {
        const text = String(raw || "").trim();
        if (!text) return null;

        if (/^\d{4}$/.test(text)) {
            const yr = Number(text);
            if (yr < 1920 || yr > 2100) return null;
            return {
                lunarYear: yr,
                solarStr: "",
                beforeTet: false,
                canChi: getCanChiYear(yr),
                note: `Năm sinh Âm lịch ${yr} (${getCanChiYear(yr)})`,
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
        const canChi = getCanChiYear(lunarYear);
        return {
            lunarYear,
            solarStr: `${pad(d)}/${pad(m)}/${y}`,
            beforeTet,
            canChi,
            note: beforeTet
                ? `DL ${pad(d)}/${pad(m)}/${y} (Sinh trước Tết → Âm lịch ${lunarYear} ${canChi})`
                : `DL ${pad(d)}/${pad(m)}/${y} → Âm lịch ${lunarYear} (${canChi})`,
        };
    };

    const getKuaInfo = (lunarYear, gender = "male") => {
        const y = Number(lunarYear);
        const s = ((((y - 1) % 9) + 9) % 9) + 1;
        let raw;
        if (gender === "female") {
            raw = (s + 4) % 9;
            if (raw === 0) raw = 9;
            if (raw === 5) raw = 8;
        } else {
            raw = (11 - s) % 9;
            if (raw === 0) raw = 9;
            if (raw === 5) raw = 2;
        }
        return {
            ...KUA_META[raw],
            lunarYear: y,
            canChi: getCanChiYear(y),
            gender: gender === "female" ? "female" : "male",
            genderLabel: gender === "female" ? "Nữ mạng" : "Nam mạng",
        };
    };

    const getDirectionByDegree = (deg) => {
        const d = normalizeDeg(deg);
        const dirIdx = Math.floor(((d + 22.5) % 360) / 45);
        const mtnIdx = Math.floor(((d + 7.5) % 360) / 15);
        const facingDir = DIRECTIONS[dirIdx];
        const sittingDir = DIRECTIONS[(dirIdx + 4) % 8];
        const facingMtn = MOUNTAINS_24[mtnIdx];
        const sittingMtn = MOUNTAINS_24[(mtnIdx + 12) % 24];

        return {
            deg: d,
            facingDir,
            sittingDir,
            facingMtn: facingMtn.name,
            sittingMtn: sittingMtn.name,
            label24: `Tọa ${sittingMtn.name} hướng ${facingMtn.name}`,
        };
    };

    const analyzeBatTrach = (lunarYear, gender = "male", facingDeg = 180) => {
        const kua = getKuaInfo(lunarYear, gender);
        const matrix = BAT_TRACH_MATRIX[kua.kua];
        const compass = getDirectionByDegree(facingDeg);

        const sectors = DIRECTIONS.map((dir) => {
            const starKey = matrix[dir.code];
            const star = STARS_INFO[starKey];
            return {
                ...dir,
                ...star,
                dirName: dir.name,
                starName: star.name,
                isCurrentFacing: dir.code === compass.facingDir.code,
            };
        });

        const goodSectors = sectors.filter((s) => s.isGood).sort((a, b) => a.rank - b.rank);
        const badSectors = sectors.filter((s) => !s.isGood).sort((a, b) => a.rank - b.rank);
        const facingResult = sectors.find((s) => s.code === compass.facingDir.code);
        const sittingResult = sectors.find((s) => s.code === compass.sittingDir.code);

        const byKey = {};
        sectors.forEach((s) => {
            byKey[s.key] = s;
        });

        const rooms = [
            {
                id: "door",
                title: "Cửa Chính (Môn)",
                rule: "Nạp khí trực tiếp — Ưu tiên hướng Cát",
                best: `${byKey.sinhkhi.dirName} (Sinh Khí) • ${byKey.diennien.dirName} (Diên Niên) • ${byKey.thieny.dirName} (Thiên Y)`,
                status: facingResult.isGood ? "good" : "bad",
                note: facingResult.isGood
                    ? `Hướng nhà hiện tại (${compass.facingDir.name} — ${facingResult.starName}) hợp bản mệnh ${kua.groupLabel}, đón cát khí rất tốt.`
                    : `Hướng nhà hiện tại (${compass.facingDir.name}) phạm ${facingResult.starName}. ${facingResult.remedy}`,
            },
            {
                id: "kitchen",
                title: "Bếp Nấu (Táo)",
                rule: "Tọa Hung Hướng Cát (Đốt điềm xấu, đón khí lành)",
                best: `Đặt bếp tại ${byKey.nguquy.dirName} / ${byKey.hoahai.dirName}, quay mặt bếp về ${byKey.thieny.dirName} (Thiên Y) hoặc ${byKey.sinhkhi.dirName} (Sinh Khí)`,
                status: "good",
                note: "Táo quân dùng Hỏa khí trấn áp cung Hung và quay miệng bếp (lưng người đứng nấu quay về hướng Cát) để đón vượng khí sức khỏe, tài lộc.",
            },
            {
                id: "altar",
                title: "Bàn Thờ Gia Tiên",
                rule: "Tọa Cát Hướng Cát — Trang nghiêm, tĩnh tại",
                best: `${byKey.phucvi.dirName} (Phục Vị) • ${byKey.sinhkhi.dirName} (Sinh Khí) • ${byKey.diennien.dirName} (Diên Niên)`,
                status: "good",
                note: "Lưng bàn thờ tựa tường vững chắc, tránh dựa sát tường nhà vệ sinh hoặc đặt đối diện trực tiếp cửa phòng ngủ.",
            },
            {
                id: "bed",
                title: "Phòng Ngủ & Giường Ngủ",
                rule: "Dưỡng khí trường — Ưu tiên Thiên Y & Diên Niên",
                best: `${byKey.thieny.dirName} (Thiên Y) • ${byKey.diennien.dirName} (Diên Niên) • ${byKey.phucvi.dirName} (Phục Vị)`,
                status: "good",
                note: "Đặt phòng ngủ tại phương vị Cát, đầu giường kê sát tường đặc, tránh xà ngang đè đỉnh đầu hoặc gương soi thẳng giường.",
            },
            {
                id: "desk",
                title: "Bàn Làm Việc / Học Tập",
                rule: "Kích hoạt công danh, minh mẫn",
                best: `Quay mặt về ${byKey.sinhkhi.dirName} (Sinh Khí) hoặc ${byKey.phucvi.dirName} (Phục Vị)`,
                status: "good",
                note: "Sau lưng ghế có điểm tựa (tường hoặc tủ sách), trước mặt thoáng rộng để đón quý nhân và tăng khả năng tập trung.",
            },
            {
                id: "wc",
                title: "Nhà Vệ Sinh / Nhà Kho",
                rule: "Tọa Hung Trấn Sát (Lấy độc trị độc)",
                best: `${byKey.tuyetmenh.dirName} (Tuyệt Mệnh) • ${byKey.nguquy.dirName} (Ngũ Quỷ) • ${byKey.lucsat.dirName} (Lục Sát)`,
                status: "good",
                note: "Tuyệt đối tránh đặt WC tại Trung cung (giữa nhà) và hạn chế đặt tại các cung Sinh Khí / Thiên Y để tránh làm tổn hao tài lộc.",
            },
        ];

        return {
            kua,
            compass,
            facingResult,
            sittingResult,
            sectors,
            goodSectors,
            badSectors,
            rooms,
        };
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

    window.BatTrachEngine = {
        DIRECTIONS,
        MOUNTAINS_24,
        normalizeDeg,
        parseBirthInput,
        getKuaInfo,
        getDirectionByDegree,
        analyzeBatTrach,
        getProfileAndFamily,
    };
})();
