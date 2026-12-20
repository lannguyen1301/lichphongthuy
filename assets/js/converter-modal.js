// assets/js/converter-modal.js
// Chuyên trách Bento Modal Đổi Ngày Âm ⇄ Dương (window.LunarEngine + window.BentoPicker):
// - Segmented Control trượt nền mượt (--seg-index) cho 2 chế độ Dương ⇄ Âm (đồng bộ cả nút đảo chiều giữa)
// - Dùng chuẩn .bento-picker (Tháng 2 dòng kèm mùa/Chi, Năm 3 cột kèm Can Chi + ô tìm nhanh năm)
// - Gắn link động cho 4 thẻ thông số (Can chi ngày, Can chi tháng, Nạp âm, Tiết khí) & nhảy ngày tại chỗ
(() => {
    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;
    const MODE_KEYS = ["solar2lunar", "lunar2solar"];

    const CAN_FALLBACK = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const CHI_FALLBACK = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

    const SOLAR_MONTH_META_FB = [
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

    const LUNAR_MONTH_META_FB = [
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

    const getYearCanChi = (year) => {
        if (window.BentoPicker?.getYearCanChi) return window.BentoPicker.getYearCanChi(year);
        const can = window.LunarEngine?.THIEN_CAN || CAN_FALLBACK;
        const chi = window.LunarEngine?.DIA_CHI || CHI_FALLBACK;
        return `${can[(((year + 6) % 10) + 10) % 10]} ${chi[(((year + 8) % 12) + 12) % 12]}`;
    };

    const getYearWindowStart = (year) => {
        const clamped = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(year) || new Date().getFullYear()));
        const start = Math.floor(clamped / 12) * 12;
        return Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, start));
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
        modal?.querySelectorAll("details[open]").forEach((dd) => {
            dd.removeAttribute("open");
            dd.querySelector("summary")?.setAttribute("aria-expanded", "false");
        });
        window.BentoPicker?.closeAll();
    };

    const syncModeTabsUI = (mode) => {
        const tabGroup = document.getElementById("converter-mode-tabs");
        if (!tabGroup) return;

        const safeMode = MODE_KEYS.includes(mode) ? mode : "solar2lunar";
        const activeIdx = MODE_KEYS.indexOf(safeMode);

        if (window.BentoPicker?.syncSegmented) {
            window.BentoPicker.syncSegmented(tabGroup, activeIdx);
            return;
        }

        tabGroup.style.setProperty("--seg-count", String(MODE_KEYS.length));
        tabGroup.style.setProperty("--seg-index", String(activeIdx));
        tabGroup.querySelectorAll("[data-convert-mode]").forEach((btn, idx) => {
            const isMatch = idx === activeIdx;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-selected", String(isMatch));
        });
    };

    const toggleConverterModal = (forceOpen = null) => {
        const modal = document.getElementById("converter-modal");
        const triggerBtn = document.getElementById("widget-trigger-btn");
        if (!modal) return;

        const isCurrentlyOpen = !modal.hidden;
        const shouldOpen = forceOpen !== null ? Boolean(forceOpen) : !isCurrentlyOpen;
        if (shouldOpen === isCurrentlyOpen) return;

        if (shouldOpen) {
            window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "converter-modal" } }));
            lastFocusedBeforeModal = document.activeElement;
            syncModeTabsUI(convertMode);
        } else {
            closeModalDropdowns(modal);
        }

        modal.hidden = !shouldOpen;

        if (triggerBtn) {
            triggerBtn.classList.toggle("is-active", shouldOpen);
            triggerBtn.setAttribute("aria-expanded", String(shouldOpen));
        }

        document.documentElement.classList.toggle("is-converter-modal-open", shouldOpen);
        document.body.classList.toggle("is-converter-modal-open", shouldOpen);

        if (shouldOpen) {
            document.getElementById("converter-modal-close")?.focus();
        } else if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    window.openConverterModal = toggleConverterModal;

    const buildYearGridHtml = (query = "") => {
        if (window.BentoPicker?.renderYearsHtml) {
            return window.BentoPicker.renderYearsHtml({
                selectedYear: selectedInputYear,
                startYear: yearGridStart,
                minYear: MIN_YEAR,
                maxYear: MAX_YEAR,
                query,
                getSubLabel: getYearCanChi,
                dataAttr: "data-conv-year",
            });
        }

        const q = String(query || "").trim();
        const qSlug = toSlug(q);
        const buildItem = (y) => {
            const isSel = y === selectedInputYear;
            return `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-year="${y}" class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}"><span>${y}</span><small>${escapeHtml(getYearCanChi(y))}</small></button></li>`;
        };

        if (q) {
            const matches = [];
            for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
                if (String(y).includes(q) || (qSlug && toSlug(getYearCanChi(y)).includes(qSlug))) {
                    matches.push(y);
                    if (matches.length >= 12) break;
                }
            }
            if (!matches.length) {
                return `<li class="bento-picker__full-row"><button type="button" class="bento-picker__option bento-picker__option--dashed" disabled>Không tìm thấy năm "${escapeHtml(q)}"</button></li>`;
            }
            return matches.map(buildItem).join("");
        }

        const endYear = Math.min(MAX_YEAR, yearGridStart + 11);
        let html = "";
        for (let y = yearGridStart; y <= endYear; y++) html += buildItem(y);
        return html;
    };

    const updateYearGridInPlace = (searchRaw = "") => {
        const yearListEl = document.getElementById("conv-year-list");
        const navEl = document.getElementById("conv-year-nav");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");

        yearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, yearGridStart));
        const endYear = Math.min(MAX_YEAR, yearGridStart + 11);

        setConvText("conv-year-range-label", `${yearGridStart} – ${endYear}`);
        if (prevRangeBtn) prevRangeBtn.disabled = yearGridStart <= MIN_YEAR;
        if (nextRangeBtn) nextRangeBtn.disabled = endYear >= MAX_YEAR;
        if (navEl) navEl.hidden = Boolean(String(searchRaw || "").trim());
        if (yearListEl) yearListEl.innerHTML = buildYearGridHtml(searchRaw);
    };

    const renderCustomBentoPickers = () => {
        const dayListEl = document.getElementById("conv-day-list");
        const monthListEl = document.getElementById("conv-month-list");
        const yearSearchEl = document.getElementById("conv-year-search");

        if (!dayListEl || !monthListEl) return;

        selectedInputYear = Math.min(
            MAX_YEAR,
            Math.max(MIN_YEAR, Number(selectedInputYear) || new Date().getFullYear()),
        );
        const isLunarMode = convertMode === "lunar2solar";
        const maxDays = isLunarMode ? 30 : new Date(selectedInputYear, selectedInputMonth, 0).getDate();
        if (selectedInputDay > maxDays) selectedInputDay = maxDays;

        setConvText("conv-day-text", `Ngày ${pad(selectedInputDay)}`);
        setConvText("conv-month-text", `Tháng ${pad(selectedInputMonth)}`);
        setConvText("conv-year-text", `Năm ${selectedInputYear}`);

        setConvText(
            "conv-day-pop-head",
            isLunarMode ? "Chọn ngày Âm lịch (01 – 30)" : `Chọn ngày Dương lịch (01 – ${pad(maxDays)})`,
        );
        setConvText(
            "conv-month-pop-head",
            isLunarMode ? "Chọn tháng Âm lịch (1 – 12)" : "Chọn tháng Dương lịch (1 – 12)",
        );

        // 1. Lưới Ngày chuẩn .bento-picker
        if (window.BentoPicker?.renderDaysHtml) {
            dayListEl.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay: selectedInputDay,
                maxDays,
                totalSlots: maxDays,
                dataAttr: "data-conv-day",
            });
        } else {
            let daysHtml = "";
            for (let d = 1; d <= maxDays; d++) {
                const isSel = d === selectedInputDay;
                daysHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-day="${d}" class="bento-picker__option ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
            }
            dayListEl.innerHTML = daysHtml;
        }

        // 2. Lưới Tháng 2 dòng (Tháng 01..12 + Mùa • Địa Chi) chuẩn .bento-picker
        const metaList = isLunarMode
            ? window.BentoPicker?.LUNAR_MONTH_META || LUNAR_MONTH_META_FB
            : window.BentoPicker?.SOLAR_MONTH_META || SOLAR_MONTH_META_FB;

        if (window.BentoPicker?.renderMonthsHtml) {
            monthListEl.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: selectedInputMonth,
                metaList,
                dataAttr: "data-conv-month",
            });
        } else {
            let monthsHtml = "";
            for (let m = 1; m <= 12; m++) {
                const isSel = m === selectedInputMonth;
                monthsHtml += `<li><button type="button" role="option" aria-selected="${isSel}" data-conv-month="${m}" class="bento-picker__option bento-picker__option--stack ${isSel ? "is-selected" : ""}"><span>Tháng ${pad(m)}</span><small>${escapeHtml(metaList[m - 1] || "")}</small></button></li>`;
            }
            monthListEl.innerHTML = monthsHtml;
        }

        // 3. Lưới Năm 3 cột kèm Can Chi + tìm nhanh
        if (yearSearchEl) yearSearchEl.value = "";
        updateYearGridInPlace("");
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

        window.BentoPicker?.bind(modal);

        const closeBtn = document.getElementById("converter-modal-close");
        const backdrop = document.getElementById("converter-modal-backdrop");
        const dayDropdown = document.getElementById("conv-day-dropdown");
        const monthDropdown = document.getElementById("conv-month-dropdown");
        const yearDropdown = document.getElementById("conv-year-dropdown");
        const yearSearchInput = document.getElementById("conv-year-search");
        const prevRangeBtn = document.getElementById("conv-year-prev-range");
        const nextRangeBtn = document.getElementById("conv-year-next-range");
        const leapToggleBtn = document.getElementById("conv-leap-toggle-btn");
        const leapCheckbox = document.getElementById("conv-leap-checkbox");
        const swapBtn = document.getElementById("conv-swap-direction-btn");
        const todayBtn = document.getElementById("conv-btn-today");
        const jumpBtn = document.getElementById("conv-btn-jump");
        const statsGrid = modal.querySelector(".converter-modal__stats-grid");
        const tabGroup = document.getElementById("converter-mode-tabs");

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

            syncModeTabsUI(convertMode);

            const isLunarInput = convertMode === "lunar2solar";
            setConvText("conv-day-label", isLunarInput ? "Ngày Âm" : "Ngày Dương");
            setConvText("conv-month-label", isLunarInput ? "Tháng Âm" : "Tháng Dương");

            renderCustomBentoPickers();
            runConversionAndRender();
        };

        tabGroup?.addEventListener("click", (e) => {
            const tab = e.target.closest("[data-convert-mode]");
            if (!tab) return;
            switchConvertMode(tab.dataset.convertMode || "solar2lunar");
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
            current.addEventListener("toggle", () => {
                current.querySelector("summary")?.setAttribute("aria-expanded", String(current.open));
                if (current.open) {
                    [dayDropdown, monthDropdown, yearDropdown].forEach((other) => {
                        if (other && other !== current) other.removeAttribute("open");
                    });
                    if (current === yearDropdown) {
                        yearGridStart = getYearWindowStart(selectedInputYear);
                        if (yearSearchInput) yearSearchInput.value = "";
                        updateYearGridInPlace("");
                    }
                }
            });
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
            if (e.target.closest("#conv-year-search")) {
                e.stopPropagation();
                return;
            }
            const btn = e.target.closest("[data-conv-year]");
            if (!btn) return;
            e.stopPropagation();
            selectedInputYear = Number(btn.dataset.convYear);
            yearGridStart = getYearWindowStart(selectedInputYear);
            yearDropdown.removeAttribute("open");
            renderCustomBentoPickers();
            runConversionAndRender();
        });

        yearSearchInput?.addEventListener("input", () => {
            updateYearGridInPlace(yearSearchInput.value);
        });

        yearSearchInput?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#conv-year-list [data-conv-year]");
            if (firstMatch) firstMatch.click();
        });

        if (prevRangeBtn) {
            prevRangeBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                yearGridStart = Math.max(MIN_YEAR, yearGridStart - 12);
                updateYearGridInPlace("");
            };
        }

        if (nextRangeBtn) {
            nextRangeBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                yearGridStart = Math.min(MAX_YEAR - 11, yearGridStart + 12);
                updateYearGridInPlace("");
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
                    document.getElementById("tuvi-board-grid") ||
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

        syncModeTabsUI(convertMode);
        setConverterToToday();
    };

    if (!isModalKeyBound) {
        isModalKeyBound = true;
        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("converter-modal");
            if (e.key === "Escape" && modal && !modal.hidden) {
                const openDd = modal.querySelector("details[open]");
                if (openDd) {
                    e.stopImmediatePropagation();
                    openDd.removeAttribute("open");
                    openDd.querySelector("summary")?.focus();
                    return;
                }
                toggleConverterModal(false);
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            const except = e.detail?.except;
            if (except !== "converter-modal" && except !== "bento-picker") {
                toggleConverterModal(false);
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initConverterModal);
    window.addEventListener("template-loaded", initConverterModal);
})();
