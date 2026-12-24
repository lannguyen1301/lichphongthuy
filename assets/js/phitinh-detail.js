// assets/js/phitinh-detail.js
// Điều khiển trang luận giải chuyên sâu 9 Sao Huyền Không Phi Tinh (phitinh-detail.html)
(() => {
    const DATA_URL = "./api/phitinh-data.json";

    const ELEMENT_CLASS_MAP = {
        metal: "is-kim",
        wood: "is-moc",
        water: "is-thuy",
        fire: "is-hoa",
        earth: "is-tho",
    };

    const ELEMENT_COLORS_GUIDE = {
        water: {
            support: "Trắng, xám bạc, ánh kim (Kim sinh Thủy) và xanh dương, xanh lam.",
            avoid: "Vàng đất, nâu sẫm dày đặc (Thổ khắc Thủy) hoặc khu vực ẩm tù.",
        },
        earth: {
            support: "Be sáng, vàng cát, gốm sứ tự nhiên hoặc ánh đèn vàng ấm (Hỏa sinh Thổ).",
            avoid: "Cây xanh rậm rạp đặt sát góc xấu (Mộc khắc Thổ); riêng sao 2 & 5 dùng Kim (trắng/bạc/đồng) để tiết khí.",
        },
        wood: {
            support: "Xanh lá, xanh dương nhạt (Thủy sinh Mộc), cây thủy sinh và vật liệu gỗ tự nhiên.",
            avoid: "Kim loại sắc nhọn (Kim khắc Mộc); riêng sao 3 (Tam Bích) dùng ánh đèn ấm/đỏ dịu (Hỏa tiết Mộc).",
        },
        metal: {
            support: "Trắng, xám bạc, ánh kim, vàng nhạt và vật liệu gốm sứ (Thổ sinh Kim).",
            avoid: "Lửa đỏ gắt, thiết bị sinh nhiệt cao (Hỏa khắc Kim); riêng sao 7 (Thất Xích) dùng bình nước tĩnh (Thủy tiết Kim).",
        },
        fire: {
            support: "Ánh sáng tự nhiên, đèn ấm, cây xanh lá tròn (Mộc sinh Hỏa), điểm nhấn đỏ rượu hoặc tím.",
            avoid: "Bể nước quá lớn hoặc tông đen/xanh lạnh áp đảo (Thủy khắc Hỏa).",
        },
    };

    const RATING_LABELS = {
        good: "Cát lành",
        neutral: "Trung tính",
        bad: "Cần hóa giải",
    };

    let ptData = null;
    let currentStarNum = 9;
    let activeComboRole = "host"; // "host" (X-Y) | "guest" (Y-X)
    let activeComboFilter = "all"; // "all" | "good" | "neutral" | "bad"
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

    const sym = (name) => `<i class="pt-sym pt-sym--${name}" aria-hidden="true"></i>`;

    const normStar = (n) => {
        const num = Number(n);
        if (Number.isNaN(num)) return 9;
        return ((((Math.round(num) - 1) % 9) + 9) % 9) + 1;
    };

    const getStarByNum = (num) => ptData?.stars?.find((s) => s.num === normStar(num)) || ptData?.stars?.[0];

    const getPalaceByLuoshu = (luoshu) =>
        ptData?.palaces?.find((p) => p.luoshu === Number(luoshu)) || {
            luoshu,
            name: `Cung ${luoshu}`,
            trigram: "",
            rooms: "",
        };

    const findPalaceOfStarInMap = (flightMap, starNum) => {
        for (const [palaceLuoshu, sNum] of Object.entries(flightMap || {})) {
            if (Number(sNum) === Number(starNum)) {
                return getPalaceByLuoshu(Number(palaceLuoshu));
            }
        }
        return null;
    };

    // ==================== 1. ĐỒNG BỘ URL & META SEO ====================
    const readStarFromUrl = () => {
        try {
            const params = new URLSearchParams(window.location.search);
            const raw = params.get("star");
            if (raw !== null && raw !== "" && !Number.isNaN(Number(raw))) {
                return normStar(Number(raw));
            }
        } catch (err) {
            // Mặc định Cửu Tử (Đương Vận Vận 9)
        }
        return 9;
    };

    const updateSeoMeta = (star) => {
        const title = `${pad(star.num)}. ${star.fullName} (${star.hanzi}) — Huyền Không Phi Tinh Vận 9 | Lịch Phong Thủy`;
        const desc = `${star.fullName} (Hành ${star.elementVn} • ${star.period9Status}): ${star.shortDesc}`;
        document.title = title;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute("content", desc);
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute("content", title);
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute("content", desc);
        const starUrl = `https://lichphongthuy.vn/phitinh-detail.html?star=${star.num}`;
        const canonicalEl = document.querySelector('link[rel="canonical"]');
        if (canonicalEl) canonicalEl.setAttribute("href", starUrl);
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute("content", starUrl);
    };

    const syncUrl = (starNum, { push = false } = {}) => {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("star", String(starNum));
            const nextUrl = `${url.pathname}${url.search}${url.hash}`;
            if (push) window.history.pushState({ star: starNum }, "", nextUrl);
            else window.history.replaceState({ star: starNum }, "", nextUrl);
        } catch (err) {
            // Bỏ qua khi chạy file://
        }
    };

    // ==================== 2. RENDER THANH CHUYỂN NHANH 9 SAO ====================
    const renderStarStrip = () => {
        const strip = document.getElementById("ptd-star-strip");
        if (!strip || !ptData?.stars) return;

        strip.innerHTML = ptData.stars
            .map((s) => {
                const isAct = s.num === currentStarNum;
                return `
                    <a
                        href="./phitinh-detail.html?star=${s.num}"
                        class="ptd-star-pill ${isAct ? "is-active" : ""}"
                        data-switch-star="${s.num}"
                        ${isAct ? 'aria-current="page"' : ""}
                    >
                        <span class="pt-ico pt-ico--star-${s.num}" aria-hidden="true"></span>
                        <span>${pad(s.num)}. ${escapeHtml(s.name)}</span>
                    </a>
                `;
            })
            .join("");
    };

    // ==================== 3. RENDER HERO, VỊ TRÍ THỜI GIAN THỰC & KÍCH HOẠT/HÓA GIẢI ====================
    const renderLivePositions = (star) => {
        const grid = document.getElementById("ptd-live-grid");
        if (!grid || !window.PhiTinhEngine) return;

        const now = new Date();
        const calc = window.PhiTinhEngine.getFourPillarsAndFlight(now, now.getHours(), now.getMinutes());
        setText(
            "ptd-live-stamp",
            `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} • ${pad(now.getHours())}:${pad(now.getMinutes())} (Tiết ${calc.currentTietName})`,
        );

        const layers = [
            { label: `Năm ${calc.pillars.year}`, map: calc.maps.year },
            { label: `Tháng ${calc.pillars.month}`, map: calc.maps.month },
            { label: `Ngày ${calc.pillars.day}`, map: calc.maps.day },
            { label: `Giờ ${calc.pillars.hour}`, map: calc.maps.hour },
        ];

        grid.innerHTML = layers
            .map((layer) => {
                const pal = findPalaceOfStarInMap(layer.map, star.num);
                return `
                    <div class="ptd-live-item">
                        <small>${escapeHtml(layer.label)}</small>
                        <strong>${escapeHtml(pal?.name || "--")}</strong>
                        <span>${escapeHtml(pal ? `Cung ${pal.trigram} (${pal.luoshu})` : "")}</span>
                    </div>
                `;
            })
            .join("");
    };

    const renderDeepAnalysis = (star) => {
        const topEl = document.getElementById("ptd-deep-top");
        const aspectsEl = document.getElementById("ptd-aspects-grid");

        if (topEl) {
            const paragraphs =
                Array.isArray(star.deepMeaning) && star.deepMeaning.length ? star.deepMeaning : [star.shortDesc];

            topEl.innerHTML = `
                <article class="ptd-deep-card ptd-deep-card--origin">
                    <span class="ptd-deep-card__eyebrow">
                        <span class="pt-ico pt-ico--star-${star.num}" aria-hidden="true"></span>
                        <span>${escapeHtml(star.astronomicalName || `Cửu Tinh số ${star.num}`)}</span>
                    </span>
                    <h3>Bản chất &amp; Chiều sâu biểu tượng</h3>
                    ${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
                </article>

                <article class="ptd-deep-card ptd-deep-card--shift">
                    <span class="ptd-deep-card__eyebrow">
                        ${sym("sparkle")}
                        <span>Chuyển dịch Vận 8 – Vận 9 (2024 – 2043)</span>
                    </span>
                    <h3>${escapeHtml(star.period9Status)}</h3>
                    <p>${escapeHtml(star.period9Shift || star.shortDesc)}</p>
                </article>
            `;
        }

        if (aspectsEl && star.aspects) {
            const order = [
                { key: "career", badge: "Sự nghiệp", icon: "sparkle" },
                { key: "wealth", badge: "Tài lộc", icon: "sparkle" },
                { key: "relationship", badge: "Quan hệ", icon: "info" },
                { key: "health", badge: "Sức khỏe", icon: "warn" },
            ];

            aspectsEl.innerHTML = order
                .map(({ key, badge, icon }) => {
                    const item = star.aspects[key];
                    if (!item) return "";
                    return `
                        <article class="ptd-aspect-card">
                            <div class="ptd-aspect-card__head">
                                <span class="ptd-aspect-card__tag">${sym(icon)}<span>${badge}</span></span>
                                <h4>${escapeHtml(item.title)}</h4>
                            </div>
                            <p class="ptd-aspect-card__summary">${escapeHtml(item.summary)}</p>
                            <div class="ptd-aspect-card__tip">
                                <strong>Gợi ý:</strong> ${escapeHtml(item.tip)}
                            </div>
                        </article>
                    `;
                })
                .join("");
        }
    };

    const renderDecorBento = (star) => {
        const decorEl = document.getElementById("ptd-decor-grid");
        if (!decorEl || (!star.spaces && !star.decor)) return;

        const renderChips = (arr, mod = "") =>
            (arr || []).map((txt) => `<span class="ptd-decor-chip ${mod}">${escapeHtml(txt)}</span>`).join("");

        decorEl.innerHTML = `
            <article class="ptd-decor-card">
                <h4>${sym("sparkle")}<span>Không gian phù hợp</span></h4>
                <div class="ptd-decor-chips">${renderChips(star.spaces?.best, "ptd-decor-chip--good")}</div>
                <small class="ptd-decor-sub">Nên hạn chế: ${escapeHtml((star.spaces?.avoid || []).join(" • "))}</small>
            </article>

            <article class="ptd-decor-card">
                <h4>${sym("info")}<span>Bảng màu &amp; Chất liệu</span></h4>
                <div class="ptd-decor-chips">${renderChips(star.decor?.colors)}</div>
                <small class="ptd-decor-sub">Chất liệu hợp: ${escapeHtml((star.decor?.materials || []).join(" • "))}</small>
            </article>

            <article class="ptd-decor-card">
                <h4>${sym("sparkle")}<span>Gợi ý bài trí</span></h4>
                <ul class="ptd-decor-list">
                    ${(star.decor?.recommended || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
                </ul>
            </article>

            <article class="ptd-decor-card ptd-decor-card--avoid">
                <h4>${sym("warn")}<span>Nên tránh tại phương vị này</span></h4>
                <ul class="ptd-decor-list">
                    ${(star.decor?.avoid || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
                </ul>
            </article>
        `;
    };

    const renderGuides = (star, homePalace) => {
        const grid = document.getElementById("ptd-guides-grid");
        if (!grid) return;

        const elGuide = ELEMENT_COLORS_GUIDE[star.element] || ELEMENT_COLORS_GUIDE.earth;
        const isGood = star.nature === "good";

        grid.innerHTML = `
            <article class="ptd-guide-card ptd-guide-card--activate">
                <span class="ptd-guide-card__badge">
                    ${sym("sparkle")}
                    <span>${isGood ? "Kích hoạt & Đón cát khí" : "Ứng dụng hợp cách"}</span>
                </span>
                <h3>${isGood ? `Tối ưu sinh khí của ${escapeHtml(star.name)}` : `Khi nào nên dùng phương vị ${escapeHtml(star.name)}?`}</h3>
                <p>${escapeHtml(star.activate)}</p>
                <div class="ptd-guide-card__meta">
                    <span><strong>Màu sắc &amp; chất liệu tương trợ:</strong> ${escapeHtml(elGuide.support)}</span>
                    <span><strong>Không gian cung gốc (${escapeHtml(homePalace.name)}):</strong> ${escapeHtml(homePalace.rooms)}</span>
                </div>
            </article>

            <article class="ptd-guide-card ptd-guide-card--remedy">
                <span class="ptd-guide-card__badge">
                    ${sym("warn")}
                    <span>Lưu ý &amp; Hóa giải Ngũ Hành</span>
                </span>
                <h3>Tránh kích động &amp; cân bằng năng lượng</h3>
                <p>${escapeHtml(star.remedy)}</p>
                <div class="ptd-guide-card__meta">
                    <span><strong>Điểm cần tránh:</strong> ${escapeHtml(elGuide.avoid)}</span>
                    <span><strong>Nguyên tắc Vận 9:</strong> Ưu tiên giữ gọn gàng, sạch thoáng và cân bằng bằng Ngũ Hành tương sinh thay vì bày biện nặng nề.</span>
                </div>
            </article>
        `;
    };

    // ==================== 4. RENDER BẢNG TRA 9 CẶP TỔ HỢP NHỊ TINH ====================
    const renderCombinations = (star) => {
        const grid = document.getElementById("ptd-combos-grid");
        if (!grid || !ptData?.combinations81) return;

        setText(
            "ptd-combos-heading",
            activeComboRole === "host"
                ? `9 Cặp Nhị Tinh Khi ${star.name} (${star.num}) Là Chủ (Niên / Sơn)`
                : `9 Cặp Nhị Tinh Khi ${star.name} (${star.num}) Là Khách (Nguyệt / Hướng)`,
        );

        const items = [];
        for (let otherNum = 1; otherNum <= 9; otherNum++) {
            const first = activeComboRole === "host" ? star.num : otherNum;
            const second = activeComboRole === "host" ? otherNum : star.num;
            const combo = ptData.combinations81[`${first}-${second}`];
            if (!combo) continue;

            if (activeComboFilter !== "all" && combo.rating !== activeComboFilter) continue;
            items.push({
                first,
                second,
                otherStar: getStarByNum(otherNum),
                combo,
            });
        }

        if (!items.length) {
            grid.innerHTML = `<div class="ptd-empty">Không có tổ hợp nào thuộc nhóm lọc này trong vai trò đang chọn.</div>`;
            return;
        }

        grid.innerHTML = items
            .map(({ first, second, otherStar, combo }) => {
                const ratingLabel = RATING_LABELS[combo.rating] || "Trung tính";
                const partnerLinkHtml =
                    otherStar.num !== star.num
                        ? `
                            <a
                                href="./phitinh-detail.html?star=${otherStar.num}"
                                class="ptd-combo-card__partner-link"
                                data-switch-star="${otherStar.num}"
                            >
                                <span>Xem sao ${escapeHtml(otherStar.name)} (${otherStar.num})</span>
                                ${sym("arrow-right")}
                            </a>
                        `
                        : `<span class="pt-pill">Đồng khí trùng phùng (${star.num}-${star.num})</span>`;

                return `
                    <article class="ptd-combo-card ptd-combo-card--${combo.rating}">
                        <div class="ptd-combo-card__top">
                            <span class="ptd-combo-card__pair">
                                <span class="pt-ico pt-ico--star-${first}" aria-hidden="true"></span>
                                <span>${first} – ${second}</span>
                                <span class="pt-ico pt-ico--star-${second}" aria-hidden="true"></span>
                            </span>
                            <span class="ptd-combo-card__rating ptd-combo-card__rating--${combo.rating}">
                                ${escapeHtml(ratingLabel)}
                            </span>
                        </div>

                        <div>
                            <h3 class="ptd-combo-card__title">${escapeHtml(combo.title)}</h3>
                            <p class="ptd-combo-card__summary">${escapeHtml(combo.summary)}</p>
                        </div>

                        <div class="ptd-combo-card__advice">
                            <strong>Gợi ý ứng dụng:</strong> ${escapeHtml(combo.advice)}
                        </div>

                        <div class="ptd-combo-card__foot">${partnerLinkHtml}</div>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== 5. RENDER TOÀN TRANG CHO NGÔI SAO ĐANG CHỌN ====================
    const renderStarDetail = (starNum, { pushUrl = false, scrollTop = false } = {}) => {
        currentStarNum = normStar(starNum);
        const star = getStarByNum(currentStarNum);
        if (!star) return;

        const homePalace = getPalaceByLuoshu(star.num);
        const elCls = ELEMENT_CLASS_MAP[star.element] || "";

        updateSeoMeta(star);
        syncUrl(currentStarNum, { push: pushUrl });
        renderStarStrip();

        // Breadcrumb & Badges
        setText("ptd-breadcrumb-current", `${pad(star.num)}. ${star.fullName}`);
        setText("ptd-badge-text", `${pad(star.num)}/09 • Cửu Tinh`);
        setText("ptd-badge-hanzi", star.hanzi);

        const badgeIco = document.getElementById("ptd-badge-ico");
        if (badgeIco) badgeIco.className = `pt-ico pt-ico--star-${star.num}`;

        const natureEl = document.getElementById("ptd-badge-nature");
        if (natureEl) {
            natureEl.textContent = star.nature === "good" ? "Cát tinh Vận 9" : "Hung tinh • Cần giữ tĩnh";
            natureEl.className = `pt-pill ${star.nature === "good" ? "pt-pill--accent" : "pt-pill--warn"}`;
        }

        const cardImg = document.getElementById("ptd-card-img");
        if (cardImg) {
            cardImg.src = star.cardSvg;
            cardImg.alt = `Thẻ bài động ${star.fullName}`;
        }

        // Headline & Desc
        setText("ptd-star-title", `${pad(star.num)}. ${star.fullName}`);
        setText("ptd-star-desc", star.shortDesc);

        const kwEl = document.getElementById("ptd-star-keywords");
        if (kwEl) {
            kwEl.innerHTML = (star.keywords || [])
                .map((k) => `<span class="pt-pill pt-pill--accent">${escapeHtml(k)}</span>`)
                .join("");
        }

        // 4 Ô Thông Số
        const specsEl = document.getElementById("ptd-specs-grid");
        if (specsEl) {
            specsEl.innerHTML = `
                <div class="ptd-spec-tile">
                    <small>Ngũ Hành bản chất</small>
                    <strong class="${elCls}">Hành ${escapeHtml(star.elementVn)}</strong>
                    <span>Quẻ ${escapeHtml(star.trigram)} (${escapeHtml(homePalace.hanzi || "")})</span>
                </div>
                <div class="ptd-spec-tile">
                    <small>Trạng thái Vận 9 (2024–2043)</small>
                    <strong>${escapeHtml(star.period9Status)}</strong>
                    <span>${star.nature === "good" ? "Ưu tiên đón khí" : "Ưu tiên giữ tĩnh"}</span>
                </div>
                <div class="ptd-spec-tile">
                    <small>Chủ quản trọng tâm</small>
                    <strong>${escapeHtml(star.domain)}</strong>
                    <span>Cung gốc: ${escapeHtml(homePalace.name)} (${homePalace.luoshu})</span>
                </div>
                <div class="ptd-spec-tile">
                    <small>Hán tự &amp; Định danh</small>
                    <strong>${escapeHtml(star.hanzi)}</strong>
                    <span>Số Lạc Thư: ${star.num}</span>
                </div>
            `;
        }

        renderLivePositions(star);
        renderDeepAnalysis(star);
        renderGuides(star, homePalace);
        renderDecorBento(star);
        renderCombinations(star);

        // Sao trước / Sao sau
        const prevStar = getStarByNum(currentStarNum - 1);
        const nextStar = getStarByNum(currentStarNum + 1);
        const prevLink = document.getElementById("ptd-prev-link");
        const nextLink = document.getElementById("ptd-next-link");

        if (prevLink && prevStar) {
            prevLink.href = `./phitinh-detail.html?star=${prevStar.num}`;
            prevLink.dataset.switchStar = String(prevStar.num);
            setText("ptd-prev-name", `${pad(prevStar.num)}. ${prevStar.fullName}`);
        }
        if (nextLink && nextStar) {
            nextLink.href = `./phitinh-detail.html?star=${nextStar.num}`;
            nextLink.dataset.switchStar = String(nextStar.num);
            setText("ptd-next-name", `${pad(nextStar.num)}. ${nextStar.fullName}`);
        }

        if (scrollTop) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    // ==================== 6. LIGHTBOX PHÓNG TO LÁ BÀI ====================
    const openLightbox = () => {
        const star = getStarByNum(currentStarNum);
        const modal = document.getElementById("ptd-lightbox-modal");
        const frame = document.getElementById("ptd-lightbox-frame");
        if (!star || !modal || !frame) return;

        lastFocused = document.activeElement;
        setText("ptd-lightbox-badge", `${pad(star.num)}/09 • ${star.hanzi} • Hành ${star.elementVn}`);
        setText("ptd-lightbox-title", star.fullName);

        frame.innerHTML = `<img src="${escapeHtml(star.cardSvg)}" alt="Thẻ bài động ${escapeHtml(star.fullName)}" decoding="async" />`;

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "ptd-lightbox-modal" } }));
        modal.hidden = false;
        document.documentElement.classList.add("is-pt-modal-open");
        document.body.classList.add("is-pt-modal-open");
        modal.querySelector(".pt-modal__close")?.focus();
    };

    const closeLightbox = ({ restoreFocus = true } = {}) => {
        const modal = document.getElementById("ptd-lightbox-modal");
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.documentElement.classList.remove("is-pt-modal-open");
        document.body.classList.remove("is-pt-modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    // ==================== 7. GẮN SỰ KIỆN & KHỞI TẠO ====================
    const bindEvents = () => {
        // Chuyển mượt giữa 9 sao ngay trên trang (vẫn giữ href chuẩn SEO cho bot & mở tab mới)
        document.addEventListener("click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest("[data-switch-star]");
            if (link) {
                e.preventDefault();
                renderStarDetail(link.dataset.switchStar, { pushUrl: true, scrollTop: true });
                return;
            }

            if (e.target.closest("[data-ptd-close-lightbox]")) {
                closeLightbox();
            }
        });

        // Đổi vai trò Chủ / Khách trong bảng 9 tổ hợp
        document.querySelectorAll("[data-combo-role]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeComboRole = btn.dataset.comboRole;
                document.querySelectorAll("[data-combo-role]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("ptd-role-seg"), btn, { animate: true });
                renderCombinations(getStarByNum(currentStarNum));
            });
        });

        // Lọc theo tính chất Cát / Trung tính / Cần hóa giải
        document.querySelectorAll("[data-combo-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeComboFilter = btn.dataset.comboFilter;
                document.querySelectorAll("[data-combo-filter]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("ptd-rating-filters"), btn, { animate: true });
                renderCombinations(getStarByNum(currentStarNum));
            });
        });

        document.getElementById("ptd-open-lightbox-btn")?.addEventListener("click", openLightbox);

        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("ptd-lightbox-modal");
            if (!modal || modal.hidden) return;
            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                const step = e.key === "ArrowLeft" ? -1 : 1;
                renderStarDetail(currentStarNum + step, { pushUrl: true, scrollTop: false });
                const star = getStarByNum(currentStarNum);
                const frame = document.getElementById("ptd-lightbox-frame");
                if (star && frame) {
                    setText("ptd-lightbox-badge", `${pad(star.num)}/09 • ${star.hanzi} • Hành ${star.elementVn}`);
                    setText("ptd-lightbox-title", star.fullName);
                    frame.innerHTML = `<img src="${escapeHtml(star.cardSvg)}" alt="Thẻ bài động ${escapeHtml(star.fullName)}" decoding="async" />`;
                }
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "ptd-lightbox-modal") closeLightbox({ restoreFocus: false });
        });

        window.addEventListener("popstate", () => {
            renderStarDetail(readStarFromUrl(), { pushUrl: false, scrollTop: true });
        });
    };

    const boot = async () => {
        if (!document.getElementById("ptd-article-root")) return;

        try {
            const res = await fetch(DATA_URL, { cache: "no-cache" });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            ptData = await res.json();
        } catch (err) {
            console.error("[PhiTinhDetail] Không tải được api/phitinh-data.json:", err);
            setText("ptd-star-title", "Không tải được dữ liệu Cửu Tinh");
            return;
        }

        bindEvents();
        renderStarDetail(readStarFromUrl(), { pushUrl: false, scrollTop: false });
        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("ptd-role-seg"), null, { animate: false });
            window.BentoUI?.syncPill(document.getElementById("ptd-rating-filters"), null, { animate: false });
        });
    };

    document.addEventListener("DOMContentLoaded", boot);
})();
