// assets/js/phitinh-ui.js
// Bộ điều khiển giao diện trang phitinh.html (v1.2):
// - Dùng 100% BentoControls custom (Date Picker, Time Picker 12 Canh Giờ, Select Vận / 24 Sơn, Year Picker tự nhập)
// - Dùng 100% icon vector .pt-sym / .pt-ico (không dùng ký tự thô)
// - Tooltip giải thích nhanh cho người mới khi hover từng ô trên Tinh Bàn 3x3
// - Kết nối sẵn link mở trang luận giải chuyên sâu ./phitinh-detail.html?star=X
(() => {
    const DATA_URL = "./api/phitinh-data.json";
    const USER_STORAGE_KEY = "feng_shui_user_session";

    const ELEMENT_CLASS_MAP = {
        metal: "is-kim",
        wood: "is-moc",
        water: "is-thuy",
        fire: "is-hoa",
        earth: "is-tho",
    };

    const PERIOD_OPTIONS = [
        { value: "9", label: "Vận 9 (2024 – 2043)", sub: "Hiện tại" },
        { value: "8", label: "Vận 8 (2004 – 2023)", sub: "Thổ Vận" },
        { value: "7", label: "Vận 7 (1984 – 2003)", sub: "Kim Vận" },
        { value: "6", label: "Vận 6 (1964 – 1983)", sub: "Kim Vận" },
        { value: "5", label: "Vận 5 (1944 – 1963)", sub: "Trung Vận" },
        { value: "4", label: "Vận 4 (1924 – 1943)", sub: "Mộc Vận" },
        { value: "3", label: "Vận 3 (1904 – 1923)", sub: "Mộc Vận" },
        { value: "2", label: "Vận 2 (1884 – 1903)", sub: "Thổ Vận" },
        { value: "1", label: "Vận 1 (1864 – 1883)", sub: "Thủy Vận" },
    ];

    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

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

    const CANH_GIO_12 = [
        { idx: 0, key: "ty", name: "Tý", range: "23:00 – 01:00", hour: 0 },
        { idx: 1, key: "suu", name: "Sửu", range: "01:00 – 03:00", hour: 2 },
        { idx: 2, key: "dan", name: "Dần", range: "03:00 – 05:00", hour: 4 },
        { idx: 3, key: "mao", name: "Mão", range: "05:00 – 07:00", hour: 6 },
        { idx: 4, key: "thin", name: "Thìn", range: "07:00 – 09:00", hour: 8 },
        { idx: 5, key: "ty_snake", name: "Tỵ", range: "09:00 – 11:00", hour: 10 },
        { idx: 6, key: "ngo", name: "Ngọ", range: "11:00 – 13:00", hour: 12 },
        { idx: 7, key: "mui", name: "Mùi", range: "13:00 – 15:00", hour: 14 },
        { idx: 8, key: "than", name: "Thân", range: "15:00 – 17:00", hour: 16 },
        { idx: 9, key: "dau", name: "Dậu", range: "17:00 – 19:00", hour: 18 },
        { idx: 10, key: "tuat", name: "Tuất", range: "19:00 – 21:00", hour: 20 },
        { idx: 11, key: "hoi", name: "Hợi", range: "21:00 – 23:00", hour: 22 },
    ];

    const getBranchIdxFromHour24 = (h) => Math.floor((((Number(h) || 0) + 1) % 24) / 2);

    const getYearCanChi = (y) => {
        if (!window.LunarEngine) return "";
        return `${window.LunarEngine.THIEN_CAN[(y + 6) % 10]} ${window.LunarEngine.DIA_CHI[(y + 8) % 12]}`;
    };

    let ptData = null;
    let activeMode = "time";
    let activeStarFilter = "all";
    let activeModalStarNum = 9;
    let lastFocusedBeforeModal = null;
    let timeYearGridStart = Math.floor((new Date().getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;

    // Instances của BentoControls cho Tab 2 (Trạch Bàn Nhà Ở)
    let periodSelectCtrl = null;
    let mountainSelectCtrl = null;
    let houseYearCtrl = null;

    const initNow = new Date();
    const timeState = {
        date: initNow,
        hour: initNow.getHours(),
        minute: initNow.getMinutes(),
        branchIdx: getBranchIdxFromHour24(initNow.getHours()),
        layers: { year: true, month: true, day: true, hour: true },
        lastChart: null,
    };

    const houseState = {
        period: 9,
        degree: 180,
        subMode: "auto",
        annualYear: new Date().getFullYear(),
        lastChart: null,
    };

    const pad = (n) => String(n).padStart(2, "0");

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const sym = (name) => `<i class="pt-sym pt-sym--${name}" aria-hidden="true"></i>`;

    const getStarClass = (num) => {
        if (num === 9 || num === 1) return "is-star-prime";
        if (num === 8 || num === 6 || num === 4) return "is-star-good";
        return "is-star-bad";
    };

    const getStarData = (num) => {
        return (
            ptData?.stars?.find((s) => s.num === Number(num)) || {
                num: Number(num),
                name: `Sao ${num}`,
                fullName: `Cửu Tinh số ${num}`,
                hanzi: "",
                element: "earth",
                elementVn: "Thổ",
                trigram: "",
                period9Status: "",
                nature: [1, 4, 6, 8, 9].includes(Number(num)) ? "good" : "bad",
                domain: "",
                keywords: [],
                icon: `./assets/icons/phitinh/star-${num}.svg`,
                cardSvg: "",
                shortDesc: "",
                activate: "",
                remedy: "",
            }
        );
    };

    // ==================== 1. ĐỒNG BỘ URL & THANH TRƯỢT GLIDER ====================
    const syncUrlParams = () => {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("mode", activeMode);

            if (activeMode === "time") {
                const d = timeState.date;
                url.searchParams.set("date", `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
                url.searchParams.set("time", `${pad(timeState.hour)}:${pad(timeState.minute)}`);
                url.searchParams.delete("period");
                url.searchParams.delete("deg");
                url.searchParams.delete("year");
            } else {
                url.searchParams.set("period", String(houseState.period));
                url.searchParams.set("deg", String(houseState.degree));
                url.searchParams.set("year", String(houseState.annualYear));
                url.searchParams.delete("date");
                url.searchParams.delete("time");
            }

            window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua khi chạy file://
        }
    };

    const readInitialUrlParams = () => {
        try {
            const params = new URLSearchParams(window.location.search);
            const mode = params.get("mode");
            if (mode === "house" || mode === "time") activeMode = mode;

            const dateStr = params.get("date");
            if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                const [y, m, d] = dateStr.split("-").map(Number);
                if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
                    timeState.date = new Date(y, m - 1, d);
                }
            }

            const branchParam = params.get("branch");
            const matchedBranch = branchParam ? CANH_GIO_12.find((b) => b.key === branchParam) : null;
            const timeStr = params.get("time");
            if (matchedBranch) {
                timeState.branchIdx = matchedBranch.idx;
                timeState.hour = matchedBranch.hour;
                timeState.minute = 0;
            } else if (timeStr && /^\d{1,2}:\d{2}$/.test(timeStr)) {
                const [h, min] = timeStr.split(":").map(Number);
                if (h >= 0 && h <= 23 && min >= 0 && min <= 59) {
                    timeState.hour = h;
                    timeState.minute = min;
                    timeState.branchIdx = getBranchIdxFromHour24(h);
                }
            }
            timeYearGridStart = Math.floor((timeState.date.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;

            const pParam = Number(params.get("period"));
            if (pParam >= 1 && pParam <= 9) houseState.period = pParam;

            const degParam = params.get("deg");
            if (degParam !== null && degParam !== "" && !Number.isNaN(Number(degParam))) {
                houseState.degree = window.PhiTinhEngine.normDeg(Number(degParam));
            }

            const yrParam = Number(params.get("year"));
            if (yrParam >= 1900 && yrParam <= 2100) houseState.annualYear = yrParam;
        } catch (err) {
            // Mặc định hiện tại
        }
    };

    const updateModeGlider = () => {
        const tabsWrap = document.getElementById("pt-mode-tabs");
        const glider = document.getElementById("pt-mode-glider");
        const activeBtn = tabsWrap?.querySelector(".pt-mode-tabs__btn.is-active");
        if (!tabsWrap || !glider || !activeBtn) return;

        const width = activeBtn.offsetWidth;
        const left = activeBtn.offsetLeft;
        if (width <= 0) return;

        glider.style.width = `${width}px`;
        glider.style.transform = `translate3d(${left}px, 0, 0)`;
        tabsWrap.classList.add("has-glider");
    };

    const switchMode = (nextMode, { shouldSyncUrl = true } = {}) => {
        activeMode = nextMode === "house" ? "house" : "time";

        const timePanel = document.getElementById("pt-panel-time");
        const housePanel = document.getElementById("pt-panel-house");
        if (timePanel) timePanel.hidden = activeMode !== "time";
        if (housePanel) housePanel.hidden = activeMode !== "house";

        document.querySelectorAll("[data-pt-mode]").forEach((btn) => {
            const isAct = btn.dataset.ptMode === activeMode;
            btn.classList.toggle("is-active", isAct);
            btn.setAttribute("aria-selected", String(isAct));
        });

        requestAnimationFrame(updateModeGlider);

        if (activeMode === "time") {
            renderTimeView();
        } else {
            renderHouseView();
            requestAnimationFrame(() => {
                window.BentoUI?.syncPill(document.getElementById("pt-house-sub-seg"), null, { animate: false });
            });
        }

        if (shouldSyncUrl) syncUrlParams();
    };

    // ==================== 2. BỘ CHỌN NGÀY & 12 CANH GIỜ CHUẨN BAZI.HTML + BENTO CONTROLS ====================
    const renderTimeYearGrid = (searchQuery = "") => {
        const yearListEl = document.getElementById("pt-year-list");
        if (!yearListEl || !window.BentoPicker) return;

        const curY = timeState.date.getFullYear();
        const trimmed = String(searchQuery || "").trim();
        timeYearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, timeYearGridStart));
        const rangeEnd = Math.min(MAX_YEAR, timeYearGridStart + 11);

        const rangeLabelEl = document.getElementById("pt-year-range-label");
        const navEl = rangeLabelEl?.closest(".bento-picker__nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        setText("pt-year-range-label", `${timeYearGridStart} – ${rangeEnd}`);

        const prevBtn = document.getElementById("pt-year-prev-range");
        const nextBtn = document.getElementById("pt-year-next-range");
        if (prevBtn) prevBtn.disabled = timeYearGridStart <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = timeYearGridStart >= MAX_YEAR - 11;

        yearListEl.innerHTML = window.BentoPicker.renderYearsHtml({
            selectedYear: curY,
            startYear: timeYearGridStart,
            minYear: MIN_YEAR,
            maxYear: MAX_YEAR,
            query: trimmed,
            getSubLabel: getYearCanChi,
            dataAttr: "data-pt-year",
        });
    };

    const renderTimeBaziPickers = () => {
        const d = timeState.date;
        const curY = d.getFullYear();
        const curM = d.getMonth() + 1;
        const curD = d.getDate();
        const maxDays = new Date(curY, curM, 0).getDate();
        if (curD > maxDays) {
            timeState.date = new Date(curY, curM - 1, maxDays);
        }

        const safeD = timeState.date.getDate();
        const branchObj = CANH_GIO_12[timeState.branchIdx] || CANH_GIO_12[0];

        setText("pt-day-text", `Ngày ${pad(safeD)}`);
        setText("pt-month-text", `Tháng ${curM}`);
        setText("pt-year-text", `Năm ${curY}`);
        setText("pt-hour-text", `Giờ ${branchObj.name} (${branchObj.range})`);

        timeYearGridStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, timeYearGridStart));

        const dayListEl = document.getElementById("pt-day-list");
        const monthListEl = document.getElementById("pt-month-list");
        const yearListEl = document.getElementById("pt-year-list");
        const hourListEl = document.getElementById("pt-hour-list");

        if (dayListEl && window.BentoPicker) {
            dayListEl.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay: safeD,
                maxDays,
                totalSlots: 31,
                dataAttr: "data-pt-day",
            });
        }

        if (monthListEl && window.BentoPicker) {
            monthListEl.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: curM,
                metaList: SOLAR_MONTH_META,
                dataAttr: "data-pt-month",
            });
        }

        renderTimeYearGrid(document.getElementById("pt-year-search")?.value || "");

        if (hourListEl) {
            hourListEl.innerHTML = CANH_GIO_12.map((b) => {
                const isSel = b.idx === timeState.branchIdx;
                return `
                    <li>
                        <button
                            type="button"
                            role="option"
                            aria-selected="${isSel}"
                            data-pt-branch="${b.idx}"
                            class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}"
                        >
                            <span>Giờ ${b.name}</span>
                            <small>${b.range}</small>
                        </button>
                    </li>
                `;
            }).join("");
        }
    };

    const bindTimeBaziPickers = () => {
        window.BentoPicker?.bind();
        const yearSearchInput = document.getElementById("pt-year-search");

        const setSafeDate = (y, m, d) => {
            const safeY = Math.min(MAX_YEAR, Math.max(MIN_YEAR, y));
            const safeM = Math.min(12, Math.max(1, m));
            const maxD = new Date(safeY, safeM, 0).getDate();
            timeState.date = new Date(safeY, safeM - 1, Math.min(d, maxD));
            timeYearGridStart = Math.floor((safeY - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            renderTimeBaziPickers();
            renderTimeView();
            syncUrlParams();
        };

        document.getElementById("pt-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pt-day]");
            if (!btn || btn.disabled) return;
            e.stopPropagation();
            const d = timeState.date;
            window.BentoPicker?.closeAll();
            setSafeDate(d.getFullYear(), d.getMonth() + 1, Number(btn.dataset.ptDay));
        });

        document.getElementById("pt-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pt-month]");
            if (!btn) return;
            e.stopPropagation();
            const d = timeState.date;
            window.BentoPicker?.closeAll();
            setSafeDate(d.getFullYear(), Number(btn.dataset.ptMonth), d.getDate());
        });

        const ptYearDropdown = document.getElementById("pt-year-dropdown");

        ptYearDropdown?.addEventListener("toggle", () => {
            if (ptYearDropdown.open) {
                if (yearSearchInput) yearSearchInput.value = "";
                timeYearGridStart = Math.floor((timeState.date.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                renderTimeYearGrid("");
            }
        });

        ptYearDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pt-year]");
            if (!btn) return;
            e.stopPropagation();
            const d = timeState.date;
            if (yearSearchInput) yearSearchInput.value = "";
            window.BentoPicker?.closeAll();
            setSafeDate(Number(btn.dataset.ptYear), d.getMonth() + 1, d.getDate());
        });

        yearSearchInput?.addEventListener("input", () => {
            renderTimeYearGrid(yearSearchInput.value);
        });

        yearSearchInput?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#pt-year-list [data-pt-year]");
            if (firstMatch) {
                firstMatch.click();
                return;
            }
            const typed = Number(yearSearchInput.value.trim());
            if (Number.isInteger(typed) && typed >= MIN_YEAR && typed <= MAX_YEAR) {
                const d = timeState.date;
                yearSearchInput.value = "";
                window.BentoPicker?.closeAll();
                setSafeDate(typed, d.getMonth() + 1, d.getDate());
            }
        });

        document.getElementById("pt-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            timeYearGridStart = Math.max(MIN_YEAR, timeYearGridStart - 12);
            renderTimeYearGrid("");
        });

        document.getElementById("pt-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            timeYearGridStart = Math.min(MAX_YEAR - 11, timeYearGridStart + 12);
            renderTimeYearGrid("");
        });

        document.getElementById("pt-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pt-branch]");
            if (!btn) return;
            e.stopPropagation();
            const idx = Number(btn.dataset.ptBranch);
            const chosen = CANH_GIO_12[idx] || CANH_GIO_12[0];
            timeState.branchIdx = chosen.idx;
            timeState.hour = chosen.hour;
            timeState.minute = 0;
            window.BentoPicker?.closeAll();
            renderTimeBaziPickers();
            renderTimeView();
            syncUrlParams();
        });
    };

    const initBentoControls = () => {
        renderTimeBaziPickers();
        bindTimeBaziPickers();
        if (!window.BentoControls) return;

        periodSelectCtrl = window.BentoControls.createSelect(document.getElementById("pt-house-period-ctrl"), {
            id: "pt-house-period-bento",
            icon: "./assets/icons/calendarYear.svg",
            options: PERIOD_OPTIONS,
            value: String(houseState.period),
            onChange: (val) => {
                houseState.period = Number(val) || 9;
                renderHouseView();
                syncUrlParams();
            },
        });

        const mountainOpts = (ptData?.mountains24 || []).map((m) => {
            const sit = ptData.mountains24[(m.index + 12) % 24];
            return {
                value: String(m.centerDeg),
                label: `Hướng ${m.name} (${m.centerDeg}°)`,
                sub: `Tọa ${sit.name} • ${m.palaceName}`,
            };
        });

        mountainSelectCtrl = window.BentoControls.createSelect(document.getElementById("pt-house-mountain-ctrl"), {
            id: "pt-house-mountain-bento",
            icon: "./assets/icons/phitinh/luopan-ring.svg",
            options: mountainOpts,
            value: String(houseState.degree),
            alignRight: true,
            onChange: (val) => {
                houseState.degree = window.PhiTinhEngine.normDeg(Number(val) || 0);
                renderHouseView();
                syncUrlParams();
            },
        });

        houseYearCtrl = window.BentoControls.createYearPicker(document.getElementById("pt-house-year-ctrl"), {
            id: "pt-house-year-bento",
            year: houseState.annualYear,
            minYear: 1900,
            maxYear: 2100,
            onChange: (nextYr) => {
                houseState.annualYear = nextYr;
                renderHouseView();
                syncUrlParams();
            },
        });
    };

    // ==================== 3. DẢI CÁ NHÂN HÓA CUNG PHI TỪ PROFILE ====================
    const renderProfileStrip = () => {
        const strip = document.getElementById("pt-profile-strip");
        const textEl = document.getElementById("pt-profile-strip-text");
        const linkEl = document.getElementById("pt-profile-strip-link");
        if (!strip || !textEl || !linkEl) return;

        const cungPhi = window.PhiTinhEngine.getUserCungPhi();
        if (cungPhi) {
            const goodDirNames = cungPhi.goodDirs
                .map((id) => ptData?.palaces?.find((p) => p.id === id)?.shortName || id)
                .join(", ");
            strip.classList.remove("is-guest");
            textEl.innerHTML = `Đang đối chiếu riêng cho <strong>${escapeHtml(cungPhi.name)}</strong> — Cung <strong>${escapeHtml(cungPhi.quai)}</strong> (${escapeHtml(cungPhi.group)} • Hợp hướng: <strong>${escapeHtml(goodDirNames)}</strong>). Các phương vị trùng cát tinh sẽ gắn nhãn <strong>Đại Cát Kép</strong>.`;
            linkEl.innerHTML = `<span>Đổi thông tin Hồ sơ</span>${sym("arrow-right")}`;
            linkEl.href = "./profile.html#info";
        } else {
            strip.classList.add("is-guest");
            textEl.innerHTML = `Đăng nhập và cập nhật ngày sinh tại trang Hồ sơ để hệ thống tự đối chiếu <strong>Cung Phi Bát Trạch</strong> và đánh dấu phương vị <strong>Đại Cát Kép</strong> dành riêng cho bạn.`;
            linkEl.innerHTML = `<span>Đăng nhập / Cá nhân hóa</span>${sym("arrow-right")}`;
            linkEl.href = "./sign-in.html";
        }
    };

    // ==================== 4. RENDER TAB 1: THỜI KHÔNG PHI TINH ====================
    const renderTimeQuickActions = (chart) => {
        const container = document.getElementById("pt-quick-actions");
        if (!container || !chart?.quickActions) return;

        const { wealth, study, danger } = chart.quickActions;

        const buildCard = (kind, tag, cell, headlinePrefix, fallbackDesc) => {
            if (!cell) return "";
            const mainStarNum = timeState.layers.year
                ? cell.stars.year
                : timeState.layers.month
                  ? cell.stars.month
                  : timeState.layers.day
                    ? cell.stars.day
                    : cell.stars.hour;
            const mainStar = getStarData(mainStarNum);
            const comboSummary = cell.ymCombo?.summary || fallbackDesc;
            const doubleBadge = cell.isDoubleLucky ? ` • Đại Cát Kép (${cell.userGoodStarLabel})` : "";

            return `
                <button
                    type="button"
                    class="pt-quick-card pt-quick-card--${kind}"
                    data-open-time-palace="${cell.luoshu}"
                    aria-label="Xem chi tiết phương vị ${escapeHtml(cell.palace.name)}"
                >
                    <div class="pt-quick-card__head">
                        <span class="pt-quick-card__tag">
                            <span class="pt-ico pt-ico--star-${mainStar.num}" aria-hidden="true"></span>
                            <span>${escapeHtml(tag)}</span>
                        </span>
                        <span class="pt-pill">${escapeHtml(cell.palace.trigram || "")}</span>
                    </div>
                    <div>
                        <strong class="pt-quick-card__dir">
                            ${escapeHtml(cell.palace.name)}${escapeHtml(doubleBadge)}
                        </strong>
                        <p class="pt-quick-card__desc">
                            <strong>${escapeHtml(headlinePrefix)}:</strong> Niên ${cell.stars.year} – Nguyệt ${cell.stars.month} (${escapeHtml(mainStar.name)}). ${escapeHtml(comboSummary)}
                        </p>
                    </div>
                    <div class="pt-quick-card__foot">
                        <span>${escapeHtml(cell.palace.rooms || "Phương vị ứng dụng")}</span>
                        <span class="pt-quick-card__cta">
                            <span>Xem chi tiết</span>
                            ${sym("arrow-right")}
                        </span>
                    </div>
                </button>
            `;
        };

        container.innerHTML = [
            buildCard(
                "wealth",
                "Vượng Tài & Hỷ Khánh",
                wealth,
                "Ưu tiên kích hoạt",
                "Phương vị tụ vượng khí tốt nhất cho tài lộc, tiếp khách và ra quyết định quan trọng.",
            ),
            buildCard(
                "study",
                "Văn Xương & Quý Nhân",
                study,
                "Hợp học tập & kết nối",
                "Thích hợp đặt bàn làm việc, học hành, nghiên cứu sáng tạo hoặc trao đổi hợp tác.",
            ),
            buildCard(
                "danger",
                "Phương vị cần giữ tĩnh",
                danger,
                "Tránh động thổ / sửa lớn",
                "Khu vực hội hung tinh (Ngũ Hoàng / Nhị Hắc), nên giữ yên tĩnh và hóa giải nhẹ bằng Kim khí.",
            ),
        ].join("");
    };

    const renderTimeView = () => {
        if (!ptData || !window.PhiTinhEngine) return;

        const chart = window.PhiTinhEngine.buildTimeChart(
            timeState.date,
            timeState.hour,
            timeState.minute,
            ptData,
            timeState.layers,
        );
        timeState.lastChart = chart;

        const d = chart.solar;
        setText(
            "pt-header-summary",
            `Thời Không ${pad(d.day)}/${pad(d.month)}/${d.year} • ${pad(d.hour)}:${pad(d.minute)} (GMT+7) — Tiết ${chart.currentTietName} • ${chart.dunLabel}.`,
        );

        const pillarsEl = document.getElementById("pt-time-pillars");
        if (pillarsEl) {
            pillarsEl.innerHTML = `
                <span class="pt-pillar-chip"><strong>Năm:</strong> ${escapeHtml(chart.pillars.year)}</span>
                <span class="pt-pillar-chip"><strong>Tháng:</strong> ${escapeHtml(chart.pillars.month)}</span>
                <span class="pt-pillar-chip"><strong>Ngày:</strong> ${escapeHtml(chart.pillars.day)}</span>
                <span class="pt-pillar-chip"><strong>Giờ:</strong> ${escapeHtml(chart.pillars.hour)}</span>
                <span class="pt-pillar-chip pt-pillar-chip--accent"><strong>Tiết:</strong> ${escapeHtml(chart.currentTietName)} • ${escapeHtml(chart.dunLabel)}</span>
            `;
        }

        renderTimeQuickActions(chart);

        const boardEl = document.getElementById("pt-time-board");
        if (!boardEl) return;

        const { year: showY, month: showM, day: showD, hour: showH } = timeState.layers;

        boardEl.innerHTML = chart.cells
            .map((cell) => {
                const isCenter = cell.luoshu === 5;
                const cls = [
                    "pt-cell",
                    isCenter ? "is-center" : "",
                    cell.tone === "good" ? "is-good" : "",
                    cell.tone === "danger" ? "is-danger" : "",
                    cell.isDoubleLucky ? "is-double-lucky" : "",
                ]
                    .filter(Boolean)
                    .join(" ");

                const badgeHtml = cell.isDoubleLucky
                    ? `<span class="pt-cell__badge pt-cell__badge--double" title="Hợp ${escapeHtml(cell.userGoodStarLabel)} của bạn và đón Cát tinh">${sym("sparkle")}<span>Đại Cát Kép</span></span>`
                    : cell.isUserGoodDir
                      ? `<span class="pt-cell__badge pt-cell__badge--face">${escapeHtml(cell.userGoodStarLabel)}</span>`
                      : "";

                const yStarData = getStarData(cell.stars.year);
                const mStarData = getStarData(cell.stars.month);
                const comboTitle = cell.ymCombo?.title || `Niên ${cell.stars.year} • Nguyệt ${cell.stars.month}`;
                const tipAdvice =
                    cell.ymCombo?.advice || (yStarData.nature === "good" ? yStarData.activate : yStarData.remedy);

                return `
                    <button
                        type="button"
                        class="${cls}"
                        data-open-time-palace="${cell.luoshu}"
                        aria-label="Cung ${escapeHtml(cell.palace.name)}: Niên ${cell.stars.year}, Nguyệt ${cell.stars.month}, Nhật ${cell.stars.day}, Thời ${cell.stars.hour}. Bấm để xem chi tiết."
                    >
                        <div class="pt-cell__tip" role="tooltip">
                            <strong>${escapeHtml(cell.palace.name)} • ${escapeHtml(comboTitle)}</strong>
                            <p>Niên ${cell.stars.year} (${escapeHtml(yStarData.name)}) gặp Nguyệt ${cell.stars.month} (${escapeHtml(mStarData.name)}). ${escapeHtml(tipAdvice)}</p>
                            <small><span>Bấm ô để xem trọn bộ 4 sao &amp; hóa giải</span>${sym("arrow-right")}</small>
                        </div>

                        <div class="pt-cell__head">
                            <div class="pt-cell__palace">
                                <span class="pt-cell__dir">${escapeHtml(cell.palace.name)}</span>
                                <span class="pt-cell__trigram">${escapeHtml(cell.palace.trigram)} (${cell.luoshu})</span>
                            </div>
                            <div class="pt-cell__badges">${badgeHtml}</div>
                        </div>

                        <div class="pt-cell__stars-4">
                            <div class="pt-cell__star-slot ${getStarClass(cell.stars.year)}" ${showY ? "" : "hidden"}>
                                <small>Niên</small>
                                <strong>${cell.stars.year}</strong>
                            </div>
                            <div class="pt-cell__star-slot ${getStarClass(cell.stars.month)}" ${showM ? "" : "hidden"}>
                                <small>Nguyệt</small>
                                <strong>${cell.stars.month}</strong>
                            </div>
                            <div class="pt-cell__star-slot ${getStarClass(cell.stars.day)}" ${showD ? "" : "hidden"}>
                                <small>Nhật</small>
                                <strong>${cell.stars.day}</strong>
                            </div>
                            <div class="pt-cell__star-slot ${getStarClass(cell.stars.hour)}" ${showH ? "" : "hidden"}>
                                <small>Thời</small>
                                <strong>${cell.stars.hour}</strong>
                            </div>
                        </div>

                        <div class="pt-cell__foot">
                            <span class="pt-cell__combo-name">${escapeHtml(comboTitle)}</span>
                            ${sym("arrow-right")}
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 5. RENDER TAB 2: TINH BÀN NHÀ Ở (24 SƠN • VẬN 1-9) ====================
    const renderHouseView = () => {
        if (!ptData || !window.PhiTinhEngine) return;

        const useSubArg = houseState.subMode === "auto" ? "auto" : houseState.subMode === "thequai";

        const chart = window.PhiTinhEngine.buildHouseChart(
            {
                period: houseState.period,
                degree: houseState.degree,
                useSubstitute: useSubArg,
                annualYear: houseState.annualYear,
            },
            ptData,
        );
        houseState.lastChart = chart;

        const { facing, sitting, offsetDeg, isKiem, isEmptyLine } = chart.resolved;

        const dialEl = document.getElementById("pt-luopan-dial");
        if (dialEl) {
            dialEl.style.transform = `rotate(${chart.resolved.degree}deg)`;
        }

        setText("pt-house-deg-display", `${chart.resolved.degree}°`);
        setText("pt-house-facing-short", `Hướng ${facing.name}`);
        setText(
            "pt-house-axis-title",
            `Tọa ${sitting.name} (${sitting.hanzi}) — Hướng ${facing.name} (${facing.hanzi})`,
        );
        setText("pt-house-chart-type", chart.chartTypeLabel);

        const kiemBadge = document.getElementById("pt-house-kiem-badge");
        if (kiemBadge) {
            const absOff = Math.abs(offsetDeg).toFixed(1);
            if (isEmptyLine) {
                kiemBadge.innerHTML = `${sym("warn")}<span>Sát Không Vong (lệch ${absOff}°)</span>`;
                kiemBadge.className = "pt-pill pt-pill--warn";
            } else if (isKiem) {
                kiemBadge.innerHTML = `${sym("warn")}<span>Kiêm hướng (lệch ${absOff}°)</span>`;
                kiemBadge.className = "pt-pill pt-pill--warn";
            } else {
                kiemBadge.textContent = `Chính hướng (lệch ${absOff}°)`;
                kiemBadge.className = "pt-pill";
            }
        }

        setText(
            "pt-header-summary",
            `${chart.periodLabel} • Tọa ${sitting.name} Hướng ${facing.name} (${chart.resolved.degree}°) — ${chart.chartTypeLabel} • Chồng Lưu Niên ${chart.annualYear}.`,
        );

        // Đồng bộ lại các BentoControls & thanh kéo độ
        periodSelectCtrl?.setValue(String(houseState.period));
        mountainSelectCtrl?.setValue(String(facing.centerDeg));
        houseYearCtrl?.setYear(houseState.annualYear);

        const degInput = document.getElementById("pt-house-deg-input");
        if (degInput && document.activeElement !== degInput) degInput.value = String(chart.resolved.degree);
        const degRange = document.getElementById("pt-house-deg-range");
        if (degRange) degRange.value = String(Math.round(chart.resolved.degree) % 360);

        // Render Cách Cục Trạch Bàn
        const formEl = document.getElementById("pt-house-formations");
        if (formEl) {
            if (!chart.formations.length) {
                formEl.innerHTML = "";
            } else {
                formEl.innerHTML = chart.formations
                    .map(
                        (f) => `
                            <article class="pt-formation-card pt-formation-card--${f.level}">
                                <strong>${sym("sparkle")}<span>${escapeHtml(f.name)}</span></strong>
                                <p>${escapeHtml(f.desc)}</p>
                            </article>
                        `,
                    )
                    .join("");
            }
        }

        const boardEl = document.getElementById("pt-house-board");
        if (!boardEl) return;

        boardEl.innerHTML = chart.cells
            .map((cell) => {
                const isCenter = cell.luoshu === 5;
                const cls = [
                    "pt-cell",
                    isCenter ? "is-center" : "",
                    cell.tone === "good" ? "is-good" : "",
                    cell.tone === "danger" ? "is-danger" : "",
                    cell.isDoubleLucky ? "is-double-lucky" : "",
                ]
                    .filter(Boolean)
                    .join(" ");

                const badges = [];
                if (cell.isSittingPalace) badges.push(`<span class="pt-cell__badge pt-cell__badge--sit">Tọa</span>`);
                if (cell.isFacingPalace) badges.push(`<span class="pt-cell__badge pt-cell__badge--face">Hướng</span>`);
                if (cell.isDoubleLucky) {
                    badges.push(
                        `<span class="pt-cell__badge pt-cell__badge--double">${sym("sparkle")}<span>Đại Cát Kép</span></span>`,
                    );
                }

                const comboTitle = cell.mfCombo?.title || `Sơn ${cell.stars.mountain} • Hướng ${cell.stars.facing}`;
                const tipAdvice =
                    cell.mfCombo?.advice || "Bấm vào cung để xem chi tiết tương tác Sơn – Hướng – Lưu Niên.";

                return `
                    <button
                        type="button"
                        class="${cls}"
                        data-open-house-palace="${cell.luoshu}"
                        aria-label="Cung ${escapeHtml(cell.palace.name)}: Sơn tinh ${cell.stars.mountain}, Hướng tinh ${cell.stars.facing}, Vận tinh ${cell.stars.period}, Lưu Niên ${cell.stars.annual}. Bấm để xem chi tiết."
                    >
                        <div class="pt-cell__tip" role="tooltip">
                            <strong>${escapeHtml(cell.palace.name)} • ${escapeHtml(comboTitle)}</strong>
                            <p>Sơn tinh ${cell.stars.mountain} (Nhân đinh) &amp; Hướng tinh ${cell.stars.facing} (Tài lộc). ${escapeHtml(tipAdvice)}</p>
                            <small><span>Bấm ô để đọc trọn bộ luận giải</span>${sym("arrow-right")}</small>
                        </div>

                        <div class="pt-cell__head">
                            <div class="pt-cell__palace">
                                <span class="pt-cell__dir">${escapeHtml(cell.palace.name)}</span>
                                <span class="pt-cell__trigram">${escapeHtml(cell.palace.trigram)} (${cell.luoshu})</span>
                            </div>
                            <div class="pt-cell__badges">${badges.join("")}</div>
                        </div>

                        <div class="pt-cell__house-grid">
                            <div class="pt-cell__house-corner ${getStarClass(cell.stars.mountain)}">
                                <small>Sơn</small>
                                <strong>${cell.stars.mountain}</strong>
                            </div>
                            <div class="pt-cell__house-corner ${getStarClass(cell.stars.facing)}">
                                <small>Hướng</small>
                                <strong>${cell.stars.facing}</strong>
                            </div>
                            <div class="pt-cell__house-center">
                                <span>Vận <strong>${cell.stars.period}</strong></span>
                                <span>LN <strong class="is-annual">${cell.stars.annual}</strong></span>
                            </div>
                        </div>

                        <div class="pt-cell__foot">
                            <span class="pt-cell__combo-name">${escapeHtml(comboTitle)}</span>
                            ${sym("arrow-right")}
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 6. KHO 9 THẺ BÀI CỬU TINH ĐỘNG (.SVG) + POPUP HOVER ====================
    const renderStarCatalog = () => {
        const grid = document.getElementById("pt-star-catalog");
        if (!grid || !ptData?.stars?.length) return;

        const filtered = ptData.stars.filter((s) => {
            if (activeStarFilter === "all") return true;
            return s.nature === activeStarFilter;
        });

        grid.innerHTML = filtered
            .map((star) => {
                const elCls = ELEMENT_CLASS_MAP[star.element] || "";
                const natureLabel = star.nature === "good" ? "Cát tinh" : "Cần hóa giải";
                const actionLabel = star.nature === "good" ? "Kích hoạt" : "Hóa giải";
                const actionText = star.nature === "good" ? star.activate : star.remedy;

                return `
                    <button
                        type="button"
                        class="pt-star-card"
                        data-open-star-num="${star.num}"
                        aria-label="Mở thẻ bài chi tiết ${escapeHtml(star.fullName)}"
                    >
                        <div class="pt-star-card__media">
                            <img
                                src="${escapeHtml(star.cardSvg)}"
                                alt="Thẻ bài ${escapeHtml(star.fullName)} (${escapeHtml(star.hanzi)})"
                                loading="lazy"
                                decoding="async"
                            />
                            <div class="pt-star-card__hover-pop" aria-hidden="true">
                                <span class="pt-star-card__hover-badge pt-star-card__hover-badge--${star.nature}">
                                    ${escapeHtml(star.period9Status)}
                                </span>
                                <strong class="pt-star-card__hover-domain">${escapeHtml(star.domain)}</strong>
                                <p class="pt-star-card__hover-desc">${escapeHtml(star.shortDesc)}</p>
                                <p class="pt-star-card__hover-tip">
                                    <strong>${actionLabel}:</strong> ${escapeHtml(actionText)}
                                </p>
                                <span class="pt-star-card__hover-cta">
                                    <span>Phóng to thẻ &amp; xem chuyên sâu</span>
                                    ${sym("arrow-right")}
                                </span>
                            </div>
                        </div>
                        <div class="pt-star-card__meta">
                            <div class="pt-star-card__name-group">
                                <span class="pt-star-card__ico-box ${elCls}" aria-hidden="true">
                                    <span class="pt-ico pt-ico--star-${star.num}"></span>
                                </span>
                                <div>
                                    <strong class="pt-star-card__title">${pad(star.num)}. ${escapeHtml(star.name)}</strong>
                                    <span class="pt-star-card__sub">${escapeHtml(star.elementVn)} • ${escapeHtml(star.period9Status)}</span>
                                </div>
                            </div>
                            <span class="pt-star-card__nature pt-star-card__nature--${star.nature}">
                                ${natureLabel}
                            </span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 7. QUẢN LÝ 3 MODAL ====================
    const closeAllModals = ({ restoreFocus = true } = {}) => {
        document.querySelectorAll(".pt-modal").forEach((m) => {
            m.hidden = true;
        });
        document.documentElement.classList.remove("is-pt-modal-open");
        document.body.classList.remove("is-pt-modal-open");

        if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    const openModalById = (modalId) => {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        if (!lastFocusedBeforeModal) {
            lastFocusedBeforeModal = document.activeElement;
        }

        document.querySelectorAll(".pt-modal").forEach((m) => {
            if (m.id !== modalId) m.hidden = true;
        });

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: modalId } }));

        modal.hidden = false;
        document.documentElement.classList.add("is-pt-modal-open");
        document.body.classList.add("is-pt-modal-open");
        modal.querySelector(".pt-modal__close")?.focus();
    };

    const openPalaceModal = (mode, luoshu) => {
        const chart = mode === "house" ? houseState.lastChart : timeState.lastChart;
        const cell = chart?.cells?.find((c) => c.luoshu === Number(luoshu));
        if (!cell) return;

        const badge =
            mode === "house"
                ? `Trạch Bàn ${chart.periodLabel} • Cung ${cell.palace.trigram} (${cell.luoshu})`
                : `Thời Không Phi Tinh • Cung ${cell.palace.trigram} (${cell.luoshu})`;

        setText("pt-palace-modal-badge", badge);
        setText("pt-palace-modal-title", `${cell.palace.name} — ${cell.palace.trigram} (${cell.palace.hanzi || ""})`);

        const bodyEl = document.getElementById("pt-palace-modal-body");
        if (!bodyEl) return;

        const starEntries =
            mode === "house"
                ? [
                      { role: "Sơn tinh (Nhân đinh • Sức khỏe)", num: cell.stars.mountain },
                      { role: "Hướng tinh (Tài lộc • Dòng tiền)", num: cell.stars.facing },
                      { role: "Vận tinh (Nền năng lượng)", num: cell.stars.period },
                      { role: `Lưu Niên ${chart.annualYear} (Ngòi kích hoạt)`, num: cell.stars.annual },
                  ]
                : [
                      { role: "Niên tinh (Ảnh hưởng cả năm)", num: cell.stars.year },
                      { role: "Nguyệt tinh (Ảnh hưởng tháng)", num: cell.stars.month },
                      { role: "Nhật tinh (Ảnh hưởng ngày)", num: cell.stars.day },
                      { role: "Thời tinh (Ảnh hưởng canh giờ)", num: cell.stars.hour },
                  ];

        const starsHtml = starEntries
            .map((entry) => {
                const s = getStarData(entry.num);
                const elCls = ELEMENT_CLASS_MAP[s.element] || "";
                return `
                    <button
                        type="button"
                        class="pt-detail-star-btn"
                        data-open-star-num="${s.num}"
                        title="Bấm để mở lá bài động ${escapeHtml(s.fullName)}"
                    >
                        <span class="pt-detail-star-btn__num ${elCls}">${s.num}</span>
                        <span class="pt-detail-star-btn__info">
                            <small>${escapeHtml(entry.role)}</small>
                            <strong>${escapeHtml(s.fullName)} (${escapeHtml(s.elementVn)})</strong>
                            <span><span>${escapeHtml(s.period9Status)} • Soi thẻ bài</span>${sym("arrow-right")}</span>
                        </span>
                    </button>
                `;
            })
            .join("");

        const mainCombo = mode === "house" ? cell.mfCombo : cell.ymCombo;
        const mainComboLabel =
            mode === "house"
                ? `Tương tác Sơn (${cell.stars.mountain}) – Hướng (${cell.stars.facing})`
                : `Tương tác chủ đạo Niên (${cell.stars.year}) – Nguyệt (${cell.stars.month})`;

        const secondaryCombo = mode === "time" ? cell.dhCombo : null;

        const personalBoxHtml = cell.isUserGoodDir
            ? `
                <div class="pt-combo-box pt-combo-box--good">
                    <span class="pt-combo-box__eyebrow">${sym("sparkle")}<span>Đối chiếu Cung Phi cá nhân (${escapeHtml(chart.userCungPhi?.quai || "")})</span></span>
                    <h4>${cell.isDoubleLucky ? "Phương vị Đại Cát Kép dành cho bạn" : `Thuộc nhóm hướng tốt (${escapeHtml(cell.userGoodStarLabel)})`}</h4>
                    <p>
                        ${escapeHtml(cell.palace.name)} là cung <strong>${escapeHtml(cell.userGoodStarLabel)}</strong> trong Bát Trạch của bạn${
                            cell.isDoubleLucky
                                ? ", đồng thời đang hội tụ Cát tinh Vận 9 — rất lý tưởng để ưu tiên ngồi làm việc, tiếp khách hoặc kích hoạt tài khí."
                                : ". Hãy kết hợp tránh kích động nếu đang có hung tinh bay tới."
                        }
                    </p>
                </div>
            `
            : "";

        bodyEl.innerHTML = `
            <div class="pt-detail-stack">
                <p class="pt-control__summary">
                    <strong>Không gian tương ứng:</strong> ${escapeHtml(cell.palace.rooms || "Khu vực theo phương vị từ tâm nhà.")}
                </p>

                <div class="pt-detail-stars">${starsHtml}</div>

                ${
                    mainCombo
                        ? `
                    <div class="pt-combo-box pt-combo-box--${mainCombo.rating}">
                        <span class="pt-combo-box__eyebrow">${escapeHtml(mainComboLabel)}</span>
                        <h4>${escapeHtml(mainCombo.title)}</h4>
                        <p>${escapeHtml(mainCombo.summary)}</p>
                        <div class="pt-combo-box__advice">
                            <strong>Gợi ý ứng dụng:</strong> ${escapeHtml(mainCombo.advice)}
                        </div>
                    </div>
                `
                        : ""
                }

                ${
                    secondaryCombo
                        ? `
                    <div class="pt-combo-box pt-combo-box--${secondaryCombo.rating}">
                        <span class="pt-combo-box__eyebrow">Nhịp ngắn hạn Nhật (${cell.stars.day}) – Thời (${cell.stars.hour})</span>
                        <h4>${escapeHtml(secondaryCombo.title)}</h4>
                        <p>${escapeHtml(secondaryCombo.summary)}</p>
                        <div class="pt-combo-box__advice">
                            <strong>Hành sự trong giờ:</strong> ${escapeHtml(secondaryCombo.advice)}
                        </div>
                    </div>
                `
                        : ""
                }

                ${personalBoxHtml}
            </div>
        `;

        openModalById("pt-palace-modal");
    };

    const preloadedSvgs = new Set();
    const preloadStarSvg = (starNum) => {
        const star = getStarData(window.PhiTinhEngine.normStar(starNum));
        if (!star?.cardSvg || preloadedSvgs.has(star.cardSvg)) return;
        preloadedSvgs.add(star.cardSvg);
        const img = new Image();
        img.decoding = "async";
        img.src = star.cardSvg;
    };

    const swapCardImageSmooth = (frameEl, src, alt) => {
        if (!frameEl) return;
        const currentImg = frameEl.querySelector("img.is-current");
        if (currentImg && currentImg.getAttribute("src") === src) return;

        const nextImg = document.createElement("img");
        nextImg.src = src;
        nextImg.alt = alt;
        nextImg.decoding = "async";
        nextImg.className = "pt-star-showcase__img";

        const finishSwap = () => {
            // Bỏ qua nếu người dùng đã bấm nhanh sang lá khác trước khi lá này tải xong
            if (frameEl.dataset.pendingSrc !== src) return;
            frameEl.appendChild(nextImg);
            requestAnimationFrame(() => {
                nextImg.classList.add("is-current");
                if (currentImg) {
                    setTimeout(() => currentImg.remove(), 220);
                }
            });
        };

        frameEl.dataset.pendingSrc = src;
        if (typeof nextImg.decode === "function") {
            nextImg.decode().then(finishSwap).catch(finishSwap);
        } else {
            nextImg.onload = finishSwap;
            nextImg.onerror = finishSwap;
        }
    };

    const openStarModal = (starNum) => {
        const num = window.PhiTinhEngine.normStar(starNum);
        activeModalStarNum = num;
        const star = getStarData(num);
        const elCls = ELEMENT_CLASS_MAP[star.element] || "";
        const modal = document.getElementById("pt-star-modal");
        const alreadyOpen = Boolean(modal && !modal.hidden);

        setText("pt-star-modal-badge", `${pad(star.num)}/09 • ${star.hanzi} • Hành ${star.elementVn}`);
        setText("pt-star-modal-title", star.fullName);

        const detailLink = document.getElementById("pt-star-detail-link");
        if (detailLink) {
            detailLink.href = `./phitinh-detail.html?star=${star.num}`;
        }

        const bodyEl = document.getElementById("pt-star-modal-body");
        if (!bodyEl) return;

        const kwPills = (star.keywords || [])
            .map((k) => `<span class="pt-pill pt-pill--accent">${escapeHtml(k)}</span>`)
            .join("");

        const infoHtml = `
            <div class="pt-star-showcase__pills">
                <span class="pt-pill ${elCls}">
                    <span class="pt-ico pt-ico--star-${star.num}" aria-hidden="true"></span>
                    <span>Hành ${escapeHtml(star.elementVn)} • Quẻ ${escapeHtml(star.trigram)}</span>
                </span>
                <span class="pt-pill ${star.nature === "good" ? "pt-pill--accent" : "pt-pill--warn"}">
                    <span>Vận 9: ${escapeHtml(star.period9Status)}</span>
                </span>
            </div>

            <p class="pt-star-showcase__desc">${escapeHtml(star.shortDesc)}</p>

            <div class="pt-star-showcase__pills">${kwPills}</div>

            <div class="pt-star-showcase__box pt-star-showcase__box--activate">
                <strong>${sym("sparkle")}<span>Chủ quản &amp; Cách kích hoạt cát khí</span></strong>
                <p><strong>Chủ quản:</strong> ${escapeHtml(star.domain)}.</p>
                <p style="margin-top:0.45rem;">${escapeHtml(star.activate)}</p>
            </div>

            <div class="pt-star-showcase__box pt-star-showcase__box--remedy">
                <strong>${sym("warn")}<span>Lưu ý &amp; Cách hóa giải Ngũ Hành</span></strong>
                <p>${escapeHtml(star.remedy)}</p>
            </div>
        `;

        // Lần đầu mở mới tạo vỏ khung; các lần bấm Sao trước / kế tiếp giữ nguyên khung để crossfade không nháy
        let frameEl = bodyEl.querySelector(".pt-star-showcase__frame");
        let infoEl = bodyEl.querySelector(".pt-star-showcase__info");

        if (!frameEl || !infoEl) {
            bodyEl.innerHTML = `
                <div class="pt-star-showcase__frame"></div>
                <div class="pt-star-showcase__info">${infoHtml}</div>
            `;
            frameEl = bodyEl.querySelector(".pt-star-showcase__frame");
        } else {
            infoEl.innerHTML = infoHtml;
        }

        swapCardImageSmooth(frameEl, star.cardSvg, `Thẻ bài ${star.fullName}`);

        // Preload sẵn 2 sao liền kề để lần bấm tiếp theo chuyển tức thì
        preloadStarSvg(num - 1);
        preloadStarSvg(num + 1);

        if (!alreadyOpen) {
            openModalById("pt-star-modal");
        }
    };

    // ==================== 8. GẮN SỰ KIỆN & KHỞI TẠO ====================
    const bindEvents = () => {
        document.querySelectorAll("[data-pt-mode]").forEach((btn) => {
            btn.addEventListener("click", () => switchMode(btn.dataset.ptMode));
        });

        window.addEventListener("resize", () => requestAnimationFrame(updateModeGlider));

        document.getElementById("pt-prev-day-btn")?.addEventListener("click", () => {
            timeState.date = new Date(
                timeState.date.getFullYear(),
                timeState.date.getMonth(),
                timeState.date.getDate() - 1,
            );
            timeYearGridStart = Math.floor((timeState.date.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            renderTimeBaziPickers();
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-next-day-btn")?.addEventListener("click", () => {
            timeState.date = new Date(
                timeState.date.getFullYear(),
                timeState.date.getMonth(),
                timeState.date.getDate() + 1,
            );
            timeYearGridStart = Math.floor((timeState.date.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            renderTimeBaziPickers();
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-now-btn")?.addEventListener("click", () => {
            const now = new Date();
            timeState.date = now;
            timeState.hour = now.getHours();
            timeState.minute = now.getMinutes();
            timeState.branchIdx = getBranchIdxFromHour24(now.getHours());
            timeYearGridStart = Math.floor((now.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            renderTimeBaziPickers();
            renderTimeView();
            syncUrlParams();
        });

        document.querySelectorAll("[data-layer-toggle]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.layerToggle;
                const activeCount = Object.values(timeState.layers).filter(Boolean).length;
                if (timeState.layers[key] && activeCount <= 1) return;

                timeState.layers[key] = !timeState.layers[key];
                btn.classList.toggle("is-active", timeState.layers[key]);
                btn.setAttribute("aria-pressed", String(timeState.layers[key]));
                renderTimeView();
            });
        });

        document.getElementById("pt-house-deg-range")?.addEventListener("input", (e) => {
            houseState.degree = window.PhiTinhEngine.normDeg(Number(e.target.value) || 0);
            renderHouseView();
        });

        document.getElementById("pt-house-deg-range")?.addEventListener("change", syncUrlParams);

        document.getElementById("pt-house-deg-input")?.addEventListener("input", (e) => {
            const raw = Number(e.target.value);
            if (Number.isNaN(raw)) return;
            houseState.degree = window.PhiTinhEngine.normDeg(raw);
            renderHouseView();
        });

        document.getElementById("pt-house-deg-input")?.addEventListener("change", syncUrlParams);

        document.querySelectorAll("[data-sub-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
                houseState.subMode = btn.dataset.subMode;
                document.querySelectorAll("[data-sub-mode]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("pt-house-sub-seg"), btn, { animate: true });
                renderHouseView();
            });
        });

        document.getElementById("pt-house-year-prev")?.addEventListener("click", () => {
            houseState.annualYear = Math.max(1900, houseState.annualYear - 1);
            renderHouseView();
            syncUrlParams();
        });

        document.getElementById("pt-house-year-next")?.addEventListener("click", () => {
            houseState.annualYear = Math.min(2100, houseState.annualYear + 1);
            renderHouseView();
            syncUrlParams();
        });

        document.querySelectorAll("[data-star-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeStarFilter = btn.dataset.starFilter;
                document.querySelectorAll("[data-star-filter]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("pt-catalog-filters"), btn, { animate: true });
                renderStarCatalog();
            });
        });

        document.addEventListener("click", (e) => {
            const closeBtn = e.target.closest("[data-pt-close-modal]");
            if (closeBtn) {
                closeAllModals();
                return;
            }

            const timePalaceBtn = e.target.closest("[data-open-time-palace]");
            if (timePalaceBtn) {
                openPalaceModal("time", timePalaceBtn.dataset.openTimePalace);
                return;
            }

            const housePalaceBtn = e.target.closest("[data-open-house-palace]");
            if (housePalaceBtn) {
                openPalaceModal("house", housePalaceBtn.dataset.openHousePalace);
                return;
            }

            const starBtn = e.target.closest("[data-open-star-num]");
            if (starBtn) {
                openStarModal(starBtn.dataset.openStarNum);
            }
        });

        document.getElementById("pt-open-guide-btn")?.addEventListener("click", () => {
            openModalById("pt-guide-modal");
        });

        document.getElementById("pt-star-prev-btn")?.addEventListener("click", () => {
            openStarModal(activeModalStarNum - 1);
        });

        document.getElementById("pt-star-next-btn")?.addEventListener("click", () => {
            openStarModal(activeModalStarNum + 1);
        });

        document.addEventListener("keydown", (e) => {
            const starModal = document.getElementById("pt-star-modal");
            const anyOpen = Array.from(document.querySelectorAll(".pt-modal")).some((m) => !m.hidden);
            if (!anyOpen) return;

            if (e.key === "Escape") {
                closeAllModals();
            } else if (starModal && !starModal.hidden) {
                if (e.key === "ArrowLeft") openStarModal(activeModalStarNum - 1);
                if (e.key === "ArrowRight") openStarModal(activeModalStarNum + 1);
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            const except = e.detail?.except || "";
            if (!["pt-palace-modal", "pt-star-modal", "pt-guide-modal"].includes(except)) {
                closeAllModals({ restoreFocus: false });
            }
        });

        const handleProfileUpdate = () => {
            renderProfileStrip();
            if (activeMode === "time") renderTimeView();
            else renderHouseView();
        };
        window.addEventListener("reminder-updated", handleProfileUpdate);
        window.addEventListener("storage", (e) => {
            if (e.key === USER_STORAGE_KEY) handleProfileUpdate();
        });

        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail?.year) return;
            const safeY = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(e.detail.year)));
            const safeM = Math.min(12, Math.max(1, Number(e.detail.month) || 1));
            const maxD = new Date(safeY, safeM, 0).getDate();
            const safeD = Math.min(maxD, Math.max(1, Number(e.detail.day) || 1));
            timeState.date = new Date(safeY, safeM - 1, safeD);
            timeYearGridStart = Math.floor((safeY - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            renderTimeBaziPickers();
            if (activeMode !== "time") {
                switchMode("time", { shouldSyncUrl: true });
            } else {
                renderTimeView();
                syncUrlParams();
            }
        });
    };

    const boot = async () => {
        if (document.body.dataset.page !== "phitinh" || !window.PhiTinhEngine) return;

        try {
            const res = await fetch(DATA_URL, { cache: "no-cache" });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            ptData = await res.json();
        } catch (err) {
            console.error("[PhiTinh] Không tải được dữ liệu api/phitinh-data.json:", err);
            const board = document.getElementById("pt-time-board");
            if (board) {
                board.innerHTML = `<div style="grid-column:1/-1;padding:2rem;text-align:center;">Không tải được dữ liệu Huyền Không Phi Tinh. Vui lòng kiểm tra file <code>api/phitinh-data.json</code> và mở qua Live Server / HTTP.</div>`;
            }
            return;
        }

        readInitialUrlParams();
        initBentoControls();
        renderProfileStrip();
        renderStarCatalog();
        bindEvents();

        switchMode(activeMode, { shouldSyncUrl: false });
        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("pt-catalog-filters"), null, { animate: false });
            if (activeMode === "house") {
                window.BentoUI?.syncPill(document.getElementById("pt-house-sub-seg"), null, { animate: false });
            }
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
