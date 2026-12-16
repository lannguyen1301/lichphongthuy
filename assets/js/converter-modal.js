// assets/js/converter-modal.js
// Chuyên trách Bento Modal Đổi Ngày Âm ⇄ Dương (window.LunarEngine):
// - Khóa biên năm 1900–2100, khung năm chứa đúng năm đang chọn
// - Đảo chiều Dương ⇄ Âm giữ nguyên cặp ngày tương ứng + gắn data-convert-mode để đổi vị trí 2 thẻ kết quả
// - Gắn link động cho 4 thẻ thông số (Can chi ngày, Can chi tháng, Nạp âm, Tiết khí) + hỗ trợ bàn phím & Ctrl+Click
// - Nhảy ngày tại chỗ cho 6 trang Lịch & quản lý focus bàn phím chuẩn a11y
(() => {
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    let isModalKeyBound = false;
    let convertMode = "solar2lunar";
    let selectedInputDay = 7;
    let selectedInputMonth = 11;
    let selectedInputYear = 2026;
    let yearGridStart = 2020;
    let resolvedSolarDate = { day: 7, month: 11, year: 2026 };
    let resolvedLunarDate = { day: 1, month: 1, year: 2026, leap: 0 };
    let lastFocusedBeforeModal = null;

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

    const getYearWindowStart = (year) => {
        const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));
        const start = Math.floor((clamped - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        return Math.min(start, MAX_YEAR - 11);
    };

    const setConvText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value ?? "";
    };

    const setConvAttr = (id, attr, value) => {
        const el = document.getElementById(id);
        if (el && value !== undefined && value !== null) el.setAttribute(attr, value);
    };

    const VI_SOLAR_MONTH_NAMES = [
        "",
        "Tháng Một",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Mười Hai",
    ];

    const VI_LUNAR_MONTH_NAMES = [
        "",
        "Tháng Giêng",
        "Tháng Hai",
        "Tháng Ba",
        "Tháng Tư",
        "Tháng Năm",
        "Tháng Sáu",
        "Tháng Bảy",
        "Tháng Tám",
        "Tháng Chín",
        "Tháng Mười",
        "Tháng Mười Một",
        "Tháng Chạp",
    ];

    const closeModalDropdowns = (modal) => {
        modal?.querySelectorAll("details[open]").forEach((dd) => dd.removeAttribute("open"));
    };

    const toggleConverterModal = (forceOpen = null) => {
        const modal = document.getElementById("converter-modal");
        const triggerBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        const isCurrentlyOpen = !modal.hidden;
        const shouldOpen = forceOpen !== null ? Boolean(forceOpen) : !isCurrentlyOpen;
        if (shouldOpen === isCurrentlyOpen) return;

        if (shouldOpen) {
            lastFocusedBeforeModal = document.activeElement;
        } else {
            closeModalDropdowns(modal);
        }

        modal.hidden = !shouldOpen;

        if (triggerBtn) {
            triggerBtn.classList.toggle("is-active", shouldOpen);
            triggerBtn.setAttribute("aria-expanded", String(shouldOpen));
        }

        document.body.style.overflow = shouldOpen ? "hidden" : "";

        if (shouldOpen) {
            document.getElementById("converter-modal-close")?.focus();
        } else if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    window.openConverterModal = toggleConverterModal;

    const renderCustomBentoPickers = () => {
        const dayListEl = document.getElementById("conv-day-list");
        const monthListEl = document.getElementById("conv-month-list");
        const yearListEl = document.getElementById("conv-year-list");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");

        if (!dayListEl || !monthListEl || !yearListEl) return;

        selectedInputYear = Math.min(
            MAX_YEAR,
            Math.max(MIN_YEAR, Number(selectedInputYear) || new Date().getFullYear()),
        );
        const maxDays =
            convertMode === "solar2lunar" ? new Date(selectedInputYear, selectedInputMonth, 0).getDate() : 30;

        if (selectedInputDay > maxDays) selectedInputDay = maxDays;

        setConvText("conv-day-text", `Ngày ${pad(selectedInputDay)}`);
        setConvText("conv-month-text", `Tháng ${pad(selectedInputMonth)}`);
        setConvText("conv-year-text", `Năm ${selectedInputYear}`);

        let daysHtml = "";
        for (let d = 1; d <= maxDays; d++) {
            const isSel = d === selectedInputDay;
            daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-day="${d}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
        }
        dayListEl.innerHTML = daysHtml;

        let monthsHtml = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === selectedInputMonth;
            monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-month="${m}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">Tháng ${m}</button></li>`;
        }
        monthListEl.innerHTML = monthsHtml;

        yearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, yearGridStart));
        const endYear = Math.min(MAX_YEAR, yearGridStart + 11);
        setConvText("conv-year-range-label", `${yearGridStart} – ${endYear}`);
        if (prevRangeBtn) prevRangeBtn.disabled = yearGridStart <= MIN_YEAR;
        if (nextRangeBtn) nextRangeBtn.disabled = endYear >= MAX_YEAR;

        let yearsHtml = "";
        for (let y = yearGridStart; y <= endYear; y++) {
            const isSel = y === selectedInputYear;
            yearsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-year="${y}" class="converter-modal__option-btn ${isSel ? "is-selected" : ""}">${y}</button></li>`;
        }
        yearListEl.innerHTML = yearsHtml;
    };

    const syncLeapToggleUI = (lunarLeapFromResult = 0) => {
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const leapStatusText = document.getElementById("conv-leap-status-text");
        if (!leapToggleBtn || !leapCheckbox || !leapStatusText) return;

        if (convertMode === "solar2lunar") {
            leapToggleBtn.classList.add("is-disabled");
            leapToggleBtn.classList.remove("is-active");
            leapCheckbox.checked = Boolean(lunarLeapFromResult);
            leapToggleBtn.setAttribute("aria-pressed", String(Boolean(lunarLeapFromResult)));
            leapStatusText.textContent = lunarLeapFromResult ? "Tự động (Tháng nhuận)" : "Tự động (Tháng thường)";
        } else {
            leapToggleBtn.classList.remove("is-disabled");
            const isChecked = Boolean(leapCheckbox.checked);
            leapToggleBtn.classList.toggle("is-active", isChecked);
            leapToggleBtn.setAttribute("aria-pressed", String(isChecked));
            leapStatusText.textContent = isChecked ? "Đang chọn: Tháng Nhuận" : "Tính theo: Tháng thường";
        }
    };

    // Gắn liên kết động + chuẩn a11y cho 4 thẻ thông số Can chi ngày, Can chi tháng, Nạp âm, Tiết khí
    const syncStatCardLinks = (sDay, sMonth, sYear, info) => {
        const modal = document.getElementById("converter-modal");
        if (!modal) return;
        const cards = modal.querySelectorAll(".converter-modal__stat-card");
        if (!cards.length) return;

        const isoDate = `${sYear}-${pad(sMonth)}-${pad(sDay)}`;
        const dmyStr = `${pad(sDay)}/${pad(sMonth)}/${sYear}`;
        const linkConfigs = [
            {
                href: `./day.html?date=${isoDate}`,
                title: `Mở trang Chi Tiết Ngày ${dmyStr} (${info.dayCanChi})`,
            },
            {
                href: `./index.html?date=${isoDate}`,
                title: `Mở Lịch Tháng ${pad(sMonth)}/${sYear} (${info.monthCanChi})`,
            },
            {
                href: `./utilities.html?napam=${toSlug(info.dayNapAm)}#fengshui`,
                title: `Tra cứu Mệnh ngày ${info.dayNapAm} trong Từ điển Cổ học`,
            },
            {
                href: `./utilities.html?term=${toSlug(info.solarTerm)}#solarterm`,
                title: `Tra cứu Tiết ${info.solarTerm} trong bảng 24 Tiết Khí`,
            },
        ];

        cards.forEach((card, idx) => {
            const cfg = linkConfigs[idx];
            if (!cfg) return;
            card.dataset.convHref = cfg.href;
            card.setAttribute("role", "link");
            card.setAttribute("tabindex", "0");
            card.setAttribute("title", cfg.title);
            card.setAttribute("aria-label", cfg.title);
        });
    };

    const runConversionAndRender = () => {
        if (!window.LunarEngine) return;

        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const isLeapChecked = leapCheckbox?.checked ? 1 : 0;

        let sDay = selectedInputDay;
        let sMonth = selectedInputMonth;
        let sYear = selectedInputYear;

        if (convertMode === "lunar2solar") {
            let converted = window.LunarEngine.convertLunar2Solar(
                selectedInputDay,
                selectedInputMonth,
                selectedInputYear,
                isLeapChecked,
            );
            if (!converted || converted.sDay === 0) {
                if (leapCheckbox) leapCheckbox.checked = false;
                converted = window.LunarEngine.convertLunar2Solar(
                    selectedInputDay,
                    selectedInputMonth,
                    selectedInputYear,
                    0,
                );
            }
            if (converted && converted.sDay > 0) {
                sDay = converted.sDay;
                sMonth = converted.sMonth;
                sYear = converted.sYear;
            }
        }

        resolvedSolarDate = { day: sDay, month: sMonth, year: sYear };
        const info = window.LunarEngine.getFullDayInfo(sDay, sMonth, sYear);
        if (!info) return;

        resolvedLunarDate = {
            day: info.lunarDay,
            month: info.lunarMonth,
            year: info.lunarYear,
            leap: info.lunarLeap ? 1 : 0,
        };

        syncLeapToggleUI(info.lunarLeap);
        syncStatCardLinks(sDay, sMonth, sYear, info);

        setConvText("conv-res-solar", `${pad(sDay)}/${pad(sMonth)}/${sYear}`);
        setConvText("conv-res-weekday", info.bilingualWeekday);
        setConvText(
            "conv-res-solar-full",
            `${VI_SOLAR_MONTH_NAMES[sMonth]} (${info.solarMonthEnLabel}) • Năm ${sYear}`,
        );

        const sizeText = info.isFullMonth ? "Tháng Đủ" : "Tháng Thiếu";
        const leapText = info.lunarLeap ? " • Nhuận" : "";
        setConvText("conv-res-lunar-tag", `Âm lịch • ${sizeText}${leapText}`);

        setConvText("conv-res-lunar", `${pad(info.lunarDay)}/${pad(info.lunarMonth)}/${info.lunarYear}`);
        setConvText("conv-res-year-canchi", `Năm ${info.yearCanChi}`);
        setConvText("conv-res-year-napam", `Mệnh năm: ${info.yearNapAm}`);
        setConvAttr("conv-res-year-zodiac", "src", `./assets/icons/zodiac/${info.yearZodiacFile}.svg`);

        const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
        const monthZodiacPath = `./assets/icons/zodiac/${info.monthZodiacFile}.svg`;

        setConvAttr("conv-icon-day-zodiac", "src", dayZodiacPath);
        setConvAttr("conv-bg-day-zodiac", "src", dayZodiacPath);
        setConvText("conv-res-day-canchi", info.dayCanChi);
        setConvText(
            "conv-res-day-status-sub",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo"
                  : "Ngày Bình Thường",
        );

        setConvAttr("conv-icon-month-zodiac", "src", monthZodiacPath);
        setConvAttr("conv-bg-month-zodiac", "src", monthZodiacPath);
        setConvText("conv-res-month-canchi", info.monthCanChi);
        setConvText(
            "conv-res-month-lunar-sub",
            `${VI_LUNAR_MONTH_NAMES[info.lunarMonth]} (${info.isFullMonth ? "Đủ" : "Thiếu"})`,
        );

        if (info.elementInfo?.icon) {
            setConvAttr("conv-icon-element", "src", `./assets/icons/${info.elementInfo.icon}`);
        }
        setConvText("conv-res-napam", info.dayNapAm);
        setConvText("conv-res-element-sub", info.elementInfo?.label || "");

        setConvText("conv-res-term", info.solarTerm);
        if (info.trucObj) {
            setConvText("conv-res-truc", `Trực ${info.trucObj.name} • ${info.trucObj.short}`);
        }

        const fortunePill = document.getElementById("conv-res-fortune-pill");
        const hoursGrid = document.getElementById("conv-res-hours-grid");

        if (fortunePill) fortunePill.dataset.fortune = info.fortuneStatus || "normal";
        setConvText(
            "conv-res-fortune-title",
            info.fortuneStatus === "good"
                ? "Ngày Hoàng Đạo (Tốt)"
                : info.fortuneStatus === "bad"
                  ? "Ngày Hắc Đạo (Xấu)"
                  : "Ngày Bình Thường",
        );

        if (hoursGrid && Array.isArray(info.goodHourCards)) {
            hoursGrid.innerHTML = info.goodHourCards
                .map((card) => {
                    const shortName = String(card.hourCanChi || "").replace(/^Giờ\s+/i, "");
                    return `
                        <article class="converter-modal__hour-card" title="Giờ Hoàng Đạo: ${escapeHtml(card.hourCanChi)} (${escapeHtml(card.range)})">
                            <div class="converter-modal__hour-top">
                                <span class="converter-modal__hour-dot" aria-hidden="true"></span>
                                <strong class="converter-modal__hour-name">${escapeHtml(shortName)}</strong>
                            </div>
                            <span class="converter-modal__hour-time">${escapeHtml(card.range)}</span>
                            <img
                                src="./assets/icons/zodiac/${escapeHtml(card.icon)}"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__hour-zodiac"
                            />
                        </article>
                    `;
                })
                .join("");
        }
    };

    const setConverterToToday = () => {
        if (!window.LunarEngine) return;
        const now = new Date();
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        if (leapCheckbox) leapCheckbox.checked = false;

        if (convertMode === "solar2lunar") {
            selectedInputDay = now.getDate();
            selectedInputMonth = now.getMonth() + 1;
            selectedInputYear = now.getFullYear();
        } else {
            const lunarToday = window.LunarEngine.convertSolar2Lunar(
                now.getDate(),
                now.getMonth() + 1,
                now.getFullYear(),
            );
            selectedInputDay = lunarToday.lunarDay;
            selectedInputMonth = lunarToday.lunarMonth;
            selectedInputYear = lunarToday.lunarYear;
            if (leapCheckbox) leapCheckbox.checked = Boolean(lunarToday.lunarLeap);
        }

        yearGridStart = getYearWindowStart(selectedInputYear);
        renderCustomBentoPickers();
        runConversionAndRender();
    };

    const initConverterModal = () => {
        const modal = document.getElementById("converter-modal");
        const widgetBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        if (widgetBtn) {
            widgetBtn.onclick = (e) => {
                e.preventDefault();
                toggleConverterModal();
            };
        }

        if (modal.dataset.bound === "true") return;
        modal.dataset.bound = "true";
        modal.dataset.convertMode = convertMode;

        const closeBtn = document.getElementById("converter-modal-close");
        const backdrop = document.getElementById("converter-modal-backdrop");
        const dayDropdown = document.getElementById("conv-day-dropdown");
        const monthDropdown = document.getElementById("conv-month-dropdown");
        const yearDropdown = document.getElementById("conv-year-dropdown");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const swapBtn = document.getElementById("conv-swap-direction-btn");
        const todayBtn = document.getElementById("conv-btn-today");
        const jumpBtn = document.getElementById("conv-btn-jump");
        const statsGrid = modal.querySelector(".converter-modal__stats-grid");
        const tabs = modal.querySelectorAll(".converter-modal__tab");

        if (closeBtn) closeBtn.onclick = () => toggleConverterModal(false);
        if (backdrop) backdrop.onclick = () => toggleConverterModal(false);

        const openStatCardLink = (href, openInNewTab = false) => {
            if (!href) return;
            if (openInNewTab) {
                window.open(href, "_blank", "noopener,noreferrer");
                return;
            }
            toggleConverterModal(false);
            window.location.href = href;
        };

        statsGrid?.addEventListener("click", (e) => {
            const card = e.target.closest(".converter-modal__stat-card[data-conv-href]");
            if (!card) return;
            openStatCardLink(card.dataset.convHref, e.ctrlKey || e.metaKey || e.shiftKey);
        });

        statsGrid?.addEventListener("auxclick", (e) => {
            if (e.button !== 1) return;
            const card = e.target.closest(".converter-modal__stat-card[data-conv-href]");
            if (!card) return;
            e.preventDefault();
            openStatCardLink(card.dataset.convHref, true);
        });

        statsGrid?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const card = e.target.closest(".converter-modal__stat-card[data-conv-href]");
            if (!card) return;
            e.preventDefault();
            openStatCardLink(card.dataset.convHref, e.ctrlKey || e.metaKey);
        });

        const switchConvertMode = (nextMode) => {
            if (nextMode === convertMode) return;
            convertMode = nextMode;
            modal.dataset.convertMode = convertMode;

            // Giữ đúng cặp ngày tương ứng khi đổi chiều Dương ⇄ Âm
            if (convertMode === "lunar2solar") {
                selectedInputDay = resolvedLunarDate.day;
                selectedInputMonth = resolvedLunarDate.month;
                selectedInputYear = resolvedLunarDate.year;
                if (leapCheckbox) leapCheckbox.checked = Boolean(resolvedLunarDate.leap);
            } else {
                selectedInputDay = resolvedSolarDate.day;
                selectedInputMonth = resolvedSolarDate.month;
                selectedInputYear = resolvedSolarDate.year;
                if (leapCheckbox) leapCheckbox.checked = false;
            }
            yearGridStart = getYearWindowStart(selectedInputYear);

            tabs.forEach((t) => {
                const isMatch = t.dataset.convertMode === convertMode;
                t.classList.toggle("is-active", isMatch);
                t.setAttribute("aria-selected", String(isMatch));
            });

            const isLunarInput = convertMode === "lunar2solar";
            setConvText("conv-day-label", isLunarInput ? "Ngày Âm" : "Ngày Dương");
            setConvText("conv-month-label", isLunarInput ? "Tháng Âm" : "Tháng Dương");

            renderCustomBentoPickers();
            runConversionAndRender();
        };

        tabs.forEach((tab) => {
            tab.onclick = () => switchConvertMode(tab.dataset.convertMode || "solar2lunar");
        });

        if (swapBtn) {
            swapBtn.onclick = () => {
                switchConvertMode(convertMode === "solar2lunar" ? "lunar2solar" : "solar2lunar");
            };
        }

        if (leapToggleBtn && leapCheckbox) {
            leapToggleBtn.onclick = () => {
                if (convertMode !== "lunar2solar") return;
                leapCheckbox.checked = !leapCheckbox.checked;
                runConversionAndRender();
            };
        }

        [dayDropdown, monthDropdown, yearDropdown].forEach((current) => {
            if (!current) return;
            current.ontoggle = () => {
                current.querySelector("summary")?.setAttribute("aria-expanded", String(current.open));
                if (current.open) {
                    [dayDropdown, monthDropdown, yearDropdown].forEach((other) => {
                        if (other && other !== current) other.removeAttribute("open");
                    });
                    if (current === yearDropdown) {
                        yearGridStart = getYearWindowStart(selectedInputYear);
                        renderCustomBentoPickers();
                    }
                }
            };
        });

        dayDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-day]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputDay = Number(btn.dataset.convDay);
            dayDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        monthDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-month]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputMonth = Number(btn.dataset.convMonth);
            monthDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        yearDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-conv-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputYear = Number(btn.dataset.convYear);
            yearDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        if (prevRangeBtn) {
            prevRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart = Math.max(MIN_YEAR, yearGridStart - 12);
                renderCustomBentoPickers();
            };
        }

        if (nextRangeBtn) {
            nextRangeBtn.onclick = (e) => {
                e.stopPropagation();
                yearGridStart = Math.min(MAX_YEAR - 11, yearGridStart + 12);
                renderCustomBentoPickers();
            };
        }

        if (todayBtn) todayBtn.onclick = setConverterToToday;

        if (jumpBtn) {
            jumpBtn.onclick = () => {
                const { day, month, year } = resolvedSolarDate;
                toggleConverterModal(false);

                const supportsInPlaceJump = Boolean(
                    document.getElementById("month-cal-grid") ||
                    document.getElementById("day-lucdieu-grid") ||
                    document.getElementById("bazi-pillars-grid") ||
                    document.getElementById("week-cal-app") ||
                    document.getElementById("year-cal-app") ||
                    document.getElementById("festival-cal-app"),
                );

                if (supportsInPlaceJump) {
                    window.dispatchEvent(
                        new CustomEvent("converter-jump-to-date", {
                            detail: { year, month, day },
                        }),
                    );
                    document.getElementById("bloc-media-box")?.scrollIntoView({ behavior: "smooth" });
                } else {
                    window.location.href = `./day.html?date=${year}-${pad(month)}-${pad(day)}`;
                }
            };
        }

        setConverterToToday();
    };

    if (!isModalKeyBound) {
        isModalKeyBound = true;
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("converter-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                toggleConverterModal(false);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initConverterModal);
    window.addEventListener("template-loaded", initConverterModal);
})();
