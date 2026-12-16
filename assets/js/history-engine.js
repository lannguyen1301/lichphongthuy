// assets/js/history-engine.js
// Bộ điều phối dữ liệu Lịch sử Việt Nam & Quốc tế dùng chung (index.html, day.html, detail.html)
// - Cách A: Nạp ngay tháng đang xem + tải ngầm 11 tháng còn lại vào cache RAM (bắt đủ ngày mất chéo tháng)
// - Xếp ưu tiên 3 bậc: (1) Ngày sinh & Sự kiện -> (2) Ngày mất mốc chính -> (3) Ngày mất mở rộng
// - Tự đổi tiêu đề ngày mất (ưu tiên hien_thi_ngay_mat nếu có) & giữ đúng coverMonth tránh lỗi 404 ảnh
(() => {
    const pad = (n) => String(n ?? 0).padStart(2, "0");

    const monthRawCache = new Map();
    const monthInFlight = new Map();
    let worldEventsPromise = null;
    let allMonthsPromise = null;
    let allMonthsDone = false;
    const hydratedListeners = new Set();

    const extractCleanSlug = (rawSlug) =>
        String(rawSlug || "")
            .split("/")
            .pop()
            .trim()
            .replace(/\.(webp|jpg|jpeg|png)$/i, "");

    const extractFolderFromSlug = (rawSlug) => {
        const clean = extractCleanSlug(rawSlug);
        return clean.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || clean;
    };

    const isInternationalEntry = (entry) => {
        const scope = String(entry?.pham_vi || entry?.scope || entry?.category_id || "").toLowerCase();
        return (
            Boolean(entry?.is_international) ||
            scope.includes("world-event") ||
            scope.includes("quoc-te") ||
            scope.includes("international")
        );
    };

    const isEventCategoryEntry = (entry) => {
        if (isInternationalEntry(entry)) return true;
        const catStr = String(entry?.category_id || entry?.loai || "").toLowerCase();
        return catStr.includes("event") || catStr.includes("su-kien");
    };

    const resolveMediaType = (entry, fallbackType = "figures") => {
        if (entry && isInternationalEntry(entry)) return "world-events";
        if (entry) {
            const catStr = String(entry.category_id || entry.loai || "").toLowerCase();
            if (catStr.includes("event") || catStr.includes("su-kien")) return "events";
            if (catStr.includes("figure") || catStr.includes("nhan-vat")) return "figures";
        }
        if (["figures", "events", "world-events"].includes(fallbackType)) return fallbackType;
        return "figures";
    };

    const isMissingValue = (val) => {
        const str = String(val ?? "")
            .trim()
            .toLowerCase();
        return (
            !str ||
            str === "không có" ||
            str === "khong co" ||
            str === "không rõ" ||
            str === "chưa rõ" ||
            str === "n/a" ||
            str === "?"
        );
    };

    const extractYearNumber = (rawYear) => {
        if (isMissingValue(rawYear)) return "";
        const m = String(rawYear).match(/\d{2,4}/);
        return m ? m[0] : "";
    };

    const parseDateField = (rawDate, rawYear = "") => {
        if (isMissingValue(rawDate)) return null;
        const str = String(rawDate).trim();
        const match = str.match(/(?:^|\D)(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?(?=\D|$)/);
        if (!match) return null;
        const day = Number(match[1]);
        const month = Number(match[2]);
        if (day < 1 || day > 31 || month < 1 || month > 12) return null;
        const year = match[3] || extractYearNumber(rawYear);
        return { day, month, year };
    };

    const extractDateFromOccasion = (raw, fallbackMonth) => {
        const str = String(raw || "");
        const parenMatches = [...str.matchAll(/\((\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\)/g)]
            .map((m) => ({ day: Number(m[1]), month: Number(m[2]), year: m[3] || "" }))
            .filter((dm) => dm.day >= 1 && dm.day <= 31 && dm.month >= 1 && dm.month <= 12);
        const sameMonthParen = parenMatches.find((dm) => dm.month === fallbackMonth);
        if (sameMonthParen) return sameMonthParen;
        if (parenMatches[0]) return parenMatches[0];

        const anyMatches = [...str.matchAll(/(?:^|\D)(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?(?=\D|$)/g)]
            .map((m) => ({ day: Number(m[1]), month: Number(m[2]), year: m[3] || "" }))
            .filter((dm) => dm.day >= 1 && dm.day <= 31 && dm.month >= 1 && dm.month <= 12);
        const sameMonthAny = anyMatches.find((dm) => dm.month === fallbackMonth);
        if (sameMonthAny) return sameMonthAny;
        return anyMatches[0] || null;
    };

    const isDeathOccasionText = (str) =>
        /(ngày mất|tưởng nhớ|hy sinh|từ trần|qua đời|nhập niết bàn|viên tịch|ngày giỗ|tưởng niệm)/i.test(
            String(str || ""),
        );

    const isBirthOccasionText = (str) => /(ngày sinh|ra đời|đản sinh)/i.test(String(str || ""));

    const formatFullDMY = (dm) => {
        if (!dm) return "";
        return `${pad(dm.day)}/${pad(dm.month)}${dm.year ? `/${dm.year}` : ""}`;
    };

    const buildAutoDeathText = (entry, dm) => {
        const custom = String(entry?.hien_thi_ngay_mat || "").trim();
        if (custom) return custom;
        const name = String(entry?.ten || "danh nhân lịch sử").trim();
        const dateStr = formatFullDMY(dm);
        return dateStr ? `Tưởng nhớ ngày mất của ${name} (${dateStr}).` : `Tưởng nhớ ngày mất của ${name}.`;
    };

    const buildAutoBirthText = (entry, dm) => {
        const name = String(entry?.ten || "danh nhân lịch sử").trim();
        const dateStr = formatFullDMY(dm);
        return dateStr ? `Kỷ niệm ngày sinh của ${name} (${dateStr}).` : `Kỷ niệm ngày sinh của ${name}.`;
    };

    // Mở rộng 1 bản ghi JSON thành 1 hoặc 2 View Items (ngày chính + ngày mất/sinh mở rộng nếu có)
    const expandEntryToViewItems = (entry, sourceMonth) => {
        if (!entry || typeof entry !== "object") return [];
        const srcM = Number(sourceMonth) || Number(entry._sourceMonth) || Number(entry.month) || 1;
        const rawSlug = entry.image_slug || entry.slug || "";
        const cleanSlug = extractCleanSlug(rawSlug);
        const isIntl = isInternationalEntry(entry);
        const isEvent = isEventCategoryEntry(entry);

        const makeViewItem = ({ day, month, year = "", occasionType, isPrimary, priority, occasionText }) => ({
            ...entry,
            _raw: entry,
            _sourceMonth: srcM,
            coverMonth: srcM,
            viewDay: Number(day),
            viewMonth: Number(month),
            viewYear: year || "",
            occasionType, // "event" | "birth" | "death"
            isPrimary: Boolean(isPrimary),
            priority, // 1: sinh / sự kiện | 2: mất (mốc chính) | 3: mất mở rộng
            hien_thi_nhan_dip: occasionText,
            itemKey: `${cleanSlug || entry.id || entry.ten || "item"}__${occasionType}__${pad(day)}-${pad(month)}`,
        });

        // 1. Nhóm Sự kiện (Việt Nam hoặc Quốc tế)
        if (isEvent) {
            let dm = null;
            for (const raw of [entry.ngay_hien_thi, entry.ngay_duong, entry.date]) {
                dm = parseDateField(raw, entry.nam);
                if (dm) break;
            }
            if (!dm && Number(entry.day) >= 1 && Number(entry.day) <= 31) {
                dm = { day: Number(entry.day), month: Number(entry.month) || srcM, year: extractYearNumber(entry.nam) };
            }
            if (!dm) dm = extractDateFromOccasion(entry.hien_thi_nhan_dip, srcM);
            if (!dm) {
                const slugMatch = String(rawSlug).match(/-(\d{2})-(\d{2})-(\d{4})/);
                if (slugMatch) dm = { day: Number(slugMatch[1]), month: Number(slugMatch[2]), year: slugMatch[3] };
            }
            if (!dm) return [];

            return [
                makeViewItem({
                    day: dm.day,
                    month: dm.month,
                    year: dm.year,
                    occasionType: "event",
                    isPrimary: true,
                    priority: 1,
                    occasionText:
                        entry.hien_thi_nhan_dip || entry.ten || `Sự kiện lịch sử ngày ${pad(dm.day)}/${pad(dm.month)}`,
                }),
            ];
        }

        // 2. Nhóm Nhân vật lịch sử (hỗ trợ đồng thời ngày sinh & ngày mất)
        const hasBirthField = Object.prototype.hasOwnProperty.call(entry, "ngay_sinh");
        const hasDeathField = Object.prototype.hasOwnProperty.call(entry, "ngay_mat");
        const birth = parseDateField(entry.ngay_sinh, entry.nam_sinh);
        const death = parseDateField(entry.ngay_mat, entry.nam_mat);
        const origOccasion = String(entry.hien_thi_nhan_dip || "").trim();
        const origIsDeath = isDeathOccasionText(origOccasion) && !isBirthOccasionText(origOccasion);
        const items = [];

        if (birth || death) {
            const birthIsPrimary = Boolean(birth && (!origIsDeath || !death));
            const deathIsPrimary = Boolean(death && !birthIsPrimary);

            if (birth) {
                items.push(
                    makeViewItem({
                        day: birth.day,
                        month: birth.month,
                        year: birth.year,
                        occasionType: "birth",
                        isPrimary: birthIsPrimary,
                        priority: 1,
                        occasionText: birthIsPrimary && origOccasion ? origOccasion : buildAutoBirthText(entry, birth),
                    }),
                );
            }

            const sameDayAsBirth = Boolean(birth && death && birth.day === death.day && birth.month === death.month);
            if (death && !sameDayAsBirth) {
                items.push(
                    makeViewItem({
                        day: death.day,
                        month: death.month,
                        year: death.year,
                        occasionType: "death",
                        isPrimary: deathIsPrimary,
                        priority: deathIsPrimary ? 2 : 3,
                        occasionText: deathIsPrimary && origOccasion ? origOccasion : buildAutoDeathText(entry, death),
                    }),
                );
            }
            return items;
        }

        // 3. Dự phòng cho bản ghi cũ chưa có trường ngay_sinh / ngay_mat
        if (hasBirthField && hasDeathField) return [];
        let fallbackDm = null;
        for (const raw of [entry.ngay_hien_thi, entry.ngay_duong, entry.date]) {
            fallbackDm = parseDateField(raw);
            if (fallbackDm) break;
        }
        if (!fallbackDm) fallbackDm = extractDateFromOccasion(origOccasion, srcM);
        if (!fallbackDm) {
            const slugMatch = String(rawSlug).match(/-(\d{2})-(\d{2})-(\d{4})/);
            if (slugMatch) fallbackDm = { day: Number(slugMatch[1]), month: Number(slugMatch[2]), year: slugMatch[3] };
        }
        if (!fallbackDm) return [];

        const occType = origIsDeath ? "death" : "birth";
        return [
            makeViewItem({
                day: fallbackDm.day,
                month: fallbackDm.month,
                year: fallbackDm.year,
                occasionType: occType,
                isPrimary: true,
                priority: occType === "death" ? 2 : 1,
                occasionText:
                    origOccasion ||
                    (occType === "death"
                        ? buildAutoDeathText(entry, fallbackDm)
                        : buildAutoBirthText(entry, fallbackDm)),
            }),
        ];
    };

    const sortViewItems = (list) =>
        [...list].sort((a, b) => {
            if (a.viewDay !== b.viewDay) return a.viewDay - b.viewDay;
            if (a.priority !== b.priority) return a.priority - b.priority;
            if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
            return String(a.ten || "").localeCompare(String(b.ten || ""), "vi");
        });

    const fetchRawMonth = async (monthNum) => {
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        if (monthRawCache.has(m)) return monthRawCache.get(m);
        if (monthInFlight.has(m)) return monthInFlight.get(m);

        const task = (async () => {
            const paddedPath = `./api/thang-${pad(m)}.json`;
            const candidatePaths = m < 10 ? [paddedPath, `./api/thang-${m}.json`] : [paddedPath];

            for (const path of candidatePaths) {
                try {
                    const res = await fetch(path);
                    if (res.ok) {
                        const data = await res.json();
                        const rawList = Array.isArray(data) ? data : data?.data || data?.events || [];
                        const normalized = rawList
                            .filter((it) => it && typeof it === "object")
                            .map((it) => ({ ...it, _sourceMonth: m }));
                        monthRawCache.set(m, normalized);
                        monthInFlight.delete(m);
                        return normalized;
                    }
                } catch (err) {
                    // Thử đường dẫn tiếp theo
                }
            }

            monthRawCache.set(m, []);
            monthInFlight.delete(m);
            return [];
        })();

        monthInFlight.set(m, task);
        return task;
    };

    const fetchWorldEvents = async () => {
        if (worldEventsPromise) return worldEventsPromise;
        worldEventsPromise = (async () => {
            try {
                const res = await fetch("./api/world-events.json");
                if (!res.ok) return [];
                const data = await res.json();
                const rawList = Array.isArray(data) ? data : data?.data || data?.events || [];
                return rawList
                    .filter((item) => item && typeof item === "object")
                    .map((item) => {
                        const m = Number(item.month) || parseDateField(item.ngay_hien_thi)?.month || 1;
                        return {
                            ...item,
                            is_international: true,
                            category_id: item.category_id || "world-events",
                            _sourceMonth: m,
                        };
                    });
            } catch (err) {
                return [];
            }
        })();
        return worldEventsPromise;
    };

    // Cách A: Nạp ngầm 11 tháng còn lại vào cache RAM rồi báo các trang cập nhật không gây giật
    const hydrateAllMonthsInBackground = () => {
        if (allMonthsPromise) return allMonthsPromise;
        allMonthsPromise = Promise.all(Array.from({ length: 12 }, (_, idx) => fetchRawMonth(idx + 1))).then(() => {
            allMonthsDone = true;
            hydratedListeners.forEach((cb) => {
                try {
                    cb();
                } catch (err) {
                    // Bỏ qua lỗi từ listener riêng lẻ
                }
            });
        });
        return allMonthsPromise;
    };

    const onAllMonthsHydrated = (callback) => {
        if (typeof callback !== "function") return () => {};
        hydratedListeners.add(callback);
        if (allMonthsDone) {
            Promise.resolve().then(() => callback());
        }
        return () => hydratedListeners.delete(callback);
    };

    // Lấy toàn bộ sự kiện hiển thị trong 1 tháng (từ tháng hiện tại + các tháng đã vào cache + thế giới)
    const getMonthItems = async (monthNum, { extraSourceMonths = [] } = {}) => {
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        const monthsToAwait = new Set([m]);
        extraSourceMonths.forEach((sm) => {
            const num = Number(sm);
            if (num >= 1 && num <= 12) monthsToAwait.add(num);
        });

        const [, worldAll] = await Promise.all([
            Promise.all([...monthsToAwait].map((mo) => fetchRawMonth(mo))),
            fetchWorldEvents(),
        ]);

        // Bắt đầu tải ngầm các tháng còn lại (không chặn render lần đầu)
        if (!allMonthsPromise) {
            setTimeout(() => {
                hydrateAllMonthsInBackground();
            }, 60);
        }

        const collected = [];
        const seenKeys = new Set();

        const pushIfMonthMatches = (rawEntry, srcM) => {
            const expanded = expandEntryToViewItems(rawEntry, srcM);
            expanded.forEach((viewItem) => {
                if (viewItem.viewMonth !== m) return;
                if (seenKeys.has(viewItem.itemKey)) return;
                seenKeys.add(viewItem.itemKey);
                collected.push(viewItem);
            });
        };

        monthRawCache.forEach((list, srcM) => {
            list.forEach((entry) => pushIfMonthMatches(entry, srcM));
        });

        worldAll.forEach((entry) => pushIfMonthMatches(entry, entry._sourceMonth || m));

        return sortViewItems(collected);
    };

    // Lấy danh sách sự kiện của đúng 1 ngày (đã tách VN / Quốc tế và xếp ưu tiên 3 bậc)
    const getDayEvents = async (solarDay, monthNum) => {
        const d = Number(solarDay) || 1;
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        const monthItems = await getMonthItems(m);
        const dayItems = monthItems.filter((item) => item.viewDay === d);

        const intlEvents = dayItems.filter((item) => isInternationalEntry(item));
        const vnEvents = dayItems.filter((item) => !isInternationalEntry(item));

        return { all: dayItems, vn: vnEvents, intl: intlEvents };
    };

    const buildDetailUrl = (item, fallbackMonth, fallbackDay = null) => {
        if (!item) return "./detail.html";
        const rawSlug = item.image_slug || item.slug || "";
        const cleanFolder = extractFolderFromSlug(rawSlug);
        const typeFolder = resolveMediaType(item);
        const viewMonth = Number(item.viewMonth) || Number(fallbackMonth) || 1;
        const viewDay = Number(item.viewDay) || Number(fallbackDay) || 0;
        const coverMonth = Number(item.coverMonth || item._sourceMonth) || viewMonth;

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanFolder,
            slug: rawSlug,
            month: pad(viewMonth),
        });
        if (viewDay >= 1 && viewDay <= 31) params.set("day", pad(viewDay));
        if (item.occasionType) params.set("occasion", item.occasionType);
        if (coverMonth !== viewMonth) params.set("srcMonth", pad(coverMonth));

        return `./detail.html?${params.toString()}`;
    };

    // Ưu tiên ảnh bìa .webp làm chính, dự phòng sang .jpg (dùng coverMonth gốc để ảnh chéo tháng không 404)
    const buildCoverCandidates = (coverMonth, imageSlug) => {
        if (!imageSlug) return [];
        const rawFile = String(imageSlug).split("/").pop().trim();
        if (!rawFile) return [];

        const extMatch = rawFile.match(/\.(webp|jpg|jpeg|png)$/i);
        const explicitExt = extMatch ? extMatch[1].toLowerCase() : "";
        const cleanSlug = rawFile.replace(/\.(webp|jpg|jpeg|png)$/i, "");
        if (!cleanSlug) return [];

        const folder = `thang-${pad(Number(coverMonth) || 1)}`;
        const exts = explicitExt ? [explicitExt, ...["webp", "jpg"].filter((e) => e !== explicitExt)] : ["webp", "jpg"];

        return exts.map((ext) => `./assets/images/calendar-covers/${folder}/${cleanSlug}.${ext}`);
    };

    window.HistoryEngine = {
        extractCleanSlug,
        extractFolderFromSlug,
        isInternationalEntry,
        resolveMediaType,
        fetchRawMonth,
        fetchWorldEvents,
        getMonthItems,
        getDayEvents,
        buildDetailUrl,
        buildCoverCandidates,
        hydrateAllMonthsInBackground,
        onAllMonthsHydrated,
        isAllMonthsHydrated: () => allMonthsDone,
    };
})();
