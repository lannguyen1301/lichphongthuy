// assets/js/numerology-detail.js
// Đồng bộ schema ./api/numerology-cards.json — tái sử dụng window.AppUtils
(() => {
    const {
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        bindShareButton,
        createLightbox,
    } = window.AppUtils;

    const CARD_IMG_EXT = "webp";
    const FALLBACK_IMG_EXT = "png";

    // Bật true và điền thư mục ảnh Style 2 khi bộ thẻ thứ 2 sẵn sàng
    const ENABLE_STYLE_SWITCH = false;
    const STYLE_STORAGE_KEY = "lpt_numerology_card_style";
    const STYLE_DIRS = {
        style1: "./assets/images/numerology",
        style2: "./assets/images/numerology-celestial",
    };

    const GROUP_META = {
        life_path: {
            label: "Đường Đời",
            sub: "9 Con số nền tảng (1 – 9)",
        },
        master: {
            label: "Số Bậc Thầy",
            sub: "Tần số khuếch đại (11, 22, 33, 44, 55)",
        },
        karmic_debt: {
            label: "Nợ Nghiệp",
            sub: "Bài học tôi luyện (13, 14, 16, 19)",
        },
        compound: {
            label: "Số Hợp",
            sub: "Biến thể năng lượng đa tầng",
        },
    };

    const ELEMENT_META = {
        fire: {
            label: "Nguyên tố Lửa",
            domain: "Ý chí, đam mê & khai phá",
            icon: "./assets/icons/fire.svg",
            filtered: false,
        },
        water: {
            label: "Nguyên tố Nước",
            domain: "Trực giác, thấu cảm & chiều sâu",
            icon: "./assets/icons/water.svg",
            filtered: false,
        },
        air: {
            label: "Nguyên tố Khí",
            domain: "Sáng tạo, ngôn từ & linh hoạt",
            icon: "./assets/icons/sparkle.svg",
            filtered: true,
        },
        earth: {
            label: "Nguyên tố Đất",
            domain: "Kỷ luật, nền tảng & thịnh vượng",
            icon: "./assets/icons/earth.svg",
            filtered: false,
        },
        metal: {
            label: "Nguyên tố Kim",
            domain: "Tầm nhìn, tinh túy & bền vững",
            icon: "./assets/icons/metal.svg",
            filtered: false,
        },
    };

    let numerologyCards = [];
    let activeCard = null;
    let activeFilter = "all";
    let activeStyle = ENABLE_STYLE_SWITCH ? localStorage.getItem(STYLE_STORAGE_KEY) || "style1" : "style1";

    const getCardImgUrl = (card, ext = CARD_IMG_EXT, styleKey = activeStyle) => {
        if (styleKey === "style2" && ENABLE_STYLE_SWITCH) {
            return `${STYLE_DIRS.style2}/${card.slug}.${ext}`;
        }
        if (card.artwork?.image_base) {
            return resolveAssetUrl(card.artwork.image_base, ext);
        }
        return `${STYLE_DIRS.style1}/${card.slug}.${ext}`;
    };

    const getDetailHref = (card) => `./numerology-detail.html?slug=${encodeURIComponent(card.slug)}&num=${card.number}`;

    const renderRelatedCards = (card) => {
        const gridEl = document.getElementById("nmd-related-grid");
        if (!gridEl) return;

        const sameRoot = numerologyCards.filter((c) => Number(c.root_number) === Number(card.root_number));
        const others = sameRoot.filter((c) => c.id !== card.id);
        if (!others.length) {
            gridEl.innerHTML = "";
            return;
        }

        // Ưu tiên giữ lá gốc (1-9) nếu đang xem số hợp, sau đó lấy các số gần nhất
        const curIdx = sameRoot.findIndex((c) => c.id === card.id);
        const picked = [];
        const seen = new Set([card.id]);

        const rootCard = sameRoot.find((c) => c.number === card.root_number);
        if (rootCard && !seen.has(rootCard.id)) {
            seen.add(rootCard.id);
            picked.push(rootCard);
        }

        const offsets = [1, -1, 2, -2, 3, -3];
        offsets.forEach((step) => {
            if (picked.length >= 4) return;
            const candidate = sameRoot[(curIdx + step + sameRoot.length) % sameRoot.length];
            if (candidate && !seen.has(candidate.id)) {
                seen.add(candidate.id);
                picked.push(candidate);
            }
        });

        setText("nmd-related-heading", `Các Lá Bài Cùng Tần Số Gốc ${card.root_number}`);
        setText(
            "nmd-related-sub",
            `Những sắc thái khác nhau cùng rút gọn về năng lượng gốc Số ${card.root_number} (${card.letters.join(" • ")})`,
        );

        gridEl.innerHTML = picked
            .slice(0, 4)
            .map((target) => {
                const primaryUrl = getCardImgUrl(target, CARD_IMG_EXT);
                const fallbackUrl = getCardImgUrl(target, FALLBACK_IMG_EXT, "style1");
                const numStr = pad(target.number);
                const groupLabel = target.group?.label || GROUP_META[target.group?.code]?.label || "";

                return `
                    <a
                        href="${getDetailHref(target)}"
                        class="num-rel-card"
                        title="Số ${numStr} • ${escapeHtml(target.title)} (${escapeHtml(target.archetype)})"
                    >
                        <div class="num-rel-card__thumb">
                            <img
                                src="${primaryUrl}"
                                alt="${escapeHtml(target.artwork?.alt || `Lá bài ${target.title}`)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                class="num-rel-card__img"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
                            />
                            <span class="num-rel-card__badge">#${numStr} • ${escapeHtml(target.label)}</span>
                        </div>
                        <div class="num-rel-card__body">
                            <strong class="num-rel-card__title">${escapeHtml(target.title)}</strong>
                            <span class="num-rel-card__sub">${escapeHtml(groupLabel)} • ${escapeHtml(target.archetype)}</span>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("nmd-sidebar-list");
        const countEl = document.getElementById("nmd-sidebar-count");
        const searchVal = (document.getElementById("nmd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = numerologyCards.filter((c) => {
            const groupCode = c.group?.code || "compound";
            if (activeFilter !== "all" && groupCode !== activeFilter) return false;
            if (searchVal) {
                const haystack = [
                    pad(c.number),
                    String(c.number),
                    c.label,
                    c.title,
                    c.archetype,
                    c.planet,
                    c.group?.label || "",
                    (c.letters || []).join(" "),
                    (c.keywords || []).join(" "),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} lá`;

        listEl.innerHTML = filtered
            .map((c) => {
                const isCurrent = activeCard && c.id === activeCard.id;
                const numStr = pad(c.number);
                const groupCode = c.group?.code || "compound";
                const groupLabel = c.group?.label || GROUP_META[groupCode]?.label || "";

                return `
                    <a
                        href="${getDetailHref(c)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-group-code="${groupCode}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Số ${numStr}: ${escapeHtml(c.title)} (${escapeHtml(c.archetype)})"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>${escapeHtml(c.label)}</small>
                            <strong>${numStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${escapeHtml(c.title)}</strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(groupLabel)} • ${escapeHtml(c.archetype)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        scrollActiveIntoView(listEl);
    };

    const renderActiveCard = (card) => {
        if (!card) return;
        activeCard = card;

        const numStr = pad(card.number);
        const groupCode = card.group?.code || "compound";
        const groupMeta = GROUP_META[groupCode] || GROUP_META.compound;
        const groupLabel = card.group?.label || groupMeta.label;
        const elemMeta = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const lettersText = Array.isArray(card.letters) ? card.letters.join(" • ") : "";

        document.title = `Số ${numStr}: ${card.title} (${card.archetype}) - Thần Số Học | Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.content = `Luận giải Thần Số Học Số ${numStr} ${card.title} (${groupLabel} • ${card.archetype}): ${card.description}`;
        }

        // Prev / Next
        const idx = numerologyCards.findIndex((c) => c.id === card.id);
        const prevCard = numerologyCards[(idx - 1 + numerologyCards.length) % numerologyCards.length];
        const nextCard = numerologyCards[(idx + 1) % numerologyCards.length];

        if (prevCard) {
            const prevBtn = document.getElementById("nmd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevCard);
                prevBtn.title = `Số trước: #${pad(prevCard.number)} ${prevCard.title}`;
            }
        }
        if (nextCard) {
            const nextBtn = document.getElementById("nmd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextCard);
                nextBtn.title = `Số tiếp: #${pad(nextCard.number)} ${nextCard.title}`;
            }
        }

        // Badges Top Bar
        const groupBadge = document.getElementById("nmd-group-badge");
        if (groupBadge) {
            groupBadge.textContent = groupLabel;
            groupBadge.dataset.groupCode = groupCode;
        }
        setText("nmd-id-badge", `Số #${numStr} / ${numerologyCards.length}`);

        // Hero Card Shell & Poster Image
        const cardShell = document.getElementById("nmd-card-shell");
        if (cardShell) {
            cardShell.dataset.groupCode = groupCode;
            cardShell.dataset.element = card.element || "fire";
        }

        const primarySrc = getCardImgUrl(card, CARD_IMG_EXT);
        const fallbackSrc = getCardImgUrl(card, FALLBACK_IMG_EXT, "style1");
        const caption = card.artwork?.focal_object
            ? `Số ${numStr} • ${card.title} (${card.archetype}) — ${card.artwork.focal_object}`
            : `Số ${numStr} • ${card.title} (${card.archetype})`;

        const heroImg = document.getElementById("nmd-hero-img");
        if (heroImg) {
            delete heroImg.dataset.fb;
            heroImg.onerror = () => {
                if (heroImg.dataset.fb) return;
                heroImg.dataset.fb = "1";
                heroImg.src = fallbackSrc;
            };
            heroImg.src = primarySrc;
            heroImg.alt = card.artwork?.alt || `Lá bài Thần Số Học Số ${numStr} - ${card.title}`;
        }

        const posterEl = document.getElementById("nmd-poster-figure");
        if (posterEl) {
            posterEl.dataset.caption = caption;
            posterEl.setAttribute("aria-label", `Phóng to ${caption}`);
            posterEl.title = `Bấm hoặc nhấn Enter để phóng to — ${caption}`;
        }

        const keywordsMeta = document.getElementById("nmd-schema-keywords");
        if (keywordsMeta) {
            keywordsMeta.content = [...(card.keywords || []), card.title, card.archetype, "Thần Số Học"].join(", ");
        }

        // Cột phải Hero
        setText("nmd-group-eyebrow", `${groupLabel} • ${card.archetype}`);
        setText("nmd-main-title", `Số ${numStr} • ${card.title}`);
        setText("nmd-subtitle", `La Mã ${card.label} • Số gốc ${card.root_number} • Hành tinh ${card.planet}`);

        const metaGroupPill = document.getElementById("nmd-meta-group-pill");
        if (metaGroupPill) {
            metaGroupPill.textContent = `✦ ${groupLabel}`;
            metaGroupPill.dataset.groupCode = groupCode;
        }
        setText("nmd-meta-letters-pill", `Chữ cái: ${lettersText}`);

        const kwListEl = document.getElementById("nmd-keywords-list");
        if (kwListEl) {
            kwListEl.innerHTML = (card.keywords || [])
                .map((kw) => `<li class="numerology-hero-meta__keyword">${escapeHtml(kw)}</li>`)
                .join("");
        }

        const coupletBox = document.getElementById("nmd-couplet-box");
        if (coupletBox) {
            if (card.couplet?.opening || card.couplet?.closing) {
                setText("nmd-couplet-opening", card.couplet.opening || "");
                setText("nmd-couplet-closing", card.couplet.closing || "");
                coupletBox.hidden = false;
            } else {
                coupletBox.hidden = true;
            }
        }

        setText("nmd-hero-desc", card.description);
        setText("nmd-hero-archetype", `— Nguyên mẫu: ${card.archetype} • ${card.planet}`);

        // 4 Thẻ thông số
        setText("nmd-stat-group", groupLabel);
        setText("nmd-stat-group-sub", groupMeta.sub);

        setText("nmd-stat-root", `Số gốc ${card.root_number} • ${card.label}`);
        setText("nmd-stat-letters", `Chữ cái: ${lettersText}`);

        setText("nmd-stat-planet", card.planet);
        setText("nmd-stat-archetype", card.archetype);

        const elemIconEl = document.getElementById("nmd-stat-elem-icon");
        if (elemIconEl) {
            elemIconEl.src = elemMeta.icon;
            elemIconEl.classList.toggle("is-filtered", Boolean(elemMeta.filtered));
        }
        setText("nmd-stat-element", elemMeta.label);
        setText("nmd-stat-domain", elemMeta.domain);

        // Luận giải Bento 2 trên – 1 dưới
        setText("nmd-article-tag", `${groupLabel} • Số gốc ${card.root_number}`);
        setText("nmd-body-desc", card.description);
        setText(
            "nmd-body-symbol",
            `Hình tượng trung tâm trên thẻ bài là ${card.artwork?.focal_object || card.title}, cộng hưởng cùng hành tinh ${card.planet} và ${elemMeta.label}. Trong bảng quy đổi chữ cái Pythagoras, tần số gốc ${card.root_number} tương ứng với nhóm chữ cái ${lettersText}.`,
        );
        setText("nmd-body-lesson", card.lesson);

        renderRelatedCards(card);
        renderSidebarList();
    };

    const initNumerologyDetailPage = async () => {
        const lightbox = createLightbox();

        const rawList = await fetch("./api/numerology-cards.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        numerologyCards = Array.isArray(rawList) ? rawList : [];
        if (!numerologyCards.length) return;

        // Kích hoạt công tắc đổi 2 Style nếu đã bật cờ
        const styleSwitchEl = document.getElementById("nmd-style-switch");
        if (styleSwitchEl && ENABLE_STYLE_SWITCH) {
            styleSwitchEl.hidden = false;
            const syncStyleBtns = () => {
                styleSwitchEl.querySelectorAll("[data-set-num-style]").forEach((btn) => {
                    const isMatch = btn.dataset.setNumStyle === activeStyle;
                    btn.classList.toggle("is-active", isMatch);
                    btn.setAttribute("aria-pressed", String(isMatch));
                });
            };
            syncStyleBtns();

            styleSwitchEl.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-set-num-style]");
                if (!btn) return;
                activeStyle = btn.dataset.setNumStyle || "style1";
                localStorage.setItem(STYLE_STORAGE_KEY, activeStyle);
                syncStyleBtns();
                if (activeCard) renderActiveCard(activeCard);
            });
        }

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const numParam = Number(params.get("num") || params.get("id")) || 0;

        const targetCard =
            (numParam && numerologyCards.find((c) => Number(c.number) === numParam || Number(c.id) === numParam)) ||
            numerologyCards.find((c) => c.slug === slugParam) ||
            numerologyCards[0];

        renderActiveCard(targetCard);

        // Lightbox phóng to thẻ bài
        const posterEl = document.getElementById("nmd-poster-figure");
        const openPosterLightbox = () => {
            const heroImg = document.getElementById("nmd-hero-img");
            const imgSrc = heroImg?.currentSrc || heroImg?.src;
            lightbox.open(imgSrc, posterEl?.dataset.caption || "", {
                defaultAlt: "Thẻ bài Thần Số Học",
            });
        };

        posterEl?.addEventListener("click", openPosterLightbox);
        bindActivateKey(posterEl, openPosterLightbox);

        // Tìm kiếm & lọc 60 lá trên Sidebar
        document.getElementById("nmd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#nmd-sidebar-filters [data-nmd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.nmdFilter || "all";
                document.querySelectorAll("#nmd-sidebar-filters [data-nmd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        bindShareButton("nmd-share-btn", "nmd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initNumerologyDetailPage);
})();
