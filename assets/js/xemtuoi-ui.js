// assets/js/xemtuoi-ui.js
// Điều khiển trang Xem Tuổi Hợp – Xung (xemtuoi.html):
// - 3 chế độ: Vợ Chồng, Làm Ăn, Chọn Năm Sinh Con
// - Tự nạp Bản thân vào Người 1 & tạo chip chọn nhanh Người thân từ Hồ sơ vào Người 2
// - Modal phân tích chi tiết 6 tiêu chí Cha–Con & Mẹ–Con cho từng năm sinh dự kiến
(() => {
    let activeMode = "marriage"; // "marriage" | "business" | "baby"
    let yearA = 1986;
    let genderA = "male";
    let nameA = "Người 1";

    let yearB = 1990;
    let genderB = "female";
    let nameB = "Người 2";

    let dadYear = 1986;
    let momYear = 1990;
    let babyStartYear = 2027;

    let currentBabyList = [];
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

    const sym = (name) => `<i class="xt-sym xt-sym--${name}" aria-hidden="true"></i>`;

    const syncGenderButtons = ({ animate = true } = {}) => {
        let activeA = null;
        document.querySelectorAll("[data-xt-gender-a]").forEach((btn) => {
            const act = btn.dataset.xtGenderA === genderA;
            btn.classList.toggle("is-active", act);
            btn.setAttribute("aria-pressed", String(act));
            if (act) activeA = btn;
        });

        let activeB = null;
        document.querySelectorAll("[data-xt-gender-b]").forEach((btn) => {
            const act = btn.dataset.xtGenderB === genderB;
            btn.classList.toggle("is-active", act);
            btn.setAttribute("aria-pressed", String(act));
            if (act) activeB = btn;
        });

        window.BentoUI?.syncPill(document.getElementById("xt-gender-a-seg"), activeA, { animate });
        window.BentoUI?.syncPill(document.getElementById("xt-gender-b-seg"), activeB, { animate });
    };

    const updateModeLabels = () => {
        const isBiz = activeMode === "business";
        setText("xt-label-a", isBiz ? "Bên A (Chủ dự án / Bản thân)" : "Người thứ nhất (Chồng / Bạn)");
        setText("xt-label-b", isBiz ? "Bên B (Đối tác làm ăn)" : "Người thứ hai (Vợ / Người yêu)");
    };

    // ==================== 1. RENDER KẾT QUẢ HỢP TUỔI 2 NGƯỜI ====================
    const renderPairResult = () => {
        const host = document.getElementById("xt-pair-result");
        if (!host || !window.XemTuoiEngine || activeMode === "baby") return;

        const res = window.XemTuoiEngine.evaluatePair({
            yearA,
            genderA,
            nameA,
            yearB,
            genderB,
            nameB,
            mode: activeMode,
        });

        const ringTone = res.grade === "great" ? "is-great" : res.grade === "bad" ? "is-bad" : "";

        const criteriaHtml = res.criteria
            .map(
                (c) => `
                    <article class="xt-crit-card xt-crit-card--${c.tone}">
                        <div class="xt-crit-card__top">
                            <strong>${escapeHtml(c.title)}</strong>
                            <span>${c.score}/${c.max}đ</span>
                        </div>
                        <div class="xt-crit-card__label">${escapeHtml(c.label)}</div>
                        <p>${escapeHtml(c.desc)}</p>
                    </article>
                `,
            )
            .join("");

        const adviceHtml = res.adviceList.map((a) => `<li>${escapeHtml(a)}</li>`).join("");

        host.innerHTML = `
            <div class="xt-score-hero">
                <div class="xt-profile-mini">
                    <span class="xt-profile-mini__avatar" aria-hidden="true">
                        <img src="./assets/icons/zodiac/${escapeHtml(res.pA.zodiacFile)}.svg" alt="" />
                    </span>
                    <div class="xt-profile-mini__info">
                        <small>${escapeHtml(res.pA.displayName)} • ${escapeHtml(res.pA.genderLabel)}</small>
                        <strong>${res.pA.year} — ${escapeHtml(res.pA.canChi)}</strong>
                        <span class="${ELEM_CLASS[res.pA.element] || ""}">${escapeHtml(res.pA.napAm)} • Cung ${escapeHtml(res.pA.kua.name)}</span>
                    </div>
                </div>

                <div class="xt-score-center">
                    <div class="xt-score-center__ring ${ringTone}">
                        <strong>${res.score}</strong>
                        <small>/ 100 điểm</small>
                    </div>
                    <span class="xt-score-pill xt-score-pill--${res.grade}">${escapeHtml(res.gradeLabel)}</span>
                </div>

                <div class="xt-profile-mini">
                    <span class="xt-profile-mini__avatar" aria-hidden="true">
                        <img src="./assets/icons/zodiac/${escapeHtml(res.pB.zodiacFile)}.svg" alt="" />
                    </span>
                    <div class="xt-profile-mini__info">
                        <small>${escapeHtml(res.pB.displayName)} • ${escapeHtml(res.pB.genderLabel)}</small>
                        <strong>${res.pB.year} — ${escapeHtml(res.pB.canChi)}</strong>
                        <span class="${ELEM_CLASS[res.pB.element] || ""}">${escapeHtml(res.pB.napAm)} • Cung ${escapeHtml(res.pB.kua.name)}</span>
                    </div>
                </div>
            </div>

            <div class="xt-card">
                <header class="xt-card__head">
                    <div>
                        <h2 class="xt-card__title">Phân Tích Chi Tiết ${res.criteria.length} Tiêu Chí</h2>
                        <p class="xt-card__sub">Đánh giá minh bạch từng tầng Ngũ Hành, Can Chi và Cung Phi Bát Trạch.</p>
                    </div>
                </header>
                <div class="xt-criteria-grid">${criteriaHtml}</div>
            </div>

            <div class="xt-card">
                <h2 class="xt-card__title">Lời Khuyên Ứng Dụng &amp; Hóa Giải</h2>
                <ul class="xt-advice-list">${adviceHtml}</ul>
            </div>
        `;
    };

    // ==================== 2. RENDER KẾT QUẢ CHỌN NĂM SINH CON ====================
    const renderBabyResults = () => {
        const grid = document.getElementById("xt-baby-results-grid");
        if (!grid || !window.XemTuoiEngine) return;

        const dadMeta = window.XemTuoiEngine.getPersonMeta(dadYear, "male");
        const momMeta = window.XemTuoiEngine.getPersonMeta(momYear, "female");
        setText("xt-baby-ctx", `Cho Cha ${dadMeta.canChi} (${dadYear}) & Mẹ ${momMeta.canChi} (${momYear})`);

        const list = window.XemTuoiEngine.scanBabyYears(dadYear, momYear, babyStartYear, 10);
        list.sort((a, b) => b.score - a.score || a.baby.year - b.baby.year);
        currentBabyList = list;

        grid.innerHTML = list
            .map((item, idx) => {
                const dadEl = item.details[0];
                const momEl = item.details[1];
                const dadBr = item.details[2];
                const momBr = item.details[3];

                return `
                    <button type="button" class="xt-baby-card xt-baby-card--${item.grade}" data-xt-baby-idx="${idx}">
                        <div class="xt-baby-card__top">
                            <div class="xt-baby-card__id">
                                <span class="xt-profile-mini__avatar" aria-hidden="true">
                                    <img src="./assets/icons/zodiac/${escapeHtml(item.baby.zodiacFile)}.svg" alt="" />
                                </span>
                                <div>
                                    <strong>Năm ${item.baby.year} — ${escapeHtml(item.baby.canChi)}</strong>
                                    <small class="${ELEM_CLASS[item.baby.element] || ""}">Mệnh ${escapeHtml(item.baby.napAm)} (Hành ${escapeHtml(item.baby.elementVn)})</small>
                                </div>
                            </div>
                            <span class="xt-score-pill xt-score-pill--${item.grade}">${item.score}/100</span>
                        </div>

                        ${item.bridgeNote ? `<div class="xt-baby-card__bridge">${escapeHtml(item.bridgeNote)}</div>` : ""}

                        <div class="xt-baby-card__chips">
                            <span class="${dadEl.tone === "good" ? "is-good" : dadEl.tone === "bad" ? "is-bad" : ""}">Mệnh vs Cha: ${escapeHtml(dadEl.label.split(" ")[0])}</span>
                            <span class="${momEl.tone === "good" ? "is-good" : momEl.tone === "bad" ? "is-bad" : ""}">Mệnh vs Mẹ: ${escapeHtml(momEl.label.split(" ")[0])}</span>
                            <span class="${dadBr.tone === "good" ? "is-good" : dadBr.tone === "bad" ? "is-bad" : ""}">Chi vs Cha: ${escapeHtml(dadBr.label.split(" ")[0])}</span>
                            <span class="${momBr.tone === "good" ? "is-good" : momBr.tone === "bad" ? "is-bad" : ""}">Chi vs Mẹ: ${escapeHtml(momBr.label.split(" ")[0])}</span>
                        </div>

                        <div class="xt-baby-card__foot">
                            <span>Đánh giá: <strong>${escapeHtml(item.gradeLabel)}</strong></span>
                            <span>Xem 6 tiêu chí ${sym("arrow-right")}</span>
                        </div>
                    </button>
                `;
            })
            .join("");
    };

    const openBabyModal = (item) => {
        const modal = document.getElementById("xt-baby-modal");
        const body = document.getElementById("xt-modal-body");
        if (!modal || !body || !item) return;

        lastFocused = document.activeElement;
        setText("xt-modal-badge", `Điểm hợp cả Cha & Mẹ: ${item.score}/100 • ${item.gradeLabel}`);
        setText("xt-modal-title", `Sinh con năm ${item.baby.year} (${item.baby.canChi} — ${item.baby.napAm})`);

        const bridgeHtml = item.bridgeNote
            ? `<div class="xt-crit-card xt-crit-card--good"><div class="xt-crit-card__label">Điểm cộng Thông Quan Hóa Giải (+8đ)</div><p>${escapeHtml(item.bridgeNote)}</p></div>`
            : "";

        const detailsHtml = item.details
            .map(
                (d) => `
                    <div class="xt-crit-card xt-crit-card--${d.tone}">
                        <div class="xt-crit-card__top">
                            <strong>${escapeHtml(d.title)}</strong>
                            <span>${d.score}/${d.max}đ</span>
                        </div>
                        <div class="xt-crit-card__label">${escapeHtml(d.label)}</div>
                        <p>${escapeHtml(d.desc)}</p>
                    </div>
                `,
            )
            .join("");

        body.innerHTML = bridgeHtml + detailsHtml;

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "xt-baby-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-xt-modal-open");
        document.body.classList.add("is-xt-modal-open");
        modal.querySelector(".xt-modal__close")?.focus();
    };

    const closeBabyModal = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("xt-baby-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-xt-modal-open");
        document.body.classList.remove("is-xt-modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    // ==================== 3. ĐỒNG BỘ HỒ SƠ & SỰ KIỆN ====================
    const initFromProfile = () => {
        const profile = window.XemTuoiEngine.getProfileAndFamily();
        const inputA = document.getElementById("xt-birth-a");
        const inputB = document.getElementById("xt-birth-b");
        const dadInp = document.getElementById("xt-dad-birth");
        const momInp = document.getElementById("xt-mom-birth");
        const famWrap = document.getElementById("xt-family-quick");
        const famChips = document.getElementById("xt-family-chips");

        if (profile.isLoggedIn && profile.selfParsed) {
            yearA = profile.selfParsed.lunarYear;
            genderA = profile.selfGender;
            nameA = profile.user.name || "Bạn";
            genderB = genderA === "male" ? "female" : "male";

            if (genderA === "male") dadYear = yearA;
            else momYear = yearA;

            if (inputA) inputA.value = profile.selfParsed.solarStr || String(yearA);
        } else if (inputA) {
            inputA.value = String(yearA);
        }

        if (profile.isLoggedIn && profile.family.length) {
            const firstFam = profile.family[0];
            yearB = firstFam.parsed.lunarYear;
            genderB = firstFam.gender;
            nameB = firstFam.name;
            if (genderA === "male") momYear = yearB;
            else dadYear = yearB;

            if (famWrap && famChips) {
                famWrap.hidden = false;
                famChips.innerHTML = profile.family
                    .map(
                        (fm, idx) => `
                            <button type="button" class="xt-fam-pick-btn" data-xt-pick-fam="${idx}">
                                ${escapeHtml(fm.name)} (${fm.parsed.lunarYear} • ${escapeHtml(fm.relation)})
                            </button>
                        `,
                    )
                    .join("");
            }
        }

        if (inputB) inputB.value = String(yearB);
        if (dadInp) dadInp.value = String(dadYear);
        if (momInp) momInp.value = String(momYear);

        syncGenderButtons({ animate: false });
    };

    const initControls = () => {
        if (!window.BentoControls) return;
        const curYear = new Date().getFullYear();
        const start1 = curYear + 1;
        babyStartYear = start1;

        window.BentoControls.createSelect(document.getElementById("xt-baby-range-ctrl"), {
            id: "xt-baby-range-bento",
            value: String(start1),
            options: [
                { value: String(curYear), label: `${curYear} – ${curYear + 9}`, sub: "10 năm từ năm nay" },
                { value: String(start1), label: `${start1} – ${start1 + 9}`, sub: "Khuyên dùng" },
                { value: String(start1 + 5), label: `${start1 + 5} – ${start1 + 14}`, sub: "Kế hoạch dài hạn" },
            ],
            onChange: (val) => {
                babyStartYear = Number(val) || start1;
                renderBabyResults();
            },
        });
    };

    const bindEvents = () => {
        // Chuyển 3 tab
        document.querySelectorAll("[data-xt-mode]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeMode = btn.dataset.xtMode;
                document.querySelectorAll("[data-xt-mode]").forEach((b) => {
                    const act = b === btn;
                    b.classList.toggle("is-active", act);
                    b.setAttribute("aria-selected", String(act));
                });

                const pPair = document.getElementById("xt-panel-pair");
                const pBaby = document.getElementById("xt-panel-baby");
                if (pPair) pPair.hidden = activeMode === "baby";
                if (pBaby) pBaby.hidden = activeMode !== "baby";

                window.BentoUI?.syncPill(document.getElementById("xt-mode-tabs"), btn, { animate: true });

                updateModeLabels();
                if (activeMode === "baby") {
                    renderBabyResults();
                } else {
                    renderPairResult();
                    requestAnimationFrame(() => syncGenderButtons({ animate: false }));
                }
            });
        });

        // Giới tính A & B
        document.querySelectorAll("[data-xt-gender-a]").forEach((btn) => {
            btn.addEventListener("click", () => {
                genderA = btn.dataset.xtGenderA;
                syncGenderButtons();
                renderPairResult();
            });
        });

        document.querySelectorAll("[data-xt-gender-b]").forEach((btn) => {
            btn.addEventListener("click", () => {
                genderB = btn.dataset.xtGenderB;
                syncGenderButtons();
                renderPairResult();
            });
        });

        // Preview A & B (tự cập nhật kết quả ngay khi nhập hợp lệ)
        const bindBirthPreview = (inputId, hintId, onValidYear) => {
            const inp = document.getElementById(inputId);
            const hint = document.getElementById(hintId);
            inp?.addEventListener("input", () => {
                const val = inp.value.trim();
                if (!val) {
                    if (hint) {
                        hint.className = "xt-hint";
                        hint.textContent = "";
                    }
                    return;
                }
                const p = window.XemTuoiEngine.parseBirthInput(val);
                if (p) {
                    if (hint) {
                        hint.className = "xt-hint is-valid";
                        hint.textContent = p.note;
                    }
                    if (typeof onValidYear === "function") onValidYear(p.lunarYear);
                } else if (hint) {
                    hint.className = "xt-hint is-error";
                    hint.textContent = "Nhập năm 4 chữ số (VD: 1986) hoặc ngày dd/mm/yyyy.";
                }
            });
        };
        bindBirthPreview("xt-birth-a", "xt-hint-a", (yr) => {
            yearA = yr;
            renderPairResult();
        });
        bindBirthPreview("xt-birth-b", "xt-hint-b", (yr) => {
            yearB = yr;
            renderPairResult();
        });

        // Hoán đổi A <-> B (đồng bộ luôn 2 dòng gợi ý)
        document.getElementById("xt-swap-btn")?.addEventListener("click", () => {
            const inpA = document.getElementById("xt-birth-a");
            const inpB = document.getElementById("xt-birth-b");
            const hintA = document.getElementById("xt-hint-a");
            const hintB = document.getElementById("xt-hint-b");

            if (inpA && inpB) {
                const tmpVal = inpA.value;
                inpA.value = inpB.value;
                inpB.value = tmpVal;
            }
            if (hintA && hintB) {
                const tmpText = hintA.textContent;
                const tmpCls = hintA.className;
                hintA.textContent = hintB.textContent;
                hintA.className = hintB.className;
                hintB.textContent = tmpText;
                hintB.className = tmpCls;
            }

            [yearA, yearB] = [yearB, yearA];
            [genderA, genderB] = [genderB, genderA];
            [nameA, nameB] = [nameB, nameA];

            syncGenderButtons();
            renderPairResult();
        });

        // Chọn nhanh người thân từ Hồ sơ vào ô B
        document.getElementById("xt-family-chips")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-xt-pick-fam]");
            if (!btn) return;
            const profile = window.XemTuoiEngine.getProfileAndFamily();
            const fm = profile.family[Number(btn.dataset.xtPickFam)];
            if (!fm) return;
            yearB = fm.parsed.lunarYear;
            genderB = fm.gender;
            nameB = fm.name;
            const inpB = document.getElementById("xt-birth-b");
            if (inpB) inpB.value = fm.parsed.solarStr || String(yearB);
            syncGenderButtons();
            renderPairResult();
        });

        // Submit Form 2 người
        document.getElementById("xt-pair-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const pA = window.XemTuoiEngine.parseBirthInput(document.getElementById("xt-birth-a")?.value || "");
            const pB = window.XemTuoiEngine.parseBirthInput(document.getElementById("xt-birth-b")?.value || "");
            if (!pA) {
                const h = document.getElementById("xt-hint-a");
                if (h) {
                    h.className = "xt-hint is-error";
                    h.textContent = "Vui lòng nhập năm Âm hoặc ngày sinh Dương hợp lệ.";
                }
                document.getElementById("xt-birth-a")?.focus();
                return;
            }
            if (!pB) {
                const h = document.getElementById("xt-hint-b");
                if (h) {
                    h.className = "xt-hint is-error";
                    h.textContent = "Vui lòng nhập năm Âm hoặc ngày sinh Dương hợp lệ.";
                }
                document.getElementById("xt-birth-b")?.focus();
                return;
            }
            yearA = pA.lunarYear;
            yearB = pB.lunarYear;
            renderPairResult();
        });

        // Submit Form Chọn năm sinh con
        document.getElementById("xt-baby-form")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const hint = document.getElementById("xt-baby-hint");
            const pDad = window.XemTuoiEngine.parseBirthInput(document.getElementById("xt-dad-birth")?.value || "");
            const pMom = window.XemTuoiEngine.parseBirthInput(document.getElementById("xt-mom-birth")?.value || "");
            if (!pDad || !pMom) {
                if (hint) {
                    hint.className = "xt-hint is-error";
                    hint.textContent = "Vui lòng nhập đủ năm sinh Âm hoặc ngày sinh Dương hợp lệ cho cả Cha và Mẹ.";
                }
                return;
            }
            dadYear = pDad.lunarYear;
            momYear = pMom.lunarYear;
            if (hint) {
                hint.className = "xt-hint is-valid";
                hint.textContent = `Cha: ${pDad.note} • Mẹ: ${pMom.note}`;
            }
            renderBabyResults();
        });

        // Mở & đóng Modal năm sinh con
        document.addEventListener("click", (e) => {
            const card = e.target.closest("[data-xt-baby-idx]");
            if (card) {
                const item = currentBabyList[Number(card.dataset.xtBabyIdx)];
                if (item) openBabyModal(item);
                return;
            }
            if (e.target.closest("[data-xt-close-modal]")) {
                closeBabyModal();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeBabyModal();
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "xt-baby-modal") closeBabyModal({ restoreFocus: false });
        });

        const syncProfileChanges = () => {
            initFromProfile();
            renderPairResult();
            renderBabyResults();
        };
        window.addEventListener("reminder-updated", syncProfileChanges);
        window.addEventListener("storage", (e) => {
            if (e.key === "feng_shui_user_session" || e.key === "feng_shui_family_members") {
                syncProfileChanges();
            }
        });

        const hashMode = window.location.hash.replace("#", "").toLowerCase();
        if (["marriage", "business", "baby"].includes(hashMode)) {
            document.querySelector(`[data-xt-mode="${hashMode}"]`)?.click();
        }
    };

    const boot = () => {
        if (document.body.dataset.page !== "xemtuoi" || !window.XemTuoiEngine) return;
        initFromProfile();
        initControls();
        updateModeLabels();
        bindEvents();
        renderPairResult();
        renderBabyResults();
        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("xt-mode-tabs"), null, { animate: false });
            syncGenderButtons({ animate: false });
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
