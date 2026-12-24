// assets/js/bento-select.js
// Bộ Control dùng chung toàn site:
// 1. createSelect           — Dropdown lựa chọn tùy biến
// 2. createDatePicker       — Lịch chọn ngày có bấm nhảy nhanh Tháng/Năm (không phải bấm < > mỏi tay)
// 3. createCanhGioPicker    — Bộ chọn 12 Canh Giờ lưới 2×6 chuẩn bazi.html (dùng cho Phi Tinh, Bát Tự, Tử Vi...)
// 4. createTimePicker       — Chọn giờ/phút (hỗ trợ mode: "canhgio" hoặc chi tiết)
// 5. createYearPicker       — Chọn năm hiển thị Can Chi & tìm nhanh theo số năm hoặc Can Chi
// 6. createBirth3ColPicker  — Cụm 3 cột Ngày • Tháng • Năm sinh chuẩn đồng bộ bazi.html
(() => {
    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const normalizeKey = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const STEMS_MOD10 = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
    const BRANCHES_MOD12 = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];
    const BRANCHES_12 = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const CANH_GIO_12 = [
        { idx: 0, hour: 0, branch: "Tý", label: "Giờ Tý", range: "23:00 - 01:00" },
        { idx: 1, hour: 2, branch: "Sửu", label: "Giờ Sửu", range: "01:00 - 03:00" },
        { idx: 2, hour: 4, branch: "Dần", label: "Giờ Dần", range: "03:00 - 05:00" },
        { idx: 3, hour: 6, branch: "Mão", label: "Giờ Mão", range: "05:00 - 07:00" },
        { idx: 4, hour: 8, branch: "Thìn", label: "Giờ Thìn", range: "07:00 - 09:00" },
        { idx: 5, hour: 10, branch: "Tỵ", label: "Giờ Tỵ", range: "09:00 - 11:00" },
        { idx: 6, hour: 12, branch: "Ngọ", label: "Giờ Ngọ", range: "11:00 - 13:00" },
        { idx: 7, hour: 14, branch: "Mùi", label: "Giờ Mùi", range: "13:00 - 15:00" },
        { idx: 8, hour: 16, branch: "Thân", label: "Giờ Thân", range: "15:00 - 17:00" },
        { idx: 9, hour: 18, branch: "Dậu", label: "Giờ Dậu", range: "17:00 - 19:00" },
        { idx: 10, hour: 20, branch: "Tuất", label: "Giờ Tuất", range: "19:00 - 21:00" },
        { idx: 11, hour: 22, branch: "Hợi", label: "Giờ Hợi", range: "21:00 - 23:00" },
    ];

    const getCanChiYear = (year) => {
        const y = Number(year);
        if (!Number.isFinite(y)) return "";
        return `${STEMS_MOD10[((y % 10) + 10) % 10]} ${BRANCHES_MOD12[((y % 12) + 12) % 12]}`;
    };

    const getCanhGioIdx = (h) => Math.floor(((Number(h) + 1) % 24) / 2);
    const getCanhGio = (h) => BRANCHES_12[getCanhGioIdx(h)];

    const closeAllBentoControls = (exceptEl = null) => {
        document.querySelectorAll("details.bento-ctrl[open]").forEach((el) => {
            if (el !== exceptEl) {
                el.removeAttribute("open");
                el.querySelector("summary")?.setAttribute("aria-expanded", "false");
            }
        });
    };

    document.addEventListener("click", (e) => {
        const path = typeof e.composedPath === "function" ? e.composedPath() : [];
        const insideByPath = path.some((node) => node instanceof Element && node.matches("details.bento-ctrl"));
        const inside = insideByPath || Boolean(e.target?.closest?.("details.bento-ctrl"));
        if (!inside) closeAllBentoControls();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllBentoControls();
    });

    window.addEventListener("ui:close-overlays", () => closeAllBentoControls());

    const bindToggleSync = (detailsEl, onOpen = null) => {
        detailsEl.addEventListener("toggle", () => {
            const isOpen = detailsEl.open;
            detailsEl.querySelector("summary")?.setAttribute("aria-expanded", String(isOpen));
            if (isOpen) {
                closeAllBentoControls(detailsEl);
                if (typeof onOpen === "function") requestAnimationFrame(onOpen);
            }
        });
    };

    // ==================== 1. CUSTOM SELECT ====================
    const createSelect = (
        container,
        { id, options = [], value = "", icon = "", alignRight = false, onChange } = {},
    ) => {
        if (!container) return null;
        let currentValue = String(value);

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const render = () => {
            const selected = options.find((o) => String(o.value) === currentValue) || options[0] || { label: "--" };
            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}">
                    <span class="bento-ctrl__summary-main">
                        ${icon ? `<img src="${escapeHtml(icon)}" alt="" aria-hidden="true" class="bento-ctrl__icon icon" />` : ""}
                        <span class="bento-ctrl__text">${escapeHtml(selected.label)}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover ${alignRight ? "bento-ctrl__popover--right" : ""}">
                    <div class="bento-ctrl__list" role="listbox">
                        ${options
                            .map((opt) => {
                                const isSel = String(opt.value) === currentValue;
                                return `
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected="${isSel}"
                                        class="bento-ctrl__option ${isSel ? "is-selected" : ""}"
                                        data-bento-val="${escapeHtml(opt.value)}"
                                    >
                                        <span>${escapeHtml(opt.label)}</span>
                                        ${opt.sub ? `<small>${escapeHtml(opt.sub)}</small>` : ""}
                                    </button>
                                `;
                            })
                            .join("")}
                    </div>
                </div>
            `;
        };

        render();
        bindToggleSync(details, () => {
            details.querySelector(".bento-ctrl__option.is-selected")?.scrollIntoView({ block: "nearest" });
        });

        details.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-bento-val]");
            if (!btn) return;
            e.stopPropagation();
            currentValue = btn.dataset.bentoVal;
            details.removeAttribute("open");
            render();
            if (typeof onChange === "function") onChange(currentValue);
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setValue(nextVal) {
                currentValue = String(nextVal);
                render();
            },
            setOptions(nextOptions, nextVal) {
                options = nextOptions || [];
                if (nextVal !== undefined) currentValue = String(nextVal);
                render();
            },
        };
    };

    // ==================== 2. CUSTOM DATE PICKER (CÓ NHẢY NHANH THÁNG / NĂM) ====================
    const createDatePicker = (container, { id, date = new Date(), alignRight = false, onChange } = {}) => {
        if (!container) return null;
        let selDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        let viewYear = selDate.getFullYear();
        let viewMonth = selDate.getMonth();
        let subView = "days"; // "days" | "months" | "years"
        let yrRangeStart = Math.floor(viewYear / 12) * 12;

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const render = () => {
            let bodyHtml = "";

            if (subView === "months") {
                const monthsHtml = Array.from({ length: 12 }, (_, m) => {
                    const isSel = m === viewMonth;
                    return `<button type="button" class="bento-ctrl__ym-btn ${isSel ? "is-selected" : ""}" data-dp-month="${m}">Tháng ${pad(m + 1)}</button>`;
                }).join("");

                bodyHtml = `
                    <div class="bento-ctrl__head">
                        <button type="button" class="bento-ctrl__nav-btn" data-dp-yr-step="-1" aria-label="Năm trước">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="bento-ctrl__ym-toggle" data-dp-view="years" title="Bấm để chọn năm">
                            Năm ${viewYear} (${getCanChiYear(viewYear)})
                        </button>
                        <button type="button" class="bento-ctrl__nav-btn" data-dp-yr-step="1" aria-label="Năm sau">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__ym-grid">${monthsHtml}</div>
                `;
            } else if (subView === "years") {
                const yearsHtml = Array.from({ length: 12 }, (_, i) => {
                    const y = yrRangeStart + i;
                    const isSel = y === viewYear;
                    return `
                        <button type="button" class="bento-ctrl__year-btn bento-ctrl__year-btn--rich ${isSel ? "is-selected" : ""}" data-dp-year="${y}">
                            <strong>${y}</strong>
                            <small>${getCanChiYear(y)}</small>
                        </button>
                    `;
                }).join("");

                bodyHtml = `
                    <div class="bento-ctrl__head">
                        <button type="button" class="bento-ctrl__nav-btn" data-dp-yr-range="-12" aria-label="Lùi 12 năm">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="bento-ctrl__ym-toggle" data-dp-view="days">
                            ${yrRangeStart} – ${yrRangeStart + 11}
                        </button>
                        <button type="button" class="bento-ctrl__nav-btn" data-dp-yr-range="12" aria-label="Tiến 12 năm">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__year-grid">${yearsHtml}</div>
                `;
            } else {
                const today = new Date();
                const firstDow = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
                const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
                const cells = [];

                for (let i = 0; i < firstDow; i++) {
                    cells.push(`<button type="button" class="bento-ctrl__day-btn is-empty" tabindex="-1"></button>`);
                }
                for (let d = 1; d <= daysInMonth; d++) {
                    const isToday =
                        d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
                    const isSel =
                        d === selDate.getDate() && viewMonth === selDate.getMonth() && viewYear === selDate.getFullYear();
                    const cls = ["bento-ctrl__day-btn", isToday ? "is-today" : "", isSel ? "is-selected" : ""]
                        .filter(Boolean)
                        .join(" ");
                    cells.push(`<button type="button" class="${cls}" data-pick-day="${d}">${d}</button>`);
                }

                bodyHtml = `
                    <div class="bento-ctrl__head">
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-month="-1" aria-label="Tháng trước">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="bento-ctrl__ym-toggle" data-dp-view="months" title="Bấm để nhảy nhanh Tháng / Năm">
                            Tháng ${pad(viewMonth + 1)} / ${viewYear}
                        </button>
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-month="1" aria-label="Tháng sau">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__weekdays" aria-hidden="true">
                        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
                    </div>
                    <div class="bento-ctrl__days">${cells.join("")}</div>
                `;
            }

            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}">
                    <span class="bento-ctrl__summary-main">
                        <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="bento-ctrl__icon icon" />
                        <span class="bento-ctrl__text">${pad(selDate.getDate())}/${pad(selDate.getMonth() + 1)}/${selDate.getFullYear()}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--date ${alignRight ? "bento-ctrl__popover--right" : ""}">
                    ${bodyHtml}
                    <div class="bento-ctrl__foot">
                        <button type="button" class="bento-ctrl__foot-btn" data-pick-today="1">Chọn Hôm nay</button>
                        <button type="button" class="bento-ctrl__foot-btn" data-close-ctrl="1">Đóng</button>
                    </div>
                </div>
            `;
        };

        render();
        bindToggleSync(details, () => {
            if (subView !== "days") {
                subView = "days";
                render();
            }
        });

        details.addEventListener("click", (e) => {
            const viewBtn = e.target.closest("[data-dp-view]");
            if (viewBtn) {
                e.preventDefault();
                e.stopPropagation();
                subView = viewBtn.dataset.dpView;
                yrRangeStart = Math.floor(viewYear / 12) * 12;
                render();
                return;
            }

            const yrStep = e.target.closest("[data-dp-yr-step]");
            if (yrStep) {
                e.preventDefault();
                e.stopPropagation();
                viewYear = Math.max(1900, Math.min(2100, viewYear + Number(yrStep.dataset.dpYrStep)));
                render();
                return;
            }

            const yrRange = e.target.closest("[data-dp-yr-range]");
            if (yrRange) {
                e.preventDefault();
                e.stopPropagation();
                yrRangeStart = Math.max(1900, Math.min(2089, yrRangeStart + Number(yrRange.dataset.dpYrRange)));
                render();
                return;
            }

            const mBtn = e.target.closest("[data-dp-month]");
            if (mBtn) {
                e.stopPropagation();
                viewMonth = Number(mBtn.dataset.dpMonth);
                subView = "days";
                render();
                return;
            }

            const yBtn = e.target.closest("[data-dp-year]");
            if (yBtn) {
                e.stopPropagation();
                viewYear = Number(yBtn.dataset.dpYear);
                subView = "months";
                render();
                return;
            }

            const navBtn = e.target.closest("[data-nav-month]");
            if (navBtn) {
                e.preventDefault();
                e.stopPropagation();
                viewMonth += Number(navBtn.dataset.navMonth);
                if (viewMonth < 0) {
                    viewMonth = 11;
                    viewYear--;
                } else if (viewMonth > 11) {
                    viewMonth = 0;
                    viewYear++;
                }
                render();
                return;
            }

            const dayBtn = e.target.closest("[data-pick-day]");
            if (dayBtn) {
                e.stopPropagation();
                selDate = new Date(viewYear, viewMonth, Number(dayBtn.dataset.pickDay));
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selDate);
                return;
            }

            if (e.target.closest("[data-pick-today]")) {
                e.stopPropagation();
                const now = new Date();
                selDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                viewYear = selDate.getFullYear();
                viewMonth = selDate.getMonth();
                subView = "days";
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selDate);
                return;
            }

            if (e.target.closest("[data-close-ctrl]")) {
                e.stopPropagation();
                details.removeAttribute("open");
            }
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setDate(nextDate) {
                selDate = new Date(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate());
                viewYear = selDate.getFullYear();
                viewMonth = selDate.getMonth();
                subView = "days";
                render();
            },
        };
    };

    // ==================== 3. BỘ CHỌN 12 CANH GIỜ LƯỚI 2x6 CHUẨN BAZI.HTML ====================
    const createCanhGioPicker = (
        container,
        {
            id,
            hour = new Date().getHours(),
            allowUnknown = false,
            unknownLabel = "Chưa rõ giờ sinh",
            unknownSub = "Lập Tam Trụ (3 cột)",
            heading = "Chọn canh giờ (12 Canh Giờ Âm lịch)",
            alignRight = false,
            onChange,
        } = {},
    ) => {
        if (!container) return null;
        let selIdx = hour === null || hour === "" || Number(hour) < 0 ? -1 : getCanhGioIdx(hour);

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const render = () => {
            const activeObj = selIdx >= 0 ? CANH_GIO_12[selIdx] : null;
            const summaryText = activeObj ? `${activeObj.label} (${activeObj.range})` : unknownLabel;

            const unknownHtml = allowUnknown
                ? `
                    <button
                        type="button"
                        class="bento-ctrl__canhgio-unknown ${selIdx === -1 ? "is-selected" : ""}"
                        data-pick-canh="-1"
                    >
                        <strong>${escapeHtml(unknownLabel)}</strong>
                        <span>${escapeHtml(unknownSub)}</span>
                    </button>
                `
                : "";

            const gridHtml = CANH_GIO_12.map(
                (c) => `
                    <button
                        type="button"
                        class="bento-ctrl__canhgio-btn ${c.idx === selIdx ? "is-selected" : ""}"
                        data-pick-canh="${c.idx}"
                    >
                        <strong>${c.label}</strong>
                        <span>${c.range}</span>
                    </button>
                `,
            ).join("");

            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}">
                    <span class="bento-ctrl__summary-main">
                        <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="bento-ctrl__icon icon" />
                        <span class="bento-ctrl__text">${escapeHtml(summaryText)}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--canhgio ${alignRight ? "bento-ctrl__popover--right" : ""}">
                    <div class="bento-ctrl__canhgio-head">
                        <span>${escapeHtml(heading)}</span>
                        <button type="button" class="bento-ctrl__foot-btn" data-pick-canh-now="1">Giờ hiện tại</button>
                    </div>
                    ${unknownHtml}
                    <div class="bento-ctrl__canhgio-grid">${gridHtml}</div>
                </div>
            `;
        };

        render();
        bindToggleSync(details);

        details.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pick-canh]");
            if (btn) {
                e.stopPropagation();
                selIdx = Number(btn.dataset.pickCanh);
                details.removeAttribute("open");
                render();
                const obj = selIdx >= 0 ? CANH_GIO_12[selIdx] : null;
                if (typeof onChange === "function") onChange(obj ? obj.hour : -1, 0, obj);
                return;
            }

            if (e.target.closest("[data-pick-canh-now]")) {
                e.stopPropagation();
                const now = new Date();
                selIdx = getCanhGioIdx(now.getHours());
                details.removeAttribute("open");
                render();
                const obj = CANH_GIO_12[selIdx];
                if (typeof onChange === "function") onChange(now.getHours(), now.getMinutes(), obj);
            }
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setTime(h) {
                selIdx = h === null || h === "" || Number(h) < 0 ? -1 : getCanhGioIdx(h);
                render();
            },
            setCanhIdx(idx) {
                selIdx = Number(idx);
                render();
            },
        };
    };

    // ==================== 4. TIME PICKER (TỰ DÙNG 12 CANH GIỜ KHI mode === "canhgio") ====================
    const createTimePicker = (container, opts = {}) => {
        if (opts.mode === "canhgio") {
            return createCanhGioPicker(container, opts);
        }
        // Mặc định dùng luôn bộ chọn 12 Canh Giờ sạch đẹp không thanh cuộn dọc nếu không yêu cầu exactMinutes
        if (!opts.exactMinutes) {
            return createCanhGioPicker(container, opts);
        }

        if (!container) return null;
        let selHour = Number(opts.hour ?? 12);
        let selMinute = Number(opts.minute ?? 0);

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (opts.id) details.id = opts.id;

        const render = () => {
            const curCanh = getCanhGio(selHour);
            const hoursHtml = Array.from({ length: 24 }, (_, h) => {
                const isSel = h === selHour;
                return `<button type="button" class="bento-ctrl__time-btn ${isSel ? "is-selected" : ""}" data-pick-hour="${h}"><strong>${pad(h)}</strong><small>${getCanhGio(h)}</small></button>`;
            }).join("");

            const minsHtml = Array.from({ length: 12 }, (_, idx) => {
                const m = idx * 5;
                const isSel = Math.floor(selMinute / 5) * 5 === m;
                return `<button type="button" class="bento-ctrl__time-btn bento-ctrl__time-btn--min ${isSel ? "is-selected" : ""}" data-pick-min="${m}"><strong>${pad(m)}</strong></button>`;
            }).join("");

            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}">
                    <span class="bento-ctrl__summary-main">
                        <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="bento-ctrl__icon icon" />
                        <span class="bento-ctrl__text">${pad(selHour)}:${pad(selMinute)} • ${curCanh}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--time">
                    <div class="bento-ctrl__head">
                        <span>Giờ ${curCanh} (${pad(selHour)}:${pad(selMinute)})</span>
                        <button type="button" class="bento-ctrl__foot-btn" data-pick-now-time="1">Hiện tại</button>
                    </div>
                    <div class="bento-ctrl__time-cols">
                        <div class="bento-ctrl__time-col">
                            <span>Giờ &amp; Canh (00–23)</span>
                            <div class="bento-ctrl__time-scroll">${hoursHtml}</div>
                        </div>
                        <div class="bento-ctrl__time-col">
                            <span>Phút (00–55)</span>
                            <div class="bento-ctrl__time-scroll bento-ctrl__time-scroll--mins">${minsHtml}</div>
                        </div>
                    </div>
                </div>
            `;
        };

        render();
        bindToggleSync(details);

        details.addEventListener("click", (e) => {
            const hBtn = e.target.closest("[data-pick-hour]");
            if (hBtn) {
                e.stopPropagation();
                selHour = Number(hBtn.dataset.pickHour);
                render();
                if (typeof opts.onChange === "function") opts.onChange(selHour, selMinute);
                return;
            }
            const mBtn = e.target.closest("[data-pick-min]");
            if (mBtn) {
                e.stopPropagation();
                selMinute = Number(mBtn.dataset.pickMin);
                details.removeAttribute("open");
                render();
                if (typeof opts.onChange === "function") opts.onChange(selHour, selMinute);
                return;
            }
            if (e.target.closest("[data-pick-now-time]")) {
                e.stopPropagation();
                const now = new Date();
                selHour = now.getHours();
                selMinute = now.getMinutes();
                details.removeAttribute("open");
                render();
                if (typeof opts.onChange === "function") opts.onChange(selHour, selMinute);
            }
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setTime(h, m = 0) {
                selHour = Number(h);
                selMinute = Number(m);
                render();
            },
        };
    };

    // ==================== 5. YEAR PICKER ĐỒNG BỘ BAZI (KÈM CAN CHI & TÌM NHANH) ====================
    const createYearPicker = (
        container,
        { id, year = new Date().getFullYear(), minYear = 1900, maxYear = 2100, alignRight = true, showPrefix = false, onChange } = {},
    ) => {
        if (!container) return null;
        let selYear = Number(year);
        let rangeStart = Math.floor(selYear / 12) * 12;
        let searchQuery = "";

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const buildYearCells = () => {
            const q = normalizeKey(searchQuery);
            let yearsList = [];

            if (q) {
                for (let y = maxYear; y >= minYear; y--) {
                    const cc = getCanChiYear(y);
                    if (String(y).includes(q) || normalizeKey(cc).includes(q)) {
                        yearsList.push(y);
                        if (yearsList.length >= 12) break;
                    }
                }
            } else {
                for (let idx = 0; idx < 12; idx++) {
                    const y = rangeStart + idx;
                    if (y >= minYear && y <= maxYear) yearsList.push(y);
                }
            }

            if (!yearsList.length) {
                return `<div class="bento-ctrl__empty">Không thấy năm khớp "${escapeHtml(searchQuery)}"</div>`;
            }

            return yearsList
                .map((y) => {
                    const isSel = y === selYear;
                    return `
                        <button type="button" class="bento-ctrl__year-btn bento-ctrl__year-btn--rich ${isSel ? "is-selected" : ""}" data-pick-year="${y}">
                            <strong>${y}</strong>
                            <small>${getCanChiYear(y)}</small>
                        </button>
                    `;
                })
                .join("");
        };

        const render = () => {
            const summaryLabel = showPrefix ? `Năm ${selYear}` : String(selYear);
            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}" title="Bấm để chọn năm hoặc tìm theo Can Chi">
                    <span class="bento-ctrl__summary-main">
                        <span class="bento-ctrl__text">${escapeHtml(summaryLabel)}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--year ${alignRight ? "bento-ctrl__popover--right" : ""}">
                    <input
                        type="search"
                        class="bento-ctrl__search"
                        data-year-search
                        placeholder="Gõ năm hoặc Can Chi (vd: 1986, Đinh Mùi)..."
                        value="${escapeHtml(searchQuery)}"
                        autocomplete="off"
                    />
                    <div class="bento-ctrl__head" data-year-nav ${searchQuery ? "hidden" : ""}>
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-yr="-12" aria-label="Lùi 12 năm">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <span>${rangeStart} – ${Math.min(maxYear, rangeStart + 11)}</span>
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-yr="12" aria-label="Tiến 12 năm">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__year-grid" data-year-grid>${buildYearCells()}</div>
                </div>
            `;
        };

        render();
        bindToggleSync(details, () => {
            if (searchQuery) {
                searchQuery = "";
                render();
            }
        });

        details.addEventListener("input", (e) => {
            const input = e.target.closest("[data-year-search]");
            if (!input) return;
            searchQuery = input.value;
            const nav = details.querySelector("[data-year-nav]");
            const grid = details.querySelector("[data-year-grid]");
            if (nav) nav.hidden = Boolean(searchQuery.trim());
            if (grid) grid.innerHTML = buildYearCells();
        });

        details.addEventListener("click", (e) => {
            const navBtn = e.target.closest("[data-nav-yr]");
            if (navBtn) {
                e.preventDefault();
                e.stopPropagation();
                rangeStart = Math.max(minYear, Math.min(maxYear - 11, rangeStart + Number(navBtn.dataset.navYr)));
                render();
                return;
            }

            const yBtn = e.target.closest("[data-pick-year]");
            if (yBtn) {
                e.stopPropagation();
                selYear = Number(yBtn.dataset.pickYear);
                rangeStart = Math.floor(selYear / 12) * 12;
                searchQuery = "";
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selYear);
            }
        });

        details.addEventListener("keydown", (e) => {
            const input = e.target.closest("[data-year-search]");
            if (!input || e.key !== "Enter") return;
            e.preventDefault();
            e.stopPropagation();
            const firstMatch = details.querySelector("[data-pick-year]");
            if (firstMatch) firstMatch.click();
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setYear(nextYear) {
                selYear = Math.max(minYear, Math.min(maxYear, Number(nextYear)));
                rangeStart = Math.floor(selYear / 12) * 12;
                searchQuery = "";
                render();
            },
        };
    };

    // ==================== 6. BỘ CHỌN NGÀY SINH 3 CỘT CHUẨN BAZI.HTML ====================
    const createBirth3ColPicker = (
        container,
        { idPrefix = "b3c", day = 13, month = 1, year = 1987, minYear = 1900, maxYear = 2100, onChange } = {},
    ) => {
        if (!container) return null;
        let curD = Number(day);
        let curM = Number(month);
        let curY = Number(year);

        container.innerHTML = `
            <div class="bento-3col">
                <div id="${idPrefix}-d"></div>
                <div id="${idPrefix}-m"></div>
                <div id="${idPrefix}-y"></div>
            </div>
        `;

        const buildDayOptions = (m, y) => {
            const maxD = new Date(y, m, 0).getDate();
            if (curD > maxD) curD = maxD;
            return Array.from({ length: maxD }, (_, i) => ({
                value: String(i + 1),
                label: `Ngày ${pad(i + 1)}`,
            }));
        };

        const monthOptions = Array.from({ length: 12 }, (_, i) => ({
            value: String(i + 1),
            label: `Tháng ${pad(i + 1)}`,
        }));

        const emit = () => {
            if (typeof onChange === "function") {
                onChange({ day: curD, month: curM, year: curY, formatted: `${pad(curD)}/${pad(curM)}/${curY}` });
            }
        };

        const dayCtrl = createSelect(container.querySelector(`#${idPrefix}-d`), {
            id: `${idPrefix}-day`,
            options: buildDayOptions(curM, curY),
            value: String(curD),
            onChange: (v) => {
                curD = Number(v);
                emit();
            },
        });

        const monthCtrl = createSelect(container.querySelector(`#${idPrefix}-m`), {
            id: `${idPrefix}-month`,
            options: monthOptions,
            value: String(curM),
            onChange: (v) => {
                curM = Number(v);
                dayCtrl.setOptions(buildDayOptions(curM, curY), String(curD));
                emit();
            },
        });

        const yearCtrl = createYearPicker(container.querySelector(`#${idPrefix}-y`), {
            id: `${idPrefix}-year`,
            year: curY,
            minYear,
            maxYear,
            showPrefix: true,
            alignRight: true,
            onChange: (y) => {
                curY = y;
                dayCtrl.setOptions(buildDayOptions(curM, curY), String(curD));
                emit();
            },
        });

        return {
            getValue: () => ({ day: curD, month: curM, year: curY, formatted: `${pad(curD)}/${pad(curM)}/${curY}` }),
            setDate(d, m, y) {
                curD = Number(d);
                curM = Number(m);
                curY = Number(y);
                dayCtrl.setOptions(buildDayOptions(curM, curY), String(curD));
                monthCtrl.setValue(String(curM));
                yearCtrl.setYear(curY);
            },
        };
    };

    window.BentoControls = {
        CANH_GIO_12,
        getCanChiYear,
        getCanhGio,
        getCanhGioIdx,
        createSelect,
        createDatePicker,
        createCanhGioPicker,
        createTimePicker,
        createYearPicker,
        createBirth3ColPicker,
    };
})();