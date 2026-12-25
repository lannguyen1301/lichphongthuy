/**
 * SimUI v4 - Tái sử dụng 100% module dùng chung của dự án:
 *   - window.BentoPicker (renderDaysHtml, renderMonthsHtml, renderYearsHtml, SOLAR_MONTH_META, getYearCanChi, bind, closeAll)
 *   - window.BentoUI     (CANH_GIO_LIST, initSlidingPills, syncPill, initGenderToggle, openShareModal, copyTextSafe)
 *   - window.ReminderEngine (buildUserDestinyProfile, getStoredUser)
 */
(() => {
    "use strict";

    const MIN_YEAR = 1940;
    const MAX_YEAR = 2026;
    const BRANCH_KEYS = ["ty", "suu", "dan", "mao", "thin", "ty_snake", "ngo", "mui", "than", "dau", "tuat", "hoi"];

    const REMEDY_ICONS = {
        case_charm: "sim-sym--case",
        wallpaper: "sim-sym--wallpaper",
        placement: "sim-sym--desk",
        digital_balance: "sim-sym--key",
    };

    const ELEMENT_VI = {
        wood: "Mộc",
        fire: "Hỏa",
        earth: "Thổ",
        metal: "Kim",
        water: "Thủy",
    };

    const MODIFIER_LABELS = {
        amplified: "Kẹp 5 • Khuếch đại",
        hidden: "Kẹp 0 • Ẩn tàng",
        mixed: "Kẹp 0 & 5",
    };

    const state = {
        mode: "single",
        career: "sales",
        elementSystem: "lacthu",
        lastSingleResult: null,
        lastCompareResult: null,
        profileSource: "none",
        userProfile: null,
        profileMeta: null,
        customBirth: {
            day: 13,
            month: 1,
            year: 1987,
            hourKey: "tuat",
            gender: "male",
            yearPageStart: Math.floor((1987 - MIN_YEAR) / 12) * 12 + MIN_YEAR,
        },
        lastModalTrigger: null,
    };

    let genderCtrl = null;
    let sysSwitchTimer = null;

    const $ = (id) => document.getElementById(id);
    const pad = (n) => String(n).padStart(2, "0");

    const esc = (str) =>
        String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const isMobileViewport = () => window.matchMedia && window.matchMedia("(max-width: 767.98px)").matches;
    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getCanhGioItems() {
        const base = window.BentoUI?.CANH_GIO_LIST || [];
        return [
            { key: "unknown", label: "Không rõ giờ sinh", range: "Lập Tam Trụ (3 cột)", short: "Không rõ giờ" },
            ...base.map((item, idx) => ({
                key: BRANCH_KEYS[idx] || `h${idx}`,
                label: item.label,
                range: item.range,
                short: `${item.label} (${item.range.replace(/\s+/g, "")})`,
            })),
        ];
    }

    // =========================================================================
    // 1. ĐỒNG BỘ HỒ SƠ BÁT TỰ (REMINDER ENGINE)
    // =========================================================================

    function buildProfileFromUserObj(userObj, sourceType) {
        if (!userObj || !userObj.birthdate) return false;
        if (window.ReminderEngine && typeof window.ReminderEngine.buildUserDestinyProfile === "function") {
            const destiny = window.ReminderEngine.buildUserDestinyProfile(userObj);
            if (destiny) {
                state.profileSource = sourceType;
                state.userProfile = {
                    dungThan: destiny.yongShinKey,
                    hyThan: destiny.xiShinKey,
                    kyThan: destiny.jiShinKey,
                    menhElement: destiny.yearNapAmElemKey,
                };
                state.profileMeta = {
                    name: userObj.name || "Bản mệnh tùy chọn",
                    solarStr: destiny.solarStr,
                    calculationMode: destiny.calculationMode || (destiny.hourKnown ? "Tứ Trụ" : "Tam Trụ"),
                    yearCanChi: destiny.yearCanChi,
                    yearNapAm: destiny.yearNapAm,
                    dungThanVi: ELEMENT_VI[destiny.yongShinKey] || "",
                    hyThanVi: ELEMENT_VI[destiny.xiShinKey] || "",
                    kyThanVi: ELEMENT_VI[destiny.jiShinKey] || "",
                };
                return true;
            }
        }
        return false;
    }

    function loadStoredProfile() {
        try {
            if (window.ReminderEngine && typeof window.ReminderEngine.getStoredUser === "function") {
                const user = window.ReminderEngine.getStoredUser();
                if (user && user.birthdate) {
                    const [by, bm, bd] = String(user.birthdate).split("-").map(Number);
                    if (by && bm && bd) {
                        state.customBirth.year = Math.min(MAX_YEAR, Math.max(MIN_YEAR, by));
                        state.customBirth.month = bm;
                        state.customBirth.day = bd;
                        state.customBirth.gender = user.gender || "male";
                        state.customBirth.hourKey =
                            user.birthHourKnown === false || !user.birthHourKey ? "unknown" : user.birthHourKey;
                        state.customBirth.yearPageStart =
                            Math.floor((state.customBirth.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                    }
                    renderBirthPickers();
                    genderCtrl?.setValue(state.customBirth.gender);
                    if (buildProfileFromUserObj(user, "stored")) {
                        renderProfileStrip();
                        return;
                    }
                }
            }
        } catch (err) {
            // Bỏ qua lỗi Storage
        }
        state.profileSource = "none";
        state.userProfile = null;
        state.profileMeta = null;
        renderProfileStrip();
    }

    function renderProfileStrip() {
        const strip = $("sim-profile-strip");
        const textEl = $("sim-profile-strip-text");
        if (!strip || !textEl) return;

        if (state.userProfile && state.profileMeta) {
            const m = state.profileMeta;
            const prefix =
                state.profileSource === "stored"
                    ? `Đồng bộ Hồ sơ (${esc(m.name)} • ${esc(m.calculationMode)})`
                    : `Bản mệnh đang chọn (${esc(m.calculationMode)})`;
            strip.classList.add("is-linked");
            textEl.innerHTML = `${prefix}: <strong>${esc(m.yearCanChi)}</strong> (${esc(m.yearNapAm)}) • Dụng Thần <strong>${esc(m.dungThanVi)}</strong>, Hỷ Thần <strong>${esc(m.hyThanVi)}</strong>, Kỵ <strong>${esc(m.kyThanVi)}</strong>.`;
        } else {
            strip.classList.remove("is-linked");
            textEl.innerHTML =
                "Chưa áp dụng ngày/giờ sinh — hệ thống chấm Ngũ Hành nội tại và chuẩn hóa thang 100 điểm.";
        }
    }

    // =========================================================================
    // 2. BỘ CHỌN NGÀY / THÁNG / NĂM / 12 CANH GIỜ & GIỚI TÍNH (DÙNG BENTO GỐC)
    // =========================================================================

    function renderYearGrid(query = "") {
        const list = $("sim-year-list");
        if (!list || !window.BentoPicker) return;

        const trimmed = String(query || "").trim();
        state.customBirth.yearPageStart = Math.max(
            MIN_YEAR,
            Math.min(MAX_YEAR - 11, state.customBirth.yearPageStart),
        );
        const rangeEnd = Math.min(MAX_YEAR, state.customBirth.yearPageStart + 11);

        const navEl = $("sim-year-nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        const rangeEl = $("sim-year-range-label");
        if (rangeEl) rangeEl.textContent = `${state.customBirth.yearPageStart} – ${rangeEnd}`;

        const prevBtn = $("sim-year-prev-range");
        const nextBtn = $("sim-year-next-range");
        if (prevBtn) prevBtn.disabled = state.customBirth.yearPageStart <= MIN_YEAR;
        if (nextBtn) nextBtn.disabled = state.customBirth.yearPageStart >= MAX_YEAR - 11;

        list.innerHTML = window.BentoPicker.renderYearsHtml({
            selectedYear: state.customBirth.year,
            startYear: state.customBirth.yearPageStart,
            minYear: MIN_YEAR,
            maxYear: MAX_YEAR,
            query: trimmed,
            getSubLabel: window.BentoPicker.getYearCanChi,
            dataAttr: "data-sim-year",
        });
    }

    function renderBirthPickers() {
        const maxDays = new Date(state.customBirth.year, state.customBirth.month, 0).getDate();
        if (state.customBirth.day > maxDays) state.customBirth.day = maxDays;

        const dayText = $("sim-day-text");
        const monthText = $("sim-month-text");
        const yearText = $("sim-year-text");
        const hourText = $("sim-hour-text");

        if (dayText) dayText.textContent = `Ngày ${pad(state.customBirth.day)}`;
        if (monthText) monthText.textContent = `Tháng ${state.customBirth.month}`;
        if (yearText) yearText.textContent = `Năm ${state.customBirth.year}`;

        const dayList = $("sim-day-list");
        if (dayList && window.BentoPicker) {
            dayList.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay: state.customBirth.day,
                maxDays,
                totalSlots: 31,
                dataAttr: "data-sim-day",
            });
        }

        const monthList = $("sim-month-list");
        if (monthList && window.BentoPicker) {
            monthList.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: state.customBirth.month,
                metaList: window.BentoPicker.SOLAR_MONTH_META,
                dataAttr: "data-sim-month",
            });
        }

        renderYearGrid($("sim-year-search")?.value || "");

        const hours = getCanhGioItems();
        const curHour = hours.find((h) => h.key === state.customBirth.hourKey) || hours[0];
        if (hourText && curHour) hourText.textContent = curHour.label;

        const hourList = $("sim-hour-list");
        if (hourList) {
            hourList.innerHTML = hours
                .map((h) => {
                    const isSel = h.key === curHour.key;
                    const isUnknown = h.key === "unknown";
                    return `
                        <li class="${isUnknown ? "bento-picker__full-row" : ""}">
                            <button
                                type="button"
                                role="option"
                                aria-selected="${isSel}"
                                data-sim-hour="${esc(h.key)}"
                                class="bento-picker__option bento-picker__option--row ${isUnknown ? "bento-picker__option--dashed" : ""} ${isSel ? "is-selected" : ""}"
                            >
                                <span>${esc(h.label)}</span>
                                <small>${esc(h.range)}</small>
                            </button>
                        </li>
                    `;
                })
                .join("");
        }
    }

    function bindBirthPickers() {
        window.BentoPicker?.bind(document);
        renderBirthPickers();

        // Dùng trực tiếp BentoUI.initGenderToggle cho Nam / Nữ
        const genderHost = $("sim-gender-control");
        if (genderHost && window.BentoUI?.initGenderToggle) {
            genderCtrl = window.BentoUI.initGenderToggle(genderHost, {
                value: state.customBirth.gender,
                onChange: (val) => {
                    state.customBirth.gender = val;
                },
            });
        }

        const yearSearch = $("sim-year-search");
        const yearDd = $("sim-year-dropdown");

        $("sim-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-sim-day]");
            if (!btn || btn.disabled) return;
            e.stopPropagation();
            state.customBirth.day = Number(btn.dataset.simDay);
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        $("sim-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-sim-month]");
            if (!btn) return;
            e.stopPropagation();
            state.customBirth.month = Number(btn.dataset.simMonth);
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        yearDd?.addEventListener("toggle", () => {
            if (yearDd.open) {
                if (yearSearch) yearSearch.value = "";
                state.customBirth.yearPageStart =
                    Math.floor((state.customBirth.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
                renderYearGrid("");
            }
        });

        yearDd?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-sim-year]");
            if (!btn) return;
            e.stopPropagation();
            state.customBirth.year = Number(btn.dataset.simYear);
            state.customBirth.yearPageStart = Math.floor((state.customBirth.year - MIN_YEAR) / 12) * 12 + MIN_YEAR;
            if (yearSearch) yearSearch.value = "";
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        yearSearch?.addEventListener("input", () => renderYearGrid(yearSearch.value));
        yearSearch?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#sim-year-list [data-sim-year]");
            if (firstMatch) firstMatch.click();
        });

        $("sim-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            state.customBirth.yearPageStart = Math.max(MIN_YEAR, state.customBirth.yearPageStart - 12);
            renderYearGrid("");
        });

        $("sim-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            state.customBirth.yearPageStart = Math.min(MAX_YEAR - 11, state.customBirth.yearPageStart + 12);
            renderYearGrid("");
        });

        $("sim-hour-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-sim-hour]");
            if (!btn) return;
            e.stopPropagation();
            state.customBirth.hourKey = btn.dataset.simHour;
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        const toggleBtn = $("sim-toggle-birth-btn");
        const drawer = $("sim-birth-drawer");
        toggleBtn?.addEventListener("click", () => {
            if (!drawer) return;
            const willOpen = drawer.hidden;
            drawer.hidden = !willOpen;
            toggleBtn.setAttribute("aria-expanded", String(willOpen));
            toggleBtn.classList.toggle("is-open", willOpen);
            if (willOpen && genderHost) {
                requestAnimationFrame(() => window.BentoUI?.syncPill(genderHost, null, { animate: false }));
            }
        });

        $("sim-apply-birth-btn")?.addEventListener("click", () => {
            const bStr = `${state.customBirth.year}-${pad(state.customBirth.month)}-${pad(state.customBirth.day)}`;
            const hasHour = state.customBirth.hourKey && state.customBirth.hourKey !== "unknown";
            const chosenGender = genderCtrl ? genderCtrl.getValue() : state.customBirth.gender;
            buildProfileFromUserObj(
                {
                    name: "Bản mệnh đang chọn",
                    birthdate: bStr,
                    gender: chosenGender,
                    birthHourKnown: hasHour,
                    birthHourKey: hasHour ? state.customBirth.hourKey : "unknown",
                },
                "custom",
            );
            renderProfileStrip();
            rerunActiveAnalysis();
            if (drawer) drawer.hidden = true;
            toggleBtn?.setAttribute("aria-expanded", "false");
            toggleBtn?.classList.remove("is-open");
        });

        $("sim-clear-birth-btn")?.addEventListener("click", () => {
            state.profileSource = "none";
            state.userProfile = null;
            state.profileMeta = null;
            renderProfileStrip();
            rerunActiveAnalysis();
        });
    }

    // =========================================================================
    // 3. RENDER KẾT QUẢ BENTO GRID 1 SIM
    // =========================================================================

    function toneClass(tone) {
        if (tone === "good" || tone === "dai_cat" || tone === "cat") return "is-good";
        if (tone === "bad" || tone === "hung") return "is-bad";
        if (tone === "warn") return "is-warn";
        return "is-neutral";
    }

    function renderScoreRing(score, grade) {
        const radius = 52;
        const circumference = 2 * Math.PI * radius;
        const clamped = Math.max(0, Math.min(100, Number(score) || 0));
        const offset = circumference * (1 - clamped / 100);
        const initialOffset = prefersReducedMotion() ? offset : circumference;
        return `
            <div class="sim-ring ${toneClass(grade.tone)}" role="img" aria-label="Tổng điểm phong thủy ${clamped} trên 100, xếp loại ${esc(grade.label)}">
                <svg viewBox="0 0 128 128" class="sim-ring__svg" aria-hidden="true">
                    <circle class="sim-ring__track" cx="64" cy="64" r="${radius}"></circle>
                    <circle
                        class="sim-ring__fill"
                        cx="64"
                        cy="64"
                        r="${radius}"
                        stroke-dasharray="${circumference.toFixed(1)}"
                        stroke-dashoffset="${initialOffset.toFixed(1)}"
                        data-target-offset="${offset.toFixed(1)}"
                    ></circle>
                </svg>
                <div class="sim-ring__center">
                    <strong class="sim-ring__value">${clamped}</strong>
                    <span class="sim-ring__max">/ 100 điểm</span>
                </div>
            </div>
        `;
    }

    function renderPracticalDynamicHtml(guide) {
        const careerNotesHtml = guide.career.notes.map((note) => `<li>${esc(note)}</li>`).join("");
        const actionsHtml = guide.actions
            .map((act) => {
                const icoCls = REMEDY_ICONS[act.key] || "sim-sym--shield";
                return `
                    <article class="sim-remedy-tile">
                        <div class="sim-remedy-tile__head">
                            <span class="sim-remedy-tile__ico" aria-hidden="true">
                                <i class="sim-sym ${icoCls}"></i>
                            </span>
                            <div class="sim-remedy-tile__titles">
                                <h4>${esc(act.title)}</h4>
                                <span class="sim-remedy-tile__badge">${esc(act.badge)}</span>
                            </div>
                        </div>
                        <p>${esc(act.text)}</p>
                    </article>
                `;
            })
            .join("");

        return `
            <div class="sim-career-box">
                <strong class="sim-career-box__title">Góc nhìn cho nhóm ${esc(guide.career.label)}:</strong>
                <ul class="sim-career-notes">${careerNotesHtml}</ul>
            </div>
            <div class="sim-remedy-grid">${actionsHtml}</div>
        `;
    }

    function renderPracticalCardInner(res, guide) {
        if (!guide) return "";
        const careers = (window.SimEngine && window.SimEngine.CAREER_PROFILES) || [];
        const careerPillsHtml = careers
            .map((cp) => {
                const active = cp.key === guide.career.key;
                return `
                    <button
                        type="button"
                        class="sim-career-pill bento-pills__item ${active ? "is-active" : ""}"
                        data-sim-career="${esc(cp.key)}"
                        aria-pressed="${active}"
                    >
                        ${esc(cp.shortLabel)}
                    </button>
                `;
            })
            .join("");

        const remEl = guide.remedyElement;
        return `
            <div class="sim-card__head">
                <div>
                    <span class="sim-card__eyebrow">Ứng dụng thực tế • Chọn ngành nghề đang làm</span>
                    <h3 class="sim-card__title" id="sim-practical-title">${esc(guide.modeHeadline)}</h3>
                </div>
                <span class="sim-el-tag sim-el-tag--${esc(remEl.element)}">
                    ${esc(remEl.role)}: ${esc(ELEMENT_VI[remEl.element] || "")}
                </span>
            </div>

            <p class="sim-practical__reason">${esc(remEl.reason)}</p>

            <div class="sim-career-bar bento-pills bento-pills--full" id="sim-career-bar" data-sliding-pill role="group" aria-label="Chọn nhóm ngành nghề để nhận lời khuyên phù hợp">
                ${careerPillsHtml}
            </div>

            <div class="sim-practical-dynamic" id="sim-practical-dynamic">
                ${renderPracticalDynamicHtml(guide)}
            </div>
        `;
    }

    function bindPracticalCareerEvents(res) {
        const bar = $("sim-career-bar");
        const dyn = $("sim-practical-dynamic");
        if (!bar || !dyn) return;

        bar.onclick = (e) => {
            const btn = e.target.closest("[data-sim-career]");
            if (!btn || !window.SimEngine) return;
            const nextCareer = btn.dataset.simCareer;
            if (state.career === nextCareer) return;

            state.career = nextCareer;
            const nextGuide = window.SimEngine.buildPracticalGuide(res, state.career);
            res.practicalGuide = nextGuide;
            dyn.innerHTML = renderPracticalDynamicHtml(nextGuide);
            dyn.classList.remove("is-anim-in");
            void dyn.offsetWidth;
            dyn.classList.add("is-anim-in");
        };
    }

    function renderSingleResult(res) {
        const container = $("sim-single-result");
        if (!container) return;

        const { batCuc, nguHanh, iching, van9LinhDong } = res.layers;
        const openAttr = isMobileViewport() ? "" : "open";

        const perspectivesHtml = (res.perspectives || [])
            .map(
                (p) => `
                <article class="sim-persp-item">
                    <div class="sim-persp-item__head">
                        <span class="sim-persp-item__school">${esc(p.school)}</span>
                        <span class="sim-pill ${toneClass(p.tone)}">${esc(p.verdict)}</span>
                    </div>
                    <p class="sim-persp-item__desc">${esc(p.summary)}</p>
                </article>
            `,
            )
            .join("");

        const tokensHtml = batCuc.tokens.length
            ? batCuc.tokens
                  .map((tk) => {
                      const modBadge =
                          tk.modifier !== "none"
                              ? `<span class="sim-token__mod">${esc(MODIFIER_LABELS[tk.modifier] || tk.modifier)}</span>`
                              : "";
                      const repBadge = tk.isRepeatedRun
                          ? `<span class="sim-token__mod">Lặp ×${tk.repeatCount}</span>`
                          : "";
                      const tailBadge = tk.isTailZone ? `<span class="sim-token__tail">Vùng đuôi</span>` : "";

                      return `
                        <article class="sim-token ${toneClass(tk.nature)} ${tk.isTailZone ? "is-tail" : ""}">
                            <div class="sim-token__top">
                                <span class="sim-token__digits">${esc(tk.raw)}</span>
                                <span class="sim-token__lvl" title="Cấp độ năng lượng ${tk.level}/4">Cấp ${tk.level}</span>
                            </div>
                            <strong class="sim-token__star">${esc(tk.starName)}</strong>
                            <p class="sim-token__domain">${esc(tk.domain)}</p>
                            ${tailBadge || modBadge || repBadge ? `<div class="sim-token__tags">${tailBadge}${modBadge}${repBadge}</div>` : ""}
                        </article>
                    `;
                  })
                  .join("")
            : `<p class="sim-empty-note">Dãy số không tạo đủ cặp trường năng lượng Bát Cực rõ ràng.</p>`;

        const combosHtml = batCuc.combinations.length
            ? `<div class="sim-combo-list">
                ${batCuc.combinations
                    .map(
                        (c) => `
                        <div class="sim-combo-item ${toneClass(c.tone)}">
                            <div class="sim-combo-item__head">
                                <strong>${esc(c.label)}</strong>
                                <span class="sim-combo-item__pairs">${esc(c.fromPair)} + ${esc(c.toPair)}</span>
                            </div>
                            <p>${esc(c.desc)}</p>
                        </div>
                    `,
                    )
                    .join("")}
               </div>`
            : `<p class="sim-empty-note">Không có cặp chuyển tiếp Chế Hóa / Phản Hóa đặc biệt trong dãy số này.</p>`;

        const alertsHtml =
            batCuc.highlights.length || batCuc.warnings.length
                ? `<div class="sim-callouts">
                    ${batCuc.highlights
                        .map((h) => `<div class="sim-callout is-good"><strong>Điểm sáng:</strong> ${esc(h)}</div>`)
                        .join("")}
                    ${batCuc.warnings
                        .map((w) => `<div class="sim-callout is-warn"><strong>Lưu ý:</strong> ${esc(w)}</div>`)
                        .join("")}
                   </div>`
                : "";

        const elKeys = ["wood", "fire", "earth", "metal", "water"];
        const totalDigits = res.digits.length || 1;
        const elBarsHtml = elKeys
            .map((ek) => {
                const cnt = nguHanh.elementCounts[ek] || 0;
                const pct = Math.round((cnt / totalDigits) * 100);
                const isDom = nguHanh.dominantElement === ek;
                return `
                    <div class="sim-el-row ${isDom ? "is-dominant" : ""}">
                        <span class="sim-el-row__name sim-el-tag sim-el-tag--${ek}">${esc(ELEMENT_VI[ek])}</span>
                        <div class="sim-el-row__track">
                            <div class="sim-el-row__fill sim-el-fill--${ek}" style="width: ${pct}%"></div>
                        </div>
                        <span class="sim-el-row__val">${cnt} số (${pct}%)</span>
                    </div>
                `;
            })
            .join("");

        const yinPct = Math.round((nguHanh.yinCount / totalDigits) * 100);
        const yangPct = 100 - yinPct;

        const pHex = iching.primaryHex;
        const nHex = iching.nuclearHex;
        const tHex = iching.transformedHex;

        const breakdownRows = [
            { label: "1. Bát Cực Linh Số", score: batCuc.score, max: batCuc.maxScore },
            {
                label: nguHanh.hasProfile ? "2. Ngũ Hành & Dụng Thần" : "2. Ngũ Hành & Âm Dương",
                score: nguHanh.score,
                max: nguHanh.maxScore,
            },
            { label: "3. Quẻ Kinh Dịch", score: iching.score, max: iching.maxScore },
            { label: "4. Vận 9 & 80 Số", score: van9LinhDong.score, max: van9LinhDong.maxScore },
        ];

        const breakdownHtml = breakdownRows
            .map((row) => {
                const pct = Math.round((row.score / row.max) * 100);
                const tCls = pct >= 75 ? "is-good" : pct >= 55 ? "is-neutral" : "is-warn";
                return `
                    <div class="sim-meter">
                        <div class="sim-meter__head">
                            <span>${esc(row.label)}</span>
                            <strong>${row.score}/${row.max}đ</strong>
                        </div>
                        <div class="sim-meter__track">
                            <div class="sim-meter__fill ${tCls}" style="width: ${pct}%"></div>
                        </div>
                    </div>
                `;
            })
            .join("");

        const encodedPhone = encodeURIComponent(res.digits);
        const guide = res.practicalGuide || window.SimEngine.buildPracticalGuide(res, state.career);

        container.innerHTML = `
            <div class="sim-bento-hero">
                <section class="sim-card sim-score-card" aria-label="Điểm số tổng quan">
                    <div class="sim-score-card__top">
                        ${renderScoreRing(res.totalScore, res.grade)}
                        <div class="sim-score-card__info">
                            <div class="sim-score-card__badges">
                                <span class="sim-pill ${toneClass(res.grade.tone)}">${esc(res.grade.label)}</span>
                                <span class="sim-pill">${esc(res.carrier)}</span>
                            </div>
                            <h2 class="sim-score-card__phone">${esc(res.formatted)}</h2>
                            <span class="sim-score-card__palace">Cung ${esc(res.lacThuPalace.label)}</span>
                        </div>
                    </div>

                    <p class="sim-score-card__note">
                        ${
                            nguHanh.hasProfile
                                ? `Đã đối chiếu Dụng Thần Bát Tự — ${esc(nguHanh.relation.label)}.`
                                : "Chấm theo thang chuẩn hóa 90đ → 100đ (nhập ngày & giờ sinh để soi đủ Tứ Trụ)."
                        }
                    </p>

                    <div class="sim-score-card__actions">
                        <button type="button" class="sim-btn sim-btn--ghost" id="sim-share-btn">
                            <i class="sim-sym sim-sym--share" aria-hidden="true"></i>
                            <span>Chia sẻ</span>
                        </button>
                        <a href="./kymon.html?phone=${encodedPhone}" class="sim-btn sim-btn--ghost">
                            <span>Soi trên Kỳ Môn</span>
                            <i class="sim-sym sim-sym--arrow-right" aria-hidden="true"></i>
                        </a>
                    </div>
                </section>

                <div class="sim-bento-hero__right">
                    <section class="sim-card sim-card--compact" aria-label="Phân bổ điểm 4 tầng">
                        <div class="sim-card__head sim-card__head--tight">
                            <span class="sim-card__eyebrow">Phân bổ điểm 4 tầng học thuật</span>
                            <span class="sim-pill">Thang 100 điểm</span>
                        </div>
                        <div class="sim-meters sim-meters--grid">${breakdownHtml}</div>
                    </section>

                    <section class="sim-card sim-card--compact" aria-label="Góc nhìn 3 trường phái">
                        <div class="sim-card__head sim-card__head--tight">
                            <span class="sim-card__eyebrow">Minh bạch góc nhìn 3 trường phái</span>
                        </div>
                        <div class="sim-perspectives">${perspectivesHtml}</div>
                    </section>
                </div>
            </div>

            <section
                class="sim-card sim-practical ${guide.needsStrongRemedy ? "is-remedy-focus" : ""}"
                id="sim-practical-card"
                aria-labelledby="sim-practical-title"
            >
                ${renderPracticalCardInner(res, guide)}
            </section>

            <div class="sim-academic-stack" aria-label="Phân tích học thuật 4 tầng chi tiết">
                <details class="sim-accordion" ${openAttr}>
                    <summary class="sim-accordion__summary">
                        <div class="sim-accordion__head">
                            <span class="sim-card__eyebrow">Tầng 1 • Trọng số 40%</span>
                            <h3 class="sim-card__title">Bát Cực Linh Số &amp; Quy tắc Chế Hóa</h3>
                        </div>
                        <div class="sim-accordion__right">
                            <span class="sim-card__score">${batCuc.score} / ${batCuc.maxScore}đ</span>
                            <span class="sim-accordion__chev-wrap" aria-hidden="true">
                                <i class="sim-sym sim-sym--chev-down sim-accordion__chev"></i>
                            </span>
                        </div>
                    </summary>
                    <div class="sim-accordion__body">
                        <div class="sim-stat-row">
                            <span class="sim-stat-chip is-good">Cát tinh: <strong>${batCuc.goodCount}</strong> cặp</span>
                            <span class="sim-stat-chip is-bad">Hung tinh: <strong>${batCuc.badCount}</strong> cặp</span>
                            <span class="sim-stat-chip">Dãy phân tích: <strong>${esc(batCuc.activeDigits)}</strong></span>
                        </div>
                        <div class="sim-tokens-grid">${tokensHtml}</div>
                        <h4 class="sim-subhead">Tổ hợp Chế Hóa &amp; Phản Hóa liền kề</h4>
                        ${combosHtml}
                        ${alertsHtml}
                    </div>
                </details>

                <details class="sim-accordion" ${openAttr}>
                    <summary class="sim-accordion__summary">
                        <div class="sim-accordion__head">
                            <span class="sim-card__eyebrow">Tầng 3 • Trọng số 20% • Hào động ${iching.movingLine}</span>
                            <h3 class="sim-card__title">Quẻ Kinh Dịch Mai Hoa (Chủ – Hỗ – Biến)</h3>
                        </div>
                        <div class="sim-accordion__right">
                            <span class="sim-card__score">${iching.score} / ${iching.maxScore}đ</span>
                            <span class="sim-accordion__chev-wrap" aria-hidden="true">
                                <i class="sim-sym sim-sym--chev-down sim-accordion__chev"></i>
                            </span>
                        </div>
                    </summary>
                    <div class="sim-accordion__body">
                        <div class="sim-hex-grid sim-hex-grid--3">
                            ${renderHexCard(pHex, "Quẻ Chủ (Nền tảng)", iching.upperPart + " / " + iching.lowerPart)}
                            ${renderHexCard(nHex, "Quẻ Hỗ (Nội hàm quá trình)", "Hào 2–3–4 & 3–4–5")}
                            ${renderHexCard(tHex, "Quẻ Biến (Hào động " + iching.movingLine + ")", "Xu hướng dài hạn")}
                        </div>
                    </div>
                </details>

                <div class="sim-two-col">
                    <details class="sim-accordion" ${openAttr}>
                        <summary class="sim-accordion__summary">
                            <div class="sim-accordion__head">
                                <span class="sim-card__eyebrow">Tầng 2 • Trọng số ${nguHanh.maxScore}%</span>
                                <h3 class="sim-card__title">Ngũ Hành (${esc(nguHanh.systemShortLabel || "Lạc Thư")}) &amp; Âm Dương</h3>
                            </div>
                            <div class="sim-accordion__right">
                                <span class="sim-card__score">${nguHanh.score} / ${nguHanh.maxScore}đ</span>
                                <span class="sim-accordion__chev-wrap" aria-hidden="true">
                                    <i class="sim-sym sim-sym--chev-down sim-accordion__chev"></i>
                                </span>
                            </div>
                        </summary>
                        <div class="sim-accordion__body">
                            <div class="sim-sys-bar">
                                <span class="sim-sys-bar__label">Hệ quy đổi số:</span>
                                <div class="sim-sys-switch bento-pills bento-pills--sm" id="sim-sys-switch" data-sliding-pill role="group" aria-label="Chọn hệ quy đổi Ngũ Hành">
                                    <button
                                        type="button"
                                        class="sim-sys-switch__btn bento-pills__item ${nguHanh.system === "lacthu" ? "is-active" : ""}"
                                        data-sim-el-sys="lacthu"
                                        aria-pressed="${nguHanh.system === "lacthu"}"
                                    >
                                        Lạc Thư
                                    </button>
                                    <button
                                        type="button"
                                        class="sim-sys-switch__btn bento-pills__item ${nguHanh.system === "hado" ? "is-active" : ""}"
                                        data-sim-el-sys="hado"
                                        aria-pressed="${nguHanh.system === "hado"}"
                                    >
                                        Hà Đồ
                                    </button>
                                </div>
                            </div>
                            <p class="sim-sys-desc">${esc(nguHanh.systemDesc || "")}</p>

                            <div class="sim-yinyang">
                                <div class="sim-yinyang__head">
                                    <span>Âm (Chẵn): <strong>${nguHanh.yinCount}</strong> (${yinPct}%)</span>
                                    <span>Dương (Lẻ): <strong>${nguHanh.yangCount}</strong> (${yangPct}%)</span>
                                </div>
                                <div class="sim-yinyang__bar" aria-hidden="true">
                                    <span class="sim-yinyang__yin" style="width: ${yinPct}%"></span>
                                    <span class="sim-yinyang__yang" style="width: ${yangPct}%"></span>
                                </div>
                                <p class="sim-yinyang__note">${esc(nguHanh.yinYangLabel)}</p>
                            </div>

                            <div class="sim-el-summary">
                                <span>Hành chủ đạo của SIM:</span>
                                <strong class="sim-el-tag sim-el-tag--${nguHanh.dominantElement}">
                                    Hành ${esc(nguHanh.dominantElementVi)}
                                </strong>
                                <span class="sim-el-rel">(${esc(nguHanh.relation.label)})</span>
                            </div>

                            <div class="sim-el-chart">${elBarsHtml}</div>

                            <div class="sim-flow-row">
                                <span class="sim-stat-chip is-good">Tương sinh liền kề: <strong>${nguHanh.adjacentFlow ? nguHanh.adjacentFlow.sinhCount : 0}</strong> cặp</span>
                                <span class="sim-stat-chip is-bad">Tương khắc liền kề: <strong>${nguHanh.adjacentFlow ? nguHanh.adjacentFlow.khacCount : 0}</strong> cặp</span>
                            </div>
                        </div>
                    </details>

                    <details class="sim-accordion" ${openAttr}>
                        <summary class="sim-accordion__summary">
                            <div class="sim-accordion__head">
                                <span class="sim-card__eyebrow">Tầng 4 • Trọng số 10%</span>
                                <h3 class="sim-card__title">Vận 9, Tổng Nút &amp; 80 Linh Động Số</h3>
                            </div>
                            <div class="sim-accordion__right">
                                <span class="sim-card__score">${van9LinhDong.score} / ${van9LinhDong.maxScore}đ</span>
                                <span class="sim-accordion__chev-wrap" aria-hidden="true">
                                    <i class="sim-sym sim-sym--chev-down sim-accordion__chev"></i>
                                </span>
                            </div>
                        </summary>
                        <div class="sim-accordion__body">
                            <div class="sim-kpi-grid">
                                <div class="sim-kpi">
                                    <span class="sim-kpi__label">Khí Vận 9 (2024–2043)</span>
                                    <strong class="sim-kpi__val">${van9LinhDong.van9.count9} số 9 • ${van9LinhDong.van9.count1} số 1</strong>
                                    <small>${van9LinhDong.van9.score} / ${van9LinhDong.van9.maxScore}đ</small>
                                </div>
                                <div class="sim-kpi">
                                    <span class="sim-kpi__label">Tổng Nút dãy số</span>
                                    <strong class="sim-kpi__val">${van9LinhDong.nut} nút</strong>
                                    <small>Tổng ${van9LinhDong.digitSum} • ${van9LinhDong.nutScore} / ${van9LinhDong.nutMaxScore}đ</small>
                                </div>
                            </div>

                            <div class="sim-linhdong ${toneClass(van9LinhDong.linhDong.tone)}">
                                <div class="sim-linhdong__head">
                                    <span class="sim-linhdong__num">Số lý #${esc(van9LinhDong.linhDongKey)} (từ ${esc(van9LinhDong.tail4)} ÷ 80)</span>
                                    <span class="sim-pill ${toneClass(van9LinhDong.linhDong.tone)}">
                                        ${van9LinhDong.linhDong.tone === "good" ? "Cát" : van9LinhDong.linhDong.tone === "bad" ? "Hung" : "Bình hòa"}
                                    </span>
                                </div>
                                <h4 class="sim-linhdong__title">${esc(van9LinhDong.linhDong.title)}</h4>
                                <p class="sim-linhdong__desc">${esc(van9LinhDong.linhDong.meaning)}</p>
                            </div>

                            <div class="sim-van9-insight">
                                <div class="sim-van9-insight__row">
                                    <span>Đương Vận 9 (số 9)</span>
                                    <strong>${van9LinhDong.van9.count9 > 0 ? `Có ${van9LinhDong.van9.count9} số — Đón vượng khí` : "Chưa có số 9"}</strong>
                                </div>
                                <div class="sim-van9-insight__row">
                                    <span>Sinh Khí tương lai (số 1)</span>
                                    <strong>${van9LinhDong.van9.count1 > 0 ? `Có ${van9LinhDong.van9.count1} số — Tốt dài hạn` : "Chưa có số 1"}</strong>
                                </div>
                                <div class="sim-van9-insight__row">
                                    <span>Cung Lạc Thư 4 số cuối</span>
                                    <strong>${esc(res.lacThuPalace.label)}</strong>
                                </div>
                            </div>
                        </div>
                    </details>
                </div>
            </div>
        `;

        container.hidden = false;

        // Kích hoạt trực tiếp BentoUI Sliding Pills cho các cụm mới render (#sim-career-bar, #sim-sys-switch)
        window.BentoUI?.initSlidingPills(container);
        bindPracticalCareerEvents(res);

        // Animation vòng điểm SVG
        requestAnimationFrame(() => {
            const ringFill = container.querySelector(".sim-ring__fill[data-target-offset]");
            if (ringFill) ringFill.style.strokeDashoffset = ringFill.dataset.targetOffset;
        });

        // Chuyển hệ Lạc Thư <-> Hà Đồ (đợi pill của BentoUI trượt xong rồi mới re-render số liệu)
        container.querySelectorAll("[data-sim-el-sys]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const nextSys = btn.dataset.simElSys === "hado" ? "hado" : "lacthu";
                if (state.elementSystem === nextSys) return;
                state.elementSystem = nextSys;
                clearTimeout(sysSwitchTimer);
                sysSwitchTimer = setTimeout(
                    () => rerunActiveAnalysis(),
                    prefersReducedMotion() ? 0 : 210,
                );
            });
        });

        $("sim-share-btn")?.addEventListener("click", () => {
            const shareTitle = `Phong Thủy SIM ${res.formatted} — ${res.totalScore}/100 điểm (${res.grade.label})`;
            const shareText = `SIM ${res.formatted} (${res.carrier}): ${res.totalScore}/100 điểm (${res.grade.label}). Quẻ Chủ: ${pHex.name} (${pHex.ratingLabel}), Quẻ Hỗ: ${nHex.name}, Linh Động Số #${van9LinhDong.linhDongKey} ${van9LinhDong.linhDong.title}.`;
            const shareUrl = `${window.location.origin}${window.location.pathname}?phone=${encodedPhone}`;

            if (window.BentoUI?.openShareModal) {
                window.BentoUI.openShareModal({ title: shareTitle, text: shareText, url: shareUrl });
            } else {
                window.BentoUI?.copyTextSafe(`${shareText}\n${shareUrl}`);
            }
        });
    }

    function renderHexCard(hex, roleLabel, subNote) {
        const keywordsHtml =
            hex.keywords && hex.keywords.length
                ? `<div class="sim-hex-card__keywords">${hex.keywords
                      .slice(0, 3)
                      .map((kw) => `<span>${esc(kw)}</span>`)
                      .join("")}</div>`
                : "";
        return `
            <article class="sim-hex-card ${toneClass(hex.rating)}">
                <div class="sim-hex-card__top">
                    <span class="sim-hex-card__role">${esc(roleLabel)}</span>
                    <span class="sim-pill ${toneClass(hex.rating)}">${esc(hex.ratingLabel)}</span>
                </div>
                <div class="sim-hex-card__head">
                    <span class="sim-hex-card__symbol" aria-hidden="true">${esc(hex.unicode || hex.upperTrigram.symbol)}</span>
                    <div>
                        <h4 class="sim-hex-card__name">Quẻ #${hex.num}: ${esc(hex.name)}</h4>
                        <p class="sim-hex-card__trigrams">
                            ${esc(hex.upperTrigram.name)} ${esc(hex.upperTrigram.symbol)} / ${esc(hex.lowerTrigram.name)} ${esc(hex.lowerTrigram.symbol)}
                            ${hex.hanzi ? ` • ${esc(hex.hanzi)}` : ""}
                        </p>
                    </div>
                </div>
                ${hex.summary ? `<p class="sim-hex-card__summary">${esc(hex.summary)}</p>` : ""}
                ${hex.advice ? `<p class="sim-hex-card__advice"><strong>Lời khuyên:</strong> ${esc(hex.advice)}</p>` : ""}
                ${keywordsHtml}
                <div class="sim-hex-card__foot">
                    <small>${esc(subNote)}</small>
                    <a href="${esc(hex.url)}" class="sim-hex-card__link">
                        <span>Đọc chi tiết</span>
                        <i class="sim-sym sim-sym--arrow-right" aria-hidden="true"></i>
                    </a>
                </div>
            </article>
        `;
    }

    // =========================================================================
    // 4. SO SÁNH 2 SIM
    // =========================================================================

    function renderCompareResult(cmp) {
        const container = $("sim-compare-result");
        if (!container) return;

        const a = cmp.phoneA;
        const b = cmp.phoneB;

        const rowsHtml = cmp.layerComparison
            .map(
                (row) => `
                <tr>
                    <td>${esc(row.label)}</td>
                    <td class="${row.winner === "A" ? "is-win" : ""}"><strong>${row.scoreA}</strong> / ${row.maxScore}đ</td>
                    <td class="${row.winner === "B" ? "is-win" : ""}"><strong>${row.scoreB}</strong> / ${row.maxScore}đ</td>
                    <td>
                        <span class="sim-pill ${row.winner === "tie" ? "is-neutral" : "is-good"}">
                            ${row.winner === "A" ? "SIM 1 hơn" : row.winner === "B" ? "SIM 2 hơn" : "Ngang nhau"}
                        </span>
                    </td>
                </tr>
            `,
            )
            .join("");

        container.innerHTML = `
            <section class="sim-card sim-compare-verdict">
                <span class="sim-card__eyebrow">Kết luận so sánh trực tiếp</span>
                <h2 class="sim-compare-verdict__title">${esc(cmp.verdict)}</h2>

                <div class="sim-compare-cards">
                    <article class="sim-compare-card ${cmp.winner === "A" ? "is-winner" : ""}">
                        <div class="sim-compare-card__head">
                            <span class="sim-pill">SIM 1 • ${esc(a.carrier)}</span>
                            ${cmp.winner === "A" ? `<span class="sim-pill is-good">Ưu thế hơn</span>` : ""}
                        </div>
                        <h3>${esc(a.formatted)}</h3>
                        <div class="sim-compare-card__score ${toneClass(a.grade.tone)}">
                            <strong>${a.totalScore}</strong><span>/ 100đ • ${esc(a.grade.label)}</span>
                        </div>
                        <ul class="sim-compare-card__facts">
                            <li>Bát Cực: <strong>${a.layers.batCuc.goodCount} Cát / ${a.layers.batCuc.badCount} Hung</strong></li>
                            <li>Quẻ Mai Hoa: <strong>${esc(a.layers.iching.primaryHex.name)}</strong> (Hỗ: ${esc(a.layers.iching.nuclearHex.name)})</li>
                            <li>Linh Động Số #${esc(a.layers.van9LinhDong.linhDongKey)}: <strong>${esc(a.layers.van9LinhDong.linhDong.title)}</strong></li>
                        </ul>
                        <button type="button" class="sim-btn sim-btn--ghost" data-sim-inspect="${esc(a.digits)}">
                            <span>Xem chi tiết &amp; hóa giải SIM 1</span>
                        </button>
                    </article>

                    <article class="sim-compare-card ${cmp.winner === "B" ? "is-winner" : ""}">
                        <div class="sim-compare-card__head">
                            <span class="sim-pill">SIM 2 • ${esc(b.carrier)}</span>
                            ${cmp.winner === "B" ? `<span class="sim-pill is-good">Ưu thế hơn</span>` : ""}
                        </div>
                        <h3>${esc(b.formatted)}</h3>
                        <div class="sim-compare-card__score ${toneClass(b.grade.tone)}">
                            <strong>${b.totalScore}</strong><span>/ 100đ • ${esc(b.grade.label)}</span>
                        </div>
                        <ul class="sim-compare-card__facts">
                            <li>Bát Cực: <strong>${b.layers.batCuc.goodCount} Cát / ${b.layers.batCuc.badCount} Hung</strong></li>
                            <li>Quẻ Mai Hoa: <strong>${esc(b.layers.iching.primaryHex.name)}</strong> (Hỗ: ${esc(b.layers.iching.nuclearHex.name)})</li>
                            <li>Linh Động Số #${esc(b.layers.van9LinhDong.linhDongKey)}: <strong>${esc(b.layers.van9LinhDong.linhDong.title)}</strong></li>
                        </ul>
                        <button type="button" class="sim-btn sim-btn--ghost" data-sim-inspect="${esc(b.digits)}">
                            <span>Xem chi tiết &amp; hóa giải SIM 2</span>
                        </button>
                    </article>
                </div>

                <div class="sim-compare-table-wrap">
                    <table class="sim-compare-table">
                        <thead>
                            <tr>
                                <th>Hạng mục</th>
                                <th>SIM 1 (${esc(a.formatted)})</th>
                                <th>SIM 2 (${esc(b.formatted)})</th>
                                <th>Đánh giá</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            </section>
        `;

        container.hidden = false;

        container.querySelectorAll("[data-sim-inspect]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const phone = btn.dataset.simInspect;
                switchMode("single");
                const input = $("sim-phone-input");
                if (input) {
                    input.value = phone;
                    updateSingleClearBtn();
                }
                runSingleAnalysis(phone);
            });
        });
    }

    // =========================================================================
    // 5. ACTIONS, TABS & MODAL
    // =========================================================================

    function showError(elId, msg) {
        const el = $(elId);
        if (!el) return;
        el.textContent = msg || "";
        el.hidden = !msg;
    }

    function runSingleAnalysis(rawPhone) {
        if (!window.SimEngine || !window.SimEngine.isReady()) return;
        const res = window.SimEngine.analyzePhone(rawPhone, {
            userProfile: state.userProfile,
            career: state.career,
            elementSystem: state.elementSystem,
        });
        if (!res.valid) {
            showError("sim-single-error", res.error);
            const container = $("sim-single-result");
            if (container) container.hidden = true;
            return;
        }
        showError("sim-single-error", "");
        state.lastSingleResult = res;
        renderSingleResult(res);
    }

    function runCompareAnalysis(rawA, rawB) {
        if (!window.SimEngine || !window.SimEngine.isReady()) return;
        const cmp = window.SimEngine.comparePhones(rawA, rawB, {
            userProfile: state.userProfile,
            career: state.career,
            elementSystem: state.elementSystem,
        });
        if (!cmp.valid) {
            showError("sim-compare-error", cmp.error);
            const container = $("sim-compare-result");
            if (container) container.hidden = true;
            return;
        }
        showError("sim-compare-error", "");
        state.lastCompareResult = cmp;
        renderCompareResult(cmp);
    }

    function rerunActiveAnalysis() {
        if (state.mode === "single" && state.lastSingleResult) {
            runSingleAnalysis(state.lastSingleResult.input);
        } else if (state.mode === "compare" && state.lastCompareResult) {
            runCompareAnalysis(state.lastCompareResult.phoneA.input, state.lastCompareResult.phoneB.input);
        }
    }

    function switchMode(mode) {
        state.mode = mode;
        const singlePanel = $("sim-panel-single");
        const comparePanel = $("sim-panel-compare");
        if (singlePanel) {
            singlePanel.hidden = mode !== "single";
            if (mode === "single") {
                singlePanel.classList.remove("is-anim-in");
                void singlePanel.offsetWidth;
                singlePanel.classList.add("is-anim-in");
            }
        }
        if (comparePanel) {
            comparePanel.hidden = mode !== "compare";
            if (mode === "compare") {
                comparePanel.classList.remove("is-anim-in");
                void comparePanel.offsetWidth;
                comparePanel.classList.add("is-anim-in");
            }
        }

        let activeBtn = null;
        document.querySelectorAll("[data-sim-mode]").forEach((btn) => {
            const active = btn.dataset.simMode === mode;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
            if (active) activeBtn = btn;
        });
        window.BentoUI?.syncPill($("sim-mode-tabs"), activeBtn, { animate: true });

        if (mode === "single") {
            requestAnimationFrame(() => {
                window.BentoUI?.syncPill($("sim-career-bar"), null, { animate: false });
                window.BentoUI?.syncPill($("sim-sys-switch"), null, { animate: false });
            });
        }
    }

    function updateSingleClearBtn() {
        const input = $("sim-phone-input");
        const clearBtn = $("sim-single-clear");
        if (input && clearBtn) clearBtn.hidden = !input.value.trim();
    }

    function openGuideModal(triggerEl) {
        const modal = $("sim-guide-modal");
        if (!modal) return;
        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "sim-guide-modal" } }));
        state.lastModalTrigger = triggerEl || document.activeElement;
        modal.hidden = false;
        document.documentElement.classList.add("is-modal-open");
        document.body.classList.add("is-modal-open");
        modal.querySelector(".sim-modal__close")?.focus();
    }

    function closeGuideModal() {
        const modal = $("sim-guide-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-modal-open");
        document.body.classList.remove("is-modal-open");
        if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === "function") {
            state.lastModalTrigger.focus();
        }
        state.lastModalTrigger = null;
    }

    function bindEvents() {
        document.querySelectorAll("[data-sim-mode]").forEach((btn) => {
            btn.addEventListener("click", () => switchMode(btn.dataset.simMode));
        });

        const singleInput = $("sim-phone-input");
        $("sim-single-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            runSingleAnalysis(singleInput ? singleInput.value : "");
        });

        singleInput?.addEventListener("input", () => {
            updateSingleClearBtn();
            showError("sim-single-error", "");
        });

        $("sim-single-clear")?.addEventListener("click", () => {
            if (singleInput) {
                singleInput.value = "";
                singleInput.focus();
            }
            updateSingleClearBtn();
            showError("sim-single-error", "");
        });

        document.querySelectorAll("[data-sim-sample]").forEach((chip) => {
            chip.addEventListener("click", () => {
                const sample = chip.dataset.simSample;
                if (singleInput) {
                    singleInput.value = sample;
                    updateSingleClearBtn();
                }
                runSingleAnalysis(sample);
            });
        });

        $("sim-compare-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            runCompareAnalysis($("sim-phone-a")?.value || "", $("sim-phone-b")?.value || "");
        });

        $("sim-open-guide-btn")?.addEventListener("click", (e) => openGuideModal(e.currentTarget));
        document.querySelectorAll("[data-sim-close-modal='sim-guide-modal']").forEach((el) => {
            el.addEventListener("click", closeGuideModal);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeGuideModal();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e?.detail?.except !== "sim-guide-modal") closeGuideModal();
        });

        window.addEventListener("storage", (e) => {
            if (e.key === "feng_shui_user_session") {
                loadStoredProfile();
                rerunActiveAnalysis();
            }
        });
    }

    async function initPage() {
        bindEvents();
        bindBirthPickers();
        loadStoredProfile();
        window.BentoUI?.initSlidingPills(document);

        try {
            await window.SimEngine.init({
                simDataUrl: "./api/sim-data.json",
                ichingUrl: "./api/iching.json",
            });

            const params = new URLSearchParams(window.location.search);
            const qPhone = params.get("phone") || params.get("sim");
            const input = $("sim-phone-input");

            if (qPhone && input) {
                input.value = qPhone;
                updateSingleClearBtn();
                runSingleAnalysis(qPhone);
            } else if (input && !input.value.trim()) {
                const defaultPhone = "0914.913.187";
                input.value = defaultPhone;
                updateSingleClearBtn();
                runSingleAnalysis(defaultPhone);
            }
        } catch (err) {
            showError("sim-single-error", "Không thể tải dữ liệu phân tích SIM (api/sim-data.json). Vui lòng tải lại trang.");
        }
    }

    document.addEventListener("DOMContentLoaded", initPage);
})();
