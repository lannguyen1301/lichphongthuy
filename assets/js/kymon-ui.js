/**
 * KyMonUI v4 - Tái sử dụng 100% module dùng chung của dự án:
 *   - window.BentoPicker (renderDaysHtml, renderMonthsHtml, renderYearsHtml, SOLAR_MONTH_META, getYearCanChi, bind, closeAll)
 *   - window.BentoUI     (CANH_GIO_LIST, initSlidingPills, syncPill, openShareModal, copyTextSafe)
 *   - Tab 3: Sơ đồ mặt bằng SVG không đè chữ lưới 9 cung
 *   - Tab 4: Luận giải chuyên sâu thiết kế Bento 4 tầng (KPI + Chủ/Khách + Tam Cát Môn + Chiến lược)
 */
(() => {
    "use strict";

    const MIN_YEAR = 1900;
    const MAX_YEAR = 2100;

    const MOUNTAINS_24 = [
        "Tý", "Quý", "Sửu", "Cấn", "Dần", "Giáp",
        "Mão", "Ất", "Thìn", "Tốn", "Tỵ", "Bính",
        "Ngọ", "Đinh", "Mùi", "Khôn", "Thân", "Canh",
        "Dậu", "Tân", "Tuất", "Càn", "Hợi", "Nhâm",
    ];

    const DIR_LABELS_8 = [
        { min: 337.5, max: 360,   name: "Chính Bắc (Khảm 1)" },
        { min: 0,     max: 22.5,  name: "Chính Bắc (Khảm 1)" },
        { min: 22.5,  max: 67.5,  name: "Đông Bắc (Cấn 8)" },
        { min: 67.5,  max: 112.5, name: "Chính Đông (Chấn 3)" },
        { min: 112.5, max: 157.5, name: "Đông Nam (Tốn 4)" },
        { min: 157.5, max: 202.5, name: "Chính Nam (Ly 9)" },
        { min: 202.5, max: 247.5, name: "Tây Nam (Khôn 2)" },
        { min: 247.5, max: 292.5, name: "Chính Tây (Đoài 7)" },
        { min: 292.5, max: 337.5, name: "Tây Bắc (Càn 6)" },
    ];

    const nowInit = new Date();

    const state = {
        activeTab: "board",
        density: window.matchMedia && window.matchMedia("(max-width: 575.98px)").matches ? "compact" : "full",
        dt: {
            year: nowInit.getFullYear(),
            month: nowInit.getMonth() + 1,
            day: nowInit.getDate(),
            hour: nowInit.getHours(),
            minute: nowInit.getMinutes(),
            yearPageStart: Math.floor((nowInit.getFullYear() - MIN_YEAR) / 12) * 12 + MIN_YEAR,
        },
        chart: null,
        selectedPurposeId: "tai_loc",
        phoneInput: "",
        fs: {
            deg: 180,
            floorPreset: "townhouse",
            uploadedUrl: null,
            overlayOpacity: 75,
        },
        activeModalId: null,
        lastModalTrigger: null,
        isSpeaking: false,
    };

    const $ = (id) => document.getElementById(id);
    const pad = (n) => String(n).padStart(2, "0");

    const esc = (str) =>
        String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    function toneClass(tone) {
        if (tone === "good" || tone === "dai_cat" || tone === "cat") return "is-good";
        if (tone === "bad" || tone === "hung") return "is-bad";
        if (tone === "warn") return "is-warn";
        if (tone === "info") return "is-info";
        return "is-neutral";
    }

    function getHourSlotIndex(hour24) {
        return Math.floor(((Number(hour24) + 1) % 24) / 2);
    }

    // =========================================================================
    // 1. BỘ CHỌN NGÀY / THÁNG / NĂM / 12 CANH GIỜ (DÙNG TRỰC TIẾP BENTOPICKER & BENTOUI)
    // =========================================================================

    function renderYearGrid(query = "") {
        const list = $("km-year-list");
        if (!list || !window.BentoPicker) return;

        const trimmed = String(query || "").trim();
        state.dt.yearPageStart = Math.max(MIN_YEAR, Math.min(MAX_YEAR - 11, state.dt.yearPageStart));
        const rangeEnd = Math.min(MAX_YEAR, state.dt.yearPageStart + 11);

        const navEl = $("km-year-nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        const rangeEl = $("km-year-range-label");
        if (rangeEl) rangeEl.textContent = `${state.dt.yearPageStart} – ${rangeEnd}`;

        const prevBtn = $("km-year-prev-range");
        const nextBtn = $("km-year-next-range");
        if (prevBtn) prevBtn.disabled = state.dt.yearPageStart <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = state.dt.yearPageStart >= MAX_YEAR - 11;

        list.innerHTML = window.BentoPicker.renderYearsHtml({
            selectedYear: state.dt.year,
            startYear: state.dt.yearPageStart,
            minYear: MIN_YEAR,
            maxYear: MAX_YEAR,
            query: trimmed,
            getSubLabel: window.BentoPicker.getYearCanChi,
            dataAttr: "data-km-year",
        });
    }

    function syncAllPickers() {
        const maxDays = new Date(state.dt.year, state.dt.month, 0).getDate();
        if (state.dt.day > maxDays) state.dt.day = maxDays;

        const dayText = $("km-day-text");
        const monthText = $("km-month-text");
        const yearText = $("km-year-text");
        const hourText = $("km-hour-text");

        if (dayText) dayText.textContent = `Ngày ${pad(state.dt.day)}`;
        if (monthText) monthText.textContent = `Tháng ${state.dt.month}`;
        if (yearText) yearText.textContent = `Năm ${state.dt.year}`;

        const dayList = $("km-day-list");
        if (dayList && window.BentoPicker) {
            dayList.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay: state.dt.day,
                maxDays,
                totalSlots: 31,
                dataAttr: "data-km-day",
            });
        }

        const monthList = $("km-month-list");
        if (monthList && window.BentoPicker) {
            monthList.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: state.dt.month,
                metaList: window.BentoPicker.SOLAR_MONTH_META,
                dataAttr: "data-km-month",
            });
        }

        renderYearGrid($("km-year-search")?.value || "");

        const canhList = window.BentoUI?.CANH_GIO_LIST || [];
        const slotIdx = getHourSlotIndex(state.dt.hour);
        const curSlot = canhList[slotIdx];
        if (hourText && curSlot) {
            hourText.textContent = `${curSlot.label} (${pad(state.dt.hour)}:${pad(state.dt.minute)})`;
        }

        const hourList = $("km-hour-list");
        if (hourList && canhList.length) {
            hourList.innerHTML = canhList
                .map((slot) => {
                    const isSel = slot.index === slotIdx;
                    return `
                        <li>
                            <button
                                type="button"
                                role="option"
                                aria-selected="${isSel}"
                                data-km-hour-idx="${slot.index}"
                                class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}"
                            >
                                <span>${esc(slot.label)}</span>
                                <small>${esc(slot.range)}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");
        }
    }

    function shiftHours(deltaHours) {
        const d = new Date(state.dt.year, state.dt.month - 1, state.dt.day, state.dt.hour, state.dt.minute);
        d.setHours(d.getHours() + deltaHours);
        state.dt.year = Math.min(MAX_YEAR, Math.max(MIN_YEAR, d.getFullYear()));
        state.dt.month = d.getMonth() + 1;
        state.dt.day = d.getDate();
        state.dt.hour = d.getHours();
        state.dt.minute = d.getMinutes();
        state.dt.yearPageStart = Math.floor((state.dt.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        syncAllPickers();
        recomputeAndRender();
    }

    function setToNow() {
        const d = new Date();
        state.dt.year = d.getFullYear();
        state.dt.month = d.getMonth() + 1;
        state.dt.day = d.getDate();
        state.dt.hour = d.getHours();
        state.dt.minute = d.getMinutes();
        state.dt.yearPageStart = Math.floor((state.dt.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
        syncAllPickers();
        recomputeAndRender();
    }

    // =========================================================================
    // 2. META STRIP & TAB 1 (LẬP BÀN THỜI GIA)
    // =========================================================================

    function renderMetaStrip(chart) {
        const el = $("km-meta-strip");
        if (!el || !chart) return;

        const p = chart.pillars;
        const zfStar = chart.zhiFu.star ? chart.zhiFu.star.name : "--";
        const zsGate = chart.zhiShi.gate ? chart.zhiShi.gate.name : "--";
        const voidStr = `${chart.hourVoid.branches.join(" – ")} (Cung ${chart.hourVoid.palaces.join(", ")})`;

        el.innerHTML = `
            <div class="km-meta-pillars">
                <span class="km-meta-chip"><strong>Năm:</strong> ${esc(p.year.label)}</span>
                <span class="km-meta-chip"><strong>Tháng:</strong> ${esc(p.month.label)}</span>
                <span class="km-meta-chip"><strong>Ngày:</strong> ${esc(p.day.label)}</span>
                <span class="km-meta-chip"><strong>Giờ:</strong> ${esc(p.hour.label)}</span>
            </div>
            <div class="km-meta-facts">
                <span class="km-pill is-accent">${esc(chart.juLabel)}</span>
                <span class="km-pill">${esc(chart.solarTerm.name)} • ${esc(chart.yuanLabel)}</span>
                <span class="km-pill">Phù Đầu: ${esc(chart.fuTou)}</span>
                <span class="km-pill">Tuần Thủ: ${esc(chart.xunLead.name)} (${esc(chart.xunLead.stem)})</span>
                <span class="km-pill">Trực Phù: ${esc(zfStar)}</span>
                <span class="km-pill">Trực Sử: ${esc(zsGate)}</span>
                <span class="km-pill is-warn">Không Vong: ${esc(voidStr)}</span>
                <span class="km-pill is-info">Dịch Mã: ${esc(chart.horse.branch)} (${esc(chart.horse.dir)})</span>
            </div>
        `;
    }

    function syncDensityUI(animate = false) {
        const board = $("km-board");
        if (board) board.classList.toggle("is-compact", state.density === "compact");
        let activeBtn = null;
        document.querySelectorAll("[data-km-density]").forEach((btn) => {
            const on = btn.dataset.kmDensity === state.density;
            btn.classList.toggle("is-active", on);
            btn.setAttribute("aria-pressed", String(on));
            if (on) activeBtn = btn;
        });
        window.BentoUI?.syncPill($("km-density-switch"), activeBtn, { animate });
    }

    function renderBoard(chart) {
        const board = $("km-board");
        if (!board || !chart) return;

        board.innerHTML = chart.cells
            .map((cell) => {
                if (cell.isCenter) {
                    return `
                        <button
                            type="button"
                            class="km-cell km-cell--center"
                            data-km-palace="5"
                            aria-label="Trung Cung 5 ký Khôn 2, Địa Bàn ${esc(cell.earthStem)}"
                        >
                            <span class="km-cell__palace-tag">Trung Cung 5</span>
                            <strong class="km-cell__center-ju">${esc(chart.juLabel)}</strong>
                            <span class="km-cell__center-stem">Địa Bàn: <b>${esc(cell.earthStem)}</b></span>
                            <span class="km-cell__center-sub">Thiên Cầm ký Khôn 2</span>
                            <span class="km-cell__center-sub">Đáp tại cung ${chart.attachedCenterPalace}</span>
                        </button>
                    `;
                }

                const flagsHtml = cell.flags
                    .map((f) => `<span class="km-flag ${toneClass(f.tone)}">${esc(f.label)}</span>`)
                    .join("");

                const markers = [];
                if (cell.hasDayStem) markers.push('<span class="km-marker is-day">Nhật Can</span>');
                if (cell.hasHourStem) markers.push('<span class="km-marker is-hour">Thời Can</span>');

                const starLabel = cell.star ? cell.star.name : "--";
                const attachedStarNote = cell.carriesCenter ? " + Cầm" : "";
                const gateLabel = cell.gate ? cell.gate.name : "--";
                const deityLabel = cell.deity ? cell.deity.name : "--";
                const heavenLabel =
                    cell.carriesCenter && cell.attachedStem
                        ? `${cell.heavenStem}/${cell.attachedStem}`
                        : cell.heavenStem;

                return `
                    <button
                        type="button"
                        class="km-cell ${toneClass(cell.tone)} ${cell.hasDayStem ? "is-day-palace" : ""}"
                        data-km-palace="${cell.palaceNum}"
                        aria-label="Cung ${esc(cell.palace.trigram)} ${cell.palaceNum}, ${esc(cell.palace.dir)}, ${esc(gateLabel)}, ${esc(starLabel)}, điểm ${cell.score}"
                    >
                        <div class="km-cell__top">
                            <span class="km-cell__deity ${cell.deity ? toneClass(cell.deity.nature) : ""}">${esc(deityLabel)}</span>
                            <span class="km-cell__score">${cell.score}đ</span>
                        </div>

                        <div class="km-cell__mid">
                            <div class="km-cell__left">
                                <span class="km-cell__star ${cell.star ? toneClass(cell.star.nature) : ""}">
                                    ${esc(starLabel)}${esc(attachedStarNote)}
                                </span>
                                <strong class="km-cell__gate ${cell.gate ? toneClass(cell.gate.nature) : ""}">
                                    ${esc(gateLabel)}
                                </strong>
                            </div>

                            <div class="km-cell__stems" title="Thiên Bàn / Địa Bàn">
                                <span class="km-cell__stem-top">${esc(heavenLabel)}</span>
                                <span class="km-cell__stem-bot">${esc(cell.earthStem)}</span>
                            </div>
                        </div>

                        <p class="km-cell__inter ${toneClass(cell.interaction.tone)}">
                            ${esc(cell.interaction.name)}
                        </p>

                        <div class="km-cell__foot">
                            <span class="km-cell__palace-tag">${esc(cell.palace.trigram)} ${cell.palaceNum} • ${esc(cell.palace.dir)}</span>
                            <div class="km-cell__badges">${markers.join("")}${flagsHtml}</div>
                        </div>
                    </button>
                `;
            })
            .join("");

        syncDensityUI(false);
    }

    function renderGateRankings(chart) {
        const el = $("km-gate-bars");
        if (!el || !chart) return;

        el.innerHTML = chart.gateRankings
            .map((g) => {
                const flagTags = g.flags
                    .map((f) => `<span class="km-flag ${toneClass(f.tone)}">${esc(f.label)}</span>`)
                    .join("");
                return `
                    <button type="button" class="km-gate-row" data-km-palace="${g.palaceNum}">
                        <div class="km-gate-row__head">
                            <span class="km-gate-row__name">
                                <strong>${esc(g.gateName)}</strong> • ${esc(g.palaceName)}
                            </span>
                            <strong class="km-gate-row__score ${toneClass(g.tone)}">${g.score}/100</strong>
                        </div>
                        <div class="km-gate-row__track">
                            <div class="km-gate-row__fill ${toneClass(g.tone)}" style="width: ${g.score}%"></div>
                        </div>
                        <div class="km-gate-row__meta">
                            <span>${esc(g.starName)} • ${esc(g.deityName)}</span>
                            <span class="km-gate-row__flags">${flagTags}</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    }

    function renderFormations(chart) {
        const el = $("km-formations");
        if (!el || !chart) return;

        const bestList = chart.bestDirections
            .map((d) => `<li><strong>${esc(d.dir)} (${esc(d.gateName)}):</strong> ${d.score}đ — ${esc(d.starName)}, ${esc(d.deityName)}</li>`)
            .join("");

        const avoidList = chart.avoidDirections
            .map((d) => `<li><strong>${esc(d.dir)} (${esc(d.gateName)}):</strong> ${d.score}đ${d.flags.length ? " — " + esc(d.flags.map((f) => f.label).join(", ")) : ""}</li>`)
            .join("");

        const formItems = chart.formations.length
            ? chart.formations
                  .slice(0, 6)
                  .map(
                      (f) => `
                      <div class="km-form-item ${toneClass(f.tone)}">
                          <strong>${esc(f.label)}</strong>
                          <p>${esc(f.desc)}</p>
                      </div>
                  `,
                  )
                  .join("")
            : `<p class="km-muted">Bàn hiện tại phân bố bình ổn, không phát sinh Phục Ngâm hay Phản Ngâm toàn bàn.</p>`;

        const dayCell = chart.cells.find((c) => c.hasDayStem);
        const hourCell = chart.cells.find((c) => c.hasHourStem);
        el.innerHTML = `
            <div class="km-quick-dirs">
                <div class="km-dir-box is-good">
                    <h3>3 Phương vị đắc lợi</h3>
                    <ul>${bestList}</ul>
                </div>
                <div class="km-dir-box is-warn">
                    <h3>2 Phương vị nên tránh</h3>
                    <ul>${avoidList}</ul>
                </div>
            </div>
            <div class="km-form-list">${formItems}</div>
            <div class="km-host-summary">
                <div class="km-host-summary__item">
                    <span>Nhật Can (${esc(chart.dayStem)} • Chủ thể)</span>
                    <strong>${dayCell ? `${esc(dayCell.palace.trigram)} ${dayCell.palaceNum} • ${esc(dayCell.gate.name)}` : "Ký Khôn 2"}</strong>
                </div>
                <div class="km-host-summary__item">
                    <span>Thời Can (${esc(chart.hourStem)} • Sự việc)</span>
                    <strong>${hourCell ? `${esc(hourCell.palace.trigram)} ${hourCell.palaceNum} • ${esc(hourCell.gate.name)}` : "Ký Khôn 2"}</strong>
                </div>
            </div>
        `;
    }

    // =========================================================================
    // 3. TAB 2: 10 DỤNG THẦN SỰ VIỆC & ĐỐI CHIẾU SĐT
    // =========================================================================

    function renderPurposeTab(chart) {
        const chipsEl = $("km-purpose-chips");
        const detailEl = $("km-purpose-detail");
        if (!chipsEl || !detailEl || !chart) return;

        const list = chart.purposeMap || [];
        if (!list.some((p) => p.id === state.selectedPurposeId) && list.length) {
            state.selectedPurposeId = list[0].id;
        }

        chipsEl.innerHTML = list
            .map((p) => {
                const active = p.id === state.selectedPurposeId;
                return `
                    <button
                        type="button"
                        class="km-chip ${active ? "is-active" : ""}"
                        data-km-purpose="${esc(p.id)}"
                        aria-pressed="${active}"
                    >
                        ${esc(p.label)}
                    </button>
                `;
            })
            .join("");

        const res = window.KyMonEngine.analyzePurpose(chart, state.selectedPurposeId);
        if (!res) {
            detailEl.innerHTML = `<p class="km-muted">Chưa có dữ liệu Dụng Thần.</p>`;
            return;
        }

        const pCell = res.primaryCell;
        const dCell = res.dayCell;

        const subLocs = [];
        if (res.gateCell) subLocs.push(`<li><strong>Cửa Dụng Thần (${esc(res.gateCell.gate.name)}):</strong> Cung ${esc(res.gateCell.palace.trigram)} ${res.gateCell.palaceNum} (${esc(res.gateCell.palace.dir)}) • ${res.gateCell.score}đ</li>`);
        if (res.starCell) subLocs.push(`<li><strong>Sao hỗ trợ (${esc(res.starCell.star.name)}):</strong> Cung ${esc(res.starCell.palace.trigram)} ${res.starCell.palaceNum} (${esc(res.starCell.palace.dir)})</li>`);
        if (res.deityCell) subLocs.push(`<li><strong>Thần trợ lực (${esc(res.deityCell.deity.name)}):</strong> Cung ${esc(res.deityCell.palace.trigram)} ${res.deityCell.palaceNum} (${esc(res.deityCell.palace.dir)})</li>`);
        if (res.stemCell && res.stemVi) subLocs.push(`<li><strong>Thiên Can (${esc(res.stemVi)}):</strong> Cung ${esc(res.stemCell.palace.trigram)} ${res.stemCell.palaceNum} (${esc(res.stemCell.palace.dir)})</li>`);

        detailEl.innerHTML = `
            <div class="km-purpose-verdict ${toneClass(res.verdictTone)}">
                <div class="km-purpose-verdict__head">
                    <strong>${esc(res.purpose.label)}</strong>
                    <span class="km-pill ${toneClass(res.verdictTone)}">${esc(res.verdictLabel)}</span>
                </div>
                <p>${esc(res.purpose.rule)}</p>
            </div>

            <div class="km-purpose-compare">
                <div class="km-mini-box">
                    <span class="km-mini-box__lbl">Cung Nhật Can (${esc(chart.dayStem)})</span>
                    <strong>${dCell ? `${esc(dCell.palace.trigram)} ${dCell.palaceNum} (${esc(dCell.palace.dir)})` : "Ký Khôn 2"}</strong>
                    <small>${dCell && dCell.gate ? `${esc(dCell.gate.name)} • ${esc(dCell.star.name)}` : ""}</small>
                </div>
                <div class="km-mini-box">
                    <span class="km-mini-box__lbl">Cung Dụng Thần chính</span>
                    <strong>${pCell ? `${esc(pCell.palace.trigram)} ${pCell.palaceNum} (${esc(pCell.palace.dir)})` : "--"}</strong>
                    <small>Quan hệ với Nhật Can: ${esc(res.relationToDay.label)}</small>
                </div>
            </div>

            <ul class="km-purpose-locs">${subLocs.join("")}</ul>

            <div class="km-signs-grid">
                <div class="km-sign-box is-good">
                    <h4>Dấu hiệu thuận lợi</h4>
                    <p>${esc(res.purpose.goodSigns)}</p>
                </div>
                <div class="km-sign-box is-warn">
                    <h4>Dấu hiệu cần đề phòng</h4>
                    <p>${esc(res.purpose.badSigns)}</p>
                </div>
            </div>

            ${
                pCell
                    ? `<button type="button" class="km-btn km-btn--ghost" data-km-palace="${pCell.palaceNum}">
                           <span>Mở chi tiết cung ${esc(pCell.palace.trigram)} ${pCell.palaceNum}</span>
                           <i class="km-sym km-sym--arrow-right" aria-hidden="true"></i>
                       </button>`
                    : ""
            }
        `;
    }

    function renderPhoneMatch(chart) {
        const resEl = $("km-phone-result");
        const errEl = $("km-phone-error");
        if (!resEl || !chart) return;

        const raw = state.phoneInput.trim();
        if (!raw) {
            if (errEl) errEl.hidden = true;
            resEl.innerHTML = `
                <div class="km-phone-placeholder">
                    <p>Nhập số điện thoại ở trên để đối chiếu <strong>4 số cuối chia 9</strong> sang cung Lạc Thư trên bàn Kỳ Môn hiện tại, đồng thời chấm điểm nhanh qua lõi <strong>SimEngine</strong>.</p>
                </div>
            `;
            return;
        }

        const matched = window.KyMonEngine.matchPhoneWithChart(chart, raw, window.SimEngine);
        if (!matched || !matched.valid) {
            if (errEl) {
                errEl.textContent = (matched && matched.error) || "Số điện thoại chưa hợp lệ.";
                errEl.hidden = false;
            }
            resEl.innerHTML = "";
            return;
        }

        if (errEl) errEl.hidden = true;
        const cell = matched.cell;
        const sim = matched.simAnalysis;
        const encodedPhone = encodeURIComponent(raw.replace(/\D/g, ""));

        const simSummaryHtml =
            sim && sim.valid
                ? `
                <div class="km-phone-sim-box">
                    <div class="km-phone-sim-box__head">
                        <span>Điểm Phong Thủy SIM 4 tầng</span>
                        <span class="km-pill ${toneClass(sim.grade.tone)}">${sim.totalScore}/100đ • ${esc(sim.grade.label)}</span>
                    </div>
                    <ul class="km-purpose-locs">
                        <li><strong>Bát Cực Linh Số:</strong> ${sim.layers.batCuc.goodCount} cặp Cát / ${sim.layers.batCuc.badCount} cặp Hung (${sim.layers.batCuc.score}/40đ)</li>
                        <li><strong>Quẻ Mai Hoa:</strong> ${esc(sim.layers.iching.primaryHex.name)} (${esc(sim.layers.iching.primaryHex.ratingLabel)})</li>
                        <li><strong>80 Linh Động Số (#${esc(sim.layers.van9LinhDong.linhDongKey)}):</strong> ${esc(sim.layers.van9LinhDong.linhDong.title)}</li>
                    </ul>
                </div>
            `
                : "";

        resEl.innerHTML = `
            <div class="km-phone-palace ${toneClass(cell.tone)}">
                <div class="km-phone-palace__head">
                    <div>
                        <span class="km-mini-box__lbl">4 số cuối ${esc(matched.tail4)} chia 9 dư ${matched.rawPalace}</span>
                        <h3>Cung ${esc(cell.palace.trigram)} ${cell.palaceNum} (${esc(cell.palace.dir)})</h3>
                    </div>
                    <span class="km-pill ${toneClass(cell.tone)}">${cell.score}/100đ</span>
                </div>

                ${
                    matched.mappedToKhon2
                        ? `<p class="km-note-inline">Số dư rơi vào Trung Cung 5 nên theo phép Chuyển Bàn được <strong>ký gửi sang cung Khôn 2</strong>.</p>`
                        : ""
                }

                <ul class="km-purpose-locs">
                    <li><strong>Cửa – Sao – Thần:</strong> ${esc(cell.gate.name)} • ${esc(cell.star.name)} • ${esc(cell.deity.name)}</li>
                    <li><strong>Thập Can Khắc Ứng (${esc(cell.interactionKey)}):</strong> ${esc(cell.interaction.name)} — ${esc(cell.interaction.desc)}</li>
                    <li><strong>Quan hệ với Nhật Can (${esc(chart.dayStem)}):</strong> ${matched.relationToDay ? esc(matched.relationToDay.label) : "Bình hòa"}</li>
                </ul>

                <div class="km-phone-actions">
                    <button type="button" class="km-btn km-btn--ghost" data-km-palace="${cell.palaceNum}">
                        <span>Xem sâu cung ${esc(cell.palace.trigram)} ${cell.palaceNum}</span>
                    </button>
                    <a href="./tra-cuu-phong-thuy-sim.html?phone=${encodedPhone}" class="km-btn km-btn--primary">
                        <span>Mở phân tích SIM &amp; Hóa giải</span>
                        <i class="km-sym km-sym--arrow-right" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
            ${simSummaryHtml}
        `;
    }

    // =========================================================================
    // 4. TAB 3: KỲ MÔN PHONG THỦY (LA BÀN 24 SƠN & MẶT BẰNG KHÔNG ĐÈ CHỮ)
    // =========================================================================

    function resolveDirLabel(deg) {
        const d = ((Number(deg) % 360) + 360) % 360;
        for (let i = 0; i < DIR_LABELS_8.length; i++) {
            if (d >= DIR_LABELS_8[i].min && d < DIR_LABELS_8[i].max) return DIR_LABELS_8[i].name;
        }
        return "Chính Bắc (Khảm 1)";
    }

    function resolveMountainName(deg) {
        const d = ((Number(deg) % 360) + 360) % 360;
        const idx = Math.floor(((d + 7.5) % 360) / 15);
        return MOUNTAINS_24[idx] || "Tý";
    }

    function buildCompassSVG() {
        const cx = 140;
        const cy = 140;
        let ticks = "";
        let labels = "";

        for (let i = 0; i < 24; i++) {
            const angleDeg = i * 15;
            const rad = ((angleDeg - 90) * Math.PI) / 180;
            const radSep = ((angleDeg - 7.5 - 90) * Math.PI) / 180;

            const x1 = cx + Math.cos(radSep) * 96;
            const y1 = cy + Math.sin(radSep) * 96;
            const x2 = cx + Math.cos(radSep) * 132;
            const y2 = cy + Math.sin(radSep) * 132;
            ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="km-svg-sep" />`;

            const tx = cx + Math.cos(rad) * 114;
            const ty = cy + Math.sin(rad) * 114;
            const isCardinal = i % 6 === 0;
            labels += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${angleDeg} ${tx.toFixed(1)} ${ty.toFixed(1)})" class="km-svg-mtn ${isCardinal ? "is-cardinal" : ""}" text-anchor="middle" dominant-baseline="central">${MOUNTAINS_24[i]}</text>`;
        }

        const dir8 = [
            { a: 0, t: "Bắc" }, { a: 45, t: "ĐB" }, { a: 90, t: "Đông" }, { a: 135, t: "ĐN" },
            { a: 180, t: "Nam" }, { a: 225, t: "TN" }, { a: 270, t: "Tây" }, { a: 315, t: "TB" },
        ];
        const innerDirs = dir8
            .map((d) => {
                const rad = ((d.a - 90) * Math.PI) / 180;
                const x = cx + Math.cos(rad) * 76;
                const y = cy + Math.sin(rad) * 76;
                return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" transform="rotate(${d.a} ${x.toFixed(1)} ${y.toFixed(1)})" class="km-svg-dir" text-anchor="middle" dominant-baseline="central">${d.t}</text>`;
            })
            .join("");

        return `
            <svg viewBox="0 0 280 280" class="km-compass-svg" role="img" aria-label="Vòng La bàn 24 Sơn">
                <circle cx="${cx}" cy="${cy}" r="134" class="km-svg-outer" />
                <circle cx="${cx}" cy="${cy}" r="96" class="km-svg-inner" />
                <circle cx="${cx}" cy="${cy}" r="58" class="km-svg-core" />
                ${ticks}
                ${labels}
                ${innerDirs}
            </svg>
        `;
    }

    // Nhãn phòng đẩy sát mép tường để KHÔNG BAO GIỜ đè lên tâm 9 ô lưới Kỳ Môn
    function buildFloorPresetSVG(preset) {
        if (preset === "apartment") {
            return `
                <svg viewBox="0 0 420 420" class="km-floor-svg" aria-label="Sơ đồ căn hộ vuông mẫu">
                    <rect x="20" y="20" width="380" height="380" rx="10" class="km-fl-wall" />
                    <line x1="20" y1="180" x2="210" y2="180" class="km-fl-wall" />
                    <line x1="210" y1="20" x2="210" y2="255" class="km-fl-wall" />
                    <line x1="210" y1="255" x2="400" y2="255" class="km-fl-wall" />
                    <line x1="150" y1="255" x2="150" y2="400" class="km-fl-wall" />
                    <text x="34" y="40" class="km-fl-txt km-fl-txt--start">PHÒNG NGỦ 1</text>
                    <text x="386" y="40" class="km-fl-txt km-fl-txt--end">PHÒNG KHÁCH</text>
                    <text x="34" y="388" class="km-fl-txt km-fl-txt--start">BẾP &amp; ĂN</text>
                    <text x="386" y="388" class="km-fl-txt km-fl-txt--end">PHÒNG NGỦ 2</text>
                    <text x="210" y="414" class="km-fl-door">Cửa chính</text>
                </svg>
            `;
        }
        if (preset === "office") {
            return `
                <svg viewBox="0 0 420 420" class="km-floor-svg" aria-label="Sơ đồ văn phòng làm việc mẫu">
                    <rect x="20" y="20" width="380" height="380" rx="10" class="km-fl-wall" />
                    <rect x="20" y="20" width="144" height="136" class="km-fl-wall" />
                    <rect x="256" y="20" width="144" height="136" class="km-fl-wall" />
                    <rect x="112" y="198" width="196" height="84" rx="6" class="km-fl-desk" />
                    <text x="34" y="40" class="km-fl-txt km-fl-txt--start">PHÒNG HỌP</text>
                    <text x="386" y="40" class="km-fl-txt km-fl-txt--end">GIÁM ĐỐC</text>
                    <text x="210" y="274" class="km-fl-txt">CỤM BÀN LÀM VIỆC</text>
                    <text x="210" y="414" class="km-fl-door">Lối vào / Lễ tân</text>
                </svg>
            `;
        }
        return `
            <svg viewBox="0 0 420 420" class="km-floor-svg" aria-label="Sơ đồ nhà ống mẫu">
                <rect x="74" y="16" width="272" height="384" rx="10" class="km-fl-wall" />
                <line x1="74" y1="146" x2="346" y2="146" class="km-fl-wall" />
                <line x1="74" y1="274" x2="346" y2="274" class="km-fl-wall" />
                <rect x="266" y="162" width="68" height="96" class="km-fl-desk" />
                <text x="210" y="36" class="km-fl-txt">SÂN SAU • BẾP</text>
                <text x="86" y="166" class="km-fl-txt km-fl-txt--start">PHÒNG ĂN</text>
                <text x="300" y="252" class="km-fl-txt">CẦU THANG</text>
                <text x="86" y="294" class="km-fl-txt km-fl-txt--start">PHÒNG KHÁCH</text>
                <text x="210" y="414" class="km-fl-door">Mặt tiền</text>
            </svg>
        `;
    }

    function renderFengShuiTab(chart) {
        const dialEl = $("km-compass-dial");
        if (dialEl && !dialEl.dataset.built) {
            dialEl.innerHTML = buildCompassSVG();
            dialEl.dataset.built = "1";
        }

        const deg = ((Number(state.fs.deg) % 360) + 360) % 360;
        if (dialEl) dialEl.style.transform = `rotate(${-deg}deg)`;

        const dirName = resolveDirLabel(deg);
        const mtnName = resolveMountainName(deg);
        if ($("km-compass-deg")) $("km-compass-deg").textContent = `${deg}°`;
        if ($("km-compass-dir")) $("km-compass-dir").textContent = `Sơn ${mtnName}`;
        if ($("km-compass-note")) {
            $("km-compass-note").innerHTML =
                `Hướng mặt tiền đang đặt tại <strong>${deg}° (${esc(dirName)} • Sơn ${esc(mtnName)})</strong>. Sơ đồ mặt bằng và la bàn xoay đồng bộ theo độ số bạn chọn.`;
        }

        const bgEl = $("km-floor-bg");
        if (bgEl) {
            if (state.fs.uploadedUrl) {
                bgEl.innerHTML = `<img src="${state.fs.uploadedUrl}" alt="Sơ đồ mặt bằng người dùng tải lên" class="km-floor-img" />`;
            } else {
                bgEl.innerHTML = buildFloorPresetSVG(state.fs.floorPreset);
            }
            bgEl.style.transform = `rotate(${deg - 180}deg)`;
        }

        const gridEl = $("km-floor-grid");
        if (gridEl && chart) {
            gridEl.style.opacity = String(state.fs.overlayOpacity / 100);
            gridEl.innerHTML = chart.cells
                .map((cell) => {
                    if (cell.isCenter) {
                        return `
                            <button type="button" class="km-fcell is-center" data-km-palace="5">
                                <span class="km-fcell__pill">
                                    <span class="km-fcell__dir">Trung 5</span>
                                    <strong class="km-fcell__gate">${esc(cell.earthStem)}</strong>
                                </span>
                            </button>
                        `;
                    }
                    return `
                        <button type="button" class="km-fcell ${toneClass(cell.tone)}" data-km-palace="${cell.palaceNum}">
                            <span class="km-fcell__pill">
                                <span class="km-fcell__dir">${esc(cell.palace.dir)}</span>
                                <strong class="km-fcell__gate">${esc(cell.gate.name)}</strong>
                                <span class="km-fcell__meta">${esc(cell.heavenStem)}/${esc(cell.earthStem)} • ${cell.score}đ</span>
                            </span>
                        </button>
                    `;
                })
                .join("");
        }

        const tipsEl = $("km-fs-tips");
        if (tipsEl && chart) {
            const goodTips = chart.bestDirections
                .map(
                    (d) => `
                    <article class="km-fs-tip is-good">
                        <div class="km-fs-tip__head">
                            <strong>Góc ${esc(d.dir)} (${esc(d.gateName)})</strong>
                            <span class="km-pill is-good">${d.score}đ</span>
                        </div>
                        <p>Nên ưu tiên ngồi làm việc, tiếp khách, mở đèn sáng hoặc giữ thông thoáng góc này để đón khí ${esc(d.starName)} – ${esc(d.deityName)}.</p>
                    </article>
                `,
                )
                .join("");

            const badTips = chart.avoidDirections
                .map(
                    (d) => `
                    <article class="km-fs-tip is-warn">
                        <div class="km-fs-tip__head">
                            <strong>Góc ${esc(d.dir)} (${esc(d.gateName)})</strong>
                            <span class="km-pill is-warn">${d.score}đ</span>
                        </div>
                        <p>Nên giữ yên tĩnh, dọn gọn gàng, tránh đặt việc thương lượng quan trọng hoặc gõ đục lớn tại góc này trong khung giờ hiện tại.</p>
                    </article>
                `,
                )
                .join("");

            tipsEl.innerHTML = goodTips + badTips;
        }
    }

    // =========================================================================
    // 5. TAB 4: LUẬN GIẢI CHUYÊN SÂU — THIẾT KẾ BENTO 4 TẦNG (TTS & IN A4)
    // =========================================================================

    function renderReadingTab(chart) {
        const titleEl = $("km-reading-title");
        const bodyEl = $("km-reading-body");
        if (!bodyEl || !chart) return;

        const dtStr = `${pad(chart.solar.day)}/${pad(chart.solar.month)}/${chart.solar.year} lúc ${pad(chart.solar.hour)}:${pad(chart.solar.minute)}`;
        if (titleEl) {
            titleEl.textContent = `Luận giải Kỳ Môn ${chart.juLabel} — ${dtStr}`;
        }

        const dayCell = chart.cells.find((c) => c.hasDayStem) || chart.palacesByNum[2];
        const hourCell = chart.cells.find((c) => c.hasHourStem) || chart.palacesByNum[2];

        const tamCat = ["khai", "huu", "sinh"]
            .map((gid) => chart.cells.find((c) => c.gate && c.gate.id === gid))
            .filter(Boolean)
            .sort((a, b) => b.score - a.score);

        const topTamCatPalace = tamCat[0]?.palaceNum;

        const tamCatCardsHtml = tamCat
            .map((c) => {
                const isTop = c.palaceNum === topTamCatPalace;
                const flagsHtml = c.flags.length
                    ? c.flags.map((f) => `<span class="km-flag ${toneClass(f.tone)}">${esc(f.label)}</span>`).join("")
                    : `<span class="km-pill is-good">Thuận khí</span>`;
                return `
                    <article class="km-card km-read-tamcat-card ${isTop ? "is-top-pick" : ""}">
                        <div class="km-read-tamcat-card__head">
                            <div>
                                <span class="km-card__eyebrow">${esc(c.palace.trigram)} ${c.palaceNum} • ${esc(c.palace.dir)}</span>
                                <h3>${esc(c.gate.name)}</h3>
                            </div>
                            <span class="km-pill ${toneClass(c.tone)}">${c.score}/100đ</span>
                        </div>
                        <div class="km-read-tags">
                            ${isTop ? `<span class="km-pill is-accent">Ưu tiên số 1</span>` : ""}
                            <span class="km-pill">${esc(c.star.name)}</span>
                            <span class="km-pill">${esc(c.deity.name)}</span>
                        </div>
                        <div class="km-read-inter ${toneClass(c.interaction.tone)}">
                            <strong>${esc(c.interaction.name)} (${esc(c.interactionKey)})</strong>
                            <p>${esc(c.interaction.desc)}</p>
                        </div>
                        <div class="km-read-tamcat-card__foot">
                            <div class="km-read-flags">${flagsHtml}</div>
                            <button type="button" class="km-read-link" data-km-palace="${c.palaceNum}">
                                <span>Chi tiết</span>
                                <i class="km-sym km-sym--arrow-right" aria-hidden="true"></i>
                            </button>
                        </div>
                    </article>
                `;
            })
            .join("");

        const warnCells = chart.cells.filter(
            (c) => !c.isCenter && (c.isMonBuc || c.isKichHinh || c.isHourVoid || c.isNhapMo),
        );
        const warnItemsHtml = warnCells.length
            ? warnCells
                  .map(
                      (c) => `
                      <button type="button" class="km-read-warn-row" data-km-palace="${c.palaceNum}">
                          <div class="km-read-warn-row__top">
                              <strong>${esc(c.palace.trigram)} ${c.palaceNum} (${esc(c.palace.dir)}) • ${esc(c.gate.name)}</strong>
                              <span class="km-read-flags">${c.flags.map((f) => `<span class="km-flag ${toneClass(f.tone)}">${esc(f.label)}</span>`).join("")}</span>
                          </div>
                          <p>Nên hành sự chậm rãi, kiểm tra kỹ giấy tờ và tránh nóng vội về phương vị này.</p>
                      </button>
                  `,
                  )
                  .join("")
            : `<div class="km-read-inter is-good"><strong>Bàn tương đối sạch cờ cản trở</strong><p>Khung giờ này các cung ngoại vi không gặp phạm nặng Môn Bức hay Kích Hình.</p></div>`;

        const patternText =
            chart.specialPatterns.isStarFuYin || chart.specialPatterns.isGateFuYin
                ? "Bàn mang thế Phục Ngâm — ưu tiên giữ nguyên hiện trạng, rà soát nội bộ và chờ thời cơ chín muồi."
                : chart.specialPatterns.isStarFanYin || chart.specialPatterns.isGateFanYin
                  ? "Bàn mang thế Phản Ngâm — nhịp biến động nhanh, sự việc dễ đổi hướng bất ngờ nên chốt việc ngắn hạn, linh hoạt."
                  : "Nhịp bàn lưu chuyển bình ổn — thích hợp triển khai công việc theo đúng phương vị Tam Cát Môn.";

        const renderHostCard = (eyebrow, title, cell, roleDesc) => `
            <section class="km-card km-read-host-card">
                <div class="km-read-host-card__head">
                    <div>
                        <span class="km-card__eyebrow">${esc(eyebrow)}</span>
                        <h3>${esc(title)}</h3>
                    </div>
                    <span class="km-pill ${toneClass(cell.tone)}">${esc(cell.palace.trigram)} ${cell.palaceNum} • ${esc(cell.palace.dir)}</span>
                </div>
                <p class="km-muted">${esc(roleDesc)}</p>
                <div class="km-read-tags">
                    <span class="km-pill">${esc(cell.gate.name)}</span>
                    <span class="km-pill">${esc(cell.star.name)}</span>
                    <span class="km-pill">${esc(cell.deity.name)}</span>
                    <span class="km-pill is-accent">${cell.score}/100đ</span>
                </div>
                <div class="km-read-inter ${toneClass(cell.interaction.tone)}">
                    <strong>Thập Can Khắc Ứng (${esc(cell.interactionKey)}): ${esc(cell.interaction.name)}</strong>
                    <p>${esc(cell.interaction.desc)}</p>
                </div>
            </section>
        `;

        bodyEl.innerHTML = `
            <!-- TẦNG 1: 4 Ô KPI TỔNG QUAN CỤC SỐ & TIẾT KHÍ -->
            <div class="km-read-kpis">
                <div class="km-card km-read-kpi">
                    <span class="km-card__eyebrow">Cục số &amp; Tiết khí</span>
                    <strong class="km-read-kpi__val">${esc(chart.juLabel)}</strong>
                    <p>${esc(chart.solarTerm.name)} • ${esc(chart.yuanLabel)} (Phù Đầu ${esc(chart.fuTou)})</p>
                </div>

                <div class="km-card km-read-kpi">
                    <span class="km-card__eyebrow">Tứ Trụ thời điểm</span>
                    <div class="km-read-pillar-grid">
                        <span><b>Năm</b> ${esc(chart.pillars.year.label)}</span>
                        <span><b>Tháng</b> ${esc(chart.pillars.month.label)}</span>
                        <span><b>Ngày</b> ${esc(chart.pillars.day.label)}</span>
                        <span><b>Giờ</b> ${esc(chart.pillars.hour.label)}</span>
                    </div>
                </div>

                <div class="km-card km-read-kpi">
                    <span class="km-card__eyebrow">Tuần Thủ • Trực Phù • Trực Sử</span>
                    <strong class="km-read-kpi__val">${esc(chart.zhiFu.star.name)} • ${esc(chart.zhiShi.gate.name)}</strong>
                    <p>Tuần Thủ ${esc(chart.xunLead.name)} (${esc(chart.xunLead.stem)}) • Phù đáp cung ${chart.zhiFu.targetPalace}, Sử đáp cung ${chart.zhiShi.targetPalace}</p>
                </div>

                <div class="km-card km-read-kpi">
                    <span class="km-card__eyebrow">Không Vong &amp; Dịch Mã</span>
                    <strong class="km-read-kpi__val">KV: ${esc(chart.hourVoid.branches.join(" – "))}</strong>
                    <p>Dịch Mã tại phương <strong>${esc(chart.horse.dir)} (${esc(chart.horse.branch)})</strong></p>
                </div>
            </div>

            <!-- TẦNG 2: NHẬT CAN (CHỦ THỂ) VS THỜI CAN (SỰ VIỆC) -->
            <div class="km-read-duo">
                ${renderHostCard(
                    "Vị thế Chủ thể",
                    `Nhật Can (${chart.dayStem})`,
                    dayCell,
                    "Đại diện cho bản thân người hỏi, tâm thế và nội lực hiện tại.",
                )}
                ${renderHostCard(
                    "Vị thế Sự việc",
                    `Thời Can (${chart.hourStem})`,
                    hourCell,
                    "Đại diện cho diễn biến sự việc, đối tác và kết quả khách quan.",
                )}
            </div>

            <!-- TẦNG 3: 3 THẺ TAM CÁT MÔN (KHAI - HƯU - SINH) -->
            <div class="km-read-section-head">
                <span class="km-card__eyebrow">3 Phương vị cát lợi nhất trong khung giờ</span>
                <h3>Tam Cát Môn (Khai – Hưu – Sinh)</h3>
            </div>
            <div class="km-read-tamcat">${tamCatCardsHtml}</div>

            <!-- TẦNG 4: LƯU Ý PHƯƠNG VỊ & CHIẾN LƯỢC HÀNH SỰ -->
            <div class="km-read-duo">
                <section class="km-card km-read-block">
                    <div class="km-card__head">
                        <div>
                            <span class="km-card__eyebrow">Cảnh báo phương vị</span>
                            <h3 class="km-card__title">Các cung có cờ cần lưu ý</h3>
                        </div>
                    </div>
                    <div class="km-read-warn-list">${warnItemsHtml}</div>
                </section>

                <section class="km-card km-read-block">
                    <div class="km-card__head">
                        <div>
                            <span class="km-card__eyebrow">Ứng dụng ngay trong khung giờ</span>
                            <h3 class="km-card__title">Chiến lược hành sự thực tế</h3>
                        </div>
                    </div>
                    <div class="km-read-strategy">
                        <div class="km-read-strat-tile is-good">
                            <span>Hướng nên ngồi / xuất hành ưu tiên</span>
                            <strong>${esc(chart.bestDirections[0].dir)} (${esc(chart.bestDirections[0].gateName)} • ${chart.bestDirections[0].score}đ)</strong>
                            <p>Phương án dự phòng: ${esc(chart.bestDirections[1].dir)} (${esc(chart.bestDirections[1].gateName)}).</p>
                        </div>
                        <div class="km-read-strat-tile is-warn">
                            <span>Phương vị nên tránh khởi sự gấp</span>
                            <strong>${esc(chart.avoidDirections[0].dir)} (${esc(chart.avoidDirections[0].gateName)} • ${chart.avoidDirections[0].score}đ)</strong>
                            <p>Hạn chế chốt giao dịch lớn hoặc quay mặt trực diện về hướng này.</p>
                        </div>
                        <div class="km-read-strat-tile">
                            <span>Nhịp vận động của toàn bàn</span>
                            <p>${esc(patternText)}</p>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    // =========================================================================
    // 6. MODAL CHI TIẾT CUNG & HƯỚNG DẪN
    // =========================================================================

    function openModal(modalId, triggerEl) {
        const modal = $(modalId);
        if (!modal) return;
        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: modalId } }));
        if (state.activeModalId && state.activeModalId !== modalId) {
            closeModal(state.activeModalId, true);
        }
        state.activeModalId = modalId;
        state.lastModalTrigger = triggerEl || document.activeElement;
        modal.hidden = false;
        document.documentElement.classList.add("is-modal-open");
        document.body.classList.add("is-modal-open");
        modal.querySelector(".km-modal__close")?.focus();
    }

    function closeModal(modalId, skipRestoreFocus = false) {
        const id = modalId || state.activeModalId;
        if (!id) return;
        const modal = $(id);
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (state.activeModalId === id) state.activeModalId = null;
        document.documentElement.classList.remove("is-modal-open");
        document.body.classList.remove("is-modal-open");
        if (!skipRestoreFocus && state.lastModalTrigger && typeof state.lastModalTrigger.focus === "function") {
            state.lastModalTrigger.focus();
        }
        if (!skipRestoreFocus) state.lastModalTrigger = null;
    }

    function openPalaceModal(palaceNum, triggerEl) {
        if (!state.chart) return;
        const cell = state.chart.palacesByNum[Number(palaceNum)];
        if (!cell) return;

        const eyebrow = $("km-palace-modal-eyebrow");
        const title = $("km-palace-modal-title");
        const body = $("km-palace-modal-body");

        if (cell.isCenter) {
            if (eyebrow) eyebrow.textContent = "Trung Cung 5 • Quy tắc Ký Khôn Nhị Cung";
            if (title) title.textContent = `Trung Cung 5 — Địa Bàn ${cell.earthStem}`;
            if (body) {
                body.innerHTML = `
                    <div class="km-modal-block">
                        <p>Trong Thời Gia Kỳ Môn Chuyển Bàn, <strong>Trung Cung 5</strong> không đứng riêng Bát Môn hay Bát Thần mà gửi toàn bộ Thiên Cầm (5) và Địa Bàn <strong>${esc(cell.earthStem)}</strong> đi đồng hành cùng Thiên Nhuế (gốc Khôn 2).</p>
                        <p>Ở khung giờ hiện tại, Thiên Cầm và Can Trung Cung đang đáp tại <strong>cung ${state.chart.attachedCenterPalace} (${esc(state.chart.palacesByNum[state.chart.attachedCenterPalace].palace.dir)})</strong>.</p>
                    </div>
                `;
            }
            openModal("km-palace-modal", triggerEl);
            return;
        }

        if (eyebrow) {
            eyebrow.textContent = `Cung ${cell.palace.trigram} ${cell.palaceNum} • Hành ${window.KyMonEngine.ELEMENTS_VI[cell.palace.element] || ""} • Điểm ${cell.score}/100`;
        }
        if (title) title.textContent = `${cell.palace.dir} — ${cell.gate.name} • ${cell.star.name}`;

        const flagsHtml = cell.flags.length
            ? `<div class="km-modal-flags">${cell.flags.map((f) => `<span class="km-pill ${toneClass(f.tone)}">${esc(f.label)}</span>`).join("")}</div>`
            : `<p class="km-muted">Cung này không gặp cờ Không Vong, Môn Bức, Kích Hình hay Nhập Mộ.</p>`;

        const attachedHtml =
            cell.carriesCenter && cell.attachedInteraction
                ? `<div class="km-modal-block">
                       <h4>Can Trung Cung ký kèm (${esc(cell.attachedStem)} gia ${esc(cell.earthStem)}): ${esc(cell.attachedInteraction.name)}</h4>
                       <p>${esc(cell.attachedInteraction.desc)}</p>
                   </div>`
                : "";

        if (body) {
            body.innerHTML = `
                ${flagsHtml}

                <div class="km-modal-grid">
                    <div class="km-modal-card">
                        <span class="km-mini-box__lbl">Bát Môn</span>
                        <h4>${esc(cell.gate.name)} (${esc(cell.gate.hanzi || "")})</h4>
                        <p>${esc(cell.gate.desc)}</p>
                        <p><strong>Nên:</strong> ${esc(cell.gate.suitable)}</p>
                        <p><strong>Tránh:</strong> ${esc(cell.gate.avoid)}</p>
                    </div>

                    <div class="km-modal-card">
                        <span class="km-mini-box__lbl">Cửu Tinh &amp; Bát Thần</span>
                        <h4>${esc(cell.star.name)}${cell.carriesCenter ? " + Thiên Cầm" : ""} • ${esc(cell.deity.name)}</h4>
                        <p><strong>${esc(cell.star.name)}:</strong> ${esc(cell.star.desc)}</p>
                        <p><strong>${esc(cell.deity.name)}:</strong> ${esc(cell.deity.desc)}</p>
                    </div>
                </div>

                <div class="km-modal-block ${toneClass(cell.interaction.tone)}">
                    <h4>Thập Can Khắc Ứng (${esc(cell.heavenStem)} gia ${esc(cell.earthStem)}): ${esc(cell.interaction.name)}</h4>
                    <p>${esc(cell.interaction.desc)}</p>
                </div>

                ${attachedHtml}
            `;
        }

        openModal("km-palace-modal", triggerEl);
    }

    // =========================================================================
    // 7. MASTER RENDER, TABS (DÙNG BENTOUI), TTS & SHARE
    // =========================================================================

    function recomputeAndRender() {
        if (!window.KyMonEngine || !window.KyMonEngine.isReady()) return;
        const chart = window.KyMonEngine.buildChart({
            year: state.dt.year,
            month: state.dt.month,
            day: state.dt.day,
            hour: state.dt.hour,
            minute: state.dt.minute,
        });
        state.chart = chart;

        renderMetaStrip(chart);
        renderBoard(chart);
        renderGateRankings(chart);
        renderFormations(chart);
        renderPurposeTab(chart);
        renderPhoneMatch(chart);
        renderFengShuiTab(chart);
        renderReadingTab(chart);
    }

    function switchTab(tabKey) {
        state.activeTab = tabKey;
        const panels = ["board", "purpose", "fengshui", "reading"];
        panels.forEach((k) => {
            const p = $(`km-panel-${k}`);
            if (!p) return;
            const show = k === tabKey;
            p.hidden = !show;
            if (show) {
                p.classList.remove("is-anim-in");
                void p.offsetWidth;
                p.classList.add("is-anim-in");
            }
        });
        let activeBtn = null;
        document.querySelectorAll("[data-km-tab]").forEach((btn) => {
            const on = btn.dataset.kmTab === tabKey;
            btn.classList.toggle("is-active", on);
            btn.setAttribute("aria-selected", String(on));
            if (on) activeBtn = btn;
        });
        window.BentoUI?.syncPill($("km-tabs"), activeBtn, { animate: true });
        if (tabKey === "board") {
            requestAnimationFrame(() => window.BentoUI?.syncPill($("km-density-switch"), null, { animate: false }));
        }
    }

    function handleTTS() {
        const label = $("km-tts-label");
        const body = $("km-reading-body");
        if (!body) return;

        if (window.TTSReader && typeof window.TTSReader.toggle === "function") {
            window.TTSReader.toggle(body);
            return;
        }

        if (!("speechSynthesis" in window)) return;
        if (state.isSpeaking) {
            window.speechSynthesis.cancel();
            state.isSpeaking = false;
            if (label) label.textContent = "Nghe đọc";
            return;
        }

        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(body.innerText.trim());
        utter.lang = "vi-VN";
        utter.rate = 0.98;
        utter.onend = () => {
            state.isSpeaking = false;
            if (label) label.textContent = "Nghe đọc";
        };
        utter.onerror = () => {
            state.isSpeaking = false;
            if (label) label.textContent = "Nghe đọc";
        };
        state.isSpeaking = true;
        if (label) label.textContent = "Dừng đọc";
        window.speechSynthesis.speak(utter);
    }

    function bindEvents() {
        window.BentoPicker?.bind(document);

        document.querySelectorAll("[data-km-tab]").forEach((btn) => {
            btn.addEventListener("click", () => switchTab(btn.dataset.kmTab));
        });

        // Pickers (dùng chuẩn BentoPicker.closeAll & stopPropagation)
        const yearSearch = $("km-year-search");
        const yearDd = $("km-year-dropdown");

        $("km-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-km-day]");
            if (!btn || btn.disabled) return;
            e.stopPropagation();
            state.dt.day = Number(btn.dataset.kmDay);
            window.BentoPicker?.closeAll();
            syncAllPickers();
            recomputeAndRender();
        });

        $("km-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-km-month]");
            if (!btn) return;
            e.stopPropagation();
            state.dt.month = Number(btn.dataset.kmMonth);
            window.BentoPicker?.closeAll();
            syncAllPickers();
            recomputeAndRender();
        });

        yearDd?.addEventListener("toggle", () => {
            if (yearDd.open) {
                if (yearSearch) yearSearch.value = "";
                state.dt.yearPageStart = Math.floor((state.dt.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                renderYearGrid("");
            }
        });

        yearDd?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-km-year]");
            if (!btn) return;
            e.stopPropagation();
            state.dt.year = Number(btn.dataset.kmYear);
            state.dt.yearPageStart = Math.floor((state.dt.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            if (yearSearch) yearSearch.value = "";
            window.BentoPicker?.closeAll();
            syncAllPickers();
            recomputeAndRender();
        });

        yearSearch?.addEventListener("input", () => renderYearGrid(yearSearch.value));
        yearSearch?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#km-year-list [data-km-year]");
            if (firstMatch) firstMatch.click();
        });

        $("km-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            state.dt.yearPageStart = Math.max(MIN_YEAR, state.dt.yearPageStart - 12);
            renderYearGrid("");
        });
        $("km-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            state.dt.yearPageStart = Math.min(MAX_YEAR - 11, state.dt.yearPageStart + 12);
            renderYearGrid("");
        });

        $("km-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-km-hour-idx]");
            if (!btn) return;
            e.stopPropagation();
            const canhList = window.BentoUI?.CANH_GIO_LIST || [];
            const slot = canhList[Number(btn.dataset.kmHourIdx)];
            if (slot) {
                state.dt.hour = slot.hour;
                state.dt.minute = 0;
            }
            window.BentoPicker?.closeAll();
            syncAllPickers();
            recomputeAndRender();
        });

        $("km-prev-hour-btn")?.addEventListener("click", () => shiftHours(-2));
        $("km-now-btn")?.addEventListener("click", setToNow);
        $("km-next-hour-btn")?.addEventListener("click", () => shiftHours(2));

        document.querySelectorAll("[data-km-density]").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.density = btn.dataset.kmDensity;
                syncDensityUI(true);
            });
        });

        $("main-content")?.addEventListener("click", (e) => {
            const palaceBtn = e.target.closest("[data-km-palace]");
            if (palaceBtn) {
                openPalaceModal(palaceBtn.dataset.kmPalace, palaceBtn);
                return;
            }

            const purposeBtn = e.target.closest("[data-km-purpose]");
            if (purposeBtn) {
                state.selectedPurposeId = purposeBtn.dataset.kmPurpose;
                renderPurposeTab(state.chart);
            }
        });

        $("km-phone-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            state.phoneInput = $("km-phone-input")?.value || "";
            renderPhoneMatch(state.chart);
        });

        const syncDegUI = (val) => {
            const deg = ((Number(val) % 360) + 360) % 360;
            state.fs.deg = Math.round(deg);
            if ($("km-deg-input")) $("km-deg-input").value = String(state.fs.deg);
            if ($("km-deg-range")) $("km-deg-range").value = String(state.fs.deg);
            document.querySelectorAll("[data-km-deg]").forEach((b) => {
                b.classList.toggle("is-active", Number(b.dataset.kmDeg) === state.fs.deg);
            });
            renderFengShuiTab(state.chart);
        };

        $("km-deg-range")?.addEventListener("input", (e) => syncDegUI(e.target.value));
        $("km-deg-input")?.addEventListener("change", (e) => syncDegUI(e.target.value));
        document.querySelectorAll("[data-km-deg]").forEach((btn) => {
            btn.addEventListener("click", () => syncDegUI(btn.dataset.kmDeg));
        });

        document.querySelectorAll("[data-km-floor]").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.fs.floorPreset = btn.dataset.kmFloor;
                if (state.fs.uploadedUrl) {
                    URL.revokeObjectURL(state.fs.uploadedUrl);
                    state.fs.uploadedUrl = null;
                    if ($("km-clear-floor-btn")) $("km-clear-floor-btn").hidden = true;
                }
                document.querySelectorAll("[data-km-floor]").forEach((b) => {
                    b.classList.toggle("is-active", b.dataset.kmFloor === state.fs.floorPreset);
                });
                renderFengShuiTab(state.chart);
            });
        });

        $("km-upload-floor-btn")?.addEventListener("click", () => $("km-floor-file")?.click());
        $("km-floor-file")?.addEventListener("change", (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            if (state.fs.uploadedUrl) URL.revokeObjectURL(state.fs.uploadedUrl);
            state.fs.uploadedUrl = URL.createObjectURL(file);
            if ($("km-clear-floor-btn")) $("km-clear-floor-btn").hidden = false;
            document.querySelectorAll("[data-km-floor]").forEach((b) => b.classList.remove("is-active"));
            renderFengShuiTab(state.chart);
        });

        $("km-clear-floor-btn")?.addEventListener("click", () => {
            if (state.fs.uploadedUrl) {
                URL.revokeObjectURL(state.fs.uploadedUrl);
                state.fs.uploadedUrl = null;
            }
            if ($("km-floor-file")) $("km-floor-file").value = "";
            if ($("km-clear-floor-btn")) $("km-clear-floor-btn").hidden = true;
            document.querySelectorAll("[data-km-floor]").forEach((b) => {
                b.classList.toggle("is-active", b.dataset.kmFloor === state.fs.floorPreset);
            });
            renderFengShuiTab(state.chart);
        });

        $("km-overlay-opacity")?.addEventListener("input", (e) => {
            state.fs.overlayOpacity = Number(e.target.value) || 75;
            if ($("km-opacity-val")) $("km-opacity-val").textContent = `${state.fs.overlayOpacity}%`;
            const grid = $("km-floor-grid");
            if (grid) grid.style.opacity = String(state.fs.overlayOpacity / 100);
        });

        $("km-tts-btn")?.addEventListener("click", handleTTS);
        $("km-print-btn")?.addEventListener("click", () => window.print());
        $("km-copy-reading-btn")?.addEventListener("click", () => {
            const text = $("km-reading-body")?.innerText.trim() || "";
            if (!text) return;
            window.BentoUI?.copyTextSafe(text);
        });

        $("km-share-btn")?.addEventListener("click", () => {
            if (!state.chart) return;
            const c = state.chart;
            const dtStr = `${pad(c.solar.day)}/${pad(c.solar.month)}/${c.solar.year} ${pad(c.solar.hour)}:${pad(c.solar.minute)}`;
            const title = `Kỳ Môn Độn Giáp ${c.juLabel} (${dtStr})`;
            const text = `${title} • Tiết ${c.solarTerm.name} • Hướng tốt nhất: ${c.bestDirections[0].dir} (${c.bestDirections[0].gateName} ${c.bestDirections[0].score}đ).`;
            const url = window.location.href;
            if (window.BentoUI?.openShareModal) {
                window.BentoUI.openShareModal({ title, text, url });
            } else {
                window.BentoUI?.copyTextSafe(`${text}\n${url}`);
            }
        });

        $("km-open-guide-btn")?.addEventListener("click", (e) => openModal("km-guide-modal", e.currentTarget));
        document.querySelectorAll("[data-km-close-modal]").forEach((el) => {
            el.addEventListener("click", () => closeModal(el.dataset.kmCloseModal));
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && state.activeModalId) closeModal(state.activeModalId);
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (state.activeModalId && e?.detail?.except !== state.activeModalId) {
                closeModal(state.activeModalId, true);
            }
        });

        // Hỗ trợ nhảy ngày từ hộp thoại Đổi Âm/Dương trên Header (giống phitinh-ui.js)
        window.addEventListener("converter-jump-to-date", (e) => {
            if (!e.detail?.year) return;
            const safeY = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Number(e.detail.year)));
            const safeM = Math.min(12, Math.max(1, Number(e.detail.month) || 1));
            const maxD = new Date(safeY, safeM, 0).getDate();
            const safeD = Math.min(maxD, Math.max(1, Number(e.detail.day) || 1));
            state.dt.year = safeY;
            state.dt.month = safeM;
            state.dt.day = safeD;
            state.dt.yearPageStart = Math.floor((safeY - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            syncAllPickers();
            recomputeAndRender();
        });

        window.addEventListener("beforeunload", () => {
            if (state.fs.uploadedUrl) URL.revokeObjectURL(state.fs.uploadedUrl);
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        });
    }

    async function initPage() {
        syncAllPickers();
        bindEvents();
        window.BentoUI?.initSlidingPills(document);

        try {
            const loaders = [window.KyMonEngine.init({ kymonDataUrl: "./api/kymon-data.json" })];
            if (window.SimEngine && typeof window.SimEngine.init === "function") {
                loaders.push(
                    window.SimEngine.init({
                        simDataUrl: "./api/sim-data.json",
                        ichingUrl: "./api/iching.json",
                    }).catch(() => null),
                );
            }
            await Promise.all(loaders);

            const params = new URLSearchParams(window.location.search);
            const qPhone = params.get("phone") || params.get("sim");
            if (qPhone) {
                state.phoneInput = qPhone;
                const pInput = $("km-phone-input");
                if (pInput) pInput.value = qPhone;
                switchTab("purpose");
            }

            recomputeAndRender();
        } catch (err) {
            const strip = $("km-meta-strip");
            if (strip) {
                strip.innerHTML = `<p class="km-error">Không thể tải dữ liệu Kỳ Môn (api/kymon-data.json). Vui lòng tải lại trang.</p>`;
            }
        }
    }

    document.addEventListener("DOMContentLoaded", initPage);
})();
