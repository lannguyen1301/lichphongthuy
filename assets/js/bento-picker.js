// assets/js/bento-picker.js
// Module dùng chung điều phối .bento-picker, .segmented-control & createDatePicker (Hướng A) toàn dự án
// Đã vá mobile: Bottom Sheet backdrop + khóa cuộn nền + đóng chéo ui:close-overlays + chặn auto-focus bật bàn phím ảo
(() => {
    const pad = (n) => String(n ?? 0).padStart(2, "0");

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

    const CAN_FALLBACK = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI_FALLBACK = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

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

    const LUNAR_MONTH_META = [
        "Giêng • Dần",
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
        "Chạp • Sửu",
    ];

    const isMobileSheetViewport = () =>
        window.matchMedia?.("(max-width: 767.98px)")?.matches ?? window.innerWidth < 768;

    // Chỉ tự focus vào ô tìm kiếm trên thiết bị có chuột để tránh tự bung bàn phím ảo trên điện thoại
    const canAutoFocusSearch = () =>
        window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? window.innerWidth > 768;

    const supportsTopLayerPopover =
        typeof HTMLElement !== "undefined" && typeof HTMLElement.prototype.showPopover === "function";

    const releaseTopLayerPopover = (el) => {
        if (!el) return;
        try {
            if (el.matches(":popover-open")) el.hidePopover();
        } catch (err) {
            // ignore
        }
        el.removeAttribute("popover");
    };

    const ensurePickerBackdrop = () => {
        let backdrop = document.getElementById("bento-picker-backdrop");
        if (!backdrop) {
            backdrop = document.createElement("div");
            backdrop.id = "bento-picker-backdrop";
            backdrop.className = "bento-picker-backdrop";
            backdrop.setAttribute("aria-hidden", "true");
            if (supportsTopLayerPopover) {
                backdrop.setAttribute("popover", "manual");
            }
            document.body.appendChild(backdrop);
        }
        if (backdrop.dataset.bound !== "true") {
            backdrop.dataset.bound = "true";
            backdrop.addEventListener("click", (e) => {
                e.stopPropagation();
                closeAllPickers();
            });
        }
        return backdrop;
    };

    const clearRaisedAncestors = () => {
        document.querySelectorAll(".has-open-picker-sheet, .has-open-picker-sheet--rel").forEach((el) => {
            el.classList.remove("has-open-picker-sheet", "has-open-picker-sheet--rel");
        });
    };

    const syncPickerOverlay = () => {
        const isMobile = isMobileSheetViewport();
        const openPickers = Array.from(document.querySelectorAll(".bento-picker[open]"));
        const hasSheet = isMobile && openPickers.length > 0;

        // Dọn thuộc tính popover trên các picker đã đóng hoặc khi chuyển về Desktop
        document.querySelectorAll(".bento-picker__popover[popover]").forEach((el) => {
            const owner = el.closest(".bento-picker");
            if (!isMobile || !owner || !owner.hasAttribute("open")) {
                releaseTopLayerPopover(el);
            }
        });

        clearRaisedAncestors();

        if (supportsTopLayerPopover) {
            const backdrop =
                document.getElementById("bento-picker-backdrop") || (hasSheet ? ensurePickerBackdrop() : null);

            if (hasSheet) {
                const activePopovers = openPickers
                    .map((p) => p.querySelector(":scope > .bento-picker__popover"))
                    .filter(Boolean);

                // Luôn đưa backdrop vào Top Layer TRƯỚC để Bottom Sheet nằm đè phía trên tuyệt đối
                if (backdrop && !backdrop.matches(":popover-open")) {
                    activePopovers.forEach((pop) => {
                        try {
                            if (pop.matches(":popover-open")) pop.hidePopover();
                        } catch (err) {
                            // ignore
                        }
                    });
                    try {
                        backdrop.showPopover();
                    } catch (err) {
                        // ignore
                    }
                }

                activePopovers.forEach((pop) => {
                    if (pop.getAttribute("popover") !== "manual") {
                        pop.setAttribute("popover", "manual");
                    }
                    if (!pop.matches(":popover-open")) {
                        try {
                            pop.showPopover();
                        } catch (err) {
                            // ignore
                        }
                    }
                });
            } else if (backdrop) {
                try {
                    if (backdrop.matches(":popover-open")) backdrop.hidePopover();
                } catch (err) {
                    // ignore
                }
                backdrop.classList.remove("is-active");
            }
        } else {
            const needsGlobalBackdrop =
                hasSheet && openPickers.some((p) => !p.closest("[role='dialog'], .converter-modal, .tuvi-modal"));

            if (hasSheet) {
                openPickers.forEach((p) => {
                    let cur = p.parentElement;
                    while (cur && cur !== document.body && cur !== document.documentElement) {
                        const cs = window.getComputedStyle(cur);
                        const createsContext =
                            cs.zIndex !== "auto" ||
                            cs.isolation === "isolate" ||
                            cs.transform !== "none" ||
                            cs.filter !== "none" ||
                            cs.backdropFilter !== "none" ||
                            cs.contain !== "none" ||
                            Number(cs.opacity) < 1;

                        if (createsContext && cs.display !== "contents") {
                            cur.classList.add("has-open-picker-sheet");
                            if (cs.position === "static") {
                                cur.classList.add("has-open-picker-sheet--rel");
                            }
                        }
                        cur = cur.parentElement;
                    }
                });
            }

            const backdrop =
                document.getElementById("bento-picker-backdrop") ||
                (needsGlobalBackdrop ? ensurePickerBackdrop() : null);
            if (backdrop) {
                backdrop.classList.toggle("is-active", needsGlobalBackdrop);
            }
        }

        document.documentElement.classList.toggle("is-picker-sheet-open", hasSheet);
        document.body.classList.toggle("is-picker-sheet-open", hasSheet);
    };

    const getYearCanChi = (year) => {
        const can = window.LunarEngine?.THIEN_CAN || CAN_FALLBACK;
        const chi = window.LunarEngine?.DIA_CHI || CHI_FALLBACK;
        return `${can[(((year + 6) % 10) + 10) % 10]} ${chi[(((year + 8) % 12) + 12) % 12]}`;
    };

    const closeAllPickers = (exceptEl = null) => {
        document.querySelectorAll(".bento-picker[open]").forEach((picker) => {
            if (picker !== exceptEl) {
                picker.removeAttribute("open");
                picker.querySelector("summary")?.setAttribute("aria-expanded", "false");
            }
        });
        syncPickerOverlay();
    };

    const bindPickerElements = (scope = document) => {
        const root = scope && typeof scope.querySelectorAll === "function" ? scope : document;
        root.querySelectorAll(".bento-picker").forEach((picker) => {
            if (picker.dataset.pickerBound === "true") return;
            picker.dataset.pickerBound = "true";

            const summary = picker.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(picker.open));

            picker.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(picker.open));
                if (picker.open) {
                    closeAllPickers(picker);
                    window.dispatchEvent(
                        new CustomEvent("ui:close-overlays", { detail: { except: "bento-picker", source: picker } }),
                    );
                    const searchInput = picker.querySelector("[data-picker-search]");
                    if (searchInput && canAutoFocusSearch()) {
                        setTimeout(() => searchInput.focus(), 30);
                    }
                }
                syncPickerOverlay();
            });
        });
    };

    if (!window.__bentoPickerGlobalBound) {
        window.__bentoPickerGlobalBound = true;

        document.addEventListener("click", (e) => {
            const path = typeof e.composedPath === "function" ? e.composedPath() : [];
            const insidePicker =
                path.some((node) => node instanceof Element && node.classList?.contains("bento-picker")) ||
                Boolean(e.target?.closest?.(".bento-picker"));
            if (!insidePicker) {
                closeAllPickers();
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "bento-picker") {
                closeAllPickers();
            }
        });

        window.addEventListener("resize", syncPickerOverlay);

        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const openPickers = Array.from(document.querySelectorAll(".bento-picker[open]"));
            if (!openPickers.length) return;
            const lastOpen = openPickers[openPickers.length - 1];
            closeAllPickers();
            lastOpen.querySelector("summary")?.focus();
        });
    }

    const syncSegmented = (target, activeIndex) => {
        const container = typeof target === "string" ? document.getElementById(target) : target;
        if (!container) return;
        const items = Array.from(container.querySelectorAll(".segmented-control__item"));
        if (!items.length) return;
        const safeIdx = Math.max(0, Math.min(items.length - 1, Number(activeIndex) || 0));

        container.style.setProperty("--seg-count", String(items.length));
        container.style.setProperty("--seg-index", String(safeIdx));

        items.forEach((el, idx) => {
            const isActive = idx === safeIdx;
            el.classList.toggle("is-active", isActive);
            if (el.getAttribute("role") === "tab") {
                el.setAttribute("aria-selected", String(isActive));
            } else if (el.tagName === "A") {
                if (isActive) el.setAttribute("aria-current", "page");
                else el.removeAttribute("aria-current");
            } else {
                el.setAttribute("aria-pressed", String(isActive));
            }
        });
    };

    const renderDaysHtml = ({ selectedDay, maxDays, totalSlots = 31, dataAttr = "data-picker-day" }) => {
        let html = "";
        for (let d = 1; d <= totalSlots; d++) {
            const isSel = d === selectedDay;
            const isDisabled = d > maxDays;
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${d}" ${isDisabled ? "disabled" : ""} class="bento-picker__option ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
        }
        return html;
    };

    const renderMonthsHtml = ({ selectedMonth, metaList = [], dataAttr = "data-picker-month" }) => {
        let html = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === selectedMonth;
            const sub = metaList[m - 1] ? `<small>${escapeHtml(metaList[m - 1])}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${m}" class="${cls} ${isSel ? "is-selected" : ""}"><span>Tháng ${pad(m)}</span>${sub}</button></li>`;
        }
        return html;
    };

    const renderYearsHtml = ({
        selectedYear,
        startYear,
        minYear = 1900,
        maxYear = 2100,
        query = "",
        getSubLabel = null,
        dataAttr = "data-picker-year",
    }) => {
        const q = String(query || "").trim();
        const qSlug = toSlug(q);

        const buildItem = (y) => {
            const isSel = y === selectedYear;
            const subText = typeof getSubLabel === "function" ? getSubLabel(y) : "";
            const sub = subText ? `<small>${escapeHtml(subText)}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            return `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${y}" class="${cls} ${isSel ? "is-selected" : ""}"><span>${y}</span>${sub}</button></li>`;
        };

        if (q) {
            const matches = [];
            for (let y = minYear; y <= maxYear; y++) {
                const subText = typeof getSubLabel === "function" ? getSubLabel(y) : getYearCanChi(y);
                if (String(y).includes(q) || (qSlug && toSlug(subText).includes(qSlug))) {
                    matches.push(y);
                    if (matches.length >= 12) break;
                }
            }
            if (!matches.length) {
                return `<li class="bento-picker__full-row"><button type="button" class="bento-picker__option bento-picker__option--dashed" disabled>Không tìm thấy năm "${escapeHtml(q)}"</button></li>`;
            }
            return matches.map(buildItem).join("");
        }

        let html = "";
        for (let y = startYear; y < startYear + 12 && y <= maxYear; y++) {
            html += buildItem(y);
        }
        return html;
    };

    // Bộ chọn Ngày / Tháng / Năm chuẩn .bento-picker (Hướng A)
    const createDatePicker = (containerId, initialDate, onChangeCallback, options = {}) => {
        const container = typeof containerId === "string" ? document.getElementById(containerId) : containerId;
        if (!container) return null;

        const {
            showLabels = false,
            minYear = 1900,
            maxYear = 2100,
            alignYearRight = true,
            size = "",
            dayLabel = "Chọn Ngày",
            monthLabel = "Chọn Tháng",
            yearLabel = "Chọn Năm",
        } = options;

        const baseId = container.id || `bp-${Math.random().toString(36).slice(2, 7)}`;
        const initYear = Math.min(maxYear, Math.max(minYear, Number(initialDate?.year) || new Date().getFullYear()));
        const state = {
            day: Number(initialDate?.day) || 15,
            month: Number(initialDate?.month) || 1,
            year: initYear,
            mode: initialDate?.mode === "lunar" ? "lunar" : "solar",
            isLeap: Boolean(initialDate?.isLeap),
            yearStart: Math.max(minYear, Math.min(maxYear - 11, Math.floor(initYear / 12) * 12)),
        };

        const dayListId = `${baseId}-day-list`;
        const monthListId = `${baseId}-month-list`;
        const yearListId = `${baseId}-year-list`;
        const sizeClass = size === "sm" ? " bento-picker--sm" : "";

        const buildYearOptionsHtml = (searchRaw = "") => {
            state.yearStart = Math.max(minYear, Math.min(maxYear - 11, state.yearStart));
            return renderYearsHtml({
                selectedYear: state.year,
                startYear: state.yearStart,
                minYear,
                maxYear,
                query: searchRaw,
                getSubLabel: getYearCanChi,
                dataAttr: "data-bp-year",
            });
        };

        const render = (focusKind = "") => {
            const maxDays = state.mode === "lunar" ? 30 : new Date(state.year, state.month, 0).getDate();
            if (state.day > maxDays) state.day = maxDays;
            if (state.day < 1) state.day = 1;

            const daysHtml = renderDaysHtml({
                selectedDay: state.day,
                maxDays,
                totalSlots: maxDays,
                dataAttr: "data-bp-day",
            });

            const monthMetaList = state.mode === "lunar" ? LUNAR_MONTH_META : SOLAR_MONTH_META;
            const monthHeadTitle =
                state.mode === "lunar" ? "Chọn tháng Âm lịch (1 – 12)" : "Chọn tháng Dương lịch (1 – 12)";

            const monthsHtml = renderMonthsHtml({
                selectedMonth: state.month,
                metaList: monthMetaList,
                dataAttr: "data-bp-month",
            });

            const yearsHtml = buildYearOptionsHtml("");
            const monthLabelText = `Tháng ${pad(state.month)}${state.mode === "lunar" && state.isLeap ? " (Nhuận)" : ""}`;
            const yearRangeText = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;

            const dayDetails = `
                <details class="bento-picker${sizeClass}" data-bp-kind="day">
                    <summary class="bento-picker__summary" aria-label="Chọn ngày, hiện tại Ngày ${pad(state.day)}" aria-expanded="false" aria-controls="${dayListId}">
                        <span class="bento-picker__summary-text">Ngày ${pad(state.day)}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow icon" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--days">
                        <div class="bento-picker__head">Chọn ngày trong tháng</div>
                        <ul class="bento-picker__grid bento-picker__grid--days" id="${dayListId}" role="listbox" aria-label="Danh sách ngày">${daysHtml}</ul>
                    </div>
                </details>
            `;

            const monthDetails = `
                <details class="bento-picker${sizeClass}" data-bp-kind="month">
                    <summary class="bento-picker__summary" aria-label="Chọn tháng, hiện tại ${monthLabelText}" aria-expanded="false" aria-controls="${monthListId}">
                        <span class="bento-picker__summary-text">${monthLabelText}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow icon" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--months">
                        <div class="bento-picker__head">${monthHeadTitle}</div>
                        <ul class="bento-picker__grid bento-picker__grid--months" id="${monthListId}" role="listbox" aria-label="Danh sách tháng">${monthsHtml}</ul>
                    </div>
                </details>
            `;

            const yearDetails = `
                <details class="bento-picker${sizeClass}" data-bp-kind="year">
                    <summary class="bento-picker__summary" aria-label="Chọn năm, hiện tại Năm ${state.year}" aria-expanded="false" aria-controls="${yearListId}">
                        <span class="bento-picker__summary-text">Năm ${state.year}</span>
                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-picker__arrow icon" />
                    </summary>
                    <div class="bento-picker__popover bento-picker__popover--years${alignYearRight ? " bento-picker__popover--align-right" : ""}">
                        <div class="bento-picker__search-wrap">
                            <input
                                type="search"
                                class="bento-picker__search"
                                data-picker-search
                                data-bp-year-search
                                placeholder="Gõ năm hoặc Can Chi (vd: 1987, Bính Ngọ)..."
                                aria-label="Tìm nhanh năm theo số hoặc Can Chi"
                            />
                        </div>
                        <div class="bento-picker__nav" data-bp-year-nav>
                            <button type="button" class="bento-picker__step" data-bp-yrange="-12" aria-label="Lùi 12 năm"><i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i></button>
                            <span class="bento-picker__range" data-bp-year-range>${yearRangeText}</span>
                            <button type="button" class="bento-picker__step" data-bp-yrange="12" aria-label="Tiến 12 năm"><i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i></button>
                        </div>
                        <ul class="bento-picker__grid bento-picker__grid--years" id="${yearListId}" data-bp-year-grid role="listbox" aria-label="Danh sách năm">${yearsHtml}</ul>
                    </div>
                </details>
            `;

            container.innerHTML = showLabels
                ? `
                    <div class="util-field"><span class="util-field__label">${escapeHtml(dayLabel)}</span>${dayDetails}</div>
                    <div class="util-field"><span class="util-field__label">${escapeHtml(monthLabel)}</span>${monthDetails}</div>
                    <div class="util-field"><span class="util-field__label">${escapeHtml(yearLabel)}</span>${yearDetails}</div>
                `
                : `${dayDetails}${monthDetails}${yearDetails}`;

            bindPickerElements(container);
            // Đóng backdrop & mở khóa cuộn ngay sau khi render() thay thế thẻ <details open>
            syncPickerOverlay();
            if (focusKind) {
                container.querySelector(`details[data-bp-kind="${focusKind}"] > summary`)?.focus();
            }
        };

        const updateYearGridInPlace = (searchVal = "") => {
            const gridEl = container.querySelector("[data-bp-year-grid]");
            const rangeEl = container.querySelector("[data-bp-year-range]");
            const navEl = container.querySelector("[data-bp-year-nav]");
            if (gridEl) gridEl.innerHTML = buildYearOptionsHtml(searchVal);
            if (rangeEl) rangeEl.textContent = `${state.yearStart} – ${Math.min(maxYear, state.yearStart + 11)}`;
            if (navEl) navEl.hidden = Boolean(String(searchVal || "").trim());
        };

        container.addEventListener("input", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput) return;
            updateYearGridInPlace(searchInput.value);
        });

        container.addEventListener("keydown", (e) => {
            const searchInput = e.target.closest("[data-bp-year-search]");
            if (!searchInput || e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = container.querySelector("[data-bp-year-grid] [data-bp-year]");
            if (firstMatch) firstMatch.click();
        });

        container.addEventListener("click", (e) => {
            if (e.target.closest("[data-bp-year-search]")) {
                e.stopPropagation();
                return;
            }

            const rBtn = e.target.closest("[data-bp-yrange]");
            if (rBtn) {
                e.stopPropagation();
                state.yearStart = Math.max(
                    minYear,
                    Math.min(maxYear - 11, state.yearStart + Number(rBtn.dataset.bpYrange)),
                );
                updateYearGridInPlace("");
                return;
            }

            const dBtn = e.target.closest("[data-bp-day]");
            const mBtn = e.target.closest("[data-bp-month]");
            const yBtn = e.target.closest("[data-bp-year]");
            let changedKind = "";

            if (dBtn) {
                state.day = Number(dBtn.dataset.bpDay);
                changedKind = "day";
            } else if (mBtn) {
                state.month = Number(mBtn.dataset.bpMonth);
                changedKind = "month";
            } else if (yBtn) {
                state.year = Number(yBtn.dataset.bpYear);
                state.yearStart = Math.max(minYear, Math.min(maxYear - 11, Math.floor(state.year / 12) * 12));
                changedKind = "year";
            } else {
                return;
            }

            e.stopPropagation();
            render(changedKind);
            if (typeof onChangeCallback === "function") onChangeCallback({ ...state });
        });

        render();

        return {
            getState: () => ({ ...state }),
            setState: (next = {}) => {
                if (next.day !== undefined) state.day = Number(next.day);
                if (next.month !== undefined) state.month = Number(next.month);
                if (next.year !== undefined) {
                    state.year = Math.min(maxYear, Math.max(minYear, Number(next.year)));
                    state.yearStart = Math.max(minYear, Math.min(maxYear - 11, Math.floor(state.year / 12) * 12));
                }
                if (next.mode !== undefined) state.mode = next.mode === "lunar" ? "lunar" : "solar";
                if (next.isLeap !== undefined) state.isLeap = Boolean(next.isLeap);
                render();
            },
        };
    };

    window.BentoPicker = {
        SOLAR_MONTH_META,
        LUNAR_MONTH_META,
        getYearCanChi,
        bind: bindPickerElements,
        closeAll: closeAllPickers,
        syncSegmented,
        renderDaysHtml,
        renderMonthsHtml,
        renderYearsHtml,
        createDatePicker,
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => bindPickerElements(document));
    } else {
        bindPickerElements(document);
    }
    window.addEventListener("template-loaded", () => bindPickerElements(document));
})();
