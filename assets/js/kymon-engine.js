/**
 * KyMonEngine - Lõi toán học Kỳ Môn Độn Giáp (Client-side & Node.js)
 * Trường phái: Thời Gia Kỳ Môn — Chuyển Bàn (转盘) — Định Cục Sách Bổ Pháp (拆补法)
 * Quy chuẩn:
 *   - Thiên văn 24 Tiết Khí theo kinh độ Mặt Trời thực tế GMT+7 (Jean Meeus, đồng bộ phitinh-engine.js)
 *   - Giờ Tý muộn (23:00–23:59) chuyển Can Chi Ngày & Phù Đầu sang ngày kế tiếp
 *   - Trung Cung 5 Ký Khôn Nhị Cung (Thiên Cầm đi cùng Thiên Nhuế, Trực Sử là Tử Môn)
 *   - Đủ 100 Thập Can Khắc Ứng, Tuần Không (Giờ & Ngày), Dịch Mã, Môn Bức, Kích Hình, Nhập Mộ,
 *     Phục Ngâm / Phản Ngâm, chấm điểm 8 Cửa, phân tích 10 Dụng Thần sự việc & đối chiếu SĐT.
 */
(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.KyMonEngine = factory();
    }
})(typeof self !== "undefined" ? self : this, function () {
    "use strict";

    var _cache = {
        kymonData: null,
        loadingPromise: null
    };

    // =========================================================================
    // 1. CONSTANTS & CLASSICAL TABLES
    // =========================================================================

    var CAN_NAMES = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    var CHI_NAMES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    // Lục Nghi Tam Kỳ (thứ tự an Địa Bàn 9 cung)
    var LUCK_STEM_SEQ = ["Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý", "Đinh", "Bính", "Ất"];

    // Thứ tự 8 cung ngoại vi theo chiều kim đồng hồ Lạc Thư
    var OUTER_RING = [1, 8, 3, 4, 9, 2, 7, 6];

    // Thứ tự hiển thị lưới 3x3 (Nam trên, Bắc dưới — chuẩn phương Đông, đồng bộ Phi Tinh)
    var GRID_LUOSHU_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6];

    var ELEMENTS_VI = {
        wood: "Mộc",
        fire: "Hỏa",
        earth: "Thổ",
        metal: "Kim",
        water: "Thủy"
    };

    var GEN_MAP = {
        wood: "fire",
        fire: "earth",
        earth: "metal",
        metal: "water",
        water: "wood"
    };

    var CTRL_MAP = {
        wood: "earth",
        earth: "water",
        water: "fire",
        fire: "metal",
        metal: "wood"
    };

    var STEM_SLUG_TO_VI = {
        giap: "Giáp", at: "Ất", binh: "Bính", dinh: "Đinh", mau: "Mậu",
        ky: "Kỷ", canh: "Canh", tan: "Tân", nham: "Nhâm", quy: "Quý"
    };

    var STEM_ELEMENTS = {
        "Giáp": "wood", "Ất": "wood",
        "Bính": "fire", "Đinh": "fire",
        "Mậu": "earth", "Kỷ": "earth",
        "Canh": "metal", "Tân": "metal",
        "Nhâm": "water", "Quý": "water"
    };

    // 9 Cung Lạc Thư & Phương vị chuẩn
    var PALACES = {
        1: { num: 1, id: "N",  trigram: "Khảm", dir: "Chính Bắc", element: "water", branches: [0] },
        2: { num: 2, id: "SW", trigram: "Khôn", dir: "Tây Nam",   element: "earth", branches: [7, 8] },
        3: { num: 3, id: "E",  trigram: "Chấn", dir: "Chính Đông", element: "wood", branches: [3] },
        4: { num: 4, id: "SE", trigram: "Tốn",  dir: "Đông Nam",  element: "wood",  branches: [4, 5] },
        5: { num: 5, id: "C",  trigram: "Trung", dir: "Trung Cung", element: "earth", branches: [] },
        6: { num: 6, id: "NW", trigram: "Càn",  dir: "Tây Bắc",   element: "metal", branches: [10, 11] },
        7: { num: 7, id: "W",  trigram: "Đoài", dir: "Chính Tây", element: "metal", branches: [9] },
        8: { num: 8, id: "NE", trigram: "Cấn",  dir: "Đông Bắc",  element: "earth", branches: [1, 2] },
        9: { num: 9, id: "S",  trigram: "Ly",   dir: "Chính Nam", element: "fire",  branches: [6] }
    };

    // Ánh xạ 12 Địa Chi -> Cung Lạc Thư
    var BRANCH_TO_PALACE = {
        0: 1,  // Tý -> Khảm 1
        1: 8,  // Sửu -> Cấn 8
        2: 8,  // Dần -> Cấn 8
        3: 3,  // Mão -> Chấn 3
        4: 4,  // Thìn -> Tốn 4
        5: 4,  // Tỵ -> Tốn 4
        6: 9,  // Ngọ -> Ly 9
        7: 2,  // Mùi -> Khôn 2
        8: 2,  // Thân -> Khôn 2
        9: 7,  // Dậu -> Đoài 7
        10: 6, // Tuất -> Càn 6
        11: 6  // Hợi -> Càn 6
    };

    // Lục Giáp Tuần Thủ -> Lục Nghi ẩn Giáp
    var XUN_LEAD_BY_BRANCH = {
        0:  { name: "Giáp Tý",   stem: "Mậu" },
        10: { name: "Giáp Tuất", stem: "Kỷ" },
        8:  { name: "Giáp Thân", stem: "Canh" },
        6:  { name: "Giáp Ngọ",  stem: "Tân" },
        4:  { name: "Giáp Thìn", stem: "Nhâm" },
        2:  { name: "Giáp Dần",  stem: "Quý" }
    };

    // Thứ tự 8 Thần chuẩn Chuyển Bàn
    var DEITY_ID_ORDER = [
        "truc_phu", "dang_xa", "thai_am", "luc_hop",
        "bach_ho", "huyen_vu", "cuu_dia", "cuu_thien"
    ];

    // Bảng Kích Hình của Lục Nghi (Thiên Bàn) tại cung Lạc Thư
    var KICH_HINH_PALACE = {
        "Mậu":  3, // Giáp Tý Mậu tại Chấn 3 (Tý hình Mão)
        "Kỷ":   2, // Giáp Tuất Kỷ tại Khôn 2 (Tuất hình Mùi)
        "Canh": 8, // Giáp Thân Canh tại Cấn 8 (Thân hình Dần)
        "Tân":  9, // Giáp Ngọ Tân tại Ly 9 (Ngọ tự hình)
        "Nhâm": 4, // Giáp Thìn Nhâm tại Tốn 4 (Thìn tự hình)
        "Quý":  4  // Giáp Dần Quý tại Tốn 4 (Dần hình Tỵ)
    };

    // Bảng Nhập Mộ của Thiên Can tại 4 cung Tứ Khố (Càn 6, Cấn 8, Tốn 4, Khôn 2)
    var NHAP_MO_PALACE = {
        "Ất":   2, // Mùi (Khôn 2)
        "Bính": 6, // Tuất (Càn 6)
        "Đinh": 8, // Sửu (Cấn 8)
        "Mậu":  6, // Tuất (Càn 6)
        "Kỷ":   8, // Sửu (Cấn 8)
        "Canh": 8, // Sửu (Cấn 8)
        "Tân":  4, // Thìn (Tốn 4)
        "Nhâm": 4, // Thìn (Tốn 4)
        "Quý":  2  // Mùi (Khôn 2)
    };

    // Bảng Dịch Mã theo Địa Chi Giờ (Tam Hợp -> Chi đối xung của chi đầu)
    // Thân-Tý-Thìn -> Dần (2); Dần-Ngọ-Tuất -> Thân (8); Tỵ-Dậu-Sửu -> Hợi (11); Hợi-Mão-Mùi -> Tỵ (5)
    var DICH_MA_BY_BRANCH = {
        8: 2, 0: 2, 4: 2,
        2: 8, 6: 8, 10: 8,
        5: 11, 9: 11, 1: 11,
        11: 5, 3: 5, 7: 5
    };

    var YUAN_LABELS = ["Thượng Nguyên", "Trung Nguyên", "Hạ Nguyên"];

    // =========================================================================
    // 2. DATA LOADING & HELPERS
    // =========================================================================

    function setData(kymonData) {
        if (kymonData) _cache.kymonData = kymonData;
    }

    function isReady() {
        return !!_cache.kymonData;
    }

    function init(options) {
        var opts = options || {};
        if (opts.kymonData) setData(opts.kymonData);
        if (_cache.kymonData) return Promise.resolve(_cache.kymonData);
        if (_cache.loadingPromise) return _cache.loadingPromise;

        var url = opts.kymonDataUrl || "./api/kymon-data.json";
        if (typeof fetch !== "function") {
            return Promise.reject(new Error("KyMonEngine.init cần fetch hoặc gọi KyMonEngine.setData()."));
        }

        _cache.loadingPromise = fetch(url)
            .then(function (r) {
                if (!r.ok) throw new Error("Không tải được " + url);
                return r.json();
            })
            .then(function (json) {
                _cache.kymonData = json;
                return json;
            })
            .catch(function (err) {
                _cache.loadingPromise = null;
                throw err;
            });

        return _cache.loadingPromise;
    }

    function normDeg(deg) {
        return ((Number(deg) % 360) + 360) % 360;
    }

    function modPos(n, m) {
        return ((n % m) + m) % m;
    }

    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }

    function getElementRelation(fromEl, toEl) {
        if (!fromEl || !toEl) return { type: "neutral", label: "Bình hòa" };
        if (fromEl === toEl) return { type: "same", label: "Tỷ hòa (đồng hành)" };
        if (GEN_MAP[fromEl] === toEl) return { type: "generate", label: "Tương sinh (tốt)" };
        if (GEN_MAP[toEl] === fromEl) return { type: "generated_by", label: "Được sinh trợ (rất tốt)" };
        if (CTRL_MAP[fromEl] === toEl) return { type: "control", label: "Tương khắc (hao tổn)" };
        return { type: "controlled_by", label: "Bị khắc chế (bất lợi)" };
    }

    // =========================================================================
    // 3. ASTRONOMY (JEAN MEEUS GMT+7) & FOUR PILLARS
    // =========================================================================

    function toJDN(day, month, year) {
        var a = Math.floor((14 - month) / 12);
        var y = year + 4800 - a;
        var m = month + 12 * a - 3;
        return (
            day +
            Math.floor((153 * m + 2) / 5) +
            365 * y +
            Math.floor(y / 4) -
            Math.floor(y / 100) +
            Math.floor(y / 400) -
            32045
        );
    }

    function toJulianDayUTC(year, month, day, hour, minute, tzOffset) {
        var h = hour != null ? Number(hour) : 12;
        var mi = minute != null ? Number(minute) : 0;
        var tz = tzOffset != null ? Number(tzOffset) : 7;
        var utcMs = Date.UTC(year, month - 1, day, h, mi, 0) - tz * 3600000;
        return utcMs / 86400000 + 2440587.5;
    }

    function getSunLongitudeDeg(jd) {
        var T = (jd - 2451545.0) / 36525.0;
        var T2 = T * T;
        var dr = Math.PI / 180;
        var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T2;
        var M = 357.52911 + 35999.05029 * T - 0.0001537 * T2;
        var Mrad = M * dr;
        var C =
            (1.914602 - 0.004817 * T - 0.000014 * T2) * Math.sin(Mrad) +
            (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
            0.000289 * Math.sin(3 * Mrad);
        var trueLong = L0 + C;
        var omega = 125.04 - 1934.136 * T;
        var appLong = trueLong - 0.00569 - 0.00478 * Math.sin(omega * dr);
        return normDeg(appLong);
    }

    function findSolarTermJD(targetDeg, jdGuess) {
        var jd = jdGuess;
        for (var i = 0; i < 10; i++) {
            var lon = getSunLongitudeDeg(jd);
            var diff = targetDeg - lon;
            if (diff > 180) diff -= 360;
            if (diff < -180) diff += 360;
            jd += diff * (365.2422 / 360);
            if (Math.abs(diff) < 0.00005) break;
        }
        return jd;
    }

    function computeFourPillars(inputDate, hour24, minute) {
        var year, month, day, h, min;
        if (inputDate && typeof inputDate === "object" && !(inputDate instanceof Date) && inputDate.year) {
            year = Number(inputDate.year);
            month = Number(inputDate.month);
            day = Number(inputDate.day);
            h = inputDate.hour != null ? Number(inputDate.hour) : (hour24 != null ? Number(hour24) : 12);
            min = inputDate.minute != null ? Number(inputDate.minute) : (minute != null ? Number(minute) : 0);
        } else {
            var d = inputDate instanceof Date ? inputDate : new Date();
            year = d.getFullYear();
            month = d.getMonth() + 1;
            day = d.getDate();
            h = hour24 != null ? Number(hour24) : d.getHours();
            min = minute != null ? Number(minute) : d.getMinutes();
        }

        // 23:00–23:59 là Giờ Tý muộn -> đổi sang Can Chi Ngày kế tiếp (đồng bộ phitinh-engine.js)
        var isLateRat = h >= 23;
        var hourChiIdx = Math.floor(((h + 1) % 24) / 2); // 0=Tý .. 11=Hợi

        var jdNow = toJulianDayUTC(year, month, day, h, min, 7);
        var sunLon = getSunLongitudeDeg(jdNow);

        // Năm Phong Thủy đổi tại Lập Xuân (315°)
        var lapXuanJD = findSolarTermJD(315, toJulianDayUTC(year, 2, 4, 12, 0, 7));
        var fsYear = jdNow < lapXuanJD ? year - 1 : year;

        var yearCanIdx = modPos(fsYear - 4, 10);
        var yearChiIdx = modPos(fsYear - 4, 12);

        // Tháng Phong Thủy theo 12 Tiết Lệnh (Lập Xuân 315° = Tháng 1 Dần)
        var shiftedLon = normDeg(sunLon - 315);
        var fsMonthNum = Math.floor(shiftedLon / 30) + 1; // 1..12
        var monthChiIdx = (fsMonthNum + 1) % 12;
        var monthCanIdx = ((yearCanIdx % 5) * 2 + 2 + (fsMonthNum - 1)) % 10;

        // Ngày Can Chi
        var baseJDN = toJDN(day, month, year) + (isLateRat ? 1 : 0);
        var dayCanIdx = modPos(baseJDN + 9, 10);
        var dayChiIdx = modPos(baseJDN + 1, 12);
        var daySexagenary = modPos(baseJDN + 49, 60); // 0 = Giáp Tý

        // Giờ Can Chi (Ngũ Thử Độn)
        var hourCanIdx = ((dayCanIdx % 5) * 2 + hourChiIdx) % 10;

        return {
            solar: { year: year, month: month, day: day, hour: h, minute: min, isLateRat: isLateRat },
            jdNow: jdNow,
            sunLon: sunLon,
            fsYear: fsYear,
            fsMonthNum: fsMonthNum,
            daySexagenary: daySexagenary,
            pillars: {
                year:  { canIdx: yearCanIdx,  chiIdx: yearChiIdx,  can: CAN_NAMES[yearCanIdx],  chi: CHI_NAMES[yearChiIdx],  label: CAN_NAMES[yearCanIdx] + " " + CHI_NAMES[yearChiIdx] },
                month: { canIdx: monthCanIdx, chiIdx: monthChiIdx, can: CAN_NAMES[monthCanIdx], chi: CHI_NAMES[monthChiIdx], label: CAN_NAMES[monthCanIdx] + " " + CHI_NAMES[monthChiIdx] },
                day:   { canIdx: dayCanIdx,   chiIdx: dayChiIdx,   can: CAN_NAMES[dayCanIdx],   chi: CHI_NAMES[dayChiIdx],   label: CAN_NAMES[dayCanIdx] + " " + CHI_NAMES[dayChiIdx] },
                hour:  { canIdx: hourCanIdx,  chiIdx: hourChiIdx,  can: CAN_NAMES[hourCanIdx],  chi: CHI_NAMES[hourChiIdx],  label: CAN_NAMES[hourCanIdx] + " " + CHI_NAMES[hourChiIdx] }
            }
        };
    }

    // =========================================================================
    // 4. DATA INDEXING FROM api/kymon-data.json
    // =========================================================================

    function indexKyMonData(data) {
        var termByLon = {};
        var juMap = data.juBySolarTerm || {};
        var termKeys = Object.keys(juMap);
        for (var i = 0; i < termKeys.length; i++) {
            var tk = termKeys[i];
            var entry = juMap[tk];
            if (entry && entry.sunLon != null) {
                termByLon[Number(entry.sunLon)] = {
                    key: tk,
                    name: entry.name,
                    sunLon: Number(entry.sunLon),
                    dun: entry.dun,
                    ju: entry.ju
                };
            }
        }

        var gateByPalace = {};
        var gateById = {};
        var gates = data.gates8 || [];
        for (var g = 0; g < gates.length; g++) {
            gateByPalace[Number(gates[g].originPalace)] = gates[g];
            gateById[gates[g].id] = gates[g];
        }

        var starByPalace = {};
        var starById = {};
        var stars = data.stars9 || [];
        for (var s = 0; s < stars.length; s++) {
            starByPalace[Number(stars[s].originPalace)] = stars[s];
            starById[stars[s].id] = stars[s];
        }

        var deityById = {};
        var deities = data.deities8 || [];
        for (var d = 0; d < deities.length; d++) {
            deityById[deities[d].id] = deities[d];
        }

        return {
            termByLon: termByLon,
            gateByPalace: gateByPalace,
            gateById: gateById,
            starByPalace: starByPalace,
            starById: starById,
            deityById: deityById,
            stemInteractions: data.stemInteractions || {},
            purposeMap: data.purposeMap || []
        };
    }

    function getVoidInfo(canIdx, chiIdx) {
        var xunBranchIdx = modPos(chiIdx - canIdx, 12);
        var v1 = (xunBranchIdx + 10) % 12;
        var v2 = (xunBranchIdx + 11) % 12;
        var p1 = BRANCH_TO_PALACE[v1];
        var p2 = BRANCH_TO_PALACE[v2];
        var palaces = p1 === p2 ? [p1] : [p1, p2];
        return {
            branches: [CHI_NAMES[v1], CHI_NAMES[v2]],
            branchIndices: [v1, v2],
            palaces: palaces
        };
    }

    // =========================================================================
    // 5. CORE CHART BUILDER (THỜI GIA CHUYỂN BÀN - SÁCH BỔ PHÁP - KÝ KHÔN 2)
    // =========================================================================

    function buildChart(inputDate, options) {
        var opts = options || {};
        var data = opts.kymonData || _cache.kymonData;
        if (!data) {
            throw new Error("Chưa nạp dữ liệu api/kymon-data.json. Hãy gọi KyMonEngine.init() hoặc truyền options.kymonData.");
        }

        var idx = indexKyMonData(data);
        var fp = computeFourPillars(inputDate, opts.hour, opts.minute);

        // 1. Xác định 24 Tiết Khí & Phép Định Cục Sách Bổ Pháp
        var termLon = Math.floor(fp.sunLon / 15) * 15;
        var solarTerm = idx.termByLon[termLon] || idx.termByLon[270];

        // Phù Đầu (Giáp/Kỷ gần nhất đứng trước) & Thượng(0) / Trung(1) / Hạ Nguyên(2)
        var fuTouIdx = fp.daySexagenary - (fp.daySexagenary % 5);
        var fuTouCanIdx = fuTouIdx % 10;
        var fuTouChiIdx = fuTouIdx % 12;
        var fuTouLabel = CAN_NAMES[fuTouCanIdx] + " " + CHI_NAMES[fuTouChiIdx];

        var yuanIdx = Math.floor((fp.daySexagenary % 15) / 5); // 0=Thượng (Tứ Chính), 1=Trung (Tứ Sinh), 2=Hạ (Tứ Mộ)
        var isYangDun = solarTerm.dun === "yang";
        var juNumber = solarTerm.ju[yuanIdx];

        // 2. An Địa Bàn Lục Nghi Tam Kỳ (Dương thuận 1->9, Âm nghịch 9->1)
        var earthPlate = {};
        var earthStemToPalace = {};
        for (var i = 0; i < 9; i++) {
            var pNum = isYangDun
                ? ((juNumber - 1 + i) % 9) + 1
                : modPos(juNumber - 1 - i, 9) + 1;
            var stemName = LUCK_STEM_SEQ[i];
            earthPlate[pNum] = stemName;
            earthStemToPalace[stemName] = pNum;
        }

        // 3. Tuần Thủ Giờ, Trực Phù & Trực Sử (Trung Cung 5 Ký Khôn 2)
        var hCanIdx = fp.pillars.hour.canIdx;
        var hChiIdx = fp.pillars.hour.chiIdx;
        var hourXunBranchIdx = modPos(hChiIdx - hCanIdx, 12);
        var xunLead = XUN_LEAD_BY_BRANCH[hourXunBranchIdx];
        var xunPalace = earthStemToPalace[xunLead.stem];
        var xunRingPalace = xunPalace === 5 ? 2 : xunPalace;

        // Trực Phù: sao gốc tại xunPalace (nếu cung 5 -> Thiên Cầm 5, đi kèm Thiên Nhuế 2)
        var zhiFuStar = idx.starByPalace[xunPalace];
        var centerStarMeta = idx.starByPalace[5];
        // Trực Sử: cửa gốc tại xunPalace (nếu cung 5 -> Tử Môn gốc cung 2)
        var zhiShiGate = idx.gateByPalace[xunRingPalace];

        // 4. Tìm cung rơi của Trực Phù (theo Can Giờ trên Địa Bàn; nếu Can Giờ là Giáp -> dùng Nghi Tuần Thủ)
        var activeHourStem = hCanIdx === 0 ? xunLead.stem : fp.pillars.hour.can;
        var zhiFuTargetRawPalace = earthStemToPalace[activeHourStem];
        var zhiFuTargetRingPalace = zhiFuTargetRawPalace === 5 ? 2 : zhiFuTargetRawPalace;

        // 5. Chuyển Bàn Thiên Bàn & Cửu Tinh theo vòng ngoại vi OUTER_RING (thuận chiều kim đồng hồ)
        var starSrcIdx = OUTER_RING.indexOf(xunRingPalace);
        var starDstIdx = OUTER_RING.indexOf(zhiFuTargetRingPalace);

        var heavenPlate = {};
        var starPlate = {};
        var attachedCenterPalace = 2; // cung mà Thiên Cầm 5 + Can Địa Bàn cung 5 đáp xuống cùng Thiên Nhuế 2

        for (var sk = 0; sk < 8; sk++) {
            var origP = OUTER_RING[(starSrcIdx + sk) % 8];
            var dstP = OUTER_RING[(starDstIdx + sk) % 8];
            starPlate[dstP] = idx.starByPalace[origP];
            heavenPlate[dstP] = earthPlate[origP];
            if (origP === 2) {
                attachedCenterPalace = dstP;
            }
        }
        // Trung cung 5 giữ nguyên Địa Bàn (Ký Khôn 2)
        heavenPlate[5] = earthPlate[5];
        starPlate[5] = centerStarMeta;

        // 6. Chuyển Bàn Bát Môn (đếm số bước từ Tuần Thủ trên cửu cung: Dương thuận, Âm nghịch)
        var stepsFromXun = hCanIdx; // 0..9
        var zhiShiTargetRawPalace = isYangDun
            ? ((xunPalace - 1 + stepsFromXun) % 9) + 1
            : modPos(xunPalace - 1 - stepsFromXun, 9) + 1;
        var zhiShiTargetRingPalace = zhiShiTargetRawPalace === 5 ? 2 : zhiShiTargetRawPalace;

        var gateSrcIdx = OUTER_RING.indexOf(xunRingPalace);
        var gateDstIdx = OUTER_RING.indexOf(zhiShiTargetRingPalace);
        var gatePlate = {};
        for (var gk = 0; gk < 8; gk++) {
            var origGateP = OUTER_RING[(gateSrcIdx + gk) % 8];
            var dstGateP = OUTER_RING[(gateDstIdx + gk) % 8];
            gatePlate[dstGateP] = idx.gateByPalace[origGateP];
        }
        gatePlate[5] = null;

        // 7. An Bát Thần từ cung Trực Phù đáp xuống (Dương Độn thuận vòng ngoại vi, Âm Độn nghịch vòng ngoại vi)
        var deityPlate = {};
        for (var dk = 0; dk < 8; dk++) {
            var dRingIdx = isYangDun
                ? (starDstIdx + dk) % 8
                : modPos(starDstIdx - dk, 8);
            var dstDeityP = OUTER_RING[dRingIdx];
            deityPlate[dstDeityP] = idx.deityById[DEITY_ID_ORDER[dk]];
        }
        deityPlate[5] = null;

        // 8. Tuần Không (Giờ & Ngày) và Dịch Mã (theo Chi Giờ)
        var hourVoid = getVoidInfo(hCanIdx, hChiIdx);
        var dayVoid = getVoidInfo(fp.pillars.day.canIdx, fp.pillars.day.chiIdx);

        var horseBranchIdx = DICH_MA_BY_BRANCH[hChiIdx];
        var horsePalace = BRANCH_TO_PALACE[horseBranchIdx];

        // 9. Kiểm tra Phục Ngâm / Phản Ngâm toàn bàn
        var isStarFuYin = OUTER_RING.every(function (p) {
            return starPlate[p] && Number(starPlate[p].originPalace) === p;
        });
        var isStarFanYin = OUTER_RING.every(function (p) {
            return starPlate[p] && (Number(starPlate[p].originPalace) + p === 10);
        });
        var isGateFuYin = OUTER_RING.every(function (p) {
            return gatePlate[p] && Number(gatePlate[p].originPalace) === p;
        });
        var isGateFanYin = OUTER_RING.every(function (p) {
            return gatePlate[p] && (Number(gatePlate[p].originPalace) + p === 10);
        });

        // 10. Xây dựng chi tiết 9 cung (theo thứ tự lưới 3x3: 4,9,2 / 3,5,7 / 8,1,6)
        var dayStem = fp.pillars.day.can === "Giáp" ? XUN_LEAD_BY_BRANCH[modPos(fp.pillars.day.chiIdx - fp.pillars.day.canIdx, 12)].stem : fp.pillars.day.can;
        var hourStemEffective = activeHourStem;

        var palacesByNum = {};
        var cells = [];
        var gateRankings = [];
        var formations = [];

        if (isStarFuYin && isGateFuYin) {
            formations.push({ code: "toan_phuc_ngam", label: "Toàn Bàn Phục Ngâm", tone: "warn", desc: "Cả Cửu Tinh và Bát Môn đều phục vị nguyên bàn — thích hợp giữ thế tĩnh, nội bộ, không lợi khởi sự nóng vội." });
        } else {
            if (isStarFuYin) formations.push({ code: "tinh_phuc_ngam", label: "Tinh Bàn Phục Ngâm", tone: "warn", desc: "Cửu Tinh đứng nguyên bản cung — sự việc tiến triển chậm, cần kiên nhẫn." });
            if (isGateFuYin) formations.push({ code: "mon_phuc_ngam", label: "Môn Bàn Phục Ngâm", tone: "warn", desc: "Bát Môn đứng nguyên bản cung — hành động dễ chững lại hoặc lặp lại." });
        }

        if (isStarFanYin && isGateFanYin) {
            formations.push({ code: "toan_phan_ngam", label: "Toàn Bàn Phản Ngâm", tone: "bad", desc: "Cả Tinh và Môn đều rơi cung đối xung — biến động cực nhanh, dễ đảo chiều, nên chốt ngắn gọn." });
        } else {
            if (isStarFanYin) formations.push({ code: "tinh_phan_ngam", label: "Tinh Bàn Phản Ngâm", tone: "warn", desc: "Cửu Tinh đối xung bản cung — khách quan thay đổi bất ngờ." });
            if (isGateFanYin) formations.push({ code: "mon_phan_ngam", label: "Môn Bàn Phản Ngâm", tone: "warn", desc: "Bát Môn đối xung bản cung — dễ đi rồi quay lại, kế hoạch hay đảo hướng." });
        }

        for (var ci = 0; ci < GRID_LUOSHU_ORDER.length; ci++) {
            var num = GRID_LUOSHU_ORDER[ci];
            var pMeta = PALACES[num];
            var hStem = heavenPlate[num];
            var eStem = earthPlate[num];
            var star = starPlate[num];
            var gate = gatePlate[num];
            var deity = deityPlate[num];
            var carriesCenter = (num === attachedCenterPalace);
            var attachedStem = carriesCenter ? earthPlate[5] : null;

            var interKey = hStem + "-" + eStem;
            var interaction = idx.stemInteractions[interKey] || {
                name: interKey,
                tone: "neutral",
                desc: "Tổ hợp Thiên Bàn " + hStem + " gia Địa Bàn " + eStem + "."
            };

            var attachedInteraction = null;
            if (carriesCenter && attachedStem) {
                var attKey = attachedStem + "-" + eStem;
                attachedInteraction = idx.stemInteractions[attKey] || null;
            }

            // Trạng thái đặc biệt tại cung ngoại vi
            var isHourVoid = hourVoid.palaces.indexOf(num) !== -1;
            var isDayVoid = dayVoid.palaces.indexOf(num) !== -1;
            var isHorse = num === horsePalace;
            var isMonBuc = !!(gate && CTRL_MAP[gate.element] === pMeta.element);
            var isKichHinh = num !== 5 && (KICH_HINH_PALACE[hStem] === num || (carriesCenter && KICH_HINH_PALACE[attachedStem] === num));
            var isNhapMo = num !== 5 && (NHAP_MO_PALACE[hStem] === num || (carriesCenter && NHAP_MO_PALACE[attachedStem] === num));

            // Đánh dấu Nhật Can / Thời Can rơi cung nào trên Thiên Bàn
            var hasDayStem = num !== 5 && (hStem === dayStem || (carriesCenter && attachedStem === dayStem));
            var hasHourStem = num !== 5 && (hStem === hourStemEffective || (carriesCenter && attachedStem === hourStemEffective));

            // Chấm điểm tổng hợp cho 8 cung ngoại vi (thang 0..100)
            var score = 50;
            if (num !== 5) {
                if (gate) {
                    if (gate.id === "khai" || gate.id === "huu" || gate.id === "sinh") score += 18;
                    else if (gate.id === "canh" || gate.id === "do") score += 4;
                    else score -= 12;
                }
                if (star) {
                    if (star.nature === "good") score += 10;
                    else if (star.nature === "bad") score -= 8;
                }
                if (deity) {
                    if (deity.nature === "good") score += 10;
                    else if (deity.nature === "bad") score -= 8;
                }
                if (interaction.tone === "good") score += 12;
                else if (interaction.tone === "bad") score -= 12;

                // Quan hệ Cửa với Cung (Cung sinh Cửa = Hòa, Cửa sinh Cung = Nghĩa)
                if (gate) {
                    if (GEN_MAP[pMeta.element] === gate.element) score += 6;
                    else if (GEN_MAP[gate.element] === pMeta.element) score += 4;
                }

                if (isMonBuc) score -= 15;
                if (isKichHinh) score -= 14;
                if (isNhapMo) score -= 10;
                if (isHourVoid) score -= 12;
                if (isHorse && gate && gate.nature === "good") score += 4;

                score = clamp(Math.round(score), 10, 98);
            }

            var flags = [];
            if (isHourVoid) flags.push({ code: "khong_vong", label: "Không Vong", tone: "warn" });
            if (isHorse) flags.push({ code: "dich_ma", label: "Dịch Mã", tone: "info" });
            if (isMonBuc) flags.push({ code: "mon_buc", label: "Môn Bức", tone: "bad" });
            if (isKichHinh) flags.push({ code: "kich_hinh", label: "Kích Hình", tone: "bad" });
            if (isNhapMo) flags.push({ code: "nhap_mo", label: "Nhập Mộ", tone: "warn" });

            var cellTone = num === 5 ? "neutral" : (score >= 70 ? "good" : (score <= 42 ? "bad" : "neutral"));

            var cellObj = {
                palaceNum: num,
                palace: pMeta,
                isCenter: num === 5,
                heavenStem: hStem,
                earthStem: eStem,
                attachedStem: attachedStem,
                carriesCenter: carriesCenter,
                attachedStar: carriesCenter ? centerStarMeta : null,
                star: star,
                gate: gate,
                deity: deity,
                interactionKey: interKey,
                interaction: interaction,
                attachedInteraction: attachedInteraction,
                isHourVoid: isHourVoid,
                isDayVoid: isDayVoid,
                isHorse: isHorse,
                isMonBuc: isMonBuc,
                isKichHinh: isKichHinh,
                isNhapMo: isNhapMo,
                hasDayStem: hasDayStem,
                hasHourStem: hasHourStem,
                flags: flags,
                score: score,
                tone: cellTone
            };

            palacesByNum[num] = cellObj;
            cells.push(cellObj);

            if (num !== 5 && gate) {
                gateRankings.push({
                    palaceNum: num,
                    palaceName: pMeta.trigram + " " + num + " (" + pMeta.dir + ")",
                    dir: pMeta.dir,
                    gateId: gate.id,
                    gateName: gate.name,
                    gateNature: gate.nature,
                    starName: star ? star.name : "",
                    deityName: deity ? deity.name : "",
                    score: score,
                    tone: cellTone,
                    flags: flags
                });

                // Gom các cách cục nổi bật (Cát mạnh hoặc Phạm nặng)
                if (interaction.tone === "good" && score >= 74) {
                    formations.push({
                        code: "cat_cach_" + num,
                        palaceNum: num,
                        label: interaction.name + " tại " + pMeta.trigram + " " + num + " (" + pMeta.dir + ")",
                        tone: "good",
                        desc: interaction.desc
                    });
                } else if (isMonBuc || isKichHinh) {
                    var issueParts = [];
                    if (isMonBuc) issueParts.push("Môn Bức (" + gate.name + " khắc cung " + pMeta.trigram + ")");
                    if (isKichHinh) issueParts.push("Kích Hình (Can " + hStem + " tại cung " + pMeta.trigram + " " + num + ")");
                    formations.push({
                        code: "pham_" + num,
                        palaceNum: num,
                        label: issueParts.join(" + ") + " — " + pMeta.dir,
                        tone: "bad",
                        desc: "Cung " + pMeta.dir + " có " + issueParts.join(" và ") + ", nên tránh khởi sự gấp hoặc dùng phương vị này làm hướng chính."
                    });
                }
            }
        }

        gateRankings.sort(function (a, b) {
            return b.score - a.score;
        });

        var bestDirections = gateRankings.slice(0, 3);
        var avoidDirections = gateRankings.slice(-2).reverse();

        return {
            solar: fp.solar,
            sunLon: Number(fp.sunLon.toFixed(4)),
            pillars: fp.pillars,
            solarTerm: solarTerm,
            fuTou: fuTouLabel,
            yuanIndex: yuanIdx,
            yuanLabel: YUAN_LABELS[yuanIdx],
            isYangDun: isYangDun,
            dunLabel: isYangDun ? "Dương Độn" : "Âm Độn",
            juNumber: juNumber,
            juLabel: (isYangDun ? "Dương Độn " : "Âm Độn ") + juNumber + " Cục",
            xunLead: {
                name: xunLead.name,
                stem: xunLead.stem,
                palaceNum: xunPalace,
                ringPalaceNum: xunRingPalace
            },
            zhiFu: {
                star: zhiFuStar,
                originPalace: xunPalace,
                targetRawPalace: zhiFuTargetRawPalace,
                targetPalace: zhiFuTargetRingPalace
            },
            zhiShi: {
                gate: zhiShiGate,
                originPalace: xunRingPalace,
                targetRawPalace: zhiShiTargetRawPalace,
                targetPalace: zhiShiTargetRingPalace
            },
            attachedCenterPalace: attachedCenterPalace,
            dayStem: dayStem,
            hourStem: hourStemEffective,
            hourVoid: hourVoid,
            dayVoid: dayVoid,
            horse: {
                branch: CHI_NAMES[horseBranchIdx],
                palaceNum: horsePalace,
                dir: PALACES[horsePalace].dir
            },
            specialPatterns: {
                isStarFuYin: isStarFuYin,
                isStarFanYin: isStarFanYin,
                isGateFuYin: isGateFuYin,
                isGateFanYin: isGateFanYin
            },
            cells: cells,
            palacesByNum: palacesByNum,
            gateRankings: gateRankings,
            bestDirections: bestDirections,
            avoidDirections: avoidDirections,
            formations: formations,
            purposeMap: idx.purposeMap
        };
    }

    // =========================================================================
    // 6. PURPOSE / DỤNG THẦN ANALYSIS (TAB 2) & PHONE PALACE MATCH
    // =========================================================================

    function findCellByCondition(chart, predicate) {
        for (var i = 0; i < OUTER_RING.length; i++) {
            var cell = chart.palacesByNum[OUTER_RING[i]];
            if (cell && predicate(cell)) return cell;
        }
        return null;
    }

    function analyzePurpose(chart, purposeId) {
        if (!chart || !chart.purposeMap) return null;
        var target = null;
        for (var i = 0; i < chart.purposeMap.length; i++) {
            if (chart.purposeMap[i].id === purposeId) {
                target = chart.purposeMap[i];
                break;
            }
        }
        if (!target) target = chart.purposeMap[0];
        if (!target) return null;

        var dayCell = findCellByCondition(chart, function (c) { return c.hasDayStem; });
        var dt = target.dungThan || {};

        var gateCell = dt.gate ? findCellByCondition(chart, function (c) { return c.gate && c.gate.id === dt.gate; }) : null;
        var starCell = dt.star ? findCellByCondition(chart, function (c) { return c.star && c.star.id === dt.star; }) : null;
        var deityCell = dt.deity ? findCellByCondition(chart, function (c) { return c.deity && c.deity.id === dt.deity; }) : null;

        var stemVi = dt.stem ? (STEM_SLUG_TO_VI[String(dt.stem).toLowerCase()] || dt.stem) : null;
        var stemCell = stemVi ? findCellByCondition(chart, function (c) {
            return c.heavenStem === stemVi || (c.carriesCenter && c.attachedStem === stemVi);
        }) : null;

        var primaryCell = gateCell || stemCell || starCell || deityCell;
        var rel = (primaryCell && dayCell)
            ? getElementRelation(primaryCell.palace.element, dayCell.palace.element)
            : { type: "neutral", label: "Bình hòa" };

        var verdictTone = "neutral";
        var verdictLabel = "Trung bình — cần cân nhắc";
        if (primaryCell) {
            var baseScore = primaryCell.score;
            if (rel.type === "generate" || rel.type === "same") baseScore += 8;
            else if (rel.type === "control") baseScore -= 10;

            if (baseScore >= 72 && !primaryCell.isHourVoid && !primaryCell.isMonBuc) {
                verdictTone = "good";
                verdictLabel = "Thuận lợi — Dụng Thần đắc khí";
            } else if (baseScore <= 46 || primaryCell.isMonBuc || primaryCell.isKichHinh) {
                verdictTone = "bad";
                verdictLabel = "Bất lợi — Dụng Thần bị cản trở";
            }
        }

        return {
            purpose: target,
            dayCell: dayCell,
            primaryCell: primaryCell,
            gateCell: gateCell,
            starCell: starCell,
            deityCell: deityCell,
            stemVi: stemVi,
            stemCell: stemCell,
            relationToDay: rel,
            verdictTone: verdictTone,
            verdictLabel: verdictLabel
        };
    }

    function matchPhoneWithChart(chart, phoneInput, simEngine) {
        if (!chart) return null;
        var digits = String(phoneInput || "").replace(/\D/g, "");
        if (digits.length < 4) {
            return { valid: false, error: "Vui lòng nhập ít nhất 4 chữ số cuối của số điện thoại." };
        }
        var tail4 = digits.slice(-4);
        var rawPalace = (parseInt(tail4, 10) % 9) || 9;
        var activePalace = rawPalace === 5 ? 2 : rawPalace;
        var cell = chart.palacesByNum[activePalace];
        var dayCell = findCellByCondition(chart, function (c) { return c.hasDayStem; });
        var rel = (cell && dayCell) ? getElementRelation(cell.palace.element, dayCell.palace.element) : null;

        var simAnalysis = null;
        if (simEngine && typeof simEngine.analyzePhone === "function" && simEngine.isReady()) {
            simAnalysis = simEngine.analyzePhone(phoneInput);
        }

        return {
            valid: true,
            tail4: tail4,
            rawPalace: rawPalace,
            activePalace: activePalace,
            mappedToKhon2: rawPalace === 5,
            cell: cell,
            dayCell: dayCell,
            relationToDay: rel,
            simAnalysis: simAnalysis
        };
    }

    return {
        init: init,
        setData: setData,
        isReady: isReady,
        OUTER_RING: OUTER_RING,
        GRID_LUOSHU_ORDER: GRID_LUOSHU_ORDER,
        PALACES: PALACES,
        ELEMENTS_VI: ELEMENTS_VI,
        CAN_NAMES: CAN_NAMES,
        CHI_NAMES: CHI_NAMES,
        toJulianDayUTC: toJulianDayUTC,
        getSunLongitudeDeg: getSunLongitudeDeg,
        findSolarTermJD: findSolarTermJD,
        computeFourPillars: computeFourPillars,
        buildChart: buildChart,
        analyzePurpose: analyzePurpose,
        matchPhoneWithChart: matchPhoneWithChart
    };
});
