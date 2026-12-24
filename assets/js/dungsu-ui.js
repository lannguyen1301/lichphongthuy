// assets/js/dungsu-ui.js
// Điều khiển trang Lịch Dụng Sự & Tính Trùng Tang (dungsu.html):
// - Quét ngày tốt theo 8 mục đích + lọc xung tuổi gia chủ (tự nạp từ Hồ sơ)
// - Tích hợp BentoControls (Date Picker + Select)
// - Modal phân tích 5 lớp Trạch Nhật + chuyển thẳng sang day.html?date=YYYY-MM-DD
// - Công cụ bấm đốt Trùng Tang (Nam thuận từ Dần, Nữ nghịch từ Thân)
(() => {
    let activeMode = "picker"; // "picker" | "trungtang"
    let activePurpose = "khaitruong";
    let startDate = new Date();
    let rangeDays = 45;
    let sortMode = "date"; // "date" | "score"
    let hideBadDays = true;
    let hostMeta = null;

    let ttGender = "male";
    let ttHourIdx = 0;

    let startPickerCtrl = null;
    let rangeSelectCtrl = null;
    let ttHourSelectCtrl = null;

    let currentResults = [];
    let lastFocused = null;

    const ELEM_CLASS = {
        metal: "is-kim",
        wood: "is-moc",
        water: "is-thuy",
        fire: "is-hoa",
        earth: "is-tho",
    };

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const sym = (name) => `<i class="ds-sym ds-sym--${name}" aria-hidden="true"></i>`;

    const PURPOSE_ICON_MAP = {
        khaitruong: "p-store",
        cuoihoi: "p-rings",
        dongtho: "p-build",
        nhaptrach: "p-home",
        xuathanh: "p-compass",
        muaxe: "p-car",
        kyket: "p-contract",
        antang: "p-lotus",
    };

    // ==================== 1. RENDER 8 CHIP MỤC ĐÍCH (CÓ ICON) & KẾT QUẢ LỌC NGÀY ====================
    const renderPurposeChips = () => {
        const grid = document.getElementById("ds-purpose-grid");
        if (!grid || !window.DungSuEngine) return;

        grid.innerHTML = Object.values(window.DungSuEngine.PURPOSES)
            .map((p) => {
                const isAct = p.id === activePurpose;
                const icoName = PURPOSE_ICON_MAP[p.id] || "sparkle";
                return `
                    <button
                        type="button"
                        class="ds-purpose-btn ${isAct ? "is-active" : ""}"
                        data-ds-purpose="${escapeHtml(p.id)}"
                        aria-pressed="${isAct}"
                    >
                        <span class="ds-purpose-btn__ico-box" aria-hidden="true">
                            ${sym(icoName)}
                        </span>
                        <span class="ds-purpose-btn__text">
                            <small>${escapeHtml(p.group)}</small>
                            <strong>${escapeHtml(p.name)}</strong>
                        </span>
                    </button>
                `;
            })
            .join("");
    };

    const runScanAndRender = () => {
        if (!window.DungSuEngine) return;

        const purposeObj = window.DungSuEngine.PURPOSES[activePurpose] || window.DungSuEngine.PURPOSES.khaitruong;
        setText("ds-results-purpose-name", purposeObj.name);

        const rawList = window.DungSuEngine.scanDateRange({
            startDate,
            daysCount: rangeDays,
            purposeId: activePurpose,
            hostMeta,
        });

        const greatCount = rawList.filter((r) => r.grade === "great").length;
        const goodCount = rawList.filter((r) => r.grade === "good").length;
        setText("ds-stat-great", String(greatCount));
        setText("ds-stat-good", String(goodCount));

        let filtered = hideBadDays ? rawList.filter((r) => r.grade === "great" || r.grade === "good") : [...rawList];

        if (sortMode === "score") {
            filtered.sort((a, b) => b.score - a.score || a.date - b.date);
        } else {
            filtered.sort((a, b) => a.date - b.date);
        }

        currentResults = filtered;

        const hostSuffix = hostMeta ? ` • Đã lọc xung tuổi ${hostMeta.canChi} (${hostMeta.year})` : "";
        setText("ds-results-note", `Đã quét ${rangeDays} ngày liên tiếp (${purposeObj.note})${hostSuffix}`);

        const grid = document.getElementById("ds-results-grid");
        if (!grid) return;

        if (!filtered.length) {
            grid.innerHTML = `
                <div class="ds-empty">
                    Không tìm thấy ngày Cát lành nào trong khoảng ${rangeDays} ngày tới theo bộ lọc hiện tại. Hãy tăng <strong>Khoảng thời gian</strong> lên 60–90 ngày hoặc bỏ tick ẩn ngày kỵ để xem thêm.
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered
            .map((r, idx) => {
                const hdBadge = r.isHoangDao ? `<span class="is-good">Hoàng Đạo</span>` : `<span>Hắc Đạo</span>`;
                const trucGood = purposeObj.goodTruc.includes(r.trucName);
                const trucBad = purposeObj.badTruc.includes(r.trucName);
                const trucBadge = `<span class="${trucGood ? "is-good" : trucBad ? "is-bad" : ""}">Trực ${escapeHtml(r.trucName)}</span>`;

                const hostChip = hostMeta
                    ? `<span class="${r.hostConflict ? "is-bad" : r.hostMatchLabel.includes("Hợp") ? "is-good" : ""}">${escapeHtml(r.hostMatchLabel)}</span>`
                    : "";

                const badChips = r.badFlags
                    .slice(0, 2)
                    .map((f) => `<span class="is-bad">${escapeHtml(f)}</span>`)
                    .join("");

                const hoursText = r.goodHours.length
                    ? r.goodHours
                          .slice(0, 4)
                          .map((h) => h.label)
                          .join(" • ")
                    : "Nên chọn giờ theo Bát Tự cá nhân";

                return `
                    <button type="button" class="ds-day-card ds-day-card--${r.grade}" data-ds-day-idx="${idx}">
                        <div class="ds-day-card__top">
                            <div class="ds-day-card__date">
                                <strong>${escapeHtml(r.weekday)}, ${escapeHtml(r.solarStr)}</strong>
                                <small>
                                    ${escapeHtml(r.lunarStr)} • Ngày ${escapeHtml(r.dayCanChi)}
                                    (<span class="${ELEM_CLASS[r.dayElement] || ""}">${escapeHtml(r.dayNapAm)}</span>)
                                </small>
                            </div>
                            <span class="ds-score-badge ds-score-badge--${r.grade}">
                                ${r.score}/100 • ${escapeHtml(r.gradeLabel)}
                            </span>
                        </div>

                        <div class="ds-day-card__meta">
                            ${hdBadge}
                            ${trucBadge}
                            ${hostChip}
                            ${badChips}
                        </div>

                        <div class="ds-day-card__hours">
                            ${sym("clock")}
                            <span><strong>Giờ đẹp:</strong> ${escapeHtml(hoursText)}</span>
                        </div>

                        <div class="ds-day-card__foot">
                            <span>${r.solarTerm ? `Tiết ${escapeHtml(r.solarTerm)}` : `Mệnh ngày: Hành ${escapeHtml(r.dayElementVn)}`}</span>
                            <span>Xem phân tích ${sym("arrow-right")}</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 2. MODAL CHI TIẾT 1 NGÀY ====================
    const openDetailModal = (r) => {
        const modal = document.getElementById("ds-detail-modal");
        const body = document.getElementById("ds-modal-body");
        if (!modal || !body || !r) return;

        lastFocused = document.activeElement;
        setText("ds-modal-badge", `${r.purpose.name} • Điểm Trạch Nhật: ${r.score}/100 (${r.gradeLabel})`);
        setText("ds-modal-title", `${r.weekday}, ${r.solarStr} (${r.lunarStr})`);
        document.getElementById("ds-modal-day-link")?.setAttribute("href", `./day.html?date=${r.isoDate}`);

        const hoursList = r.goodHours.length
            ? r.goodHours.map((h) => h.label).join(" • ")
            : "Không có khung giờ Hoàng Đạo hợp tuổi — cân nhắc đổi sang ngày khác.";

        const reasonsHtml = r.reasons
            .map(
                (it) => `
                    <div class="ds-reason-item ds-reason-item--${it.type}">
                        <strong>${escapeHtml(it.title)}</strong>
                        <p>${escapeHtml(it.desc)}</p>
                    </div>
                `,
            )
            .join("");

        body.innerHTML = `
            <div class="ds-reason-item">
                <strong>Thông tin Can Chi &amp; Giờ Hoàng Đạo${hostMeta ? " (đã lọc xung tuổi)" : ""}</strong>
                <p>Ngày <strong>${escapeHtml(r.dayCanChi)}</strong> • Nạp Âm <strong>${escapeHtml(r.dayNapAm)}</strong> (Hành ${escapeHtml(r.dayElementVn)}) • Trực <strong>${escapeHtml(r.trucName)}</strong>.</p>
                <p><strong>Khung giờ đẹp gợi ý:</strong> ${escapeHtml(hoursList)}</p>
            </div>
            ${reasonsHtml}
        `;

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "ds-detail-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-ds-modal-open");
        document.body.classList.add("is-ds-modal-open");
        modal.querySelector(".ds-modal__close")?.focus();
    };

    const closeDetailModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("ds-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-ds-modal-open");
        document.body.classList.remove("is-ds-modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    // ==================== 3. TÍNH & RENDER TRÙNG TANG ====================
    const runTrungTangAndRender = () => {
        if (!window.DungSuEngine) return;

        const age = Number(document.getElementById("tt-age")?.value) || 75;
        const month = Number(document.getElementById("tt-month")?.value) || 1;
        const day = Number(document.getElementById("tt-day")?.value) || 1;

        const res = window.DungSuEngine.calculateTrungTang({
            gender: ttGender,
            tuoiMu: age,
            deathMonth: month,
            deathDay: day,
            deathHourIdx: ttHourIdx,
        });

        const verdictBox = document.getElementById("tt-verdict-box");
        if (verdictBox) {
            verdictBox.dataset.tone = res.verdictTone;
            verdictBox.innerHTML = `
                <strong>${escapeHtml(res.verdictTitle)}</strong>
                <p>${escapeHtml(res.verdictDesc)}</p>
            `;
        }

        const stepsGrid = document.getElementById("tt-steps-grid");
        if (stepsGrid) {
            stepsGrid.innerHTML = res.steps
                .map((s) => {
                    const badgeCls = s.tone === "good" ? "great" : s.tone === "bad" ? "bad" : "good";
                    return `
                        <article class="ds-tt-step-card">
                            <div class="ds-tt-step-card__head">
                                <small>${escapeHtml(s.stepLabel || s.label)}</small>
                                <span class="ds-score-badge ds-score-badge--${badgeCls}">${escapeHtml(s.palaceLabel || (s.key === "nhap_mo" ? "Nhập Mộ" : s.key === "thien_di" ? "Thiên Di" : "Trùng Tang"))}</span>
                            </div>
                            <strong>Cung ${escapeHtml(s.branch)}</strong>
                            <p>${escapeHtml(s.input)} — ${escapeHtml(s.desc)}</p>
                        </article>
                    `;
                })
                .join("");
        }
    };

    // ==================== 4. KHỞI TẠO CONTROLS & SỰ KIỆN ====================
    const initHostFromProfile = () => {
        const stored = window.DungSuEngine?.getStoredHost();
        const input = document.getElementById("ds-host-input");
        const hint = document.getElementById("ds-host-hint");
        if (stored) {
            hostMeta = stored.parsed.meta;
            if (input) input.value = stored.parsed.solarStr || String(stored.parsed.lunarYear);
            if (hint) {
                hint.className = "ds-host-hint is-valid";
                hint.textContent = `Đã tự đồng bộ từ Hồ sơ: ${stored.parsed.note}`;
            }
        }
    };

    const initControls = () => {
        if (!window.BentoControls || !window.DungSuEngine) return;

        startPickerCtrl = window.BentoControls.createDatePicker(document.getElementById("ds-start-date-ctrl"), {
            id: "ds-start-bento",
            date: startDate,
            onChange: (picked) => {
                startDate = picked;
                runScanAndRender();
            },
        });

        rangeSelectCtrl = window.BentoControls.createSelect(document.getElementById("ds-range-ctrl"), {
            id: "ds-range-bento",
            value: String(rangeDays),
            options: [
                { value: "30", label: "30 ngày tới", sub: "1 tháng" },
                { value: "45", label: "45 ngày tới", sub: "Khuyên dùng" },
                { value: "60", label: "60 ngày tới", sub: "2 tháng" },
                { value: "90", label: "90 ngày tới", sub: "1 quý" },
            ],
            onChange: (val) => {
                rangeDays = Number(val) || 45;
                runScanAndRender();
            },
        });

        const hourOptions = window.DungSuEngine.BRANCHES.map((br, idx) => ({
            value: String(idx),
            label: `Giờ ${br}`,
            sub: window.DungSuEngine.HOUR_RANGES[idx],
        }));

        ttHourSelectCtrl = window.BentoControls.createSelect(document.getElementById("tt-hour-ctrl"), {
            id: "tt-hour-bento",
            value: String(ttHourIdx),
            options: hourOptions,
            alignRight: true,
            onChange: (val) => {
                ttHourIdx = Number(val) || 0;
                runTrungTangAndRender();
            },
        });
    };

    const bindEvents = () => {
        // Chuyển 2 chế độ lớn
        document.querySelectorAll("[data-ds-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeMode = btn.dataset.dsMode;
                document.querySelectorAll("[data-ds-mode]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-selected", String(act));
                });
                const pPicker = document.getElementById("ds-mode-picker");
                const pTt = document.getElementById("ds-mode-trungtang");
                if (pPicker) pPicker.hidden = activeMode !== "picker";
                if (pTt) pTt.hidden = activeMode !== "trungtang";
                window.BentoUI?.syncPill(document.getElementById("ds-mode-tabs"), btn, { animate: true });
                if (activeMode === "trungtang") {
                    runTrungTangAndRender();
                    requestAnimationFrame(() => {
                        window.BentoUI?.syncPill(document.getElementById("ds-tt-gender-seg"), null, { animate: false });
                    });
                } else {
                    requestAnimationFrame(() => {
                        window.BentoUI?.syncPill(document.getElementById("ds-sort-seg"), null, { animate: false });
                    });
                }
            });
        });

        // Chọn mục đích công việc
        document.getElementById("ds-purpose-grid")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-ds-purpose]");
            if (!btn) return;
            activePurpose = btn.dataset.dsPurpose;
            renderPurposeChips();
            runScanAndRender();
        });

        // Nhập tuổi gia chủ (tự quét lại khi nhập hợp lệ, xóa trống hoặc bấm Enter)
        const hostInput = document.getElementById("ds-host-input");
        const hostHint = document.getElementById("ds-host-hint");
        const applyHostInputValue = ({ rescan = false } = {}) => {
            if (!hostInput) return;
            const val = hostInput.value.trim();
            if (!val) {
                hostMeta = null;
                if (hostHint) {
                    hostHint.className = "ds-host-hint";
                    hostHint.textContent = "Đang xem ngày tốt chung (không lọc theo tuổi cá nhân).";
                }
                if (rescan) runScanAndRender();
                return;
            }
            const parsed = window.DungSuEngine.parseHostBirth(val);
            if (parsed) {
                hostMeta = parsed.meta;
                if (hostHint) {
                    hostHint.className = "ds-host-hint is-valid";
                    hostHint.textContent = `Nhận diện: ${parsed.note}`;
                }
                if (rescan) runScanAndRender();
            } else if (hostHint) {
                hostHint.className = "ds-host-hint is-error";
                hostHint.textContent = "Nhập năm Âm 4 chữ số (VD: 1986) hoặc ngày Dương dd/mm/yyyy.";
            }
        };

        hostInput?.addEventListener("input", () => applyHostInputValue({ rescan: true }));
        hostInput?.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                applyHostInputValue({ rescan: true });
            }
        });

        document.getElementById("ds-hide-bad")?.addEventListener("change", (e) => {
            hideBadDays = e.target.checked;
            runScanAndRender();
        });

        document.getElementById("ds-scan-btn")?.addEventListener("click", () => {
            applyHostInputValue({ rescan: false });
            runScanAndRender();
        });

        document.querySelectorAll("[data-ds-sort]").forEach((btn) => {
            btn.addEventListener("click", () => {
                sortMode = btn.dataset.dsSort;
                document.querySelectorAll("[data-ds-sort]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
                window.BentoUI?.syncPill(document.getElementById("ds-sort-seg"), btn, { animate: true });
                runScanAndRender();
            });
        });

        // Form Trùng Tang
        document.querySelectorAll("[data-tt-gender]").forEach((btn) => {
            btn.addEventListener("click", () => {
                ttGender = btn.dataset.ttGender;
                document.querySelectorAll("[data-tt-gender]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
                window.BentoUI?.syncPill(document.getElementById("ds-tt-gender-seg"), btn, { animate: true });
                runTrungTangAndRender();
            });
        });

        ["tt-age", "tt-month", "tt-day"].forEach((id) => {
            document.getElementById(id)?.addEventListener("input", runTrungTangAndRender);
        });

        document.getElementById("ds-tt-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            runTrungTangAndRender();
        });

        // Đồng bộ Bộ Đổi Ngày & thay đổi Profile đăng nhập
        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail?.year) return;
            startDate = new Date(e.detail.year, e.detail.month - 1, e.detail.day);
            startPickerCtrl?.setDate?.(startDate);
            runScanAndRender();
        });

        const handleProfileSync = () => {
            initHostFromProfile();
            runScanAndRender();
        };
        window.addEventListener("reminder-updated", handleProfileSync);
        window.addEventListener("storage", (e) => {
            if (e.key === "feng_shui_user_session") handleProfileSync();
        });

        // Mở & đóng Modal chi tiết
        document.addEventListener("click", (e) => {
            const card = e.target.closest("[data-ds-day-idx]");
            if (card) {
                const row = currentResults[Number(card.dataset.dsDayIdx)];
                if (row) openDetailModal(row);
                return;
            }

            if (e.target.closest("[data-ds-close-modal]")) {
                closeDetailModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeDetailModal();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "ds-detail-modal") closeDetailModal({ restoreFocus: false });
        });

        // Hỗ trợ mở thẳng tab Trùng Tang qua hash #trungtang
        if (window.location.hash === "#trungtang") {
            document.querySelector('[data-ds-mode="trungtang"]')?.click();
        }
    };

    const boot = () => {
        if (document.body.dataset.page !== "dungsu" || !window.DungSuEngine) return;
        initHostFromProfile();
        renderPurposeChips();
        initControls();
        bindEvents();
        runScanAndRender();
        runTrungTangAndRender();
        window.BentoUI?.initSlidingPills(document.getElementById("main-content") || document);
        requestAnimationFrame(() => {
            window.BentoUI?.syncPill(document.getElementById("ds-mode-tabs"), null, { animate: false });
            window.BentoUI?.syncPill(document.getElementById("ds-sort-seg"), null, { animate: false });
            if (activeMode === "trungtang") {
                window.BentoUI?.syncPill(document.getElementById("ds-tt-gender-seg"), null, { animate: false });
            }
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
