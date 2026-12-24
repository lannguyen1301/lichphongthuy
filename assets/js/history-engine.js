// assets/js/history-engine.js
// Bộ điều phối dữ liệu Lịch sử Việt Nam & Quốc tế (Thuần Schema v2)
// - Nguồn dữ liệu: api/tags.json + api/figures.json + api/events/month-01..12.json + api/world-events.json
// - Tự bung đầy đủ mốc nhân vật: birth, pinned_date, milestones (có bìa riêng) và death chéo tháng
(() => {
    const pad = (n) => String(n ?? 0).padStart(2, "0");

    const V2_EVENT_MONTHS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

    const eventMonthCache = new Map();
    const eventMonthInFlight = new Map();

    let tagsPromise = null;
    let tagsMap = new Map();
    let figuresPromise = null;
    let figuresCache = [];
    let figuresById = new Map();
    let worldEventsPromise = null;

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

    const parseCoverInfo = (coverPath, fallbackMonth = 1) => {
        const cleanPath = String(coverPath || "")
            .trim()
            .replace(/^\.?\/?assets\/images\//i, "")
            .replace(/^\/+/, "");
        const slug = extractCleanSlug(cleanPath);
        const monthMatch = cleanPath.match(/(?:thang|month)-(\d{1,2})/i);
        const coverMonth = monthMatch ? Number(monthMatch[1]) : Number(fallbackMonth) || 1;
        return { coverPath: cleanPath, slug, coverMonth };
    };

    const parseDetailFolder = (detailFolder, fallbackType = "figures", fallbackSlug = "") => {
        const clean = String(detailFolder || "")
            .trim()
            .replace(/^\.?\/?assets\/images\//i, "")
            .replace(/^\/+|\/+$/g, "");
        if (clean.includes("/")) {
            const parts = clean.split("/");
            return { typeFolder: parts[0] || fallbackType, cleanFolder: parts.slice(1).join("/") || fallbackSlug };
        }
        return { typeFolder: fallbackType, cleanFolder: clean || extractFolderFromSlug(fallbackSlug) };
    };

    const isInternationalEntry = (entry) => {
        if (!entry) return false;
        if (entry._fromWorldEventsFile || entry.scope === "world") return true;
        const cat = String(entry.pham_vi || entry.category_id || "").toLowerCase();
        return (
            Boolean(entry.is_international) ||
            cat.includes("world-event") ||
            cat.includes("quoc-te") ||
            cat.includes("international")
        );
    };

    const resolveMediaType = (entry, fallbackType = "figures") => {
        if (entry?.media?.detail_folder) {
            const { typeFolder } = parseDetailFolder(entry.media.detail_folder, fallbackType);
            if (["figures", "events", "world-events"].includes(typeFolder)) return typeFolder;
        }
        if (entry?.type === "figure") return "figures";
        if (entry?.type === "event") return "events";
        if (entry?.type === "world_event") return "world-events";
        if (entry && isInternationalEntry(entry)) return "world-events";
        if (["figures", "events", "world-events"].includes(fallbackType)) return fallbackType;
        return "figures";
    };

    const formatFullDMY = (dm) => {
        if (!dm) return "";
        return `${pad(dm.day)}/${pad(dm.month)}${dm.year ? `/${dm.year}` : ""}`;
    };

    const buildAutoDeathText = (entry, dm) => {
        const custom = String(entry?.occasions?.death_text || "").trim();
        if (custom) return custom;
        const name = String(entry?.name || "danh nhân lịch sử").trim();
        const dateStr = formatFullDMY(dm);
        return dateStr ? `Tưởng nhớ ngày mất của ${name} (${dateStr}).` : `Tưởng nhớ ngày mất của ${name}.`;
    };

    const buildAutoBirthText = (entry, dm) => {
        const custom = String(entry?.occasions?.birth_text || "").trim();
        if (custom) return custom;
        const name = String(entry?.name || "danh nhân lịch sử").trim();
        const dateStr = formatFullDMY(dm);
        return dateStr ? `Kỷ niệm ngày sinh của ${name} (${dateStr}).` : `Kỷ niệm ngày sinh của ${name}.`;
    };

    const getTagLabel = (tagId, lang = "vi") => {
        const tag = tagsMap.get(tagId);
        if (!tag) return String(tagId || "");
        return tag.label?.[lang] || tag.label?.vi || tag.id;
    };

    const formatTagsToFieldText = (tagIds = [], lang = "vi") => {
        if (!Array.isArray(tagIds) || !tagIds.length) return "";
        return tagIds.map((id) => getTagLabel(id, lang)).join(" - ");
    };

    // ==================== 1. NẠP DỮ LIỆU SCHEMA V2 ====================
    const fetchTags = async () => {
        if (tagsPromise) return tagsPromise;
        tagsPromise = (async () => {
            try {
                const res = await fetch("./api/tags.json");
                if (!res.ok) return tagsMap;
                const list = await res.json();
                if (Array.isArray(list)) {
                    tagsMap = new Map(list.filter((t) => t?.id).map((t) => [t.id, t]));
                }
            } catch (err) {
                console.warn("[HistoryEngine] Không thể nạp ./api/tags.json:", err?.message || err);
            }
            return tagsMap;
        })();
        return tagsPromise;
    };

    const fetchFigures = async () => {
        if (figuresPromise) return figuresPromise;
        figuresPromise = (async () => {
            try {
                const res = await fetch("./api/figures.json");
                if (!res.ok) return [];
                const text = await res.text();
                if (!text.trim()) return [];
                const data = JSON.parse(text);
                const rawList = Array.isArray(data) ? data : data?.data || data?.figures || [];
                figuresCache = rawList.filter((it) => it && typeof it === "object");
                figuresById = new Map(figuresCache.filter((f) => f.id).map((f) => [f.id, f]));
                return figuresCache;
            } catch (err) {
                console.warn("[HistoryEngine] Lỗi nạp ./api/figures.json:", err?.message || err);
                return [];
            }
        })();
        return figuresPromise;
    };

    const fetchRawMonth = async (monthNum) => {
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        if (eventMonthCache.has(m)) return eventMonthCache.get(m);
        if (eventMonthInFlight.has(m)) return eventMonthInFlight.get(m);

        const task = (async () => {
            const path = `./api/events/month-${pad(m)}.json`;
            try {
                const res = await fetch(path);
                if (res.ok) {
                    const text = await res.text();
                    if (!text.trim()) {
                        eventMonthCache.set(m, []);
                        eventMonthInFlight.delete(m);
                        return [];
                    }
                    const data = JSON.parse(text);
                    const rawList = Array.isArray(data) ? data : data?.data || data?.events || [];
                    const normalized = rawList
                        .filter((it) => it && typeof it === "object")
                        .map((it) => ({ ...it, _sourceMonth: m, _schemaVersion: 2 }));
                    eventMonthCache.set(m, normalized);
                    eventMonthInFlight.delete(m);
                    return normalized;
                }
            } catch (err) {
                console.warn(`[HistoryEngine] Lỗi nạp "${path}":`, err?.message || err);
            }
            eventMonthCache.set(m, []);
            eventMonthInFlight.delete(m);
            return [];
        })();

        eventMonthInFlight.set(m, task);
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
                    .map((item) => ({
                        ...item,
                        is_international: true,
                        _fromWorldEventsFile: true,
                        category_id: item.category_id || "world-events",
                    }));
            } catch (err) {
                return [];
            }
        })();
        return worldEventsPromise;
    };

    // ==================== 2. MỞ RỘNG BẢN GHI SANG VIEW ITEMS ====================
    const expandV2FigureToViewItems = (entry) => {
        if (!entry || typeof entry !== "object") return [];
        const birth = entry.birth || null;
        const death = entry.death || null;
        const pinned = entry.pinned_date || null;
        const milestones = Array.isArray(entry.milestones) ? entry.milestones : [];

        const hasBirthDay = Boolean(birth && Number(birth.day) >= 1 && Number(birth.month) >= 1);
        const hasDeathDay = Boolean(death && Number(death.day) >= 1 && Number(death.month) >= 1);
        const hasPinnedDay = Boolean(pinned && Number(pinned.day) >= 1 && Number(pinned.month) >= 1);

        const baseCover = parseCoverInfo(entry.media?.cover, birth?.month || pinned?.month || death?.month || 1);
        const detailFolder = entry.media?.detail_folder || `figures/${entry.id || baseCover.slug}`;
        const linhVuc = formatTagsToFieldText(entry.tags, "vi");

        const legacyBirthDate = hasBirthDay ? `${pad(birth.day)}/${pad(birth.month)}` : "Không rõ";
        const legacyBirthYear = birth?.year ? String(birth.year) : "Không rõ";
        const legacyDeathDate =
            entry.status === "alive" ? "Không có" : hasDeathDay ? `${pad(death.day)}/${pad(death.month)}` : "Không rõ";
        const legacyDeathYear = entry.status === "alive" ? "Không có" : death?.year ? String(death.year) : "Không rõ";

        const makeItem = ({
            day,
            month,
            year = "",
            occasionType,
            isPrimary,
            priority,
            occasionText,
            coverRaw = entry.media?.cover,
            milestoneId = null,
            milestoneTitle = null,
        }) => {
            const cov = parseCoverInfo(coverRaw, month);
            const slugKey = entry.id || cov.slug || "figure";
            const dedupeSuffix = milestoneId ? `milestone-${milestoneId}` : occasionType;
            return {
                ...entry,
                _raw: entry,
                _schemaVersion: 2,
                _sourceMonth: cov.coverMonth,
                id: entry.id,
                ten: entry.name,
                mo_ta: entry.summary || "",
                quote: entry.quote || "",
                tac_gia: entry.quote_author || entry.tac_gia || entry.name || "",
                linh_vuc: linhVuc,
                category_id: "historical_figure",
                image_slug: cov.slug,
                coverPath: cov.coverPath,
                coverMonth: cov.coverMonth,
                detailFolder,
                ngay_sinh: legacyBirthDate,
                nam_sinh: legacyBirthYear,
                ngay_mat: legacyDeathDate,
                nam_mat: legacyDeathYear,
                ngay_hien_thi: `${pad(day)}/${pad(month)}`,
                hien_thi_nhan_dip: occasionText,
                historical_sources: Array.isArray(entry.sources) ? entry.sources : [],
                viewDay: Number(day),
                viewMonth: Number(month),
                viewYear: year ? String(year) : "",
                occasionType,
                milestoneId,
                milestoneTitle,
                isPrimary: Boolean(isPrimary),
                priority,
                itemKey: `${slugKey}__${dedupeSuffix}__${pad(day)}-${pad(month)}`,
            };
        };

        const items = [];

        if (hasBirthDay) {
            items.push(
                makeItem({
                    day: birth.day,
                    month: birth.month,
                    year: birth.year,
                    occasionType: "birth",
                    isPrimary: true,
                    priority: 1,
                    occasionText: buildAutoBirthText(entry, birth),
                }),
            );
        }

        if (hasPinnedDay) {
            const sameAsBirth = hasBirthDay && pinned.day === birth.day && pinned.month === birth.month;
            if (!sameAsBirth) {
                items.push(
                    makeItem({
                        day: pinned.day,
                        month: pinned.month,
                        year: birth?.year || death?.year || "",
                        occasionType: "pinned",
                        isPrimary: !hasBirthDay,
                        priority: 1,
                        occasionText:
                            entry.occasions?.pinned_text || `Tôn vinh cuộc đời và sự nghiệp của ${entry.name}.`,
                    }),
                );
            }
        }

        if (hasDeathDay) {
            const sameAsBirth = hasBirthDay && death.day === birth.day && death.month === birth.month;
            if (!sameAsBirth) {
                const deathIsPrimary = !hasBirthDay && !hasPinnedDay;
                items.push(
                    makeItem({
                        day: death.day,
                        month: death.month,
                        year: death.year,
                        occasionType: "death",
                        isPrimary: deathIsPrimary,
                        priority: deathIsPrimary ? 2 : 3,
                        occasionText: buildAutoDeathText(entry, death),
                    }),
                );
            }
        }

        milestones.forEach((ms) => {
            if (!ms || Number(ms.day) < 1 || Number(ms.month) < 1) return;
            items.push(
                makeItem({
                    day: ms.day,
                    month: ms.month,
                    year: ms.year,
                    occasionType: "milestone",
                    isPrimary: true,
                    priority: 1,
                    occasionText: ms.text || ms.title || `Mốc lịch sử của ${entry.name}.`,
                    coverRaw: ms.cover || entry.media?.cover,
                    milestoneId: ms.id || `${ms.day}-${ms.month}`,
                    milestoneTitle: ms.title || "",
                }),
            );
        });

        return items;
    };

    const expandV2EventToViewItems = (entry, fallbackMonth = 1) => {
        if (!entry || typeof entry !== "object") return [];
        const dt = entry.date;
        if (!dt || Number(dt.day) < 1 || Number(dt.month) < 1) return [];

        const cov = parseCoverInfo(entry.media?.cover, dt.month || fallbackMonth);
        const detailFolder = entry.media?.detail_folder || `events/${entry.id || cov.slug}`;
        const linhVuc = formatTagsToFieldText(entry.tags, "vi");

        return [
            {
                ...entry,
                _raw: entry,
                _schemaVersion: 2,
                _sourceMonth: cov.coverMonth,
                id: entry.id,
                ten: entry.title || entry.name || "",
                mo_ta: entry.summary || "",
                quote: entry.quote || "",
                tac_gia: entry.quote_author || entry.tac_gia || "",
                linh_vuc: linhVuc,
                category_id: "historical_event",
                image_slug: cov.slug,
                coverPath: cov.coverPath,
                coverMonth: cov.coverMonth,
                detailFolder,
                ngay_sinh: `${pad(dt.day)}/${pad(dt.month)}`,
                nam_sinh: dt.year ? String(dt.year) : "",
                ngay_mat: "Không có",
                nam_mat: "Không có",
                ngay_hien_thi: `${pad(dt.day)}/${pad(dt.month)}`,
                hien_thi_nhan_dip:
                    entry.caption || entry.title || `Sự kiện lịch sử ngày ${pad(dt.day)}/${pad(dt.month)}`,
                historical_sources: Array.isArray(entry.sources) ? entry.sources : [],
                viewDay: Number(dt.day),
                viewMonth: Number(dt.month),
                viewYear: dt.year ? String(dt.year) : "",
                occasionType: "event",
                isPrimary: true,
                priority: 1,
                itemKey: `${entry.id || cov.slug}__event__${pad(dt.day)}-${pad(dt.month)}`,
            },
        ];
    };

    const expandWorldEventToViewItem = (entry) => {
        if (!entry || typeof entry !== "object") return null;

        // Ưu tiên chuẩn Schema v2 (đồng bộ hoàn toàn với figures.json & events/month-XX.json)
        if (entry.date && typeof entry.date === "object") {
            const dt = entry.date;
            const day = Number(dt.day) || 0;
            const month = Number(dt.month) || 0;
            if (day < 1 || day > 31 || month < 1 || month > 12) return null;

            const cov = parseCoverInfo(entry.media?.cover, month);
            const detailFolder = entry.media?.detail_folder || `world-events/${entry.id || cov.slug}`;
            const linhVuc = formatTagsToFieldText(entry.tags, "vi");

            return {
                ...entry,
                _raw: entry,
                _schemaVersion: 2,
                _fromWorldEventsFile: true,
                _sourceMonth: cov.coverMonth,
                is_international: true,
                scope: entry.scope || "world",
                type: entry.type || "world_event",
                id: entry.id,
                ten: entry.title || entry.name || "",
                mo_ta: entry.summary || "",
                quote: entry.quote || "",
                tac_gia: entry.quote_author || entry.tac_gia || "",
                linh_vuc: linhVuc,
                category_id: "world-events",
                image_slug: cov.slug,
                coverPath: cov.coverPath,
                coverMonth: cov.coverMonth,
                detailFolder,
                ngay_sinh: `${pad(day)}/${pad(month)}`,
                nam_sinh: dt.year ? String(dt.year) : "",
                ngay_mat: "Không có",
                nam_mat: "Không có",
                ngay_hien_thi: `${pad(day)}/${pad(month)}`,
                hien_thi_nhan_dip:
                    entry.caption || entry.title || `Sự kiện quốc tế ngày ${pad(day)}/${pad(month)}`,
                historical_sources: Array.isArray(entry.sources) ? entry.sources : [],
                viewDay: day,
                viewMonth: month,
                viewYear: dt.year ? String(dt.year) : "",
                occasionType: "event",
                isPrimary: true,
                priority: 1,
                itemKey: `${entry.id || cov.slug || "world"}__event__${pad(day)}-${pad(month)}`,
            };
        }

        // Fallback an toàn cho bản ghi v1 nếu còn sót
        let day = Number(entry.day) || 0;
        let month = Number(entry.month) || 0;
        let year = String(entry.nam || entry.year || "").trim();

        if (!day || !month) {
            const rawDate = String(entry.ngay_hien_thi || entry.ngay_duong || entry.date || "");
            const m = rawDate.match(/(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?/);
            if (m) {
                day = Number(m[1]);
                month = Number(m[2]);
                if (m[3]) year = m[3];
            }
        }
        if (day < 1 || day > 31 || month < 1 || month > 12) return null;

        const cleanSlug = extractCleanSlug(entry.image_slug || entry.slug || "");
        return {
            ...entry,
            _raw: entry,
            _schemaVersion: 1,
            _fromWorldEventsFile: true,
            _sourceMonth: month,
            is_international: true,
            coverMonth: month,
            coverPath: cleanSlug ? `calendar-covers/thang-${pad(month)}/${cleanSlug}` : "",
            detailFolder: `world-events/${extractFolderFromSlug(cleanSlug) || entry.id || "world"}`,
            viewDay: day,
            viewMonth: month,
            viewYear: year,
            occasionType: "event",
            isPrimary: true,
            priority: 1,
            hien_thi_nhan_dip: entry.hien_thi_nhan_dip || entry.ten || `Sự kiện quốc tế ngày ${pad(day)}/${pad(month)}`,
            itemKey: `${cleanSlug || entry.id || "world"}__event__${pad(day)}-${pad(month)}`,
        };
    };

    const sortViewItems = (list) =>
        [...list].sort((a, b) => {
            if (a.viewDay !== b.viewDay) return a.viewDay - b.viewDay;
            if (a.priority !== b.priority) return a.priority - b.priority;
            if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
            return String(a.ten || "").localeCompare(String(b.ten || ""), "vi");
        });

    // ==================== 3. TRUY VẤN THÁNG, NGÀY & QUAN HỆ N-N ====================
    const getMonthItems = async (monthNum) => {
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        const [, figs, events, worldAll] = await Promise.all([
            fetchTags(),
            fetchFigures(),
            fetchRawMonth(m),
            fetchWorldEvents(),
        ]);

        const collected = [];
        const seenKeys = new Set();

        const pushViewItem = (viewItem) => {
            if (!viewItem || viewItem.viewMonth !== m) return;
            if (seenKeys.has(viewItem.itemKey)) return;
            seenKeys.add(viewItem.itemKey);
            collected.push(viewItem);
        };

        figs.forEach((fig) => expandV2FigureToViewItems(fig).forEach(pushViewItem));
        events.forEach((ev) => expandV2EventToViewItems(ev, m).forEach(pushViewItem));
        worldAll.forEach((entry) => pushViewItem(expandWorldEventToViewItem(entry)));

        return sortViewItems(collected);
    };

    const getDayEvents = async (solarDay, monthNum) => {
        const d = Number(solarDay) || 1;
        const m = Math.min(12, Math.max(1, Number(monthNum) || 1));
        const monthItems = await getMonthItems(m);
        const dayItems = monthItems.filter((item) => item.viewDay === d);

        return {
            all: dayItems,
            vn: dayItems.filter((item) => !isInternationalEntry(item)),
            intl: dayItems.filter((item) => isInternationalEntry(item)),
        };
    };

    const getFigureById = async (id) => {
        await Promise.all([fetchTags(), fetchFigures()]);
        return figuresById.get(id) || null;
    };

    const getRelatedFigures = async (eventItem) => {
        const ids = Array.isArray(eventItem?.figure_ids) ? eventItem.figure_ids : [];
        if (!ids.length) return [];
        await Promise.all([fetchTags(), fetchFigures()]);
        return ids.map((id) => figuresById.get(id)).filter(Boolean);
    };

    const getRelatedEventsForFigure = async (figureId) => {
        if (!figureId) return [];
        const [, worldAll] = await Promise.all([
            Promise.all([...V2_EVENT_MONTHS].map((m) => fetchRawMonth(m))),
            fetchWorldEvents(),
        ]);
        const matched = [];
        const seenIds = new Set();
        const collect = (ev) => {
            if (!ev || !Array.isArray(ev.figure_ids) || !ev.figure_ids.includes(figureId)) return;
            if (ev.id && seenIds.has(ev.id)) return;
            if (ev.id) seenIds.add(ev.id);
            matched.push(ev);
        };
        eventMonthCache.forEach((list) => list.forEach(collect));
        worldAll.forEach(collect);
        return matched;
    };

    const getRecordById = async (id, preferredMonth = null) => {
        if (!id) return null;
        const [, , worldAll] = await Promise.all([fetchTags(), fetchFigures(), fetchWorldEvents()]);
        if (figuresById.has(id)) return figuresById.get(id);

        const worldMatch = worldAll.find((ev) => ev.id === id);
        if (worldMatch) return worldMatch;

        const monthsToCheck =
            preferredMonth && V2_EVENT_MONTHS.has(Number(preferredMonth))
                ? [Number(preferredMonth), ...[...V2_EVENT_MONTHS].filter((m) => m !== Number(preferredMonth))]
                : [...V2_EVENT_MONTHS];

        for (const m of monthsToCheck) {
            const list = (await fetchRawMonth(m)) || [];
            const found = list.find((ev) => ev.id === id);
            if (found) return found;
        }
        return null;
    };

    // ==================== 4. URL CHI TIẾT & ỨNG VIÊN ẢNH ====================
    const buildDetailUrl = (item, fallbackMonth, fallbackDay = null) => {
        if (!item) return "./detail.html";
        const rawSlug = item.image_slug || item.slug || "";
        const viewMonth = Number(item.viewMonth) || Number(fallbackMonth) || 1;
        const viewDay = Number(item.viewDay) || Number(fallbackDay) || 0;
        const coverMonth = Number(item.coverMonth || item._sourceMonth) || viewMonth;

        const { typeFolder, cleanFolder } = item.detailFolder
            ? parseDetailFolder(item.detailFolder, resolveMediaType(item), rawSlug)
            : { typeFolder: resolveMediaType(item), cleanFolder: extractFolderFromSlug(rawSlug) };

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanFolder,
            slug: rawSlug,
            month: pad(viewMonth),
        });
        if (item._schemaVersion === 2 && item.id) params.set("id", item.id);
        if (viewDay >= 1 && viewDay <= 31) params.set("day", pad(viewDay));
        if (item.occasionType) params.set("occasion", item.occasionType);
        if (item.milestoneId) params.set("milestone", item.milestoneId);
        if (coverMonth !== viewMonth) params.set("srcMonth", pad(coverMonth));

        return `./detail.html?${params.toString()}`;
    };

    const buildMediaCandidates = (relativePath) => {
        const cleanRaw = String(relativePath || "")
            .trim()
            .replace(/^\.?\/?assets\/images\//i, "")
            .replace(/^\/+/, "");
        if (!cleanRaw) return [];

        const extMatch = cleanRaw.match(/\.(webp|jpg|jpeg|png)$/i);
        const explicitExt = extMatch ? extMatch[1].toLowerCase() : "";
        const basePath = cleanRaw.replace(/\.(webp|jpg|jpeg|png)$/i, "");
        if (!basePath) return [];

        const exts = explicitExt
            ? [explicitExt, ...["webp", "jpg", "png"].filter((e) => e !== explicitExt)]
            : ["webp", "jpg", "png"];

        return exts.map((ext) => `./assets/images/${basePath}.${ext}`);
    };

    const buildCoverCandidates = (coverMonthOrItem, imageSlug) => {
        if (coverMonthOrItem && typeof coverMonthOrItem === "object") {
            const path = coverMonthOrItem.coverPath || coverMonthOrItem.media?.cover;
            if (path) return buildMediaCandidates(path);
            return buildCoverCandidates(coverMonthOrItem.coverMonth, coverMonthOrItem.image_slug);
        }

        if (!imageSlug) return [];
        const raw = String(imageSlug).trim();
        if (raw.includes("calendar-covers/") || raw.includes("figures/") || raw.includes("events/") || raw.includes("world-events/")) {
            return buildMediaCandidates(raw);
        }

        const cleanFile = raw.split("/").pop().trim();
        if (!cleanFile) return [];
        const folder = `calendar-covers/thang-${pad(Number(coverMonthOrItem) || 1)}`;
        return buildMediaCandidates(`${folder}/${cleanFile}`);
    };

    window.HistoryEngine = {
        V2_EVENT_MONTHS,
        extractCleanSlug,
        extractFolderFromSlug,
        isInternationalEntry,
        resolveMediaType,
        fetchTags,
        getTagLabel,
        fetchFigures,
        getFigureById,
        getRelatedFigures,
        getRelatedEventsForFigure,
        getRecordById,
        fetchRawMonth,
        fetchWorldEvents,
        getMonthItems,
        getDayEvents,
        buildDetailUrl,
        buildMediaCandidates,
        buildCoverCandidates,
        // Giữ tương thích ngược nhẹ (không còn cần tải ngầm 11 tháng v1 nữa)
        hydrateAllMonthsInBackground: () => Promise.all([fetchTags(), fetchFigures()]),
        onAllMonthsHydrated: () => () => {},
        isAllMonthsHydrated: () => true,
    };
})();
