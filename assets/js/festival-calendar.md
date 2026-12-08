```js
// assets/js/festival-calendar.js
// Đồng bộ 100% với ./api/holidays/vietnam.json, ./api/holidays/buddhism.json & ./api/holidays/guides.json
(() => {
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;
    const REMINDER_STORAGE_KEY = "feng_shui_festival_reminders_v1";

    const WEEKDAY_VN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    const SHARE_ICON_PATHS = `
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    `;
    const CHECK_ICON_PATHS = `<polyline points="20 6 9 17 4 12"></polyline>`;
    const ARROW_DIAG_SVG = `
        <svg class="festival-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
    `;

    // 5 Đại lễ biểu tượng hiển thị dạng thẻ lớn 2x2 trên lưới Bento
    const HERO_SLUGS = new Set([
        "tet-nguyen-dan-mung-1",
        "gio-to-hung-vuong",
        "dai-le-phat-dan",
        "dai-le-vu-lan-bao-hieu",
        "quoc-khanh-viet-nam",
    ]);

    let countdownInterval = null;
    let activeYear = new Date().getFullYear();
    let activeEventId = "";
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
    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const copyTextSafe = async (text) => {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (e) {
                // fallback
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

            const extGuide = externalGuidesMap[slug] || null;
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
            const isHeroTile = HERO_SLUGS.has(slug);
            const isFeatured = Boolean(isHeroTile || isDayOff || raw.is_major || raw.show_on_grid);

            built.push({
                raw,
                id: slug,
                name: rawTitle,
                displayName,
                calType,
                isSolarTerm,
                tradition: raw.tradition || "vietnam",
                legalBasis: raw.legal_basis || "",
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
                major: isHeroTile,
                featured: isFeatured,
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

        // Giữ tối đa 15 thẻ tiêu biểu hiện sẵn ở chế độ mặc định (phần còn lại mở bằng nút "+ Xem thêm")
        let featuredCount = 0;
        built.forEach((ev) => {
            if (ev.major || ev.dayOff) {
                ev.featured = true;
                featuredCount += 1;
            }
        });
        built.forEach((ev) => {
            if (!ev.major && !ev.dayOff) {
                if (ev.featured && featuredCount < 15) {
                    featuredCount += 1;
                } else {
                    ev.featured = false;
                }
            }
        });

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

    const buildHolidayPlannerCards = (year) => {
        const gridEl = document.getElementById("festival-planner-grid");
        setText("festival-planner-year", String(year));
        if (!gridEl || !window.LunarEngine) return;

        const tetConv = window.LunarEngine.convertLunar2Solar(1, 1, year, 0);
        const hungConv = window.LunarEngine.convertLunar2Solar(10, 3, year, 0);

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

    const closeGuideModal = () => {
        const modal = document.getElementById("festival-guide-modal");
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    const openGuideModal = (ev) => {
        const modal = document.getElementById("festival-guide-modal");
        if (!modal || !ev) return;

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
                    (wish, idx) => `
                        <li class="festival-wish-item">
                            <p class="festival-wish-item__text">"${escapeHtml(wish)}"</p>
                            <button type="button" class="festival-wish-item__copy" data-copy-wish-idx="${idx}" data-wish-text="${escapeHtml(wish)}">
                                <span>Sao chép</span>
                            </button>
                        </li>
                    `,
                )
                .join("");
        }

        document.getElementById("festival-guide-day-link")?.setAttribute("href", `./day.html?date=${ev.iso}`);
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    };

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
        const moreBtn = document.getElementById("festival-more-btn");
        const moreLabel = document.getElementById("festival-more-label");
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

        const syncCountdownStickyGap = () => {
            const cdBar = document.getElementById("festival-countdown-bar");
            if (cdBar) app.style.setProperty("--countdown-exact-h", `${cdBar.offsetHeight}px`);
        };
        window.addEventListener("resize", syncCountdownStickyGap, { passive: true });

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
            const q = String(query || "")
                .trim()
                .toLowerCase();
            const rows = [];

            for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
                const canChi = `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
                if (q && !`${y} ${canChi}`.toLowerCase().includes(q)) continue;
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
            const query = (pickerSearchInput?.value || "").trim().toLowerCase();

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
                    if (query) matches = `${ev.displayName} ${dispDate} ${ev.lunarShort}`.toLowerCase().includes(query);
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
                    ? `Còn ${diffInYear} ngày tới sự kiện`
                    : diffInYear < 0
                      ? `Kỳ tới còn ${diffDaysFromToday} ngày (${dispDate})`
                      : "Hôm nay diễn ra sự kiện này",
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

        const syncBentoRowFill = (visibleTiles) => {
            visibleTiles.forEach((t) => t.removeAttribute("data-fill-span"));
            if (!visibleTiles.length) return;
            const cols = window.innerWidth <= 991 ? (window.innerWidth <= 575 ? 1 : 2) : 3;
            if (cols === 1) return;

            const totalUnits = visibleTiles.reduce((sum, tile) => sum + (tile.dataset.major === "true" ? 4 : 1), 0);
            const remainder = totalUnits % cols;
            if (remainder === 0) return;

            const neededExtra = cols - remainder;
            const normals = visibleTiles.filter((t) => t.dataset.major !== "true");
            const lastNormal = normals[normals.length - 1];
            if (lastNormal && neededExtra <= 2) lastNormal.dataset.fillSpan = String(1 + neededExtra);
        };

        const renderBentoGridMarkup = () => {
            if (!gridEl) return;

            const monthsWithMajor = new Set(
                currentYearEvents.filter((e) => e.major || e.dayOff).map((e) => String(e.sMonth)),
            );
            monthTabs.forEach((tab) => {
                const m = tab.dataset.monthFilter;
                if (m && m !== "all") {
                    if (monthsWithMajor.has(m)) tab.dataset.hasMajor = "true";
                    else tab.removeAttribute("data-has-major");
                }
            });

            gridEl.innerHTML = currentYearEvents
                .map((ev) => {
                    const isSel = ev.id === activeEventId;
                    const dayOffBadge = ev.dayOff
                        ? `<span class="festival-tile__badge festival-tile__badge--dayoff">Nghỉ lễ</span>`
                        : "";

                    if (ev.major) {
                        return `
                            <button type="button" class="festival-tile festival-tile--major ${isSel ? "is-active" : ""}" tabindex="${isSel ? "0" : "-1"}" aria-pressed="${isSel}" aria-controls="festival-hero-card festival-countdown-bar" itemprop="itemListElement" itemscope itemtype="https://schema.org/Event" data-event-id="${escapeHtml(ev.id)}" data-major="true" data-extra="${!ev.featured}" data-dayoff="${ev.dayOff}" data-date="${ev.iso}" data-month="${ev.sMonth}" data-calendar-type="${ev.calType}" data-tradition="${ev.tradition}">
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
                                    <span class="festival-tile__cta" aria-hidden="true">${ARROW_DIAG_SVG}</span>
                                </div>
                                <img src="./assets/icons/zodiac/${ev.zodiac}.svg" alt="" aria-hidden="true" class="festival-tile__zodiac" />
                            </button>
                        `;
                    }

                    const typeLabel = ev.isSolarTerm
                        ? "Tiết khí"
                        : ev.calType === "lunar"
                          ? `${ev.lunarShort} ÂL`
                          : "Dương lịch";
                    return `
                        <button type="button" class="festival-tile ${isSel ? "is-active" : ""}" tabindex="${isSel ? "0" : "-1"}" aria-pressed="${isSel}" aria-controls="festival-hero-card festival-countdown-bar" itemprop="itemListElement" itemscope itemtype="https://schema.org/Event" data-event-id="${escapeHtml(ev.id)}" data-major="false" data-extra="${!ev.featured}" data-dayoff="${ev.dayOff}" data-date="${ev.iso}" data-month="${ev.sMonth}" data-calendar-type="${ev.calType}" data-tradition="${ev.tradition}">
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

        const applyGridFilters = () => {
            const { activeFilter = "all", activeMonth = "all", expanded } = app.dataset;
            const isExpanded = expanded === "true";
            const query = (searchInput?.value || "").trim().toLowerCase();
            const now = new Date();
            const todayIso = toIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
            const isFilteringSpecific = activeFilter !== "all" || activeMonth !== "all" || Boolean(query);

            const tiles = Array.from(gridEl?.querySelectorAll(".festival-tile") || []);
            const matchingAll = [];
            const visibleTiles = [];
            let cAll = 0;
            let cDayoff = 0;
            let cLunar = 0;
            let cSolar = 0;
            let cBuddhism = 0;
            let cUpcoming = 0;

            tiles.forEach((tile) => {
                const ev = currentYearEvents.find((e) => e.id === tile.dataset.eventId);
                if (!ev) return;

                const inMonth = activeMonth === "all" || String(ev.sMonth) === String(activeMonth);
                const matchQuery =
                    !query ||
                    `${ev.displayName} ${ev.desc} ${ev.solarShort} ${ev.lunarShort} ${ev.shortTag || ""}`
                        .toLowerCase()
                        .includes(query);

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

                if (ok) {
                    matchingAll.push(tile);
                    const shouldShow = isFilteringSpecific || isExpanded || tile.dataset.extra !== "true";
                    tile.hidden = !shouldShow;
                    if (shouldShow) visibleTiles.push(tile);
                } else {
                    tile.hidden = true;
                }
            });

            setText("count-filter-all", String(cAll));
            setText("count-filter-dayoff", String(cDayoff));
            setText("count-filter-lunar", String(cLunar));
            setText("count-filter-solar", String(cSolar));
            setText("count-filter-buddhism", String(cBuddhism));
            setText("count-filter-upcoming", String(cUpcoming));

            syncBentoRowFill(visibleTiles);
            const emptyEl = document.getElementById("festival-empty-state");
            if (emptyEl) emptyEl.hidden = visibleTiles.length > 0;
            if (resetBtn) resetBtn.hidden = !isFilteringSpecific;

            if (moreBtn && moreLabel) {
                const hiddenExtra = matchingAll.length - visibleTiles.length;
                if (isFilteringSpecific || (hiddenExtra === 0 && !isExpanded)) {
                    moreBtn.hidden = true;
                } else {
                    moreBtn.hidden = false;
                    moreBtn.setAttribute("aria-expanded", String(isExpanded));
                    moreLabel.textContent = isExpanded
                        ? "Thu gọn danh sách sự kiện"
                        : `+ Xem thêm ${hiddenExtra} sự kiện khác trong năm`;
                }
            }

            if (totalCountEl)
                totalCountEl.textContent = `Đang hiển thị ${visibleTiles.length} / ${matchingAll.length} sự kiện`;
        };

        const loadYear = (targetYear, { preferredEventId = "", syncUrl = true } = {}) => {
            activeYear = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(targetYear) || new Date().getFullYear()));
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
            renderYearDropdownList(yearSearch?.value || "");
            renderBentoGridMarkup();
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
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("festival-guide-modal");
            if (e.key === "Escape" && modal && !modal.hidden) closeGuideModal();
        });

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
            shareBtn.addEventListener("click", async () => {
                const url = new URL(window.location.href);
                url.searchParams.set("year", String(activeYear));
                if (activeEventId) url.searchParams.set("event", activeEventId);

                const ok = await copyTextSafe(url.toString());
                const iconEl = document.getElementById("festival-share-icon");
                shareBtn.classList.add("is-copied");
                if (iconEl) iconEl.innerHTML = CHECK_ICON_PATHS;
                setText("festival-share-label", ok ? "Đã sao chép link!" : "Sao chép trên thanh URL");

                clearTimeout(resetShareTimer);
                resetShareTimer = setTimeout(() => {
                    shareBtn.classList.remove("is-copied");
                    if (iconEl) iconEl.innerHTML = SHARE_ICON_PATHS;
                    setText("festival-share-label", "Chia sẻ đếm ngược");
                }, 2200);
            });
        }

        if (customDropdown) {
            const summaryEl = customDropdown.querySelector("summary");
            customDropdown.addEventListener("toggle", () => {
                summaryEl?.setAttribute("aria-expanded", String(customDropdown.open));
                if (customDropdown.open) {
                    renderCustomPickerOptions();
                    setTimeout(() => pickerSearchInput?.focus(), 30);
                }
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
                app.dataset.activeFilter = btn.dataset.festivalFilter || "all";
                filterBtns.forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                applyGridFilters();
            });
        });

        searchInput?.addEventListener("input", applyGridFilters);

        const selectMonthTab = (targetTab, shouldFocus = false) => {
            if (!targetTab) return;
            const { monthFilter = "all", quarter = "all" } = targetTab.dataset;
            app.dataset.activeMonth = monthFilter;
            app.dataset.activeQuarter = quarter;

            monthTabs.forEach((tab) => {
                const isSel = tab === targetTab;
                tab.classList.toggle("is-active", isSel);
                tab.setAttribute("aria-selected", String(isSel));
                tab.setAttribute("tabindex", isSel ? "0" : "-1");
            });

            app.querySelectorAll(".festival-seasons-bento__quarter").forEach((qBox) => {
                qBox.classList.toggle("is-quarter-active", qBox.dataset.quarter === quarter);
            });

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

        resetBtn?.addEventListener("click", () => {
            app.dataset.activeFilter = "all";
            if (searchInput) searchInput.value = "";
            filterBtns.forEach((b) => {
                const isAll = b.dataset.festivalFilter === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            selectMonthTab(app.querySelector('[data-month-filter="all"]'), false);
        });

        moreBtn?.addEventListener("click", () => {
            app.dataset.expanded = String(app.dataset.expanded !== "true");
            applyGridFilters();
        });

        if (yearDropdown) {
            const summary = yearDropdown.querySelector("summary");
            yearDropdown.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(yearDropdown.open));
                if (yearDropdown.open) {
                    renderYearDropdownList(yearSearch?.value || "");
                    setTimeout(() => {
                        yearSearch?.focus();
                        yearListEl?.querySelector(".is-selected")?.scrollIntoView({ block: "center" });
                    }, 30);
                }
            });
        }

        yearSearch?.addEventListener("input", () => renderYearDropdownList(yearSearch.value));

        yearSearch?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                const typed = Number(yearSearch.value.trim());
                if (Number.isInteger(typed) && typed >= MIN_YEAR && typed <= MAX_YEAR) {
                    loadYear(typed, { syncUrl: true });
                    yearSearch.value = "";
                    yearDropdown?.removeAttribute("open");
                }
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

        if (countdownInterval) clearInterval(countdownInterval);
        countdownInterval = setInterval(tickMasterCountdown, 1000);
    };

    document.addEventListener("DOMContentLoaded", initFestivalCalendar);
    window.addEventListener("template-loaded", initFestivalCalendar);
})();
```
