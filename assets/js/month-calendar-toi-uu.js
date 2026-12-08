
// assets/js/month-calendar.js
// Chuyên trách Trang Chủ (index.html):
// - Mặc định mở đúng ngày hiện tại (new Date()) + đồng bộ URL ?date=YYYY-MM-DD (giữ ngày khi F5 & Chia sẻ)
// - Bento Picker Tháng (3x4) & Năm (cụm 12 năm động 1900 - 2100, năm 2026 nằm trong 2020 - 2031)
// - Nạp ngày lễ từ ./api/holidays/vietnam.json & ./api/holidays/buddhism.json (chống tràn ô lịch)
// - Chip Giờ Hoàng Đạo / Hắc Đạo kèm Bento Tooltip giải thích Sao, Nạp Âm, Tuổi hợp & Tuổi xung
(() => {
    "use strict";

    // Refactor: giữ API/HTML hiện tại, tải song song, cache giới hạn và chống race condition.
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const initNow = new Date();
    let currentYearNumber = initNow.getFullYear();
    let currentMonthNumber = initNow.getMonth() + 1;
    let selectedSolarDay = initNow.getDate();

    const getYearWindowStart = (year) => {
        const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));
        const start = Math.floor((clamped - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        return Math.min(start, MAX_YEAR - 11);
    };

    let yearWindowStart = getYearWindowStart(currentYearNumber);

    const monthApiCache = new Map();
    const loadedHistoryMonths = new Set();
    let activeDayVnEvents = [];
    let activeDayIntlEvents = [];
    let currentVnEventIndex = 0;
    let currentIntlEventIndex = 0;

    let holidaysList = [];
    const HOLIDAY_SOURCES = ["./api/holidays/vietnam.json", "./api/holidays/buddhism.json"];
    const holidaySourceCache = new Map();
    let holidayRequest = null;
    let holidayRetryAt = 0;
    const holidayIndex = new Map();
    const holidayPriority = new WeakMap();
    let historyRequestId = 0;
    let activeCell = null;
    let activeLegend = null;
    const dayInfoCache = new Map();
    const MAX_DAY_CACHE = 240;
    const domCache = new Map();

    // Chỉ cache các node tĩnh; các ô ngày được tạo lại riêng.
    const getEl = (id) => {
        const cached = domCache.get(id);
        if (cached?.isConnected) return cached;
        const el = document.getElementById(id);
        if (el) domCache.set(id, el);
        return el;
    };
    const setText = (id, value) => {
        const el = getEl(id);
        const text = String(value ?? "");
        if (el && el.textContent !== text) el.textContent = text;
    };
    const isValidMonth = (year, month) =>
        Number.isInteger(year) &&
        year >= MIN_YEAR &&
        year <= MAX_YEAR &&
        Number.isInteger(month) &&
        month >= 1 &&
        month <= 12;
    const daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
    const isValidDate = (year, month, day) =>
        isValidMonth(year, month) && Number.isInteger(day) && day >= 1 && day <= daysInMonth(year, month);
    const getDayInfo = (day, month, year) => {
        const key = `${year}-${month}-${day}`;
        if (dayInfoCache.has(key)) {
            const info = dayInfoCache.get(key);
            dayInfoCache.delete(key);
            dayInfoCache.set(key, info);
            return info;
        }
        const info = window.LunarEngine.getFullDayInfo(day, month, year);
        if (dayInfoCache.size >= MAX_DAY_CACHE) dayInfoCache.delete(dayInfoCache.keys().next().value);
        dayInfoCache.set(key, info);
        return info;
    };
    const isTrue = (value) =>
        value === true ||
        value === 1 ||
        value === "1" ||
        (typeof value === "string" && value.toLowerCase().trim() === "true");
    const asRecords = (data, keys = []) => {
        const items = Array.isArray(data) ? data : keys.map((key) => data?.[key]).find(Array.isArray);
        if (!items) throw new TypeError("JSON phải chứa một mảng dữ liệu");
        return items.filter((item) => item && typeof item === "object" && !Array.isArray(item));
    };
    const fetchJson = async (url) => {
        // Timeout để request lỗi không treo cache vô thời hạn.
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        try {
            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } finally {
            clearTimeout(timer);
        }
    };

    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    // 12 Thần Sát Hoàng Đạo / Hắc Đạo theo Canh Giờ (khởi Thanh Long theo Địa Chi ngày)
    const HOUR_STARS_12 = [
        { name: "Thanh Long", isGood: true, note: "Cát tinh bậc nhất, rất tốt cho khởi sự, xuất hành, ký kết." },
        { name: "Minh Đường", isGood: true, note: "Quý nhân phù trợ, hợp gặp gỡ đối tác, bàn việc công danh." },
        { name: "Thiên Hình", isGood: false, note: "Dễ phát sinh tranh cãi, trở ngại; tránh kiện tụng, việc lớn." },
        { name: "Chu Tước", isGood: false, note: "Dễ gặp thị phi khẩu thiệt; nên giữ lời ăn tiếng nói cẩn trọng." },
        { name: "Kim Quỹ", isGood: true, note: "Vượng tài lộc và hôn nhân, hợp giao dịch, cầu tài, đính ước." },
        { name: "Bảo Quang", isGood: true, note: "Cát khí ôn hòa, thuận lợi cho học tập, chữa bệnh, việc gia đạo." },
        { name: "Bạch Hổ", isGood: false, note: "Sát khí mạnh, nên tránh động thổ, khởi công, đi xa mạo hiểm." },
        { name: "Ngọc Đường", isGood: true, note: "Cát tinh hanh thông, hợp khai trương, chuyển nhà, ký hợp đồng." },
        { name: "Thiên Lao", isGood: false, note: "Dễ bị ràng buộc, chậm tiến độ; chỉ hợp xử lý việc nội bộ." },
        { name: "Huyền Vũ", isGood: false, note: "Dễ hao tổn, thất thoát; cẩn trọng giấy tờ, tiền bạc khi giao dịch." },
        { name: "Tư Mệnh", isGood: true, note: "Khí vận ổn định, hợp làm việc vào buổi chiều tối, tổng kết." },
        { name: "Câu Trần", isGood: false, note: "Dễ chậm trễ, vướng mắc; nên ưu tiên nghỉ ngơi hoặc việc nhẹ." },
    ];

    // Tam Hợp + Lục Hợp & Lục Xung cho 12 Địa Chi canh giờ (0: Tý -> 11: Hợi)
    const HOUR_BRANCH_RELATIONS = [
        { good: "Thìn, Thân, Sửu", clash: "Ngọ" },
        { good: "Tỵ, Dậu, Tý", clash: "Mùi" },
        { good: "Ngọ, Tuất, Hợi", clash: "Thân" },
        { good: "Mùi, Hợi, Tuất", clash: "Dậu" },
        { good: "Tý, Thân, Dậu", clash: "Tuất" },
        { good: "Sửu, Dậu, Thân", clash: "Hợi" },
        { good: "Dần, Tuất, Mùi", clash: "Tý" },
        { good: "Mão, Hợi, Ngọ", clash: "Sửu" },
        { good: "Tý, Thìn, Tỵ", clash: "Dần" },
        { good: "Sửu, Tỵ, Thìn", clash: "Mão" },
        { good: "Dần, Ngọ, Mão", clash: "Thìn" },
        { good: "Mão, Mùi, Dần", clash: "Tỵ" },
    ];

    const TRUC_ACTIONS_MAP = {
        Kiến: {
            doList: ["Xuất hành", "Khai trương", "Giá thú", "Nhậm chức"],
            dontList: ["Động thổ", "Đào đất", "Mở kho"],
        },
        Trừ: {
            doList: ["Cầu an", "Giải trừ xấu", "Dọn dẹp", "Khám chữa bệnh"],
            dontList: ["Khai trương lớn", "Đi xa", "Ký kết"],
        },
        Mãn: {
            doList: ["Tế tự", "Cầu tài", "Khai trương", "Sửa kho"],
            dontList: ["Động thổ", "Kiện tụng", "Nhậm chức"],
        },
        Bình: {
            doList: ["Tu tạo", "Nhập trạch", "Cưới gả", "Giao dịch"],
            dontList: ["Đào kênh", "Chôn cất", "Thưa kiện"],
        },
        Định: {
            doList: ["Ký kết", "Thương lượng", "Cầu danh", "Nhập học"],
            dontList: ["Thưa kiện", "Xuất hành xa", "Động thổ"],
        },
        Chấp: {
            doList: ["Xây dựng", "Tu bổ", "Tuyển dụng", "Tế tự"],
            dontList: ["Xuất hành xa", "Mở kho", "Di chuyển"],
        },
        Phá: {
            doList: ["Dỡ bỏ cũ", "Chữa bệnh", "Dọn dẹp", "Giải hạn"],
            dontList: ["Khai trương", "Cưới hỏi", "Ký hợp đồng"],
        },
        Nguy: {
            doList: ["Cầu phúc", "Tế tự", "Tu dưỡng", "Nghỉ ngơi"],
            dontList: ["Khai trương", "Xuất hành xa", "Động thổ"],
        },
        Thành: {
            doList: ["Khai trương", "Nhập học", "Cưới gả", "Nhập trạch"],
            dontList: ["Kiện tụng", "Tranh chấp", "Đập phá"],
        },
        Thu: {
            doList: ["Thu hoạch", "Cất trữ", "Mua tài sản", "Cầu tài"],
            dontList: ["An táng", "Khởi công lớn", "Xuất tiền"],
        },
        Khai: {
            doList: ["Khai trương", "Động thổ", "Cưới hỏi", "Xuất hành"],
            dontList: ["An táng", "Chôn cất", "Kiện tụng"],
        },
        Bế: {
            doList: ["Cầu phúc", "Tế tự", "Sửa kho", "Tu dưỡng"],
            dontList: ["Khai trương", "Xuất hành", "Động thổ"],
        },
    };

    // ==================== 1. ĐỒNG BỘ URL QUERY (?date=YYYY-MM-DD) ====================
    const syncDateToUrl = (year, month, day, { clear = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            if (clear) {
                url.searchParams.delete("date");
            } else {
                url.searchParams.set("date", `${year}-${pad(month)}-${pad(day)}`);
            }
            const next = `${url.pathname}${url.search}${url.hash}`;
            if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
                window.history.replaceState({ ...window.history.state, year, month, day }, "", next);
            }
        } catch (err) {
            // Bỏ qua nếu mở trực tiếp bằng giao thức file:// bị hạn chế history
        }
    };

    const parseDateFromUrl = () => {
        const raw = new URLSearchParams(window.location.search).get("date");
        if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
        const [y, m, d] = raw.split("-").map(Number);
        if (!isValidDate(y, m, d)) return null;
        return { year: y, month: m, day: d };
    };

    // ==================== 2. NẠP & KHỚP DỮ LIỆU NGÀY LỄ TỪ api/holidays/ ====================
    // Cache từng nguồn thành công; nguồn lỗi được retry khi điều hướng hoặc online.
    const loadHolidaysData = () => {
        if (holidaySourceCache.size === HOLIDAY_SOURCES.length || Date.now() < holidayRetryAt) {
            return holidayRequest || Promise.resolve(false);
        }
        if (holidayRequest) return holidayRequest;
        holidayRequest = Promise.all(
            HOLIDAY_SOURCES.map(async (url) => {
                if (holidaySourceCache.has(url)) return false;
                try {
                    const records = asRecords(await fetchJson(url), ["data", "holidays", "events"]);
                    holidaySourceCache.set(url, records);
                    return true;
                } catch (error) {
                    console.warn("[Calendar] Không tải được ngày lễ:", url, error);
                    return false;
                }
            }),
        )
            .then((changes) => {
                if (holidaySourceCache.size !== HOLIDAY_SOURCES.length) holidayRetryAt = Date.now() + 15000;
                if (!changes.some(Boolean)) return false;
                holidaysList = HOLIDAY_SOURCES.flatMap((url) => holidaySourceCache.get(url) || []);
                rebuildHolidayIndex();
                return true;
            })
            .finally(() => {
                holidayRequest = null;
            });
        return holidayRequest;
    };

    const getHolidayPriorityScore = (item) => {
        let score = 0;
        if (isTrue(item.is_day_off)) score += 100;
        if (item.tradition === "vietnam") score += 30;
        if (isTrue(item.is_major)) score += 20;
        if (isTrue(item.show_on_grid)) score += 10;
        if (item.category === "public_holiday") score += 15;
        else if (item.category === "traditional") score += 8;
        else if (item.category === "major") score += 6;
        return score;
    };

    const rebuildHolidayIndex = () => {
        holidayIndex.clear();
        holidaysList.forEach((item, order) => {
            let key;
            const month = Number(item.month);
            const day = Number(item.day);
            switch (item.calendar_type) {
                case "solar":
                    key = `s:${month}:${day}`;
                    break;
                case "lunar":
                    if (item.rule?.type === "last_day_of_lunar_year") key = "end:12";
                    else if (item.rule?.type === "last_day_of_lunar_month") key = `end:${month}`;
                    else key = `l:${month}:${day}`;
                    break;
                case "nth_weekday":
                    if (item.rule) key = `w:${month}:${Number(item.rule.weekday)}:${Number(item.rule.nth)}`;
                    break;
                case "solar_term":
                    key = item.rule?.slug ? `t:${toSlug(item.rule.slug)}` : `s:${month}:${day}`;
                    break;
            }
            if (!key) return;
            holidayPriority.set(item, { score: getHolidayPriorityScore(item), order });
            if (!holidayIndex.has(key)) holidayIndex.set(key, []);
            holidayIndex.get(key).push(item);
        });
    };

    const getHolidaysForDate = (sDay, sMonth, sYear, dayInfo) => {
        if (!holidaysList.length) {
            return dayInfo.badgeText
                ? [
                      {
                          short_label: dayInfo.badgeText,
                          name: { vi: dayInfo.badgeText },
                          show_on_grid: true,
                          is_major: false,
                          is_day_off: false,
                          tradition: "vietnam",
                      },
                  ]
                : [];
        }
        const weekday = new Date(Date.UTC(sYear, sMonth - 1, sDay)).getUTCDay();
        const get = (key) => holidayIndex.get(key) || [];
        const matched = [...get(`s:${sMonth}:${sDay}`), ...get(`w:${sMonth}:${weekday}:${Math.ceil(sDay / 7)}`)];
        if (!dayInfo.lunarLeap) {
            matched.push(...get(`l:${dayInfo.lunarMonth}:${dayInfo.lunarDay}`));
            if (dayInfo.lunarDay === (dayInfo.isFullMonth ? 30 : 29)) {
                matched.push(...get(`end:${dayInfo.lunarMonth}`));
            }
        }
        const termSlug = toSlug(dayInfo.solarTerm);
        const terms = get(`t:${termSlug}`);
        if (terms.length) {
            const previous = new Date(Date.UTC(sYear, sMonth - 1, sDay - 1));
            const y = previous.getUTCFullYear(),
                m = previous.getUTCMonth() + 1,
                d = previous.getUTCDate();
            // Không gọi engine ngoài phạm vi; tại biên không suy đoán ngày bắt đầu tiết khí.
            if (isValidDate(y, m, d) && toSlug(getDayInfo(d, m, y).solarTerm) !== termSlug) {
                matched.push(...terms);
            }
        }
        return matched.sort((a, b) => {
            const pa = holidayPriority.get(a),
                pb = holidayPriority.get(b);
            return pb.score - pa.score || pa.order - pb.order;
        });
    };

    const resolveCellHolidayDisplay = (sDay, sMonth, sYear, dayInfo) => {
        const matched = getHolidaysForDate(sDay, sMonth, sYear, dayInfo);
        const gridItem = matched.find((item) => isTrue(item.show_on_grid));

        let badgeText = "";
        let isHoliday = false;

        if (gridItem) {
            badgeText = gridItem.short_label || gridItem.name?.vi || "";
            isHoliday = true;
        } else if (dayInfo.lunarDay === 1 && !dayInfo.lunarLeap) {
            badgeText = "Mùng 1";
            isHoliday = true;
        } else if (dayInfo.lunarDay === 15 && !dayInfo.lunarLeap) {
            badgeText = "Rằm";
            isHoliday = true;
        } else if (matched.length > 0) {
            isHoliday = true;
        }

        const fullNames = matched.map((item) => item.name?.vi || item.short_label).filter(Boolean);
        return {
            badgeText,
            isHoliday,
            matched,
            fullNames,
            primaryName: fullNames[0] || badgeText,
        };
    };

    // ==================== 3. LỊCH SỬ NGÀY NÀY NĂM XƯA ====================
    // Cache Promise đang chạy và dữ liệu thành công; tối đa 12 tháng.
    const fetchMonthHistoryData = (monthNum) => {
        const m = Number(monthNum);
        if (!Number.isInteger(m) || m < 1 || m > 12) return Promise.resolve([]);
        if (monthApiCache.has(m)) return monthApiCache.get(m);
        const paths = [...new Set([`./api/thang-${m}.json`, `./api/thang-${pad(m)}.json`])];
        const request = (async () => {
            let lastError;
            for (const path of paths) {
                try {
                    const records = asRecords(await fetchJson(path), ["data", "events"]);
                    loadedHistoryMonths.add(m);
                    return records;
                } catch (error) {
                    lastError = error;
                }
            }
            console.warn("[Calendar] Không tải được lịch sử tháng", m, lastError);
            // Không cache lỗi; lần chọn tiếp theo có thể tải lại.
            monthApiCache.delete(m);
            return [];
        })();
        monthApiCache.set(m, request);
        return request;
    };

    // Giữ các định dạng ngày cũ, nhưng không khớp nhầm 1/1 với 1/10.
    const matchesHistoryDate = (entry, day, month) => {
        const raw = String(entry.ngay_hien_thi || entry.ngay_duong || entry.date || "").trim();
        const display = raw.match(/^(\d{1,2})\/(\d{1,2})(?!\d)/);
        const iso = raw.match(/^\d{4}-(\d{2})-(\d{2})(?!\d)/);
        if (display) return Number(display[1]) === day && Number(display[2]) === month;
        if (iso) return Number(iso[2]) === day && Number(iso[1]) === month;
        if (entry.month != null && entry.month !== "" && Number(entry.month) !== month) return false;
        if (/^\d{1,2}$/.test(raw)) return Number(raw) === day;
        const explicitDay = Number(entry.day);
        if (Number.isInteger(explicitDay) && explicitDay >= 1 && explicitDay <= 31) return explicitDay === day;
        const occasion = String(entry.hien_thi_nhan_dip || "");
        const slug = String(entry.image_slug || entry.slug || "");
        return (
            [...occasion.matchAll(/\((\d{1,2})\/(\d{1,2})(?!\d)/g)].some(
                (match) => Number(match[1]) === day && Number(match[2]) === month,
            ) || slug.includes(`-${pad(day)}-${pad(month)}-`)
        );
    };
    const isInternational = (entry) => {
        const scope = toSlug(entry.pham_vi || entry.scope || entry.category_id || "");
        return isTrue(entry.is_international) || scope.includes("quoc-te") || scope.includes("international");
    };

    const buildDetailUrlFromItem = (item, monthNum) => {
        if (!item) return "./detail.html";
        const rawSlug = String(item.image_slug || item.slug || "");
        const cleanActorFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
        const catStr = String(item.category_id || item.loai || "").toLowerCase();
        const typeFolder = catStr.includes("event") || catStr.includes("su-kien") ? "events" : "figures";

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanActorFolder,
            slug: rawSlug,
            month: String(monthNum),
        });
        return `./detail.html?${params.toString()}`;
    };

    const setCoverImageWithFallback = (imgEl, monthNum, imageSlug, altText) => {
        if (!imgEl) return;
        if (altText) imgEl.alt = altText;

        if (!imageSlug) {
            imgEl.onerror = null;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }

        const fileNameOnly = String(imageSlug).split("/").pop().trim();
        const cleanSlug = fileNameOnly.replace(/\.(jpg|jpeg|png|webp)$/i, "");
        if (!cleanSlug || cleanSlug === "." || cleanSlug === "..") {
            imgEl.onerror = null;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }
        const basePath = `./assets/images/calendar-covers/thang-${monthNum}/${encodeURIComponent(cleanSlug)}`;

        const ext = fileNameOnly.match(/\.(jpg|jpeg|png|webp)$/i)?.[1].toLowerCase();
        const candidates = [...new Set([ext, "jpg", "webp"].filter(Boolean))];
        let index = 0;
        // Thử định dạng được khai báo trước rồi fallback, không lặp request cùng URL.
        imgEl.onerror = () => {
            index++;
            if (index < candidates.length) imgEl.src = `${basePath}.${candidates[index]}`;
            else {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
            }
        };
        imgEl.src = `${basePath}.${candidates[index]}`;
    };

    const renderHistoryItemToBloc = (item, monthNum, solarDay) => {
        const imgEl = getEl("detail-history-img");
        const mediaLinkEl = getEl("detail-history-link");
        const captionLinkEl = getEl("detail-history-caption");
        const captionTextEl = getEl("detail-history-caption-text");
        const quoteTextEl = getEl("detail-quote-text") || document.querySelector(".fengshui-quote__text");
        const quoteAuthorEl = getEl("detail-quote-author") || document.querySelector(".fengshui-quote__author");

        const paddedDay = pad(solarDay);
        const paddedMonth = pad(monthNum);

        if (!item) {
            if (imgEl) {
                imgEl.onerror = null;
                imgEl.src = DEFAULT_COVER_IMG;
                imgEl.alt = `Sự kiện & Nhân vật lịch sử ngày ${paddedDay}/${paddedMonth}`;
            }
            if (captionTextEl) {
                captionTextEl.textContent = `Sự kiện & Nhân vật lịch sử ngày ${paddedDay}/${paddedMonth}`;
            }
            if (mediaLinkEl) mediaLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            if (captionLinkEl) captionLinkEl.href = `./detail.html?day=${solarDay}&month=${monthNum}`;
            if (quoteTextEl) {
                quoteTextEl.textContent = '"Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."';
            }
            if (quoteAuthorEl) {
                quoteAuthorEl.textContent = "- Chủ tịch Hồ Chí Minh -";
            }
            return;
        }

        const occasionText = item.hien_thi_nhan_dip || item.ten || `Sự kiện lịch sử ngày ${paddedDay}/${paddedMonth}`;
        const detailHref = buildDetailUrlFromItem(item, monthNum);

        setCoverImageWithFallback(imgEl, monthNum, item.image_slug || item.slug, occasionText);

        if (captionTextEl) captionTextEl.textContent = occasionText;
        if (mediaLinkEl) mediaLinkEl.href = detailHref;
        if (captionLinkEl) captionLinkEl.href = detailHref;

        if (quoteTextEl) {
            const rawQuote = String(item.quote || item.danh_ngon || "").trim();
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"')
                    ? rawQuote
                    : `"${rawQuote}"`
                : `"${occasionText}"`;
        }

        if (quoteAuthorEl) {
            const authorName = item.ten || item.tac_gia || "Lịch sử Việt Nam";
            quoteAuthorEl.textContent = `- ${authorName} -`;
        }
    };

    const updateHistoryForSelectedDate = async (solarDay, monthNum) => {
        const sameDayBtn = getEl("btn-same-day-events");
        const sameDayLabel = getEl("label-same-day-events");
        const intlBtn = getEl("btn-intl-events");
        const intlLabel = getEl("label-intl-events");

        const requestId = ++historyRequestId;
        activeDayVnEvents = [];
        activeDayIntlEvents = [];
        if (sameDayBtn) {
            sameDayBtn.hidden = true;
            sameDayBtn.classList.remove("is-active");
        }
        if (intlBtn) {
            intlBtn.hidden = true;
            intlBtn.classList.remove("is-active");
        }
        const caption = getEl("detail-history-caption");
        caption?.setAttribute("aria-busy", "true");
        if (!loadedHistoryMonths.has(monthNum)) renderHistoryItemToBloc(null, monthNum, solarDay);
        const allMonthItems = await fetchMonthHistoryData(monthNum);
        if (requestId !== historyRequestId) return;
        caption?.removeAttribute("aria-busy");
        for (const entry of allMonthItems) {
            if (!matchesHistoryDate(entry, solarDay, monthNum)) continue;
            (isInternational(entry) ? activeDayIntlEvents : activeDayVnEvents).push(entry);
        }
        currentVnEventIndex = 0;
        currentIntlEventIndex = 0;

        if (sameDayBtn) {
            if (activeDayVnEvents.length > 1) {
                sameDayBtn.hidden = false;
                sameDayBtn.classList.add("is-active");
                if (sameDayLabel) {
                    sameDayLabel.textContent = `Sự kiện cùng ngày (${activeDayVnEvents.length})`;
                }
            } else {
                sameDayBtn.hidden = true;
                sameDayBtn.classList.remove("is-active");
            }
        }

        if (intlBtn) {
            if (activeDayIntlEvents.length > 0) {
                intlBtn.hidden = false;
                intlBtn.classList.remove("is-active");
                if (intlLabel) {
                    intlLabel.textContent = `Sự kiện quốc tế (${activeDayIntlEvents.length})`;
                }
            } else {
                intlBtn.hidden = true;
                intlBtn.classList.remove("is-active");
            }
        }

        const primaryItem = activeDayVnEvents[0] || activeDayIntlEvents[0] || null;
        if (!activeDayVnEvents.length && activeDayIntlEvents.length) {
            intlBtn?.classList.add("is-active");
            currentIntlEventIndex = 1 % activeDayIntlEvents.length;
        }
        renderHistoryItemToBloc(primaryItem, monthNum, solarDay);
    };

    // ==================== 4. RENDER 6 CHIP GIỜ HOÀNG ĐẠO / HẮC ĐẠO + BENTO TOOLTIP ====================
    const renderHourChipsWithTooltips = (info, isoDateStr) => {
        const goodContainer = getEl("detail-good-hours");
        const badContainer = getEl("detail-bad-hours");
        if (!goodContainer || !badContainer || !Array.isArray(info.hours12)) return;

        const thanhLongStart = ((info.dayChiIdx % 6) * 2 + 8) % 12;

        const buildChipHtml = (h) => {
            const starIdx = (h.index - thanhLongStart + 12) % 12;
            const starObj = HOUR_STARS_12[starIdx] || HOUR_STARS_12[0];
            const rel = HOUR_BRANCH_RELATIONS[h.index] || HOUR_BRANCH_RELATIONS[0];
            const daoLabel = h.isGood ? "Hoàng Đạo" : "Hắc Đạo";
            const chipMod = h.isGood ? "good" : "bad";
            const shortTime = String(h.shortRange ?? h.range ?? "").replace(/-/g, "–");

            const adviceLine = h.isGood
                ? `Cát chung theo ngày (${starObj.note}) Riêng tuổi ${rel.clash} (Lục Xung) nên thận trọng việc đại sự.`
                : `Hung chung theo ngày (${starObj.note}) Tuổi hợp (${rel.good}) vẫn có thể xử lý việc thường ngày nhẹ nhàng.`;

            return `
                <a
                    href="./day.html?date=${isoDateStr}"
                    class="fengshui-hours__chip fengshui-hours__chip--${chipMod} has-bento-tooltip"
                    aria-label="Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)}), ${daoLabel} sao ${escapeHtml(starObj.name)}, hợp tuổi ${escapeHtml(rel.good)}, xung tuổi ${escapeHtml(rel.clash)}"
                >
                    <span>${escapeHtml(shortTime)}</span>
                    <span class="bento-tooltip" role="tooltip">
                        <strong class="bento-tooltip__title">
                            ✦ Giờ ${escapeHtml(h.canchi)} (${escapeHtml(h.range)})
                        </strong>
                        <span class="bento-tooltip__meta">
                            <b>Sao ${escapeHtml(starObj.name)}</b> (${daoLabel}) • ${escapeHtml(h.napAm)} • Cung ${escapeHtml(h.lucDieuName)}
                        </span>
                        <span class="bento-tooltip__desc">${escapeHtml(adviceLine)}</span>
                        <span class="bento-tooltip__ages">
                            <span class="bento-tooltip__age bento-tooltip__age--good">Hợp tuổi: <b>${escapeHtml(rel.good)}</b></span>
                            <span class="bento-tooltip__age bento-tooltip__age--bad">Xung tuổi: <b>${escapeHtml(rel.clash)}</b></span>
                        </span>
                        <span class="bento-tooltip__tag">Bấm xem trọn 12 canh giờ &#8594;</span>
                    </span>
                </a>
            `;
        };

        const goodHours = info.hours12.filter((h) => h.isGood);
        const badHours = info.hours12.filter((h) => !h.isGood);

        goodContainer.innerHTML = goodHours.map(buildChipHtml).join("");
        badContainer.innerHTML = badHours.map(buildChipHtml).join("");
    };

    // ==================== 5. ĐỒNG BỘ Ô NGÀY ĐANG CHỌN SANG TỜ LỊCH BLOC CỘT TRÁI ====================
    const renderDayStatus = (info, holidayDisplay) => {
        const statusEl = getEl("detail-day-status");
        if (statusEl) {
            if (holidayDisplay.fullNames.length > 0) {
                const extraCount = holidayDisplay.fullNames.length - 1;
                statusEl.textContent =
                    extraCount > 0 ? `${holidayDisplay.primaryName} (+${extraCount})` : holidayDisplay.primaryName;
                statusEl.title = holidayDisplay.fullNames.join(" • ");
            } else if (holidayDisplay.badgeText) {
                statusEl.textContent = `Ngày ${holidayDisplay.badgeText}`;
                statusEl.title = `Ngày ${holidayDisplay.badgeText}`;
            } else if (info.fortuneStatus === "good") {
                statusEl.textContent = "Ngày Hoàng Đạo";
                statusEl.title = "Ngày Hoàng Đạo (Tốt)";
            } else if (info.fortuneStatus === "bad") {
                statusEl.textContent = "Ngày Hắc Đạo";
                statusEl.title = "Ngày Hắc Đạo (Xấu)";
            } else {
                statusEl.textContent = "Ngày bình thường";
                statusEl.title = "Ngày bình thường";
            }
        }
    };

    const syncCellToBlocCard = (cell) => {
        if (!window.LunarEngine) return;

        const sDay = Number(cell.dataset.solar) || 1;
        const sMonth = Number(cell.dataset.month) || currentMonthNumber;
        const sYear = Number(cell.dataset.year) || currentYearNumber;
        const isoDateStr = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;

        const info = getDayInfo(sDay, sMonth, sYear);
        const holidayDisplay = resolveCellHolidayDisplay(sDay, sMonth, sYear, info);

        setText("detail-solar-year", String(sYear));
        setText("detail-solar-month-vn", info.solarMonthVnLabel);
        setText("detail-solar-month-en", info.solarMonthEnLabel);
        setText("detail-solar-day", String(sDay));
        setText("detail-lunar-year", `NĂM ${String(info.yearCanChi ?? "").toUpperCase()}`);
        setText("detail-weekday", info.bilingualWeekday);

        renderDayStatus(info, holidayDisplay);

        setText("detail-lunar-day", String(info.lunarDay));
        setText("detail-lunar-month", info.lunarMonthFullLabel);
        setText("detail-canchi-month", `Tháng ${info.monthCanChi}`);
        setText("detail-canchi-day", `Ngày ${info.dayCanChi}`);
        setText("detail-canchi-hour", `Giờ ${info.ratHourCanChi}`);
        setText("detail-element", info.dayNapAm);
        setText("detail-solar-term", info.solarTerm);
        setText("detail-truc-name", info.trucObj?.name);

        renderHourChipsWithTooltips(info, isoDateStr);

        setText("detail-truc-title", info.trucObj?.name);
        setText("detail-truc-desc", info.trucObj?.desc);
        setText("detail-age-good", info.ageHarmony?.good);
        setText("detail-age-bad", info.ageHarmony?.bad);

        const actionSet = TRUC_ACTIONS_MAP[info.trucObj?.name] || TRUC_ACTIONS_MAP["Bế"];
        const doListEl = getEl("detail-do-list");
        const dontListEl = getEl("detail-dont-list");
        if (doListEl) {
            doListEl.innerHTML = actionSet.doList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }
        if (dontListEl) {
            dontListEl.innerHTML = actionSet.dontList
                .map((item) => `<li class="fengshui-actions__chip">${escapeHtml(item)}</li>`)
                .join("");
        }

        updateHistoryForSelectedDate(sDay, sMonth);
    };

    // ==================== 6. BENTO PICKER THÁNG (3x4) & NĂM (4x3 ĐỘNG) ====================
    let monthPickerKey = null;
    let yearPickerKey = null;
    const renderMonthPickerOptions = (activeMonth) => {
        const monthList = getEl("cal-month-list");
        if (!monthList || monthPickerKey === activeMonth) return;
        monthPickerKey = activeMonth;

        let html = "";
        for (let m = 1; m <= 12; m++) {
            const isSelected = m === Number(activeMonth);
            html += `
                <li role="presentation">
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isSelected}"
                        data-month="${m}"
                        class="month-cal__picker-option ${isSelected ? "is-selected" : ""}"
                    >
                        Tháng ${m}
                    </button>
                </li>
            `;
        }
        monthList.innerHTML = html;
    };

    const renderYearPickerOptions = (activeYear) => {
        const yearList = getEl("cal-year-list");
        const rangeLabel = getEl("cal-year-range-label");
        const prevRangeBtn = getEl("cal-year-prev-range");
        const nextRangeBtn = getEl("cal-year-next-range");
        if (!yearList) return;

        const start = Math.max(MIN_YEAR, Math.min(yearWindowStart, MAX_YEAR - 11));
        yearWindowStart = start;
        const end = Math.min(MAX_YEAR, start + 11);

        if (rangeLabel) rangeLabel.textContent = `${start} – ${end}`;
        if (prevRangeBtn) prevRangeBtn.disabled = start <= MIN_YEAR;
        if (nextRangeBtn) nextRangeBtn.disabled = end >= MAX_YEAR;
        const key = `${start}:${activeYear}`;
        if (yearPickerKey === key) return;
        yearPickerKey = key;

        let html = "";
        for (let y = start; y <= end; y++) {
            const isSelected = y === Number(activeYear);
            html += `
                <li role="presentation">
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isSelected}"
                        data-year="${y}"
                        class="month-cal__picker-option ${isSelected ? "is-selected" : ""}"
                    >
                        ${y}
                    </button>
                </li>
            `;
        }
        yearList.innerHTML = html;
    };

    const syncToolbarDropdownUI = (monthNum, yearNum) => {
        const monthDropdown = getEl("cal-month-dropdown");
        const yearDropdown = getEl("cal-year-dropdown");
        const monthLabel = getEl("cal-month-label");
        const yearLabel = getEl("cal-year-label");

        if (monthLabel) monthLabel.textContent = `Tháng ${monthNum}`;
        if (yearLabel) yearLabel.textContent = `Năm ${yearNum}`;

        if (monthDropdown) {
            monthDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn tháng, hiện tại là Tháng ${monthNum}`);
            renderMonthPickerOptions(monthNum);
        }

        if (yearDropdown) {
            yearDropdown
                .querySelector(".month-cal__summary")
                ?.setAttribute("aria-label", `Chọn năm, hiện tại là Năm ${yearNum}`);
            yearWindowStart = getYearWindowStart(yearNum);
            renderYearPickerOptions(yearNum);
        }
    };

    // ==================== 7. VẼ LƯỚI 42 Ô NGÀY ====================
    // Cập nhật riêng badge/dots/title, không tái tạo grid hoặc reset sự kiện lịch sử.
    const updateCellHoliday = (cell, info) => {
        const day = Number(cell.dataset.solar),
            month = Number(cell.dataset.month),
            year = Number(cell.dataset.year);
        const display = resolveCellHolidayDisplay(day, month, year, info);
        const tokens = [];
        if (info.fortuneStatus) tokens.push(info.fortuneStatus);
        if (display.isHoliday) tokens.push("holiday");
        if (cell.classList.contains("month-cal__cell--today")) tokens.push("today");
        cell.dataset.status = tokens.join(" ");
        const parts = [
            `${pad(day)}/${pad(month)}/${year}`,
            `ÂL: ${info.lunarDay}/${info.lunarMonth} (${info.dayCanChi})`,
        ];
        if (display.fullNames.length) parts.push(display.fullNames.join(" • "));
        cell.title = parts.join(" — ");
        let badge = cell.querySelector(".month-cal__badge");
        if (display.badgeText) {
            if (!badge) {
                badge = document.createElement("span");
                badge.className = "month-cal__badge";
                cell.prepend(badge);
            }
            badge.textContent = display.badgeText;
        } else badge?.remove();
        const dots = cell.querySelector(".month-cal__dots");
        if (dots)
            dots.innerHTML =
                (info.fortuneStatus === "good" || info.fortuneStatus === "bad"
                    ? `<span class="month-cal__dot month-cal__dot--${info.fortuneStatus}"></span>`
                    : "") + (display.isHoliday ? '<span class="month-cal__dot month-cal__dot--holiday"></span>' : "");
        return display;
    };
    const applyLegend = (statusKey) => {
        activeLegend = statusKey;
        getEl("month-cal-grid")
            ?.querySelectorAll(".month-cal__cell")
            .forEach((cell) => {
                const match = Boolean(statusKey) && (cell.dataset.status || "").split(" ").includes(statusKey);
                cell.classList.toggle("is-highlighted", match);
                cell.classList.toggle("is-dimmed", Boolean(statusKey) && !match);
            });
    };
    let holidayRefreshTask = null;
    const requestHolidayRefresh = () => {
        if (holidayRefreshTask || holidaySourceCache.size === HOLIDAY_SOURCES.length || Date.now() < holidayRetryAt)
            return;
        holidayRefreshTask = loadHolidaysData()
            .then((changed) => {
                if (!changed) return;
                getEl("month-cal-grid")
                    ?.querySelectorAll(".month-cal__cell:not(:disabled)")
                    .forEach((cell) => {
                        const info = getDayInfo(
                            Number(cell.dataset.solar),
                            Number(cell.dataset.month),
                            Number(cell.dataset.year),
                        );
                        const display = updateCellHoliday(cell, info);
                        if (cell === activeCell) renderDayStatus(info, display);
                    });
                applyLegend(activeLegend);
            })
            .catch((error) => console.warn("[Calendar] Lỗi cập nhật ngày lễ", error))
            .finally(() => {
                holidayRefreshTask = null;
            });
    };

    const renderMonthCalendarGrid = (
        yearNum,
        monthNum,
        preferredActiveDay = null,
        { syncUrl = false, clearUrl = false } = {},
    ) => {
        const grid = getEl("month-cal-grid");
        if (!grid || !window.LunarEngine) return;

        const year = Number(yearNum),
            month = Number(monthNum);
        if (!isValidMonth(year, month)) return;
        if (preferredActiveDay != null && !isValidDate(year, month, Number(preferredActiveDay))) return;
        currentYearNumber = year;
        currentMonthNumber = month;
        const prevBtn = getEl("cal-prev-month"),
            nextBtn = getEl("cal-next-month");
        if (prevBtn) prevBtn.disabled = year === MIN_YEAR && month === 1;
        if (nextBtn) nextBtn.disabled = year === MAX_YEAR && month === 12;
        syncToolbarDropdownUI(currentMonthNumber, currentYearNumber);

        const firstDayJs = new Date(Date.UTC(currentYearNumber, currentMonthNumber - 1, 1)).getUTCDay();
        const leadingMutedCount = (firstDayJs + 6) % 7;
        const daysInCurrentMonth = daysInMonth(currentYearNumber, currentMonthNumber);

        const prevMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
        const prevYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
        const daysInPrevMonth = daysInMonth(prevYear, prevMonth);

        const nextMonth = currentMonthNumber === 12 ? 1 : currentMonthNumber + 1;
        const nextYear = currentMonthNumber === 12 ? currentYearNumber + 1 : currentYearNumber;

        const realNow = new Date();
        const realDay = realNow.getDate();
        const realMonth = realNow.getMonth() + 1;
        const realYear = realNow.getFullYear();

        let targetActiveDay = preferredActiveDay == null ? null : Number(preferredActiveDay);
        if (!targetActiveDay) {
            targetActiveDay = currentYearNumber === realYear && currentMonthNumber === realMonth ? realDay : 1;
        }
        if (targetActiveDay > daysInCurrentMonth) targetActiveDay = daysInCurrentMonth;
        selectedSolarDay = targetActiveDay;

        if (clearUrl) {
            syncDateToUrl(currentYearNumber, currentMonthNumber, selectedSolarDay, { clear: true });
        } else if (syncUrl) {
            syncDateToUrl(currentYearNumber, currentMonthNumber, selectedSolarDay);
        }

        const fragment = document.createDocumentFragment();
        let activeCellRef = null;

        for (let i = 0; i < 42; i++) {
            let cellDay;
            let cellMonth;
            let cellYear;
            let isMuted = false;

            if (i < leadingMutedCount) {
                cellDay = daysInPrevMonth - leadingMutedCount + 1 + i;
                cellMonth = prevMonth;
                cellYear = prevYear;
                isMuted = true;
            } else if (i < leadingMutedCount + daysInCurrentMonth) {
                cellDay = i - leadingMutedCount + 1;
                cellMonth = currentMonthNumber;
                cellYear = currentYearNumber;
            } else {
                cellDay = i - (leadingMutedCount + daysInCurrentMonth) + 1;
                cellMonth = nextMonth;
                cellYear = nextYear;
                isMuted = true;
            }

            const inRange = isValidDate(cellYear, cellMonth, cellDay);
            const dayInfo = inRange ? getDayInfo(cellDay, cellMonth, cellYear) : {};
            const isToday = cellDay === realDay && cellMonth === realMonth && cellYear === realYear;
            const isActive = !isMuted && cellDay === targetActiveDay;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "month-cal__cell";
            if (isMuted) btn.classList.add("month-cal__cell--muted");
            if (isToday) {
                btn.classList.add("month-cal__cell--today");
                btn.setAttribute("aria-current", "date");
            }
            btn.disabled = !inRange;
            btn.setAttribute("aria-pressed", String(isActive));
            if (isActive) {
                btn.classList.add("month-cal__cell--active");
                activeCellRef = btn;
            }

            btn.dataset.solar = String(cellDay);
            btn.dataset.month = String(cellMonth);
            btn.dataset.year = String(cellYear);
            btn.dataset.lunar = inRange ? `${dayInfo.lunarDay}/${dayInfo.lunarMonth}` : "";
            const zodiacFile = String(dayInfo.zodiacFile ?? "");
            const zodiacHtml = /^[a-z0-9_-]+$/i.test(zodiacFile)
                ? `<img
                    src="./assets/icons/zodiac/${zodiacFile}.svg" alt="" aria-hidden="true"
                    class="month-cal__zodiac-img" decoding="async" />`
                : "";
            btn.innerHTML = `
                <div class="month-cal__date-head">
                    <span class="month-cal__solar">${cellDay}</span>
                    <span class="month-cal__lunar">${inRange ? `${escapeHtml(dayInfo.lunarDay)}/${escapeHtml(dayInfo.lunarMonth)}` : ""}</span>
                </div>
                <div class="month-cal__dots"></div>
                ${zodiacHtml}
            `;
            if (inRange) updateCellHoliday(btn, dayInfo);
            else btn.title = `${pad(cellDay)}/${pad(cellMonth)}/${cellYear} — Ngoài phạm vi lịch`;

            fragment.appendChild(btn);
        }

        grid.replaceChildren(fragment);
        activeCell = activeCellRef;
        if (activeCell) syncCellToBlocCard(activeCell);
        applyLegend(activeLegend);
        requestHolidayRefresh();
    };

    // ==================== 8. KHỞI TẠO & GẮN SỰ KIỆN TRANG CHỦ ====================
    const initMonthCalendar = () => {
        const grid = getEl("month-cal-grid");
        if (!grid || grid.dataset.bound === "true") return;
        if (typeof window.LunarEngine?.getFullDayInfo !== "function") {
            console.error("[Calendar] LunarEngine chưa sẵn sàng; hãy tải engine trước month-calendar.js.");
            return;
        }
        grid.dataset.bound = "true";
        grid.addEventListener("click", (e) => {
            const cell = e.target.closest?.(".month-cal__cell");
            if (!cell || !grid.contains(cell) || cell.disabled) return;
            const day = Number(cell.dataset.solar),
                month = Number(cell.dataset.month),
                year = Number(cell.dataset.year);
            if (!isValidDate(year, month, day)) return;
            if (year !== currentYearNumber || month !== currentMonthNumber) {
                renderMonthCalendarGrid(year, month, day, { syncUrl: true });
                return;
            }
            if (activeCell !== cell) {
                activeCell?.classList.remove("month-cal__cell--active");
                activeCell?.setAttribute("aria-pressed", "false");
                activeCell = cell;
                cell.classList.add("month-cal__cell--active");
                cell.setAttribute("aria-pressed", "true");
            }
            selectedSolarDay = day;
            syncDateToUrl(year, month, day);
            syncCellToBlocCard(cell);
            requestHolidayRefresh();
        });

        const prevMonthBtn = getEl("cal-prev-month");
        const nextMonthBtn = getEl("cal-next-month");
        const todayBtn = getEl("cal-today-btn");
        const monthDropdown = getEl("cal-month-dropdown");
        const yearDropdown = getEl("cal-year-dropdown");
        const prevYearRangeBtn = getEl("cal-year-prev-range");
        const nextYearRangeBtn = getEl("cal-year-next-range");
        const calDropdowns = document.querySelectorAll(".js-cal-dropdown");
        const legendPills = document.querySelectorAll(".month-cal__legend-pill");
        const sameDayBtn = getEl("btn-same-day-events");
        const intlBtn = getEl("btn-intl-events");
        const shareBtn = getEl("home-share-btn") || document.querySelector(".bloc-card__share-btn");

        if (prevMonthBtn) {
            prevMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 1 ? 12 : currentMonthNumber - 1;
                const targetYear = currentMonthNumber === 1 ? currentYearNumber - 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null, { syncUrl: true });
            };
        }

        if (nextMonthBtn) {
            nextMonthBtn.onclick = () => {
                const targetMonth = currentMonthNumber === 12 ? 1 : currentMonthNumber + 1;
                const targetYear = currentMonthNumber === 12 ? currentYearNumber + 1 : currentYearNumber;
                renderMonthCalendarGrid(targetYear, targetMonth, null, { syncUrl: true });
            };
        }

        if (todayBtn) {
            todayBtn.onclick = () => {
                const now = new Date();
                renderMonthCalendarGrid(now.getFullYear(), now.getMonth() + 1, now.getDate(), { clearUrl: true });
            };
        }

        if (sameDayBtn) {
            sameDayBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayVnEvents.length) return;

                currentVnEventIndex = (currentVnEventIndex + 1) % activeDayVnEvents.length;
                sameDayBtn.classList.add("is-active");
                intlBtn?.classList.remove("is-active");

                renderHistoryItemToBloc(activeDayVnEvents[currentVnEventIndex], currentMonthNumber, selectedSolarDay);
            };
        }

        if (intlBtn) {
            intlBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!activeDayIntlEvents.length) return;

                const nextItem = activeDayIntlEvents[currentIntlEventIndex];
                currentIntlEventIndex = (currentIntlEventIndex + 1) % activeDayIntlEvents.length;
                intlBtn.classList.add("is-active");
                sameDayBtn?.classList.remove("is-active");

                renderHistoryItemToBloc(nextItem, currentMonthNumber, selectedSolarDay);
            };
        }

        if (shareBtn) {
            let shareResetTimer = null;
            shareBtn.onclick = async () => {
                const isoDate = `${currentYearNumber}-${pad(currentMonthNumber)}-${pad(selectedSolarDay)}`;
                const displayDate = `${pad(selectedSolarDay)}/${pad(currentMonthNumber)}/${currentYearNumber}`;
                const url = new URL(window.location.href);
                url.searchParams.set("date", isoDate);
                const shareUrl = url.href;
                try {
                    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
                    await navigator.clipboard.writeText(shareUrl);
                    shareBtn.classList.add("is-copied");
                    shareBtn.title = `Đã sao chép link ngày ${displayDate}!`;
                    clearTimeout(shareResetTimer);
                    shareResetTimer = setTimeout(() => {
                        shareBtn.classList.remove("is-copied");
                        shareBtn.title = "Sao chép liên kết ngày đang xem";
                    }, 2000);
                } catch (err) {
                    window.prompt("Sao chép liên kết ngày đang xem:", shareUrl);
                }
            };
        }

        calDropdowns.forEach((current) => {
            const summary = current.querySelector("summary");
            current.ontoggle = () => {
                summary?.setAttribute("aria-expanded", String(current.open));
                if (current.open) {
                    document.querySelectorAll(".js-header-dropdown[open], .js-cal-dropdown[open]").forEach((other) => {
                        if (other !== current) other.removeAttribute("open");
                    });
                    if (current === yearDropdown) {
                        yearWindowStart = getYearWindowStart(currentYearNumber);
                        renderYearPickerOptions(currentYearNumber);
                    }
                }
            };
        });

        monthDropdown?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-month]");
            if (!opt) return;
            e.stopPropagation();
            const nextMonth = Number(opt.dataset.month);
            monthDropdown.removeAttribute("open");
            renderMonthCalendarGrid(currentYearNumber, nextMonth, null, { syncUrl: true });
        });

        yearDropdown?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-year]");
            if (!opt) return;
            e.stopPropagation();
            const nextYear = Number(opt.dataset.year);
            yearDropdown.removeAttribute("open");
            renderMonthCalendarGrid(nextYear, currentMonthNumber, null, { syncUrl: true });
        });

        if (prevYearRangeBtn) {
            prevYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = getYearWindowStart(yearWindowStart - 1);
                renderYearPickerOptions(currentYearNumber);
            };
        }

        if (nextYearRangeBtn) {
            nextYearRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearWindowStart = Math.min(MAX_YEAR - 11, yearWindowStart + 12);
                renderYearPickerOptions(currentYearNumber);
            };
        }

        legendPills.forEach((pill) => {
            const filterKey = pill.dataset.filter;
            pill.onmouseenter = () => applyLegend(filterKey);
            pill.onmouseleave = () => applyLegend(null);
            pill.onfocus = () => applyLegend(filterKey);
            pill.onblur = () => applyLegend(null);
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            const { year, month, day } = e.detail || {};
            if (isValidDate(Number(year), Number(month), Number(day))) {
                renderMonthCalendarGrid(year, month, day, { syncUrl: true });
            }
        });

        // Render ngay; ngày lễ được cập nhật tại chỗ sau khi tải xong.
        window.addEventListener("online", () => {
            holidayRetryAt = 0;
            requestHolidayRefresh();
        });

        // 2. Ưu tiên đọc ?date=YYYY-MM-DD trên URL; nếu không có thì mặc định đúng ngày hôm nay
        const urlDate = parseDateFromUrl();
        if (urlDate) {
            renderMonthCalendarGrid(urlDate.year, urlDate.month, urlDate.day);
        } else {
            const now = new Date();
            renderMonthCalendarGrid(now.getFullYear(), now.getMonth() + 1, now.getDate());
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMonthCalendar, { once: true });
    } else {
        initMonthCalendar();
    }
})();
