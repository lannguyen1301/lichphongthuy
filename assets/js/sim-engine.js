/**
 * SimEngine - Lõi phân tích Phong Thủy Số Điện Thoại (Client-side & Node.js)
 * Tích hợp 4 tầng chấm điểm:
 *   1. Bát Cực Linh Số (40đ) + Quy tắc kẹp 0/5 + 24 tổ hợp Chế Hóa
 *   2. Ngũ Hành Hà Đồ + Dụng Thần Bát Tự + Âm Dương (30đ / 20đ chuẩn hóa khi thiếu ngày sinh)
 *   3. Quẻ Kinh Dịch Mai Hoa (20đ) - Quẻ Chủ & Quẻ Biến
 *   4. Vận 9 + Tổng Nút + 80 Linh Động Số (10đ)
 */
(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.SimEngine = factory();
    }
})(typeof self !== "undefined" ? self : this, function () {
    "use strict";

    var _cache = {
        simData: null,
        ichingMap: null,
        loadingPromise: null
    };

    // =========================================================================
    // 1. CONSTANTS & TABLES
    // =========================================================================

    var ELEMENTS_VI = {
        wood: "Mộc",
        fire: "Hỏa",
        earth: "Thổ",
        metal: "Kim",
        water: "Thủy"
    };

    var ELEMENT_ALIASES = {
        wood: "wood", moc: "wood", "mộc": "wood",
        fire: "fire", hoa: "fire", "hỏa": "fire", "hoả": "fire",
        earth: "earth", tho: "earth", "thổ": "earth",
        metal: "metal", kim: "metal",
        water: "water", thuy: "water", "thủy": "water", "thuỷ": "water"
    };

    // 2 hệ quy đổi Ngũ Hành cho 10 chữ số (mặc định: Lạc Thư để đồng bộ Phi Tinh & Kỳ Môn)
    var DIGIT_ELEMENT_BY_SYSTEM = {
        lacthu: {
            "0": "water", "1": "water",
            "2": "earth", "5": "earth", "8": "earth",
            "3": "wood",  "4": "wood",
            "6": "metal", "7": "metal",
            "9": "fire"
        },
        hado: {
            "1": "water", "6": "water",
            "2": "fire",  "7": "fire",
            "3": "wood",  "8": "wood",
            "4": "metal", "9": "metal",
            "5": "earth", "0": "earth"
        }
    };

    var ELEMENT_SYSTEMS = {
        lacthu: {
            key: "lacthu",
            label: "Hậu Thiên Lạc Thư",
            shortLabel: "Lạc Thư",
            desc: "0–1 Thủy • 2–5–8 Thổ • 3–4 Mộc • 6–7 Kim • 9 Hỏa (đồng bộ Phi Tinh & Kỳ Môn)"
        },
        hado: {
            key: "hado",
            label: "Tiên Thiên Hà Đồ",
            shortLabel: "Hà Đồ",
            desc: "1–6 Thủy • 2–7 Hỏa • 3–8 Mộc • 4–9 Kim • 5–0 Thổ"
        }
    };

    // Ngũ Hành tương sinh (A sinh B) & tương khắc (A khắc B)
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

    // Tiên Thiên Bát Quái (1..8) - bit0: hào 1 (đáy), bit1: hào 2, bit2: hào 3 (đỉnh)
    var TRIGRAMS = {
        1: { id: 1, name: "Càn",  symbol: "☰", element: "metal", bits: 0b111 },
        2: { id: 2, name: "Đoài", symbol: "☱", element: "metal", bits: 0b011 },
        3: { id: 3, name: "Ly",   symbol: "☲", element: "fire",  bits: 0b101 },
        4: { id: 4, name: "Chấn", symbol: "☳", element: "wood",  bits: 0b001 },
        5: { id: 5, name: "Tốn",  symbol: "☴", element: "wood",  bits: 0b110 },
        6: { id: 6, name: "Khảm", symbol: "☵", element: "water", bits: 0b010 },
        7: { id: 7, name: "Cấn",  symbol: "☶", element: "earth", bits: 0b100 },
        8: { id: 8, name: "Khôn", symbol: "☷", element: "earth", bits: 0b000 }
    };

    var BITS_TO_TRIGRAM = {
        7: 1, 3: 2, 5: 3, 1: 4, 6: 5, 2: 6, 4: 7, 0: 8
    };

    // Bảng Văn Vương 64 Quẻ: KING_WEN[upper][lower] -> số quẻ 1..64
    var KING_WEN = {
        1: [0,  1, 10, 13, 25, 44,  6, 33, 12],
        2: [0, 43, 58, 49, 17, 28, 47, 31, 45],
        3: [0, 14, 38, 30, 21, 50, 64, 56, 35],
        4: [0, 34, 54, 55, 51, 32, 40, 62, 16],
        5: [0,  9, 61, 37, 42, 57, 59, 53, 20],
        6: [0,  5, 60, 63,  3, 48, 29, 39,  8],
        7: [0, 26, 41, 22, 27, 18,  4, 52, 23],
        8: [0, 11, 19, 36, 24, 46,  7, 15,  2]
    };

    // Bảng tra tên & mức cát hung dự phòng của 64 quẻ Kinh Dịch
    // rating: "dai_cat" | "cat" | "binh" | "hung"
    var HEX_FALLBACK = {
        1:  ["Thuần Càn", "dai_cat"],        2:  ["Thuần Khôn", "dai_cat"],
        3:  ["Thủy Lôi Truân", "binh"],      4:  ["Sơn Thủy Mông", "binh"],
        5:  ["Thủy Thiên Nhu", "cat"],       6:  ["Thiên Thủy Tụng", "hung"],
        7:  ["Địa Thủy Sư", "binh"],         8:  ["Thủy Địa Tỷ", "cat"],
        9:  ["Phong Thiên Tiểu Súc", "cat"], 10: ["Thiên Trạch Lý", "cat"],
        11: ["Địa Thiên Thái", "dai_cat"],   12: ["Thiên Địa Bĩ", "hung"],
        13: ["Thiên Hỏa Đồng Nhân", "dai_cat"], 14: ["Hỏa Thiên Đại Hữu", "dai_cat"],
        15: ["Địa Sơn Khiêm", "dai_cat"],    16: ["Lôi Địa Dự", "cat"],
        17: ["Trạch Lôi Tùy", "cat"],        18: ["Sơn Phong Cổ", "hung"],
        19: ["Địa Trạch Lâm", "cat"],        20: ["Phong Địa Quán", "cat"],
        21: ["Hỏa Lôi Phệ Hạp", "binh"],     22: ["Sơn Hỏa Bí", "cat"],
        23: ["Sơn Địa Bác", "hung"],         24: ["Địa Lôi Phục", "cat"],
        25: ["Thiên Lôi Vô Vọng", "cat"],    26: ["Sơn Thiên Đại Súc", "dai_cat"],
        27: ["Sơn Lôi Di", "cat"],           28: ["Trạch Phong Đại Quá", "hung"],
        29: ["Thuần Khảm", "hung"],          30: ["Thuần Ly", "cat"],
        31: ["Trạch Sơn Hàm", "dai_cat"],    32: ["Lôi Phong Hằng", "cat"],
        33: ["Thiên Sơn Độn", "binh"],       34: ["Lôi Thiên Đại Tráng", "cat"],
        35: ["Hỏa Địa Tấn", "dai_cat"],      36: ["Địa Hỏa Minh Di", "hung"],
        37: ["Phong Hỏa Gia Nhân", "cat"],   38: ["Hỏa Trạch Khuê", "hung"],
        39: ["Thủy Sơn Kiển", "hung"],       40: ["Lôi Thủy Giải", "cat"],
        41: ["Sơn Trạch Tổn", "binh"],       42: ["Phong Lôi Ích", "dai_cat"],
        43: ["Trạch Thiên Quải", "binh"],    44: ["Thiên Phong Cấu", "binh"],
        45: ["Trạch Địa Tụy", "cat"],        46: ["Địa Phong Thăng", "dai_cat"],
        47: ["Trạch Thủy Khốn", "hung"],     48: ["Thủy Phong Tỉnh", "cat"],
        49: ["Trạch Hỏa Cách", "binh"],      50: ["Hỏa Phong Đỉnh", "dai_cat"],
        51: ["Thuần Chấn", "binh"],          52: ["Thuần Cấn", "binh"],
        53: ["Phong Sơn Tiệm", "cat"],       54: ["Lôi Trạch Quy Muội", "hung"],
        55: ["Lôi Hỏa Phong", "dai_cat"],    56: ["Hỏa Sơn Lữ", "binh"],
        57: ["Thuần Tốn", "cat"],            58: ["Thuần Đoài", "cat"],
        59: ["Phong Thủy Hoán", "binh"],     60: ["Thủy Trạch Tiết", "cat"],
        61: ["Phong Trạch Trung Phu", "dai_cat"], 62: ["Lôi Sơn Tiểu Quá", "binh"],
        63: ["Thủy Hỏa Ký Tế", "cat"],       64: ["Hỏa Thủy Vị Tế", "binh"]
    };

    var RATING_LABELS = {
        dai_cat: "Đại Cát",
        cat: "Cát",
        binh: "Trung Bình",
        hung: "Hung"
    };

    var LAC_THU_PALACES = {
        1: "Khảm 1 (Chính Bắc)",
        2: "Khôn 2 (Tây Nam)",
        3: "Chấn 3 (Chính Đông)",
        4: "Tốn 4 (Đông Nam)",
        5: "Trung 5 (Ký Khôn 2)",
        6: "Càn 6 (Tây Bắc)",
        7: "Đoài 7 (Chính Tây)",
        8: "Cấn 8 (Đông Bắc)",
        9: "Ly 9 (Chính Nam)"
    };

    // =========================================================================
    // 2. DATA LOADING & HELPERS
    // =========================================================================

    function normalizeElement(el) {
        if (!el) return null;
        var key = String(el).trim().toLowerCase();
        return ELEMENT_ALIASES[key] || null;
    }

    function normalizeIchingMap(raw) {
        var map = {};
        if (!raw) return map;
        var list = Array.isArray(raw) ? raw : (Array.isArray(raw.hexagrams) ? raw.hexagrams : null);
        if (list) {
            for (var i = 0; i < list.length; i++) {
                var item = list[i];
                var num = Number(item.number || item.id || item.num || (i + 1));
                if (num >= 1 && num <= 64) map[num] = item;
            }
        } else if (typeof raw === "object") {
            var keys = Object.keys(raw);
            for (var j = 0; j < keys.length; j++) {
                var k = keys[j];
                var n = Number(k);
                if (n >= 1 && n <= 64) map[n] = raw[k];
            }
        }
        return map;
    }

    function setData(simData, ichingData) {
        if (simData) _cache.simData = simData;
        if (ichingData) _cache.ichingMap = normalizeIchingMap(ichingData);
    }

    function isReady() {
        return !!_cache.simData;
    }

    function init(options) {
        var opts = options || {};
        if (opts.simData) setData(opts.simData, opts.ichingData);
        if (_cache.simData && (_cache.ichingMap || opts.skipIching)) {
            return Promise.resolve(_cache);
        }
        if (_cache.loadingPromise) return _cache.loadingPromise;

        var simUrl = opts.simDataUrl || "./api/sim-data.json";
        var ichingUrl = opts.ichingUrl || "./api/iching.json";

        if (typeof fetch !== "function") {
            return Promise.reject(new Error("SimEngine.init cần môi trường hỗ trợ fetch hoặc gọi SimEngine.setData()."));
        }

        var tasks = [
            fetch(simUrl).then(function (r) {
                if (!r.ok) throw new Error("Không tải được " + simUrl);
                return r.json();
            })
        ];

        if (!opts.skipIching) {
            tasks.push(
                fetch(ichingUrl).then(function (r) {
                    return r.ok ? r.json() : null;
                }).catch(function () {
                    return null;
                })
            );
        }

        _cache.loadingPromise = Promise.all(tasks).then(function (results) {
            _cache.simData = results[0];
            if (results[1]) _cache.ichingMap = normalizeIchingMap(results[1]);
            return _cache;
        }).catch(function (err) {
            _cache.loadingPromise = null;
            throw err;
        });

        return _cache.loadingPromise;
    }

    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }

    function round1(val) {
        return Math.round(val * 10) / 10;
    }

    function buildPairLookup(batCucStars) {
        var lookup = {};
        var starIds = Object.keys(batCucStars || {});
        for (var i = 0; i < starIds.length; i++) {
            var starId = starIds[i];
            var star = batCucStars[starId];
            var pairs = star.pairs || [];
            for (var j = 0; j < pairs.length; j++) {
                var p = pairs[j];
                lookup[p] = {
                    starId: starId,
                    star: star,
                    level: (star.levels && star.levels[p]) || 2
                };
            }
        }
        return lookup;
    }

    function buildComboLookup(rules) {
        var lookup = {};
        var list = rules || [];
        for (var i = 0; i < list.length; i++) {
            var r = list[i];
            if (r.pattern && r.pattern.length === 2) {
                lookup[r.pattern[0] + ">" + r.pattern[1]] = r;
            }
        }
        return lookup;
    }

    // =========================================================================
    // 3. INPUT NORMALIZATION & CARRIER DETECTION
    // =========================================================================

    function detectCarrier(digits, prefixes) {
        if (!digits || digits.length < 10 || !prefixes) return "Chưa xác định";
        var p4 = digits.slice(0, 4);
        if (prefixes[p4]) return prefixes[p4];
        var p3 = digits.slice(0, 3);
        if (prefixes[p3]) return prefixes[p3];
        return "Nhà mạng khác";
    }

    function formatPhone(digits, mode) {
        if (mode === "full" && digits.length === 10) {
            return digits.slice(0, 4) + "." + digits.slice(4, 7) + "." + digits.slice(7);
        }
        return digits;
    }

    function normalizePhone(rawInput, prefixes) {
        var raw = String(rawInput == null ? "" : rawInput).trim();
        if (!raw) {
            return { valid: false, raw: raw, error: "Vui lòng nhập số điện thoại cần tra cứu." };
        }

        // Bóc ký tự ngăn cách, giữ lại số và dấu + ở đầu
        var cleaned = raw.replace(/[\s.\-()]/g, "");
        if (cleaned.indexOf("+84") === 0) {
            cleaned = "0" + cleaned.slice(3);
        } else if (cleaned.indexOf("0084") === 0) {
            cleaned = "0" + cleaned.slice(4);
        } else if (cleaned.indexOf("84") === 0 && cleaned.length === 11 && cleaned.charAt(2) !== "0") {
            cleaned = "0" + cleaned.slice(2);
        }

        if (!/^\d+$/.test(cleaned)) {
            return { valid: false, raw: raw, error: "Số điện thoại chỉ được chứa chữ số (hoặc định dạng +84)." };
        }

        if (cleaned.length === 10) {
            if (cleaned.charAt(0) !== "0") {
                return { valid: false, raw: raw, error: "Số điện thoại di động Việt Nam 10 số phải bắt đầu bằng số 0." };
            }
            return {
                valid: true,
                raw: raw,
                digits: cleaned,
                formatted: formatPhone(cleaned, "full"),
                mode: "full",
                carrier: detectCarrier(cleaned, prefixes),
                error: null
            };
        }

        if (cleaned.length >= 4 && cleaned.length <= 6) {
            return {
                valid: true,
                raw: raw,
                digits: cleaned,
                formatted: cleaned,
                mode: "tail",
                carrier: "Chế độ xem " + cleaned.length + " số đuôi",
                error: null
            };
        }

        return {
            valid: false,
            raw: raw,
            error: "Vui lòng nhập đủ 10 số di động Việt Nam (ví dụ 0912.345.678) hoặc 4–6 số đuôi."
        };
    }

    // =========================================================================
    // 4. LAYER 1: BÁT CỰC LINH SỐ (40 ĐIỂM)
    // =========================================================================

    function analyzeBatCuc(digits, mode, simData) {
        var pairLookup = buildPairLookup(simData.batCucStars);
        var comboLookup = buildComboLookup(simData.combinationRules);

        // Bỏ số 0 đầu tiên của số di động 10 số; nếu tail mode mà bắt đầu bằng 0 cũng giữ nguyên mốc phân tích
        var active = (mode === "full" && digits.charAt(0) === "0") ? digits.slice(1) : digits;

        // Tìm vị trí các chữ số neo (khác 0 và 5)
        var anchors = [];
        for (var i = 0; i < active.length; i++) {
            var ch = active.charAt(i);
            if (ch !== "0" && ch !== "5") {
                anchors.push({ idx: i, digit: ch });
            }
        }

        var warnings = [];
        var highlights = [];
        var lastChar = active.charAt(active.length - 1);
        var trailingZero = (lastChar === "0");
        var trailingFive = (lastChar === "5");

        if (trailingZero) {
            warnings.push("Số 0 đứng ở vị trí cuối cùng làm tụt khí, khiến năng lượng của cặp số chốt dễ ẩn tàng hoặc khó giữ thành quả.");
        } else if (trailingFive) {
            highlights.push("Số 5 đứng ở cuối cùng giúp bộc lộ và khuếch đại rõ trường năng lượng của cặp số liền trước.");
        }

        if (anchors.length < 2) {
            warnings.push("Dãy số chứa quá nhiều chữ số 0 hoặc 5, thiếu cặp từ trường Bát Cực rõ ràng để kích hoạt tài lộc.");
            return {
                score: 12,
                maxScore: 40,
                activeDigits: active,
                tokens: [],
                combinations: [],
                goodCount: 0,
                badCount: 0,
                trailingZero: trailingZero,
                trailingFive: trailingFive,
                warnings: warnings,
                highlights: highlights
            };
        }

        // Trích xuất từng cặp trượt giữa các neo liên tiếp, xử lý kẹp 0/5 và gộp chuỗi lặp liên tiếp
        var tokens = [];
        for (var a = 0; a < anchors.length - 1; a++) {
            var left = anchors[a];
            var right = anchors[a + 1];
            var pair = left.digit + right.digit;
            var rawSegment = active.slice(left.idx, right.idx + 1);
            var middle = active.slice(left.idx + 1, right.idx);

            var modifier = "none";
            if (middle.length > 0) {
                var has0 = middle.indexOf("0") !== -1;
                var has5 = middle.indexOf("5") !== -1;
                if (has0 && has5) modifier = "mixed";
                else if (has5) modifier = "amplified";
                else if (has0) modifier = "hidden";
            }

            var info = pairLookup[pair];
            if (!info) continue;

            // Gộp các số giống nhau liên tiếp không kẹp 0/5 (ví dụ 888 -> 1 token Phục Vị repeatCount=3)
            var prev = tokens.length > 0 ? tokens[tokens.length - 1] : null;
            if (
                prev &&
                info.starId === "phuc_vi" &&
                prev.starId === "phuc_vi" &&
                prev.pair === pair &&
                modifier === "none" &&
                prev.modifier === "none" &&
                prev.endIdx === left.idx
            ) {
                prev.endIdx = right.idx;
                prev.raw = active.slice(prev.startIdx, right.idx + 1);
                prev.repeatCount = (prev.repeatCount || 2) + 1;
                prev.isRepeatedRun = true;
                continue;
            }

            tokens.push({
                pair: pair,
                raw: rawSegment,
                startIdx: left.idx,
                endIdx: right.idx,
                starId: info.starId,
                starName: info.star.name,
                nature: info.star.nature,
                element: info.star.element,
                level: info.level,
                modifier: modifier,
                modifierDigits: middle,
                repeatCount: info.starId === "phuc_vi" ? 2 : 1,
                isRepeatedRun: false,
                domain: info.star.domain,
                summary: info.star.summary,
                advice: info.star.advice,
                isTailZone: false
            });
        }

        // Xác định vùng đuôi (4–5 số cuối chiếm 60% trọng số tầng Bát Cực)
        var tailStartIdx = Math.max(0, active.length - 4);
        var goodCount = 0;
        var badCount = 0;
        var tailTokens = [];
        var headTokens = [];

        for (var t = 0; t < tokens.length; t++) {
            var tk = tokens[t];
            if (tk.endIdx >= tailStartIdx || t >= tokens.length - 3) {
                tk.isTailZone = true;
                tailTokens.push(tk);
            } else {
                headTokens.push(tk);
            }
            if (tk.nature === "good") goodCount++;
            else badCount++;
        }

        function calcTokenImpact(tk) {
            // Điểm tác động gốc theo cấp 1..4
            var base = tk.nature === "good"
                ? (1.6 + tk.level * 0.85)
                : -(1.6 + tk.level * 0.9);

            // Phục Vị lặp 3+ số có tính ổn định nhưng hơi trì trệ nếu quá dài
            if (tk.isRepeatedRun && tk.repeatCount >= 3) {
                base *= 0.85;
            }

            // Điều chỉnh theo số 5 (khuếch đại) / số 0 (ẩn tàng)
            if (tk.modifier === "amplified") {
                base *= tk.nature === "good" ? 1.15 : 1.2;
            } else if (tk.modifier === "hidden") {
                base *= tk.nature === "good" ? 0.7 : 0.85;
            } else if (tk.modifier === "mixed") {
                base *= 0.8;
            }

            return base;
        }

        function avgImpact(arr) {
            if (!arr.length) return 0;
            var sum = 0;
            for (var k = 0; k < arr.length; k++) sum += calcTokenImpact(arr[k]);
            return sum / arr.length;
        }

        var headAvg = headTokens.length ? avgImpact(headTokens) : avgImpact(tailTokens);
        var tailAvg = tailTokens.length ? avgImpact(tailTokens) : headAvg;
        // 60% vùng đuôi + 40% vùng đầu
        var weightedAvg = headAvg * 0.4 + tailAvg * 0.6;

        // Quy đổi từ [-5.5 .. +5.5] sang nền điểm quanh 22/40
        var rawScore = 22 + weightedAvg * 2.7;

        // Quét tổ hợp Chế Hóa / Phản Hóa liền kề
        var combinations = [];
        var comboScoreTotal = 0;
        for (var c = 0; c < tokens.length - 1; c++) {
            var cur = tokens[c];
            var nxt = tokens[c + 1];
            var rule = comboLookup[cur.starId + ">" + nxt.starId];
            if (rule) {
                var inTail = cur.isTailZone || nxt.isTailZone;
                var appliedDelta = inTail ? rule.scoreDelta * 0.75 : rule.scoreDelta * 0.45;
                comboScoreTotal += appliedDelta;
                combinations.push({
                    code: rule.code,
                    label: rule.label,
                    tone: rule.tone,
                    desc: rule.desc,
                    scoreDelta: rule.scoreDelta,
                    fromPair: cur.raw,
                    toPair: nxt.raw,
                    fromStar: cur.starName,
                    toStar: nxt.starName,
                    inTailZone: inTail
                });
            }
        }
        // Giới hạn tổng cộng/trừ từ tổ hợp trong [-9, +10] để tránh lệch thang 40đ
        rawScore += clamp(comboScoreTotal, -9, 10);

        // Thưởng/phạt cặp chốt cuối cùng
        var lastToken = tokens[tokens.length - 1];
        if (lastToken) {
            if (lastToken.nature === "good") {
                rawScore += (lastToken.starId === "thien_y" || lastToken.starId === "dien_nien") ? 3.5 : 2.5;
                highlights.push("Cặp chốt cuối " + lastToken.raw + " thuộc Cát tinh " + lastToken.starName + " giúp giữ khí tốt.");
            } else {
                rawScore -= 4.0;
                warnings.push("Cặp chốt cuối " + lastToken.raw + " rơi vào Hung tinh " + lastToken.starName + " chưa có Cát tinh đi sau chế hóa.");
            }
        }

        if (trailingZero) {
            rawScore -= 5.0;
        } else if (trailingFive && lastToken) {
            rawScore += lastToken.nature === "good" ? 1.0 : -1.5;
        }

        for (var m = 0; m < tokens.length; m++) {
            if (tokens[m].modifier === "hidden" && tokens[m].nature === "good" && tokens[m].isTailZone) {
                warnings.push("Cặp " + tokens[m].raw + " (" + tokens[m].starName + ") bị kẹp số 0 ở vùng đuôi khiến cát khí dễ ẩn kín.");
            }
            if (tokens[m].isRepeatedRun && tokens[m].repeatCount >= 4) {
                highlights.push("Chuỗi số lặp " + tokens[m].raw + " tạo trường Phục Vị mạnh, thiên về tích lũy và giữ ổn định.");
            }
        }

        return {
            score: round1(clamp(rawScore, 0, 40)),
            maxScore: 40,
            activeDigits: active,
            tokens: tokens,
            combinations: combinations,
            goodCount: goodCount,
            badCount: badCount,
            trailingZero: trailingZero,
            trailingFive: trailingFive,
            warnings: warnings,
            highlights: highlights
        };
    }

    // =========================================================================
    // 5. LAYER 2: NGŨ HÀNH HÀ ĐỒ + DỤNG THẦN BÁT TỰ + ÂM DƯƠNG (30Đ / 20Đ)
    // =========================================================================

    function getElementRelation(fromEl, toEl) {
        if (!fromEl || !toEl) return { type: "neutral", label: "Bình hòa" };
        if (fromEl === toEl) return { type: "same", label: "Tỷ hòa (đồng hành)" };
        if (GEN_MAP[fromEl] === toEl) return { type: "generate", label: "Tương sinh (SIM sinh trợ mệnh)" };
        if (GEN_MAP[toEl] === fromEl) return { type: "generated_by", label: "Mệnh sinh SIM (hao nhẹ)" };
        if (CTRL_MAP[fromEl] === toEl) return { type: "control", label: "Tương khắc (SIM khắc mệnh)" };
        return { type: "controlled_by", label: "Mệnh khắc SIM (chế ngự được)" };
    }

    function analyzeNguHanh(digits, userProfile, elementSystem) {
        var sysKey = elementSystem === "hado" ? "hado" : "lacthu";
        var sysMeta = ELEMENT_SYSTEMS[sysKey];
        var digitMap = DIGIT_ELEMENT_BY_SYSTEM[sysKey];

        var yinCount = 0;
        var yangCount = 0;
        var elementCounts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
        var weightedCounts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };

        var sinhCount = 0;
        var khacCount = 0;
        var neutralFlowCount = 0;
        var prevEl = null;

        var tailStart = Math.max(0, digits.length - 4);
        for (var i = 0; i < digits.length; i++) {
            var d = digits.charAt(i);
            var n = parseInt(d, 10);
            if (n % 2 === 0) yinCount++;
            else yangCount++;

            var el = digitMap[d];
            elementCounts[el]++;
            weightedCounts[el] += (i >= tailStart ? 2 : 1);

            if (prevEl !== null) {
                if (GEN_MAP[prevEl] === el) sinhCount++;
                else if (CTRL_MAP[prevEl] === el) khacCount++;
                else neutralFlowCount++;
            }
            prevEl = el;
        }
        var adjacentFlow = {
            sinhCount: sinhCount,
            khacCount: khacCount,
            neutralCount: neutralFlowCount
        };

        // Điểm Âm Dương (tối đa 10đ)
        var ratioDiff = Math.abs(yinCount - yangCount) / digits.length;
        var yinYangScore = 10;
        var yinYangLabel = "Cân bằng Âm Dương lý tưởng";
        if (ratioDiff <= 0.05) {
            yinYangScore = 10;
            yinYangLabel = "Âm Dương quân bình hoàn hảo (" + yinCount + " Âm / " + yangCount + " Dương)";
        } else if (ratioDiff <= 0.25) {
            yinYangScore = 9;
            yinYangLabel = "Âm Dương hài hòa (" + yinCount + " Âm / " + yangCount + " Dương)";
        } else if (ratioDiff <= 0.45) {
            yinYangScore = 6.5;
            yinYangLabel = "Hơi lệch " + (yinCount > yangCount ? "Âm" : "Dương") + " (" + yinCount + " Âm / " + yangCount + " Dương)";
        } else if (ratioDiff <= 0.65) {
            yinYangScore = 4;
            yinYangLabel = "Thiên lệch rõ về " + (yinCount > yangCount ? "Âm" : "Dương");
        } else {
            yinYangScore = 2;
            yinYangLabel = "Quá thiên lệch " + (yinCount > yangCount ? "thuần Âm" : "thuần Dương");
        }

        // Ngũ Hành chủ đạo (ưu tiên 4 số cuối trọng số x2)
        var dominantElement = "earth";
        var maxW = -1;
        var elKeys = ["wood", "fire", "earth", "metal", "water"];
        for (var e = 0; e < elKeys.length; e++) {
            var ek = elKeys[e];
            if (weightedCounts[ek] > maxW) {
                maxW = weightedCounts[ek];
                dominantElement = ek;
            }
        }

        // Kiểm tra có hồ sơ bản mệnh không
        var profile = userProfile || null;
        var dungThan = profile ? normalizeElement(profile.dungThan) : null;
        var hyThan = profile ? normalizeElement(profile.hyThan) : null;
        var kyThan = profile ? normalizeElement(profile.kyThan) : null;
        var menhEl = profile ? normalizeElement(profile.menhElement) : null;
        var hasProfile = !!(dungThan || hyThan || menhEl);

        if (hasProfile) {
            var targetEl = dungThan || menhEl;
            var elScore = 10; // nền 10/20
            var rel = getElementRelation(dominantElement, targetEl);

            if (dominantElement === dungThan) elScore += 6;
            else if (dominantElement === hyThan) elScore += 4.5;
            else if (dominantElement === kyThan) elScore -= 5.5;
            else if (rel.type === "generate" || rel.type === "same") elScore += 4;
            else if (rel.type === "control") elScore -= 4;

            // Tỷ trọng chữ số thuộc Dụng Thần / Hỷ Thần vs Kỵ Thần
            var totalW = 0;
            for (var tw = 0; tw < elKeys.length; tw++) totalW += weightedCounts[elKeys[tw]];
            var goodW = (dungThan ? weightedCounts[dungThan] : 0) + (hyThan && hyThan !== dungThan ? weightedCounts[hyThan] * 0.8 : 0);
            var badW = kyThan ? weightedCounts[kyThan] : 0;

            if (totalW > 0) {
                elScore += (goodW / totalW) * 8 - (badW / totalW) * 7;
            }

            elScore = round1(clamp(elScore, 0, 20));
            return {
                score: round1(yinYangScore + elScore),
                maxScore: 30,
                hasProfile: true,
                system: sysKey,
                systemLabel: sysMeta.label,
                systemShortLabel: sysMeta.shortLabel,
                systemDesc: sysMeta.desc,
                adjacentFlow: adjacentFlow,
                yinCount: yinCount,
                yangCount: yangCount,
                yinYangScore: yinYangScore,
                yinYangLabel: yinYangLabel,
                elementCounts: elementCounts,
                dominantElement: dominantElement,
                dominantElementVi: ELEMENTS_VI[dominantElement],
                elementScore: elScore,
                elementMaxScore: 20,
                relation: rel,
                profileMatch: {
                    dungThan: dungThan,
                    dungThanVi: dungThan ? ELEMENTS_VI[dungThan] : null,
                    hyThan: hyThan,
                    hyThanVi: hyThan ? ELEMENTS_VI[hyThan] : null,
                    kyThan: kyThan,
                    kyThanVi: kyThan ? ELEMENTS_VI[kyThan] : null,
                    menhElement: menhEl,
                    menhElementVi: menhEl ? ELEMENTS_VI[menhEl] : null
                }
            };
        }

        // Không có ngày sinh: chấm cân bằng Ngũ Hành nội tại (tối đa 10đ)
        var presentElements = 0;
        var maxSingleCount = 0;
        for (var p = 0; p < elKeys.length; p++) {
            var cnt = elementCounts[elKeys[p]];
            if (cnt > 0) presentElements++;
            if (cnt > maxSingleCount) maxSingleCount = cnt;
        }
        var intrinsicScore = 5;
        if (presentElements >= 4) intrinsicScore += 3.5;
        else if (presentElements === 3) intrinsicScore += 2.5;
        else if (presentElements === 2) intrinsicScore += 1;
        else intrinsicScore -= 1.5;

        if (maxSingleCount / digits.length <= 0.4) intrinsicScore += 1.5;
        else if (maxSingleCount / digits.length >= 0.7) intrinsicScore -= 1.5;

        intrinsicScore = round1(clamp(intrinsicScore, 0, 10));

        return {
            score: round1(yinYangScore + intrinsicScore),
            maxScore: 20,
            hasProfile: false,
            system: sysKey,
            systemLabel: sysMeta.label,
            systemShortLabel: sysMeta.shortLabel,
            systemDesc: sysMeta.desc,
            adjacentFlow: adjacentFlow,
            yinCount: yinCount,
            yangCount: yangCount,
            yinYangScore: yinYangScore,
            yinYangLabel: yinYangLabel,
            elementCounts: elementCounts,
            dominantElement: dominantElement,
            dominantElementVi: ELEMENTS_VI[dominantElement],
            elementScore: intrinsicScore,
            elementMaxScore: 10,
            relation: { type: "neutral", label: "Chưa nhập ngày sinh — chấm cân bằng nội tại" },
            profileMatch: null
        };
    }

    // =========================================================================
    // 6. LAYER 3: QUẺ KINH DỊCH MAI HOA (20 ĐIỂM)
    // =========================================================================

    function sumDigits(str) {
        var s = 0;
        for (var i = 0; i < str.length; i++) s += parseInt(str.charAt(i), 10);
        return s;
    }

    function normalizeHexRating(ichingItem, fallbackRating) {
        if (ichingItem) {
            var fortuneRaw = ichingItem.fortune && typeof ichingItem.fortune === "object"
                ? (ichingItem.fortune.level || ichingItem.fortune.label || "")
                : (ichingItem.fortune || "");
            var raw = String(fortuneRaw || ichingItem.luck || ichingItem.rating || ichingItem.nature || ichingItem.tone || "").toLowerCase();
            if (raw.indexOf("đại cát") !== -1 || raw === "dai_cat" || raw === "very_good") return "dai_cat";
            if (raw.indexOf("hung") !== -1 || raw === "bad") return "hung";
            if (raw.indexOf("cát") !== -1 || raw.indexOf("cat") !== -1 || raw === "good") return "cat";
            if (raw.indexOf("bình") !== -1 || raw.indexOf("binh") !== -1 || raw.indexOf("trung") !== -1 || raw === "neutral") return "binh";
        }
        return fallbackRating || "binh";
    }

    function extractHexName(item, fallbackName) {
        if (!item) return fallbackName;
        if (typeof item.name === "string" && item.name.trim()) return item.name.trim();
        if (item.name && typeof item.name === "object") {
            return item.name.full || item.name.short || item.name.alias || fallbackName;
        }
        if (typeof item.title === "string" && item.title.trim()) return item.title.trim();
        return fallbackName;
    }

    function extractHexMeaning(item) {
        if (!item) return { summary: "", symbolism: "", advice: "" };
        if (item.meaning && typeof item.meaning === "object") {
            return {
                summary: item.meaning.judgment || item.meaning.symbolism || item.meaning.advice || "",
                symbolism: item.meaning.symbolism || "",
                advice: item.meaning.advice || ""
            };
        }
        var text = item.summary || (typeof item.meaning === "string" ? item.meaning : "") || item.shortDesc || item.desc || "";
        return { summary: text, symbolism: "", advice: "" };
    }

    function buildHexInfo(hexNum, upperId, lowerId, ichingMap) {
        var fb = HEX_FALLBACK[hexNum] || ["Quẻ số " + hexNum, "binh"];
        var item = (ichingMap && ichingMap[hexNum]) || null;
        var rating = normalizeHexRating(item, fb[1]);
        var meaningObj = extractHexMeaning(item);
        var fortuneLabel = (item && item.fortune && typeof item.fortune === "object" && item.fortune.label)
            ? item.fortune.label
            : (RATING_LABELS[rating] || "Trung Bình");
        var nameObj = (item && item.name && typeof item.name === "object") ? item.name : null;

        return {
            num: hexNum,
            slug: (item && item.slug) || "",
            unicode: (item && item.unicode) || "",
            name: extractHexName(item, fb[0]),
            shortName: (nameObj && nameObj.short) || "",
            alias: (nameObj && nameObj.alias) || "",
            hanzi: (nameObj && nameObj.hanzi) || "",
            upperTrigram: TRIGRAMS[upperId],
            lowerTrigram: TRIGRAMS[lowerId],
            rating: rating,
            ratingLabel: fortuneLabel,
            keywords: (item && Array.isArray(item.keywords)) ? item.keywords : [],
            summary: meaningObj.summary,
            symbolism: meaningObj.symbolism,
            advice: meaningObj.advice,
            url: "./iching-detail.html?num=" + hexNum
        };
    }

    function analyzeMaiHoa(digits, ichingMap) {
        var mid = Math.floor(digits.length / 2);
        var upperPart = digits.slice(0, mid);
        var lowerPart = digits.slice(mid);

        var upperSum = sumDigits(upperPart);
        var lowerSum = sumDigits(lowerPart);
        var totalSum = upperSum + lowerSum;

        var upperId = (upperSum % 8) || 8;
        var lowerId = (lowerSum % 8) || 8;
        var movingLine = (totalSum % 6) || 6;

        var primaryNum = KING_WEN[upperId][lowerId];

        // Tính Quẻ Biến bằng cách đảo hào động (1..3 ở Hạ Quái, 4..6 ở Thượng Quái)
        var changedUpperId = upperId;
        var changedLowerId = lowerId;
        if (movingLine <= 3) {
            var bitIdxLow = movingLine - 1;
            var newLowBits = TRIGRAMS[lowerId].bits ^ (1 << bitIdxLow);
            changedLowerId = BITS_TO_TRIGRAM[newLowBits];
        } else {
            var bitIdxUp = movingLine - 4;
            var newUpBits = TRIGRAMS[upperId].bits ^ (1 << bitIdxUp);
            changedUpperId = BITS_TO_TRIGRAM[newUpBits];
        }
        var transformedNum = KING_WEN[changedUpperId][changedLowerId];

        // Tính Quẻ Hỗ (lập từ hào 2-3-4 làm Hạ Quái Hỗ, hào 3-4-5 làm Thượng Quái Hỗ)
        var lowBits = TRIGRAMS[lowerId].bits;
        var upBits = TRIGRAMS[upperId].bits;
        var lines6 = [
            (lowBits >> 0) & 1,
            (lowBits >> 1) & 1,
            (lowBits >> 2) & 1,
            (upBits >> 0) & 1,
            (upBits >> 1) & 1,
            (upBits >> 2) & 1
        ];
        var nucLowerBits = (lines6[1] << 0) | (lines6[2] << 1) | (lines6[3] << 2);
        var nucUpperBits = (lines6[2] << 0) | (lines6[3] << 1) | (lines6[4] << 2);
        var nucLowerId = BITS_TO_TRIGRAM[nucLowerBits];
        var nucUpperId = BITS_TO_TRIGRAM[nucUpperBits];
        var nuclearNum = KING_WEN[nucUpperId][nucLowerId];

        var primaryHex = buildHexInfo(primaryNum, upperId, lowerId, ichingMap);
        var nuclearHex = buildHexInfo(nuclearNum, nucUpperId, nucLowerId, ichingMap);
        var transformedHex = buildHexInfo(transformedNum, changedUpperId, changedLowerId, ichingMap);

        // Phân bổ 20đ: Quẻ Chủ (10đ) + Quẻ Hỗ (4đ) + Quẻ Biến (6đ)
        var primaryPoints = { dai_cat: 10, cat: 8, binh: 5.5, hung: 2.5 };
        var nuclearPoints = { dai_cat: 4, cat: 3.2, binh: 2.2, hung: 1 };
        var transPoints = { dai_cat: 6, cat: 4.8, binh: 3.3, hung: 1.5 };

        var score =
            (primaryPoints[primaryHex.rating] || 5.5) +
            (nuclearPoints[nuclearHex.rating] || 2.2) +
            (transPoints[transformedHex.rating] || 3.3);

        return {
            score: round1(clamp(score, 0, 20)),
            maxScore: 20,
            upperPart: upperPart,
            lowerPart: lowerPart,
            upperSum: upperSum,
            lowerSum: lowerSum,
            movingLine: movingLine,
            primaryHex: primaryHex,
            nuclearHex: nuclearHex,
            transformedHex: transformedHex
        };
    }

    // =========================================================================
    // 7. LAYER 4: VẬN 9 + TỔNG NÚT + 80 LINH ĐỘNG SỐ (10 ĐIỂM)
    // =========================================================================

    function analyzeVan9LinhDong(digits, simData) {
        // 1. Vận 9 (2024–2043): số 9 Đương Vận, số 1 Sinh Khí
        var count9 = 0;
        var count1 = 0;
        for (var i = 0; i < digits.length; i++) {
            if (digits.charAt(i) === "9") count9++;
            else if (digits.charAt(i) === "1") count1++;
        }
        var van9Score = 0.5;
        if (count9 >= 2) van9Score = 3;
        else if (count9 === 1 && count1 >= 1) van9Score = 2.5;
        else if (count9 === 1) van9Score = 2;
        else if (count1 >= 1) van9Score = 1.5;

        // 2. Tổng nút (tổng các chữ số % 10)
        var digitSum = sumDigits(digits);
        var nut = digitSum % 10;
        var nutScoreMap = { 9: 3, 8: 2.5, 7: 2, 6: 1.8, 5: 1.5, 3: 1.2, 2: 1.0, 1: 1.0, 4: 0.8, 0: 1.2 };
        var nutScore = nutScoreMap[nut] != null ? nutScoreMap[nut] : 1;

        // 3. 80 Linh Động Số (4 số cuối % 80, dư 0 -> 80)
        var tail4Str = digits.slice(-4);
        var tail4Num = parseInt(tail4Str, 10);
        var rem80 = tail4Num % 80;
        var linhDongKey = String(rem80 === 0 ? 80 : rem80);
        var linhDongEntry = (simData.linhDong80 && simData.linhDong80[linhDongKey]) || {
            title: "Số lý " + linhDongKey,
            tone: "neutral",
            meaning: "Chưa có dữ liệu giải nghĩa."
        };
        var linhDongScore = linhDongEntry.tone === "good" ? 4 : (linhDongEntry.tone === "neutral" ? 2.5 : 1);

        return {
            score: round1(clamp(van9Score + nutScore + linhDongScore, 0, 10)),
            maxScore: 10,
            van9: {
                count9: count9,
                count1: count1,
                score: van9Score,
                maxScore: 3
            },
            digitSum: digitSum,
            nut: nut,
            nutScore: nutScore,
            nutMaxScore: 3,
            tail4: tail4Str,
            linhDongKey: linhDongKey,
            linhDong: linhDongEntry,
            linhDongScore: linhDongScore,
            linhDongMaxScore: 4
        };
    }


    // =========================================================================
    // 7B. GÓC NHÌN 3 TRƯỜNG PHÁI & BỘ GIẢI PHÁP THỰC DỤNG THEO NGÀNH NGHỀ
    // =========================================================================

    var CAREER_PROFILES = [
        {
            key: "sales",
            label: "Kinh doanh / Sale / Tư vấn",
            shortLabel: "Kinh doanh • Sale",
            idealStars: ["thien_y", "sinh_khi", "hoa_hai", "dien_nien"]
        },
        {
            key: "tech",
            label: "Công nghệ / IT / Sáng tạo",
            shortLabel: "IT • Sáng tạo",
            idealStars: ["ngu_quy", "dien_nien", "sinh_khi", "phuc_vi"]
        },
        {
            key: "office",
            label: "Quản lý / Văn phòng / Hành chính",
            shortLabel: "Văn phòng • Quản lý",
            idealStars: ["dien_nien", "thien_y", "phuc_vi", "sinh_khi"]
        },
        {
            key: "service",
            label: "Dịch vụ / Thẩm mỹ / Truyền thông",
            shortLabel: "Dịch vụ • Truyền thông",
            idealStars: ["luc_sat", "sinh_khi", "thien_y", "hoa_hai"]
        },
        {
            key: "invest",
            label: "Đầu tư / Bất động sản / Tự do",
            shortLabel: "Đầu tư • BĐS",
            idealStars: ["tuyet_menh", "thien_y", "sinh_khi", "dien_nien"]
        }
    ];

    var ELEMENT_REMEDY_PRESETS = {
        wood: {
            key: "wood",
            vi: "Mộc",
            caseColors: "Xanh lá trầm, xanh rêu, xanh ngọc lục bảo",
            caseMaterial: "Ốp nhám mờ, họa tiết lá/tre hoặc dây đeo vải dệt tự nhiên",
            wallpaper: "Rừng cây xanh có nắng sớm, lá xanh tối giản hoặc tre trúc thanh tịnh",
            deskTip: "Đặt điện thoại ở góc trái bàn (Thanh Long), gần chậu cây nhỏ hoặc sổ tay bìa xanh để nuôi khí sinh trưởng."
        },
        fire: {
            key: "fire",
            vi: "Hỏa",
            caseColors: "Đỏ đô, cam đất, tím trầm hoặc hồng phấn nhạt",
            caseMaterial: "Ốp nhựa cứng bóng nhẹ, dây đeo mảnh sắc ấm (tránh ốp kim loại dày lạnh)",
            wallpaper: "Ánh bình minh, mặt trời mọc trên núi hoặc hình khối ấm áp tối giản",
            deskTip: "Đặt điện thoại nơi có ánh sáng tốt phía trước bên trái bàn làm việc; tránh đặt sát cốc nước lớn."
        },
        earth: {
            key: "earth",
            vi: "Thổ",
            caseColors: "Vàng cát, nâu da bò, be trầm hoặc ghi ấm",
            caseMaterial: "Ốp da thật/da PU vân mờ, dây đeo hạt đá mắt hổ hoặc thạch anh vàng nhỏ",
            wallpaper: "Đỉnh núi vững chãi, cát sa mạc hoàng hôn hoặc kết cấu đá tự nhiên tối giản",
            deskTip: "Đặt điện thoại phẳng trên đế kê gọn gàng ở góc trái bàn (không để chênh vênh sát mép bàn)."
        },
        metal: {
            key: "metal",
            vi: "Kim",
            caseColors: "Trắng sữa, bạc titan, xám khói hoặc vàng champagne",
            caseMaterial: "Ốp viền hợp kim mảnh, màu trơn sắc nét hoặc móc khóa kim loại tối giản",
            wallpaper: "Hình học tối giản nền sáng, mây trắng trên đỉnh núi hoặc dải kim loại ánh bạc",
            deskTip: "Giữ góc đặt điện thoại thật gọn gàng, ngăn nắp; có thể dùng giá đỡ nhôm để tăng sự dứt khoát."
        },
        water: {
            key: "water",
            vi: "Thủy",
            caseColors: "Xanh navy, đen nhám, xanh dương đậm hoặc ốp trong suốt",
            caseMaterial: "Ốp trong suốt viền chống sốc, ốp silicon đen mịn hoặc dây đeo đen/xanh thẫm",
            wallpaper: "Mặt hồ phẳng lặng, sóng biển đêm tối giản hoặc bầu trời sao dịu mắt",
            deskTip: "Đặt điện thoại ở góc trái bàn làm việc; giữ mặt kính sạch để luồng thông tin và dòng tiền lưu thông."
        }
    };

    var CAREER_STAR_TRANSLATIONS = {
        sales: {
            hoa_hai: "Có Họa Hại: dùng đúng vào việc tư vấn, thuyết phục, livestream hoặc chốt đơn sẽ thành Khẩu Tài; chỉ cần kiêng cãi tay đôi và chốt thỏa thuận bằng tin nhắn/văn bản.",
            tuyet_menh: "Có Tuyệt Mệnh: mạnh về dám chào đơn lớn và quyết nhanh, nhưng tránh cho khách nợ dài không có cọc.",
            ngu_quy: "Có Ngũ Quỷ: linh hoạt biến hóa kịch bản bán hàng, đổi lại dễ thay đổi kế hoạch sát giờ — nên có checklist chốt việc.",
            luc_sat: "Có Lục Sát: dễ tạo thiện cảm với khách hàng nhờ sự tinh tế, cần giữ ranh giới rõ giữa quan hệ công việc và cảm xúc cá nhân."
        },
        tech: {
            ngu_quy: "Có Ngũ Quỷ: rất hợp tư duy đột phá, debug bài toán khó, làm sáng tạo hoặc làm việc khung giờ khuya; cần chú ý giấc ngủ và sao lưu dữ liệu.",
            tuyet_menh: "Có Tuyệt Mệnh: hợp tập trung sâu (deep work) và đánh các dự án khó; nên tránh tự ôm việc một mình không báo tiến độ.",
            hoa_hai: "Có Họa Hại: dễ phản biện thẳng tính trong review/họp nhóm — nên góp ý bằng số liệu để tránh hiểu lầm.",
            luc_sat: "Có Lục Sát: tăng độ nhạy thẩm mỹ UI/UX và chi tiết sản phẩm, nhưng tránh ôm đồm quá nhiều đầu việc cùng lúc."
        },
        office: {
            hoa_hai: "Có Họa Hại: dễ vướng lời qua tiếng lại nơi công sở — nên ưu tiên báo cáo ngắn gọn bằng email/tài liệu thay vì tranh luận miệng.",
            tuyet_menh: "Có Tuyệt Mệnh: làm việc quyết liệt nhưng dễ tạo áp lực cho đồng nghiệp; cần phân quyền rõ và giữ nhịp trao đổi mềm mỏng.",
            ngu_quy: "Có Ngũ Quỷ: hay phải xử lý việc phát sinh đột xuất hoặc đổi yêu cầu; nên giữ bản dự phòng cho các mốc deadline.",
            luc_sat: "Có Lục Sát: dễ bận tâm tiểu tiết và cảm xúc xung quanh; nên tách bạch giờ nghỉ sau khi rời văn phòng."
        },
        service: {
            luc_sat: "Có Lục Sát: tạo sức hút cá nhân, gu thẩm mỹ và duyên nghề dịch vụ/truyền thông; chỉ cần quản lý kỳ vọng khách hàng rõ ràng từ đầu.",
            hoa_hai: "Có Họa Hại: lợi cho giao tiếp, dẫn chuyện và chăm sóc khách hàng; chú ý giữ tông giọng điềm tĩnh khi xử lý phản hồi khó.",
            ngu_quy: "Có Ngũ Quỷ: giàu ý tưởng nội dung mới lạ, hợp xoay trục nhanh theo xu hướng; nên chuẩn hóa lịch đăng để không bị đứt nhịp.",
            tuyet_menh: "Có Tuyệt Mệnh: quyết đoán khi nhận dự án lớn, cần đọc kỹ điều khoản bàn giao để tránh làm quá phạm vi."
        },
        invest: {
            tuyet_menh: "Có Tuyệt Mệnh: hợp bản lĩnh ra quyết định nhanh và dám nắm cơ hội lớn, nhưng bắt buộc đặt ngưỡng cắt lỗ và kiểm tra pháp lý trước khi xuống tiền.",
            ngu_quy: "Có Ngũ Quỷ: nhạy với thông tin thị trường và cơ hội ngách; tuyệt đối tránh giao dịch theo tin đồn hoặc quyết định lúc thiếu ngủ.",
            hoa_hai: "Có Họa Hại: lợi thế đàm phán giá, cần ghi nhận mọi cam kết đặt cọc/hoa hồng thành văn bản rõ ràng.",
            luc_sat: "Có Lục Sát: dễ bị dao động tâm lý trước biến động ngắn hạn — nên bám đúng kế hoạch phân bổ vốn."
        }
    };

    function buildPerspectives(batCuc, nguHanh, iching) {
        // 1. Góc nhìn Bát Cực Linh Số
        var bcPct = Math.round((batCuc.score / batCuc.maxScore) * 100);
        var bcTone = bcPct >= 72 ? "good" : (bcPct >= 52 ? "neutral" : (bcPct >= 38 ? "warn" : "bad"));
        var bcVerdict = bcPct >= 75 ? "Rất đẹp" : (bcPct >= 58 ? "Khá ổn" : (bcPct >= 42 ? "Trung bình" : "Nhiều hung tinh"));
        var bcSummary = batCuc.goodCount + " cặp Cát / " + batCuc.badCount + " cặp Hung" +
            (batCuc.combinations.length ? " (" + batCuc.combinations.length + " tổ hợp chế hóa)" : "") +
            (batCuc.trailingZero ? "; số 0 ở cuối làm tụt khí cặp chốt." : ".");

        // 2. Góc nhìn Ngũ Hành & Bát Tự
        var nhPct = Math.round((nguHanh.score / nguHanh.maxScore) * 100);
        var nhTone = nhPct >= 72 ? "good" : (nhPct >= 52 ? "neutral" : "warn");
        var nhVerdict = nhPct >= 72 ? "Hợp mệnh" : (nhPct >= 52 ? "Tương đối" : "Cần bổ trợ");
        var nhSummary = "Hệ " + (nguHanh.systemShortLabel || "Lạc Thư") + ": vượng " + nguHanh.dominantElementVi + ", " +
            nguHanh.yinCount + " Âm / " + nguHanh.yangCount + " Dương" +
            (nguHanh.hasProfile ? " — " + nguHanh.relation.label + "." : " (chưa nạp giờ/ngày sinh).");

        // 3. Góc nhìn Kinh Dịch Mai Hoa
        var kdPct = Math.round((iching.score / iching.maxScore) * 100);
        var kdTone = kdPct >= 72 ? "good" : (kdPct >= 52 ? "neutral" : "warn");
        var kdVerdict = kdPct >= 75 ? "Cát lợi" : (kdPct >= 55 ? "Bình ổn" : "Cần thận trọng");
        var kdSummary = "Chủ: " + iching.primaryHex.name + " (" + iching.primaryHex.ratingLabel + ")" +
            " • Hỗ: " + iching.nuclearHex.name +
            " • Biến: " + iching.transformedHex.name + " (" + iching.transformedHex.ratingLabel + ").";

        return [
            { key: "bat_cuc", school: "Bát Cực Linh Số", verdict: bcVerdict, tone: bcTone, summary: bcSummary },
            { key: "ngu_hanh", school: "Ngũ Hành & Bát Tự", verdict: nhVerdict, tone: nhTone, summary: nhSummary },
            { key: "kinh_dich", school: "Kinh Dịch Mai Hoa", verdict: kdVerdict, tone: kdTone, summary: kdSummary }
        ];
    }

    function resolveRemedyElement(nguHanh) {
        var dom = nguHanh.dominantElement || "earth";
        var pm = nguHanh.profileMatch;

        if (pm && (pm.dungThan || pm.menhElement)) {
            var target = pm.dungThan || pm.menhElement;
            // Nếu hành chủ đạo SIM khắc mệnh chủ -> ưu tiên Hành Thông Quan (SIM sinh X, X sinh Mệnh)
            if (pm.menhElement && CTRL_MAP[dom] === pm.menhElement) {
                var bridge = GEN_MAP[dom];
                return {
                    element: bridge,
                    role: "Hành Thông Quan",
                    reason: "SIM vượng " + ELEMENTS_VI[dom] + " khắc bản mệnh " + ELEMENTS_VI[pm.menhElement] +
                        ", nên dùng hành " + ELEMENTS_VI[bridge] + " đứng giữa thông quan (" +
                        ELEMENTS_VI[dom] + " sinh " + ELEMENTS_VI[bridge] + " sinh " + ELEMENTS_VI[pm.menhElement] + ")."
                };
            }
            // Nếu hành SIM trùng Kỵ Thần -> ưu tiên Dụng Thần
            if (pm.kyThan && dom === pm.kyThan && pm.dungThan) {
                return {
                    element: pm.dungThan,
                    role: "Bổ trợ Dụng Thần",
                    reason: "SIM thiên về Kỵ Thần " + ELEMENTS_VI[pm.kyThan] +
                        "; tăng cường Dụng Thần " + ELEMENTS_VI[pm.dungThan] + " trên phụ kiện và hình nền để kéo lại cân bằng."
                };
            }
            return {
                element: target,
                role: pm.dungThan ? "Kích hoạt Dụng Thần" : "Hợp Bản Mệnh",
                reason: "Ưu tiên hành " + ELEMENTS_VI[target] + " để đồng bộ trường khí điện thoại với lá số Bát Tự của bạn."
            };
        }

        // Không có ngày sinh: nếu một hành quá trội -> dùng hành tiết khí (SIM sinh ra), ngược lại bù hành đang khuyết
        var counts = nguHanh.elementCounts || {};
        var total = 0;
        var keys = ["wood", "fire", "earth", "metal", "water"];
        for (var i = 0; i < keys.length; i++) total += (counts[keys[i]] || 0);
        if (total > 0 && (counts[dom] || 0) / total >= 0.4) {
            var ventEl = GEN_MAP[dom];
            return {
                element: ventEl,
                role: "Tiết khí cân bằng",
                reason: "Dãy số đang thiên vượng hành " + ELEMENTS_VI[dom] +
                    "; bổ sung hành " + ELEMENTS_VI[ventEl] + " giúp lưu thông năng lượng mượt hơn."
            };
        }

        // Tìm hành thiếu (ưu tiên hành sinh hoặc được sinh bởi hành chủ đạo)
        var preferredOrder = [GEN_MAP[dom], dom, "earth", "wood", "water", "metal", "fire"];
        var chosen = GEN_MAP[dom];
        for (var j = 0; j < preferredOrder.length; j++) {
            var candidate = preferredOrder[j];
            if ((counts[candidate] || 0) === 0) {
                chosen = candidate;
                break;
            }
        }
        return {
            element: chosen,
            role: "Bù hành khuyết",
            reason: "Dãy số đang thiếu hoặc yếu hành " + ELEMENTS_VI[chosen] +
                "; bổ sung sắc thái hành " + ELEMENTS_VI[chosen] + " giúp tổng thể ngũ hành tròn đầy hơn."
        };
    }

    function buildPracticalGuide(analysisResult, careerKey) {
        if (!analysisResult || !analysisResult.valid) return null;
        var chosenKey = careerKey || "sales";
        var careerDef = CAREER_PROFILES[0];
        for (var i = 0; i < CAREER_PROFILES.length; i++) {
            if (CAREER_PROFILES[i].key === chosenKey) {
                careerDef = CAREER_PROFILES[i];
                break;
            }
        }

        var batCuc = analysisResult.layers.batCuc;
        var nguHanh = analysisResult.layers.nguHanh;
        var remedyInfo = resolveRemedyElement(nguHanh);
        var preset = ELEMENT_REMEDY_PRESETS[remedyInfo.element] || ELEMENT_REMEDY_PRESETS.earth;

        // Gom các sao Hung & Cát nổi bật (ưu tiên vùng đuôi)
        var hungSet = {};
        var goodSet = {};
        var tailHung = [];
        for (var t = 0; t < batCuc.tokens.length; t++) {
            var tk = batCuc.tokens[t];
            if (tk.nature === "bad") {
                hungSet[tk.starId] = true;
                if (tk.isTailZone) tailHung.push(tk.starId);
            } else {
                goodSet[tk.starId] = true;
            }
        }

        var hasTuyetMenh = !!hungSet.tuyet_menh;
        var hasNguQuy = !!hungSet.ngu_quy;
        var hasLucSat = !!hungSet.luc_sat;
        var hasHoaHai = !!hungSet.hoa_hai;
        var needsStrongRemedy = analysisResult.totalScore < 62 || tailHung.length > 0 || batCuc.trailingZero;

        // 1. Góc nhìn theo ngành nghề
        var careerNotes = [];
        var starMap = CAREER_STAR_TRANSLATIONS[careerDef.key] || CAREER_STAR_TRANSLATIONS.sales;
        var hungOrder = ["tuyet_menh", "ngu_quy", "hoa_hai", "luc_sat"];
        for (var h = 0; h < hungOrder.length; h++) {
            var hid = hungOrder[h];
            if (hungSet[hid] && starMap[hid]) {
                careerNotes.push(starMap[hid]);
            }
        }

        if (careerNotes.length === 0) {
            careerNotes.push(
                "Dãy số không có Hung tinh Bát Cực nổi cộm — rất thuận làm số liên hệ chính cho nhóm " +
                careerDef.label + "."
            );
        }

        if (goodSet.thien_y || goodSet.dien_nien) {
            careerNotes.push(
                "Điểm tựa Cát tinh (" +
                [goodSet.thien_y ? "Thiên Y" : "", goodSet.dien_nien ? "Diên Niên" : "", goodSet.sinh_khi ? "Sinh Khí" : ""]
                    .filter(Boolean).join(", ") +
                ") giúp giữ uy tín chuyên môn và dễ tụ tài khi giao dịch trực tiếp."
            );
        } else if (goodSet.sinh_khi) {
            careerNotes.push("Có Sinh Khí trợ quý nhân — nên chủ động mở rộng kết nối và đối tác mới qua số máy này.");
        }

        // 2. Chọn cặp số cát tinh gợi ý cho Mật khẩu mở khóa / mã PIN
        var pinPairs = "13, 68 hoặc 19, 78";
        var pinReason = "giúp củng cố năng lượng Thiên Y (tài lộc) và Diên Niên (ổn định).";
        if (hasTuyetMenh) {
            pinPairs = "13, 68, 49 (Thiên Y)";
            pinReason = "để chế hóa Tuyệt Mệnh thành đầu tư sinh lời và giữ được tiền.";
        } else if (hasNguQuy) {
            pinPairs = "14, 67 (Sinh Khí) + 13, 68 (Thiên Y)";
            pinReason = "để đưa sự linh hoạt của Ngũ Quỷ vào quỹ đạo có quý nhân dẫn dắt.";
        } else if (hasLucSat || hasHoaHai) {
            pinPairs = "19, 78, 34 (Diên Niên)";
            pinReason = "để khóa bớt thị phi/dao động cảm xúc, chuyển thành sự chuyên nghiệp.";
        }

        // 3. Thói quen bàn làm việc, túi quần & đầu giường
        var placementParts = [preset.deskTip];
        if (hasNguQuy || hasLucSat) {
            placementParts.push("Khi ngủ nên đặt điện thoại cách đầu giường ít nhất 1m hoặc bật chế độ Không làm phiền để tránh nặng đầu, khó ngủ.");
        } else if (hasTuyetMenh) {
            placementParts.push("Tránh để máy ở mép bàn hoặc túi áo ngực sát tim; nên dùng ốp chống sốc chắc tay.");
        } else {
            placementParts.push("Khi di chuyển nên cất gọn trong túi quần trước hoặc ngăn riêng, hạn chế để chung với chìa khóa sắc nhọn.");
        }

        // 4. Chiến lược Mật khẩu & SIM 2 / eSIM
        var digitalText = "Mật khẩu mở máy (4–6 số): nên gài cặp " + pinPairs + " ở cuối " + pinReason;
        if (batCuc.trailingZero) {
            digitalText += " Riêng SIM đuôi 0, tránh kết thúc mật khẩu bằng số 0 — hãy chốt bằng số 8 hoặc 9.";
        }
        if (analysisResult.totalScore < 58) {
            digitalText += " Nếu chưa tiện đổi SIM vì gắn ngân hàng/khách cũ: giữ nguyên SIM này để nhận cuộc gọi cũ, lắp thêm 1 eSIM/SIM phụ đẹp làm số Zalo & giao dịch mới.";
        }

        // 5. Hình nền
        var wallpaperText = preset.wallpaper + ".";
        if (hasNguQuy || hasTuyetMenh) {
            wallpaperText += " Ưu tiên bố cục thoáng, ít chi tiết rối mắt để hạ nhiệt cảm xúc khi nhận cuộc gọi gấp.";
        }

        return {
            modeHeadline: needsStrongRemedy
                ? "Giải pháp cân bằng ngay trên điện thoại (không cần vội đổi SIM)"
                : "Mẹo tối ưu trường khí điện thoại để kích thêm cát lợi",
            needsStrongRemedy: needsStrongRemedy,
            remedyElement: remedyInfo,
            career: {
                key: careerDef.key,
                label: careerDef.label,
                shortLabel: careerDef.shortLabel,
                notes: careerNotes
            },
            actions: [
                {
                    key: "case_charm",
                    title: "Ốp lưng & Dây đeo",
                    badge: "Hành " + preset.vi,
                    text: "Ưu tiên tông " + preset.caseColors + ". " + preset.caseMaterial + "."
                },
                {
                    key: "wallpaper",
                    title: "Hình nền màn hình khóa",
                    badge: "Điểm neo thị giác",
                    text: wallpaperText
                },
                {
                    key: "placement",
                    title: "Bàn làm việc & Thói quen",
                    badge: "Vị trí đặt máy",
                    text: placementParts.join(" ")
                },
                {
                    key: "digital_balance",
                    title: "Mật khẩu & SIM 2 / eSIM",
                    badge: "Cân bằng không cần đổi SIM",
                    text: digitalText
                }
            ]
        };
    }

    // =========================================================================
    // 8. MAIN API: analyzePhone & comparePhones
    // =========================================================================

    function resolveGrade(score) {
        if (score >= 85) return { code: "dai_cat", label: "Đại Cát", tone: "good" };
        if (score >= 72) return { code: "cat", label: "Cát Lợi", tone: "good" };
        if (score >= 58) return { code: "trung_binh", label: "Trung Bình Khá", tone: "neutral" };
        if (score >= 45) return { code: "can_luu_y", label: "Cần Lưu Ý", tone: "warn" };
        return { code: "hung", label: "Nên Cân Nhắc Đổi", tone: "bad" };
    }

    function analyzePhone(rawInput, options) {
        var opts = options || {};
        var simData = opts.simData || _cache.simData;
        if (!simData) {
            return {
                valid: false,
                error: "Chưa nạp dữ liệu api/sim-data.json. Hãy gọi SimEngine.init() hoặc truyền options.simData."
            };
        }

        var ichingMap = opts.ichingData ? normalizeIchingMap(opts.ichingData) : _cache.ichingMap;
        var norm = normalizePhone(rawInput, simData.carrierPrefixes);
        if (!norm.valid) {
            return norm;
        }

        var batCuc = analyzeBatCuc(norm.digits, norm.mode, simData);
        var nguHanh = analyzeNguHanh(norm.digits, opts.userProfile || null, opts.elementSystem || "lacthu");
        var iching = analyzeMaiHoa(norm.digits, ichingMap);
        var van9LinhDong = analyzeVan9LinhDong(norm.digits, simData);

        var rawTotal = batCuc.score + nguHanh.score + iching.score + van9LinhDong.score;
        var rawMax = batCuc.maxScore + nguHanh.maxScore + iching.maxScore + van9LinhDong.maxScore; // 100 hoặc 90
        var totalScore = round1(clamp((rawTotal / rawMax) * 100, 0, 100));
        var grade = resolveGrade(totalScore);

        // Cung Lạc Thư từ 4 số cuối (dùng cho Kỳ Môn Độn Giáp Tab 2)
        var tail4Num = parseInt(norm.digits.slice(-4), 10);
        var palaceNum = (tail4Num % 9) || 9;

        var resultObj = {
            valid: true,
            input: norm.raw,
            digits: norm.digits,
            formatted: norm.formatted,
            mode: norm.mode,
            carrier: norm.carrier,
            totalScore: totalScore,
            rawTotal: round1(rawTotal),
            rawMax: rawMax,
            grade: grade,
            lacThuPalace: {
                palace: palaceNum,
                label: LAC_THU_PALACES[palaceNum]
            },
            perspectives: buildPerspectives(batCuc, nguHanh, iching),
            layers: {
                batCuc: batCuc,
                nguHanh: nguHanh,
                iching: iching,
                van9LinhDong: van9LinhDong
            }
        };
        resultObj.practicalGuide = buildPracticalGuide(resultObj, opts.career || "sales");
        return resultObj;
    }

    function comparePhones(rawA, rawB, options) {
        var resA = analyzePhone(rawA, options);
        var resB = analyzePhone(rawB, options);
        if (!resA.valid || !resB.valid) {
            return {
                valid: false,
                phoneA: resA,
                phoneB: resB,
                error: !resA.valid ? ("SIM 1: " + resA.error) : ("SIM 2: " + resB.error)
            };
        }

        var diff = round1(resA.totalScore - resB.totalScore);
        var winner = diff > 0.5 ? "A" : (diff < -0.5 ? "B" : "tie");

        var layerDefs = [
            { key: "batCuc", label: "Bát Cực Linh Số" },
            { key: "nguHanh", label: "Ngũ Hành & Âm Dương" },
            { key: "iching", label: "Quẻ Kinh Dịch Mai Hoa" },
            { key: "van9LinhDong", label: "Vận 9 & 80 Linh Động Số" }
        ];

        var layerComparison = layerDefs.map(function (ld) {
            var la = resA.layers[ld.key];
            var lb = resB.layers[ld.key];
            var d = round1(la.score - lb.score);
            return {
                key: ld.key,
                label: ld.label,
                scoreA: la.score,
                scoreB: lb.score,
                maxScore: la.maxScore,
                diff: d,
                winner: d > 0.2 ? "A" : (d < -0.2 ? "B" : "tie")
            };
        });

        var verdict = winner === "tie"
            ? "Hai số SIM có tổng điểm phong thủy tương đương nhau; hãy cân nhắc ưu tiên theo mục tiêu (tài lộc, sự nghiệp hay quý nhân)."
            : (winner === "A"
                ? ("SIM 1 (" + resA.formatted + ") nhỉnh hơn +" + Math.abs(diff) + " điểm so với SIM 2 (" + resB.formatted + ").")
                : ("SIM 2 (" + resB.formatted + ") nhỉnh hơn +" + Math.abs(diff) + " điểm so với SIM 1 (" + resA.formatted + ")."));

        return {
            valid: true,
            phoneA: resA,
            phoneB: resB,
            winner: winner,
            scoreDiff: diff,
            layerComparison: layerComparison,
            verdict: verdict
        };
    }

    return {
        init: init,
        setData: setData,
        isReady: isReady,
        normalizePhone: normalizePhone,
        analyzePhone: analyzePhone,
        comparePhones: comparePhones,
        buildPracticalGuide: buildPracticalGuide,
        CAREER_PROFILES: CAREER_PROFILES,
        ELEMENT_SYSTEMS: ELEMENT_SYSTEMS,
        ELEMENTS_VI: ELEMENTS_VI
    };
});
