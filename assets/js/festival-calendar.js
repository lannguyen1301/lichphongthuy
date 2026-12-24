// assets/js/festival-calendar.js
// Đồng bộ 100% với ./api/holidays/vietnam.json, ./api/holidays/buddhism.json & ./api/holidays/guides.json
(() => {
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;
    const BATCH_SIZE = 24;
    const REMINDER_STORAGE_KEY = "feng_shui_festival_reminders_v1";

    const WEEKDAY_VN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    const ARROW_DIAG_ICON = `<i class="ui-ico ui-ico--arrow-up-right festival-svg-icon" aria-hidden="true"></i>`;

    // Cấp 1 (2x2 đậm, xen kẽ trái - phải): 4 Đại lễ lớn rải đều 4 mùa
    const HERO_SLUGS = new Set([
        "tet-nguyen-dan-mung-1",
        "gio-to-hung-vuong",
        "dai-le-phat-dan",
        "quoc-khanh-viet-nam",
    ]);

    // Cấp 2 (2x1 thẻ ngang tint dịu có mô tả ngắn): Rải đều 4 mùa, không dồn cục ở chế độ mặc định
    const HIGHLIGHT_SLUGS = new Set([
        "tet-duong-lich",
        "le-tinh-nhan-valentine",
        "tet-nguyen-tieu",
        "ngay-gia-dinh-viet-nam",
        "dai-le-vu-lan-bao-hieu",
        "nha-giao-viet-nam",
        "tet-dong-chi",
    ]);

    // Bộ 23 sự kiện tiêu biểu mặc định (4 Đại lễ 2x2 + 4 Nổi bật 2x1 + 15 thẻ 1x1 -> rải đều 4 quý, đúng thứ tự ngày)
    const DEFAULT_FEATURED_SLUGS = new Set([
        "tet-duong-lich",
        "ong-cong-ong-tao",
        "dem-giao-thua",
        "tet-nguyen-dan-mung-1",
        "tet-nguyen-dan-mung-2",
        "ngay-via-than-tai",
        "tet-nguyen-tieu",
        "quoc-te-phu-nu",
        "tet-thanh-minh",
        "tet-han-thuc",
        "gio-to-hung-vuong",
        "ngay-giai-phong-mien-nam",
        "ngay-quoc-te-lao-dong",
        "ngay-sinh-chu-tich-ho-chi-minh",
        "dai-le-phat-dan",
        "tet-doan-ngo",
        "ngay-thuong-binh-liet-si",
        "dai-le-vu-lan-bao-hieu",
        "quoc-khanh-viet-nam",
        "tet-trung-thu",
        "ngay-phu-nu-viet-nam",
        "nha-giao-viet-nam",
        "ngay-thanh-lap-qdnd-viet-nam",
    ]);

    // Ánh xạ slug mới <-> key cũ trong guides.json để luôn khớp lời chúc dù chưa đổi tên key
    const GUIDE_KEY_ALIASES = {
        "tet-nguyen-dan-mung-1": "tet-nguyen-dan",
        "tet-nguyen-dan-mung-2": "mung-2-tet",
        "tet-nguyen-dan-mung-3": "mung-3-tet",
        "dem-giao-thua": "giao-thua",
        "ngay-via-than-tai": "via-than-tai",
        "le-tinh-nhan-valentine": "valentine",
        "ngay-thay-thuoc-viet-nam": "thay-thuoc-viet-nam",
        "ngay-giai-phong-mien-nam": "giai-phong-mien-nam",
        "ngay-quoc-te-lao-dong": "quoc-te-lao-dong",
        "dai-le-vu-lan-bao-hieu": "le-vu-lan",
        "quoc-khanh-viet-nam": "quoc-khanh",
        "ngay-doanh-nhan-viet-nam": "doanh-nhan-viet-nam",
        "ngay-phu-nu-viet-nam": "phu-nu-viet-nam",
    };

    let countdownInterval = null;
    let activeYear = new Date().getFullYear();
    let activeEventId = "";
    let visibleBatch = 0;
    let rawApiHolidays = [];
    let externalGuidesMap = {};
    let currentYearEvents = [];

    const pad = (n) => String(n).padStart(2, "0");
    const toIsoDate = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    };
    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const toSlug = (str) =>
        normalizeSearch(str)
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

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

    const loadHolidaysApi = async () => {
        const [vnRes, budRes, guidesRes] = await Promise.all([
            fetch("./api/holidays/vietnam.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
            fetch("./api/holidays/buddhism.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
            fetch("./api/holidays/guides.json")
                .then((r) => (r.ok ? r.json() : {}))
                .catch(() => ({})),
        ]);

        externalGuidesMap = guidesRes && typeof guidesRes === "object" ? guidesRes : {};

        rawApiHolidays = [...(Array.isArray(vnRes) ? vnRes : []), ...(Array.isArray(budRes) ? budRes : [])].filter(
            (item) => item && typeof item === "object" && (item.name?.vi || item.short_label),
        );
        return rawApiHolidays;
    };

    const loadRemindersMap = () => {
        try {
            const raw = localStorage.getItem(REMINDER_STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === "object" ? parsed : {};
        } catch (err) {
            return {};
        }
    };

    const saveRemindersMap = (mapObj) => {
        try {
            localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(mapObj));
            window.dispatchEvent(new CustomEvent("reminder-updated"));
        } catch (err) {
            // ignore
        }
    };

    const syncUrlState = (year, eventId) => {
        try {
            const url = new URL(window.location.href);
            if (Number(year) === new Date().getFullYear()) url.searchParams.delete("year");
            else url.searchParams.set("year", String(year));

            if (eventId) url.searchParams.set("event", eventId);
            else url.searchParams.delete("event");

            window.history.replaceState({ year, eventId }, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // ignore on file://
        }
    };

    const resolveNthWeekdayDate = (year, month, weekday, nth) => {
        const firstDay = new Date(year, month - 1, 1);
        const offset = (Number(weekday) - firstDay.getDay() + 7) % 7;
        const day = 1 + offset + (Math.max(1, Number(nth)) - 1) * 7;
        if (day > new Date(year, month, 0).getDate()) return null;
        return { sYear: year, sMonth: month, sDay: day };
    };

    const resolveSolarTermDate = (year, item) => {
        const targetSlug = item.rule?.slug || "";
        if (!targetSlug) {
            return item.month && item.day ? { sYear: year, sMonth: Number(item.month), sDay: Number(item.day) } : null;
        }
        const mStart = item.month ? Math.max(1, Number(item.month) - 1) : 1;
        const mEnd = item.month ? Math.min(12, Number(item.month) + 1) : 12;
        let prevSlug = "";

        for (let m = mStart; m <= mEnd; m++) {
            const maxD = new Date(year, m, 0).getDate();
            for (let d = 1; d <= maxD; d++) {
                const curSlug = toSlug(window.LunarEngine.getFullDayInfo(d, m, year).solarTerm);
                if (curSlug === targetSlug && prevSlug && prevSlug !== targetSlug) {
                    return { sYear: year, sMonth: m, sDay: d };
                }
                prevSlug = curSlug;
            }
        }
        return item.month && item.day ? { sYear: year, sMonth: Number(item.month), sDay: Number(item.day) } : null;
    };

    const resolveApiItemDateInYear = (item, solarYear) => {
        const type = item.calendar_type;

        if (type === "solar") {
            const m = Number(item.month);
            const d = Number(item.day);
            if (!m || !d || d > new Date(solarYear, m, 0).getDate()) return null;
            return { sYear: solarYear, sMonth: m, sDay: d };
        }
        if (type === "nth_weekday" && item.rule) {
            return resolveNthWeekdayDate(solarYear, Number(item.month), item.rule.weekday, item.rule.nth);
        }
        if (type === "solar_term") {
            return resolveSolarTermDate(solarYear, item);
        }
        if (type === "lunar" && window.LunarEngine) {
            if (item.rule?.type === "last_day_of_lunar_year") {
                const tet = window.LunarEngine.convertLunar2Solar(1, 1, solarYear, 0);
                if (tet && tet.sDay > 0) {
                    const eve = new Date(tet.sYear, tet.sMonth - 1, tet.sDay - 1);
                    return { sYear: eve.getFullYear(), sMonth: eve.getMonth() + 1, sDay: eve.getDate() };
                }
                return null;
            }
            if (item.rule?.type === "last_day_of_lunar_month") {
                const lMonth = Number(item.month);
                const nextM = lMonth === 12 ? 1 : lMonth + 1;
                for (const lYear of [solarYear, solarYear - 1]) {
                    const nextStart = window.LunarEngine.convertLunar2Solar(
                        1,
                        nextM,
                        lMonth === 12 ? lYear + 1 : lYear,
                        0,
                    );
                    if (nextStart && nextStart.sDay > 0) {
                        const lastDate = new Date(nextStart.sYear, nextStart.sMonth - 1, nextStart.sDay - 1);
                        if (lastDate.getFullYear() === solarYear) {
                            return {
                                sYear: lastDate.getFullYear(),
                                sMonth: lastDate.getMonth() + 1,
                                sDay: lastDate.getDate(),
                            };
                        }
                    }
                }
                return null;
            }

            const lMonth = Number(item.month);
            const lDay = Number(item.day);
            if (!lMonth || !lDay) return null;

            const tryYears = lMonth >= 11 ? [solarYear - 1, solarYear] : [solarYear, solarYear - 1];
            for (const lYear of tryYears) {
                const conv = window.LunarEngine.convertLunar2Solar(lDay, lMonth, lYear, 0);
                if (conv && conv.sDay > 0 && conv.sYear === solarYear) return conv;
            }
        }
        return null;
    };

    const buildEventsForYear = (year) => {
        const seenSlugs = new Set();
        const built = [];

        rawApiHolidays.forEach((raw, idx) => {
            const resolved = resolveApiItemDateInYear(raw, year);
            if (!resolved) return;

            const { sYear, sMonth, sDay } = resolved;
            const rawTitle = raw.name?.vi || raw.short_label || `Sự kiện ${idx + 1}`;
            const slug = raw.slug || toSlug(rawTitle);
            if (seenSlugs.has(slug)) return;
            seenSlugs.add(slug);

            const iso = toIsoDate(sYear, sMonth, sDay);
            const dateObj = new Date(sYear, sMonth - 1, sDay);
            const solarShort = `${pad(sDay)}/${pad(sMonth)}`;
            const weekday = WEEKDAY_VN[dateObj.getDay()];
            const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
            const lunarShort = `${pad(info.lunarDay)}/${pad(info.lunarMonth)}`;
            const calType = raw.calendar_type === "lunar" ? "lunar" : "solar";
            const isSolarTerm = raw.calendar_type === "solar_term";

            let displayName = rawTitle;
            if (slug === "tet-nguyen-dan-mung-1") {
                displayName = `${rawTitle} ${info.yearCanChi}`;
            }

            const aliasKey = GUIDE_KEY_ALIASES[slug];
            const extGuide = externalGuidesMap[slug] || (aliasKey ? externalGuidesMap[aliasKey] : null);

            const practicesArr = Array.isArray(raw.practices) ? raw.practices.filter(Boolean) : [];
            const extCustoms = extGuide?.customs?.vi || extGuide?.customs || "";
            const customsText = extCustoms
                ? practicesArr.length
                    ? `${extCustoms} • Gợi ý thực hành: ${practicesArr.join(", ")}.`
                    : extCustoms
                : practicesArr.length
                  ? `Gợi ý thực hành trong ngày lễ: ${practicesArr.join(" • ")}.`
                  : "Dành thời gian nghỉ ngơi, gắn kết gia đình và thực hiện những dự định tích cực trong khung giờ Hoàng Đạo của ngày.";

            const extWishes = Array.isArray(extGuide?.wishes?.vi)
                ? extGuide.wishes.vi
                : Array.isArray(extGuide?.wishes)
                  ? extGuide.wishes
                  : [];

            const defaultWishes = [
                `Nhân dịp ${displayName}, chúc bạn và gia đình luôn mạnh khỏe, bình an và gặp thật nhiều may mắn!`,
                `Chúc một ngày ${displayName} thật ý nghĩa, ấm áp yêu thương và trọn vẹn niềm vui bên người thân.`,
            ];

            const isDayOff = Boolean(raw.is_day_off);
            const isMajor = HERO_SLUGS.has(slug);
            const tier = isMajor ? "major" : HIGHLIGHT_SLUGS.has(slug) ? "highlight" : "normal";

            built.push({
                raw,
                id: slug,
                name: rawTitle,
                displayName,
                calType,
                isSolarTerm,
                tradition: raw.tradition || "vietnam",
                sYear,
                sMonth,
                sDay,
                dateObj,
                iso,
                solarShort,
                weekday,
                lunarShort,
                info,
                zodiac: info.zodiacFile || "horse",
                dayOff: isDayOff,
                major: isMajor,
                tier,
                featured: DEFAULT_FEATURED_SLUGS.has(slug),
                majorTag:
                    extGuide?.majorTag ||
                    (raw.tradition === "buddhism"
                        ? "Đại Lễ Phật Giáo"
                        : isDayOff
                          ? "Đại Lễ Quốc Gia"
                          : "Sự Kiện Tiêu Biểu"),
                shortTag: raw.short_label && raw.short_label !== rawTitle ? raw.short_label : "",
                desc:
                    extGuide?.desc ||
                    raw.summary ||
                    `${displayName} diễn ra vào ${weekday}, ngày ${solarShort}/${sYear} Dương lịch (nhằm ngày ${lunarShort} Âm lịch).`,
                customs: customsText,
                wishes: extWishes.length ? extWishes : defaultWishes,
            });
        });

        built.sort(
            (a, b) => a.dateObj - b.dateObj || Number(b.dayOff) - Number(a.dayOff) || Number(b.major) - Number(a.major),
        );

        // Nếu API khác cấu trúc slug mặc định -> lấy fallback 18 sự kiện tiêu biểu
        if (built.filter((e) => e.featured).length < 10) {
            let count = 0;
            built.forEach((e) => {
                if (e.major || e.dayOff || (e.raw.show_on_grid && count < 18)) {
                    e.featured = true;
                    count += 1;
                }
            });
        }

        return built;
    };

    const resolveSmartCountdownTarget = (ev) => {
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        let targetDate = new Date(ev.sYear, ev.sMonth - 1, ev.sDay, 0, 0, 0);
        let isRolloverNextYear = false;

        if (targetDate < todayStart) {
            isRolloverNextYear = true;
            const curYear = now.getFullYear();
            let cand = resolveApiItemDateInYear(ev.raw, curYear);
            let candDate = cand ? new Date(cand.sYear, cand.sMonth - 1, cand.sDay, 0, 0, 0) : null;
            if (!candDate || candDate < todayStart) {
                cand = resolveApiItemDateInYear(ev.raw, curYear + 1);
                candDate = cand ? new Date(cand.sYear, cand.sMonth - 1, cand.sDay, 0, 0, 0) : targetDate;
            }
            targetDate = candDate;
        }

        return {
            targetDate,
            isRolloverNextYear,
            diffDaysFromToday: Math.round((targetDate - todayStart) / 86400000),
        };
    };

    const tickMasterCountdown = () => {
        if (document.hidden) return;
        const timerEl = document.getElementById("festival-master-timer");
        if (!timerEl || !timerEl.dataset.targetIso) return;

        const diffSec = Math.max(0, Math.floor((new Date(timerEl.dataset.targetIso).getTime() - Date.now()) / 1000));
        const parts = {
            days: pad(Math.floor(diffSec / 86400)),
            hours: pad(Math.floor((diffSec % 86400) / 3600)),
            minutes: pad(Math.floor((diffSec % 3600) / 60)),
            seconds: pad(diffSec % 60),
        };

        Object.entries(parts).forEach(([k, v]) => {
            const el = timerEl.querySelector(`[data-timer-part="${k}"]`);
            if (el) el.textContent = v;
        });
    };

    // ==================== THẺ BENTO NHỎ GỌN DƯỚI HERO TRÁI (TỔNG QUAN NĂM & RẰM / MÙNG 1) ====================
    const renderYearSummaryCard = (year, events) => {
        const card = document.getElementById("festival-summary-card");
        if (!card || !window.LunarEngine) return;

        const canChi = `${window.LunarEngine.THIEN_CAN[(year + 6) % 10]} ${window.LunarEngine.DIA_CHI[(year + 8) % 12]}`;
        setText("festival-summary-year", String(year));
        setText("festival-summary-canchi", canChi);

        setText("festival-stat-total", String(events.length));
        setText("festival-stat-dayoff", String(events.filter((e) => e.dayOff).length));
        setText("festival-stat-lunar", String(events.filter((e) => e.calType === "lunar").length));
        setText("festival-stat-buddhism", String(events.filter((e) => e.tradition === "buddhism").length));

        const now = new Date();
        const isCurrentYear = year === now.getFullYear();
        const startCursor = isCurrentYear
            ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
            : new Date(year, 0, 1);

        let nextNewMoon = null;
        let nextFullMoon = null;

        for (let offset = 0; offset <= 35 && (!nextNewMoon || !nextFullMoon); offset++) {
            const d = new Date(startCursor.getFullYear(), startCursor.getMonth(), startCursor.getDate() + offset);
            const info = window.LunarEngine.getFullDayInfo(d.getDate(), d.getMonth() + 1, d.getFullYear());
            if (!nextNewMoon && info.lunarDay === 1) nextNewMoon = { d, info };
            if (!nextFullMoon && info.lunarDay === 15) nextFullMoon = { d, info };
        }

        if (nextNewMoon) {
            const { d, info } = nextNewMoon;
            const iso = toIsoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
            setText("festival-next-newmoon-label", isCurrentYear ? `Mùng 1/${info.lunarMonth} ÂL` : "Mùng 1 đầu năm");
            setText("festival-next-newmoon-date", `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`);
            document.getElementById("festival-next-newmoon")?.setAttribute("href", `./day.html?date=${iso}`);
        }

        if (nextFullMoon) {
            const { d, info } = nextFullMoon;
            const iso = toIsoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
            setText("festival-next-fullmoon-label", isCurrentYear ? `Rằm T.${info.lunarMonth} ÂL` : "Rằm đầu năm");
            setText("festival-next-fullmoon-date", `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`);
            document.getElementById("festival-next-fullmoon")?.setAttribute("href", `./day.html?date=${iso}`);
        }
    };

    const buildHolidayPlannerCards = (year) => {
        const gridEl = document.getElementById("festival-planner-grid");
        setText("festival-planner-year", String(year));
        if (!gridEl || !window.LunarEngine) return;

        const rawTet = window.LunarEngine.convertLunar2Solar(1, 1, year, 0);
        const tetConv = rawTet && rawTet.sDay > 0 ? rawTet : { sYear: year, sMonth: 2, sDay: 1 };
        const rawHung = window.LunarEngine.convertLunar2Solar(10, 3, year, 0);
        const hungConv = rawHung && rawHung.sDay > 0 ? rawHung : { sYear: year, sMonth: 4, sDay: 18 };

        const analyzeSingleHoliday = (dObj) => {
            const w = dObj.getDay();
            if (w === 1) return { daysOff: 3, tip: "Nghỉ sẵn 3 ngày liên tiếp (T7 → T2), không cần xin phép!" };
            if (w === 5)
                return { daysOff: 3, tip: "Nghỉ sẵn 3 ngày liên tiếp (T6 → CN), lý tưởng cho chuyến đi ngắn!" };
            if (w === 6 || w === 0)
                return { daysOff: 3, tip: "Rơi cuối tuần nên được nghỉ bù Thứ Hai → Nghỉ liền 3 ngày!" };
            if (w === 2)
                return { daysOff: 1, tip: "Xin nghỉ thêm Thứ Hai (1 ngày phép) → Nghỉ 4 ngày liên tiếp (T7 → T3)." };
            if (w === 4)
                return { daysOff: 1, tip: "Xin nghỉ thêm Thứ Sáu (1 ngày phép) → Nghỉ 4 ngày liên tiếp (T5 → CN)." };
            return { daysOff: 1, tip: "Rơi Thứ Tư giữa tuần — Xin nghỉ T5–T6 (2 ngày phép) để nghỉ 5 ngày liền." };
        };

        const dNewYear = new Date(year, 0, 1);
        const nyPlan = analyzeSingleHoliday(dNewYear);

        const dTet1 = new Date(tetConv.sYear, tetConv.sMonth - 1, tetConv.sDay);
        const dTetEve = new Date(tetConv.sYear, tetConv.sMonth - 1, tetConv.sDay - 1);
        const dTet5 = new Date(tetConv.sYear, tetConv.sMonth - 1, tetConv.sDay + 4);
        const tetDaysOff = dTet1.getDay() >= 1 && dTet1.getDay() <= 3 ? 9 : 7;
        const tetTip =
            tetDaysOff >= 9
                ? "Lịch rơi đẹp đầu tuần, dễ nối liền 2 cuối tuần thành kỳ nghỉ đại lễ tới 9 ngày!"
                : "Nghỉ luật định 5 ngày + cuối tuần (~7 ngày). Xin thêm 1–2 ngày phép nếu cần về quê xa.";

        const dHung = new Date(hungConv.sYear, hungConv.sMonth - 1, hungConv.sDay);
        const hungPlan = analyzeSingleHoliday(dHung);

        const d304 = new Date(year, 3, 30);
        const w304 = d304.getDay();
        let aprilDaysOff = 4;
        let aprilTip = "Nghỉ sẵn 4 ngày liên tiếp (T5 → CN), không cần dùng phép năm!";
        if (w304 === 1) aprilTip = "Nghỉ sẵn 4 ngày liên tiếp (T7 → T3), không cần ghép phép!";
        else if (w304 === 2) {
            aprilDaysOff = 2;
            aprilTip = "Xin nghỉ thêm Thứ Hai 29/4 (1 ngày phép) → Nghỉ 5 ngày liên tiếp (T7 → T4).";
        } else if (w304 === 3) {
            aprilDaysOff = 2;
            aprilTip = "Xin nghỉ thêm Thứ Sáu 02/5 (1 ngày phép) → Nghỉ 5 ngày liên tiếp (T4 → CN).";
        } else if (w304 >= 5 || w304 === 0) {
            aprilTip = "Có ngày nghỉ bù cuối tuần → Nghỉ liền 4 ngày cực thoáng!";
        }

        const d29 = new Date(year, 8, 2);
        const w29 = d29.getDay();
        let sepDaysOff = 4;
        let sepTip = "Nối liền cuối tuần (hoặc nghỉ bù) tạo kỳ nghỉ 4 ngày không cần xin phép!";
        if (w29 === 3) {
            sepDaysOff = 2;
            sepTip = "Lễ 02/9 rơi Thứ Tư — ghép thêm 2 ngày phép (T5–T6 hoặc T2–T3) để nghỉ liền 5–6 ngày.";
        } else if (w29 === 2) sepTip = "Nghỉ liền 01–02/9 nối T7–CN thành kỳ nghỉ 4 ngày trọn vẹn!";
        else if (w29 === 4) sepTip = "Nghỉ liền 02–03/9 nối T7–CN thành kỳ nghỉ 4 ngày trọn vẹn!";

        const plans = [
            {
                eventId: "tet-duong-lich",
                title: "Tết Dương Lịch",
                dateRange: `01/01/${year}`,
                weekday: WEEKDAY_VN[dNewYear.getDay()],
                daysBadge: `${nyPlan.daysOff} ngày`,
                tip: nyPlan.tip,
            },
            {
                eventId: "tet-nguyen-dan-mung-1",
                title: "Tết Nguyên Đán",
                dateRange: `${pad(dTetEve.getDate())}/${pad(dTetEve.getMonth() + 1)} – ${pad(dTet5.getDate())}/${pad(dTet5.getMonth() + 1)}`,
                weekday: `Mùng 1 rơi ${WEEKDAY_VN[dTet1.getDay()]}`,
                daysBadge: `${tetDaysOff} ngày`,
                tip: tetTip,
            },
            {
                eventId: "gio-to-hung-vuong",
                title: "Giỗ Tổ Hùng Vương",
                dateRange: `${pad(dHung.getDate())}/${pad(dHung.getMonth() + 1)}/${year}`,
                weekday: `${WEEKDAY_VN[dHung.getDay()]} • 10/3 ÂL`,
                daysBadge: `${hungPlan.daysOff} ngày`,
                tip: hungPlan.tip,
            },
            {
                eventId: "ngay-giai-phong-mien-nam",
                title: "Lễ 30/4 & 1/5",
                dateRange: `30/04 – 01/05/${year}`,
                weekday: `${WEEKDAY_VN[d304.getDay()]} – ${WEEKDAY_VN[new Date(year, 4, 1).getDay()]}`,
                daysBadge: `${aprilDaysOff} ngày`,
                tip: aprilTip,
            },
            {
                eventId: "quoc-khanh-viet-nam",
                title: "Quốc Khánh 2/9",
                dateRange: `02/09/${year}`,
                weekday: `${WEEKDAY_VN[d29.getDay()]} (+1 ngày liền kề)`,
                daysBadge: `${sepDaysOff} ngày`,
                tip: sepTip,
            },
        ];

        setText(
            "festival-planner-total-days",
            `~${nyPlan.daysOff + tetDaysOff + hungPlan.daysOff + aprilDaysOff + sepDaysOff} ngày`,
        );

        gridEl.innerHTML = plans
            .map(
                (p) => `
                    <button type="button" class="festival-plan-card" data-planner-event="${escapeHtml(p.eventId)}">
                        <div class="festival-plan-card__top">
                            <span class="festival-plan-card__date">${escapeHtml(p.dateRange)}</span>
                            <span class="festival-plan-card__days-badge">${escapeHtml(p.daysBadge)}</span>
                        </div>
                        <div>
                            <h3 class="festival-plan-card__title">${escapeHtml(p.title)}</h3>
                            <p class="festival-plan-card__weekday">${escapeHtml(p.weekday)}</p>
                        </div>
                        <div class="festival-plan-card__tip">
                            <strong>Mẹo ghép phép</strong>
                            <span>${escapeHtml(p.tip)}</span>
                        </div>
                    </button>
                `,
            )
            .join("");
    };

    let lastFocusedBeforeGuideModal = null;

    const closeGuideModal = () => {
        const modal = document.getElementById("festival-guide-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-festival-modal-open");
        document.body.classList.remove("is-festival-modal-open");
        document.body.style.overflow = "";
        if (lastFocusedBeforeGuideModal && typeof lastFocusedBeforeGuideModal.focus === "function") {
            lastFocusedBeforeGuideModal.focus();
            lastFocusedBeforeGuideModal = null;
        }
    };

    const openGuideModal = (ev) => {
        const modal = document.getElementById("festival-guide-modal");
        if (!modal || !ev) return;
        lastFocusedBeforeGuideModal = document.activeElement;

        setText(
            "festival-guide-category",
            ev.tradition === "buddhism"
                ? "Cẩm Nang Lễ Phật Giáo"
                : ev.calType === "lunar"
                  ? "Cẩm Nang Lễ Tết Âm Lịch"
                  : "Cẩm Nang Sự Kiện & Ngày Lễ",
        );
        setText("festival-guide-title", ev.displayName);
        setText("festival-guide-origin", ev.desc);
        setText("festival-guide-customs", ev.customs);

        const visualEl = document.getElementById("festival-guide-visual");
        if (visualEl) {
            visualEl.innerHTML = `<img src="./assets/icons/zodiac/${ev.zodiac}.svg" alt="" /><strong>${escapeHtml(ev.solarShort)}/${ev.sYear}</strong>`;
        }

        const pillsEl = document.getElementById("festival-guide-pills");
        if (pillsEl) {
            pillsEl.innerHTML = `
                <span class="day-term-modal__pill day-term-modal__pill--highlight">${escapeHtml(ev.weekday)}, ${escapeHtml(ev.solarShort)}/${ev.sYear}</span>
                <span class="day-term-modal__pill">Âm lịch: ${escapeHtml(ev.lunarShort)}</span>
                ${ev.dayOff ? `<span class="day-term-modal__pill">Nghỉ lễ chính thức</span>` : ""}
                <span class="day-term-modal__pill">Ngày ${escapeHtml(ev.info.dayCanChi)}</span>
            `;
        }

        const wishesEl = document.getElementById("festival-guide-wishes");
        if (wishesEl) {
            wishesEl.innerHTML = ev.wishes
                .map(
                    (wish) => `
                        <li class="festival-wish-item">
                            <p class="festival-wish-item__text">"${escapeHtml(wish)}"</p>
                            <button type="button" class="festival-wish-item__copy" data-wish-text="${escapeHtml(wish)}">
                                <span>Sao chép</span>
                            </button>
                        </li>
                    `,
                )
                .join("");
        }

        document.getElementById("festival-guide-day-link")?.setAttribute("href", `./day.html?date=${ev.iso}`);
        modal.hidden = false;
        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "festival-guide-modal" } }));
        document.documentElement.classList.add("is-festival-modal-open");
        document.body.classList.add("is-festival-modal-open");
        document.getElementById("festival-guide-close")?.focus();
    };

    // ==================== THUẬT TOÁN XẾP LƯỚI BENTO 3 CỘT KHÔNG HỔNG Ô ====================
    const simulateGrid3 = (tiles) => {
        const occupied = [];
        const isFree = (r, c) => !(occupied[r] && occupied[r][c] != null);
        const mark = (r, c, rs, cs, idx) => {
            for (let dr = 0; dr < rs; dr++) {
                if (!occupied[r + dr]) occupied[r + dr] = [null, null, null];
                for (let dc = 0; dc < cs; dc++) occupied[r + dr][c + dc] = idx;
            }
        };

        const placements = [];
        tiles.forEach((tile, idx) => {
            const tier = tile.dataset.tier || "normal";
            const isMajor = tier === "major";
            const isHighlight = tier === "highlight";
            const isWide = tile.dataset.majorWide === "true";
            const fillSpan = Number(tile.dataset.fillSpan || 0);
            const rowSpan = Number(tile.dataset.rowSpan || 0);

            const cs = isWide ? 3 : fillSpan > 0 ? fillSpan : isMajor || isHighlight ? 2 : 1;
            const rs = isWide ? 1 : rowSpan > 0 ? rowSpan : isMajor ? 2 : 1;
            const forceRight = isMajor && !isWide && tile.dataset.majorAlign === "right";

            let placed = false;
            for (let r = 0; !placed; r++) {
                const colStart = forceRight ? 1 : 0;
                const colEnd = forceRight ? 1 : 3 - cs;
                for (let c = colStart; c <= colEnd; c++) {
                    let fits = true;
                    for (let dr = 0; dr < rs && fits; dr++) {
                        for (let dc = 0; dc < cs && fits; dc++) {
                            if (!isFree(r + dr, c + dc)) fits = false;
                        }
                    }
                    if (fits) {
                        mark(r, c, rs, cs, idx);
                        placements.push({ tile, idx, r, c, rs, cs, isMajor, isHighlight, isWide });
                        placed = true;
                        break;
                    }
                }
            }
        });

        return { occupied, placements };
    };

    const syncBentoRowFill = (visibleTiles) => {
        visibleTiles.forEach((t) => {
            t.removeAttribute("data-fill-span");
            t.removeAttribute("data-row-span");
            t.removeAttribute("data-major-wide");
            t.removeAttribute("data-major-align");
        });
        if (!visibleTiles.length) return;

        const cols = window.innerWidth <= 991 ? (window.innerWidth <= 575 ? 1 : 2) : 3;
        if (cols === 1) return;

        if (cols === 2) {
            const normals = visibleTiles.filter((t) => t.dataset.tier === "normal");
            if (normals.length % 2 === 1 && normals.length > 0) {
                normals[normals.length - 1].dataset.fillSpan = "2";
            }
            return;
        }

        // Tự động chọn vế trái/phải cho Đại Lễ 2x2 dựa trên vị trí thực tế trên lưới để giữ thứ tự thời gian
        let simRowUnits = 0;
        let lastMajorSide = "left";
        visibleTiles.forEach((t) => {
            const tier = t.dataset.tier || "normal";
            if (tier === "major") {
                if (simRowUnits === 1) {
                    t.dataset.majorAlign = "right";
                    lastMajorSide = "right";
                    simRowUnits = 0;
                } else {
                    const useRight = simRowUnits === 0 && lastMajorSide === "left" && visibleTiles.length > 25;
                    if (useRight) {
                        t.dataset.majorAlign = "right";
                        lastMajorSide = "right";
                    } else {
                        lastMajorSide = "left";
                    }
                    simRowUnits = 0;
                }
            } else {
                const span = tier === "highlight" ? 2 : 1;
                simRowUnits = simRowUnits + span > 3 ? span : (simRowUnits + span) % 3;
            }
        });

        // Bước 1: Đại lễ 2x2 nào trống nguyên cả cột bên cạnh (2 hàng) -> mở thành banner ngang 3x1
        for (let pass = 0; pass < 6; pass++) {
            const { occupied, placements } = simulateGrid3(visibleTiles);
            let changed = false;

            for (let i = placements.length - 1; i >= 0; i--) {
                const p = placements[i];
                if (p.isMajor && !p.isWide) {
                    const sideCol = p.c === 0 ? 2 : 0;
                    const topEmpty = occupied[p.r]?.[sideCol] == null;
                    const botEmpty = occupied[p.r + 1]?.[sideCol] == null;
                    if (topEmpty && botEmpty) {
                        p.tile.dataset.majorWide = "true";
                        p.tile.removeAttribute("data-major-align");
                        changed = true;
                        break;
                    }
                }
            }
            if (!changed) break;
        }

        // Bước 2: Đại lễ 2x2 chỉ có 1 thẻ 1x1 nằm cạnh -> kéo cao thẻ 1x1 thành 2 hàng khớp mép
        const simAfterWide = simulateGrid3(visibleTiles);
        simAfterWide.placements.forEach((p) => {
            if (p.isMajor && !p.isWide) {
                const sideCol = p.c === 0 ? 2 : 0;
                const topIdx = simAfterWide.occupied[p.r]?.[sideCol];
                const botIdx = simAfterWide.occupied[p.r + 1]?.[sideCol];
                if (topIdx != null && botIdx == null) {
                    const sideTile = visibleTiles[topIdx];
                    if (sideTile && sideTile.dataset.tier === "normal") {
                        sideTile.dataset.rowSpan = "2";
                    }
                }
            }
        });

        // Bước 3: Lấp mọi hàng còn dư 1 hoặc 2 ô trống (như thẻ 2x1 đứng một mình -> span 3)
        for (let pass = 0; pass < 8; pass++) {
            const { occupied, placements } = simulateGrid3(visibleTiles);
            let changed = false;

            for (let r = 0; r < occupied.length; r++) {
                const row = occupied[r];
                const emptyCount = row.filter((cell) => cell == null).length;
                if (emptyCount === 0 || emptyCount === 3) continue;

                const uniqueIds = [...new Set(row.filter((cell) => cell != null))];
                const rowItems = uniqueIds.map((id) => placements[id]).filter((p) => p && p.rs === 1);
                if (!rowItems.length) continue;

                // Chọn thẻ sát mép trống nhất trên hàng đó để mở rộng cho kín 3 cột
                const target = rowItems[rowItems.length - 1];
                const nextSpan = Math.min(3, target.cs + emptyCount);
                if (nextSpan > target.cs) {
                    target.tile.dataset.fillSpan = String(nextSpan);
                    changed = true;
                    break;
                }
            }
            if (!changed) break;
        }
    };

    // ==================== KHỞI TẠO & ĐIỀU PHỐI TOÀN TRANG ====================
    const initFestivalCalendar = async () => {
        const rootEl = document.getElementById("festival-calendar-root");
        const app = document.getElementById("festival-cal-app");
        if (!app || !window.LunarEngine) return;

        if (rootEl) rootEl.setAttribute("aria-busy", "false");
        if (app.dataset.bound === "true") return;
        app.dataset.bound = "true";

        await loadHolidaysApi();

        const gridEl = document.getElementById("festival-bento-grid");
        const filterBtns = Array.from(app.querySelectorAll("[data-festival-filter]"));
        const monthTabs = Array.from(app.querySelectorAll("[data-month-filter]"));
        const jumpGridEl = document.getElementById("festival-jump-grid");
        const quarterBtns = Array.from(app.querySelectorAll("[data-quarter-filter]"));
        const mobileMonthsEl = document.getElementById("festival-mobile-months");
        let monthsWithMajorSet = new Set();

        // Đánh dấu Quý hiện tại theo thời gian thực để Bento 2x2 tự sole diện tích
        const realCurrentQuarter = String(Math.floor(new Date().getMonth() / 3) + 1);
        if (jumpGridEl) {
            jumpGridEl.dataset.currentQuarter = realCurrentQuarter;
            jumpGridEl.querySelectorAll(".festival-seasons-bento__quarter").forEach((qBox) => {
                const isCur = qBox.dataset.quarter === realCurrentQuarter;
                qBox.classList.toggle("is-current-quarter", isCur);
                const nowBadge = qBox.querySelector(".festival-seasons-bento__q-now");
                if (nowBadge) nowBadge.hidden = !isCur;
            });
        }
        const moreBtn = document.getElementById("festival-more-btn");
        const moreLabel = document.getElementById("festival-more-label");
        const collapseBtn = document.getElementById("festival-collapse-btn");
        const totalCountEl = document.getElementById("festival-total-count");
        const searchInput = document.getElementById("festival-search-input");
        const resetBtn = document.getElementById("festival-reset-btn");

        const yearDropdown = document.getElementById("festival-year-dropdown");
        const yearSearch = document.getElementById("festival-year-search");
        const yearListEl = document.getElementById("festival-year-list");
        const prevYearBtn = document.getElementById("festival-prev-year");
        const nextYearBtn = document.getElementById("festival-next-year");

        const customDropdown = document.getElementById("festival-countdown-dropdown");
        const pickerListEl = document.getElementById("festival-picker-list");
        const pickerSearchInput = document.getElementById("festival-picker-search");
        const pickerTabs = Array.from(app.querySelectorAll("[data-picker-filter]"));
        const pickerFootEl = document.getElementById("festival-picker-foot");

        const remindBtn = document.getElementById("festival-remind-btn");
        const shareBtn = document.getElementById("festival-share-btn");

        // ==================== SLIDING PILL (ĐỢT 2): BỘ LỌC LỄ TẾT & DROPDOWN SỰ KIỆN ====================
        const setupFestivalSlidingGroup = (buttons, { full = false, small = false } = {}) => {
            if (!buttons || !buttons.length) {
                return { sync: () => {} };
            }
            const firstParent = buttons[0].parentElement;
            if (!firstParent) return { sync: () => {} };

            const areDirectChildren = buttons.every((b) => b.parentElement === firstParent);
            if (areDirectChildren) {
                firstParent.classList.add("festival-sliding-group", "bento-pills");
                if (full) firstParent.classList.add("festival-sliding-group--full", "bento-pills--full");
                if (small) firstParent.classList.add("bento-pills--sm");
                firstParent.setAttribute("data-sliding-pill", "");
                buttons.forEach((b) => b.classList.add("bento-pills__item"));
                window.BentoUI?.initSlidingPills(firstParent.parentElement || document);

                return {
                    sync: (targetBtn = null, animate = false) => {
                        const chosen =
                            targetBtn || buttons.find((b) => b.classList.contains("is-active")) || buttons[0];
                        window.BentoUI?.syncPill(firstParent, chosen, { animate });
                    },
                };
            }

            // Fallback nếu bọc trong <ul><li><button>
            const listRoot = firstParent.parentElement;
            if (!listRoot) return { sync: () => {} };
            listRoot.classList.add("festival-sliding-group", "has-pill-indicator");
            if (full) listRoot.classList.add("festival-sliding-group--full");
            let ind = listRoot.querySelector(":scope > .festival-sliding-indicator");
            if (!ind) {
                ind = document.createElement("span");
                ind.className = "festival-sliding-indicator";
                ind.setAttribute("aria-hidden", "true");
                listRoot.prepend(ind);
            }
            const syncList = (targetBtn = null, animate = false) => {
                const chosen = targetBtn || buttons.find((b) => b.classList.contains("is-active")) || buttons[0];
                if (!chosen) return;
                const rootRect = listRoot.getBoundingClientRect();
                const btnRect = chosen.getBoundingClientRect();
                if (btnRect.width <= 0) return;
                const x = btnRect.left - rootRect.left + listRoot.scrollLeft;
                ind.classList.toggle("is-animated", Boolean(animate));
                ind.style.setProperty("--pill-x", `${x}px`);
                ind.style.setProperty("--pill-w", `${btnRect.width}px`);
                ind.classList.add("is-visible");
            };
            requestAnimationFrame(() => syncList(null, false));
            return { sync: syncList };
        };

        const filterPillCtrl = setupFestivalSlidingGroup(filterBtns, { small: true });
        const pickerTabPillCtrl = setupFestivalSlidingGroup(pickerTabs, { full: true, small: true });

        const isMobileSheetViewport = () =>
            window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

        // Chỉ tự focus vào ô tìm kiếm trên máy tính có chuột, tránh tự bung bàn phím ảo trên điện thoại
        const canAutoFocusSearch = () =>
            window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? window.innerWidth > 768;

        const ensureFestivalSheetBackdrop = () => {
            let backdrop = document.getElementById("festival-sheet-backdrop");
            if (!backdrop) {
                backdrop = document.createElement("div");
                backdrop.id = "festival-sheet-backdrop";
                backdrop.className = "festival-sheet-backdrop";
                backdrop.setAttribute("aria-hidden", "true");
                document.body.appendChild(backdrop);
            }
            if (backdrop.dataset.bound !== "true") {
                backdrop.dataset.bound = "true";
                backdrop.addEventListener("click", (e) => {
                    e.stopPropagation();
                    closeFestivalDropdowns();
                });
            }
            return backdrop;
        };

        const syncFestivalSheetOverlay = () => {
            const isMobile = isMobileSheetViewport();
            const openList = [yearDropdown, customDropdown].filter((dd) => dd && dd.hasAttribute("open"));
            const hasSheet = isMobile && openList.length > 0;

            document.querySelectorAll(".has-open-festival-sheet").forEach((el) => {
                el.classList.remove("has-open-festival-sheet");
            });

            if (hasSheet) {
                openList.forEach((dd) => {
                    let cur = dd.parentElement;
                    while (cur && cur !== document.body && cur !== document.documentElement) {
                        const zNum = Number(window.getComputedStyle(cur).zIndex);
                        if (Number.isFinite(zNum) && zNum < 995) {
                            cur.classList.add("has-open-festival-sheet");
                        }
                        cur = cur.parentElement;
                    }
                });
            }

            const backdrop =
                document.getElementById("festival-sheet-backdrop") || (hasSheet ? ensureFestivalSheetBackdrop() : null);
            if (backdrop) backdrop.classList.toggle("is-active", hasSheet);

            document.documentElement.classList.toggle("is-festival-sheet-open", hasSheet);
            document.body.classList.toggle("is-festival-sheet-open", hasSheet);
        };

        const closeFestivalDropdowns = (exceptEl = null, { sync = true } = {}) => {
            let closedAny = false;
            [yearDropdown, customDropdown].forEach((dd) => {
                if (dd && dd !== exceptEl && dd.hasAttribute("open")) {
                    dd.removeAttribute("open");
                    dd.querySelector("summary")?.setAttribute("aria-expanded", "false");
                    closedAny = true;
                }
            });
            if (sync && closedAny) syncFestivalSheetOverlay();
        };

        const scrollSelectedOptionIntoContainer = (listEl) => {
            const sel = listEl?.querySelector(".is-selected");
            if (!sel || !listEl) return;
            const listRect = listEl.getBoundingClientRect();
            const selRect = sel.getBoundingClientRect();
            listEl.scrollTop += selRect.top - listRect.top - listRect.height / 2 + selRect.height / 2;
        };

        const syncCountdownStickyGap = () => {
            const cdBar = document.getElementById("festival-countdown-bar");
            if (cdBar) app.style.setProperty("--countdown-exact-h", `${cdBar.offsetHeight}px`);
        };

        window.addEventListener(
            "resize",
            () => {
                syncFestivalSheetOverlay();
                syncCountdownStickyGap();
                const vis = Array.from(gridEl?.querySelectorAll(".festival-tile") || []).filter((t) => !t.hidden);
                syncBentoRowFill(vis);
                filterPillCtrl.sync(null, false);
                if (customDropdown?.open) pickerTabPillCtrl.sync(null, false);
            },
            { passive: true },
        );

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "festival-picker") closeFestivalDropdowns();
            if (e.detail?.except !== "festival-guide-modal") closeGuideModal();
        });

        document.addEventListener("click", (e) => {
            const clickPath = typeof e.composedPath === "function" ? e.composedPath() : [];
            const inYear =
                (yearDropdown && (yearDropdown.contains(e.target) || clickPath.includes(yearDropdown))) ||
                Boolean(e.target.closest?.("#festival-year-dropdown"));
            const inPicker =
                (customDropdown && (customDropdown.contains(e.target) || clickPath.includes(customDropdown))) ||
                Boolean(e.target.closest?.("#festival-countdown-dropdown"));
            if (!inYear && !inPicker) {
                closeFestivalDropdowns();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const guideModal = document.getElementById("festival-guide-modal");
            if (guideModal && !guideModal.hidden) {
                closeGuideModal();
                return;
            }
            closeFestivalDropdowns();
        });

        const updateReminderButtonState = (ev) => {
            if (!remindBtn || !ev) return;
            const { targetDate } = resolveSmartCountdownTarget(ev);
            const saved = Boolean(loadRemindersMap()[`${ev.id}::${targetDate.getFullYear()}`]);
            remindBtn.classList.toggle("is-active", saved);
            remindBtn.setAttribute("aria-pressed", String(saved));
            setText("festival-remind-label", saved ? "Đã bật nhắc trước 3 ngày" : "Nhắc trước 3 ngày");
        };

        const renderYearDropdownList = (query = "") => {
            if (!yearListEl) return;
            const q = normalizeSearch(query);
            const rows = [];

            for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
                const canChi = `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
                if (q && !normalizeSearch(`${y} ${canChi}`).includes(q)) continue;
                rows.push({ y, canChi });
            }

            if (!rows.length) {
                yearListEl.innerHTML = `<li class="festival-controls__year-empty">Không tìm thấy năm "${escapeHtml(query)}"</li>`;
                return;
            }

            yearListEl.innerHTML = rows
                .map(({ y, canChi }) => {
                    const isSel = y === activeYear;
                    return `<li><button type="button" role="option" aria-selected="${isSel}" data-year="${y}" class="festival-controls__year-opt ${isSel ? "is-selected" : ""}"><span>Năm ${y}</span><small>${escapeHtml(canChi)}</small></button></li>`;
                })
                .join("");
        };

        const renderUpcomingTop3Strip = () => {
            const stripEl = document.getElementById("festival-upcoming-strip");
            if (!stripEl) return;

            const ranked = currentYearEvents
                .map((ev) => ({ ev, smart: resolveSmartCountdownTarget(ev) }))
                .sort((a, b) => a.smart.diffDaysFromToday - b.smart.diffDaysFromToday)
                .slice(0, 3);

            stripEl.innerHTML = ranked
                .map(({ ev, smart }) => {
                    const d = smart.targetDate;
                    const dateStr = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
                    const daysText = smart.diffDaysFromToday === 0 ? "Hôm nay" : `Còn ${smart.diffDaysFromToday} ngày`;
                    const typeSub = ev.isSolarTerm
                        ? "Tiết khí"
                        : ev.calType === "lunar"
                          ? `${ev.lunarShort} ÂL`
                          : "Dương lịch";
                    return `
                        <button type="button" class="festival-upcoming-bar__item ${ev.id === activeEventId ? "is-active" : ""}" data-pick-upcoming="${escapeHtml(ev.id)}">
                            <span class="festival-upcoming-bar__item-main">
                                <strong>${escapeHtml(ev.displayName)}</strong>
                                <small>${escapeHtml(dateStr)} • ${escapeHtml(typeSub)}</small>
                            </span>
                            <span class="festival-upcoming-bar__days">${escapeHtml(daysText)}</span>
                        </button>
                    `;
                })
                .join("");
        };

        const renderCustomPickerOptions = () => {
            if (!pickerListEl) return;
            const activePickerTab = app.dataset.pickerTab || "upcoming";
            const query = normalizeSearch(pickerSearchInput?.value || "");

            const enriched = currentYearEvents
                .map((ev) => {
                    const smart = resolveSmartCountdownTarget(ev);
                    const d = smart.targetDate;
                    return { ev, smart, dispDate: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` };
                })
                .sort((a, b) => a.smart.diffDaysFromToday - b.smart.diffDaysFromToday);

            let visibleCount = 0;
            pickerListEl.innerHTML = enriched
                .map(({ ev, smart, dispDate }, idx) => {
                    const isSel = ev.id === activeEventId;
                    let matches = true;
                    if (query)
                        matches = normalizeSearch(`${ev.displayName} ${dispDate} ${ev.lunarShort}`).includes(query);
                    else if (activePickerTab === "upcoming")
                        matches = smart.diffDaysFromToday <= 150 || ev.major || idx < 12;
                    else if (activePickerTab === "lunar") matches = ev.calType === "lunar";
                    else if (activePickerTab === "solar") matches = ev.calType === "solar";

                    if (matches) visibleCount++;
                    return `
                        <li role="presentation" ${matches ? "" : "hidden"}>
                            <button type="button" role="option" aria-selected="${isSel}" class="festival-picker__option ${isSel ? "is-selected" : ""}" data-pick-event-id="${escapeHtml(ev.id)}">
                                <span class="festival-picker__opt-name">${escapeHtml(ev.displayName)}</span>
                                <small class="festival-picker__opt-date">${escapeHtml(dispDate)}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");

            if (pickerFootEl) {
                pickerFootEl.textContent = query
                    ? `Tìm thấy ${visibleCount} sự kiện khớp từ khóa`
                    : `Hiển thị ${visibleCount} sự kiện trong chu kỳ 12 tháng tới`;
            }
        };

        const selectEventById = (eventId, { syncUrl = true } = {}) => {
            const ev = currentYearEvents.find((item) => item.id === eventId) || currentYearEvents[0];
            if (!ev) return;

            activeEventId = ev.id;
            app.dataset.activeEvent = ev.id;
            if (syncUrl) syncUrlState(activeYear, ev.id);

            const { targetDate, isRolloverNextYear, diffDaysFromToday } = resolveSmartCountdownTarget(ev);
            const tY = targetDate.getFullYear();
            const tM = targetDate.getMonth() + 1;
            const tD = targetDate.getDate();
            const isoTarget = `${tY}-${pad(tM)}-${pad(tD)}T00:00:00`;
            const dispDate = `${pad(tD)}/${pad(tM)}/${tY}`;

            setText("festival-picker-current-name", ev.displayName);
            setText("festival-picker-current-date", dispDate);
            setText("festival-countdown-event-name", ev.displayName);
            setText(
                "festival-countdown-rollover-tag",
                diffDaysFromToday === 0
                    ? `Đang diễn ra hôm nay (${dispDate})`
                    : isRolloverNextYear
                      ? `Kỳ lễ tiếp theo (${tY}) • Còn ${diffDaysFromToday} ngày`
                      : `Sắp diễn ra • Còn ${diffDaysFromToday} ngày`,
            );

            const timerEl = document.getElementById("festival-master-timer");
            if (timerEl) {
                timerEl.dataset.targetIso = isoTarget;
                timerEl.setAttribute("datetime", `${isoTarget}+07:00`);
            }

            setText(
                "festival-countdown-solar-text",
                `${viWeekdayFormatter.format(targetDate)}, ngày ${pad(tD)} tháng ${pad(tM)} năm ${tY} Dương lịch`,
            );

            const lInfo = window.LunarEngine.getFullDayInfo(tD, tM, tY);
            setText(
                "festival-countdown-lunar-text",
                `Nhằm ngày ${pad(lInfo.lunarDay)}/${pad(lInfo.lunarMonth)} Âm lịch (Năm ${lInfo.yearCanChi} • Ngày ${lInfo.dayCanChi} – ${lInfo.dayNapAm})`,
            );

            updateReminderButtonState(ev);
            tickMasterCountdown();

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const diffInYear = Math.round((ev.dateObj - today) / 86400000);
            setText(
                "festival-hero-countdown",
                diffInYear > 0
                    ? `Còn ${diffInYear} ngày`
                    : diffInYear < 0
                      ? `Kỳ tới • ${diffDaysFromToday} ngày`
                      : "Diễn ra hôm nay",
            );

            const typeWrap = document.getElementById("festival-hero-type");
            if (typeWrap) typeWrap.dataset.calendarType = ev.calType;
            setText(
                "festival-hero-type-text",
                ev.tradition === "buddhism"
                    ? "Lễ Phật giáo"
                    : ev.isSolarTerm
                      ? "Tiết khí"
                      : ev.calType === "lunar"
                        ? ev.major
                            ? "Đại lễ Âm lịch"
                            : "Lễ Âm lịch"
                        : ev.major
                          ? "Đại lễ Dương lịch"
                          : "Lễ Dương lịch",
            );
            const dotEl = document.querySelector("#festival-hero-type .festival-cal__dot");
            if (dotEl) {
                dotEl.className = `festival-cal__dot festival-cal__dot--${ev.tradition === "buddhism" ? "buddhism" : ev.calType === "lunar" ? "lunar" : "solar"}`;
            }

            const heroSolarEl = document.getElementById("festival-hero-solar");
            if (heroSolarEl) {
                heroSolarEl.textContent = ev.solarShort;
                heroSolarEl.setAttribute("datetime", ev.iso);
            }
            setText("festival-hero-weekday", ev.weekday);
            setText("festival-hero-year", `Năm ${ev.sYear} (${ev.info.yearCanChi})`);
            setText("festival-hero-title", ev.displayName);

            const heroLunarEl = document.getElementById("festival-hero-lunar");
            if (heroLunarEl) {
                heroLunarEl.innerHTML = `Nhằm ngày <strong>${escapeHtml(ev.lunarShort)} Âm lịch</strong> (Ngày ${escapeHtml(ev.info.dayCanChi)} • ${escapeHtml(ev.info.dayNapAm)})`;
            }

            setText("festival-hero-desc", ev.desc);
            setText("festival-hero-hours", ev.info.goodHoursStr);
            document.getElementById("festival-hero-link")?.setAttribute("href", `./day.html?date=${ev.iso}`);
            document
                .getElementById("festival-hero-zodiac")
                ?.setAttribute("src", `./assets/icons/zodiac/${ev.zodiac}.svg`);

            gridEl?.querySelectorAll(".festival-tile").forEach((tile) => {
                const isSel = tile.dataset.eventId === activeEventId;
                tile.classList.toggle("is-active", isSel);
                tile.setAttribute("aria-pressed", String(isSel));
                tile.setAttribute("tabindex", isSel ? "0" : "-1");
            });

            document.querySelectorAll("#festival-upcoming-strip .festival-upcoming-bar__item").forEach((item) => {
                item.classList.toggle("is-active", item.dataset.pickUpcoming === activeEventId);
            });

            renderCustomPickerOptions();
            syncCountdownStickyGap();
        };

        const renderBentoGridMarkup = () => {
            if (!gridEl) return;

            monthsWithMajorSet = new Set(
                currentYearEvents.filter((e) => e.major || e.dayOff).map((e) => String(e.sMonth)),
            );
            monthTabs.forEach((tab) => {
                const m = tab.dataset.monthFilter;
                if (m && m !== "all") {
                    if (monthsWithMajorSet.has(m)) tab.dataset.hasMajor = "true";
                    else tab.removeAttribute("data-has-major");
                }
            });

            gridEl.innerHTML = currentYearEvents
                .map((ev) => {
                    const isSel = ev.id === activeEventId;
                    const dayOffBadge = ev.dayOff
                        ? `<span class="festival-tile__badge festival-tile__badge--dayoff">Nghỉ lễ</span>`
                        : "";
                    const typeLabel = ev.isSolarTerm
                        ? "Tiết khí"
                        : ev.calType === "lunar"
                          ? `${ev.lunarShort} ÂL`
                          : "Dương lịch";

                    // Cấp 1: Đại lễ 2x2 đậm
                    if (ev.tier === "major") {
                        return `
                            <button type="button" class="festival-tile festival-tile--major ${isSel ? "is-active" : ""}" tabindex="${isSel ? "0" : "-1"}" aria-pressed="${isSel}" aria-controls="festival-hero-card festival-countdown-bar" itemprop="itemListElement" itemscope itemtype="https://schema.org/Event" data-event-id="${escapeHtml(ev.id)}" data-tier="major" data-major="true" data-extra="${!ev.featured}" data-dayoff="${ev.dayOff}" data-date="${ev.iso}" data-month="${ev.sMonth}" data-calendar-type="${ev.calType}" data-tradition="${ev.tradition}">
                                <link itemprop="url" href="./day.html?date=${ev.iso}" />
                                <div class="festival-tile__head">
                                    <span class="festival-tile__major-tag">${escapeHtml(ev.majorTag)}</span>
                                    <span class="festival-tile__type-pill">${ev.calType === "lunar" ? `${escapeHtml(ev.lunarShort)} Âm lịch` : "Dương lịch"}</span>
                                </div>
                                <div class="festival-tile__main">
                                    <h3 class="festival-tile__title" itemprop="name">${escapeHtml(ev.displayName)}</h3>
                                    <p class="festival-tile__desc" itemprop="description">${escapeHtml(ev.desc)}</p>
                                </div>
                                <div class="festival-tile__foot">
                                    <div class="festival-tile__big-date">
                                        <time itemprop="startDate" datetime="${ev.iso}" class="festival-tile__big-num">${escapeHtml(ev.solarShort)}</time>
                                        <span class="festival-tile__big-sub">${escapeHtml(ev.weekday)} • ${ev.shortTag ? escapeHtml(ev.shortTag) : `${escapeHtml(ev.lunarShort)} Âm lịch`}</span>
                                    </div>
                                    <span class="festival-tile__cta" aria-hidden="true">${ARROW_DIAG_ICON}</span>
                                </div>
                                <img src="./assets/icons/zodiac/${ev.zodiac}.svg" alt="" aria-hidden="true" class="festival-tile__zodiac" />
                            </button>
                        `;
                    }

                    // Cấp 2: Lễ Nổi Bật 2x1 ngang, nền tint dịu + mô tả ngắn
                    if (ev.tier === "highlight") {
                        return `
                            <button type="button" class="festival-tile festival-tile--highlight ${isSel ? "is-active" : ""}" tabindex="${isSel ? "0" : "-1"}" aria-pressed="${isSel}" aria-controls="festival-hero-card festival-countdown-bar" itemprop="itemListElement" itemscope itemtype="https://schema.org/Event" data-event-id="${escapeHtml(ev.id)}" data-tier="highlight" data-major="false" data-extra="${!ev.featured}" data-dayoff="${ev.dayOff}" data-date="${ev.iso}" data-month="${ev.sMonth}" data-calendar-type="${ev.calType}" data-tradition="${ev.tradition}">
                                <link itemprop="url" href="./day.html?date=${ev.iso}" />
                                <div class="festival-tile__head">
                                    <span class="festival-tile__day-badge ${ev.calType === "lunar" ? "festival-tile__day-badge--lunar" : ""}">${escapeHtml(ev.solarShort)}</span>
                                    <div class="festival-tile__head-badges">
                                        ${dayOffBadge || `<span class="festival-tile__badge festival-tile__badge--highlight">Lễ nổi bật</span>`}
                                        <span class="festival-tile__badge festival-tile__badge--${ev.calType === "lunar" ? "lunar" : "solar"}">${escapeHtml(typeLabel)}</span>
                                    </div>
                                </div>
                                <div class="festival-tile__body">
                                    <strong class="festival-tile__name" itemprop="name">${escapeHtml(ev.displayName)}</strong>
                                    <p class="festival-tile__summary" itemprop="description">${escapeHtml(ev.desc)}</p>
                                    <span class="festival-tile__meta"><time itemprop="startDate" datetime="${ev.iso}">${escapeHtml(ev.weekday)}</time> • ${ev.shortTag ? escapeHtml(ev.shortTag) : `${escapeHtml(ev.lunarShort)} ÂL`}</span>
                                </div>
                            </button>
                        `;
                    }

                    // Cấp 3: Sự kiện chuẩn 1x1
                    return `
                        <button type="button" class="festival-tile ${isSel ? "is-active" : ""}" tabindex="${isSel ? "0" : "-1"}" aria-pressed="${isSel}" aria-controls="festival-hero-card festival-countdown-bar" itemprop="itemListElement" itemscope itemtype="https://schema.org/Event" data-event-id="${escapeHtml(ev.id)}" data-tier="normal" data-major="false" data-extra="${!ev.featured}" data-dayoff="${ev.dayOff}" data-date="${ev.iso}" data-month="${ev.sMonth}" data-calendar-type="${ev.calType}" data-tradition="${ev.tradition}">
                            <link itemprop="url" href="./day.html?date=${ev.iso}" />
                            <div class="festival-tile__head">
                                <span class="festival-tile__day-badge ${ev.calType === "lunar" ? "festival-tile__day-badge--lunar" : ""}">${escapeHtml(ev.solarShort)}</span>
                                <div class="festival-tile__head-badges">
                                    ${dayOffBadge}
                                    <span class="festival-tile__badge festival-tile__badge--${ev.calType === "lunar" ? "lunar" : "solar"}">${escapeHtml(typeLabel)}</span>
                                </div>
                            </div>
                            <div class="festival-tile__body">
                                <strong class="festival-tile__name" itemprop="name">${escapeHtml(ev.displayName)}</strong>
                                <span class="festival-tile__meta"><time itemprop="startDate" datetime="${ev.iso}">${escapeHtml(ev.weekday)}</time> • ${ev.shortTag ? escapeHtml(ev.shortTag) : `${escapeHtml(ev.lunarShort)} ÂL`}</span>
                            </div>
                        </button>
                    `;
                })
                .join("");
        };

        // Lọc sự kiện + Mở rộng theo từng đợt (+24 sự kiện mỗi lần bấm)
        const applyGridFilters = () => {
            const { activeFilter = "all", activeMonth = "all", activeQuarter = "all" } = app.dataset;
            const query = normalizeSearch(searchInput?.value || "");
            const now = new Date();
            const todayIso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
            const isFilteringSpecific =
                activeFilter !== "all" || activeMonth !== "all" || activeQuarter !== "all" || Boolean(query);

            const tiles = Array.from(gridEl?.querySelectorAll(".festival-tile") || []);
            const matchingAll = [];

            let cAll = 0;
            let cDayoff = 0;
            let cLunar = 0;
            let cSolar = 0;
            let cBuddhism = 0;
            let cUpcoming = 0;

            tiles.forEach((tile) => {
                const ev = currentYearEvents.find((e) => e.id === tile.dataset.eventId);
                if (!ev) return;

                const inMonth =
                    activeMonth !== "all"
                        ? String(ev.sMonth) === String(activeMonth)
                        : activeQuarter === "all" || String(Math.ceil(ev.sMonth / 3)) === String(activeQuarter);

                const matchQuery =
                    !query ||
                    normalizeSearch(
                        `${ev.displayName} ${ev.desc} ${ev.solarShort} ${ev.lunarShort} ${ev.shortTag || ""}`,
                    ).includes(query);

                if (inMonth && matchQuery) {
                    cAll++;
                    if (ev.dayOff) cDayoff++;
                    if (ev.calType === "lunar") cLunar++;
                    if (ev.calType === "solar") cSolar++;
                    if (ev.tradition === "buddhism") cBuddhism++;
                    if (ev.iso >= todayIso) cUpcoming++;
                }

                let ok = inMonth && matchQuery;
                if (activeFilter === "dayoff" && !ev.dayOff) ok = false;
                if (activeFilter === "lunar" && ev.calType !== "lunar") ok = false;
                if (activeFilter === "solar" && ev.calType !== "solar") ok = false;
                if (activeFilter === "buddhism" && ev.tradition !== "buddhism") ok = false;
                if (activeFilter === "upcoming" && ev.iso < todayIso) ok = false;

                if (ok) matchingAll.push(tile);
                else tile.hidden = true;
            });

            // Xác định tập thẻ hiển thị theo đợt (+24)
            const visibleSet = new Set();
            if (!isFilteringSpecific) {
                const featuredTiles = matchingAll.filter((t) => t.dataset.extra !== "true");
                const extraTiles = matchingAll.filter((t) => t.dataset.extra === "true");
                featuredTiles.forEach((t) => visibleSet.add(t));
                extraTiles.slice(0, visibleBatch * BATCH_SIZE).forEach((t) => visibleSet.add(t));
            } else {
                const limit = BATCH_SIZE * (visibleBatch + 1);
                matchingAll.slice(0, limit).forEach((t) => visibleSet.add(t));
            }

            const visibleTiles = [];
            matchingAll.forEach((tile) => {
                const show = visibleSet.has(tile);
                tile.hidden = !show;
                if (show) visibleTiles.push(tile);
            });

            setText("count-filter-all", String(cAll));
            setText("count-filter-dayoff", String(cDayoff));
            setText("count-filter-lunar", String(cLunar));
            setText("count-filter-solar", String(cSolar));
            setText("count-filter-buddhism", String(cBuddhism));
            setText("count-filter-upcoming", String(cUpcoming));
            requestAnimationFrame(() => filterPillCtrl.sync(null, false));

            syncBentoRowFill(visibleTiles);

            const emptyEl = document.getElementById("festival-empty-state");
            if (emptyEl) emptyEl.hidden = visibleTiles.length > 0;
            if (resetBtn) resetBtn.hidden = !isFilteringSpecific;

            const remaining = matchingAll.length - visibleTiles.length;
            if (moreBtn && moreLabel) {
                if (remaining > 0) {
                    const nextChunk = Math.min(BATCH_SIZE, remaining);
                    moreBtn.hidden = false;
                    moreBtn.setAttribute("aria-expanded", String(visibleBatch > 0));
                    moreLabel.textContent = `+ Xem thêm ${nextChunk} sự kiện (còn ${remaining})`;
                } else {
                    moreBtn.hidden = true;
                }
            }

            if (collapseBtn) {
                collapseBtn.hidden = visibleBatch === 0;
            }

            if (totalCountEl) {
                totalCountEl.textContent = `Đang hiển thị ${visibleTiles.length} / ${matchingAll.length} sự kiện`;
            }
        };

        const loadYear = (targetYear, { preferredEventId = "", syncUrl = true } = {}) => {
            activeYear = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(targetYear) || new Date().getFullYear()));
            visibleBatch = 0;
            app.dataset.activeYear = String(activeYear);

            const headingYear = document.getElementById("festival-heading-year");
            if (headingYear) {
                headingYear.textContent = String(activeYear);
                headingYear.setAttribute("datetime", String(activeYear));
            }
            setText("festival-year-label", `Năm ${activeYear}`);
            document.title = `Sự Kiện & Lễ Tết Trong Năm ${activeYear} - Lịch Phong Thủy`;

            if (prevYearBtn) prevYearBtn.disabled = activeYear <= MIN_YEAR;
            if (nextYearBtn) nextYearBtn.disabled = activeYear >= MAX_YEAR;

            currentYearEvents = buildEventsForYear(activeYear);
            renderYearSummaryCard(activeYear, currentYearEvents);
            renderYearDropdownList(yearSearch?.value || "");
            renderBentoGridMarkup();
            renderMobileMonthsBar();
            applyGridFilters();
            buildHolidayPlannerCards(activeYear);

            const now = new Date();
            const todayIso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
            const chosen =
                currentYearEvents.find((e) => e.id === preferredEventId) ||
                currentYearEvents.find((e) => e.id === activeEventId) ||
                currentYearEvents.find((e) => e.iso >= todayIso) ||
                currentYearEvents.find((e) => e.id === "tet-nguyen-dan-mung-1") ||
                currentYearEvents[0];

            if (chosen) selectEventById(chosen.id, { syncUrl });
            renderUpcomingTop3Strip();
        };

        // Click-only trên lưới Bento
        gridEl?.addEventListener("click", (e) => {
            const tile = e.target.closest(".festival-tile");
            if (tile) selectEventById(tile.dataset.eventId, { syncUrl: true });
        });

        gridEl?.addEventListener("keydown", (e) => {
            const tile = e.target.closest(".festival-tile");
            if (!tile) return;
            const vis = Array.from(gridEl.querySelectorAll(".festival-tile")).filter((t) => !t.hidden);
            const idx = vis.indexOf(tile);
            if (idx === -1) return;

            let nextTile = null;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") nextTile = vis[(idx + 1) % vis.length];
            if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextTile = vis[(idx - 1 + vis.length) % vis.length];
            if (nextTile) {
                e.preventDefault();
                selectEventById(nextTile.dataset.eventId, { syncUrl: true });
                nextTile.focus();
            }
        });

        document.getElementById("festival-upcoming-strip")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pick-upcoming]");
            if (btn) selectEventById(btn.dataset.pickUpcoming, { syncUrl: true });
        });

        document.getElementById("festival-planner-grid")?.addEventListener("click", (e) => {
            const card = e.target.closest("[data-planner-event]");
            if (!card || !card.dataset.plannerEvent) return;
            selectEventById(card.dataset.plannerEvent, { syncUrl: true });
            document.getElementById("festival-hero-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        });

        document.getElementById("festival-hero-guide-btn")?.addEventListener("click", () => {
            const cur = currentYearEvents.find((e) => e.id === activeEventId);
            if (cur) openGuideModal(cur);
        });

        document.getElementById("festival-guide-close")?.addEventListener("click", closeGuideModal);
        document.getElementById("festival-guide-cancel")?.addEventListener("click", closeGuideModal);
        document.getElementById("festival-guide-backdrop")?.addEventListener("click", closeGuideModal);

        document.getElementById("festival-guide-wishes")?.addEventListener("click", async (e) => {
            const btn = e.target.closest("[data-wish-text]");
            if (!btn) return;
            const ok = await copyTextSafe(btn.dataset.wishText || "");
            const label = btn.querySelector("span");
            btn.classList.add("is-copied");
            if (label) label.textContent = ok ? "✓ Đã chép" : "Thử lại";
            setTimeout(() => {
                btn.classList.remove("is-copied");
                if (label) label.textContent = "Sao chép";
            }, 1800);
        });

        remindBtn?.addEventListener("click", () => {
            const ev = currentYearEvents.find((e) => e.id === activeEventId);
            if (!ev) return;
            const { targetDate } = resolveSmartCountdownTarget(ev);
            const key = `${ev.id}::${targetDate.getFullYear()}`;
            const map = loadRemindersMap();

            if (map[key]) {
                delete map[key];
            } else {
                const remindDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate() - 3);
                map[key] = {
                    eventId: ev.id,
                    title: ev.displayName,
                    eventDate: toIsoDate(targetDate.getFullYear(), targetDate.getMonth() + 1, targetDate.getDate()),
                    remindDate: toIsoDate(remindDate.getFullYear(), remindDate.getMonth() + 1, remindDate.getDate()),
                };
            }
            saveRemindersMap(map);
            updateReminderButtonState(ev);
        });

        if (shareBtn) {
            let resetShareTimer = null;
            shareBtn.setAttribute("aria-haspopup", "dialog");
            shareBtn.addEventListener("click", async () => {
                const url = new URL(window.location.href);
                url.searchParams.set("year", String(activeYear));
                if (activeEventId) url.searchParams.set("event", activeEventId);

                const ev = currentYearEvents.find((e) => e.id === activeEventId);
                const shareUrl = url.toString();

                if (typeof window.BentoUI?.openShareModal === "function") {
                    const smart = ev ? resolveSmartCountdownTarget(ev) : null;
                    const daysNote =
                        smart && smart.diffDaysFromToday === 0
                            ? "Diễn ra hôm nay"
                            : smart
                              ? `Còn ${smart.diffDaysFromToday} ngày`
                              : "";
                    const title = ev ? `Đếm ngược ${ev.displayName}` : `Sự Kiện & Lễ Tết ${activeYear}`;
                    const text = ev
                        ? `${ev.displayName} (${ev.solarShort}/${ev.sYear}${daysNote ? ` • ${daysNote}` : ""})`
                        : title;

                    window.BentoUI.openShareModal({
                        badge: `Lễ Tết • ${activeYear}`,
                        title,
                        text,
                        url: shareUrl,
                    });
                    return;
                }

                const ok = await copyTextSafe(shareUrl);
                shareBtn.classList.add("is-copied");
                setText("festival-share-label", ok ? "Đã sao chép link!" : "Sao chép trên thanh URL");

                clearTimeout(resetShareTimer);
                resetShareTimer = setTimeout(() => {
                    shareBtn.classList.remove("is-copied");
                    setText("festival-share-label", "Chia sẻ đếm ngược");
                }, 2200);
            });
        }

        if (customDropdown) {
            const summaryEl = customDropdown.querySelector("summary");
            customDropdown.addEventListener("toggle", () => {
                summaryEl?.setAttribute("aria-expanded", String(customDropdown.open));
                if (customDropdown.open) {
                    closeFestivalDropdowns(customDropdown, { sync: false });
                    window.dispatchEvent(
                        new CustomEvent("ui:close-overlays", {
                            detail: { except: "festival-picker", source: customDropdown },
                        }),
                    );
                    renderCustomPickerOptions();
                    requestAnimationFrame(() => pickerTabPillCtrl.sync(null, false));
                    setTimeout(() => {
                        pickerTabPillCtrl.sync(null, false);
                        if (canAutoFocusSearch()) pickerSearchInput?.focus();
                        scrollSelectedOptionIntoContainer(pickerListEl);
                    }, 30);
                }
                syncFestivalSheetOverlay();
            });

            pickerSearchInput?.addEventListener("input", renderCustomPickerOptions);

            pickerTabs.forEach((tab) => {
                tab.addEventListener("click", (e) => {
                    e.stopPropagation();
                    app.dataset.pickerTab = tab.dataset.pickerFilter || "upcoming";
                    pickerTabs.forEach((t) => {
                        const isMatch = t === tab;
                        t.classList.toggle("is-active", isMatch);
                        t.setAttribute("aria-selected", String(isMatch));
                        t.setAttribute("tabindex", isMatch ? "0" : "-1");
                    });
                    pickerTabPillCtrl.sync(tab, true);
                    renderCustomPickerOptions();
                });
            });

            pickerListEl?.addEventListener("click", (e) => {
                const opt = e.target.closest("[data-pick-event-id]");
                if (!opt) return;
                e.stopPropagation();
                customDropdown.removeAttribute("open");
                selectEventById(opt.dataset.pickEventId, { syncUrl: true });
            });
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                visibleBatch = 0;
                app.dataset.activeFilter = btn.dataset.festivalFilter || "all";
                filterBtns.forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                filterPillCtrl.sync(btn, true);
                btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                applyGridFilters();
            });
        });

        searchInput?.addEventListener("input", () => {
            visibleBatch = 0;
            applyGridFilters();
        });

        const renderMobileMonthsBar = () => {
            if (!mobileMonthsEl) return;
            const activeQ = app.dataset.activeQuarter || "all";
            const activeM = app.dataset.activeMonth || "all";

            if (activeQ === "all") {
                mobileMonthsEl.hidden = true;
                mobileMonthsEl.innerHTML = "";
                return;
            }

            const qNum = Number(activeQ);
            const startM = (qNum - 1) * 3 + 1;
            const months = [startM, startM + 1, startM + 2];
            const hasAnyMajor = months.some((m) => monthsWithMajorSet.has(String(m)));

            mobileMonthsEl.innerHTML = `
              <button
                  type="button"
                  class="festival-seasons-bento__m-btn ${activeM === "all" ? "is-active" : ""}"
                  data-mobile-month="all"
                  aria-pressed="${activeM === "all"}"
              >
                  Cả Q${qNum}
              </button>
              ${months
                  .map((m) => {
                      const isSel = activeM === String(m);
                      const hasMajor = monthsWithMajorSet.has(String(m));
                      return `
                          <button
                              type="button"
                              class="festival-seasons-bento__m-btn ${isSel ? "is-active" : ""}"
                              data-mobile-month="${m}"
                              ${hasMajor ? 'data-has-major="true"' : ""}
                              aria-pressed="${isSel}"
                          >
                              T${m}
                          </button>
                      `;
                  })
                  .join("")}
              ${
                  hasAnyMajor
                      ? `<span class="festival-seasons-bento__m-note"><i aria-hidden="true"></i><span>Chấm màu: tháng có Đại lễ hoặc ngày nghỉ lễ chính thức</span></span>`
                      : ""
              }
          `;
            mobileMonthsEl.hidden = false;
        };

        const syncQuarterMonthVisuals = () => {
            const activeM = app.dataset.activeMonth || "all";
            const activeQ = app.dataset.activeQuarter || "all";

            monthTabs.forEach((tab) => {
                const isMaster = tab.dataset.monthFilter === "all";
                const isSel = isMaster ? activeQ === "all" && activeM === "all" : tab.dataset.monthFilter === activeM;
                tab.classList.toggle("is-active", isSel);
                tab.setAttribute("aria-selected", String(isSel));
                tab.setAttribute("tabindex", isSel ? "0" : "-1");
            });

            quarterBtns.forEach((btn) => {
                const isSel = btn.dataset.quarterFilter === activeQ;
                btn.classList.toggle("is-active", isSel);
                btn.setAttribute("aria-selected", String(isSel));
                btn.setAttribute("tabindex", isSel ? "0" : "-1");
            });

            app.querySelectorAll(".festival-seasons-bento__quarter").forEach((qBox) => {
                qBox.classList.toggle("is-quarter-active", qBox.dataset.quarter === activeQ);
            });

            renderMobileMonthsBar();
        };

        const selectQuarterTab = (quarterStr, shouldFocus = false) => {
            visibleBatch = 0;
            app.dataset.activeQuarter = quarterStr || "all";
            app.dataset.activeMonth = "all";
            syncQuarterMonthVisuals();
            applyGridFilters();
            if (shouldFocus) {
                quarterBtns.find((b) => b.dataset.quarterFilter === quarterStr)?.focus();
            }
        };

        const selectMonthTab = (targetTab, shouldFocus = false) => {
            if (!targetTab) return;
            visibleBatch = 0;
            const { monthFilter = "all", quarter = "all" } = targetTab.dataset;
            app.dataset.activeMonth = monthFilter;
            app.dataset.activeQuarter = monthFilter === "all" ? "all" : quarter;
            syncQuarterMonthVisuals();
            applyGridFilters();
            if (shouldFocus) targetTab.focus();
        };

        monthTabs.forEach((tab, idx) => {
            tab.addEventListener("click", () => selectMonthTab(tab, false));
            tab.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % monthTabs.length;
                if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                    nextIdx = (idx - 1 + monthTabs.length) % monthTabs.length;
                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectMonthTab(monthTabs[nextIdx], true);
                }
            });
        });

        quarterBtns.forEach((btn) => {
            btn.addEventListener("click", () => selectQuarterTab(btn.dataset.quarterFilter, false));
        });

        mobileMonthsEl?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-mobile-month]");
            if (!btn) return;
            const m = btn.dataset.mobileMonth;
            if (m === "all") {
                selectQuarterTab(app.dataset.activeQuarter || "all", false);
                return;
            }
            const matchingDesktopTab = monthTabs.find((t) => t.dataset.monthFilter === m);
            if (matchingDesktopTab) {
                selectMonthTab(matchingDesktopTab, false);
            }
        });

        resetBtn?.addEventListener("click", () => {
            visibleBatch = 0;
            app.dataset.activeFilter = "all";
            if (searchInput) searchInput.value = "";
            filterBtns.forEach((b) => {
                const isAll = b.dataset.festivalFilter === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            filterPillCtrl.sync(
                filterBtns.find((b) => b.dataset.festivalFilter === "all"),
                true,
            );
            selectMonthTab(app.querySelector('[data-month-filter="all"]'), false);
        });

        moreBtn?.addEventListener("click", () => {
            visibleBatch += 1;
            applyGridFilters();
        });

        collapseBtn?.addEventListener("click", () => {
            visibleBatch = 0;
            applyGridFilters();
            document.querySelector(".festival-bento-box")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        if (yearDropdown) {
            const summary = yearDropdown.querySelector("summary");
            yearDropdown.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(yearDropdown.open));
                if (yearDropdown.open) {
                    closeFestivalDropdowns(yearDropdown, { sync: false });
                    window.dispatchEvent(
                        new CustomEvent("ui:close-overlays", {
                            detail: { except: "festival-picker", source: yearDropdown },
                        }),
                    );
                    renderYearDropdownList(yearSearch?.value || "");
                    setTimeout(() => {
                        if (canAutoFocusSearch()) yearSearch?.focus();
                        scrollSelectedOptionIntoContainer(yearListEl);
                    }, 30);
                }
                syncFestivalSheetOverlay();
            });
        }

        yearSearch?.addEventListener("input", () => renderYearDropdownList(yearSearch.value));

        yearSearch?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = yearListEl?.querySelector("[data-year]");
            if (firstMatch) {
                firstMatch.click();
                return;
            }
            const typed = Number(yearSearch.value.trim());
            if (Number.isInteger(typed) && typed >= MIN_YEAR && typed <= MAX_YEAR) {
                loadYear(typed, { syncUrl: true });
                yearSearch.value = "";
                yearDropdown?.removeAttribute("open");
            }
        });

        yearListEl?.addEventListener("click", (e) => {
            const opt = e.target.closest("[data-year]");
            if (!opt) return;
            loadYear(Number(opt.dataset.year), { syncUrl: true });
            if (yearSearch) yearSearch.value = "";
            yearDropdown?.removeAttribute("open");
        });

        prevYearBtn?.addEventListener("click", () => {
            if (activeYear > MIN_YEAR) loadYear(activeYear - 1, { syncUrl: true });
        });

        nextYearBtn?.addEventListener("click", () => {
            if (activeYear < MAX_YEAR) loadYear(activeYear + 1, { syncUrl: true });
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail?.year) return;
            loadYear(e.detail.year, { syncUrl: true });
        });

        const params = new URLSearchParams(window.location.search);
        const urlYear = Number(params.get("year"));
        const initialYear =
            Number.isInteger(urlYear) && urlYear >= MIN_YEAR && urlYear <= MAX_YEAR
                ? urlYear
                : new Date().getFullYear();

        loadYear(initialYear, { preferredEventId: params.get("event") || "", syncUrl: false });

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) tickMasterCountdown();
        });

        if (countdownInterval) clearInterval(countdownInterval);
        countdownInterval = setInterval(tickMasterCountdown, 1000);
    };

    document.addEventListener("DOMContentLoaded", initFestivalCalendar);
    window.addEventListener("template-loaded", initFestivalCalendar);
})();
