```js
// assets/js/tarot-detail.js
// Đồng bộ 100% schema mới ./api/tarot.json (arcana, suit, element, label, name{en,vi}, upright/reversed)
(() => {
    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = "webp"; // Tự động fallback sang .png nếu chưa chuyển sang WebP
    const TAROT_FALLBACK_EXT = "png";

    const SUIT_META = {
        major: {
            short: "Ẩn Chính",
            vi: "Bộ Ẩn Chính (22 lá)",
            en: "Major Arcana",
            eyebrow: "Bộ Ẩn Chính • Major Arcana",
            guideTitle: "3. Đặc Tính Bộ Ẩn Chính (Major Arcana)",
            guideDesc:
                "22 lá Bộ Ẩn Chính phản ánh những bài học tinh thần cốt lõi, bước ngoặt lớn và quy luật nhân quả dài hạn trong hành trình trưởng thành. Khi một lá Ẩn Chính xuất hiện, thông điệp thường mang tầm ảnh hưởng sâu rộng hơn những sự vụ ngắn hạn thường ngày.",
        },
        wands: {
            short: "Bộ Gậy",
            vi: "Bộ Gậy (14 lá)",
            en: "Suit of Wands",
            eyebrow: "Bộ Gậy (Hành Lửa) • Wands",
            guideTitle: "3. Đặc Tính Bộ Gậy (Wands • Nguyên Tố Lửa)",
            guideDesc:
                "Bộ Gậy gắn liền với nguyên tố Lửa — đại diện cho nhiệt huyết, cảm hứng sáng tạo, khát vọng chinh phục và tốc độ hành động. Năng lượng của Bộ Gậy thúc đẩy bạn chủ động khởi xướng dự án, thể hiện bản lĩnh cá nhân và giữ ngọn lửa đam mê bền bỉ.",
        },
        swords: {
            short: "Bộ Kiếm",
            vi: "Bộ Kiếm (14 lá)",
            en: "Suit of Swords",
            eyebrow: "Bộ Kiếm (Hành Khí) • Swords",
            guideTitle: "3. Đặc Tính Bộ Kiếm (Swords • Nguyên Tố Khí)",
            guideDesc:
                "Bộ Kiếm thuộc nguyên tố Khí — biểu trưng cho trí tuệ sắc bén, tư duy phân tích, giao tiếp minh bạch và những quyết định lý trí. Các lá Kiếm thường mời gọi bạn nhìn thẳng vào sự thật, tháo gỡ khúc mắc bằng sự khách quan và ranh giới rõ ràng.",
        },
        cups: {
            short: "Bộ Cốc",
            vi: "Bộ Cốc (14 lá)",
            en: "Suit of Cups",
            eyebrow: "Bộ Cốc (Hành Nước) • Cups",
            guideTitle: "3. Đặc Tính Bộ Cốc (Cups • Nguyên Tố Nước)",
            guideDesc:
                "Bộ Cốc mang năng lượng nguyên tố Nước — đại diện cho thế giới cảm xúc, trực giác, lòng trắc ẩn, tình thân và cảm hứng nghệ thuật. Những lá bài Bộ Cốc nhắc bạn lắng nghe trái tim, nuôi dưỡng kết nối chân thành và giữ sự hài hòa nội tâm.",
        },
        pentacles: {
            short: "Bộ Tiền",
            vi: "Bộ Tiền (14 lá)",
            en: "Suit of Pentacles",
            eyebrow: "Bộ Tiền (Hành Đất) • Pentacles",
            guideTitle: "3. Đặc Tính Bộ Tiền (Pentacles • Nguyên Tố Đất)",
            guideDesc:
                "Bộ Tiền gắn với nguyên tố Đất — biểu tượng của tài chính, sự nghiệp thực chiến, sức khỏe thể chất và những thành quả bền vững. Năng lượng Bộ Tiền đề cao sự kiên trì, tính kỷ luật và khả năng biến ý tưởng thành giá trị hữu hình dài lâu.",
        },
    };

    const ELEMENT_META = {
        fire: {
            label: "Nguyên tố Lửa",
            domain: "Ý chí, sáng tạo & hành động",
            icon: "./assets/icons/fire.svg",
        },
        water: {
            label: "Nguyên tố Nước",
            domain: "Cảm xúc, trực giác & kết nối",
            icon: "./assets/icons/water.svg",
        },
        air: {
            label: "Nguyên tố Khí",
            domain: "Trí tuệ, giao tiếp & chân lý",
            icon: "./assets/icons/sparkle.svg",
        },
        earth: {
            label: "Nguyên tố Đất",
            domain: "Tài chính, thực tiễn & nền tảng",
            icon: "./assets/icons/earth.svg",
        },
    };

    const pad = (n) => String(n).padStart(2, "0");

    let tarotCards = [];
    let activeCard = null;
    let isUpright = true;
    let activeFilter = "all";
    let lastFocusedBeforeLightbox = null;

    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text ?? "";
    };

    const escapeHtml = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const normalizeCard = (raw) => {
        const id = Number(raw.id ?? 0);
        const arcana = raw.arcana || (raw.suit && raw.suit !== "major" ? "minor" : "major");
        const groupKey = raw.suit || (arcana === "major" ? "major" : "wands");
        const element =
            raw.element ||
            (groupKey === "wands" ? "fire" : groupKey === "cups" ? "water" : groupKey === "swords" ? "air" : "earth");

        const viName = typeof raw.name === "object" ? raw.name?.vi || raw.name?.en || "" : raw.vn || raw.name || "";
        const enName = typeof raw.name === "object" ? raw.name?.en || "" : raw.en || "";
        const label = raw.label || raw.roman || String(raw.number ?? id);

        const up = raw.upright || {};
        const rev = raw.reversed || {};

        const upKeywords = Array.isArray(up.keywords)
            ? up.keywords
            : typeof raw.keywords_upright === "string"
              ? raw.keywords_upright
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
              : [];

        const revKeywords = Array.isArray(rev.keywords)
            ? rev.keywords
            : typeof raw.keywords_reversed === "string"
              ? raw.keywords_reversed
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
              : [];

        return {
            id,
            idStr: pad(id),
            arcana,
            groupKey,
            element,
            number: raw.number ?? id,
            rank: raw.rank || "",
            label,
            slug: raw.slug || `${pad(id)}-card`,
            vi: viName,
            en: enName,
            upright: {
                keywords: upKeywords,
                summary: up.summary || raw.keywords_upright || upKeywords.join(", "),
                message: up.message || raw.msg_upright || "",
                career: up.aspects?.career || raw.career || "",
            },
            reversed: {
                keywords: revKeywords,
                summary: rev.summary || raw.keywords_reversed || revKeywords.join(", "),
                message: rev.message || raw.msg_reversed || "",
                career: rev.aspects?.career || raw.career || "",
            },
        };
    };

    const getCardImgUrl = (card, ext = TAROT_IMG_EXT) => `${TAROT_IMG_DIR}/${card.groupKey}/${card.slug}.${ext}`;

    const getDetailHref = (card, upright = true) =>
        `./tarot-detail.html?slug=${encodeURIComponent(card.slug)}&orientation=${upright ? "upright" : "reversed"}`;

    const formatDisplayTitle = (card) => {
        const prefix = card.arcana === "major" && card.label ? `${card.label}. ` : "";
        return `${prefix}${card.vi}`;
    };

    const openLightbox = (imgSrc, captionText, reversed = false) => {
        const lightbox = document.getElementById("detail-lightbox");
        const imgEl = document.getElementById("detail-lightbox-img");
        const capEl = document.getElementById("detail-lightbox-caption");
        if (!lightbox || !imgEl || !imgSrc) return;

        lastFocusedBeforeLightbox = document.activeElement;
        imgEl.src = imgSrc;
        imgEl.alt = captionText || "Lá bài Tarot";
        imgEl.classList.toggle("is-reversed", reversed);
        if (capEl) capEl.textContent = captionText || "";

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("detail-lightbox-close")?.focus();
    };

    const closeLightbox = () => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
            lastFocusedBeforeLightbox.focus();
            lastFocusedBeforeLightbox = null;
        }
    };

    const syncUrlOrientation = () => {
        if (!activeCard || !window.history?.replaceState) return;
        const url = new URL(window.location.href);
        url.searchParams.set("slug", activeCard.slug);
        url.searchParams.set("orientation", isUpright ? "upright" : "reversed");
        window.history.replaceState(null, "", url.toString());
    };

    const renderOrientationUI = () => {
        if (!activeCard) return;

        const orientationKey = isUpright ? "upright" : "reversed";
        const activeBranch = isUpright ? activeCard.upright : activeCard.reversed;
        const displayTitle = formatDisplayTitle(activeCard);
        const orientLabel = isUpright ? "Chiều Xuôi (Upright)" : "Chiều Ngược (Reversed)";

        const cardShell = document.getElementById("trd-card-shell");
        const posterEl = document.getElementById("trd-poster-figure");
        const orientBadge = document.getElementById("trd-orient-badge");
        const kwListEl = document.getElementById("trd-keywords-list");

        if (cardShell) cardShell.dataset.orientation = orientationKey;
        if (posterEl) {
            posterEl.dataset.orientation = orientationKey;
            posterEl.dataset.caption = `${displayTitle} (${activeCard.en}) — ${orientLabel}`;
            posterEl.setAttribute("aria-label", `Phóng to lá bài ${displayTitle} — ${orientLabel}`);
        }

        if (orientBadge) {
            orientBadge.dataset.orientation = orientationKey;
            orientBadge.textContent = isUpright
                ? "✦ Đang xem: Chiều Xuôi (Upright)"
                : "↺ Đang xem: Chiều Ngược (Reversed)";
        }

        if (kwListEl) {
            kwListEl.innerHTML = activeBranch.keywords
                .map((kw) => `<li class="tarot-hero-meta__keyword">${escapeHtml(kw)}</li>`)
                .join("");
        }

        setText("trd-hero-message", activeBranch.message);
        setText("trd-hero-summary", `— ${activeBranch.summary}`);
        setText("trd-stat-orient", isUpright ? "Chiều Xuôi" : "Chiều Ngược");

        document.querySelectorAll(".div-orient-switch__btn[data-set-orient]").forEach((btn) => {
            const isMatch = btn.dataset.setOrient === orientationKey;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", String(isMatch));
        });

        document.querySelectorAll("[data-compare-orient]").forEach((box) => {
            box.classList.toggle("is-active-orient", box.dataset.compareOrient === orientationKey);
        });
    };

    const renderRelatedCards = (card) => {
        const gridEl = document.getElementById("trd-related-grid");
        if (!gridEl) return;

        const sameSuit = tarotCards.filter((c) => c.groupKey === card.groupKey);
        const curIdx = sameSuit.findIndex((c) => c.id === card.id);
        if (curIdx === -1 || sameSuit.length <= 1) {
            gridEl.innerHTML = "";
            return;
        }

        const offsets = [-2, -1, 1, 2];
        const picked = [];
        const seen = new Set([card.id]);

        offsets.forEach((step) => {
            const candidate = sameSuit[(curIdx + step + sameSuit.length) % sameSuit.length];
            if (candidate && !seen.has(candidate.id)) {
                seen.add(candidate.id);
                picked.push(candidate);
            }
        });

        gridEl.innerHTML = picked
            .slice(0, 4)
            .map((target) => {
                const imgUrl = getCardImgUrl(target, TAROT_IMG_EXT);
                const fallbackUrl = getCardImgUrl(target, TAROT_FALLBACK_EXT);
                const title = formatDisplayTitle(target);
                return `
                    <a
                        href="${getDetailHref(target, true)}"
                        class="tarot-rel-card"
                        title="Xem chi tiết lá bài ${escapeHtml(title)} (${escapeHtml(target.en)})"
                    >
                        <div class="tarot-rel-card__thumb">
                            <img
                                src="${imgUrl}"
                                alt="Lá bài Tarot ${escapeHtml(title)} (${escapeHtml(target.en)})"
                                width="350"
                                height="600"
                                loading="lazy"
                                decoding="async"
                                class="tarot-rel-card__img"
                                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackUrl}';}"
                            />
                            <span class="tarot-rel-card__badge">#${target.idStr} • ${escapeHtml(target.label)}</span>
                        </div>
                        <div class="tarot-rel-card__body">
                            <strong class="tarot-rel-card__title">${escapeHtml(title)}</strong>
                            <span class="tarot-rel-card__sub">${escapeHtml(target.en)}</span>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("trd-sidebar-list");
        const countEl = document.getElementById("trd-sidebar-count");
        const searchVal = (document.getElementById("trd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = tarotCards.filter((c) => {
            if (activeFilter !== "all" && c.groupKey !== activeFilter) return false;
            if (searchVal) {
                const suitMeta = SUIT_META[c.groupKey] || SUIT_META.major;
                const haystack = [
                    c.idStr,
                    String(c.id),
                    c.label,
                    c.vi,
                    c.en,
                    suitMeta.short,
                    suitMeta.en,
                    c.upright.keywords.join(" "),
                    c.reversed.keywords.join(" "),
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
                const suitMeta = SUIT_META[c.groupKey] || SUIT_META.major;
                const title = formatDisplayTitle(c);

                return `
                    <a
                        href="${getDetailHref(c, true)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-suit="${c.groupKey}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Lá #${c.idStr}: ${escapeHtml(title)} (${escapeHtml(c.en)})"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>${escapeHtml(c.label)}</small>
                            <strong>${c.idStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${escapeHtml(title)}</strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(c.en)} • ${escapeHtml(suitMeta.short)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        const activeItem = listEl.querySelector(".detail-sidebar__item.is-current");
        if (activeItem) {
            const topPos =
                activeItem.offsetTop - listEl.offsetTop - listEl.clientHeight / 2 + activeItem.clientHeight / 2;
            listEl.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
        }
    };

    const renderActiveCard = (card) => {
        if (!card) return;
        activeCard = card;

        const suitMeta = SUIT_META[card.groupKey] || SUIT_META.major;
        const elemMeta = ELEMENT_META[card.element] || ELEMENT_META.fire;
        const displayTitle = formatDisplayTitle(card);

        document.title = `${displayTitle} (${card.en}) - Tarot Rider-Waite | Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) {
            descMeta.content = `Giải nghĩa lá bài Tarot ${displayTitle} (${card.en}): ${card.upright.summary} ${card.upright.message}`;
        }

        // Prev / Next
        const idx = tarotCards.findIndex((c) => c.id === card.id);
        const prevCard = tarotCards[(idx - 1 + tarotCards.length) % tarotCards.length];
        const nextCard = tarotCards[(idx + 1) % tarotCards.length];

        if (prevCard) {
            const prevBtn = document.getElementById("trd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevCard, true);
                prevBtn.title = `Lá trước: ${formatDisplayTitle(prevCard)} (${prevCard.en})`;
            }
        }
        if (nextCard) {
            const nextBtn = document.getElementById("trd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextCard, true);
                nextBtn.title = `Lá tiếp: ${formatDisplayTitle(nextCard)} (${nextCard.en})`;
            }
        }

        // Badges Top Bar
        const suitBadge = document.getElementById("trd-suit-badge");
        if (suitBadge) {
            suitBadge.textContent = suitMeta.short;
            suitBadge.dataset.suit = card.groupKey;
        }
        setText("trd-id-badge", `Lá #${card.idStr} / ${tarotCards.length}`);

        // Hero Card Shell & Poster Image (WebP -> PNG fallback)
        const cardShell = document.getElementById("trd-card-shell");
        if (cardShell) {
            cardShell.dataset.suit = card.groupKey;
            cardShell.dataset.element = card.element;
        }

        const heroImg = document.getElementById("trd-hero-img");
        if (heroImg) {
            const primarySrc = getCardImgUrl(card, TAROT_IMG_EXT);
            const fallbackSrc = getCardImgUrl(card, TAROT_FALLBACK_EXT);
            delete heroImg.dataset.fallbackTried;
            heroImg.onerror = () => {
                if (heroImg.dataset.fallbackTried) return;
                heroImg.dataset.fallbackTried = "true";
                heroImg.src = fallbackSrc;
            };
            heroImg.src = primarySrc;
            heroImg.alt = `Lá bài Tarot ${displayTitle} (${card.en})`;
        }

        const keywordsMeta = document.getElementById("trd-schema-keywords");
        if (keywordsMeta) {
            keywordsMeta.content = [...card.upright.keywords, card.vi, card.en, "Tarot"].join(", ");
        }

        // Cột phải Hero
        setText("trd-suit-eyebrow", suitMeta.eyebrow);
        setText("trd-main-title", displayTitle);
        setText("trd-subtitle", `${card.en} • ${elemMeta.label} • Mã #${card.idStr}`);

        // 4 Thẻ thông số
        setText("trd-stat-suit", suitMeta.en);
        setText("trd-stat-suit-vn", suitMeta.vi);

        const elemIconEl = document.getElementById("trd-stat-elem-icon");
        if (elemIconEl) elemIconEl.src = elemMeta.icon;
        setText("trd-stat-element", elemMeta.label);
        setText("trd-stat-domain", elemMeta.domain);

        setText("trd-stat-roman", `${card.label} • #${card.idStr}`);
        setText("trd-stat-en", card.en);

        // Luận giải 2 chiều & Công việc
        setText("trd-article-tag", `${suitMeta.en} • ${elemMeta.label}`);
        setText("trd-up-keywords", card.upright.summary);
        setText("trd-up-msg", card.upright.message);
        setText("trd-rev-keywords", card.reversed.summary);
        setText("trd-rev-msg", card.reversed.message);

        setText("trd-career-up", card.upright.career);
        setText("trd-career-rev", card.reversed.career);
        setText("trd-suit-guide-title", suitMeta.guideTitle);
        setText("trd-suit-guide-desc", suitMeta.guideDesc);

        renderOrientationUI();
        renderRelatedCards(card);
        renderSidebarList();
    };

    const setOrientation = (nextIsUpright) => {
        isUpright = Boolean(nextIsUpright);
        renderOrientationUI();
        syncUrlOrientation();
    };

    const initTarotDetailPage = async () => {
        const rawList = await fetch("./api/tarot.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        tarotCards = Array.isArray(rawList) ? rawList.map(normalizeCard) : [];
        if (!tarotCards.length) return;

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const idParam = params.get("id");
        const orientParam = (params.get("orientation") || "upright").toLowerCase();
        isUpright = orientParam !== "reversed";

        const targetCard =
            (idParam !== null && tarotCards.find((c) => c.id === Number(idParam))) ||
            tarotCards.find((c) => c.slug === slugParam) ||
            tarotCards.find((c) => c.id === 14) ||
            tarotCards[0];

        renderActiveCard(targetCard);

        // Công tắc gạt Xuôi / Ngược
        document.querySelectorAll(".div-orient-switch__btn[data-set-orient]").forEach((btn) => {
            btn.addEventListener("click", () => {
                setOrientation(btn.dataset.setOrient !== "reversed");
            });
        });

        // Click vào thẻ đối chiếu Xuôi / Ngược để đổi chiều trực tiếp
        document.querySelectorAll("[data-compare-orient]").forEach((box) => {
            const applyOrient = () => setOrientation(box.dataset.compareOrient !== "reversed");
            box.addEventListener("click", applyOrient);
            box.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    applyOrient();
                }
            });
        });

        // Click vào thẻ Stat Trạng thái để đảo chiều nhanh
        const statOrientCard = document.getElementById("trd-stat-orient-card");
        if (statOrientCard) {
            const toggleOrient = () => setOrientation(!isUpright);
            statOrientCard.addEventListener("click", toggleOrient);
            statOrientCard.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleOrient();
                }
            });
        }

        // Click / Enter vào lá bài để mở Lightbox (có giữ trạng thái xoay ngược 180°)
        const posterEl = document.getElementById("trd-poster-figure");
        const openPosterLightbox = () => {
            const heroImg = document.getElementById("trd-hero-img");
            const imgSrc = heroImg?.currentSrc || heroImg?.src;
            openLightbox(imgSrc, posterEl?.dataset.caption || "", !isUpright);
        };

        posterEl?.addEventListener("click", openPosterLightbox);
        posterEl?.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPosterLightbox();
            }
        });

        // Tìm kiếm & lọc 78 lá trên Sidebar
        document.getElementById("trd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#trd-sidebar-filters [data-trd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.trdFilter || "all";
                document.querySelectorAll("#trd-sidebar-filters [data-trd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        // Nút Chia sẻ (sao chép URL đã kèm đúng orientation)
        const shareBtn = document.getElementById("trd-share-btn");
        const shareLabel = document.getElementById("trd-share-label");
        shareBtn?.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(window.location.href);
                if (shareLabel) {
                    shareLabel.textContent = "Đã sao chép!";
                    setTimeout(() => {
                        shareLabel.textContent = "Chia sẻ";
                    }, 2000);
                }
            } catch (err) {
                // Trình duyệt không hỗ trợ clipboard
            }
        });

        document.getElementById("detail-lightbox-close")?.addEventListener("click", closeLightbox);
        document.getElementById("detail-lightbox-backdrop")?.addEventListener("click", closeLightbox);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeLightbox();
        });
    };

    document.addEventListener("DOMContentLoaded", initTarotDetailPage);
})();
```
