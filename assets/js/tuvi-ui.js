// assets/js/tuvi-ui.js
// Điều phối giao diện Lá Số Tử Vi Nam Phái 110 sao:
// - Đồng bộ BentoPicker (Ngày/Tháng/Năm + 12 Canh Giờ), SegmentedControl (Giới tính + Âm/Dương)
// - Render bàn 12 cung + Thiên Bàn + đường kẻ SVG Tam Hợp – Xung Chiếu
// - Bấm cung xem luận giải chi tiết, bấm sao mở Modal giải nghĩa, kết nối TTSReader & converter-jump-to-date
(() => {
    const STORAGE_KEY = "lpt_tuvi_last_input_v1";

    // Điểm neo chu vi Thiên Bàn (0..100) cho 12 cung Địa Chi để vẽ tia Tam Hợp & Xung Chiếu chính xác
    const CENTER_ANCHORS = {
        5: [0, 0], // Tỵ
        6: [25, 0], // Ngọ
        7: [75, 0], // Mùi
        8: [100, 0], // Thân
        9: [100, 25], // Dậu
        10: [100, 75], // Tuất
        11: [100, 100], // Hợi
        0: [75, 100], // Tý
        1: [25, 100], // Sửu
        2: [0, 100], // Dần
        3: [0, 75], // Mão
        4: [0, 25], // Thìn
    };

    const MAJOR_SUB_IDS = new Set([
        "ta_phu",
        "huu_bat",
        "van_xuong",
        "van_khuc",
        "thien_khoi",
        "thien_viet",
        "loc_ton",
        "thien_ma",
        "hoa_loc",
        "hoa_quyen",
        "hoa_khoa",
        "hoa_ky",
        "kinh_duong",
        "da_la",
        "hoa_tinh",
        "linh_tinh",
        "dia_khong",
        "dia_kiep",
        "thien_hinh",
        "thien_rieu",
        "hong_loan",
        "dao_hoa",
        "thien_hy",
        "thai_tue",
        "tang_mon",
        "bach_ho",
        "thien_khoc",
        "thien_hu",
        "co_than",
        "qua_tu",
        "dai_hao",
        "tieu_hao",
    ]);

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const now = new Date();
    const formState = {
        name: "Đương số",
        gender: "male",
        calendarMode: "solar",
        day: 13,
        month: 1,
        year: 1987,
        isLeap: false,
        hourChiIdx: 9, // Giờ Dậu
        viewYear: now.getFullYear(),
    };

    let datePickerApi = null;
    let currentChart = null;
    let selectedChiIdx = 0;
    let activeModalStarText = "";

    const loadInitialState = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
            if (saved && typeof saved === "object") {
                Object.assign(formState, {
                    name: typeof saved.name === "string" ? saved.name : formState.name,
                    gender: saved.gender === "female" ? "female" : "male",
                    calendarMode: saved.calendarMode === "lunar" ? "lunar" : "solar",
                    day: Number(saved.day) || formState.day,
                    month: Number(saved.month) || formState.month,
                    year: Number(saved.year) || formState.year,
                    isLeap: Boolean(saved.isLeap),
                    hourChiIdx: Number.isFinite(Number(saved.hourChiIdx))
                        ? Number(saved.hourChiIdx)
                        : formState.hourChiIdx,
                    viewYear: Number(saved.viewYear) || formState.viewYear,
                });
            }
        } catch {
            // ignore
        }

        // Ưu tiên tham số URL chia sẻ nếu có (?name=...&date=YYYY-MM-DD&hour=dau&gender=male&view=2026&mode=solar)
        const params = new URLSearchParams(window.location.search);
        if (params.has("name")) formState.name = params.get("name").slice(0, 60) || formState.name;
        if (params.get("gender") === "female" || params.get("gender") === "male") {
            formState.gender = params.get("gender");
        }
        if (params.get("mode") === "lunar" || params.get("mode") === "solar") {
            formState.calendarMode = params.get("mode");
        }
        if (params.has("leap")) formState.isLeap = params.get("leap") === "1";

        const dateParam = params.get("date");
        if (dateParam && /^\d{4}-\d{1,2}-\d{1,2}$/.test(dateParam)) {
            const [y, m, d] = dateParam.split("-").map(Number);
            if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
                formState.year = y;
                formState.month = m;
                formState.day = d;
            }
        }
        if (params.has("hour") && window.TuViEngine) {
            formState.hourChiIdx = window.TuViEngine.normalizeHourIndex(params.get("hour"));
        }
        if (params.has("view")) {
            const vy = Number(params.get("view"));
            if (vy >= 1900 && vy <= 2100) formState.viewYear = vy;
        }
    };

    const persistState = () => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
        } catch {
            // ignore
        }
    };

    const getYearCanChi = (y) => {
        if (window.BentoPicker?.getYearCanChi) return window.BentoPicker.getYearCanChi(y);
        const can = window.TuViEngine?.THIEN_CAN || [];
        const chi = window.TuViEngine?.DIA_CHI || [];
        return `${can[(((y + 6) % 10) + 10) % 10]} ${chi[(((y + 8) % 12) + 12) % 12]}`;
    };

    const syncFormUI = () => {
        const nameInput = document.getElementById("tuvi-input-name");
        if (nameInput) nameInput.value = formState.name === "Đương số" ? "" : formState.name;

        window.BentoPicker?.syncSegmented("tuvi-gender-seg", formState.gender === "female" ? 1 : 0);
        window.BentoPicker?.syncSegmented("tuvi-calmode-seg", formState.calendarMode === "lunar" ? 1 : 0);

        const leapWrap = document.getElementById("tuvi-leap-wrap");
        const leapCheck = document.getElementById("tuvi-input-leap");
        if (leapWrap) leapWrap.hidden = formState.calendarMode !== "lunar";
        if (leapCheck) leapCheck.checked = Boolean(formState.isLeap);

        const viewLabel = document.getElementById("tuvi-view-year-label");
        if (viewLabel) viewLabel.textContent = `${formState.viewYear} • ${getYearCanChi(formState.viewYear)}`;

        renderHourPickerOptions();
        datePickerApi?.setState({
            day: formState.day,
            month: formState.month,
            year: formState.year,
            mode: formState.calendarMode,
            isLeap: formState.isLeap,
        });
    };

    const renderHourPickerOptions = () => {
        const listEl = document.getElementById("tuvi-hour-list");
        const textEl = document.getElementById("tuvi-hour-text");
        const eng = window.TuViEngine;
        if (!listEl || !eng) return;

        const chiName = eng.DIA_CHI[formState.hourChiIdx];
        const range = eng.HOUR_RANGES[formState.hourChiIdx];
        if (textEl) textEl.textContent = `Giờ ${chiName} (${range})`;

        listEl.innerHTML = eng.DIA_CHI.map((chi, idx) => {
            const isSel = idx === formState.hourChiIdx;
            return `
                <li>
                    <button
                        type="button"
                        role="option"
                        aria-selected="${isSel}"
                        data-tuvi-hour="${idx}"
                        class="bento-picker__option bento-picker__option--row ${isSel ? "is-selected" : ""}"
                    >
                        <span>Giờ ${chi}</span>
                        <small>${eng.HOUR_RANGES[idx]}</small>
                    </button>
                </li>
            `;
        }).join("");
    };

    // ==================== RENDER THIÊN BÀN & 12 CUNG ====================
    const renderStarButton = (star, palaceChi, roleClass) => {
        const elClass = star.category === "luu" ? "is-luu" : `is-${star.element}`;
        const bright = star.brightnessLabel ? `<span class="tuvi-star__bright">(${star.brightnessLabel})</span>` : "";
        const minorClass =
            roleClass === "sub" && !MAJOR_SUB_IDS.has(star.id) && star.category !== "luu" ? " tuvi-star--minor" : "";
        const luuClass = star.category === "luu" ? " tuvi-star--luu" : "";
        return `<button type="button" class="tuvi-star tuvi-star--${roleClass}${minorClass}${luuClass} ${elClass}" data-tuvi-star="${star.id}" data-tuvi-star-chi="${palaceChi}" title="Xem giải nghĩa sao ${escapeHtml(star.name)}"><span>${escapeHtml(star.name)}</span>${bright}</button>`;
    };

    const renderCenterPanel = (chart) => {
        const m = chart.meta;
        const nameEl = document.getElementById("tuvi-meta-name");
        const chipsEl = document.getElementById("tuvi-meta-chips");
        const gridEl = document.getElementById("tuvi-meta-grid");
        const tuHoaEl = document.getElementById("tuvi-meta-tuhoa");
        const hanEl = document.getElementById("tuvi-meta-han");

        if (nameEl) nameEl.textContent = m.name;

        if (chipsEl) {
            chipsEl.innerHTML = `
                <span class="tuvi-center__chip tuvi-center__chip--accent">${escapeHtml(m.yinYangGender)}</span>
                <span class="tuvi-center__chip">${escapeHtml(m.cuc.name)}</span>
                <span class="tuvi-center__chip">${escapeHtml(m.amDuongLabel)}</span>
            `;
        }

        if (gridEl) {
            const rows = [
                ["Dương lịch", m.solar.formatted],
                ["Âm lịch", `${m.lunar.formatted}`],
                ["Giờ sinh", `${m.hour.name} (${m.hour.range})`],
                ["Năm tuổi", m.yearCanChi],
                ["Bản Mệnh", m.napAm],
                ["Mệnh – Cục", m.menhCucRelation.label],
                ["Mệnh Chủ", m.menhChu],
                ["Thân Chủ", `${m.thanChu} (Thân cư ${m.thanCuPalace})`],
                ["Tuần Không", m.tuanLabel],
                ["Triệt Lộ", m.trietLabel],
            ];
            gridEl.innerHTML = rows
                .map(
                    ([k, v]) =>
                        `<div class="tuvi-center__row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`,
                )
                .join("");
        }

        if (tuHoaEl) {
            tuHoaEl.innerHTML = chart.tuHoa
                .map(
                    (item) => `
                    <div class="tuvi-center__tuhoa-item">
                        <span class="${item.hoaId === "hoa_ky" ? "is-hoa" : "is-moc"}">${escapeHtml(item.hoaName)}:</span>
                        ${escapeHtml(item.starName)} <em>(${escapeHtml(item.palaceName)})</em>
                    </div>
                `,
                )
                .join("");
        }

        if (hanEl) {
            const dvPalace = chart.palaces[m.activeDaiVanChi];
            const tvPalace = chart.palaces[m.activeTieuVanChi];
            hanEl.innerHTML = `
                Năm xem hạn <strong>${m.viewYear} (${escapeHtml(m.viewYearCanChi)}) • ${m.tuoiMu} tuổi mụ</strong><br />
                Đại Vận tại cung <strong>${escapeHtml(dvPalace.name)}</strong> (${dvPalace.daiVanStart}–${dvPalace.daiVanEnd} tuổi)
                • Tiểu Vận tại cung <strong>${escapeHtml(tvPalace.name)}</strong>
            `;
        }
    };

    const renderBoard = (chart) => {
        const board = document.getElementById("tuvi-board-grid");
        const pillsEl = document.getElementById("tuvi-palace-pills");
        if (!board) return;

        // Xóa 12 cung cũ, giữ lại #tuvi-center-panel
        board.querySelectorAll(".tuvi-palace").forEach((el) => el.remove());

        const frag = document.createDocumentFragment();
        // Sắp xếp DOM theo thứ tự từ Mệnh đi thuận để trên mobile (1 cột) đọc liền mạch Mệnh -> Phụ -> Phúc...
        const orderedPalaces = [...chart.palaces].sort((a, b) => a.palaceOffset - b.palaceOffset);

        orderedPalaces.forEach((p) => {
            const article = document.createElement("article");
            article.className = `tuvi-palace${p.isMenh ? " is-menh" : ""}${
                p.chiIdx === chart.meta.activeTieuVanChi ? " is-active-han" : ""
            }`;
            article.dataset.tuviChi = String(p.chiIdx);
            article.setAttribute("tabindex", "0");
            article.setAttribute("role", "button");
            article.setAttribute("aria-label", `Cung ${p.name} tại ${p.canChi}`);

            const chinhHtml = p.chinhTinh.length
                ? p.chinhTinh.map((s) => renderStarButton(s, p.chiIdx, "chinh")).join("")
                : `<span class="tuvi-palace__vcd">Vô Chính Diệu</span>`;

            const leftStars = p.catTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")).join("");
            const rightStars = [
                ...p.satTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")),
                ...p.trungTinh.map((s) => renderStarButton(s, p.chiIdx, "sub")),
                ...p.luuNien.map((s) => renderStarButton(s, p.chiIdx, "sub")),
            ].join("");

            const kvBadges = [];
            if (p.hasTuan) kvBadges.push(`<span class="tuvi-palace__kv-badge">TUẦN</span>`);
            if (p.hasTriet)
                kvBadges.push(`<span class="tuvi-palace__kv-badge tuvi-palace__kv-badge--triet">TRIỆT</span>`);
            if (p.chiIdx === chart.meta.activeDaiVanChi) {
                kvBadges.push(`<span class="tuvi-palace__kv-badge tuvi-palace__kv-badge--han">ĐẠI VẬN</span>`);
            }
            if (p.chiIdx === chart.meta.activeTieuVanChi) {
                kvBadges.push(`<span class="tuvi-palace__kv-badge tuvi-palace__kv-badge--han">TIỂU VẬN</span>`);
            }

            const tsBtn = p.truongSinh
                ? `<button type="button" class="tuvi-palace__ts tuvi-star" data-tuvi-star="${p.truongSinh.id}" data-tuvi-star-chi="${p.chiIdx}">${escapeHtml(p.truongSinh.name)}</button>`
                : "";

            article.innerHTML = `
                <header class="tuvi-palace__head">
                    <span class="tuvi-palace__canchi">${escapeHtml(p.canChi)}</span>
                    <div class="tuvi-palace__title-wrap">
                        <strong class="tuvi-palace__name">${escapeHtml(p.shortName)}</strong>
                        ${p.isThan ? `<span class="tuvi-palace__than-tag">THÂN</span>` : ""}
                    </div>
                    <span class="tuvi-palace__daivan" title="Đại Vận từ ${p.daiVanStart} đến ${p.daiVanEnd} tuổi">${p.daiVanStart}</span>
                </header>

                <div class="tuvi-palace__chinh">${chinhHtml}</div>

                <div class="tuvi-palace__body">
                    <div class="tuvi-palace__col">${leftStars}</div>
                    <div class="tuvi-palace__col tuvi-palace__col--right">${rightStars}</div>
                </div>

                <footer class="tuvi-palace__foot">
                    ${kvBadges.length ? `<div class="tuvi-palace__badges">${kvBadges.join("")}</div>` : ""}
                    <div class="tuvi-palace__foot-row">
                        <span title="Tiểu Vận năm ${escapeHtml(p.tieuVanChi)}">${escapeHtml(p.tieuVanChi)}</span>
                        ${tsBtn}
                        <span title="Lưu Nguyệt Tháng ${p.luuNguyet}">Th.${p.luuNguyet}</span>
                    </div>
                </footer>
            `;

            frag.appendChild(article);
        });

        board.appendChild(frag);

        // Thanh chọn nhanh 12 cung
        if (pillsEl) {
            pillsEl.innerHTML = orderedPalaces
                .map(
                    (p) => `
                    <button type="button" class="tuvi-palace-pills__btn" data-tuvi-jump-chi="${p.chiIdx}">
                        ${escapeHtml(p.name)}${p.isThan ? " ★" : ""}
                    </button>
                `,
                )
                .join("");
        }
    };

    const drawTamHopLines = (chiIdx) => {
        const svg = document.getElementById("tuvi-tamhop-svg");
        if (!svg || !window.TuViEngine) return;

        const rel = window.TuViEngine.getRelatedPalaces(chiIdx);
        const pSelf = CENTER_ANCHORS[rel.self];
        const pOpp = CENTER_ANCHORS[rel.opposite];
        const pT1 = CENTER_ANCHORS[rel.triads[0]];
        const pT2 = CENTER_ANCHORS[rel.triads[1]];

        svg.innerHTML = `
            <polygon
                points="${pSelf[0]},${pSelf[1]} ${pT1[0]},${pT1[1]} ${pT2[0]},${pT2[1]}"
                fill="var(--primary-color)"
                fill-opacity="0.06"
                stroke="var(--primary-color)"
                stroke-opacity="0.38"
                stroke-width="0.45"
            />
            <line
                x1="${pSelf[0]}"
                y1="${pSelf[1]}"
                x2="${pOpp[0]}"
                y2="${pOpp[1]}"
                stroke="#ef4444"
                stroke-opacity="0.45"
                stroke-width="0.45"
                stroke-dasharray="1.8 1.2"
            />
            <circle cx="${pSelf[0]}" cy="${pSelf[1]}" r="1.4" fill="var(--primary-color)" />
        `;
    };

    const renderSelectedPalaceInsight = (chiIdx) => {
        const card = document.getElementById("tuvi-selected-palace-card");
        if (!card || !currentChart || !window.TuViEngine || !window.TuViData) return;

        const p = currentChart.palaces[chiIdx];
        const rel = window.TuViEngine.getRelatedPalaces(chiIdx);
        const opp = currentChart.palaces[rel.opposite];
        const t1 = currentChart.palaces[rel.triads[0]];
        const t2 = currentChart.palaces[rel.triads[1]];

        const highlightStars = [
            ...p.chinhTinh,
            ...p.catTinh.filter((s) => MAJOR_SUB_IDS.has(s.id)),
            ...p.satTinh.filter((s) => MAJOR_SUB_IDS.has(s.id)),
        ].slice(0, 8);

        const starDetailsHtml = highlightStars.length
            ? highlightStars
                  .map((s) => {
                      const def = window.TuViData.STARS[s.id];
                      const bName = s.brightness ? window.TuViData.BRIGHTNESS_LABELS[s.brightness]?.name : "";
                      return `
                        <div class="tuvi-detail__star-item">
                            <strong class="is-${s.element}">${escapeHtml(s.name)}</strong>
                            ${bName ? `<span> • ${escapeHtml(bName)}</span>` : ""}
                            <p>${escapeHtml(def?.short || "")}</p>
                        </div>
                    `;
                  })
                  .join("")
            : `<div class="tuvi-detail__star-item"><p>Cung hiện không có chính tinh tọa thủ (Vô Chính Diệu), chịu ảnh hưởng mạnh từ cung xung chiếu <strong>${escapeHtml(opp.name)}</strong>.</p></div>`;

        const extraNotes = [];
        if (p.isThan && currentChart.meta.thanCuNote) extraNotes.push(currentChart.meta.thanCuNote);
        if (p.hasTuan) extraNotes.push("Cung gặp Tuần Không án ngữ: giảm xung lực cực đoan, hậu vận cần đi chắc.");
        if (p.hasTriet)
            extraNotes.push("Cung gặp Triệt Lộ: thử thách rõ rệt giai đoạn tiền vận, về sau hanh thông hơn.");

        card.innerHTML = `
            <header class="tuvi-card__head">
                <h2 class="tuvi-card__title">
                    Cung ${escapeHtml(p.name)} (${escapeHtml(p.canChi)})${p.isThan ? " • Thân Cư" : ""}
                </h2>
                <span class="tuvi-card__count">Đại Vận ${p.daiVanStart}–${p.daiVanEnd} tuổi</span>
            </header>

            <div class="tuvi-detail__score-box">
                <div class="tuvi-detail__score-top">
                    <span>Chỉ số năng lượng cung</span>
                    <span>${p.score}/100 • ${escapeHtml(p.rating)}</span>
                </div>
                <div class="tuvi-detail__bar"><span style="width: ${p.score}%"></span></div>
            </div>

            <p class="tuvi-detail__role">${escapeHtml(p.role)}${extraNotes.length ? ` ${escapeHtml(extraNotes.join(" "))}` : ""}</p>

            <div class="tuvi-detail__section">
                <h3>Tam Phương Tứ Chính hội chiếu</h3>
                <div class="tuvi-detail__rel-chips">
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${opp.chiIdx}">
                        Xung chiếu: ${escapeHtml(opp.name)} (${escapeHtml(opp.chiName)})
                    </button>
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${t1.chiIdx}">
                        Tam hợp: ${escapeHtml(t1.name)} (${escapeHtml(t1.chiName)})
                    </button>
                    <button type="button" class="tuvi-detail__rel-chip" data-tuvi-jump-chi="${t2.chiIdx}">
                        Tam hợp: ${escapeHtml(t2.name)} (${escapeHtml(t2.chiName)})
                    </button>
                </div>
            </div>

            <div class="tuvi-detail__section">
                <h3>Các sao chủ chốt tọa thủ (bấm trên bàn để xem đầy đủ)</h3>
                <div class="tuvi-detail__star-list">${starDetailsHtml}</div>
            </div>
        `;
    };

    const renderPatternsAndHan = (chart) => {
        const countEl = document.getElementById("tuvi-pattern-count");
        const listEl = document.getElementById("tuvi-pattern-list");
        const yearTitleEl = document.getElementById("tuvi-year-summary-title");
        const yearAgeEl = document.getElementById("tuvi-year-summary-age");
        const hanBoxEl = document.getElementById("tuvi-han-summary");

        if (countEl) countEl.textContent = `${chart.patterns.length} cách cục`;
        if (listEl) {
            listEl.innerHTML = chart.patterns.length
                ? chart.patterns
                      .map(
                          (pat) => `
                        <div class="tuvi-pattern tuvi-pattern--${escapeHtml(pat.type)}">
                            <h3 class="tuvi-pattern__name">${escapeHtml(pat.name)}</h3>
                            <p class="tuvi-pattern__desc">${escapeHtml(pat.desc)}</p>
                        </div>
                    `,
                      )
                      .join("")
                : `<p class="tuvi-detail__role">Lá số thuộc dạng cân bằng ôn hòa, không thiên lệch cực đoan theo một cách cục đơn lẻ.</p>`;
        }

        const m = chart.meta;
        const dvP = chart.palaces[m.activeDaiVanChi];
        const tvP = chart.palaces[m.activeTieuVanChi];

        if (yearTitleEl) yearTitleEl.textContent = `Vận Hạn Năm ${m.viewYear} (${m.viewYearCanChi})`;
        if (yearAgeEl) yearAgeEl.textContent = `${m.tuoiMu} tuổi mụ`;

        if (hanBoxEl) {
            const luuItems = [];
            chart.palaces.forEach((p) => {
                p.luuNien.forEach((s) => {
                    luuItems.push({ starName: s.name, palaceName: p.name, chiName: p.chiName });
                });
            });

            hanBoxEl.innerHTML = `
                <div class="tuvi-han-summary__box">
                    <strong>Đại Vận 10 năm (${dvP.daiVanStart}–${dvP.daiVanEnd} tuổi):</strong>
                    Đi qua cung <strong>${escapeHtml(dvP.name)}</strong> (${escapeHtml(dvP.canChi)}) — ${escapeHtml(dvP.role)}
                </div>
                <div class="tuvi-han-summary__box">
                    <strong>Tiểu Vận năm ${m.viewYear}:</strong>
                    Đóng tại cung <strong>${escapeHtml(tvP.name)}</strong> (${escapeHtml(tvP.canChi)}), đánh giá năng lượng cung: <strong>${tvP.score}/100 (${escapeHtml(tvP.rating)})</strong>.
                </div>
                <div class="tuvi-han-summary__luu-grid">
                    ${luuItems
                        .map(
                            (it) => `
                            <div class="tuvi-han-summary__luu-item">
                                <strong>${escapeHtml(it.starName)}</strong> → ${escapeHtml(it.palaceName)} (${escapeHtml(it.chiName)})
                            </div>
                        `,
                        )
                        .join("")}
                </div>
            `;
        }
    };

    const selectPalace = (chiIdx, { scrollIntoView = false } = {}) => {
        if (!currentChart || !window.TuViEngine) return;
        selectedChiIdx = ((Number(chiIdx) % 12) + 12) % 12;
        const rel = window.TuViEngine.getRelatedPalaces(selectedChiIdx);

        document.querySelectorAll(".tuvi-palace").forEach((el) => {
            const c = Number(el.dataset.tuviChi);
            el.classList.toggle("is-selected", c === rel.self);
            el.classList.toggle("is-opposite", c === rel.opposite);
            el.classList.toggle("is-triad", rel.triads.includes(c));
        });

        document.querySelectorAll("[data-tuvi-jump-chi]").forEach((btn) => {
            btn.classList.toggle("is-active", Number(btn.dataset.tuviJumpChi) === rel.self);
        });

        drawTamHopLines(selectedChiIdx);
        renderSelectedPalaceInsight(selectedChiIdx);

        if (scrollIntoView) {
            document.querySelector(`.tuvi-palace[data-tuvi-chi="${selectedChiIdx}"]`)?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
            });
        }
    };

    // ==================== MODAL GIẢI NGHĨA SAO ====================
    const openStarModal = (starId, palaceChi) => {
        const modal = document.getElementById("tuvi-star-modal");
        const def = window.TuViData?.STARS?.[starId];
        if (!modal || !def || !currentChart) return;

        const palace = currentChart.palaces[palaceChi];
        const elMeta = window.TuViData.ELEMENT_META[def.element];
        const brightnessArr = window.TuViData.STAR_BRIGHTNESS[starId];
        const bCode = brightnessArr ? brightnessArr[palaceChi] : "";
        const bMeta = bCode ? window.TuViData.BRIGHTNESS_LABELS[bCode] : null;

        document.getElementById("tuvi-star-modal-group").textContent = def.group;
        const titleEl = document.getElementById("tuvi-star-modal-title");
        titleEl.textContent = def.name;
        titleEl.className = `tuvi-modal__title ${def.category === "luu" ? "is-luu" : `is-${def.element}`}`;

        const metaPills = [
            `<span class="tuvi-modal__pill">${escapeHtml(elMeta?.label || "Ngũ Hành")}</span>`,
            palace
                ? `<span class="tuvi-modal__pill">Tại cung ${escapeHtml(palace.name)} (${escapeHtml(palace.canChi)})</span>`
                : "",
            bMeta
                ? `<span class="tuvi-modal__pill">Độ sáng: ${escapeHtml(bMeta.name)} (${escapeHtml(bMeta.code)})</span>`
                : "",
        ].filter(Boolean);

        document.getElementById("tuvi-star-modal-meta").innerHTML = metaPills.join("");
        document.getElementById("tuvi-star-modal-short").textContent = def.short;
        document.getElementById("tuvi-star-modal-desc").textContent = def.desc;

        activeModalStarText = `Sao ${def.name}, thuộc ${def.group}, ${elMeta?.label || ""}${
            bMeta ? `, trạng thái ${bMeta.name}` : ""
        }${palace ? ` tại cung ${palace.name}` : ""}. ${def.short}. ${def.desc}`;

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("tuvi-star-modal-close")?.focus();
    };

    const closeStarModal = () => {
        const modal = document.getElementById("tuvi-star-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    // ==================== CHẠY AN LÁ SỐ & BIND SỰ KIỆN ====================
    const rebuildChart = ({ keepSelected = false } = {}) => {
        if (!window.TuViEngine) return;
        persistState();

        const chart = window.TuViEngine.buildChart({
            name: formState.name,
            gender: formState.gender,
            calendarMode: formState.calendarMode,
            day: formState.day,
            month: formState.month,
            year: formState.year,
            isLeap: formState.isLeap,
            hourChiIdx: formState.hourChiIdx,
            viewYear: formState.viewYear,
        });
        if (!chart) return;

        currentChart = chart;
        renderCenterPanel(chart);
        renderBoard(chart);
        renderPatternsAndHan(chart);
        selectPalace(keepSelected ? selectedChiIdx : chart.meta.menhPos);
    };

    const initTuViPage = () => {
        if (!document.getElementById("tuvi-board-grid")) return;
        if (!window.LunarEngine || !window.TuViData || !window.TuViEngine) return;

        loadInitialState();

        // 1. Khởi tạo BentoPicker cho Ngày / Tháng / Năm sinh
        if (window.BentoPicker?.createDatePicker) {
            datePickerApi = window.BentoPicker.createDatePicker(
                "tuvi-date-picker",
                {
                    day: formState.day,
                    month: formState.month,
                    year: formState.year,
                    mode: formState.calendarMode,
                    isLeap: formState.isLeap,
                },
                (next) => {
                    formState.day = next.day;
                    formState.month = next.month;
                    formState.year = next.year;
                    rebuildChart();
                },
                {
                    showLabels: true,
                    dayLabel: "Ngày sinh",
                    monthLabel: "Tháng sinh",
                    yearLabel: "Năm sinh",
                    alignYearRight: false,
                },
            );
        }

        syncFormUI();
        rebuildChart();

        // 2. Form events
        const formEl = document.getElementById("tuvi-form");
        const nameInput = document.getElementById("tuvi-input-name");
        const leapCheck = document.getElementById("tuvi-input-leap");

        formEl?.addEventListener("submit", (e) => {
            e.preventDefault();
            formState.name = nameInput?.value.trim() || "Đương số";
            rebuildChart();
            document.getElementById("tuvi-board-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        nameInput?.addEventListener("input", () => {
            formState.name = nameInput.value.trim() || "Đương số";
            const metaName = document.getElementById("tuvi-meta-name");
            if (metaName) metaName.textContent = formState.name;
            persistState();
        });

        document.getElementById("tuvi-gender-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-gender]");
            if (!btn) return;
            formState.gender = btn.dataset.tuviGender === "female" ? "female" : "male";
            window.BentoPicker?.syncSegmented("tuvi-gender-seg", formState.gender === "female" ? 1 : 0);
            rebuildChart();
        });

        document.getElementById("tuvi-calmode-seg")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-calmode]");
            if (!btn) return;
            const nextMode = btn.dataset.tuviCalmode === "lunar" ? "lunar" : "solar";
            if (nextMode === formState.calendarMode) return;
            formState.calendarMode = nextMode;
            if (nextMode === "solar") formState.isLeap = false;
            syncFormUI();
            rebuildChart();
        });

        leapCheck?.addEventListener("change", () => {
            formState.isLeap = Boolean(leapCheck.checked);
            datePickerApi?.setState({ isLeap: formState.isLeap });
            rebuildChart();
        });

        // Giờ sinh picker
        const hourPicker = document.getElementById("tuvi-hour-picker");
        hourPicker?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-tuvi-hour]");
            if (!btn) return;
            e.stopPropagation();
            formState.hourChiIdx = Number(btn.dataset.tuviHour);
            hourPicker.removeAttribute("open");
            renderHourPickerOptions();
            rebuildChart();
        });

        // Năm xem hạn stepper
        const stepViewYear = (delta) => {
            formState.viewYear = Math.max(1900, Math.min(2100, formState.viewYear + delta));
            const viewLabel = document.getElementById("tuvi-view-year-label");
            if (viewLabel) viewLabel.textContent = `${formState.viewYear} • ${getYearCanChi(formState.viewYear)}`;
            rebuildChart({ keepSelected: true });
        };
        document.getElementById("tuvi-view-year-prev")?.addEventListener("click", () => stepViewYear(-1));
        document.getElementById("tuvi-view-year-next")?.addEventListener("click", () => stepViewYear(1));

        // Tùy chọn hiển thị
        const board = document.getElementById("tuvi-board-grid");
        document.getElementById("tuvi-opt-luunien")?.addEventListener("change", (e) => {
            board?.classList.toggle("hide-luunien", !e.target.checked);
        });
        document.getElementById("tuvi-opt-phutinh")?.addEventListener("change", (e) => {
            board?.classList.toggle("hide-phutinh", !e.target.checked);
        });
        document.getElementById("tuvi-opt-lines")?.addEventListener("change", (e) => {
            board?.classList.toggle("hide-lines", !e.target.checked);
        });

        // Nút Giờ hiện tại
        document.getElementById("tuvi-btn-today")?.addEventListener("click", () => {
            const d = new Date();
            const h = d.getHours();
            formState.calendarMode = "solar";
            formState.day = d.getDate();
            formState.month = d.getMonth() + 1;
            formState.year = d.getFullYear();
            formState.isLeap = false;
            formState.hourChiIdx = h === 23 ? 0 : Math.floor((h + 1) / 2);
            formState.viewYear = d.getFullYear();
            syncFormUI();
            rebuildChart();
        });

        // Nút In / Chia sẻ / Đọc giọng nói
        document.getElementById("tuvi-btn-print")?.addEventListener("click", () => window.print());

        document.getElementById("tuvi-btn-speak")?.addEventListener("click", () => {
            if (currentChart && window.TTSReader) {
                window.TTSReader.speak(currentChart.overviewTtsText, `Lá số Tử Vi ${currentChart.meta.name}`);
            }
        });

        document.getElementById("tuvi-btn-share")?.addEventListener("click", async (e) => {
            const btn = e.currentTarget;
            const url = new URL(window.location.href);
            url.searchParams.set("name", formState.name);
            url.searchParams.set(
                "date",
                `${formState.year}-${String(formState.month).padStart(2, "0")}-${String(formState.day).padStart(2, "0")}`,
            );
            url.searchParams.set("hour", window.TuViEngine.HOUR_KEYS[formState.hourChiIdx]);
            url.searchParams.set("gender", formState.gender);
            url.searchParams.set("mode", formState.calendarMode);
            url.searchParams.set("view", String(formState.viewYear));
            if (formState.calendarMode === "lunar" && formState.isLeap) url.searchParams.set("leap", "1");
            else url.searchParams.delete("leap");

            window.history.replaceState(null, "", url.toString());
            try {
                await navigator.clipboard.writeText(url.toString());
                const span = btn.querySelector("span");
                if (span) {
                    const prev = span.textContent;
                    span.textContent = "Đã chép link ✓";
                    setTimeout(() => (span.textContent = prev), 2000);
                }
            } catch {
                // fallback đã cập nhật trên thanh địa chỉ
            }
        });

        // Bấm cung & bấm sao trên bàn lá số
        board?.addEventListener("click", (e) => {
            const starBtn = e.target.closest("[data-tuvi-star]");
            if (starBtn) {
                e.stopPropagation();
                openStarModal(starBtn.dataset.tuviStar, Number(starBtn.dataset.tuviStarChi));
                return;
            }
            const palaceEl = e.target.closest(".tuvi-palace[data-tuvi-chi]");
            if (palaceEl) {
                selectPalace(Number(palaceEl.dataset.tuviChi));
            }
        });

        board?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            const palaceEl = e.target.closest(".tuvi-palace[data-tuvi-chi]");
            if (palaceEl && e.target === palaceEl) {
                e.preventDefault();
                selectPalace(Number(palaceEl.dataset.tuviChi));
            }
        });

        // Bấm chọn nhanh cung (pill bar & chip Tam Phương Tứ Chính)
        document.addEventListener("click", (e) => {
            const jumpBtn = e.target.closest("[data-tuvi-jump-chi]");
            if (!jumpBtn) return;
            selectPalace(Number(jumpBtn.dataset.tuviJumpChi), { scrollIntoView: window.innerWidth < 992 });
        });

        // Modal đóng / đọc
        document.getElementById("tuvi-star-modal-close")?.addEventListener("click", closeStarModal);
        document.getElementById("tuvi-star-modal-done")?.addEventListener("click", closeStarModal);
        document.getElementById("tuvi-star-modal-backdrop")?.addEventListener("click", closeStarModal);
        document.getElementById("tuvi-star-modal-speak")?.addEventListener("click", () => {
            if (activeModalStarText && window.TTSReader) {
                window.TTSReader.speak(activeModalStarText, "Giải nghĩa sao Tử Vi");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeStarModal();
        });

        // Nhận ngày từ Modal Đổi Âm/Dương trên Header
        window.addEventListener("converter-jump-to-date", (e) => {
            const d = e?.detail;
            if (!d) return;
            formState.calendarMode = "solar";
            formState.day = Number(d.day) || formState.day;
            formState.month = Number(d.month) || formState.month;
            formState.year = Number(d.year) || formState.year;
            formState.isLeap = false;
            syncFormUI();
            rebuildChart();
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTuViPage);
    } else {
        initTuViPage();
    }
})();
