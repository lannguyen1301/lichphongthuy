// assets/js/phitinh-ui.js
// Bộ điều khiển giao diện trang phitinh.html:
// - Tab 1: Thời Không Phi Tinh (Niên - Nguyệt - Nhật - Thời, lọc 4 lớp sao, 3 Thẻ Hành Động Nhanh)
// - Tab 2: Tinh Bàn Nhà Ở (Vận 1–9, xoay vòng La bàn 24 Sơn, Hạ Quái / Thế Quái, Năm Lưu Niên & Cách Cục)
// - Kho 9 Thẻ Cửu Tinh động (.svg), Modal Chi Tiết Cung (81 tổ hợp Nhị Tinh) & Modal Soi Thẻ tương tác <object>
// - Cá nhân hóa "Đại Cát Kép" theo Cung Phi Bát Trạch từ Profile + đồng bộ URL chia sẻ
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

    let ptData = null;
    let activeMode = "time"; // "time" | "house"
    let activeStarFilter = "all"; // "all" | "good" | "bad"
    let activeModalStarNum = 9;
    let lastFocusedBeforeModal = null;

    // Trạng thái Tab 1 (Thời Không)
    const timeState = {
        date: new Date(),
        hour: new Date().getHours(),
        minute: new Date().getMinutes(),
        layers: { year: true, month: true, day: true, hour: true },
        lastChart: null,
    };

    // Trạng thái Tab 2 (Nhà Ở)
    const houseState = {
        period: 9,
        degree: 180,
        subMode: "auto", // "auto" | "haquai" | "thequai"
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
            // Bỏ qua khi chạy trực tiếp bằng file://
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

            const timeStr = params.get("time");
            if (timeStr && /^\d{1,2}:\d{2}$/.test(timeStr)) {
                const [h, min] = timeStr.split(":").map(Number);
                if (h >= 0 && h <= 23 && min >= 0 && min <= 59) {
                    timeState.hour = h;
                    timeState.minute = min;
                }
            }

            const pParam = Number(params.get("period"));
            if (pParam >= 1 && pParam <= 9) houseState.period = pParam;

            const degParam = params.get("deg");
            if (degParam !== null && degParam !== "" && !Number.isNaN(Number(degParam))) {
                houseState.degree = window.PhiTinhEngine.normDeg(Number(degParam));
            }

            const yrParam = Number(params.get("year"));
            if (yrParam >= 1900 && yrParam <= 2100) houseState.annualYear = yrParam;
        } catch (err) {
            // Dùng mặc định hiện tại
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

        if (activeMode === "time") renderTimeView();
        else renderHouseView();

        if (shouldSyncUrl) syncUrlParams();
    };

    // ==================== 2. DẢI CÁ NHÂN HÓA CUNG PHI TỪ PROFILE ====================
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
            linkEl.textContent = "Đổi thông tin Hồ sơ →";
            linkEl.href = "./profile.html#info";
        } else {
            strip.classList.add("is-guest");
            textEl.innerHTML = `Đăng nhập và cập nhật ngày sinh tại trang Hồ sơ để hệ thống tự đối chiếu <strong>Cung Phi Bát Trạch</strong> và đánh dấu phương vị <strong>Đại Cát Kép</strong> dành riêng cho bạn.`;
            linkEl.textContent = "Đăng nhập / Cá nhân hóa →";
            linkEl.href = "./sign-in.html";
        }
    };

    // ==================== 3. RENDER TAB 1: THỜI KHÔNG PHI TINH ====================
    const syncTimeInputsFromState = () => {
        const dateEl = document.getElementById("pt-time-date");
        const clockEl = document.getElementById("pt-time-clock");
        const d = timeState.date;
        if (dateEl) dateEl.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        if (clockEl) clockEl.value = `${pad(timeState.hour)}:${pad(timeState.minute)}`;
    };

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
                        <span>${escapeHtml(cell.palace.rooms || "Xem hướng dẫn kích hoạt / hóa giải")}</span>
                        <span aria-hidden="true">→</span>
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
                    ? `<span class="pt-cell__badge pt-cell__badge--double" title="Hợp ${escapeHtml(cell.userGoodStarLabel)} của bạn và đón Cát tinh">✦ Đại Cát Kép</span>`
                    : cell.isUserGoodDir
                      ? `<span class="pt-cell__badge pt-cell__badge--face">${escapeHtml(cell.userGoodStarLabel)}</span>`
                      : "";

                const comboTitle = cell.ymCombo?.title || `Niên ${cell.stars.year} • Nguyệt ${cell.stars.month}`;

                return `
                    <button
                        type="button"
                        class="${cls}"
                        data-open-time-palace="${cell.luoshu}"
                        aria-label="Cung ${escapeHtml(cell.palace.name)}: Niên ${cell.stars.year}, Nguyệt ${cell.stars.month}, Nhật ${cell.stars.day}, Thời ${cell.stars.hour}. Bấm để xem chi tiết."
                    >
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
                            <span aria-hidden="true">→</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 4. RENDER TAB 2: TINH BÀN NHÀ Ở (24 SƠN • VẬN 1-9) ====================
    const populateMountainsSelect = () => {
        const select = document.getElementById("pt-house-mountain");
        if (!select || !ptData?.mountains24?.length) return;

        select.innerHTML = ptData.mountains24
            .map((m) => {
                const sit = ptData.mountains24[(m.index + 12) % 24];
                return `<option value="${m.centerDeg}">Hướng ${escapeHtml(m.name)} (${m.centerDeg}°) — Tọa ${escapeHtml(sit.name)} • ${escapeHtml(m.palaceName)}</option>`;
            })
            .join("");
    };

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

        // Xoay vòng La bàn SVG theo đúng độ số mặt tiền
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
        setText("pt-house-year-val", String(houseState.annualYear));

        const kiemBadge = document.getElementById("pt-house-kiem-badge");
        if (kiemBadge) {
            const absOff = Math.abs(offsetDeg).toFixed(1);
            if (isEmptyLine) {
                kiemBadge.textContent = `⚠ Sát Không Vong (lệch ${absOff}°)`;
                kiemBadge.className = "pt-pill pt-pill--warn";
            } else if (isKiem) {
                kiemBadge.textContent = `Kiêm hướng (lệch ${absOff}°)`;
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

        // Đồng bộ select/input
        const periodSel = document.getElementById("pt-house-period");
        if (periodSel) periodSel.value = String(houseState.period);
        const degInput = document.getElementById("pt-house-deg-input");
        if (degInput && document.activeElement !== degInput) degInput.value = String(chart.resolved.degree);
        const degRange = document.getElementById("pt-house-deg-range");
        if (degRange) degRange.value = String(Math.round(chart.resolved.degree) % 360);
        const mntSel = document.getElementById("pt-house-mountain");
        if (mntSel) mntSel.value = String(facing.centerDeg);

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
                                <strong>✦ ${escapeHtml(f.name)}</strong>
                                <p>${escapeHtml(f.desc)}</p>
                            </article>
                        `,
                    )
                    .join("");
            }
        }

        // Render Lưới 3x3 Trạch Bàn Nhà Ở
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
                    badges.push(`<span class="pt-cell__badge pt-cell__badge--double">✦ Đại Cát Kép</span>`);
                }

                const comboTitle = cell.mfCombo?.title || `Sơn ${cell.stars.mountain} • Hướng ${cell.stars.facing}`;

                return `
                    <button
                        type="button"
                        class="${cls}"
                        data-open-house-palace="${cell.luoshu}"
                        aria-label="Cung ${escapeHtml(cell.palace.name)}: Sơn tinh ${cell.stars.mountain}, Hướng tinh ${cell.stars.facing}, Vận tinh ${cell.stars.period}, Lưu Niên ${cell.stars.annual}. Bấm để xem chi tiết."
                    >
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
                            <span aria-hidden="true">→</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 5. KHO 9 THẺ BÀI CỬU TINH ĐỘNG (.SVG) ====================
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

    // ==================== 6. QUẢN LÝ 3 MODAL (CHI TIẾT CUNG, THẺ SVG ĐỘNG, HƯỚNG DẪN) ====================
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

        // Đóng các modal nội bộ khác nhưng không reset focus gốc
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
                            <span>${escapeHtml(s.period9Status)} • Soi thẻ bài →</span>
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
                    <span class="pt-combo-box__eyebrow">✦ Đối chiếu Cung Phi cá nhân (${escapeHtml(chart.userCungPhi?.quai || "")})</span>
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

    const openStarModal = (starNum) => {
        const num = window.PhiTinhEngine.normStar(starNum);
        activeModalStarNum = num;
        const star = getStarData(num);
        const elCls = ELEMENT_CLASS_MAP[star.element] || "";

        setText("pt-star-modal-badge", `${pad(star.num)}/09 • ${star.hanzi} • Hành ${star.elementVn}`);
        setText("pt-star-modal-title", star.fullName);

        const bodyEl = document.getElementById("pt-star-modal-body");
        if (!bodyEl) return;

        const kwPills = (star.keywords || [])
            .map((k) => `<span class="pt-pill pt-pill--accent">${escapeHtml(k)}</span>`)
            .join("");

        bodyEl.innerHTML = `
            <div class="pt-star-showcase__frame">
                <object
                    type="image/svg+xml"
                    data="${escapeHtml(star.cardSvg)}"
                    aria-label="Thẻ bài động ${escapeHtml(star.fullName)}"
                >
                    <img src="${escapeHtml(star.cardSvg)}" alt="${escapeHtml(star.fullName)}" />
                </object>
            </div>

            <div class="pt-star-showcase__info">
                <div class="pt-star-showcase__pills">
                    <span class="pt-pill ${elCls}">
                        <span class="pt-ico pt-ico--star-${star.num}" aria-hidden="true" style="margin-right:0.4rem;"></span>
                        Hành ${escapeHtml(star.elementVn)} • Quẻ ${escapeHtml(star.trigram)}
                    </span>
                    <span class="pt-pill ${star.nature === "good" ? "pt-pill--accent" : "pt-pill--warn"}">
                        Vận 9: ${escapeHtml(star.period9Status)}
                    </span>
                </div>

                <p class="pt-star-showcase__desc">${escapeHtml(star.shortDesc)}</p>

                <div class="pt-star-showcase__pills">${kwPills}</div>

                <div class="pt-star-showcase__box pt-star-showcase__box--activate">
                    <strong>✦ Chủ quản &amp; Cách kích hoạt cát khí</strong>
                    <p><strong>Chủ quản:</strong> ${escapeHtml(star.domain)}.</p>
                    <p style="margin-top:0.45rem;">${escapeHtml(star.activate)}</p>
                </div>

                <div class="pt-star-showcase__box pt-star-showcase__box--remedy">
                    <strong>⚠ Lưu ý &amp; Cách hóa giải Ngũ Hành</strong>
                    <p>${escapeHtml(star.remedy)}</p>
                </div>
            </div>
        `;

        openModalById("pt-star-modal");
    };

    // ==================== 7. GẮN SỰ KIỆN & KHỞI TẠO TOÀN TRANG ====================
    const bindEvents = () => {
        // Chuyển 2 chế độ Thời Không / Nhà Ở
        document.querySelectorAll("[data-pt-mode]").forEach((btn) => {
            btn.addEventListener("click", () => switchMode(btn.dataset.ptMode));
        });

        window.addEventListener("resize", () => requestAnimationFrame(updateModeGlider));

        // Tab 1: Chọn ngày / giờ
        document.getElementById("pt-time-date")?.addEventListener("change", (e) => {
            const val = e.target.value;
            if (!val || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return;
            const [y, m, d] = val.split("-").map(Number);
            timeState.date = new Date(y, m - 1, d);
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-time-clock")?.addEventListener("change", (e) => {
            const val = e.target.value;
            if (!val || !/^\d{1,2}:\d{2}$/.test(val)) return;
            const [h, min] = val.split(":").map(Number);
            timeState.hour = h;
            timeState.minute = min;
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-prev-day-btn")?.addEventListener("click", () => {
            timeState.date = new Date(
                timeState.date.getFullYear(),
                timeState.date.getMonth(),
                timeState.date.getDate() - 1,
            );
            syncTimeInputsFromState();
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-next-day-btn")?.addEventListener("click", () => {
            timeState.date = new Date(
                timeState.date.getFullYear(),
                timeState.date.getMonth(),
                timeState.date.getDate() + 1,
            );
            syncTimeInputsFromState();
            renderTimeView();
            syncUrlParams();
        });

        document.getElementById("pt-now-btn")?.addEventListener("click", () => {
            const now = new Date();
            timeState.date = now;
            timeState.hour = now.getHours();
            timeState.minute = now.getMinutes();
            syncTimeInputsFromState();
            renderTimeView();
            syncUrlParams();
        });

        // Công tắc ẩn/hiện 4 lớp sao (luôn giữ tối thiểu 1 lớp bật)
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

        // Tab 2: Thiết lập Trạch Bàn Nhà Ở
        document.getElementById("pt-house-period")?.addEventListener("change", (e) => {
            houseState.period = Number(e.target.value) || 9;
            renderHouseView();
            syncUrlParams();
        });

        document.getElementById("pt-house-mountain")?.addEventListener("change", (e) => {
            houseState.degree = window.PhiTinhEngine.normDeg(Number(e.target.value) || 0);
            renderHouseView();
            syncUrlParams();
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

        // Bộ lọc Kho 9 Thẻ Cửu Tinh
        document.querySelectorAll("[data-star-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeStarFilter = btn.dataset.starFilter;
                document.querySelectorAll("[data-star-filter]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                renderStarCatalog();
            });
        });

        // Bấm mở Modal Chi Tiết Cung / Thẻ Bài Cửu Tinh (Event Delegation toàn trang)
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

        // Phím tắt Escape & mũi tên chuyển lá bài trong Star Modal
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

        // Đồng bộ đóng chéo với Header / Sidebar / Converter Modal
        window.addEventListener("ui:close-overlays", (e) => {
            const except = e.detail?.except || "";
            if (!["pt-palace-modal", "pt-star-modal", "pt-guide-modal"].includes(except)) {
                closeAllModals({ restoreFocus: false });
            }
        });

        // Tự cập nhật cá nhân hóa khi đăng nhập / sửa Profile ở tab khác
        const handleProfileUpdate = () => {
            renderProfileStrip();
            if (activeMode === "time") renderTimeView();
            else renderHouseView();
        };
        window.addEventListener("reminder-updated", handleProfileUpdate);
        window.addEventListener("storage", (e) => {
            if (e.key === USER_STORAGE_KEY) handleProfileUpdate();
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
        populateMountainsSelect();
        syncTimeInputsFromState();
        renderProfileStrip();
        renderStarCatalog();
        bindEvents();

        // Kích hoạt đúng chế độ từ URL (mặc định: time)
        switchMode(activeMode, { shouldSyncUrl: false });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
