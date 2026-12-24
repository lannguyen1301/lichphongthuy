// assets/js/iching-detail.js
// Đồng bộ schema ./api/iching.json & ./api/iching-cards.json — tìm kiếm không dấu,
// dự phòng ảnh 8 quẻ Bát Thuần, ghi chú Bản quẻ khi Hỗ/Tống Quái trùng & .util-ico
(() => {
    const App = window.AppUtils;
    if (!App) return;

    const {
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        bindShareButton,
        createLightbox,
    } = App;

    const CARD_IMG_EXT = "webp";
    const ICHING_IMG_DIR = "./assets/images/iching";
    const ICHING_ICON_DIR = "./assets/icons/iching";

    const ELEMENT_LABEL_VN = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    const PURE_HEX_SLUG_MAP = {
        1: "01-can-vi-thien",
        2: "02-khon-vi-dia",
        29: "29-kham-vi-thuy",
        30: "30-ly-vi-hoa",
        51: "51-chan-vi-loi",
        52: "52-can-vi-son",
        57: "57-ton-vi-phong",
        58: "58-doai-vi-trach",
    };

    const normalizeSearch = (str) =>
        String(str ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .trim();

    const toSlug = (str) =>
        normalizeSearch(str)
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const ico = (name, size = "sm") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}" aria-hidden="true"></i>`;

    let mergedHexagrams = [];
    let activeHex = null;
    let activeFilter = "all";

    const getFallbackSvgUrl = (hex) => `${ICHING_ICON_DIR}/${hex.iconSlug}.svg`;
    const getDetailHref = (hex) => `./iching-detail.html?slug=${encodeURIComponent(hex.cardSlug)}&num=${hex.id}`;

    const mergeIchingDatasets = (baseList, cardList) => {
        const cardById = new Map(
            (Array.isArray(cardList) ? cardList : []).map((c) => [Number(c.id ?? c.number ?? c.hexagram_id), c]),
        );

        return (Array.isArray(baseList) ? baseList : []).map((base) => {
            const id = Number(base.id ?? base.number);
            const card = cardById.get(id) || null;

            const upper = card?.trigrams?.upper || base.trigrams?.upper || {};
            const lower = card?.trigrams?.lower || base.trigrams?.lower || {};
            const element = card?.element || base.element || "metal";
            const statusCode = card?.status?.code || base.fortune?.level || "binh_hoa";
            const statusLabel = card?.status?.label || base.fortune?.label || "Bình Hòa";
            const fullName = card?.name || base.name?.full || `Quẻ ${id}`;
            const cardSlug = card?.slug || PURE_HEX_SLUG_MAP[id] || `${pad(id)}-${toSlug(fullName)}`;

            const rawImg = card?.artwork?.image_base || "";
            const cardImgUrl = rawImg
                ? resolveAssetUrl(rawImg, CARD_IMG_EXT)
                : `${ICHING_IMG_DIR}/${cardSlug}.${CARD_IMG_EXT}`;

            const lines =
                Array.isArray(base.lines) && base.lines.length === 6
                    ? base.lines.map((b) => (Number(b) ? 1 : 0))
                    : String(card?.line_code || base.code || "111111")
                          .replace(/[^01]/g, "")
                          .padEnd(6, "1")
                          .slice(0, 6)
                          .split("")
                          .map(Number);

            const keywords =
                Array.isArray(card?.keywords) && card.keywords.length ? card.keywords : base.keywords || [];
            const hexagramImages = Array.isArray(card?.hexagram_images) ? card.hexagram_images : [];
            const elementLabel = ELEMENT_LABEL_VN[element] || "Ngũ Hành";
            const hanziShort = card?.chinese?.short || base.name?.hanzi || "";
            const hanziFull = card?.chinese?.full || hanziShort;

            return {
                id,
                numberStr: pad(id),
                iconSlug: base.slug || pad(id),
                cardSlug,
                unicode: base.unicode || "",
                element,
                elementLabel,
                shortName: base.name?.short || fullName,
                fullName,
                alias: card?.alias || base.name?.alias || "",
                hanziShort,
                hanziFull,
                lines,
                lineCode: lines.join(""),
                upper: {
                    name: upper.name || "",
                    nature: upper.nature || "",
                    symbol: upper.symbol || "",
                    code: upper.code || "",
                },
                lower: {
                    name: lower.name || "",
                    nature: lower.nature || "",
                    symbol: lower.symbol || "",
                    code: lower.code || "",
                },
                statusCode,
                statusLabel,
                hexagramImages,
                keywords,
                coupletOpening: card?.couplet?.opening || "",
                coupletClosing: card?.couplet?.closing || "",
                judgment: base.meaning?.judgment || "",
                symbolism: base.meaning?.symbolism || "",
                advice: card?.advice || base.meaning?.advice || "",
                hasCardArt: true,
                cardImgUrl,
                cardAlt: card?.artwork?.alt || `Thẻ bài Kinh Dịch Quẻ ${pad(id)}: ${fullName}`,
                focalObject: card?.artwork?.focal_object || "",
                searchBlob: normalizeSearch(
                    [
                        pad(id),
                        String(id),
                        base.name?.short || fullName,
                        fullName,
                        card?.alias || base.name?.alias || "",
                        hanziShort,
                        hanziFull,
                        statusLabel,
                        elementLabel,
                        upper.name || "",
                        lower.name || "",
                        keywords.join(" "),
                        hexagramImages.join(" "),
                    ].join(" "),
                ),
            };
        });
    };

    const renderHexLines = (lines) => {
        const stackEl = document.getElementById("icd-lines-stack");
        if (!stackEl || !Array.isArray(lines)) return;

        stackEl.innerHTML = [...lines]
            .reverse()
            .map((bit, idx) =>
                bit === 1
                    ? `<div class="util-hex-line util-hex-line--yang" style="animation-delay:${idx * 0.04}s"><span></span></div>`
                    : `<div class="util-hex-line util-hex-line--yin" style="animation-delay:${idx * 0.04}s"><span></span><span></span></div>`,
            )
            .join("");
    };

    const renderRelatedHexagrams = (hex) => {
        const gridEl = document.getElementById("icd-related-grid");
        if (!gridEl || !Array.isArray(hex.lines) || hex.lines.length !== 6) return;

        const findByLines = (arr) => mergedHexagrams.find((h) => h.lines.join("") === arr.join(""));

        const hoLines = [hex.lines[1], hex.lines[2], hex.lines[3], hex.lines[2], hex.lines[3], hex.lines[4]];
        const thacLines = hex.lines.map((b) => (b ? 0 : 1));
        const tongLines = [...hex.lines].reverse();

        const variants = [
            { role: "Hỗ Quái", desc: "Diễn biến ẩn", hex: findByLines(hoLines) },
            { role: "Thác Quái", desc: "Mặt đối lập", hex: findByLines(thacLines) },
            { role: "Tống Quái", desc: "Góc nhìn đảo ngược", hex: findByLines(tongLines) },
        ].filter((v) => Boolean(v.hex));

        gridEl.innerHTML = variants
            .map(({ role, desc, hex: target }) => {
                const fallbackSvg = getFallbackSvgUrl(target);
                const isSame = target.id === hex.id;
                const trigramSymbols =
                    target.upper.symbol && target.lower.symbol ? `${target.upper.symbol}${target.lower.symbol}` : "";

                return `
                    <a
                        href="${getDetailHref(target)}"
                        class="util-hex-card ${isSame ? "is-current-highlight" : ""}"
                        data-element="${target.element}"
                        data-status-code="${target.statusCode}"
                        title="${role} (${desc}): Quẻ #${target.numberStr} ${escapeHtml(target.fullName)}${isSame ? " (Trùng bản quẻ)" : ""}"
                    >
                        <div class="util-hex-card__thumb ${target.hasCardArt ? "" : "is-fallback-svg"}">
                            <img
                                src="${target.cardImgUrl}"
                                alt="${escapeHtml(target.cardAlt)}"
                                width="800"
                                height="1200"
                                loading="lazy"
                                decoding="async"
                                onerror="this.onerror=null;this.src='${fallbackSvg}';this.closest('.util-hex-card__thumb')?.classList.add('is-fallback-svg');"
                            />
                        </div>
                        <div class="util-hex-card__body">
                            <div class="util-tr-card__meta">
                                <span class="util-tr-card__num">
                                    ${role} • #${target.numberStr}${isSame ? " (Bản quẻ)" : trigramSymbols ? ` • ${trigramSymbols}` : ""}
                                </span>
                                <span class="util-hex-card__status-tag" data-status-code="${target.statusCode}">
                                    ${escapeHtml(target.statusLabel)}
                                </span>
                            </div>
                            <div class="util-hex-card__title-row">
                                <strong class="util-hex-card__title">${escapeHtml(target.fullName)}</strong>
                                ${
                                    target.hanziShort
                                        ? `<span class="util-hex-card__hanzi" lang="zh-Hant">${escapeHtml(target.hanziShort)}</span>`
                                        : ""
                                }
                            </div>
                        </div>
                    </a>
                `;
            })
            .join("");
    };

    const matchesStatusFilter = (hex, filterVal) => {
        if (!filterVal || filterVal === "all") return true;
        return hex.statusCode === filterVal || hex.statusLabel === filterVal;
    };

    const renderSidebarList = () => {
        const listEl = document.getElementById("icd-sidebar-list");
        const countEl = document.getElementById("icd-sidebar-count");
        const qNorm = normalizeSearch(document.getElementById("icd-sidebar-search")?.value || "");
        if (!listEl) return;

        const filtered = mergedHexagrams.filter((h) => {
            if (!matchesStatusFilter(h, activeFilter)) return false;
            if (!qNorm) return true;
            return h.searchBlob.includes(qNorm);
        });

        if (countEl) countEl.textContent = `${filtered.length} quẻ`;

        if (!filtered.length) {
            listEl.innerHTML = `<p class="detail-sidebar__empty">Không tìm thấy quẻ Kinh Dịch nào khớp từ khóa.</p>`;
            return;
        }

        listEl.innerHTML = filtered
            .map((h) => {
                const isCurrent = activeHex && h.id === activeHex.id;
                return `
                    <a
                        href="${getDetailHref(h)}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        data-status-code="${h.statusCode}"
                        data-element="${h.element}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                        title="Quẻ #${h.numberStr}: ${escapeHtml(h.fullName)}"
                    >
                        <div class="detail-sidebar__date-box">
                            <small>Quẻ</small>
                            <strong>${h.numberStr}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">
                                ${escapeHtml(h.fullName)}
                                ${h.hanziShort ? `<span lang="zh-Hant"> (${escapeHtml(h.hanziShort)})</span>` : ""}
                            </strong>
                            <span class="detail-sidebar__item-occasion">
                                ${escapeHtml(h.statusLabel)} • ${escapeHtml(h.elementLabel)}
                            </span>
                        </div>
                    </a>
                `;
            })
            .join("");

        scrollActiveIntoView(listEl);
    };

    const renderActiveHexagram = (hex) => {
        if (!hex) return;
        activeHex = hex;

        const fallbackSvg = getFallbackSvgUrl(hex);

        const pageTitle = `Quẻ ${hex.numberStr}: ${hex.fullName} - Lịch Phong Thủy`;
        const pageDesc = hex.advice
            ? `Luận giải Quẻ ${hex.numberStr} ${hex.fullName} (${hex.statusLabel} • ${hex.elementLabel}): ${hex.advice}`
            : `Luận giải chi tiết Quẻ ${hex.numberStr} ${hex.fullName} (${hex.statusLabel} • ${hex.elementLabel}).`;
        document.title = pageTitle;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.content = pageDesc;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.content = pageTitle;
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.content = pageDesc;
        const pageUrl = `https://lichphongthuy.vn/iching-detail.html?slug=${encodeURIComponent(hex.cardSlug)}&num=${hex.id}`;
        const canonicalEl = document.querySelector('link[rel="canonical"]');
        if (canonicalEl) canonicalEl.href = pageUrl;
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.content = pageUrl;

        const idx = mergedHexagrams.findIndex((h) => h.id === hex.id);
        const prevHex = mergedHexagrams[(idx - 1 + mergedHexagrams.length) % mergedHexagrams.length];
        const nextHex = mergedHexagrams[(idx + 1) % mergedHexagrams.length];

        if (prevHex) {
            const prevBtn = document.getElementById("icd-prev-btn");
            if (prevBtn) {
                prevBtn.href = getDetailHref(prevHex);
                prevBtn.title = `Quẻ trước: #${prevHex.numberStr} ${prevHex.fullName}`;
            }
        }
        if (nextHex) {
            const nextBtn = document.getElementById("icd-next-btn");
            if (nextBtn) {
                nextBtn.href = getDetailHref(nextHex);
                nextBtn.title = `Quẻ tiếp: #${nextHex.numberStr} ${nextHex.fullName}`;
            }
        }

        setText("icd-num-badge", `Quẻ số ${hex.numberStr}`);
        const fortuneBadge = document.getElementById("icd-fortune-badge");
        if (fortuneBadge) {
            fortuneBadge.textContent = hex.statusLabel;
            fortuneBadge.dataset.statusCode = hex.statusCode;
        }

        const cardShell = document.getElementById("icd-card-shell");
        const cardFigure = document.getElementById("icd-card-figure");
        const heroImg = document.getElementById("icd-hero-svg");
        const hanziEl = document.getElementById("icd-card-hanzi");
        const focalEl = document.getElementById("icd-card-focal");

        if (cardShell) {
            cardShell.dataset.hexId = hex.numberStr;
            cardShell.dataset.hexSlug = hex.cardSlug;
            cardShell.dataset.element = hex.element;
            cardShell.dataset.fortuneCode = hex.statusCode;
            cardShell.dataset.maHao = hex.lineCode;
            cardShell.classList.remove("is-fallback-art");
        }

        setText("icd-card-num", `#${hex.numberStr}`);
        const cardStatusEl = document.getElementById("icd-card-status");
        if (cardStatusEl) {
            cardStatusEl.textContent = hex.statusLabel;
            cardStatusEl.dataset.statusCode = hex.statusCode;
        }
        setText("icd-card-title", hex.fullName);

        if (hanziEl) {
            if (hex.hanziFull) {
                hanziEl.textContent = hex.hanziFull;
                hanziEl.title = `Hán tự đầy đủ: ${hex.hanziFull} (${hex.fullName})`;
                hanziEl.hidden = false;
            } else {
                hanziEl.hidden = true;
            }
        }

        if (focalEl) {
            if (hex.focalObject) {
                focalEl.textContent = hex.focalObject;
                focalEl.hidden = false;
            } else {
                focalEl.hidden = true;
            }
        }

        const lightboxCaption = hex.focalObject
            ? `Quẻ ${hex.numberStr}: ${hex.fullName}${hex.hanziFull ? ` (${hex.hanziFull})` : ""} — ${hex.focalObject}`
            : `Quẻ ${hex.numberStr}: ${hex.fullName}`;

        if (heroImg) {
            heroImg.onerror = () => {
                heroImg.onerror = null;
                heroImg.src = fallbackSvg;
                cardShell?.classList.add("is-fallback-art");
                if (cardFigure) cardFigure.dataset.fullSrc = fallbackSvg;
            };
            heroImg.src = hex.cardImgUrl;
            heroImg.alt = hex.cardAlt;
            heroImg.width = 800;
            heroImg.height = 1200;
        }

        if (cardFigure) {
            cardFigure.dataset.fullSrc = hex.cardImgUrl;
            cardFigure.dataset.caption = lightboxCaption;
            cardFigure.setAttribute("aria-label", `Phóng to thẻ bài ${lightboxCaption}`);
            cardFigure.title = `Bấm hoặc nhấn Enter để phóng to — ${lightboxCaption}`;
        }

        const keywordsMeta = document.getElementById("icd-schema-keywords");
        if (keywordsMeta) keywordsMeta.content = hex.keywords.join(", ");

        setText(
            "icd-trigrams-eyebrow",
            `Thượng ${hex.upper.symbol} ${hex.upper.name} (${hex.upper.nature}) • Hạ ${hex.lower.symbol} ${hex.lower.name} (${hex.lower.nature})`,
        );

        const mainTitleEl = document.getElementById("icd-main-title");
        if (mainTitleEl) {
            mainTitleEl.innerHTML = hex.hanziShort
                ? `Quẻ ${hex.numberStr}: ${escapeHtml(hex.fullName)} <small lang="zh-Hant">(${escapeHtml(hex.hanziShort)})</small>`
                : `Quẻ ${hex.numberStr}: ${escapeHtml(hex.fullName)}`;
        }
        setText("icd-full-name", `${hex.alias ? `${hex.alias} • ` : ""}${hex.elementLabel} • Mã hào ${hex.lineCode}`);

        const metaBox = document.getElementById("icd-card-meta-box");
        const omenListEl = document.getElementById("icd-omen-list");
        const kwListEl = document.getElementById("icd-keywords-list");
        if (metaBox && omenListEl && kwListEl) {
            if (hex.hexagramImages.length || hex.keywords.length) {
                omenListEl.innerHTML = hex.hexagramImages
                    .map(
                        (o) =>
                            `<span class="iching-card-meta__omen-pill">${ico("sparkle")} <span>${escapeHtml(o)}</span></span>`,
                    )
                    .join("");
                kwListEl.innerHTML = hex.keywords
                    .map((k) => `<li class="iching-card-meta__keyword">${escapeHtml(k)}</li>`)
                    .join("");
                metaBox.hidden = false;
            } else {
                metaBox.hidden = true;
            }
        }

        const pairWrapper = document.getElementById("icd-pair-wrapper");
        if (pairWrapper) {
            if (hex.coupletOpening || hex.coupletClosing) {
                setText("icd-pair-left", hex.coupletOpening);
                setText("icd-pair-right", hex.coupletClosing);
                pairWrapper.hidden = false;
            } else {
                pairWrapper.hidden = true;
            }
        }

        setText("icd-hero-quote", hex.judgment);
        setText("icd-body-judgment", hex.judgment);
        setText("icd-body-image", hex.symbolism);
        setText("icd-body-advice", hex.advice);

        const yangCount = hex.lines.filter((b) => b === 1).length;
        const yinCount = 6 - yangCount;
        setText("icd-stat-num", `Quẻ #${hex.numberStr} / 64`);
        setText("icd-stat-short", `${hex.elementLabel} • Quẻ ${hex.shortName}`);
        setText("icd-stat-fortune", hex.statusLabel);
        setText("icd-stat-ratio", `${yangCount} Dương • ${yinCount} Âm`);

        setText("icd-stat-lower", `${hex.lower.symbol} ${hex.lower.name} (${hex.lower.nature})`);
        setText(
            "icd-stat-lower-sub",
            hex.lower.code ? `Mã hào: ${hex.lower.code} • Hào 1 – 2 – 3` : "Hào 1 – 2 – 3 (Nền tảng)",
        );
        setText("icd-stat-upper", `${hex.upper.symbol} ${hex.upper.name} (${hex.upper.nature})`);
        setText(
            "icd-stat-upper-sub",
            hex.upper.code ? `Mã hào: ${hex.upper.code} • Hào 4 – 5 – 6` : "Hào 4 – 5 – 6 (Biểu hiện)",
        );

        renderHexLines(hex.lines);
        renderRelatedHexagrams(hex);
        renderSidebarList();
    };

    const initIchingDetailPage = async () => {
        const lightbox = createLightbox();

        const [baseRes, cardRes] = await Promise.all([
            fetch("./api/iching.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
            fetch("./api/iching-cards.json")
                .then((r) => (r.ok ? r.json() : []))
                .catch(() => []),
        ]);

        mergedHexagrams = mergeIchingDatasets(baseRes, cardRes);
        if (!mergedHexagrams.length) return;

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const numParam = Number(params.get("num")) || 0;

        const targetHex =
            (numParam && mergedHexagrams.find((h) => h.id === numParam)) ||
            mergedHexagrams.find((h) => h.cardSlug === slugParam || h.iconSlug === slugParam) ||
            mergedHexagrams.find((h) => h.id === 14) ||
            mergedHexagrams[0];

        renderActiveHexagram(targetHex);

        const cardFigure = document.getElementById("icd-card-figure");
        const openHeroLightbox = () => {
            const heroImg = document.getElementById("icd-hero-svg");
            const imgSrc = heroImg?.currentSrc || heroImg?.src || cardFigure?.dataset.fullSrc;
            lightbox.open(imgSrc, cardFigure?.dataset.caption || "", { defaultAlt: "Thẻ bài Kinh Dịch" });
        };

        cardFigure?.addEventListener("click", openHeroLightbox);
        bindActivateKey(cardFigure, openHeroLightbox);

        document.getElementById("icd-sidebar-search")?.addEventListener("input", renderSidebarList);

        document.querySelectorAll("#icd-sidebar-filters [data-icd-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.icdFilter || "all";
                document.querySelectorAll("#icd-sidebar-filters [data-icd-filter]").forEach((b) => {
                    const isMatch = b === btn;
                    b.classList.toggle("is-active", isMatch);
                    b.setAttribute("aria-pressed", String(isMatch));
                });
                renderSidebarList();
            });
        });

        const shareBtn = document.getElementById("icd-share-btn");
        if (shareBtn && typeof window.BentoUI?.openShareModal === "function") {
            shareBtn.addEventListener("click", () => {
                const h = activeHex;
                window.BentoUI.openShareModal({
                    badge: h ? `Kinh Dịch 64 Quẻ • Quẻ #${h.numberStr} (${h.statusLabel})` : "Kinh Dịch 64 Quẻ",
                    title: h ? `Quẻ ${h.numberStr}: ${h.fullName}` : document.title,
                    text: h?.advice || h?.judgment || "",
                    url: window.location.href,
                });
            });
        } else {
            bindShareButton("icd-share-btn", "icd-share-label");
        }
    };

    document.addEventListener("DOMContentLoaded", initIchingDetailPage);
})();
