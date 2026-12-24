// assets/js/xongdat-ui.js
// Điều khiển trang Xem Tuổi Xông Đất (xongdat.html):
// - Mặc định đón Tết sắp tới (cuối năm tự nhảy sang năm kế tiếp, VD: 12/2026 -> 2027 Đinh Mùi)
// - Tự đồng bộ tuổi Gia chủ & chấm điểm toàn bộ Người thân từ Hồ sơ
// - Chấm điểm nhanh 1 người bất kỳ, lọc Top 10 tuổi đẹp nhất & Modal phân tích 6 tiêu chí
(() => {
    const now = new Date();
    // Từ tháng 10 Dương lịch trở đi mặc định xem Tết năm kế tiếp (12/2026 -> 2027 Đinh Mùi)
    let targetYear = now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
    let hostLunarYear = 1986;
    let hostDisplayName = "Gia chủ";
    let activeFilter = "all"; // "all" | "great" | "young"
    let yearPickerCtrl = null;
    let currentTopList = [];
    let currentFamilyEvaluations = [];
    let lastCustomEval = null;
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

    const sym = (name) => `<i class="xd-sym xd-sym--${name}" aria-hidden="true"></i>`;

    const readInitialParams = () => {
        try {
            const params = new URLSearchParams(window.location.search);
            const yr = Number(params.get("year"));
            const host = Number(params.get("host"));
            if (yr >= 2020 && yr <= 2060) targetYear = yr;
            if (host >= 1920 && host <= 2050) hostLunarYear = host;
        } catch (err) {
            // Bỏ qua
        }
    };

    const syncUrlParams = () => {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("year", String(targetYear));
            url.searchParams.set("host", String(hostLunarYear));
            window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua khi chạy file://
        }
    };

    const initHostFromProfile = () => {
        const profile = window.XongDatEngine.getProfileAndFamily();
        const hostInput = document.getElementById("xd-host-input");
        const syncSub = document.getElementById("xd-host-sync-sub");
        const useProfileBtn = document.getElementById("xd-use-profile-btn");

        const params = new URLSearchParams(window.location.search);
        const hasHostParam = Boolean(params.get("host"));

        if (profile.isLoggedIn && profile.selfParsed) {
            if (!hasHostParam) {
                hostLunarYear = profile.selfParsed.lunarYear;
            }
            hostDisplayName = profile.user.name || "Gia chủ";
            if (hostInput) {
                hostInput.value = hasHostParam
                    ? String(hostLunarYear)
                    : profile.selfParsed.solarDateStr || String(profile.selfParsed.lunarYear);
            }
            if (syncSub) {
                syncSub.innerHTML = `Đã tự đồng bộ từ Hồ sơ của <strong>${escapeHtml(hostDisplayName)}</strong> — bạn vẫn có thể nhập năm khác để xem hộ người thân.`;
            }
            if (useProfileBtn) useProfileBtn.hidden = false;
        } else {
            hostDisplayName = "Gia chủ";
            if (hostInput) hostInput.value = String(hostLunarYear);
            if (useProfileBtn) useProfileBtn.hidden = true;
        }
    };

    // ==================== 1. RENDER HERO & MÙNG 1 TẾT ====================
    const renderHeaderAndTet = () => {
        const tet = window.XongDatEngine.getTetOpeningInfo(targetYear);
        document.title = `Xem Tuổi Xông Đất Năm ${tet.year} (${tet.canChi}) Hợp Tuổi Gia Chủ — Lịch Phong Thủy`;
        setText("xd-hero-year-label", `Năm ${tet.year} (${tet.canChi})`);
        yearPickerCtrl?.setYear(targetYear);

        setText("xd-tet-solar", tet.dayCanChi ? `${tet.solarStr} (${tet.dayCanChi})` : tet.solarStr);
        setText("xd-tet-napam", `${tet.napAm} (Hành ${tet.elementVn})`);
        setText(
            "xd-tet-hours",
            tet.goodMorningHours.length ? tet.goodMorningHours.join(" • ") : "Sáng Mùng 1 Tết (05:00–11:00)",
        );
        setText("xd-tet-dirs", tet.hyThan ? `Hỷ Thần: ${tet.hyThan} • Tài Thần: ${tet.taiThan}` : "Đông / Đông Nam");
    };

    // ==================== 2. RENDER THẺ BẢN MỆNH GIA CHỦ ====================
    const renderHostSummary = () => {
        const meta = window.XongDatEngine.getYearMeta(hostLunarYear);
        setText("xd-host-name-tag", hostDisplayName);
        setText("xd-host-canchi", `${meta.year} — ${meta.canChi}`);
        setText("xd-host-napam", `Mệnh ${meta.napAm} (Hành ${meta.elementVn})`);

        const img = document.getElementById("xd-host-zodiac-img");
        if (img) img.src = `./assets/icons/zodiac/${meta.zodiacFile}.svg`;

        setText("xd-top-title-ctx", `Cho Gia Chủ ${meta.canChi} ${meta.year}`);
    };

    // ==================== 3. RENDER CHẤM ĐIỂM NGƯỜI THÂN TRONG HỒ SƠ ====================
    const renderFamilyEvaluations = () => {
        const listEl = document.getElementById("xd-family-list");
        if (!listEl) return;

        const profile = window.XongDatEngine.getProfileAndFamily();
        const items = [];

        // Luôn tính thêm phương án Gia chủ tự xông đất để đối chiếu
        const selfEval = window.XongDatEngine.evaluateGuestForHost(hostLunarYear, hostLunarYear, targetYear, {
            personName: profile.isLoggedIn ? profile.user.name || "Gia chủ" : "Gia chủ",
            relation: "Tự xông đất",
        });
        items.push(selfEval);

        if (profile.isLoggedIn && profile.family.length) {
            profile.family.forEach((fm) => {
                items.push(
                    window.XongDatEngine.evaluateGuestForHost(hostLunarYear, fm.parsed.lunarYear, targetYear, {
                        personName: fm.name,
                        relation: fm.relation,
                    }),
                );
            });
        }

        items.sort((a, b) => b.score - a.score);
        currentFamilyEvaluations = items;

        const rowsHtml = items
            .map(
                (ev, idx) => `
                    <div class="xd-family-row">
                        <div class="xd-family-row__left">
                            <span class="xd-zodiac-avatar xd-zodiac-avatar--sm" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${escapeHtml(ev.guest.zodiacFile)}.svg" alt="" />
                            </span>
                            <div class="xd-family-row__meta">
                                <strong>
                                    ${escapeHtml(ev.personName)}
                                    <span class="xd-tag">${escapeHtml(ev.relation)}</span>
                                </strong>
                                <small>
                                    ${ev.guest.year} (${escapeHtml(ev.guest.canChi)}) • ${escapeHtml(ev.guest.napAm)}
                                    ${ev.warnings.length ? ` • Lưu ý: ${escapeHtml(ev.warnings.join(", "))}` : ""}
                                </small>
                            </div>
                        </div>
                        <div class="xd-family-row__right">
                            <span class="xd-score-pill xd-score-pill--${ev.grade}">
                                ${ev.score}/100 • ${escapeHtml(ev.gradeLabel)}
                            </span>
                            <button type="button" class="xd-btn xd-btn--ghost" data-xd-fam-idx="${idx}">
                                Chi tiết
                            </button>
                        </div>
                    </div>
                `,
            )
            .join("");

        const footerNote = !profile.isLoggedIn
            ? `<div class="xd-empty"><a href="./sign-in.html">Đăng nhập tài khoản</a> để hệ thống tự chấm điểm toàn bộ người thân đã lưu trong Hồ sơ cho năm ${targetYear}.</div>`
            : !profile.family.length
              ? `<div class="xd-empty">Chưa có người thân nào trong Hồ sơ. <a href="./profile.html#family">Thêm người thân tại đây</a> để chấm điểm xông đất tự động.</div>`
              : "";

        listEl.innerHTML = rowsHtml + footerNote;
    };

    // ==================== 4. RENDER TOP 10 TUỔI XÔNG ĐẤT ĐẸP NHẤT ====================
    const renderTopCandidates = () => {
        const grid = document.getElementById("xd-candidates-grid");
        if (!grid) return;

        const opts =
            activeFilter === "young" ? { minAge: 20, maxAge: 45, limit: 10 } : { minAge: 18, maxAge: 68, limit: 16 };

        let list = window.XongDatEngine.getTopCandidates(hostLunarYear, targetYear, opts);
        if (activeFilter === "great") {
            list = list.filter((c) => c.score >= 80);
        }
        list = list.slice(0, 10);
        currentTopList = list;

        if (!list.length) {
            grid.innerHTML = `<div class="xd-empty">Không có tuổi nào đạt mức Đại Cát (≥ 80đ) trong bộ lọc này — hãy chuyển sang <strong>Top 10 đẹp nhất</strong> để xem các tuổi Khá/Tốt phù hợp nhất.</div>`;
            return;
        }

        grid.innerHTML = list
            .map((ev, idx) => {
                const cElHost = ev.criteria.find((c) => c.key === "elHost");
                const cBrHost = ev.criteria.find((c) => c.key === "brHost");
                const cBrYear = ev.criteria.find((c) => c.key === "brYear");

                const chips = [
                    `<span class="${cElHost.status === "good" ? "is-good" : ""}">Mệnh: ${escapeHtml(cElHost.label)}</span>`,
                    `<span class="${cBrHost.status === "good" ? "is-good" : ""}">Với chủ: ${escapeHtml(cBrHost.label)}</span>`,
                    `<span class="${cBrYear.status === "good" ? "is-good" : ""}">Với năm ${targetYear}: ${escapeHtml(cBrYear.label)}</span>`,
                ];
                if (ev.warnings.length) {
                    chips.push(`<span class="is-warn">${escapeHtml(ev.warnings[0])}</span>`);
                }

                return `
                    <button type="button" class="xd-cand-card" data-xd-top-idx="${idx}">
                        <div class="xd-cand-card__top">
                            <div class="xd-cand-card__id">
                                <span class="xd-cand-card__rank ${idx < 3 ? "is-top3" : ""}">#${idx + 1}</span>
                                <span class="xd-zodiac-avatar xd-zodiac-avatar--sm" aria-hidden="true">
                                    <img src="./assets/icons/zodiac/${escapeHtml(ev.guest.zodiacFile)}.svg" alt="" />
                                </span>
                                <div class="xd-cand-card__title">
                                    <strong>${ev.guest.year} — ${escapeHtml(ev.guest.canChi)}</strong>
                                    <small class="${ELEM_CLASS[ev.guest.element] || ""}">
                                        ${escapeHtml(ev.guest.napAm)} • ${ev.tuoiMu} tuổi mụ
                                    </small>
                                </div>
                            </div>
                            <span class="xd-score-pill xd-score-pill--${ev.grade}">
                                ${ev.score}/100
                            </span>
                        </div>

                        <div class="xd-cand-card__bar ${ev.grade === "great" ? "is-great" : ""}" aria-hidden="true">
                            <span style="width:${ev.score}%"></span>
                        </div>

                        <div class="xd-cand-card__chips">${chips.join("")}</div>

                        <div class="xd-cand-card__foot">
                            <span>Đánh giá: <strong>${escapeHtml(ev.gradeLabel)}</strong></span>
                            <span>Phân tích 6 tiêu chí ${sym("arrow-right")}</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    // ==================== 5. MODAL PHÂN TÍCH 6 TIÊU CHÍ ====================
    const openDetailModal = (ev) => {
        const modal = document.getElementById("xd-detail-modal");
        const body = document.getElementById("xd-modal-body");
        if (!modal || !body || !ev) return;

        lastFocused = document.activeElement;
        const namePrefix = ev.personName ? `${ev.personName} — ` : "";
        setText(
            "xd-modal-badge",
            `Điểm xông đất năm ${ev.target.year} (${ev.target.canChi}): ${ev.score}/100 • ${ev.gradeLabel}`,
        );
        setText("xd-modal-title", `${namePrefix}${ev.guest.year} (${ev.guest.canChi} • ${ev.guest.napAm})`);

        const warnBanner = ev.warnings.length
            ? `
                <div class="xd-criteria-item xd-criteria-item--bad">
                    <div class="xd-criteria-item__top">
                        <strong>${sym("warn")} Lưu ý đặc biệt năm ${ev.target.year}</strong>
                        <span>Cần cân nhắc</span>
                    </div>
                    <p>Tuổi ${ev.guest.canChi} trong năm ${ev.target.canChi} gặp: <strong>${escapeHtml(ev.warnings.join(" • "))}</strong>. Nên ưu tiên người không phạm hạn để lấy vía nhẹ nhàng nhất.</p>
                </div>
            `
            : "";

        const criteriaHtml = ev.criteria
            .map(
                (c) => `
                    <div class="xd-criteria-item xd-criteria-item--${c.status}">
                        <div class="xd-criteria-item__top">
                            <strong>${escapeHtml(c.title)}</strong>
                            <span>${escapeHtml(c.label)} (${c.score}/${c.max}đ)</span>
                        </div>
                        <p>${escapeHtml(c.desc)}</p>
                    </div>
                `,
            )
            .join("");

        body.innerHTML = warnBanner + criteriaHtml;

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "xd-detail-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-xd-modal-open");
        document.body.classList.add("is-xd-modal-open");
        modal.querySelector(".xd-modal__close")?.focus();
    };

    const closeDetailModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("xd-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-xd-modal-open");
        document.body.classList.remove("is-xd-modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    const renderAll = () => {
        renderHeaderAndTet();
        renderHostSummary();
        renderFamilyEvaluations();
        renderTopCandidates();
        if (lastCustomEval) {
            lastCustomEval = window.XongDatEngine.evaluateGuestForHost(
                hostLunarYear,
                lastCustomEval.guest.year,
                targetYear,
                { personName: lastCustomEval.personName, relation: "Khách dự kiến" },
            );
            renderCustomResult(lastCustomEval);
        }
    };

    const renderCustomResult = (ev) => {
        const box = document.getElementById("xd-custom-result");
        if (!box || !ev) return;
        box.hidden = false;
        box.innerHTML = `
            <div class="xd-family-row">
                <div class="xd-family-row__left">
                    <span class="xd-zodiac-avatar xd-zodiac-avatar--sm" aria-hidden="true">
                        <img src="./assets/icons/zodiac/${escapeHtml(ev.guest.zodiacFile)}.svg" alt="" />
                    </span>
                    <div class="xd-family-row__meta">
                        <strong>
                            ${escapeHtml(ev.personName || `Khách sinh năm ${ev.guest.year}`)}
                            <span class="xd-tag">${ev.guest.canChi}</span>
                        </strong>
                        <small>
                            ${escapeHtml(ev.guest.napAm)} • ${ev.tuoiMu} tuổi mụ
                            ${ev.warnings.length ? ` • Lưu ý: ${escapeHtml(ev.warnings.join(", "))}` : " • Không phạm hạn Thái Tuế / Tam Tai"}
                        </small>
                    </div>
                </div>
                <div class="xd-family-row__right">
                    <span class="xd-score-pill xd-score-pill--${ev.grade}">
                        ${ev.score}/100 • ${escapeHtml(ev.gradeLabel)}
                    </span>
                    <button type="button" class="xd-btn xd-btn--ghost" data-xd-custom-detail="1">
                        Xem 6 tiêu chí
                    </button>
                </div>
            </div>
        `;
    };

    // ==================== 6. CONTROLS & SỰ KIỆN ====================
    const initControls = () => {
        const yearHost = document.getElementById("xd-year-ctrl");
        if (window.BentoControls && yearHost) {
            yearPickerCtrl = window.BentoControls.createYearPicker(yearHost, {
                id: "xd-year-bento",
                year: targetYear,
                minYear: 2020,
                maxYear: 2060,
                onChange: (nextYr) => {
                    targetYear = nextYr;
                    syncUrlParams();
                    renderAll();
                },
            });
        }
    };

    const bindEvents = () => {
        document.getElementById("xd-year-prev")?.addEventListener("click", () => {
            targetYear = Math.max(2020, targetYear - 1);
            syncUrlParams();
            renderAll();
        });

        document.getElementById("xd-year-next")?.addEventListener("click", () => {
            targetYear = Math.min(2060, targetYear + 1);
            syncUrlParams();
            renderAll();
        });

        // Preview gia chủ khi gõ
        const hostInput = document.getElementById("xd-host-input");
        const hostPreview = document.getElementById("xd-host-preview");
        hostInput?.addEventListener("input", () => {
            const val = hostInput.value.trim();
            if (!val) {
                hostPreview.className = "xd-input-hint";
                hostPreview.textContent = "Tự động quy đổi chuẩn Âm lịch cho người sinh trước Tết.";
                return;
            }
            const parsed = window.XongDatEngine.parseBirthInput(val);
            if (parsed) {
                hostPreview.className = "xd-input-hint is-valid";
                hostPreview.textContent = `Nhận diện: ${parsed.note}`;
            } else {
                hostPreview.className = "xd-input-hint is-error";
                hostPreview.textContent = "Hãy nhập năm Âm 4 chữ số (VD: 1986) hoặc ngày Dương dd/mm/yyyy.";
            }
        });

        document.getElementById("xd-host-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const parsed = window.XongDatEngine.parseBirthInput(hostInput?.value || "");
            if (!parsed) {
                hostPreview.className = "xd-input-hint is-error";
                hostPreview.textContent = "Định dạng ngày/năm sinh chưa hợp lệ (VD: 1986 hoặc 13/01/1987).";
                hostInput?.focus();
                return;
            }
            hostLunarYear = parsed.lunarYear;
            const profile = window.XongDatEngine.getProfileAndFamily();
            hostDisplayName =
                profile.isLoggedIn && profile.selfParsed?.lunarYear === hostLunarYear
                    ? profile.user.name || "Gia chủ"
                    : "Gia chủ tra cứu";
            syncUrlParams();
            renderAll();
        });

        document.getElementById("xd-use-profile-btn")?.addEventListener("click", () => {
            const profile = window.XongDatEngine.getProfileAndFamily();
            if (!profile.selfParsed) return;
            hostLunarYear = profile.selfParsed.lunarYear;
            hostDisplayName = profile.user.name || "Gia chủ";
            if (hostInput) hostInput.value = profile.selfParsed.solarDateStr || String(hostLunarYear);
            if (hostPreview) {
                hostPreview.className = "xd-input-hint is-valid";
                hostPreview.textContent = `Đã khôi phục: ${profile.selfParsed.note}`;
            }
            syncUrlParams();
            renderAll();
        });

        // Tab Người thân / Kiểm tra 1 người
        document.querySelectorAll("[data-xd-tab]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.xdTab;
                document.querySelectorAll("[data-xd-tab]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-selected", String(act));
                });
                window.BentoUI?.syncPill(document.getElementById("xd-check-tabs"), btn, { animate: true });
                const pFam = document.getElementById("xd-panel-family");
                const pCus = document.getElementById("xd-panel-custom");
                if (pFam) pFam.hidden = key !== "family";
                if (pCus) pCus.hidden = key !== "custom";
            });
        });

        // Kiểm tra 1 người bất kỳ
        const guestBirthInput = document.getElementById("xd-guest-birth");
        const guestPreview = document.getElementById("xd-guest-preview");
        guestBirthInput?.addEventListener("input", () => {
            const val = guestBirthInput.value.trim();
            if (!val) {
                guestPreview.className = "xd-input-hint";
                guestPreview.textContent = "Nhập năm sinh của người dự định nhờ xông đất để xem độ hợp.";
                return;
            }
            const parsed = window.XongDatEngine.parseBirthInput(val);
            if (parsed) {
                guestPreview.className = "xd-input-hint is-valid";
                guestPreview.textContent = parsed.note;
            } else {
                guestPreview.className = "xd-input-hint is-error";
                guestPreview.textContent = "Nhập năm 4 chữ số (VD: 1990) hoặc ngày dd/mm/yyyy.";
            }
        });

        document.getElementById("xd-custom-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const parsed = window.XongDatEngine.parseBirthInput(guestBirthInput?.value || "");
            if (!parsed) {
                guestPreview.className = "xd-input-hint is-error";
                guestPreview.textContent = "Vui lòng nhập năm sinh Âm (VD: 1990) hoặc ngày sinh Dương hợp lệ.";
                guestBirthInput?.focus();
                return;
            }
            const nameVal =
                document.getElementById("xd-guest-name")?.value.trim() || `Khách sinh năm ${parsed.lunarYear}`;
            lastCustomEval = window.XongDatEngine.evaluateGuestForHost(hostLunarYear, parsed.lunarYear, targetYear, {
                personName: nameVal,
                relation: "Khách dự kiến",
            });
            renderCustomResult(lastCustomEval);
        });

        // Bộ lọc Top 10
        document.querySelectorAll("[data-xd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.xdFilter;
                document.querySelectorAll("[data-xd-filter]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
                window.BentoUI?.syncPill(document.getElementById("xd-top-filters"), btn, { animate: true });
                renderTopCandidates();
            });
        });

        // Click mở Modal chi tiết & đóng Modal
        document.addEventListener("click", (e) => {
            const topCard = e.target.closest("[data-xd-top-idx]");
            if (topCard) {
                const ev = currentTopList[Number(topCard.dataset.xdTopIdx)];
                if (ev) openDetailModal(ev);
                return;
            }

            const famBtn = e.target.closest("[data-xd-fam-idx]");
            if (famBtn) {
                const ev = currentFamilyEvaluations[Number(famBtn.dataset.xdFamIdx)];
                if (ev) openDetailModal(ev);
                return;
            }

            if (e.target.closest("[data-xd-custom-detail]") && lastCustomEval) {
                openDetailModal(lastCustomEval);
                return;
            }

            if (e.target.closest("[data-xd-close-modal]")) {
                closeDetailModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeDetailModal();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "xd-detail-modal") closeDetailModal({ restoreFocus: false });
        });

        const syncProfileChanges = () => {
            initHostFromProfile();
            renderAll();
        };
        window.addEventListener("reminder-updated", syncProfileChanges);
        window.addEventListener("storage", (e) => {
            if (e.key === "feng_shui_user_session" || e.key === "feng_shui_family_members") {
                syncProfileChanges();
            }
        });
    };

    const boot = () => {
        if (document.body.dataset.page !== "xongdat" || !window.XongDatEngine) return;
        readInitialParams();
        initHostFromProfile();
        initControls();
        bindEvents();
        renderAll();
        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("xd-check-tabs"), null, { animate: false });
            window.BentoUI?.syncPill(document.getElementById("xd-top-filters"), null, { animate: false });
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
