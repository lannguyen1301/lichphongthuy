// assets/js/utilities/util-explore.js
// Mục 5 (Bento 7 thẻ/trang + 2 thẻ nổi bật span 2 + .bento-picker Tháng hiện tại + thông báo trống Quốc tế),
// Mục 9 (Count-up 4 chỉ số %, 100% icon .util-ico không emoji, gom đủ 4 chu kỳ),
// Mục 10 (44 mục: 30 Nạp Âm chuẩn màu Ngũ Hành + Lục Diệu/Bát Quái theo theme + micro-animation)
(() => {
    const Hub = window.UtilHub;
    if (!Hub) return;

    const {
        DEFAULT_COVER_IMG,
        pad,
        escapeHtml,
        setText,
        toSlug,
        buildBentoTooltipHtml,
        openUtilModal,
        createBentoDatePicker,
        switchCategoryAndSub,
    } = Hub;

    const REDUCE_MOTION = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const SOLAR_MONTH_META = [
        "Đông • Sửu",
        "Xuân • Dần",
        "Xuân • Mão",
        "Xuân • Thìn",
        "Hạ • Tỵ",
        "Hạ • Ngọ",
        "Hạ • Mùi",
        "Thu • Thân",
        "Thu • Dậu",
        "Thu • Tuất",
        "Đông • Hợi",
        "Đông • Tý",
    ];

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const getTooltipEdgeClass = (idx, cols = 3) => {
        const col = idx % cols;
        if (col === 0) return " has-bento-tooltip--left";
        if (col === cols - 1) return " has-bento-tooltip--right";
        return "";
    };

    const ico = (name, size = "sm", extraCls = "") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}${extraCls ? ` ${extraCls}` : ""}" aria-hidden="true"></i>`;

    const checkImageExists = (url) =>
        new Promise((resolve) => {
            if (!url) return resolve(false);
            const img = new Image();
            let done = false;
            const finish = (ok) => {
                if (done) return;
                done = true;
                resolve(ok);
            };
            const timer = setTimeout(() => finish(false), 1800);
            img.onload = () => {
                clearTimeout(timer);
                finish(true);
            };
            img.onerror = () => {
                clearTimeout(timer);
                finish(false);
            };
            img.src = url;
        });

    const filterValidSlides = async (urls, fallbackUrl) => {
        const unique = [...new Set(urls.filter(Boolean))];
        const checks = await Promise.all(unique.map((u) => checkImageExists(u)));
        const valid = unique.filter((_, i) => checks[i]);
        return valid.length ? valid : [fallbackUrl];
    };

    // ==================== MỤC 5: NGÀY NÀY NĂM XƯA (BENTO 7 THẺ/TRANG) ====================
    let hiMonth = new Date().getMonth() + 1;
    let hiScope = "all";
    let hiPage = 1;
    const HI_PAGE_SIZE = 7;
    const hiCache = new Map();
    let currentHiFilteredList = [];

    // Phân bổ Bento kín hàng trên lưới 3 cột (không hở ô trống)
    const isFeaturedHistoryCard = (idx, len) => {
        if (len === 7) return idx === 0 || idx === 6; // [2+1] / [1+1+1] / [1+2]
        if (len === 5 || len === 2) return idx === 0; // [2+1] / [1+1+1] hoặc [2+1]
        if (len === 4) return idx === 0 || idx === 3; // [2+1] / [1+2]
        return false;
    };

    // Nhận diện sự kiện trọng đại / mốc lịch sử lớn để ưu tiên hiển thị thẻ Bento rộng 2 cột
    const isMajorHistoricalEvent = (item) => {
        if (!item) return false;
        if (item.is_featured || item.noi_bat) return true;
        const cat = String(item.category_id || item.loai || "").toLowerCase();
        if (cat.includes("event") || cat.includes("su-kien")) return true;
        const occ = normalizeSearch(`${item.ten || ""} ${item.hien_thi_nhan_dip || ""}`);
        return /(su kien|khoi nghia|chien thang|hiep dinh|hiep uoc|thanh lap|cach mang|doc lap|quoc khanh|dai hoi)/.test(
            occ,
        );
    };

    const getFeaturedSlots = (len) => {
        if (len === 7) return [0, 6]; // [2+1] / [1+1+1] / [1+2] = kín 9 ô
        if (len === 4) return [0, 3]; // [2+1] / [1+2] = kín 6 ô
        if (len === 5 || len === 2) return [0];
        return [];
    };

    const arrangeHistoryBentoPage = (itemsWithIdx) => {
        const len = itemsWithIdx.length;
        const slots = getFeaturedSlots(len);
        if (!slots.length) return itemsWithIdx.map((entry) => ({ ...entry, isFeatured: false }));

        const featuredPool = itemsWithIdx.filter((e) => isMajorHistoricalEvent(e.item));
        const chosen = featuredPool.slice(0, slots.length);
        // Nếu trang hiện tại ít sự kiện hơn số ô nổi bật, lấp đủ bằng thẻ đầu/cuối để không hở lưới
        for (const candidate of itemsWithIdx) {
            if (chosen.length >= slots.length) break;
            if (!chosen.includes(candidate)) chosen.push(candidate);
        }

        const rest = itemsWithIdx.filter((e) => !chosen.includes(e));
        const out = new Array(len);
        slots.forEach((slotIdx, i) => {
            out[slotIdx] = { ...chosen[i], isFeatured: true };
        });
        let r = 0;
        for (let i = 0; i < len; i++) {
            if (!out[i]) out[i] = { ...rest[r++], isFeatured: false };
        }
        return out;
    };

    const renderHistoryMonthPicker = () => {
        setText("hi-month-text", `Tháng ${pad(hiMonth)}`);
        const list = document.getElementById("hi-month-list");
        if (!list) return;

        if (typeof window.BentoPicker?.renderMonthsHtml === "function") {
            list.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: hiMonth,
                metaList: SOLAR_MONTH_META,
                dataAttr: "data-hi-month",
            });
        } else {
            let html = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === hiMonth;
                html += `<li><button type="button" role="option" aria-selected="${isSel}" class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}" data-hi-month="${m}"><span>Tháng ${pad(m)}</span><small>${SOLAR_MONTH_META[m - 1]}</small></button></li>`;
            }
            list.innerHTML = html;
        }

        const dd = document.getElementById("hi-month-dropdown");
        if (dd) window.BentoPicker?.bind(dd.parentElement || document);
    };

    const fetchAndRenderHistory = async () => {
        const grid = document.getElementById("hi-events-grid");
        const pagEl = document.getElementById("hi-pagination");
        if (!grid) return;

        if (!hiCache.has(hiMonth)) {
            let loaded = [];
            for (const path of [`./api/thang-${hiMonth}.json`, `./api/thang-${pad(hiMonth)}.json`]) {
                try {
                    const res = await fetch(path);
                    if (res.ok) {
                        const data = await res.json();
                        loaded = Array.isArray(data) ? data : data?.data || data?.events || [];
                        break;
                    }
                } catch (e) {
                    // Fallback sang path kế tiếp
                }
            }
            hiCache.set(hiMonth, loaded);
        }

        const rawItems = hiCache.get(hiMonth) || [];
        currentHiFilteredList = rawItems.filter((item) => {
            const scopeStr = String(item.pham_vi || item.scope || item.category_id || "").toLowerCase();
            const isIntl = Boolean(item.is_international) || scopeStr.includes("quoc-te") || scopeStr.includes("intl");
            if (hiScope === "vn") return !isIntl;
            if (hiScope === "intl") return isIntl;
            return true;
        });

        const totalPages = Math.max(1, Math.ceil(currentHiFilteredList.length / HI_PAGE_SIZE));
        if (hiPage > totalPages) hiPage = 1;

        const baseOffset = (hiPage - 1) * HI_PAGE_SIZE;
        const pageSlice = currentHiFilteredList
            .slice(baseOffset, baseOffset + HI_PAGE_SIZE)
            .map((item, idx) => ({ item, globalIdx: baseOffset + idx }));

        if (!pageSlice.length) {
            const scopeText =
                hiScope === "intl"
                    ? `Chưa có tư liệu sự kiện Quốc tế cho Tháng ${pad(hiMonth)} — kho dữ liệu đang được tiếp tục cập nhật.`
                    : `Chưa có tư liệu lịch sử phù hợp cho Tháng ${pad(hiMonth)}.`;
            grid.innerHTML = `
                <div class="util-fs-empty">
                    <p>${escapeHtml(scopeText)}</p>
                    ${
                        hiScope !== "all"
                            ? `<button type="button" class="btn util-btn util-btn--outline util-btn--sm" id="hi-reset-scope-btn">Xem tất cả tư liệu Tháng ${pad(hiMonth)}</button>`
                            : ""
                    }
                </div>
            `;
            if (pagEl) {
                pagEl.innerHTML = "";
                pagEl.hidden = true;
            }
            return;
        }

        const arranged = arrangeHistoryBentoPage(pageSlice);
        let colCursor = 0;

        grid.innerHTML = arranged
            .map(({ item, globalIdx, isFeatured }) => {
                const span = isFeatured ? 2 : 1;
                if (colCursor + span > 3) colCursor = 0;
                const edgeCls =
                    colCursor === 0
                        ? " has-bento-tooltip--left"
                        : colCursor + span >= 3
                          ? " has-bento-tooltip--right"
                          : "";
                colCursor = (colCursor + span) % 3;

                const rawSlug = String(item.image_slug || item.slug || "").trim();
                const cleanSlug = rawSlug
                    .split("/")
                    .pop()
                    .replace(/\.(jpg|jpeg|png|webp)$/i, "");
                const coverUrl = cleanSlug
                    ? `./assets/images/calendar-covers/thang-${hiMonth}/${cleanSlug}.jpg`
                    : DEFAULT_COVER_IMG;
                const scopeStr = String(item.pham_vi || item.scope || "").toLowerCase();
                const isIntl = Boolean(item.is_international) || scopeStr.includes("quoc-te");
                const name = item.ten || "Nhân vật & Sự kiện lịch sử";
                const dateDisplay = item.ngay_hien_thi || `Tháng ${pad(hiMonth)}`;
                const occasion = item.hien_thi_nhan_dip || `Kỷ niệm lịch sử tháng ${hiMonth}`;
                const quote = item.danh_ngon || item.quote || occasion;

                return `
                    <article
                        class="util-history-card ${isFeatured ? "util-history-card--featured" : ""} has-bento-tooltip${edgeCls}"
                        data-hi-idx="${globalIdx}"
                        role="button"
                        tabindex="0"
                        aria-label="${escapeHtml(name)}, ${escapeHtml(dateDisplay)}"
                    >
                        <div class="util-history-card__media" aria-hidden="true">
                            <img src="${escapeHtml(coverUrl)}" alt="" onerror="this.src='${DEFAULT_COVER_IMG}'" loading="lazy" decoding="async" />
                        </div>
                        <div class="util-history-card__top">
                            <span class="util-history-card__date-pill">
                                ${isFeatured ? ico("sparkle", "sm") : ""}
                                <span>${escapeHtml(dateDisplay)}</span>
                            </span>
                            <span class="util-history-card__scope-pill">${isIntl ? "Sự kiện Quốc tế" : "Lịch sử Việt Nam"}</span>
                        </div>
                        <div class="util-history-card__body">
                            <strong class="util-history-card__title">${escapeHtml(name)}</strong>
                            <p class="util-history-card__sub">${escapeHtml(occasion)}</p>
                        </div>
                        ${buildBentoTooltipHtml(
                            `${escapeHtml(name)} (${escapeHtml(dateDisplay)})`,
                            escapeHtml(`${occasion}. “${quote}”`),
                            "Bấm để mở Hồ sơ & Ảnh tư liệu",
                        )}
                    </article>
                `;
            })
            .join("");

        if (pagEl) {
            if (totalPages <= 1) {
                pagEl.innerHTML = "";
                pagEl.hidden = true;
            } else {
                pagEl.hidden = false;
                let pagHtml = "";
                for (let p = 1; p <= totalPages; p++) {
                    pagHtml += `<button type="button" class="util-pagination__btn ${p === hiPage ? "is-active" : ""}" data-hi-page="${p}" ${p === hiPage ? 'aria-current="page"' : ""}>${p}</button>`;
                }
                pagEl.innerHTML = pagHtml;
            }
        }
    };

    // ==================== MỤC 9: NHỊP SINH HỌC (COUNT-UP + 100% ICON SVG) ====================
    let bioBirthPicker = null;
    let bioDayOffset = 0;
    const BIO_MIN_OFFSET = 0;
    const BIO_MAX_OFFSET = 30;
    const BIO_SPAN = BIO_MAX_OFFSET - BIO_MIN_OFFSET;
    const prevBioPctMap = new Map();
    const bioRafMap = new Map();

    const BIO_CYCLES = [
        {
            key: "phys",
            shortName: "Thể chất",
            name: "Thể chất (23 ngày)",
            period: 23,
            color: "#2563eb",
            desc: "Chu kỳ 23 ngày chi phối sức bền cơ bắp, thể lực, hệ miễn dịch và khả năng vận động.",
            highTip: "Rất hợp tập luyện cường độ tốt, đi công tác hoặc xử lý việc đòi hỏi sức bền.",
            lowTip: "Ưu tiên ngủ đủ giấc, hạn chế thức khuya và tránh mang vác quá sức.",
        },
        {
            key: "emo",
            shortName: "Tình cảm",
            name: "Tình cảm (28 ngày)",
            period: 28,
            color: "#10b981",
            desc: "Chu kỳ 28 ngày chi phối cảm xúc, tâm trạng, sự đồng cảm, trực giác giao tiếp và nghệ thuật.",
            highTip: "Thuận lợi gặp gỡ đối tác, gắn kết gia đình, thuyết trình và làm việc sáng tạo.",
            lowTip: "Giữ khoảng lặng cảm xúc, tránh tranh luận gay gắt hoặc quyết định theo cảm tính.",
        },
        {
            key: "intel",
            shortName: "Trí tuệ",
            name: "Trí tuệ (33 ngày)",
            period: 33,
            color: "#f97316",
            desc: "Chu kỳ 33 ngày chi phối tư duy logic, khả năng tập trung, phân tích giải quyết vấn đề và trí nhớ.",
            highTip: "Thời điểm vàng để học kiến thức mới, lập kế hoạch, chốt hợp đồng hoặc giải bài toán khó.",
            lowTip: "Rà soát kỹ số liệu, chia nhỏ đầu việc thay vì ôm đồm nhiều tác vụ phức tạp cùng lúc.",
        },
        {
            key: "intuit",
            shortName: "Trực giác",
            name: "Trực giác (38 ngày)",
            period: 38,
            color: "#8b5cf6",
            desc: "Chu kỳ 38 ngày chi phối linh cảm vô thức, khả năng nắm bắt cơ hội và sáng tạo đột phá.",
            highTip: "Linh cảm nhạy bén, hợp lên ý tưởng mới, đánh giá cơ hội và tìm hướng đi đột phá.",
            lowTip: "Dựa vào dữ liệu thực tế và tham khảo thêm ý kiến người tin cậy trước khi chốt việc lớn.",
        },
    ];

    const animateBioPct = (el, key, targetPct) => {
        if (!el) return;
        if (bioRafMap.has(key)) {
            cancelAnimationFrame(bioRafMap.get(key));
            bioRafMap.delete(key);
        }
        const fromPct = prevBioPctMap.has(key) ? prevBioPctMap.get(key) : 0;
        prevBioPctMap.set(key, targetPct);

        const formatPct = (v) => (v > 0 ? `+${v}%` : `${v}%`);
        if (REDUCE_MOTION() || fromPct === targetPct) {
            el.textContent = formatPct(targetPct);
            return;
        }
        const start = performance.now();
        const duration = 300;
        const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = formatPct(Math.round(fromPct + (targetPct - fromPct) * eased));
            if (p < 1) bioRafMap.set(key, requestAnimationFrame(tick));
            else bioRafMap.delete(key);
        };
        bioRafMap.set(key, requestAnimationFrame(tick));
    };

    const calcBiorhythmSnapshot = (birthYear, birthMonth, birthDay, targetDate = new Date()) => {
        const birth = new Date(birthYear, birthMonth - 1, birthDay);
        const target = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
        const daysAlive = Math.floor((target - birth) / 86400000);
        const isFutureBirth = daysAlive < 0;

        let sumPct = 0;
        const items = BIO_CYCLES.map((c) => {
            const rad = (2 * Math.PI * daysAlive) / c.period;
            const raw = isFutureBirth ? 0 : Math.sin(rad);
            const pct = isFutureBirth ? 0 : Math.round(raw * 100);
            const isRising = isFutureBirth ? true : Math.cos(rad) >= 0;
            sumPct += pct;

            let status = "stable";
            let stateText = "Ổn định";
            let stateIcon = "check-circle";
            if (isFutureBirth) {
                stateText = "Ngày sinh ở tương lai";
                stateIcon = "alert-triangle";
            } else if (Math.abs(pct) <= 12) {
                status = "critical";
                stateText = "Ngày Giao Điểm";
                stateIcon = "alert-triangle";
            } else if (pct >= 50) {
                status = "peak";
                stateText = "Năng lượng đỉnh cao";
                stateIcon = "sparkle";
            } else if (pct < 0) {
                status = "recharge";
                stateText = "Pha nạp năng lượng";
                stateIcon = "rotate-ccw";
            }

            return { ...c, raw, pct, isRising, status, stateText, stateIcon };
        });

        return { daysAlive, isFutureBirth, avgPct: Math.round(sumPct / items.length), items };
    };

    Hub.calcBiorhythm = calcBiorhythmSnapshot;

    const getBioTargetDate = (offset = 0) => {
        const now = new Date();
        const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return new Date(base.getTime() + offset * 86400000);
    };

    const setBioDayOffset = (nextOffset) => {
        bioDayOffset = Math.max(BIO_MIN_OFFSET, Math.min(BIO_MAX_OFFSET, Number(nextOffset) || 0));
        renderBiorhythm();
    };

    const renderBiorhythm = () => {
        if (!bioBirthPicker) return;
        const { day: bd, month: bm, year: by } = bioBirthPicker.getState();
        const now = new Date();
        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const selectedDate = getBioTargetDate(bioDayOffset);
        const selectedLabel = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth() + 1)}/${selectedDate.getFullYear()}`;
        const shortSelectedLabel = `${pad(selectedDate.getDate())}/${pad(selectedDate.getMonth() + 1)}`;

        const midDateObj = getBioTargetDate(15);
        const maxDateObj = getBioTargetDate(BIO_MAX_OFFSET);
        const todaySnap = calcBiorhythmSnapshot(by, bm, bd, todayStart);
        const activeSnap = calcBiorhythmSnapshot(by, bm, bd, selectedDate);

        const offsetTag = bioDayOffset > 0 ? `+${bioDayOffset} ngày` : "Hôm nay";
        setText("bio-day-badge", bioDayOffset === 0 ? `Hôm nay (${selectedLabel})` : `${selectedLabel} (${offsetTag})`);
        setText("bio-tick-min", `Hôm nay (${pad(todayStart.getDate())}/${pad(todayStart.getMonth() + 1)})`);
        setText("bio-tick-today", `+15 ngày (${pad(midDateObj.getDate())}/${pad(midDateObj.getMonth() + 1)})`);
        setText("bio-tick-max", `+30 ngày (${pad(maxDateObj.getDate())}/${pad(maxDateObj.getMonth() + 1)})`);

        const sliderEl = document.getElementById("bio-day-slider");
        if (sliderEl) {
            sliderEl.min = String(BIO_MIN_OFFSET);
            sliderEl.max = String(BIO_MAX_OFFSET);
            if (Number(sliderEl.value) !== bioDayOffset) sliderEl.value = String(bioDayOffset);
        }

        const prevBtn = document.getElementById("bio-prev-day");
        const nextBtn = document.getElementById("bio-next-day");
        const todayBtn = document.getElementById("bio-today-btn");
        if (prevBtn) prevBtn.disabled = bioDayOffset <= BIO_MIN_OFFSET;
        if (nextBtn) nextBtn.disabled = bioDayOffset >= BIO_MAX_OFFSET;
        if (todayBtn) todayBtn.classList.toggle("is-active", bioDayOffset === 0);

        const statsGrid = document.getElementById("bio-stats-grid");
        if (statsGrid) {
            statsGrid.innerHTML = activeSnap.items
                .map((c, idx) => {
                    const barWidth = Math.round(((c.pct + 100) / 200) * 100);
                    const trendIcon = c.isRising
                        ? ico("arrow-up-right", "sm")
                        : ico("arrow-up-right", "sm", "util-ico--trend-down");
                    const trendLabel = c.isRising ? "Đang tăng" : "Đang giảm";
                    const edgeCls = getTooltipEdgeClass(idx, 4);

                    return `
                        <article
                            class="util-bio-stat-card has-bento-tooltip${edgeCls} ${c.status === "critical" ? "is-critical" : ""}"
                            data-bio-key="${c.key}"
                            data-bio-pct="${c.pct}"
                            data-bio-date="${bioDayOffset === 0 ? "Hôm nay" : selectedLabel}"
                            role="button"
                            tabindex="0"
                            aria-label="${c.name}: ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}, ${c.stateText}"
                        >
                            <div class="util-bio-stat-card__head">
                                <span>${c.name}</span>
                                <small class="util-bio-stat-card__trend util-bio-inline-label ${c.isRising ? "is-up" : "is-down"}">
                                    ${trendIcon}<span>${trendLabel}</span>
                                </small>
                            </div>
                            <strong class="util-bio-stat-card__val" data-bio-val="${c.key}" style="color:${c.color}">
                                ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}
                            </strong>
                            <div class="util-bio-meter" aria-hidden="true">
                                <span class="util-bio-meter__mid"></span>
                                <span class="util-bio-meter__fill util-bio-meter__fill--sheen" data-bio-bar="${c.key}" style="width:0%;background-color:${c.color}"></span>
                            </div>
                            <span class="util-bio-stat-card__advice util-bio-inline-label" style="color:${c.status === "critical" ? "#b45309" : "var(--text-color)"}">
                                ${ico(c.stateIcon, "sm")}
                                <span>${c.stateText}</span>
                            </span>
                            ${buildBentoTooltipHtml(
                                `${c.name}: ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}`,
                                c.desc,
                                "Bấm để xem khuyến nghị chi tiết",
                            )}
                        </article>
                    `;
                })
                .join("");

            // Chạy số count-up & thanh meter mượt
            requestAnimationFrame(() => {
                activeSnap.items.forEach((c) => {
                    const barWidth = Math.round(((c.pct + 100) / 200) * 100);
                    animateBioPct(statsGrid.querySelector(`[data-bio-val="${c.key}"]`), c.key, c.pct);
                    const barEl = statsGrid.querySelector(`[data-bio-bar="${c.key}"]`);
                    if (barEl) barEl.style.width = `${barWidth}%`;
                });
            });
        }

        // Biểu đồ SVG cửa sổ 30 ngày quanh Hôm nay (-15n -> 0 -> +15n)
        const svgW = 840;
        const svgH = 290;
        const leftPad = 62;
        const rightPad = 24;
        const topPad = 34;
        const bottomPad = 42;
        const plotW = svgW - leftPad - rightPad;
        const plotH = svgH - topPad - bottomPad;
        const midY = topPad + plotH / 2;
        const quarterH = plotH / 4;
        const mapOffsetToX = (offset) => leftPad + ((offset - BIO_MIN_OFFSET) / BIO_SPAN) * plotW;

        const allCritical = [];
        const allPeaks = [];

        const pathsHtml = BIO_CYCLES.map((c) => {
            const pts = [];
            for (let d = BIO_MIN_OFFSET; d <= BIO_MAX_OFFSET; d++) {
                const x = mapOffsetToX(d);
                const aliveAtD = todaySnap.daysAlive + d;
                const v = aliveAtD < 0 ? 0 : Math.sin((2 * Math.PI * aliveAtD) / c.period);
                const y = midY - v * (plotH / 2);
                pts.push(`${d === BIO_MIN_OFFSET ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);

                if (aliveAtD >= 0 && d >= 0 && d <= BIO_MAX_OFFSET) {
                    const dTarget = getBioTargetDate(d);
                    const dStr = `${pad(dTarget.getDate())}/${pad(dTarget.getMonth() + 1)}`;
                    if (Math.abs(v) < 0.13) allCritical.push({ offset: d, label: dStr, cycle: c.shortName });
                    if (v > 0.94) allPeaks.push({ offset: d, label: dStr, cycle: c.shortName });
                }
            }
            return `<path class="util-bio-wave-path" d="${pts.join(" ")}" fill="none" stroke="${c.color}" stroke-width="2.6" stroke-linecap="round" />`;
        }).join("");

        allCritical.sort((a, b) => a.offset - b.offset);
        allPeaks.sort((a, b) => a.offset - b.offset);
        const criticalDaysList = allCritical.slice(0, 8);
        const peakDaysList = allPeaks.slice(0, 8);

        const xTicksHtml = [0, 5, 10, 15, 20, 25, 30]
            .map((dayIdx) => {
                const x = mapOffsetToX(dayIdx);
                const dTick = getBioTargetDate(dayIdx);
                const label = dayIdx === 0 ? "Hôm nay" : `${pad(dTick.getDate())}/${pad(dTick.getMonth() + 1)}`;
                const isToday = dayIdx === 0;
                return `
                    <line x1="${x.toFixed(1)}" y1="${topPad}" x2="${x.toFixed(1)}" y2="${topPad + plotH}" stroke="var(--border-color)" stroke-opacity="${isToday ? "0.8" : "0.45"}" />
                    <text x="${x.toFixed(1)}" y="${topPad + plotH + 22}" text-anchor="middle" font-size="11" font-weight="${isToday ? "800" : "700"}" fill="${isToday ? "var(--primary-color)" : "var(--text-muted)"}">${label}</text>
                `;
            })
            .join("");

        const todayX = mapOffsetToX(0);
        const cursorX = mapOffsetToX(bioDayOffset);
        const cursorDotsHtml = activeSnap.items
            .map((c) => {
                const cy = midY - c.raw * (plotH / 2);
                return `<circle cx="${cursorX.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.2" fill="${c.color}" stroke="#ffffff" stroke-width="2" />`;
            })
            .join("");

        const cursorTextAnchor = bioDayOffset >= 24 ? "end" : bioDayOffset <= 4 ? "start" : "middle";
        const cursorTextX = bioDayOffset >= 24 ? cursorX - 8 : bioDayOffset <= 4 ? cursorX + 8 : cursorX;

        const container = document.getElementById("bio-svg-container");
        if (container) {
            container.innerHTML = `
                <svg id="bio-interactive-svg" class="util-bio-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Biểu đồ Nhịp sinh học 30 ngày quanh hôm nay, bấm để chọn ngày">
                    ${xTicksHtml}
                    <line x1="${leftPad}" y1="${topPad}" x2="${svgW - rightPad}" y2="${topPad}" stroke="var(--border-color)" stroke-dasharray="4 4" />
                    <line x1="${leftPad}" y1="${midY - quarterH}" x2="${svgW - rightPad}" y2="${midY - quarterH}" stroke="var(--border-color)" stroke-dasharray="2 5" stroke-opacity="0.6" />
                    <line x1="${leftPad}" y1="${midY}" x2="${svgW - rightPad}" y2="${midY}" stroke="var(--text-muted)" stroke-width="1.2" />
                    <line x1="${leftPad}" y1="${midY + quarterH}" x2="${svgW - rightPad}" y2="${midY + quarterH}" stroke="var(--border-color)" stroke-dasharray="2 5" stroke-opacity="0.6" />
                    <line x1="${leftPad}" y1="${topPad + plotH}" x2="${svgW - rightPad}" y2="${topPad + plotH}" stroke="var(--border-color)" stroke-dasharray="4 4" />
                    <text x="${leftPad - 10}" y="${topPad + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">+100%</text>
                    <text x="${leftPad - 10}" y="${midY + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">0%</text>
                    <text x="${leftPad - 10}" y="${topPad + plotH + 4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">-100%</text>
                    ${pathsHtml}
                    ${bioDayOffset !== 0 ? `<line x1="${todayX.toFixed(1)}" y1="${topPad}" x2="${todayX.toFixed(1)}" y2="${topPad + plotH}" stroke="var(--primary-color)" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.7" />` : ""}
                    <line x1="${cursorX.toFixed(1)}" y1="${topPad - 10}" x2="${cursorX.toFixed(1)}" y2="${topPad + plotH + 6}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3" />
                    <text x="${cursorTextX.toFixed(1)}" y="${topPad - 12}" text-anchor="${cursorTextAnchor}" font-size="11.5" font-weight="800" fill="#ef4444">
                        ${bioDayOffset === 0 ? `Hôm nay (${shortSelectedLabel})` : `Ngày ${shortSelectedLabel} (${offsetTag})`}
                    </text>
                    ${cursorDotsHtml}
                </svg>
            `;

            const svgEl = document.getElementById("bio-interactive-svg");
            if (svgEl) {
                svgEl.addEventListener("click", (e) => {
                    const rect = svgEl.getBoundingClientRect();
                    if (!rect.width) return;
                    const svgX = ((e.clientX - rect.left) / rect.width) * svgW;
                    const ratio = Math.max(0, Math.min(1, (svgX - leftPad) / plotW));
                    setBioDayOffset(Math.round(BIO_MIN_OFFSET + ratio * BIO_SPAN));
                });
            }
        }

        const highItems = activeSnap.items.filter((i) => i.pct >= 35).sort((a, b) => b.pct - a.pct);
        const cautionItems = activeSnap.items.filter((i) => i.status === "critical" || i.pct <= -35);

        const shouldDoText = activeSnap.isFutureBirth
            ? "Ngày sinh bạn đang chọn nằm sau ngày phân tích. Vui lòng chọn ngày sinh trước hoặc bằng hôm nay."
            : highItems.length
              ? highItems
                    .slice(0, 2)
                    .map((i) => `<strong>${i.shortName} (+${i.pct}%):</strong> ${i.highTip}`)
                    .join(" ")
              : "Năng lượng các chu kỳ đang ở mức cân bằng nhẹ. Thích hợp duy trì tiến độ công việc đều đặn và củng cố kế hoạch hiện có.";

        const shouldAvoidText = activeSnap.isFutureBirth
            ? "Chưa thể tính chu kỳ sinh học trước thời điểm ra đời."
            : cautionItems.length
              ? cautionItems
                    .slice(0, 2)
                    .map(
                        (i) =>
                            `<strong>${i.shortName} (${i.pct > 0 ? `+${i.pct}%` : `${i.pct}%`}):</strong> ${i.lowTip}`,
                    )
                    .join(" ")
              : "Không có chu kỳ nào chạm vùng cảnh báo sâu. Giữ nhịp sinh hoạt điều độ để bảo toàn phong độ.";

        const renderJumpChips = (list, type) => {
            if (!list.length) return `<span class="util-bio-jump-empty">Không có trong 15 ngày tới</span>`;
            return list
                .map(
                    (item) => `
                        <button
                            type="button"
                            class="util-bio-jump-chip util-bio-jump-chip--${type} ${item.offset === bioDayOffset ? "is-active" : ""}"
                            data-bio-jump-offset="${item.offset}"
                            title="Bấm để xem chi tiết ngày ${item.label}"
                        >
                            <strong>${item.label}</strong>
                            <span>${item.cycle}</span>
                        </button>
                    `,
                )
                .join("");
        };

        const livingLabel = activeSnap.isFutureBirth
            ? "Ngày sinh chưa tới mốc hiện tại"
            : `Tổng thời gian sống: ${activeSnap.daysAlive.toLocaleString("vi-VN")} ngày`;

        const insightsEl = document.getElementById("bio-insights-grid");
        if (insightsEl) {
            insightsEl.innerHTML = `
                <article class="util-bento-item is-current-highlight">
                    <div class="util-bento-item__top">
                        <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered"><img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" /></span>
                        <span class="util-bento-item__badge">
                            ${bioDayOffset === 0 ? "Khuyến Nghị Hôm Nay" : `Khuyến Nghị Ngày ${shortSelectedLabel}`}
                        </span>
                    </div>
                    <div class="util-bento-item__body">
                        <strong class="util-bento-item__title">
                            Năng Lượng Trung Bình: ${activeSnap.avgPct > 0 ? `+${activeSnap.avgPct}%` : `${activeSnap.avgPct}%`}
                        </strong>
                        <span class="util-bento-item__sub">${livingLabel}</span>
                    </div>
                    <div class="util-bio-advice-list">
                        <p class="util-bento-item__desc">
                            <span class="util-bio-inline-label util-bio-inline-label--good">${ico("check-circle", "sm")}<strong>Nên ưu tiên:</strong></span>
                            ${shouldDoText}
                        </p>
                        <p class="util-bento-item__desc">
                            <span class="util-bio-inline-label util-bio-inline-label--warn">${ico("alert-triangle", "sm")}<strong>Cần lưu ý:</strong></span>
                            ${shouldAvoidText}
                        </p>
                    </div>
                </article>

                <article class="util-bento-item">
                    <div class="util-bento-item__top">
                        <span class="util-bento-item__icon-box util-bento-item__icon-box--filtered"><img src="./assets/icons/calendarCheck.svg" alt="" aria-hidden="true" /></span>
                        <span class="util-bento-item__badge">Mốc Quan Trọng 15 Ngày Tới</span>
                    </div>
                    <div class="util-bento-item__body">
                        <strong class="util-bento-item__title">Bấm vào mốc ngày để soi trực tiếp trên biểu đồ</strong>
                        <span class="util-bento-item__sub">Lọc nhanh ngày chạm Đỉnh Cao (+95% trở lên) và Ngày Giao Điểm (0%) cả 4 chu kỳ</span>
                    </div>
                    <div class="util-bio-jumps">
                        <div class="util-bio-jumps__group">
                            <span class="util-bio-jumps__label util-bio-inline-label util-bio-inline-label--good">
                                ${ico("sparkle", "sm")}
                                <span>Ngày Đỉnh Cao (+95% trở lên):</span>
                            </span>
                            <div class="util-bio-jumps__chips">${renderJumpChips(peakDaysList, "peak")}</div>
                        </div>
                        <div class="util-bio-jumps__group">
                            <span class="util-bio-jumps__label util-bio-inline-label util-bio-inline-label--warn">
                                ${ico("alert-triangle", "sm")}
                                <span>Ngày Giao Điểm (Cắt trục 0%):</span>
                            </span>
                            <div class="util-bio-jumps__chips">${renderJumpChips(criticalDaysList, "critical")}</div>
                        </div>
                    </div>
                </article>
            `;
        }
    };

    // ==================== MỤC 10: TỪ ĐIỂN CỔ HỌC (44 MỤC — MÀU NGŨ HÀNH & MICRO-ANIMATION) ====================
    let fsFilterKey = "fs-all";

    const FS_GROUP_META = {
        "fs-napam": { label: "Nạp Âm Ngũ Hành", code: "napam" },
        "fs-lucdieu": { label: "Khổng Minh Lục Diệu", code: "lucdieu" },
        "fs-bagua": { label: "Bát Quái Hậu Thiên", code: "bagua" },
    };

    const FENGSHUI_DICT = [
        [
            "Hải Trung Kim",
            "Giáp Tý, Ất Sửu",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng dưới biển — Nội lực tiềm ẩn, sâu sắc, điềm tĩnh và bền bỉ.",
            "Thổ sinh Kim, Kim sinh Thủy. Hợp màu trắng, bạc, vàng ánh kim; phương vị Chính Tây, Tây Bắc.",
        ],
        [
            "Lư Trung Hỏa",
            "Bính Dần, Đinh Mão",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa trong lò — Nhiệt huyết được tôi luyện, ấm áp và kiên định.",
            "Mộc sinh Hỏa, Hỏa sinh Thổ. Hợp màu đỏ chu sa, cam ấm, tím; phương vị Chính Nam.",
        ],
        [
            "Đại Lâm Mộc",
            "Mậu Thìn, Kỷ Tỵ",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ rừng già — Vững chãi, che chở, nhân hậu và giàu sức sống.",
            "Thủy sinh Mộc, Mộc sinh Hỏa. Hợp màu xanh lục bảo, xanh lá; phương vị Chính Đông, Đông Nam.",
        ],
        [
            "Lộ Bàng Thổ",
            "Canh Ngọ, Tân Mùi",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất ven đường — Bằng phẳng, gắn kết giao thương và thực tế.",
            "Hỏa sinh Thổ, Thổ sinh Kim. Hợp màu vàng đất, nâu trầm; phương vị Trung Cung, Đông Bắc, Tây Nam.",
        ],
        [
            "Kiếm Phong Kim",
            "Nhâm Thân, Quý Dậu",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng mũi kiếm — Sắc bén, quyết đoán, bản lĩnh và mạnh mẽ.",
            "Hợp mệnh Thủy, Thổ, Kim. Rất tốt cho các ngành kỹ thuật, tài chính, công nghệ và quản trị.",
        ],
        [
            "Sơn Đầu Hỏa",
            "Giáp Tuất, Ất Hợi",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa trên núi — Rực rỡ, hào sảng, dễ lan tỏa tầm ảnh hưởng lớn.",
            "Mộc sinh Hỏa, hợp màu xanh lá, đỏ ấm, cam. Rất thuận lợi cho truyền thông, lãnh đạo và nghệ thuật.",
        ],
        [
            "Giản Hạ Thủy",
            "Bính Tý, Đinh Sửu",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước dưới khe — Dòng chảy ngầm tĩnh lặng, tinh tế và linh hoạt.",
            "Kim sinh Thủy, Thủy sinh Mộc. Hợp màu xanh đại dương, đen; phương vị Chính Bắc.",
        ],
        [
            "Thành Đầu Thổ",
            "Mậu Dần, Kỷ Mão",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất đầu thành — Kiên cố, bảo vệ vững vàng, giàu tinh thần trách nhiệm.",
            "Hỏa sinh Thổ, hợp màu đỏ, vàng đất, nâu. Tốt cho bất động sản, xây dựng, quản trị rủi ro.",
        ],
        [
            "Bạch Lạp Kim",
            "Canh Thìn, Tân Tỵ",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng chân đèn — Tinh khiết sau khi tôi luyện, thanh tao và sáng rõ.",
            "Hợp Thổ và Kim (tránh Hỏa quá vượng). Hợp màu trắng, vàng nhạt, xám bạc; tốt cho thiết kế, chế tác.",
        ],
        [
            "Dương Liễu Mộc",
            "Nhâm Ngọ, Quý Mùi",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ cây dương liễu — Mềm dẻo, uyển chuyển, khéo léo thích nghi hoàn cảnh.",
            "Thủy sinh Mộc, hợp màu xanh dương, xanh lá. Thuận lợi cho ngoại giao, tư vấn, giáo dục.",
        ],
        [
            "Tuyền Trung Thủy",
            "Giáp Thân, Ất Dậu",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước trong suối — Nguồn nước mát lành, trí tuệ và dồi dào.",
            "Hợp mệnh Mộc, Kim, Thủy. Thuận lợi cho nghiên cứu, học thuật, ngoại giao và thương mại.",
        ],
        [
            "Ốc Thượng Thổ",
            "Bính Tuất, Đinh Hợi",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất nóc nhà — Ngói nung che mưa nắng, có quy củ và che chở gia đạo.",
            "Hỏa sinh Thổ, hợp màu cam đất, nâu, đỏ gạch. Tốt cho kiến trúc, quản lý vận hành và gia đình.",
        ],
        [
            "Tích Lịch Hỏa",
            "Mậu Tý, Kỷ Sửu",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa sấm sét — Bùng nổ mạnh mẽ, phản ứng nhanh nhạy và quyết liệt.",
            "Mộc sinh Hỏa, hợp xanh lục, đỏ, cam. Phù hợp các lĩnh vực công nghệ, khởi nghiệp, đổi mới sáng tạo.",
        ],
        [
            "Tùng Bách Mộc",
            "Canh Dần, Tân Mão",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ tùng bách — Bất khuất trước gió sương, trường thọ và chính trực.",
            "Hợp mệnh Hỏa, Thủy, Mộc. Đại diện cho ý chí kiên cường và uy tín bền vững.",
        ],
        [
            "Trường Lưu Thủy",
            "Nhâm Thìn, Quý Tỵ",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước chảy dài — Kiên trì, vươn xa biển lớn và không ngừng vận động.",
            "Hợp mệnh Mộc, Kim, Thủy. Tốt cho mở rộng quy mô, đầu tư dài hạn và logistics.",
        ],
        [
            "Sa Trung Kim",
            "Giáp Ngọ, Ất Mùi",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng trong cát — Giá trị quý ẩn sâu, càng mài giũa càng tỏa sáng.",
            "Thổ sinh Kim, hợp vàng đất, trắng, bạc. Rất tốt cho tài chính, thẩm định và chuyên môn sâu.",
        ],
        [
            "Sơn Hạ Hỏa",
            "Bính Thân, Đinh Dậu",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa dưới chân núi — Ấm áp khi chiều tà, bền bỉ và giàu tình cảm.",
            "Mộc sinh Hỏa, hợp xanh lá, cam ấm, đỏ trầm. Thuận lợi cho dịch vụ, ẩm thực, sáng tạo nội dung.",
        ],
        [
            "Bình Địa Mộc",
            "Mậu Tuất, Kỷ Hợi",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Cây đất bằng — Ôn hòa, phát triển thuận lợi và dễ kết giao.",
            "Hợp mệnh Hỏa, Thủy, Mộc. Thuận lợi cho hợp tác đội nhóm, kiến trúc, giáo dục.",
        ],
        [
            "Bích Thượng Thổ",
            "Canh Tý, Tân Sửu",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất trên vách — Khéo léo, chuẩn mực và giữ nề nếp vững vàng.",
            "Hỏa sinh Thổ, hợp màu kem, vàng nhạt, nâu ấm. Hợp tài chính kế toán, quy hoạch và chăm sóc cộng đồng.",
        ],
        [
            "Kim Bạch Kim",
            "Nhâm Dần, Quý Mão",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng pha bạc — Sáng lấp lánh, minh bạch, tinh tế và dễ tạo sức hút.",
            "Thổ sinh Kim, hợp trắng, ánh kim, vàng kem. Tốt cho thương hiệu, trang sức, quản trị tài sản.",
        ],
        [
            "Phú Đăng Hỏa",
            "Giáp Thìn, Ất Tỵ",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa đèn to — Ánh sáng soi đường đêm tối, trí tuệ, nhân ái và dẫn lối.",
            "Mộc sinh Hỏa, hợp xanh ngọc, đỏ ấm, vàng cam. Rất cát lợi cho giảng dạy, tư vấn, công nghệ sáng tạo.",
        ],
        [
            "Thiên Hà Thủy",
            "Bính Ngọ, Đinh Mùi",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước mưa trên trời — Thanh khiết, rộng lớn và nuôi dưỡng vạn vật.",
            "Hợp mệnh Mộc, Kim, Thủy. Mang lại phúc khí, sự hài hòa và tầm nhìn rộng mở.",
        ],
        [
            "Đại Trạch Thổ",
            "Mậu Thân, Kỷ Dậu",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất nền nhà lớn — Phì nhiêu, bao dung và giàu tiềm năng bồi đắp.",
            "Hỏa sinh Thổ, hợp vàng sẫm, nâu đất, đỏ trầm. Thuận lợi cho đầu tư dài hạn, nông nghiệp, bất động sản.",
        ],
        [
            "Thoa Xuyến Kim",
            "Canh Tuất, Tân Hợi",
            "fs-napam",
            "./assets/icons/metal.svg",
            false,
            "Vàng trang sức — Tinh xảo, quý phái, đề cao thẩm mỹ và sự chỉn chu.",
            "Thổ sinh Kim, hợp trắng, bạc, vàng ánh kim. Hợp nghệ thuật, thời trang, truyền thông cao cấp.",
        ],
        [
            "Tang Đố Mộc",
            "Nhâm Tý, Quý Sửu",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ cây dâu — Giàu sức tái sinh, chịu thương chịu khó và linh hoạt biến chuyển.",
            "Thủy sinh Mộc, hợp xanh dương, xanh lục. Rất tốt cho thương mại, khởi nghiệp và công việc cộng đồng.",
        ],
        [
            "Đại Khê Thủy",
            "Giáp Dần, Ất Mão",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước khe lớn — Mạnh mẽ, phóng khoáng, dồi dào năng lượng bứt phá.",
            "Kim sinh Thủy, hợp trắng, xanh biển đậm, đen. Hợp xuất nhập khẩu, vận tải, kinh doanh mở rộng.",
        ],
        [
            "Sa Trung Thổ",
            "Bính Thìn, Đinh Tỵ",
            "fs-napam",
            "./assets/icons/earth.svg",
            false,
            "Đất pha cát — Hài hòa giữa cứng rắn và linh hoạt, dễ tạo nền tảng vững.",
            "Hỏa sinh Thổ, hợp cam đất, vàng ấm, nâu. Hợp xây dựng, thương mại và phát triển dự án.",
        ],
        [
            "Thiên Thượng Hỏa",
            "Mậu Ngọ, Kỷ Mùi",
            "fs-napam",
            "./assets/icons/fire.svg",
            false,
            "Lửa trên trời (Mặt trời) — Rực rỡ, quang minh chính đại, lan tỏa sinh khí.",
            "Mộc sinh Hỏa, hợp đỏ, cam, tím, xanh lá. Rất tốt cho vị trí tiên phong, lãnh đạo và mở rộng thương hiệu.",
        ],
        [
            "Thạch Lựu Mộc",
            "Canh Thân, Tân Dậu",
            "fs-napam",
            "./assets/icons/wood.svg",
            false,
            "Gỗ cây thạch lựu — Dẻo dai bám đá, nghị lực phi thường vượt nghịch cảnh.",
            "Thủy sinh Mộc, hợp xanh đậm, xanh biển. Đại cát cho những mục tiêu đòi hỏi sự bền bỉ dài hơi.",
        ],
        [
            "Đại Hải Thủy",
            "Nhâm Tuất, Quý Hợi",
            "fs-napam",
            "./assets/icons/water.svg",
            false,
            "Nước biển lớn — Bao la, sâu thẳm, tầm nhìn đại cục và sức chứa vô hạn.",
            "Kim sinh Thủy, hợp xanh dương đậm, đen, trắng bạc. Hợp đầu tư quy mô lớn, quốc tế hóa và lãnh đạo.",
        ],
        [
            "Cung Đại An",
            "Khổng Minh Lục Diệu • Đại Cát",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-daian.svg",
            true,
            "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên ổn.",
            "Rất hợp để khởi sự việc quan trọng, ký kết hợp đồng, xuất hành hoặc cầu bình an.",
        ],
        [
            "Cung Lưu Niên",
            "Khổng Minh Lục Diệu • Thận Trọng",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-luunien.svg",
            true,
            "Mưu sự dễ chậm trễ, cầu lộc chưa thông; cần đề phòng khẩu thiệt.",
            "Nên ưu tiên xử lý việc tồn đọng, rà soát kỹ hồ sơ pháp lý và tránh vội vàng.",
        ],
        [
            "Cung Tốc Hỷ",
            "Khổng Minh Lục Diệu • Cát Tinh",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-tochy.svg",
            true,
            "Tin vui đến nhanh, mưu sự đại cát, thuận lợi cho gặp gỡ, ký kết.",
            "Thời điểm vàng để thương thảo, khai trương, ra mắt sản phẩm và kết nối quý nhân.",
        ],
        [
            "Cung Xích Khẩu",
            "Khổng Minh Lục Diệu • Khẩu Thiệt",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-xichkhau.svg",
            true,
            "Dễ xảy ra bất đồng lời ăn tiếng nói; nên cẩn trọng hợp đồng.",
            "Giữ thái độ hòa nhã trong giao tiếp, hạn chế tranh luận gay gắt.",
        ],
        [
            "Cung Tiểu Cát",
            "Khổng Minh Lục Diệu • Quý Nhân",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-tieucat.svg",
            true,
            "Cát lành, hòa hợp, mưu sự suôn sẻ và rất dễ gặp người giúp đỡ.",
            "Thuận lợi cho giao dịch tài chính, mở hàng, cầu tài lộc và vun đắp đối tác.",
        ],
        [
            "Cung Không Vong",
            "Khổng Minh Lục Diệu • Tránh Việc Lớn",
            "fs-lucdieu",
            "./assets/icons/fengshui/lucdieu-khongvong.svg",
            true,
            "Cầu tài chưa lợi; mưu sự lớn dễ hao tổn công sức.",
            "Thích hợp nghỉ ngơi, học tập, lập kế hoạch nội bộ hoặc làm việc thiện nguyện.",
        ],
        [
            "Quẻ Càn",
            "Bát Quái • Hướng Tây Bắc (Hành Kim)",
            "fs-bagua",
            "./assets/icons/zodiac/dog.svg",
            true,
            "Tượng trưng cho Trời lớn, cương kiện, uy quyền, người đứng đầu và sự chính trực.",
            "Phương vị Tây Bắc (Hành Kim). Hợp cầu công danh, lãnh đạo và hoạch định chiến lược.",
        ],
        [
            "Quẻ Khảm",
            "Bát Quái • Hướng Chính Bắc (Hành Thủy)",
            "fs-bagua",
            "./assets/icons/zodiac/mouse.svg",
            true,
            "Tượng trưng cho Nước sâu, trí tuệ uyên bác, sự linh hoạt vượt qua hiểm trở.",
            "Phương vị Chính Bắc (Hành Thủy). Hợp nghiên cứu, học thuật, giao thương và tĩnh tâm.",
        ],
        [
            "Quẻ Cấn",
            "Bát Quái • Hướng Đông Bắc (Hành Thổ)",
            "fs-bagua",
            "./assets/icons/zodiac/tiger.svg",
            true,
            "Tượng trưng cho Núi cao vững chãi, sự tĩnh tâm và tích lũy nội lực.",
            "Phương vị Đông Bắc (Hành Thổ). Hợp tu dưỡng, củng cố nền tảng và bảo toàn tài sản.",
        ],
        [
            "Quẻ Chấn",
            "Bát Quái • Hướng Chính Đông (Hành Mộc)",
            "fs-bagua",
            "./assets/icons/zodiac/cat.svg",
            true,
            "Tượng trưng cho Sấm động mùa xuân, sinh khí bừng tỉnh và khởi đầu mới.",
            "Phương vị Chính Đông (Hành Mộc). Đại lợi cho xuất hành buổi sớm, khởi nghiệp.",
        ],
        [
            "Quẻ Tốn",
            "Bát Quái • Hướng Đông Nam (Hành Mộc)",
            "fs-bagua",
            "./assets/icons/zodiac/dragon.svg",
            true,
            "Tượng trưng cho Gió thuận hiền hòa, giao thương hanh thông và cung Tài Lộc.",
            "Phương vị Đông Nam (Hành Mộc). Rất tốt cho đàm phán, truyền thông và cầu tài.",
        ],
        [
            "Quẻ Ly",
            "Bát Quái • Hướng Chính Nam (Hành Hỏa)",
            "fs-bagua",
            "./assets/icons/zodiac/horse.svg",
            true,
            "Tượng trưng cho Lửa sáng, Mặt trời rực rỡ, văn minh, danh vọng và nhiệt huyết.",
            "Phương vị Chính Nam (Hành Hỏa). Hợp quảng bá thương hiệu, nghệ thuật và tỏa sáng.",
        ],
        [
            "Quẻ Khôn",
            "Bát Quái • Hướng Tây Nam (Hành Thổ)",
            "fs-bagua",
            "./assets/icons/zodiac/goat.svg",
            true,
            "Tượng trưng cho Đất mẹ bao dung, sự nhu thuận và hậu thuẫn vững chắc.",
            "Phương vị Tây Nam (Hành Thổ). Rất tốt cho bất động sản, nhân sự và gia đạo.",
        ],
        [
            "Quẻ Đoài",
            "Bát Quái • Hướng Chính Tây (Hành Kim)",
            "fs-bagua",
            "./assets/icons/zodiac/rooster.svg",
            true,
            "Tượng trưng cho Đầm nước, niềm vui, tài thuyết trình và ngoại giao hài hòa.",
            "Phương vị Chính Tây (Hành Kim). Hợp ngoại giao, thuyết trình và kết nối khách hàng.",
        ],
    ];

    const extractFsElement = (iconPath) => {
        const m = String(iconPath || "").match(/\/(metal|wood|water|fire|earth)\.svg$/i);
        return m ? m[1].toLowerCase() : "";
    };

    const syncFsFilterChips = () => {
        document.querySelectorAll("#fs-filter-chips [data-fs-filter]").forEach((btn) => {
            const isMatch = btn.dataset.fsFilter === fsFilterKey;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const renderFengShuiDict = (highlightSlug = "") => {
        const grid = document.getElementById("fs-dict-grid");
        const qNorm = normalizeSearch(document.getElementById("fs-search-input")?.value || "");
        if (!grid) return;

        syncFsFilterChips();

        const normHighlight = highlightSlug ? toSlug(highlightSlug) : "";
        const items = FENGSHUI_DICT.filter(([title, sub, group, , , desc, advice]) => {
            if (fsFilterKey !== "fs-all" && group !== fsFilterKey) return false;
            if (!qNorm) return true;
            return normalizeSearch(`${title} ${sub} ${desc} ${advice}`).includes(qNorm);
        });

        setText("fs-count-badge", `${items.length} mục`);

        if (!items.length) {
            grid.innerHTML = `
                <div class="util-fs-empty">
                    <p>Không tìm thấy thuật ngữ phù hợp với từ khóa hiện tại.</p>
                    <button type="button" class="util-fs-chip is-active" id="fs-reset-btn">
                        Hiển thị lại toàn bộ ${FENGSHUI_DICT.length} mục
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = items
            .map(([title, sub, group, icon, isFiltered, desc, advice], visibleIdx) => {
                const slug = toSlug(title);
                const isSel = Boolean(normHighlight && (slug.includes(normHighlight) || normHighlight.includes(slug)));
                const idx = FENGSHUI_DICT.findIndex((x) => x[0] === title);
                const groupMeta = FS_GROUP_META[group] || { label: "Cổ Học Tinh Hoa", code: "other" };
                const edgeCls = getTooltipEdgeClass(visibleIdx, 3);
                const elemKey = extractFsElement(icon);
                const animKind = elemKey || "sacred";
                const iconAttrs = elemKey ? `class="el-icon" data-element="${elemKey}"` : "";
                const wmAttrs = elemKey
                    ? `class="util-bento-item__watermark el-icon" data-element="${elemKey}"`
                    : `class="util-bento-item__watermark"`;

                return `
                    <article
                        class="util-bento-item util-fs-card ${isSel ? "is-current-highlight" : ""} has-bento-tooltip${edgeCls}"
                        data-fs-idx="${idx}"
                        data-fs-group="${groupMeta.code}"
                        data-fs-anim="${animKind}"
                        role="button"
                        tabindex="0"
                        aria-label="${escapeHtml(title)}, ${escapeHtml(sub)}"
                    >
                        <span class="util-bento-item__bg-wrap" aria-hidden="true">
                            <img src="${icon}" alt="" ${wmAttrs} />
                        </span>
                        <div class="util-bento-item__top">
                            <span class="util-bento-item__icon-box ${isFiltered ? "util-bento-item__icon-box--filtered" : ""}">
                                <img src="${icon}" alt="" aria-hidden="true" ${iconAttrs} />
                            </span>
                            <span class="util-bento-item__badge util-fs-badge--${groupMeta.code}">
                                ${escapeHtml(groupMeta.label)}
                            </span>
                        </div>
                        <div class="util-bento-item__body">
                            <strong class="util-bento-item__title">${escapeHtml(title)}</strong>
                            <span class="util-bento-item__sub">${escapeHtml(sub)}</span>
                        </div>
                        <p class="util-bento-item__desc">${escapeHtml(desc)}</p>
                        <footer class="util-bento-item__foot">
                            <span>Xem luận giải ứng dụng</span>
                            ${ico("arrow-right", "sm")}
                        </footer>
                        ${buildBentoTooltipHtml(
                            escapeHtml(title),
                            escapeHtml(`${desc} ${advice}`),
                            `Bấm để mở thẻ giải nghĩa ${escapeHtml(title)}`,
                        )}
                    </article>
                `;
            })
            .join("");

        if (normHighlight) {
            const matchedCard = grid.querySelector(".is-current-highlight");
            if (matchedCard) {
                setTimeout(() => matchedCard.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
            }
        }
    };

    Hub.onRouteChange(({ cat, sub, highlight }) => {
        if (cat !== "fengshui") return;
        fsFilterKey = sub || "fs-all";
        renderFengShuiDict(highlight || "");
    });

    Hub.registerModalHandler((e) => {
        const hiCard = e.target.closest("[data-hi-idx]");
        if (hiCard) {
            const item = currentHiFilteredList[Number(hiCard.dataset.hiIdx)];
            if (!item) return true;
            const rawSlug = String(item.image_slug || item.slug || "").trim();
            const cleanFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
            const cleanSlug = rawSlug
                .split("/")
                .pop()
                .replace(/\.(jpg|jpeg|png|webp)$/i, "");
            const typeFolder = String(item.category_id || "")
                .toLowerCase()
                .includes("event")
                ? "events"
                : "figures";
            const coverUrl = cleanSlug
                ? `./assets/images/calendar-covers/thang-${hiMonth}/${cleanSlug}.jpg`
                : DEFAULT_COVER_IMG;
            const slide2 = cleanFolder ? `./assets/images/${typeFolder}/${cleanFolder}/${cleanFolder}.webp` : "";
            const slide3 = cleanFolder ? `./assets/images/${typeFolder}/${cleanFolder}/2.webp` : "";
            const detailHref = `./detail.html?type=${typeFolder}&folder=${encodeURIComponent(cleanFolder)}&slug=${encodeURIComponent(rawSlug)}&month=${hiMonth}`;
            const dateLabel = item.ngay_hien_thi || `Tháng ${hiMonth}`;

            filterValidSlides([coverUrl, slide2, slide3], DEFAULT_COVER_IMG).then((validSlides) => {
                openUtilModal({
                    category: `Ngày Này Năm Xưa • ${dateLabel}`,
                    title: item.ten || "Nhân vật & Sự kiện lịch sử",
                    visualHtml: `<img src="./assets/icons/calendarDay.svg" alt="" /><strong>${escapeHtml(dateLabel)}</strong>`,
                    isFilteredVisual: true,
                    pills: [dateLabel, typeFolder === "events" ? "Sự kiện lịch sử" : "Danh nhân lịch sử"],
                    box1Title: "Tiểu sử & Bối cảnh lịch sử",
                    desc: item.mo_ta || item.noi_dung || item.hien_thi_nhan_dip || "",
                    box2Title: "Danh ngôn & Dấu ấn thời đại",
                    advice: item.danh_ngon || item.quote || item.hien_thi_nhan_dip || "",
                    actionHref: detailHref,
                    actionLabel: "Đọc bài phân tích toàn văn (Mở trang mới)",
                    actionTarget: "_blank",
                    mediaSlides: validSlides,
                    videoUrl: item.video_url || "",
                });
            });
            return true;
        }

        const bioCard = e.target.closest("[data-bio-key]");
        if (bioCard) {
            const pct = Number(bioCard.dataset.bioPct || 0);
            const dateLabel = bioCard.dataset.bioDate || "Hôm nay";
            const key = bioCard.dataset.bioKey || "phys";
            const cycleObj = BIO_CYCLES.find((c) => c.key === key);
            const title = cycleObj?.name || "Nhịp sinh học";
            const accent = cycleObj?.color || "#2563eb";
            const fillPct = Math.max(14, Math.min(88, Math.round(((pct + 100) / 200) * 74 + 14)));
            const phaseShort = Math.abs(pct) <= 12 ? "Ngày Giao Điểm" : pct > 0 ? "Pha Dương" : "Pha Âm";

            const bioIconSvg = {
                phys: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>`,
                emo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-6.8-4.4-9-8.7C1.4 8.4 3.6 4.8 7.1 4.8c2 0 3.7 1.1 4.9 2.6 1.2-1.5 2.9-2.6 4.9-2.6 3.5 0 5.7 3.6 4.1 7-2.2 4.3-9 8.7-9 8.7z" /></svg>`,
                intel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 2a7 7 0 0 0-4 12.7V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.3A7 7 0 0 0 12 2z" /></svg>`,
                intuit: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" /><circle cx="12" cy="12" r="2.8" /></svg>`,
            };

            openUtilModal({
                category: `Nhịp Sinh Học Biorhythm • ${dateLabel}`,
                title: `${title}: ${pct > 0 ? `+${pct}%` : `${pct}%`}`,
                visualHtml: `
                    <div class="util-bio-capsule" style="--bio-color:${accent};--bio-fill:${fillPct}%">
                        <div class="util-bio-liquid" aria-hidden="true">
                            <div class="util-bio-liquid__layer util-bio-liquid__layer--back">
                                <svg class="util-bio-liquid__wave" viewBox="0 0 240 24" preserveAspectRatio="none"><path d="M0 12 Q30 0 60 12 T120 12 T180 12 T240 12 L240 24 L0 24 Z" /></svg>
                                <div class="util-bio-liquid__body"></div>
                            </div>
                            <div class="util-bio-liquid__layer util-bio-liquid__layer--front">
                                <svg class="util-bio-liquid__wave" viewBox="0 0 240 24" preserveAspectRatio="none"><path d="M0 12 Q30 2 60 12 T120 12 T180 12 T240 12 L240 24 L0 24 Z" /></svg>
                                <div class="util-bio-liquid__body"></div>
                            </div>
                        </div>
                        <div class="util-bio-capsule__content">
                            <div class="util-bio-emblem" aria-hidden="true">${bioIconSvg[key] || bioIconSvg.phys}</div>
                            <div class="util-bio-capsule__metric">
                                <strong class="util-bio-capsule__val">${pct > 0 ? `+${pct}%` : `${pct}%`}</strong>
                                <span class="util-bio-capsule__phase">${phaseShort}</span>
                            </div>
                            <span class="util-bio-capsule__date">${escapeHtml(dateLabel)}</span>
                            <div class="util-bio-ecg" aria-hidden="true">
                                <svg viewBox="0 0 180 36" preserveAspectRatio="none">
                                    <path class="util-bio-ecg__track" d="M0 20 L38 20 L46 15 L54 20 L62 20 L67 26 L74 4 L82 32 L89 16 L95 20 L108 20 L116 14 L125 20 L180 20" />
                                    <path class="util-bio-ecg__pulse" pathLength="100" d="M0 20 L38 20 L46 15 L54 20 L62 20 L67 26 L74 4 L82 32 L89 16 L95 20 L108 20 L116 14 L125 20 L180 20" />
                                </svg>
                            </div>
                        </div>
                    </div>
                `,
                pills: [title, pct >= 0 ? "Pha Dương (Phát tiết)" : "Pha Âm (Tích lũy)"],
                desc: cycleObj?.desc || "",
                advice:
                    Math.abs(pct) <= 12
                        ? "Chỉ số này đang đi qua vùng Giao Điểm (0%). Bạn nên làm việc điều độ, tránh căng thẳng và nghỉ ngơi sớm."
                        : pct > 0
                          ? cycleObj?.highTip ||
                            "Chỉ số đang ở nửa chu kỳ cao. Hãy tận dụng cho các đầu việc trọng tâm."
                          : cycleObj?.lowTip || "Chỉ số đang ở pha nạp năng lượng. Thích hợp duy trì nhịp độ ổn định.",
                actionHref: "./day.html",
                actionLabel: "Xem thêm Giờ Hoàng Đạo hôm nay",
            });
            return true;
        }

        const fsCard = e.target.closest("[data-fs-idx]");
        if (fsCard) {
            const item = FENGSHUI_DICT[Number(fsCard.dataset.fsIdx)];
            if (!item) return true;
            const [title, sub, group, icon, isFiltered, desc, advice] = item;
            const groupMeta = FS_GROUP_META[group] || { label: "Cổ Học Tinh Hoa" };
            const elemKey = extractFsElement(icon);
            const iconAttrs = elemKey ? `class="el-icon" data-element="${elemKey}"` : "";
            openUtilModal({
                category: `Từ Điển Bách Khoa Phong Thủy • ${groupMeta.label}`,
                title,
                visualHtml: `<img src="${icon}" alt="" ${iconAttrs} /><strong>${escapeHtml(sub.split("•")[0].trim())}</strong>`,
                isFilteredVisual: Boolean(isFiltered),
                pills: [sub, groupMeta.label],
                desc,
                advice,
                actionHref: "./bazi.html",
                actionLabel: "Phân tích chuyên sâu trên Bàn Bát Tự",
            });
            return true;
        }

        return false;
    });

    Hub.registerModule(() => {
        bioBirthPicker = createBentoDatePicker("bio-birth-pickers", { day: 13, month: 1, year: 1987 }, renderBiorhythm);

        renderHistoryMonthPicker();
        fetchAndRenderHistory();
        renderBiorhythm();
        renderFengShuiDict();

        const hiMonthDropdown = document.getElementById("hi-month-dropdown");
        hiMonthDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-month]");
            if (!btn) return;
            e.stopPropagation();
            hiMonth = Number(btn.dataset.hiMonth);
            hiPage = 1;
            hiMonthDropdown.removeAttribute("open");
            hiMonthDropdown.querySelector("summary")?.setAttribute("aria-expanded", "false");
            renderHistoryMonthPicker();
            fetchAndRenderHistory();
            hiMonthDropdown.querySelector("summary")?.focus();
        });

        document.getElementById("hi-scope-filters")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-scope]");
            if (!btn) return;
            hiScope = btn.dataset.hiScope;
            hiPage = 1;
            document.querySelectorAll("[data-hi-scope]").forEach((b) => {
                const isMatch = b === btn;
                b.classList.toggle("is-active", isMatch);
                b.setAttribute("aria-pressed", String(isMatch));
            });
            fetchAndRenderHistory();
        });

        document.getElementById("hi-events-grid")?.addEventListener("click", (e) => {
            if (!e.target.closest("#hi-reset-scope-btn")) return;
            hiScope = "all";
            hiPage = 1;
            document.querySelectorAll("[data-hi-scope]").forEach((b) => {
                const isAll = b.dataset.hiScope === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", String(isAll));
            });
            fetchAndRenderHistory();
        });

        document.getElementById("hi-pagination")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-hi-page]");
            if (!btn) return;
            hiPage = Number(btn.dataset.hiPage);
            fetchAndRenderHistory();
        });

        document.getElementById("bio-day-slider")?.addEventListener("input", (e) => {
            setBioDayOffset(Number(e.target.value));
        });
        document.getElementById("bio-prev-day")?.addEventListener("click", () => setBioDayOffset(bioDayOffset - 1));
        document.getElementById("bio-next-day")?.addEventListener("click", () => setBioDayOffset(bioDayOffset + 1));
        document.getElementById("bio-today-btn")?.addEventListener("click", () => setBioDayOffset(0));
        document.getElementById("bio-tick-today")?.addEventListener("click", () => setBioDayOffset(0));

        document.getElementById("bio-insights-grid")?.addEventListener("click", (e) => {
            const chip = e.target.closest("[data-bio-jump-offset]");
            if (!chip) return;
            setBioDayOffset(Number(chip.dataset.bioJumpOffset));
        });

        document.getElementById("fs-search-input")?.addEventListener("input", () => renderFengShuiDict());

        document.getElementById("fs-filter-chips")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-fs-filter]");
            if (!btn) return;
            const nextFilter = btn.dataset.fsFilter || "fs-all";
            fsFilterKey = nextFilter;
            if (typeof switchCategoryAndSub === "function") switchCategoryAndSub("fengshui", nextFilter);
            else renderFengShuiDict();
        });

        document.getElementById("fs-dict-grid")?.addEventListener("click", (e) => {
            if (!e.target.closest("#fs-reset-btn")) return;
            const input = document.getElementById("fs-search-input");
            if (input) input.value = "";
            fsFilterKey = "fs-all";
            if (typeof switchCategoryAndSub === "function") switchCategoryAndSub("fengshui", "fs-all");
            else renderFengShuiDict();
        });
    });
})();
