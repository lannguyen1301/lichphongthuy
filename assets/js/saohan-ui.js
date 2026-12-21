// assets/js/saohan-ui.js
// Điều khiển trang Xem Sao Hạn Gia Đình (saohan.html):
// - Đồng bộ BentoControls (bento-select.js), 2 chế độ nhập ngày/năm sinh (Nhập nhanh | Chọn lịch DL 3 cột)
// - Tự nạp Bản thân + Người thân từ Hồ sơ, Xuất PDF / Word / Copy
// - Modal chi tiết cúng sao có nút mở thẳng bài Văn Khấn Cúng Sao Giải Hạn đúng tên sao
(() => {
    const MANUAL_LIST_KEY = "feng_shui_saohan_manual_list_v1";

    const ELEMENT_CLASS_MAP = {
        metal: "is-kim",
        wood: "is-moc",
        water: "is-thuy",
        fire: "is-hoa",
        earth: "is-tho",
    };

    let viewYear = new Date().getFullYear();
    let activeGender = "male";
    let birthInputMode = "quick";
    let pickDay = 13;
    let pickMonth = 1;
    let pickYear = 1987;
    let pickYearStart = 1980;

    let yearPickerCtrl = null;
    let currentEvaluatedRows = [];
    let lastFocused = null;

    const pad = (n) => String(n).padStart(2, "0");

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

    const sym = (name) => `<i class="sh-sym sh-sym--${name}" aria-hidden="true"></i>`;

    const showFeedback = (msg) => {
        const el = document.getElementById("sh-inline-feedback");
        if (!el) return;
        el.textContent = msg;
        el.hidden = false;
        clearTimeout(el._timer);
        el._timer = setTimeout(() => {
            el.hidden = true;
        }, 3500);
    };

    const loadManualMembers = () => {
        try {
            const raw = JSON.parse(localStorage.getItem(MANUAL_LIST_KEY) || "[]");
            return Array.isArray(raw) ? raw : [];
        } catch (err) {
            return [];
        }
    };

    const saveManualMembers = (list) => {
        localStorage.setItem(MANUAL_LIST_KEY, JSON.stringify(list));
    };

    const readInitialYear = () => {
        try {
            const params = new URLSearchParams(window.location.search);
            const yr = Number(params.get("year"));
            if (yr >= 1900 && yr <= 2100) viewYear = yr;
        } catch (err) {
            // Giữ năm hiện tại
        }
    };

    const syncUrlYear = () => {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("year", String(viewYear));
            window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
        } catch (err) {
            // Bỏ qua khi chạy file://
        }
    };

    // ==================== 1. BỘ CHỌN 3 CỘT NGÀY • THÁNG • NĂM SINH ====================
    const closeAllBirthPickers = (exceptEl = null) => {
        document.querySelectorAll("#sh-birth-picker-panel .sh-picker[open]").forEach((dd) => {
            if (dd !== exceptEl) dd.removeAttribute("open");
        });
    };

    const getActiveBirthRawValue = () => {
        if (birthInputMode === "picker") {
            return `${pad(pickDay)}/${pad(pickMonth)}/${pickYear}`;
        }
        return document.getElementById("sh-input-birth")?.value.trim() || "";
    };

    const updateBirthPreview = () => {
        const preview = document.getElementById("sh-birth-preview");
        if (!preview || !window.SaoHanEngine) return;

        const val = getActiveBirthRawValue();
        if (!val) {
            preview.className = "sh-birth-preview";
            preview.textContent = "Hệ thống tự nhận diện sinh trước Tết để tính đúng tuổi mụ Âm lịch.";
            return;
        }

        const parsed = window.SaoHanEngine.parseBirthInput(val);
        if (parsed) {
            preview.className = "sh-birth-preview is-valid";
            preview.textContent = `Nhận diện: ${parsed.displayBirth} — ${parsed.note}`;
        } else {
            preview.className = "sh-birth-preview is-error";
            preview.textContent =
                "Định dạng chưa đúng. Hãy nhập năm 4 chữ số (VD: 1986) hoặc ngày dd/mm/yyyy (VD: 20/01/1987).";
        }
    };

    const renderBirthPickerCells = () => {
        const maxDays = new Date(pickYear, pickMonth, 0).getDate();
        if (pickDay > maxDays) pickDay = maxDays;

        setText("sh-pick-day-text", `Ngày ${pad(pickDay)}`);
        setText("sh-pick-month-text", `Tháng ${pad(pickMonth)}`);
        setText("sh-pick-year-text", `Năm ${pickYear}`);
        setText("sh-pick-year-range", `${pickYearStart} – ${pickYearStart + 11}`);

        const dayList = document.getElementById("sh-pick-day-list");
        if (dayList) {
            dayList.innerHTML = Array.from({ length: maxDays }, (_, i) => i + 1)
                .map(
                    (d) =>
                        `<button type="button" data-pick-day="${d}" class="${d === pickDay ? "is-selected" : ""}">${pad(d)}</button>`,
                )
                .join("");
        }

        const monthList = document.getElementById("sh-pick-month-list");
        if (monthList) {
            monthList.innerHTML = Array.from({ length: 12 }, (_, i) => i + 1)
                .map(
                    (m) =>
                        `<button type="button" data-pick-month="${m}" class="${m === pickMonth ? "is-selected" : ""}">T${pad(m)}</button>`,
                )
                .join("");
        }

        const yearList = document.getElementById("sh-pick-year-list");
        if (yearList) {
            yearList.innerHTML = Array.from({ length: 12 }, (_, i) => pickYearStart + i)
                .map(
                    (y) =>
                        `<button type="button" data-pick-year="${y}" class="${y === pickYear ? "is-selected" : ""}">${y}</button>`,
                )
                .join("");
        }

        if (birthInputMode === "picker") {
            updateBirthPreview();
        }
    };

    // ==================== 2. DẢI ĐỒNG BỘ HỒ SƠ & RENDER BẢNG ====================
    const renderAll = () => {
        if (!window.SaoHanEngine) return;

        const canChi = window.SaoHanEngine.getCanChiYear(viewYear);
        setText("sh-hero-year-label", `Năm ${viewYear} (${canChi})`);
        setText("sh-summary-year", `${viewYear} (${canChi})`);
        yearPickerCtrl?.setYear(viewYear);

        const profileInfo = window.SaoHanEngine.getProfileMembers();
        const manualList = loadManualMembers();

        const strip = document.getElementById("sh-sync-strip");
        const stripText = document.getElementById("sh-sync-text");
        const stripLink = document.getElementById("sh-sync-link");
        const saveProfileWrap = document.getElementById("sh-save-profile-wrap");

        if (strip && stripText && stripLink) {
            if (profileInfo.isLoggedIn) {
                strip.classList.remove("is-guest");
                stripText.innerHTML = `Đã tự động đồng bộ <strong>${profileInfo.members.length} thành viên</strong> từ Hồ sơ của <strong>${escapeHtml(profileInfo.user.name || "bạn")}</strong>. Mọi thay đổi ở tab Gia đình trên Hồ sơ sẽ tự cập nhật tại đây.`;
                stripLink.href = "./profile.html#family";
                stripLink.innerHTML = `<span>Quản lý Gia đình trên Hồ sơ</span>${sym("arrow-right")}`;
                if (saveProfileWrap) saveProfileWrap.hidden = false;
            } else {
                strip.classList.add("is-guest");
                stripText.innerHTML = `Đăng nhập tài khoản để bảng Sao Hạn <strong>tự động nạp sẵn Bản thân &amp; Người thân</strong> ngay trong Hồ sơ mỗi năm mà không cần nhập lại.`;
                stripLink.href = "./sign-in.html";
                stripLink.innerHTML = `<span>Đăng nhập để đồng bộ</span>${sym("arrow-right")}`;
                if (saveProfileWrap) saveProfileWrap.hidden = true;
            }
        }

        const combinedRaw = [...profileInfo.members, ...manualList];
        currentEvaluatedRows = combinedRaw.map((m) => window.SaoHanEngine.evaluatePerson(m, viewYear)).filter(Boolean);

        let goodCount = 0;
        let neutralCount = 0;
        let badCount = 0;
        currentEvaluatedRows.forEach((r) => {
            if (!r.star) return;
            if (r.star.level === "good") goodCount++;
            else if (r.star.level === "bad") badCount++;
            else neutralCount++;
        });

        setText("sh-kpi-good", String(goodCount));
        setText("sh-kpi-neutral", String(neutralCount));
        setText("sh-kpi-bad", String(badCount));
        setText("sh-table-count-label", `${currentEvaluatedRows.length} thành viên trong bảng năm ${viewYear}`);

        const wrap = document.getElementById("sh-table-wrap");
        if (!wrap) return;

        if (!currentEvaluatedRows.length) {
            wrap.innerHTML = `
                <div class="sh-empty">
                    Chưa có thành viên nào trong bảng. Hãy nhập <strong>Họ tên</strong> và <strong>Năm sinh Âm / Ngày sinh Dương</strong> ở khung trên rồi bấm <strong>Thêm vào bảng</strong> (hoặc đăng nhập để tự nạp từ Hồ sơ).
                </div>
            `;
            return;
        }

        const rowsHtml = currentEvaluatedRows
            .map((r, idx) => {
                const sourceTag =
                    r.source === "self"
                        ? `<span class="sh-source-tag">Bản thân</span>`
                        : r.source === "family"
                          ? `<span class="sh-source-tag">${escapeHtml(r.relation || "Hồ sơ")}</span>`
                          : "";

                const starCell = r.isFutureBirth
                    ? `<span class="sh-han-pill">Chưa sinh</span>`
                    : r.isUnderAge
                      ? `<span class="sh-han-pill">Dưới 10 tuổi</span>`
                      : `<span class="sh-star-pill sh-star-pill--${r.star.level}">${escapeHtml(r.star.name)}</span>`;

                const elemCell = r.star
                    ? `<strong class="${ELEMENT_CLASS_MAP[r.star.element] || ""}">${escapeHtml(r.star.elementVn)}</strong>`
                    : "—";

                const hanCell = r.han
                    ? `<span class="sh-han-pill ${r.han.level === "bad" ? "sh-han-pill--bad" : ""}">${escapeHtml(r.han.name)}</span>`
                    : "—";

                const extraFlags = [];
                if (r.tamTai?.has) extraFlags.push(`<span>${escapeHtml(r.tamTai.label)}</span>`);
                if (r.kimLau?.has) extraFlags.push(`<span>${escapeHtml(r.kimLau.label)}</span>`);
                if (r.hoangOc?.has) extraFlags.push(`<span>${escapeHtml(r.hoangOc.label)}</span>`);
                if (!extraFlags.length && !r.isUnderAge)
                    extraFlags.push(`<span class="is-safe">Không phạm hạn lớn</span>`);

                const canDelete = r.source === "manual";

                return `
                    <tr>
                        <td>${idx + 1}</td>
                        <td data-label="Họ và tên">
                            <div class="sh-member-cell">
                                <strong>${escapeHtml(r.name)}${sourceTag}</strong>
                                ${r.birth.beforeTet ? `<small>${escapeHtml(r.birth.note)}</small>` : ""}
                            </div>
                        </td>
                        <td data-label="Năm sinh Âm">
                            <div class="sh-member-cell">
                                <strong>${escapeHtml(r.birth.displayBirth)}</strong>
                                ${r.birth.solarDateStr && !r.birth.beforeTet ? `<small>DL: ${escapeHtml(r.birth.solarDateStr)}</small>` : ""}
                            </div>
                        </td>
                        <td data-label="Giới tính">${escapeHtml(r.genderLabel)}</td>
                        <td data-label="Tuổi mụ"><strong>${r.tuoiMu > 0 ? `${r.tuoiMu} tuổi` : "—"}</strong></td>
                        <td data-label="Sao chiếu mệnh">${starCell}</td>
                        <td data-label="Ngũ Hành">${elemCell}</td>
                        <td data-label="Niên hạn">${hanCell}</td>
                        <td data-label="Tam Tai / Kim Lâu / Hoang Ốc">
                            <div class="sh-extra-flags">${extraFlags.join("")}</div>
                        </td>
                        <td data-label="Thao tác">
                            <div class="sh-row-actions">
                                <button
                                    type="button"
                                    class="sh-btn sh-btn--ghost sh-btn--sm"
                                    data-sh-detail-idx="${idx}"
                                >
                                    ${sym("eye")}
                                    <span>Chi tiết</span>
                                </button>
                                ${
                                    canDelete
                                        ? `<button type="button" class="sh-icon-btn" data-sh-del-id="${escapeHtml(r.id)}" aria-label="Xóa ${escapeHtml(r.name)}" title="Xóa khỏi danh sách tạm">${sym("trash")}</button>`
                                        : ""
                                }
                            </div>
                        </td>
                    </tr>
                `;
            })
            .join("");

        wrap.innerHTML = `
            <table class="sh-table">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Họ và tên</th>
                        <th>Năm sinh Âm</th>
                        <th>Giới tính</th>
                        <th>Tuổi mụ</th>
                        <th>Sao</th>
                        <th>Hành</th>
                        <th>Hạn</th>
                        <th>Hạn phụ</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        `;
    };

    // ==================== 3. MODAL CHI TIẾT CÚNG SAO & NỐI VĂN KHẤN ====================
    const openDetailModal = (row) => {
        const modal = document.getElementById("sh-detail-modal");
        const body = document.getElementById("sh-modal-body");
        if (!modal || !body || !row) return;

        lastFocused = document.activeElement;
        const canChi = window.SaoHanEngine.getCanChiYear(row.viewYear);
        setText("sh-modal-badge", `Năm ${row.viewYear} (${canChi}) • ${row.genderLabel} • ${row.tuoiMu} tuổi mụ`);
        setText("sh-modal-title", `${row.name} — ${row.birth.displayBirth}`);

        if (row.isUnderAge) {
            body.innerHTML = `
                <div class="sh-detail-box sh-detail-box--good">
                    <h4>${sym("sparkle")}<span>Chưa đến tuổi tính Sao Cửu Diệu (dưới 10 tuổi mụ)</span></h4>
                    <p>Theo lệ cổ truyền, trẻ từ 1 đến 9 tuổi mụ chưa tính Cửu Diệu và Bát Hạn; gia đình chỉ cần chú ý chăm sóc sức khỏe, ăn ngủ điều độ theo thời tiết.</p>
                </div>
            `;
        } else {
            const s = row.star;
            const h = row.han;
            const starTone = s.level === "good" ? "good" : s.level === "bad" ? "bad" : "";
            const hanTone = h.level === "bad" ? "bad" : "";

            // Chuẩn hóa tên sao (VD: "La Hầu" -> "lahau") khớp tuyệt đối với vankhan-ui.js
            const starSlug = String(s.name || s.id || "")
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/đ/g, "d")
                .replace(/[^a-z0-9]/g, "");

            body.innerHTML = `
                <div class="sh-detail-box ${starTone ? `sh-detail-box--${starTone}` : ""}">
                    <h4>${sym(s.level === "bad" ? "warn" : "sparkle")}<span>Sao chiếu mệnh: ${escapeHtml(s.name)} (Hành ${escapeHtml(s.elementVn)} • ${escapeHtml(s.levelLabel)})</span></h4>
                    <p>${escapeHtml(s.summary)}</p>
                    <p><strong>Tháng lưu ý:</strong> ${escapeHtml(s.badMonths)} • <strong>Tháng thuận lợi:</strong> ${escapeHtml(s.goodMonths)}</p>
                    <p><strong>Lời khuyên ứng dụng:</strong> ${escapeHtml(s.advice)}</p>
                </div>

                <div class="sh-detail-box">
                    <h4>${sym("sparkle")}<span>Hướng dẫn lễ cúng Sao ${escapeHtml(s.name)} (Tham khảo dân gian)</span></h4>
                    <div class="sh-ritual-grid">
                        <div><small>Ngày cúng Âm lịch</small><strong>${escapeHtml(s.ritual.lunarDay)}</strong></div>
                        <div><small>Khung giờ lễ</small><strong>${escapeHtml(s.ritual.time)}</strong></div>
                        <div><small>Hướng quay lạy</small><strong>${escapeHtml(s.ritual.direction)}</strong></div>
                        <div><small>Số đèn &amp; Màu bài vị</small><strong>${escapeHtml(s.ritual.lamps)} • ${escapeHtml(s.ritual.tabletColor)}</strong></div>
                    </div>
                    <p><strong>Danh hiệu bài vị:</strong> ${escapeHtml(s.ritual.title)}.</p>
                    <div style="margin-top: 0.4rem;">
                        <a
                            href="./vankhan-detail.html?slug=cung-sao-giai-han&star=${encodeURIComponent(starSlug)}"
                            class="sh-btn sh-btn--ghost sh-btn--sm"
                        >
                            <span>Mở bài Văn Khấn Sao ${escapeHtml(s.name)}</span>
                            ${sym("arrow-right")}
                        </a>
                    </div>
                </div>

                <div class="sh-detail-box ${hanTone ? `sh-detail-box--${hanTone}` : ""}">
                    <h4>${sym("warn")}<span>Niên hạn: ${escapeHtml(h.name)} (${escapeHtml(h.levelLabel)})</span></h4>
                    <p><strong>Trọng tâm:</strong> ${escapeHtml(h.focus)}. ${escapeHtml(h.summary)}</p>
                    <p><strong>Cách phòng tránh:</strong> ${escapeHtml(h.advice)}</p>
                </div>

                <div class="sh-detail-box">
                    <h4>${sym("sparkle")}<span>Đối chiếu 3 hạn xây dựng &amp; đại sự năm ${row.viewYear}</span></h4>
                    <div class="sh-ritual-grid">
                        <div><small>Hạn Tam Tai</small><strong>${escapeHtml(row.tamTai.label)}</strong></div>
                        <div><small>Hạn Kim Lâu</small><strong>${escapeHtml(row.kimLau.label)}</strong></div>
                        <div><small>Hạn Hoang Ốc</small><strong>${escapeHtml(row.hoangOc.label)}</strong></div>
                        <div><small>Mốc quy đổi năm sinh</small><strong>${escapeHtml(row.birth.note)}</strong></div>
                    </div>
                </div>
            `;
        }

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "sh-detail-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-sh-modal-open");
        modal.querySelector(".sh-modal__close")?.focus();
    };

    const closeDetailModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("sh-detail-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-sh-modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    // ==================== 4. KHỞI TẠO CONTROLS & SỰ KIỆN ====================
    const initControls = () => {
        const yearHost = document.getElementById("sh-year-ctrl");
        if (window.BentoControls && yearHost) {
            yearPickerCtrl = window.BentoControls.createYearPicker(yearHost, {
                id: "sh-year-bento",
                year: viewYear,
                minYear: 1900,
                maxYear: 2100,
                onChange: (nextYr) => {
                    viewYear = nextYr;
                    syncUrlYear();
                    renderAll();
                },
            });
        }

        renderBirthPickerCells();
    };

    const bindEvents = () => {
        document.getElementById("sh-year-prev")?.addEventListener("click", () => {
            viewYear = Math.max(1900, viewYear - 1);
            syncUrlYear();
            renderAll();
        });

        document.getElementById("sh-year-next")?.addEventListener("click", () => {
            viewYear = Math.min(2100, viewYear + 1);
            syncUrlYear();
            renderAll();
        });

        document.querySelectorAll("[data-sh-gender]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeGender = btn.dataset.shGender;
                document.querySelectorAll("[data-sh-gender]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
            });
        });

        document.querySelectorAll("[data-sh-birth-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const nextMode = btn.dataset.shBirthMode;
                if (nextMode === "picker" && birthInputMode === "quick") {
                    const typed = document.getElementById("sh-input-birth")?.value.trim() || "";
                    const parsed = window.SaoHanEngine?.parseBirthInput(typed);
                    if (parsed?.mode === "solarDate") {
                        pickDay = parsed.solarDay;
                        pickMonth = parsed.solarMonth;
                        pickYear = parsed.solarYear;
                        pickYearStart = Math.floor(pickYear / 12) * 12;
                    }
                }

                birthInputMode = nextMode;
                document.querySelectorAll("[data-sh-birth-mode]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-pressed", String(act));
                });
                const quickPanel = document.getElementById("sh-birth-quick-panel");
                const pickerPanel = document.getElementById("sh-birth-picker-panel");
                if (quickPanel) quickPanel.hidden = birthInputMode !== "quick";
                if (pickerPanel) pickerPanel.hidden = birthInputMode !== "picker";
                closeAllBirthPickers();
                renderBirthPickerCells();
                updateBirthPreview();
            });
        });

        document.getElementById("sh-input-birth")?.addEventListener("input", updateBirthPreview);

        document.querySelectorAll("#sh-birth-picker-panel .sh-picker").forEach((dd) => {
            dd.addEventListener("toggle", () => {
                if (dd.open) closeAllBirthPickers(dd);
            });
        });

        document.getElementById("sh-pick-day-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pick-day]");
            if (!btn) return;
            e.stopPropagation();
            pickDay = Number(btn.dataset.pickDay);
            document.getElementById("sh-pick-day")?.removeAttribute("open");
            renderBirthPickerCells();
        });

        document.getElementById("sh-pick-month-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pick-month]");
            if (!btn) return;
            e.stopPropagation();
            pickMonth = Number(btn.dataset.pickMonth);
            document.getElementById("sh-pick-month")?.removeAttribute("open");
            renderBirthPickerCells();
        });

        document.getElementById("sh-pick-year-list")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pick-year]");
            if (!btn) return;
            e.stopPropagation();
            pickYear = Number(btn.dataset.pickYear);
            document.getElementById("sh-pick-year")?.removeAttribute("open");
            renderBirthPickerCells();
        });

        document.getElementById("sh-pick-year-prev")?.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            pickYearStart = Math.max(1900, pickYearStart - 12);
            renderBirthPickerCells();
        });

        document.getElementById("sh-pick-year-next")?.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            pickYearStart = Math.min(2090, pickYearStart + 12);
            renderBirthPickerCells();
        });

        document.getElementById("sh-add-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameInput = document.getElementById("sh-input-name");
            const birthInput = document.getElementById("sh-input-birth");
            const saveProfileCb = document.getElementById("sh-save-to-profile");

            const name = nameInput?.value.trim() || "";
            const rawBirth = getActiveBirthRawValue();
            const parsed = window.SaoHanEngine.parseBirthInput(rawBirth);

            if (name.length < 2) {
                showFeedback("Vui lòng nhập họ và tên tối thiểu 2 ký tự.");
                nameInput?.focus();
                return;
            }
            if (!parsed) {
                updateBirthPreview();
                birthInput?.focus();
                return;
            }

            if (saveProfileCb && !saveProfileCb.closest("[hidden]") && saveProfileCb.checked) {
                window.SaoHanEngine.addMemberToProfileFamily({
                    name,
                    parsedBirth: parsed,
                    gender: activeGender,
                    relation: "Người thân",
                });
                saveProfileCb.checked = false;
                showFeedback(`Đã thêm ${name} vào bảng và lưu vào Danh sách Người thân trên Hồ sơ!`);
            } else {
                const list = loadManualMembers();
                list.push({
                    id: `manual_${Date.now()}`,
                    name,
                    birthInput: rawBirth,
                    gender: activeGender,
                    source: "manual",
                });
                saveManualMembers(list);
                showFeedback(`Đã thêm ${name} (${parsed.displayBirth}) vào bảng sao hạn.`);
            }

            nameInput.value = "";
            if (birthInput) birthInput.value = "";
            updateBirthPreview();
            renderAll();
        });

        document.getElementById("sh-export-pdf")?.addEventListener("click", () => {
            if (!currentEvaluatedRows.length) {
                showFeedback("Bảng đang trống — hãy thêm ít nhất 1 thành viên trước khi xuất PDF.");
                return;
            }
            const ok = window.SaoHanEngine.exportPdfPrint(currentEvaluatedRows, viewYear);
            if (!ok) showFeedback("Trình duyệt đang chặn cửa sổ in — vui lòng cho phép popup để lưu PDF.");
        });

        document.getElementById("sh-export-word")?.addEventListener("click", () => {
            if (!currentEvaluatedRows.length) {
                showFeedback("Bảng đang trống — hãy thêm ít nhất 1 thành viên trước khi xuất Word.");
                return;
            }
            window.SaoHanEngine.exportWordDoc(currentEvaluatedRows, viewYear);
            showFeedback(`Đã tải xuống file bang-sao-han-${viewYear}.doc.`);
        });

        document.getElementById("sh-copy-table")?.addEventListener("click", async () => {
            if (!currentEvaluatedRows.length) {
                showFeedback("Bảng đang trống — chưa có dữ liệu để sao chép.");
                return;
            }
            const text = window.SaoHanEngine.buildPlainTextTable(currentEvaluatedRows, viewYear);
            try {
                await navigator.clipboard.writeText(text);
                showFeedback("Đã sao chép trọn bộ bảng Sao Hạn vào bộ nhớ tạm!");
            } catch (err) {
                showFeedback("Trình duyệt không cho phép sao chép tự động — bạn có thể dùng nút Xuất Word.");
            }
        });

        document.getElementById("sh-clear-manual")?.addEventListener("click", () => {
            const list = loadManualMembers();
            if (!list.length) {
                showFeedback("Không có thành viên nhập tạm nào để xóa (các thành viên từ Hồ sơ được giữ nguyên).");
                return;
            }
            saveManualMembers([]);
            renderAll();
            showFeedback("Đã xóa toàn bộ danh sách nhập tạm.");
        });

        document.addEventListener("click", (e) => {
            const path = typeof e.composedPath === "function" ? e.composedPath() : [];
            const insideBirthPicker =
                path.some((node) => node instanceof Element && node.matches("#sh-birth-picker-panel .sh-picker")) ||
                Boolean(e.target?.closest?.("#sh-birth-picker-panel .sh-picker"));

            if (!insideBirthPicker) {
                closeAllBirthPickers();
            }

            const detailBtn = e.target.closest("[data-sh-detail-idx]");
            if (detailBtn) {
                const row = currentEvaluatedRows[Number(detailBtn.dataset.shDetailIdx)];
                if (row) openDetailModal(row);
                return;
            }

            const delBtn = e.target.closest("[data-sh-del-id]");
            if (delBtn) {
                const next = loadManualMembers().filter((m) => String(m.id) !== String(delBtn.dataset.shDelId));
                saveManualMembers(next);
                renderAll();
                showFeedback("Đã xóa thành viên khỏi danh sách tạm.");
                return;
            }

            if (e.target.closest("[data-sh-close-modal]")) {
                closeDetailModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeAllBirthPickers();
                closeDetailModal();
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "sh-detail-modal") closeDetailModal({ restoreFocus: false });
        });

        window.addEventListener("reminder-updated", renderAll);
    };

    const boot = () => {
        if (document.body.dataset.page !== "saohan" || !window.SaoHanEngine) return;
        readInitialYear();
        initControls();
        bindEvents();
        renderAll();
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
