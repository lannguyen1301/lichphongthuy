### detail.js (504 dòng)

```js
// assets/js/detail.js
// Chuyên trách Giai đoạn 4 (detail.html): Đọc tham số URL, nạp ./api/thang-${month}.json,
// đồng bộ 4 Bento Card Con Giáp/Ngũ Hành, Bộ lọc sự kiện cùng tháng & Lightbox phóng to ảnh
// ĐÃ FIX: Khóa scrollRestoration và thay scrollIntoView() bằng scrollTop nội bộ để trang không tự cuộn lên trên
(() => {
    const DEFAULT_COVER_IMG = "./assets/images/calendar-covers/thang-11/nguyen-thi-minh-khai-01-11-1910-28-08-1941.jpg";

    let allMonthItemsCache = [];
    let currentSelectedItem = null;
    let currentEventMonth = 11;
    let activeRelatedFilter = "all"; // "all" | "vn" | "intl"

    const pad = (n) => String(n).padStart(2, "0");

    // 1. Tắt chế độ tự ghi nhớ vị trí cuộn cũ của trình duyệt & đưa trang về đỉnh tuyệt đối (top: 0)
    if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const fetchMonthData = async (monthNum) => {
        const m = Number(monthNum) || 11;
        const candidatePaths = [`./api/thang-${m}.json`, `./api/thang-${pad(m)}.json`];

        for (const path of candidatePaths) {
            try {
                const res = await fetch(path);
                if (res.ok) {
                    const data = await res.json();
                    return Array.isArray(data) ? data : data?.data || data?.events || [];
                }
            } catch (err) {
                // Thử đường dẫn tiếp theo
            }
        }
        return [];
    };

    const parseDayMonthFromItem = (item, fallbackMonth) => {
        const displayDate = String(item?.ngay_hien_thi || item?.ngay_duong || "").trim();
        if (/^\d{1,2}\/\d{1,2}/.test(displayDate)) {
            const [d, m] = displayDate.split("/").map(Number);
            return { day: d || 1, month: m || fallbackMonth };
        }
        const slugStr = String(item?.image_slug || "");
        const match = slugStr.match(/-(\d{2})-(\d{2})-\d{4}/);
        if (match) {
            return { day: Number(match[1]) || 1, month: Number(match[2]) || fallbackMonth };
        }
        return { day: Number(item?.day) || 1, month: fallbackMonth };
    };

    const isInternationalEvent = (entry) => {
        const scope = String(entry?.pham_vi || entry?.scope || entry?.category_id || "").toLowerCase();
        return Boolean(entry?.is_international) || scope.includes("quoc-te") || scope.includes("international");
    };

    const buildDetailHref = (item, monthNum) => {
        if (!item) return "./index.html";
        const rawSlug = item.image_slug || item.slug || "";
        const cleanFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || rawSlug;
        const catStr = String(item.category_id || item.loai || "").toLowerCase();
        const typeFolder = catStr.includes("event") || catStr.includes("su-kien") ? "events" : "figures";

        const params = new URLSearchParams({
            type: typeFolder,
            folder: cleanFolder,
            slug: rawSlug,
            month: String(monthNum),
        });
        return `./detail.html?${params.toString()}`;
    };

    // Điều khiển Lightbox phóng to ảnh
    const openLightbox = (imgSrc, captionText) => {
        const lightbox = document.getElementById("detail-lightbox");
        const lightboxImg = document.getElementById("detail-lightbox-img");
        const lightboxCap = document.getElementById("detail-lightbox-caption");
        if (!lightbox || !lightboxImg) return;

        lightboxImg.src = imgSrc;
        lightboxImg.alt = captionText || "Hình ảnh tư liệu lịch sử";
        if (lightboxCap) lightboxCap.textContent = captionText || "";

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox) return;
        lightbox.hidden = true;
        document.body.style.overflow = "";
    };

    const setHeroImageWithFallback = (imgEl, typeFolder, actorFolder, monthNum, rawSlug, altText) => {
        if (!imgEl) return;
        if (altText) imgEl.alt = altText;

        const cleanSlug = String(rawSlug || "")
            .split("/")
            .pop()
            .replace(/\.(jpg|jpeg|png|webp)$/i, "");

        const candidateUrls = [
            `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.jpg`,
            `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/${actorFolder}.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/${actorFolder}.jpg`,
            `./assets/images/${typeFolder}/${actorFolder}/1.webp`,
            `./assets/images/${typeFolder}/${actorFolder}/1.jpg`,
            DEFAULT_COVER_IMG,
        ];

        let idx = 0;
        const tryNext = () => {
            if (idx >= candidateUrls.length) {
                imgEl.onerror = null;
                return;
            }
            imgEl.src = candidateUrls[idx++];
        };

        imgEl.onerror = tryNext;
        tryNext();
    };

    // THAY THẾ HÀM renderActorGallery TRONG assets/js/detail.js
    const renderActorGallery = (item, typeFolder, actorFolder, monthNum, rawSlug) => {
        const gridEl = document.getElementById("article-gallery-grid");
        if (!gridEl) return;

        const folderBasePath = `./assets/images/${typeFolder}/${actorFolder}`;
        const cleanSlug = String(rawSlug || "")
            .split("/")
            .pop()
            .replace(/\.(jpg|jpeg|png|webp)$/i, "");
        const coverUrl = `./assets/images/calendar-covers/thang-${monthNum}/${cleanSlug}.jpg`;

        const customImages = Array.isArray(item?.images)
            ? item.images
            : Array.isArray(item?.gallery)
              ? item.gallery
              : [];

        const galleryCards = [
            {
                primaryUrl: `${folderBasePath}/${actorFolder}.webp`,
                fallback1: `${folderBasePath}/1.jpg`,
                fallback2: coverUrl,
                badge: "Tư liệu",
                caption: item?.ten || actorFolder,
            },
            {
                primaryUrl: customImages[0] ? `${folderBasePath}/${customImages[0]}` : `${folderBasePath}/2.webp`,
                fallback1: `${folderBasePath}/2.jpg`,
                fallback2: "",
                badge: "Mở rộng",
                caption: item?.hien_thi_nhan_dip || "Tư liệu lịch sử lưu trữ",
            },
        ];

        gridEl.classList.remove("detail-gallery__grid--single");

        gridEl.innerHTML = galleryCards
            .map(
                (card) => `
                    <figure class="detail-gallery__item js-gallery-figure" data-caption="${card.caption}">
                        <img
                            src="${card.primaryUrl}"
                            data-fallback-one="${card.fallback1}"
                            data-fallback-two="${card.fallback2}"
                            alt="${card.caption}"
                            class="detail-gallery__img js-gallery-img"
                            loading="lazy"
                        />
                        <figcaption class="detail-gallery__caption">
                            <span class="detail-gallery__caption-badge" aria-hidden="true">${card.badge}</span>
                            <span class="detail-gallery__caption-text">${card.caption}</span>
                        </figcaption>
                    </figure>
                `,
            )
            .join("");

        gridEl.querySelectorAll(".js-gallery-img").forEach((img) => {
            let step = 0;
            img.onerror = () => {
                step++;
                if (step === 1 && img.dataset.fallbackOne) {
                    img.src = img.dataset.fallbackOne;
                } else if (step === 2 && img.dataset.fallbackTwo) {
                    img.src = img.dataset.fallbackTwo;
                } else {
                    img.onerror = null;
                    const parentFig = img.closest(".js-gallery-figure");
                    if (parentFig) parentFig.remove();
                    if (gridEl.children.length === 1) {
                        gridEl.classList.add("detail-gallery__grid--single");
                    }
                }
            };
        });

        gridEl.querySelectorAll(".js-gallery-figure").forEach((fig) => {
            fig.onclick = () => {
                const img = fig.querySelector("img");
                if (img?.src) openLightbox(img.src, fig.dataset.caption);
            };
        });
    };

    // Vẽ danh sách sự kiện cùng tháng ở Cột Phải (CHỈ cuộn nội bộ thẻ #related-events-list, KHÔNG cuộn window)
    const renderRelatedSidebarList = () => {
        const relatedCountEl = document.getElementById("related-events-count");
        const relatedListEl = document.getElementById("related-events-list");
        if (!relatedListEl) return;

        const filteredItems = allMonthItemsCache.filter((entry) => {
            if (activeRelatedFilter === "vn") return !isInternationalEvent(entry);
            if (activeRelatedFilter === "intl") return isInternationalEvent(entry);
            return true;
        });

        if (relatedCountEl) relatedCountEl.textContent = `${filteredItems.length} mục`;

        relatedListEl.innerHTML = filteredItems
            .map((item) => {
                const dm = parseDayMonthFromItem(item, currentEventMonth);
                const isCurrent = item === currentSelectedItem;
                const href = buildDetailHref(item, currentEventMonth);
                return `
                    <a
                        href="${href}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                    >
                        <div class="detail-sidebar__date-box">
                            <small>T${dm.month}</small>
                            <strong>${pad(dm.day)}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${item.ten || "Sự kiện lịch sử"}</strong>
                            <span class="detail-sidebar__item-occasion">${item.hien_thi_nhan_dip || ""}</span>
                        </div>
                    </a>
                `;
            })
            .join("");

        // ✅ ĐÃ FIX: Chỉ tính toán scrollTop bên trong khung #related-events-list, tuyệt đối không dùng scrollIntoView()
        const activeSidebarItem = relatedListEl.querySelector(".detail-sidebar__item.is-current");
        if (activeSidebarItem) {
            const targetScrollTop =
                activeSidebarItem.offsetTop -
                relatedListEl.offsetTop -
                relatedListEl.clientHeight / 2 +
                activeSidebarItem.clientHeight / 2;

            relatedListEl.scrollTo({
                top: Math.max(0, targetScrollTop),
                behavior: "smooth",
            });
        }
    };

    const initDetailPage = async () => {
        // Đảm bảo cửa sổ trình duyệt luôn ở vị trí trên cùng (top: 0) khi bắt đầu khởi tạo trang
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        const params = new URLSearchParams(window.location.search);
        const typeParam = params.get("type") || "figures";
        const folderParam = params.get("folder") || "nguyen-thi-minh-khai";
        const slugParam = params.get("slug") || "nguyen-thi-minh-khai-01-11-1910-28-08-1941";
        const monthParam = Number(params.get("month")) || 11;
        const dayParam = Number(params.get("day")) || null;

        currentEventMonth = monthParam;
        allMonthItemsCache = await fetchMonthData(monthParam);

        currentSelectedItem =
            allMonthItemsCache.find((entry) => entry.image_slug === slugParam || entry.slug === slugParam) ||
            allMonthItemsCache.find((entry) => String(entry.image_slug || "").startsWith(folderParam)) ||
            (dayParam
                ? allMonthItemsCache.find((entry) => {
                      const dm = parseDayMonthFromItem(entry, monthParam);
                      return dm.day === dayParam;
                  })
                : null) ||
            allMonthItemsCache[0] ||
            null;

        const { day: eventDay, month: eventMonth } = parseDayMonthFromItem(currentSelectedItem, monthParam);
        const currentYear = 2026;
        const calendarJumpUrl = `./index.html?date=${currentYear}-${pad(eventMonth)}-${pad(eventDay)}`;

        document.getElementById("detail-back-link")?.setAttribute("href", calendarJumpUrl);
        document.getElementById("article-view-on-cal-btn")?.setAttribute("href", calendarJumpUrl);

        // Nút Sự kiện Trước / Tiếp theo trên thanh điều hướng đầu trang
        if (allMonthItemsCache.length > 0 && currentSelectedItem) {
            const currentIndex = allMonthItemsCache.indexOf(currentSelectedItem);
            const prevIndex = (currentIndex - 1 + allMonthItemsCache.length) % allMonthItemsCache.length;
            const nextIndex = (currentIndex + 1) % allMonthItemsCache.length;

            document
                .getElementById("detail-prev-item-btn")
                ?.setAttribute("href", buildDetailHref(allMonthItemsCache[prevIndex], eventMonth));
            document
                .getElementById("detail-next-item-btn")
                ?.setAttribute("href", buildDetailHref(allMonthItemsCache[nextIndex], eventMonth));
        }

        const isEventCategory =
            typeParam === "events" ||
            String(currentSelectedItem?.category_id || "")
                .toLowerCase()
                .includes("event") ||
            String(currentSelectedItem?.category_id || "")
                .toLowerCase()
                .includes("su-kien");

        const titleText = currentSelectedItem?.ten || "Nguyễn Thị Minh Khai";
        const occasionText =
            currentSelectedItem?.hien_thi_nhan_dip ||
            `Sự kiện & Nhân vật lịch sử ngày ${pad(eventDay)}/${pad(eventMonth)}`;
        const rawSlug = currentSelectedItem?.image_slug || slugParam;
        const resolvedFolder = rawSlug.replace(/-\d{2}-\d{2}-\d{4}.*$/, "") || folderParam;

        document.title = `${titleText} - Lịch Phong Thủy`;

        document.getElementById("article-cat-badge").textContent = isEventCategory
            ? "Sự kiện lịch sử"
            : "Nhân vật lịch sử";
        document.getElementById("article-date-badge").textContent = `Ngày ${pad(eventDay)}/${pad(eventMonth)}`;
        document.getElementById("article-occasion-text").textContent = occasionText;
        document.getElementById("article-main-title").textContent = titleText;
        document.getElementById("article-type-label").textContent = isEventCategory
            ? "Sự kiện Trọng đại"
            : "Danh nhân Việt Nam";

        const quoteTextEl = document.getElementById("article-quote-text");
        const quoteAuthorEl = document.getElementById("article-quote-author");
        const rawQuote = (currentSelectedItem?.quote || currentSelectedItem?.danh_ngon || "").trim();
        if (quoteTextEl) {
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"')
                    ? rawQuote
                    : `"${rawQuote}"`
                : `"${occasionText}"`;
        }
        if (quoteAuthorEl) {
            quoteAuthorEl.textContent = `— ${currentSelectedItem?.tac_gia || titleText}`;
        }

        // Đồng bộ 4 Bento Stat Cards bằng window.LunarEngine (Con Giáp + Ngũ Hành)
        document.getElementById("article-solar-date").textContent =
            `${pad(eventDay)}/${pad(eventMonth)}/${currentYear}`;

        if (window.LunarEngine) {
            const info = window.LunarEngine.getFullDayInfo(eventDay, eventMonth, currentYear);

            document.getElementById("article-weekday-sub").textContent = info.bilingualWeekday;
            document.getElementById("article-lunar-date").textContent =
                `${pad(info.lunarDay)}/${pad(info.lunarMonth)} ${info.yearCanChi}`;
            document.getElementById("article-lunar-month-sub").textContent = info.lunarMonthFullLabel;

            const yearZodiacPath = `./assets/icons/zodiac/${info.yearZodiacFile}.svg`;
            document.getElementById("article-year-zodiac-icon")?.setAttribute("src", yearZodiacPath);
            document.getElementById("article-year-zodiac-bg")?.setAttribute("src", yearZodiacPath);

            const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
            document.getElementById("article-day-zodiac-icon")?.setAttribute("src", dayZodiacPath);
            document.getElementById("article-day-zodiac-bg")?.setAttribute("src", dayZodiacPath);
            document.getElementById("article-canchi-date").textContent = `Ngày ${info.dayCanChi}`;
            document.getElementById("article-fortune-sub").textContent =
                info.fortuneStatus === "good"
                    ? "🌟 Ngày Hoàng Đạo"
                    : info.fortuneStatus === "bad"
                      ? "🌙 Ngày Hắc Đạo"
                      : `Tháng ${info.monthCanChi}`;

            document
                .getElementById("article-element-icon")
                ?.setAttribute("src", `./assets/icons/${info.elementInfo.icon}`);
            document.getElementById("article-napam-val").textContent = info.dayNapAm;
            document.getElementById("article-term-sub").textContent =
                `Tiết ${info.solarTerm} • Trực ${info.trucObj.name}`;
        }

        // Nạp ảnh Hero 16:9 & Gắn sự kiện phóng to Lightbox
        const heroImgEl = document.getElementById("article-hero-img");
        const heroFigureEl = document.getElementById("detail-hero-figure");
        setHeroImageWithFallback(
            heroImgEl,
            isEventCategory ? "events" : "figures",
            resolvedFolder,
            eventMonth,
            rawSlug,
            titleText,
        );

        if (heroFigureEl && heroImgEl) {
            heroFigureEl.onclick = () => openLightbox(heroImgEl.src, occasionText);
        }

        // Đổ nội dung bài viết
        const bodyEl = document.getElementById("article-body-content");
        if (bodyEl) {
            const rawDesc =
                currentSelectedItem?.mo_ta ||
                currentSelectedItem?.noi_dung ||
                currentSelectedItem?.description ||
                occasionText;
            const paragraphs = String(rawDesc)
                .split(/\n+/)
                .map((p) => p.trim())
                .filter(Boolean);

            bodyEl.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
        }

        renderActorGallery(
            currentSelectedItem,
            isEventCategory ? "events" : "figures",
            resolvedFolder,
            eventMonth,
            rawSlug,
        );

        const sourcesListEl = document.getElementById("article-sources-list");
        if (sourcesListEl) {
            const sources = Array.isArray(currentSelectedItem?.historical_sources)
                ? currentSelectedItem.historical_sources
                : currentSelectedItem?.nguon_su_lieu
                  ? [currentSelectedItem.nguon_su_lieu]
                  : ["Đại cương Lịch sử Việt Nam", "Bảo tàng Lịch sử Quốc gia Việt Nam"];

            sourcesListEl.innerHTML = sources
                .map((src) => {
                    const label =
                        typeof src === "string" ? src : src.ten_nguon || src.title || src.name || "Tài liệu lịch sử";
                    return `<li class="detail-sources__item">${label}</li>`;
                })
                .join("");
        }

        // Bộ lọc Tất cả / Việt Nam / Quốc tế trên Cột Phải
        document.getElementById("related-month-title").textContent = `Sự kiện Tháng ${eventMonth}`;
        document.querySelectorAll(".detail-sidebar__filter-btn").forEach((btn) => {
            btn.onclick = () => {
                activeRelatedFilter = btn.dataset.relatedFilter || "all";
                document.querySelectorAll(".detail-sidebar__filter-btn").forEach((b) => {
                    b.classList.toggle("is-active", b === btn);
                });
                renderRelatedSidebarList();
            };
        });

        renderRelatedSidebarList();

        // Nút Sao chép liên kết chia sẻ
        const copyBtn = document.getElementById("detail-copy-link-btn");
        const copyLabel = document.getElementById("detail-copy-label");
        if (copyBtn && copyLabel) {
            copyBtn.onclick = async () => {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    copyLabel.textContent = "Đã sao chép!";
                    setTimeout(() => {
                        copyLabel.textContent = "Chia sẻ";
                    }, 2000);
                } catch (e) {
                    copyLabel.textContent = "Chia sẻ";
                }
            };
        }

        // Sự kiện đóng Lightbox
        document.getElementById("detail-lightbox-close")?.addEventListener("click", closeLightbox);
        document.getElementById("detail-lightbox-backdrop")?.addEventListener("click", closeLightbox);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeLightbox();
        });
    };

    // Giữ trạng thái Active cho mục "Ngày - tháng" trên Sidebar khi đang ở trang detail.html
    const keepSidebarActiveOnDetail = () => {
        const homeSidebarLink = document.querySelector('.sidebar__link[data-nav-page="index.html"]');
        if (homeSidebarLink) {
            homeSidebarLink.classList.add("sidebar__link--active");
            homeSidebarLink.setAttribute("aria-current", "page");
        }
    };

    document.addEventListener("DOMContentLoaded", () => {
        initDetailPage();
        keepSidebarActiveOnDetail();
    });
    window.addEventListener("template-loaded", keepSidebarActiveOnDetail);
})();
```

### iching-detail.js (488 dòng)

```js
// assets/js/iching-detail.js
// Đồng bộ schema ./api/iching.json & ./api/iching-cards.json — tái sử dụng window.AppUtils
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
    const ICHING_ICON_DIR = "./assets/icons/iching";

    const ELEMENT_LABEL_VN = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    let mergedHexagrams = [];
    let activeHex = null;
    let activeFilter = "all";

    const getFallbackSvgUrl = (hex) => `${ICHING_ICON_DIR}/${hex.iconSlug}.svg`;
    const getDetailHref = (hex) => `./iching-detail.html?slug=${encodeURIComponent(hex.cardSlug)}&num=${hex.id}`;

    const mergeIchingDatasets = (baseList, cardList) => {
        const cardById = new Map((Array.isArray(cardList) ? cardList : []).map((c) => [Number(c.id), c]));

        return (Array.isArray(baseList) ? baseList : []).map((base) => {
            const id = Number(base.id || base.number);
            const card = cardById.get(id) || null;

            const upper = card?.trigrams?.upper || base.trigrams?.upper || {};
            const lower = card?.trigrams?.lower || base.trigrams?.lower || {};
            const element = card?.element || base.element || "metal";
            const statusCode = card?.status?.code || base.fortune?.level || "binh_hoa";
            const statusLabel = card?.status?.label || base.fortune?.label || "Bình Hòa";
            const hasCardArt = Boolean(card?.artwork?.image_base);

            const cardImgUrl = hasCardArt
                ? resolveAssetUrl(card.artwork.image_base, CARD_IMG_EXT)
                : `${ICHING_ICON_DIR}/${base.slug}.svg`;

            return {
                id,
                numberStr: pad(id),
                iconSlug: base.slug || pad(id),
                cardSlug: card?.slug || base.slug || pad(id),
                unicode: base.unicode || "",
                element,
                elementLabel: ELEMENT_LABEL_VN[element] || "Ngũ Hành",
                shortName: base.name?.short || card?.name || `Quẻ ${id}`,
                fullName: card?.name || base.name?.full || `Quẻ ${id}`,
                alias: card?.alias || base.name?.alias || "",
                hanziShort: card?.chinese?.short || base.name?.hanzi || "",
                hanziFull: card?.chinese?.full || card?.chinese?.short || base.name?.hanzi || "",
                lines: Array.isArray(base.lines)
                    ? base.lines
                    : String(card?.line_code || "111111")
                          .split("")
                          .map(Number),
                lineCode: card?.line_code || base.code || "111111",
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
                hexagramImages: Array.isArray(card?.hexagram_images) ? card.hexagram_images : [],
                keywords: Array.isArray(card?.keywords) && card.keywords.length ? card.keywords : base.keywords || [],
                coupletOpening: card?.couplet?.opening || "",
                coupletClosing: card?.couplet?.closing || "",
                judgment: base.meaning?.judgment || "",
                symbolism: base.meaning?.symbolism || "",
                advice: card?.advice || base.meaning?.advice || "",
                hasCardArt,
                cardImgUrl,
                cardAlt:
                    card?.artwork?.alt || `Thẻ bài Kinh Dịch Quẻ ${pad(id)}: ${card?.name || base.name?.full || ""}`,
                focalObject: card?.artwork?.focal_object || "",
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
                const trigramSymbols =
                    target.upper.symbol && target.lower.symbol ? `${target.upper.symbol}${target.lower.symbol}` : "";

                return `
                    <a
                        href="${getDetailHref(target)}"
                        class="util-hex-card"
                        data-element="${target.element}"
                        data-status-code="${target.statusCode}"
                        title="${role} (${desc}): Quẻ #${target.numberStr} ${escapeHtml(target.fullName)}"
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
                                    ${role} • #${target.numberStr}${trigramSymbols ? ` • ${trigramSymbols}` : ""}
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
        const searchVal = (document.getElementById("icd-sidebar-search")?.value || "").trim().toLowerCase();
        if (!listEl) return;

        const filtered = mergedHexagrams.filter((h) => {
            if (!matchesStatusFilter(h, activeFilter)) return false;
            if (searchVal) {
                const haystack = [
                    h.numberStr,
                    String(h.id),
                    h.shortName,
                    h.fullName,
                    h.alias,
                    h.hanziShort,
                    h.hanziFull,
                    h.statusLabel,
                    h.elementLabel,
                    h.keywords.join(" "),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `${filtered.length} quẻ`;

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

        document.title = `Quẻ ${hex.numberStr}: ${hex.fullName} - Lịch Phong Thủy`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta && hex.advice) {
            descMeta.content = `Luận giải Quẻ ${hex.numberStr} ${hex.fullName} (${hex.statusLabel} • ${hex.elementLabel}): ${hex.advice}`;
        }

        // Prev / Next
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

        // Thẻ bài 2:3 (800x1200) & data-* chuẩn hóa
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
            cardShell.classList.toggle("is-fallback-art", !hex.hasCardArt);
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

        // Cột phải Hero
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
                    .map((o) => `<span class="iching-card-meta__omen-pill">✦ ${escapeHtml(o)}</span>`)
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

        // 4 thẻ thông số cấu trúc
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

        // Mở Lightbox khi bấm hoặc nhấn Enter/Space vào thẻ bài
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

        bindShareButton("icd-share-btn", "icd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initIchingDetailPage);
})();
```

### tarot-detail.js (532)

```js
// assets/js/tarot-detail.js
// Đồng bộ schema ./api/tarot.json — tái sử dụng window.AppUtils
(() => {
    const { pad, setText, escapeHtml, scrollActiveIntoView, bindActivateKey, bindShareButton, createLightbox } =
        window.AppUtils;

    const TAROT_IMG_DIR = "./assets/images/tarot";
    const TAROT_IMG_EXT = "webp";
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
            filtered: false,
        },
        water: {
            label: "Nguyên tố Nước",
            domain: "Cảm xúc, trực giác & kết nối",
            icon: "./assets/icons/water.svg",
            filtered: false,
        },
        air: {
            label: "Nguyên tố Khí",
            domain: "Trí tuệ, giao tiếp & chân lý",
            icon: "./assets/icons/sparkle.svg",
            filtered: true,
        },
        earth: {
            label: "Nguyên tố Đất",
            domain: "Tài chính, thực tiễn & nền tảng",
            icon: "./assets/icons/earth.svg",
            filtered: false,
        },
    };

    let tarotCards = [];
    let activeCard = null;
    let isUpright = true;
    let activeFilter = "all";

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

        scrollActiveIntoView(listEl);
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
            delete heroImg.dataset.fb;
            heroImg.onerror = () => {
                if (heroImg.dataset.fb) return;
                heroImg.dataset.fb = "1";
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
        if (elemIconEl) {
            elemIconEl.src = elemMeta.icon;
            elemIconEl.classList.toggle("is-filtered", Boolean(elemMeta.filtered));
        }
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
        const lightbox = createLightbox();

        const rawList = await fetch("./api/tarot.json")
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []);

        tarotCards = Array.isArray(rawList) ? rawList.map(normalizeCard) : [];
        if (!tarotCards.length) return;

        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("slug") || "";
        const idParam = params.get("id");
        const hasValidId = idParam !== null && idParam !== "" && !Number.isNaN(Number(idParam));
        const orientParam = (params.get("orientation") || "upright").toLowerCase();
        isUpright = orientParam !== "reversed";

        const targetCard =
            (hasValidId && tarotCards.find((c) => c.id === Number(idParam))) ||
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

        // Click / Enter vào thẻ đối chiếu Xuôi / Ngược
        document.querySelectorAll("[data-compare-orient]").forEach((box) => {
            const applyOrient = () => setOrientation(box.dataset.compareOrient !== "reversed");
            box.addEventListener("click", applyOrient);
            bindActivateKey(box, applyOrient);
        });

        // Click / Enter vào thẻ Stat Trạng thái để đảo chiều nhanh
        const statOrientCard = document.getElementById("trd-stat-orient-card");
        if (statOrientCard) {
            const toggleOrient = () => setOrientation(!isUpright);
            statOrientCard.addEventListener("click", toggleOrient);
            bindActivateKey(statOrientCard, toggleOrient);
        }

        // Click / Enter vào lá bài để mở Lightbox (giữ trạng thái xoay 180°)
        const posterEl = document.getElementById("trd-poster-figure");
        const openPosterLightbox = () => {
            const heroImg = document.getElementById("trd-hero-img");
            const imgSrc = heroImg?.currentSrc || heroImg?.src;
            lightbox.open(imgSrc, posterEl?.dataset.caption || "", {
                reversed: !isUpright,
                defaultAlt: "Lá bài Tarot",
            });
        };

        posterEl?.addEventListener("click", openPosterLightbox);
        bindActivateKey(posterEl, openPosterLightbox);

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

        bindShareButton("trd-share-btn", "trd-share-label");
    };

    document.addEventListener("DOMContentLoaded", initTarotDetailPage);
})();
```

### numerology-detail.js (460 dòng)

```js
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
```
