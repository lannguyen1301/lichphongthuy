// assets/js/bento-picker.js
// Module dùng chung điều phối .bento-picker & .segmented-control cho toàn bộ các trang
(() => {
    const pad = (n) => String(n).padStart(2, "0");

    const closeAllPickers = (exceptEl = null) => {
        document.querySelectorAll(".bento-picker[open]").forEach((picker) => {
            if (picker !== exceptEl) {
                picker.removeAttribute("open");
                picker.querySelector("summary")?.setAttribute("aria-expanded", "false");
            }
        });
    };

    const bindPickerElements = () => {
        document.querySelectorAll(".bento-picker").forEach((picker) => {
            if (picker.dataset.pickerBound === "true") return;
            picker.dataset.pickerBound = "true";

            const summary = picker.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(picker.open));

            picker.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(picker.open));
                if (picker.open) {
                    closeAllPickers(picker);
                    const searchInput = picker.querySelector("[data-picker-search]");
                    if (searchInput) setTimeout(() => searchInput.focus(), 30);
                }
            });
        });
    };

    if (!window.__bentoPickerGlobalBound) {
        window.__bentoPickerGlobalBound = true;

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".bento-picker")) {
                closeAllPickers();
            }
        });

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
        const safeIdx = Math.max(0, Math.min(items.length - 1, Number(activeIndex) || 0));

        container.style.setProperty("--seg-count", String(items.length || 2));
        container.style.setProperty("--seg-index", String(safeIdx));

        items.forEach((btn, idx) => {
            const isActive = idx === safeIdx;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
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
            const sub = metaList[m - 1] ? `<small>${metaList[m - 1]}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${m}" class="${cls} ${isSel ? "is-selected" : ""}"><span>Tháng ${m}</span>${sub}</button></li>`;
        }
        return html;
    };

    const renderYearsHtml = ({
        selectedYear,
        startYear,
        maxYear = 2100,
        getSubLabel = null,
        dataAttr = "data-picker-year",
    }) => {
        let html = "";
        for (let y = startYear; y < startYear + 12 && y <= maxYear; y++) {
            const isSel = y === selectedYear;
            const subText = typeof getSubLabel === "function" ? getSubLabel(y) : "";
            const sub = subText ? `<small>${subText}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${y}" class="${cls} ${isSel ? "is-selected" : ""}"><span>${y}</span>${sub}</button></li>`;
        }
        return html;
    };

    window.BentoPicker = {
        bind: bindPickerElements,
        closeAll: closeAllPickers,
        syncSegmented,
        renderDaysHtml,
        renderMonthsHtml,
        renderYearsHtml,
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindPickerElements);
    } else {
        bindPickerElements();
    }
    window.addEventListener("template-loaded", bindPickerElements);
})();
