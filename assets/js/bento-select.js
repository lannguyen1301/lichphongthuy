// assets/js/bento-select.js
// Component dùng chung toàn site: Custom Select, Date Picker, Time Picker (kèm Con Giáp dưới số giờ) & Year Picker
// Đã vá lỗi văng popover khi bấm nút lùi/tiến (← / →) hoặc chọn giờ làm render() lại DOM bên trong <details>
(() => {
    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const BRANCHES_12 = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const getCanhGio = (h) => BRANCHES_12[Math.floor(((Number(h) + 1) % 24) / 2)];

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

    // ==================== 2. CUSTOM DATE PICKER ====================
    const createDatePicker = (container, { id, date = new Date(), onChange } = {}) => {
        if (!container) return null;
        let selDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        let viewYear = selDate.getFullYear();
        let viewMonth = selDate.getMonth();

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const render = () => {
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

            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}">
                    <span class="bento-ctrl__summary-main">
                        <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="bento-ctrl__icon icon" />
                        <span class="bento-ctrl__text">${pad(selDate.getDate())}/${pad(selDate.getMonth() + 1)}/${selDate.getFullYear()}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--date">
                    <div class="bento-ctrl__head">
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-month="-1" aria-label="Tháng trước">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <span>Tháng ${pad(viewMonth + 1)} / ${viewYear}</span>
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-month="1" aria-label="Tháng sau">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__weekdays" aria-hidden="true">
                        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
                    </div>
                    <div class="bento-ctrl__days">${cells.join("")}</div>
                    <div class="bento-ctrl__foot">
                        <button type="button" class="bento-ctrl__foot-btn" data-pick-today="1">Chọn Hôm nay</button>
                        <button type="button" class="bento-ctrl__foot-btn" data-close-ctrl="1">Đóng</button>
                    </div>
                </div>
            `;
        };

        render();
        bindToggleSync(details);

        details.addEventListener("click", (e) => {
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
                render();
            },
        };
    };

    // ==================== 3. CUSTOM TIME PICKER (CON GIÁP NẰM NGAY DƯỚI SỐ GIỜ) ====================
    const createTimePicker = (container, { id, hour = 12, minute = 0, onChange } = {}) => {
        if (!container) return null;
        let selHour = Number(hour);
        let selMinute = Number(minute);

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const scrollSelectedIntoView = () => {
            details.querySelector("[data-pick-hour].is-selected")?.scrollIntoView({ block: "center" });
            details.querySelector("[data-pick-min].is-selected")?.scrollIntoView({ block: "center" });
        };

        const render = () => {
            const curCanh = getCanhGio(selHour);

            const hoursHtml = Array.from({ length: 24 }, (_, h) => {
                const isSel = h === selHour;
                const canh = getCanhGio(h);
                return `
                    <button
                        type="button"
                        class="bento-ctrl__time-btn ${isSel ? "is-selected" : ""}"
                        data-pick-hour="${h}"
                        aria-label="${pad(h)} giờ (Giờ ${canh})"
                    >
                        <strong>${pad(h)}</strong>
                        <small>${canh}</small>
                    </button>
                `;
            }).join("");

            const minsHtml = Array.from({ length: 12 }, (_, idx) => {
                const m = idx * 5;
                const isSel = Math.floor(selMinute / 5) * 5 === m;
                return `
                    <button
                        type="button"
                        class="bento-ctrl__time-btn bento-ctrl__time-btn--min ${isSel ? "is-selected" : ""}"
                        data-pick-min="${m}"
                    >
                        <strong>${pad(m)}</strong>
                    </button>
                `;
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
        bindToggleSync(details, scrollSelectedIntoView);

        details.addEventListener("click", (e) => {
            const hBtn = e.target.closest("[data-pick-hour]");
            if (hBtn) {
                e.stopPropagation();
                selHour = Number(hBtn.dataset.pickHour);
                render();
                requestAnimationFrame(scrollSelectedIntoView);
                if (typeof onChange === "function") onChange(selHour, selMinute);
                return;
            }

            const mBtn = e.target.closest("[data-pick-min]");
            if (mBtn) {
                e.stopPropagation();
                selMinute = Number(mBtn.dataset.pickMin);
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selHour, selMinute);
                return;
            }

            if (e.target.closest("[data-pick-now-time]")) {
                e.stopPropagation();
                const now = new Date();
                selHour = now.getHours();
                selMinute = now.getMinutes();
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selHour, selMinute);
            }
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setTime(h, m) {
                selHour = Number(h);
                selMinute = Number(m);
                render();
            },
        };
    };

    // ==================== 4. CUSTOM YEAR PICKER ====================
    const createYearPicker = (
        container,
        { id, year = new Date().getFullYear(), minYear = 1900, maxYear = 2100, onChange } = {},
    ) => {
        if (!container) return null;
        let selYear = Number(year);
        let rangeStart = Math.floor(selYear / 12) * 12;

        const details = document.createElement("details");
        details.className = "bento-ctrl";
        if (id) details.id = id;

        const render = () => {
            const yearsHtml = Array.from({ length: 12 }, (_, idx) => {
                const y = rangeStart + idx;
                const isSel = y === selYear;
                return `<button type="button" class="bento-ctrl__year-btn ${isSel ? "is-selected" : ""}" data-pick-year="${y}">${y}</button>`;
            }).join("");

            details.innerHTML = `
                <summary class="bento-ctrl__summary" aria-expanded="${details.open}" title="Bấm để chọn hoặc tự nhập năm">
                    <span class="bento-ctrl__summary-main">
                        <span class="bento-ctrl__text">${selYear}</span>
                    </span>
                    <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true" class="bento-ctrl__arrow icon" />
                </summary>
                <div class="bento-ctrl__popover bento-ctrl__popover--year bento-ctrl__popover--right">
                    <input
                        type="number"
                        class="bento-ctrl__search"
                        data-year-input
                        min="${minYear}"
                        max="${maxYear}"
                        placeholder="Nhập năm (${minYear}–${maxYear}) rồi Enter..."
                        value="${selYear}"
                    />
                    <div class="bento-ctrl__head">
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-yr="-12" aria-label="Lùi 12 năm">
                            <i class="ui-ico ui-ico--arrow-left" aria-hidden="true"></i>
                        </button>
                        <span>${rangeStart} – ${rangeStart + 11}</span>
                        <button type="button" class="bento-ctrl__nav-btn" data-nav-yr="12" aria-label="Tiến 12 năm">
                            <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="bento-ctrl__year-grid">${yearsHtml}</div>
                </div>
            `;
        };

        render();
        bindToggleSync(details);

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
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selYear);
            }
        });

        details.addEventListener("keydown", (e) => {
            const input = e.target.closest("[data-year-input]");
            if (!input || e.key !== "Enter") return;
            e.preventDefault();
            e.stopPropagation();
            const val = Number(input.value);
            if (!Number.isNaN(val) && val >= minYear && val <= maxYear) {
                selYear = val;
                rangeStart = Math.floor(selYear / 12) * 12;
                details.removeAttribute("open");
                render();
                if (typeof onChange === "function") onChange(selYear);
            }
        });

        container.innerHTML = "";
        container.appendChild(details);

        return {
            setYear(nextYear) {
                selYear = Math.max(minYear, Math.min(maxYear, Number(nextYear)));
                rangeStart = Math.floor(selYear / 12) * 12;
                render();
            },
        };
    };

    window.BentoControls = {
        createSelect,
        createDatePicker,
        createTimePicker,
        createYearPicker,
    };
})();