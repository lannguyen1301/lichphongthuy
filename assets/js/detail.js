// assets/js/detail.js
// Chuyên trách trang Chi Tiết Sự Kiện / Danh Nhân (detail.html)
// - Hỗ trợ Schema v2 (đọc trực tiếp id, coverPath, media.gallery, media.videos từ figures.json & events/month-XX.json)
// - Hiển thị đầy đủ nhãn lĩnh vực (tags), mốc sự kiện (milestones), liên kết 2 chiều (figure_ids), gallery & video
(() => {
    const App = window.AppUtils || {};

    const pad = App.pad || ((n) => String(n ?? 0).padStart(2, "0"));
    const escapeHtml =
        App.escapeHtml ||
        ((str) =>
            String(str ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;"));

    const ico = (name, size = "sm") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}" aria-hidden="true"></i>`;

    const DEFAULT_COVER_IMG =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
                <defs>
                    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#f7f1e3"/>
                        <stop offset="100%" stop-color="#e9dcc2"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="675" fill="url(#bg)"/>
                <rect x="28" y="28" width="1144" height="619" rx="18" fill="none" stroke="#c8a96e" stroke-width="2" stroke-dasharray="10 8" opacity="0.7"/>
                <circle cx="600" cy="220" r="70" fill="none" stroke="#b68d40" stroke-width="2.5" opacity="0.55"/>
                <circle cx="600" cy="220" r="50" fill="none" stroke="#b68d40" stroke-width="1.5" opacity="0.4"/>
                <path d="M600 162 L613 220 L600 278 L587 220 Z" fill="#b68d40" opacity="0.45"/>
                <text x="600" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#7c5d2b" letter-spacing="2">TƯ LIỆU LỊCH SỬ VIỆT NAM</text>
                <text x="600" y="378" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#9a7d4a">Ảnh bìa đang được cập nhật</text>
            </svg>`,
        );

    const FILTER_KEYS = ["all", "vn", "intl"];

    let allMonthItemsCache = [];
    let currentSelectedItem = null;
    let currentEventMonth = new Date().getMonth() + 1;
    let activeRelatedFilter = "all";
    let lastFocusedBeforeLightbox = null;

    let lightboxItems = [];
    let lightboxIndex = 0;

    let galleryAutoplayTimer = null;
    let galleryAutoplayPaused = false;

    if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const appendExt = (fileName, defaultExt) => {
        const clean = String(fileName || "").trim();
        if (!clean) return "";
        return /\.[a-z0-9]{2,5}$/i.test(clean) ? clean : `${clean}.${defaultExt}`;
    };

    const buildMediaImageCandidates = (basePath, fileName) => {
        const clean = String(fileName || "").trim();
        if (!clean) return [];
        if (/^https?:\/\//i.test(clean) || clean.startsWith("data:")) return [clean];

        // Hỗ trợ đường dẫn tương đối đã có sẵn thư mục (vd: figures/nguyen-phu-trong/...)
        const normalizedRel = clean.replace(/^\.?\/?assets\/images\//i, "").replace(/^\/+/, "");
        const hasFolderPrefix =
            normalizedRel.startsWith("figures/") ||
            normalizedRel.startsWith("events/") ||
            normalizedRel.startsWith("world-events/") ||
            normalizedRel.startsWith("calendar-covers/");

        const extMatch = normalizedRel.match(/\.(webp|jpg|jpeg|png)$/i);
        const explicitExt = extMatch ? extMatch[1].toLowerCase() : "";
        const baseNoExt = normalizedRel.replace(/\.(webp|jpg|jpeg|png)$/i, "");
        const exts = explicitExt
            ? [explicitExt, ...["webp", "jpg", "png"].filter((e) => e !== explicitExt)]
            : ["webp", "jpg", "png"];

        const prefix = hasFolderPrefix ? "./assets/images" : basePath;
        return exts.map((ext) => `${prefix}/${baseNoExt}.${ext}`);
    };

    const bindImgWithCandidates = (imgEl, candidates, fallbackSrc = DEFAULT_COVER_IMG, onResolved = null) => {
        if (!imgEl) return;
        const list = Array.isArray(candidates) ? candidates.filter(Boolean) : [];
        let idx = 0;

        const finish = (url) => {
            if (typeof onResolved === "function") onResolved(url);
        };

        const tryNext = () => {
            if (idx >= list.length) {
                imgEl.onload = null;
                imgEl.onerror = null;
                imgEl.src = fallbackSrc;
                finish(fallbackSrc);
                return;
            }
            const nextUrl = list[idx++];
            imgEl.onload = () => finish(imgEl.currentSrc || nextUrl);
            imgEl.onerror = tryNext;
            imgEl.src = nextUrl;

            if (imgEl.complete && imgEl.naturalWidth > 0) {
                finish(imgEl.currentSrc || nextUrl);
            }
        };

        tryNext();
    };

    const resolveFirstWorkingUrl = (candidates, fallbackSrc = DEFAULT_COVER_IMG) =>
        new Promise((resolve) => {
            const list = Array.isArray(candidates) ? candidates.filter(Boolean) : [];
            let idx = 0;

            const tryNext = () => {
                if (idx >= list.length) {
                    resolve(fallbackSrc);
                    return;
                }
                const url = list[idx++];
                const probe = new Image();
                probe.onload = () => resolve(url);
                probe.onerror = tryNext;
                probe.src = url;
            };

            tryNext();
        });

    const extractYoutubeId = (raw) => {
        const str = String(raw || "").trim();
        if (!str) return "";
        if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
        const match = str.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
        return match ? match[1] : "";
    };

    const formatDuration = (seconds) => {
        if (!Number.isFinite(seconds) || seconds <= 0) return "";
        const total = Math.round(seconds);
        const mins = Math.floor(total / 60);
        const secs = total % 60;
        return `${pad(mins)}:${pad(secs)}`;
    };

    // Chuyển khối media của Schema v2 sang định dạng chung cho Gallery Slider & Video Player
    const buildMediaEntryFromV2Item = (item, fallbackFolder, milestoneId = "") => {
        const media = item?.media;
        if (!media || typeof media !== "object") return null;

        const rawFolder = String(media.detail_folder || media.folder || fallbackFolder || "")
            .replace(/^\.?\/?assets\/images\//i, "")
            .replace(/^(figures|events|world-events)\//i, "")
            .replace(/^\/+|\/+$/g, "");

        const rawGallery = Array.isArray(media.gallery) ? media.gallery : [];
        const images = rawGallery
            .map((entry, idx) => {
                if (typeof entry === "string" && entry.trim()) {
                    return {
                        file: entry.trim(),
                        badge: "Tư liệu",
                        caption: `${item.ten || item.name || item.title || "Tư liệu"} - Ảnh ${idx + 1}`,
                    };
                }
                if (entry && typeof entry === "object" && entry.file) {
                    return {
                        file: String(entry.file).trim(),
                        badge: entry.badge || "Tư liệu",
                        caption:
                            entry.caption || `${item.ten || item.name || item.title || "Tư liệu"} - Ảnh ${idx + 1}`,
                    };
                }
                return null;
            })
            .filter(Boolean);

        const rawVideos = Array.isArray(media.videos) ? media.videos : [];
        let videos = rawVideos
            .filter((v) => v && (v.youtubeId || v.src || v.file))
            .map((v) => ({
                ...v,
                file: v.file || "",
                src: v.src || "",
            }));

        // Nếu đang xem từ 1 milestone cụ thể -> đẩy video khớp milestone_id lên đầu
        if (milestoneId && videos.length > 1) {
            videos = [...videos].sort((a, b) => {
                const aMatch = a.milestone_id === milestoneId ? -1 : 0;
                const bMatch = b.milestone_id === milestoneId ? -1 : 0;
                return aMatch - bMatch;
            });
        }

        if (!images.length && !videos.length) return null;
        return { folder: rawFolder || fallbackFolder, images, videos };
    };

    const findItemForDay = (items, targetDay) => {
        if (!items.length) return null;
        const exact = items.find((entry) => entry.viewDay === targetDay);
        if (exact) return exact;

        let nearest = items[0];
        let minDiff = Infinity;
        for (const entry of items) {
            const diff = Math.abs((entry.viewDay || 1) - targetDay);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = entry;
            }
        }
        return nearest;
    };

    const bindKeyboardOpen = (el, handler) => {
        if (!el || typeof handler !== "function") return;
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
        if (!el.hasAttribute("role")) el.setAttribute("role", "button");
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handler();
            }
        });
    };

    // ==================== LIGHTBOX ====================
    const renderLightboxSlide = () => {
        const lightboxImg = document.getElementById("detail-lightbox-img");
        const lightboxCap = document.getElementById("detail-lightbox-caption");
        const prevBtn = document.getElementById("detail-lightbox-prev");
        const nextBtn = document.getElementById("detail-lightbox-next");
        const current = lightboxItems[lightboxIndex];
        if (!lightboxImg || !current) return;

        lightboxImg.src = current.src;
        lightboxImg.alt = current.caption || "Hình ảnh tư liệu lịch sử";

        const multi = lightboxItems.length > 1;
        if (lightboxCap) {
            const counterPrefix = multi ? `[${lightboxIndex + 1}/${lightboxItems.length}] ` : "";
            lightboxCap.textContent = `${counterPrefix}${current.caption || ""}`.trim();
        }
        if (prevBtn) prevBtn.hidden = !multi;
        if (nextBtn) nextBtn.hidden = !multi;
    };

    const openLightbox = (itemsOrSrc, startIndexOrCaption = 0) => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox) return;

        if (Array.isArray(itemsOrSrc)) {
            lightboxItems = itemsOrSrc.filter((it) => it && it.src);
            lightboxIndex = Math.max(0, Math.min(Number(startIndexOrCaption) || 0, lightboxItems.length - 1));
        } else if (itemsOrSrc) {
            lightboxItems = [{ src: itemsOrSrc, caption: String(startIndexOrCaption || "") }];
            lightboxIndex = 0;
        } else {
            return;
        }

        if (!lightboxItems.length) return;

        galleryAutoplayPaused = true;
        lastFocusedBeforeLightbox = document.activeElement;
        renderLightboxSlide();

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "detail-lightbox" } }));
        lightbox.hidden = false;
        document.documentElement.classList.add("is-detail-lightbox-open");
        document.body.classList.add("is-detail-lightbox-open");
        document.getElementById("detail-lightbox-close")?.focus();
    };

    const stepLightbox = (delta) => {
        if (lightboxItems.length <= 1) return;
        lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
    };

    const closeLightbox = ({ restoreFocus = true } = {}) => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        document.documentElement.classList.remove("is-detail-lightbox-open");
        document.body.classList.remove("is-detail-lightbox-open");
        document.body.style.overflow = "";
        galleryAutoplayPaused = false;
        if (restoreFocus && lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
            lastFocusedBeforeLightbox.focus();
            lastFocusedBeforeLightbox = null;
        }
    };

    // ==================== ẢNH HERO (.webp ưu tiên -> .jpg -> .png) ====================
    const setHeroImageWithFallback = (imgEl, candidates, altText) => {
        if (!imgEl) return;
        const figureEl = imgEl.closest(".detail-hero__media");
        const finishLoading = () => figureEl?.classList.remove("is-loading");

        figureEl?.classList.add("is-loading");
        if (altText) imgEl.alt = altText;

        const list = Array.isArray(candidates) ? candidates.filter(Boolean) : [];
        if (!list.length) {
            imgEl.onload = finishLoading;
            imgEl.onerror = finishLoading;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }

        let idx = 0;
        const tryNext = () => {
            if (idx >= list.length) {
                imgEl.onload = finishLoading;
                imgEl.onerror = finishLoading;
                imgEl.src = DEFAULT_COVER_IMG;
                return;
            }
            imgEl.onload = finishLoading;
            imgEl.onerror = tryNext;
            imgEl.src = list[idx++];

            if (imgEl.complete && imgEl.naturalWidth > 0) {
                finishLoading();
            }
        };

        tryNext();
    };

    // ==================== GALLERY SLIDER ====================
    const stopGalleryAutoplay = () => {
        if (galleryAutoplayTimer) {
            clearInterval(galleryAutoplayTimer);
            galleryAutoplayTimer = null;
        }
    };

    const renderMediaGallery = (mediaEntry, mediaType, fallbackTitle) => {
        const sectionEl = document.getElementById("article-gallery-section");
        const gridEl = document.getElementById("article-gallery-grid");
        const counterEl = document.getElementById("gallery-counter");
        const prevBtn = document.getElementById("gallery-prev-btn");
        const nextBtn = document.getElementById("gallery-next-btn");
        if (!sectionEl || !gridEl) return;

        stopGalleryAutoplay();

        const images = Array.isArray(mediaEntry?.images) ? mediaEntry.images.filter((it) => it?.file) : [];
        if (!images.length) {
            gridEl.innerHTML = "";
            sectionEl.hidden = true;
            return;
        }

        const folder = mediaEntry.folder;
        const basePath = `./assets/images/${mediaType}/${folder}`;
        const resolvedSlides = images.map((imgItem, index) => {
            const candidates = buildMediaImageCandidates(basePath, imgItem.file);
            return {
                candidates,
                src: candidates[0] || DEFAULT_COVER_IMG,
                badge: imgItem.badge || "Tư liệu",
                caption: imgItem.caption || `${fallbackTitle} - Ảnh ${index + 1}`,
            };
        });

        sectionEl.hidden = false;
        gridEl.classList.toggle("detail-gallery__grid--single", resolvedSlides.length === 1);

        gridEl.innerHTML = resolvedSlides
            .map((slide, idx) => {
                const safeCap = escapeHtml(slide.caption);
                return `
                    <figure class="detail-gallery__item js-gallery-figure" data-index="${idx}">
                        <img
                            alt="${safeCap}"
                            class="detail-gallery__img js-gallery-img"
                            data-slide-index="${idx}"
                            loading="lazy"
                            decoding="async"
                        />
                        <figcaption class="detail-gallery__caption">
                            <span class="detail-gallery__caption-badge" aria-hidden="true">${escapeHtml(slide.badge)}</span>
                            <span class="detail-gallery__caption-text">${safeCap}</span>
                        </figcaption>
                    </figure>
                `;
            })
            .join("");

        gridEl.querySelectorAll(".js-gallery-img").forEach((img) => {
            const idx = Number(img.dataset.slideIndex) || 0;
            const slide = resolvedSlides[idx];
            if (!slide) return;
            bindImgWithCandidates(img, slide.candidates, DEFAULT_COVER_IMG, (loadedUrl) => {
                slide.src = loadedUrl;
            });
        });

        gridEl.querySelectorAll(".js-gallery-figure").forEach((fig) => {
            const idx = Number(fig.dataset.index) || 0;
            const triggerOpen = () => openLightbox(resolvedSlides, idx);
            fig.onclick = triggerOpen;
            bindKeyboardOpen(fig, triggerOpen);
        });

        const getStepWidth = () => {
            const firstItem = gridEl.querySelector(".detail-gallery__item");
            if (!firstItem) return gridEl.clientWidth * 0.85;
            const style = window.getComputedStyle(gridEl);
            const gap = parseFloat(style.columnGap || style.gap) || 16;
            return firstItem.getBoundingClientRect().width + gap;
        };

        const updateSliderState = () => {
            const step = getStepWidth();
            const currentIdx = step > 0 ? Math.min(resolvedSlides.length, Math.round(gridEl.scrollLeft / step) + 1) : 1;
            if (counterEl) counterEl.textContent = `${currentIdx} / ${resolvedSlides.length}`;

            const atStart = gridEl.scrollLeft <= 4;
            const atEnd = gridEl.scrollLeft + gridEl.clientWidth >= gridEl.scrollWidth - 4;
            if (prevBtn) prevBtn.disabled = atStart && resolvedSlides.length <= 2;
            if (nextBtn) nextBtn.disabled = atEnd && resolvedSlides.length <= 2;
        };

        const slideNext = () => {
            const atEnd = gridEl.scrollLeft + gridEl.clientWidth >= gridEl.scrollWidth - 8;
            if (atEnd) {
                gridEl.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                gridEl.scrollBy({ left: getStepWidth(), behavior: "smooth" });
            }
        };

        const slidePrev = () => {
            const atStart = gridEl.scrollLeft <= 8;
            if (atStart) {
                gridEl.scrollTo({ left: gridEl.scrollWidth, behavior: "smooth" });
            } else {
                gridEl.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
            }
        };

        const startAutoplay = () => {
            stopGalleryAutoplay();
            const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
            if (prefersReduced || resolvedSlides.length <= 1) return;

            galleryAutoplayTimer = setInterval(() => {
                if (!galleryAutoplayPaused && !document.hidden) {
                    slideNext();
                }
            }, 4000);
        };

        if (prevBtn) {
            prevBtn.onclick = () => {
                slidePrev();
                startAutoplay();
            };
        }
        if (nextBtn) {
            nextBtn.onclick = () => {
                slideNext();
                startAutoplay();
            };
        }

        sectionEl.onmouseenter = () => {
            galleryAutoplayPaused = true;
        };
        sectionEl.onmouseleave = () => {
            const lightbox = document.getElementById("detail-lightbox");
            if (!lightbox || lightbox.hidden) galleryAutoplayPaused = false;
        };
        sectionEl.ontouchstart = () => {
            galleryAutoplayPaused = true;
        };
        sectionEl.ontouchend = () => {
            setTimeout(() => {
                galleryAutoplayPaused = false;
            }, 2500);
        };

        gridEl.onscroll = updateSliderState;
        gridEl.scrollTo({ left: 0, behavior: "instant" });
        requestAnimationFrame(updateSliderState);
        startAutoplay();
    };

    // ==================== VIDEO PLAYER (YOUTUBE FACADE + MP4 + HOVER PREVIEW) ====================
    const probeVideoDuration = (videoUrl, badgeEl) => {
        if (!videoUrl || !badgeEl) return;
        const tempVideo = document.createElement("video");
        tempVideo.preload = "metadata";
        tempVideo.muted = true;

        const cleanup = () => {
            tempVideo.onloadedmetadata = null;
            tempVideo.onerror = null;
            tempVideo.removeAttribute("src");
            tempVideo.load();
        };

        tempVideo.onloadedmetadata = () => {
            const formatted = formatDuration(tempVideo.duration);
            if (formatted) {
                badgeEl.textContent = formatted;
                badgeEl.hidden = false;
            }
            cleanup();
        };
        tempVideo.onerror = cleanup;
        tempVideo.src = videoUrl;
    };

    const resolveVideoSrc = (vid, videoBasePath) => {
        if (vid.src) {
            const clean = String(vid.src).trim();
            if (/^https?:\/\//i.test(clean) || clean.startsWith("./") || clean.startsWith("/")) return clean;
            return `./assets/${clean.replace(/^assets\//i, "")}`;
        }
        if (vid.file) return `${videoBasePath}/${appendExt(vid.file, "mp4")}`;
        return "";
    };

    const renderMediaVideos = (mediaEntry, mediaType, fallbackCoverUrl, fallbackTitle) => {
        const sectionEl = document.getElementById("article-video-section");
        const stageEl = document.getElementById("article-video-stage");
        const playerEl = document.getElementById("article-video-player");
        const posterEl = document.getElementById("article-video-poster");
        const embedEl = document.getElementById("article-video-embed");
        const bigPlayBtn = document.getElementById("article-video-big-play");
        const errorBoxEl = document.getElementById("article-video-error");
        const playlistEl = document.getElementById("article-video-playlist");
        const countEl = document.getElementById("article-video-count");
        const indexEl = document.getElementById("article-video-index");
        const titleEl = document.getElementById("article-video-title");
        const prevBtn = document.getElementById("video-prev-btn");
        const nextBtn = document.getElementById("video-next-btn");
        if (!sectionEl || !playerEl || !playlistEl) return;

        const videos = Array.isArray(mediaEntry?.videos)
            ? mediaEntry.videos.filter((v) => v && (v.youtubeId || v.src || v.file))
            : [];

        if (!videos.length) {
            playerEl.pause();
            playerEl.removeAttribute("src");
            playerEl.load();
            if (embedEl) {
                embedEl.innerHTML = "";
                embedEl.hidden = true;
            }
            if (posterEl) posterEl.hidden = true;
            playlistEl.innerHTML = "";
            sectionEl.hidden = true;
            return;
        }

        const folder = mediaEntry.folder;
        const videoBasePath = `./assets/videos/${mediaType}/${folder}`;
        const imageBasePath = `./assets/images/${mediaType}/${folder}`;
        const coverFallbacks =
            fallbackCoverUrl && fallbackCoverUrl !== DEFAULT_COVER_IMG
                ? [fallbackCoverUrl, fallbackCoverUrl.replace(/\.webp$/i, ".jpg")]
                : [];

        const resolvedVideos = videos.map((vid, idx) => {
            const ytId = extractYoutubeId(vid.youtubeId);
            const rawPosterList = vid.poster
                ? buildMediaImageCandidates(imageBasePath, vid.poster)
                : ytId
                  ? [`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`]
                  : [];

            const posterCandidates = [...new Set([...rawPosterList, ...coverFallbacks])];
            const previewSrc = vid.preview
                ? /^https?:\/\//i.test(vid.preview)
                    ? vid.preview
                    : `${imageBasePath}/${appendExt(vid.preview, "webp")}`
                : "";

            return {
                youtubeId: ytId,
                src: resolveVideoSrc(vid, videoBasePath),
                posterCandidates,
                resolvedPoster: posterCandidates[0] || DEFAULT_COVER_IMG,
                preview: previewSrc,
                title: vid.title || `${fallbackTitle} - Video ${idx + 1}`,
                duration: vid.duration || "",
                ratio: vid.ratio === "9:16" ? "9:16" : "16:9",
            };
        });

        sectionEl.hidden = false;
        if (countEl) countEl.textContent = `${resolvedVideos.length} video`;

        let activeVideoIndex = 0;

        const clearYoutubeEmbed = () => {
            if (!embedEl) return;
            embedEl.innerHTML = "";
            embedEl.hidden = true;
        };

        const mountYoutubeFacade = (vid) => {
            if (!embedEl || !vid?.youtubeId) return;
            const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(vid.youtubeId)}?autoplay=1&rel=0&playsinline=1`;
            embedEl.innerHTML = `
                <iframe
                    src="${embedUrl}"
                    title="${escapeHtml(vid.title)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                ></iframe>
            `;
            embedEl.hidden = false;
            if (posterEl) posterEl.hidden = true;
            if (bigPlayBtn) bigPlayBtn.hidden = true;
        };

        const syncPlayButton = () => {
            if (!bigPlayBtn) return;
            const chosen = resolvedVideos[activeVideoIndex];
            const hasError = errorBoxEl && !errorBoxEl.hidden;
            if (hasError || !chosen) {
                bigPlayBtn.hidden = true;
                return;
            }
            if (chosen.youtubeId) {
                bigPlayBtn.hidden = Boolean(embedEl && !embedEl.hidden);
            } else {
                bigPlayBtn.hidden = !playerEl.paused;
            }
        };

        const getPlaylistStep = () => {
            const firstCard = playlistEl.querySelector(".detail-video__item");
            if (!firstCard) return playlistEl.clientWidth * 0.85;
            const style = window.getComputedStyle(playlistEl);
            const gap = parseFloat(style.columnGap || style.gap) || 12;
            return firstCard.getBoundingClientRect().width + gap;
        };

        const updatePlaylistNav = () => {
            const canScroll = playlistEl.scrollWidth > playlistEl.clientWidth + 6;
            if (prevBtn) {
                prevBtn.hidden = !canScroll;
                prevBtn.disabled = playlistEl.scrollLeft <= 4;
            }
            if (nextBtn) {
                nextBtn.hidden = !canScroll;
                nextBtn.disabled = playlistEl.scrollLeft + playlistEl.clientWidth >= playlistEl.scrollWidth - 4;
            }
        };

        const scrollActiveCardIntoView = (idx) => {
            const targetBtn = playlistEl.querySelector(`.detail-video__item[data-video-index="${idx}"]`);
            if (!targetBtn) return;
            const targetLeft = targetBtn.offsetLeft - playlistEl.clientWidth / 2 + targetBtn.clientWidth / 2;
            playlistEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        };

        const selectVideo = (idx, autoPlay = false) => {
            const chosen = resolvedVideos[idx];
            if (!chosen) return;
            activeVideoIndex = idx;

            if (errorBoxEl) {
                errorBoxEl.hidden = true;
                errorBoxEl.innerHTML = "";
            }
            if (stageEl) {
                stageEl.dataset.ratio = chosen.ratio;
            }

            clearYoutubeEmbed();
            playerEl.pause();

            if (chosen.youtubeId) {
                playerEl.hidden = true;
                playerEl.removeAttribute("src");
                playerEl.load();

                if (autoPlay) {
                    mountYoutubeFacade(chosen);
                } else if (posterEl) {
                    posterEl.alt = chosen.title;
                    posterEl.hidden = false;
                    bindImgWithCandidates(posterEl, chosen.posterCandidates, DEFAULT_COVER_IMG, (url) => {
                        chosen.resolvedPoster = url;
                    });
                }
            } else {
                if (posterEl) posterEl.hidden = true;
                playerEl.hidden = false;
                playerEl.poster = chosen.resolvedPoster;
                playerEl.src = chosen.src;
                playerEl.load();

                resolveFirstWorkingUrl(chosen.posterCandidates, DEFAULT_COVER_IMG).then((url) => {
                    chosen.resolvedPoster = url;
                    if (activeVideoIndex === idx) playerEl.poster = url;
                });

                if (autoPlay) {
                    playerEl.play().catch(() => {
                        syncPlayButton();
                    });
                }
            }

            if (indexEl) indexEl.textContent = `Video ${idx + 1} / ${resolvedVideos.length}`;
            if (titleEl) titleEl.textContent = chosen.title;

            playlistEl.querySelectorAll(".detail-video__item").forEach((btn, i) => {
                const isActive = i === idx;
                btn.classList.toggle("is-active", isActive);
                btn.setAttribute("aria-current", isActive ? "true" : "false");
            });

            scrollActiveCardIntoView(idx);
            syncPlayButton();
        };

        const triggerStagePlay = () => {
            const chosen = resolvedVideos[activeVideoIndex];
            if (!chosen) return;
            if (chosen.youtubeId) {
                mountYoutubeFacade(chosen);
            } else {
                playerEl.play().catch(() => {});
            }
        };

        if (bigPlayBtn) bigPlayBtn.onclick = triggerStagePlay;
        if (posterEl) posterEl.onclick = triggerStagePlay;

        playerEl.onplay = syncPlayButton;
        playerEl.onpause = syncPlayButton;
        playerEl.onloadedmetadata = () => {
            const formatted = formatDuration(playerEl.duration);
            const durBadge = playlistEl.querySelector(`[data-duration-index="${activeVideoIndex}"]`);
            if (formatted && durBadge) {
                durBadge.textContent = formatted;
                durBadge.hidden = false;
            }
            syncPlayButton();
        };
        playerEl.onerror = () => {
            const chosen = resolvedVideos[activeVideoIndex];
            if (!chosen || chosen.youtubeId) return;
            if (errorBoxEl) {
                errorBoxEl.innerHTML = `
                    <strong>Không tìm thấy hoặc không phát được file video</strong>
                    <code>${escapeHtml(chosen.src)}</code>
                `;
                errorBoxEl.hidden = false;
            }
            syncPlayButton();
        };
        playerEl.onended = () => {
            if (activeVideoIndex + 1 < resolvedVideos.length) {
                selectVideo(activeVideoIndex + 1, true);
            } else {
                syncPlayButton();
            }
        };

        playlistEl.innerHTML = resolvedVideos
            .map(
                (vid, idx) => `
                <button
                    type="button"
                    class="detail-video__item ${idx === 0 ? "is-active" : ""}"
                    data-video-index="${idx}"
                    role="listitem"
                    aria-current="${idx === 0 ? "true" : "false"}"
                >
                    <div class="detail-video__thumb-wrap">
                        <img
                            alt=""
                            aria-hidden="true"
                            class="detail-video__thumb js-video-thumb"
                            data-thumb-index="${idx}"
                            loading="lazy"
                            decoding="async"
                        />
                        ${
                            vid.ratio === "9:16"
                                ? `<span class="detail-video__ratio-badge" aria-label="Video dọc 9:16">9:16</span>`
                                : ""
                        }
                        ${vid.youtubeId ? `<span class="detail-video__source-badge">YouTube</span>` : ""}
                        <span class="detail-video__play-badge" aria-hidden="true"></span>
                        <span class="detail-video__preview-pill" aria-hidden="true">Xem trước</span>
                        <span
                            class="detail-video__duration"
                            data-duration-index="${idx}"
                            ${vid.duration ? "" : "hidden"}
                        >${escapeHtml(vid.duration)}</span>
                    </div>
                    <div class="detail-video__meta">
                        <span class="detail-video__item-order">Phần ${idx + 1}</span>
                        <strong class="detail-video__item-title">${escapeHtml(vid.title)}</strong>
                    </div>
                </button>
            `,
            )
            .join("");

        playlistEl.querySelectorAll(".js-video-thumb").forEach((img) => {
            const idx = Number(img.dataset.thumbIndex) || 0;
            const vid = resolvedVideos[idx];
            if (!vid) return;
            bindImgWithCandidates(img, vid.posterCandidates, DEFAULT_COVER_IMG, (url) => {
                vid.resolvedPoster = url;
            });
        });

        const canHoverPreview =
            window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches &&
            !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        playlistEl.querySelectorAll(".detail-video__item").forEach((btn) => {
            const idx = Number(btn.dataset.videoIndex) || 0;
            const vid = resolvedVideos[idx];
            const thumbWrap = btn.querySelector(".detail-video__thumb-wrap");
            const thumbImg = btn.querySelector(".js-video-thumb");
            let hoverTimer = null;
            let previewVideoEl = null;

            const stopHoverPreview = () => {
                clearTimeout(hoverTimer);
                hoverTimer = null;
                btn.classList.remove("is-previewing");

                if (previewVideoEl) {
                    previewVideoEl.pause();
                    previewVideoEl.removeAttribute("src");
                    previewVideoEl.load();
                    previewVideoEl.remove();
                    previewVideoEl = null;
                }
                if (vid?.preview && thumbImg && thumbImg.dataset.showingPreview === "true") {
                    thumbImg.dataset.showingPreview = "false";
                    thumbImg.src = vid.resolvedPoster || DEFAULT_COVER_IMG;
                }
            };

            btn.onclick = () => {
                stopHoverPreview();
                selectVideo(idx, true);
            };

            if (canHoverPreview && vid && (vid.preview || (!vid.youtubeId && vid.src))) {
                btn.addEventListener("mouseenter", () => {
                    clearTimeout(hoverTimer);
                    hoverTimer = setTimeout(() => {
                        if (vid.preview && thumbImg) {
                            thumbImg.dataset.showingPreview = "true";
                            thumbImg.src = vid.preview;
                            btn.classList.add("is-previewing");
                            return;
                        }

                        if (!vid.youtubeId && vid.src && thumbWrap) {
                            previewVideoEl = document.createElement("video");
                            previewVideoEl.className = "detail-video__hover-preview";
                            previewVideoEl.muted = true;
                            previewVideoEl.loop = true;
                            previewVideoEl.playsInline = true;
                            previewVideoEl.preload = "metadata";
                            previewVideoEl.setAttribute("aria-hidden", "true");
                            previewVideoEl.src = vid.src;

                            previewVideoEl.onloadedmetadata = () => {
                                if (!previewVideoEl) return;
                                if (previewVideoEl.duration > 3) {
                                    previewVideoEl.currentTime = 1;
                                }
                                previewVideoEl
                                    .play()
                                    .then(() => btn.classList.add("is-previewing"))
                                    .catch(() => stopHoverPreview());
                            };
                            previewVideoEl.onerror = stopHoverPreview;
                            thumbWrap.appendChild(previewVideoEl);
                        }
                    }, 300);
                });

                btn.addEventListener("mouseleave", stopHoverPreview);
            }

            const durBadge = btn.querySelector(`[data-duration-index="${idx}"]`);
            if (idx > 0 && durBadge && !vid?.duration && !vid?.youtubeId && vid?.src) {
                probeVideoDuration(vid.src, durBadge);
            }
        });

        if (prevBtn) {
            prevBtn.onclick = () => playlistEl.scrollBy({ left: -getPlaylistStep(), behavior: "smooth" });
        }
        if (nextBtn) {
            nextBtn.onclick = () => playlistEl.scrollBy({ left: getPlaylistStep(), behavior: "smooth" });
        }

        playlistEl.onscroll = updatePlaylistNav;
        window.addEventListener("resize", updatePlaylistNav);

        selectVideo(0, false);
        requestAnimationFrame(updatePlaylistNav);
    };

    // ==================== SIDEBAR SỰ KIỆN CÙNG THÁNG (SEGMENTED CONTROL) ====================
    const syncPrevNextNavigation = () => {
        if (!allMonthItemsCache.length || !currentSelectedItem || !window.HistoryEngine) return;
        const currentIndex = allMonthItemsCache.findIndex((it) => it.itemKey === currentSelectedItem.itemKey);
        if (currentIndex === -1) return;

        const prevIndex = (currentIndex - 1 + allMonthItemsCache.length) % allMonthItemsCache.length;
        const nextIndex = (currentIndex + 1) % allMonthItemsCache.length;

        document
            .getElementById("detail-prev-item-btn")
            ?.setAttribute(
                "href",
                window.HistoryEngine.buildDetailUrl(allMonthItemsCache[prevIndex], currentEventMonth),
            );
        document
            .getElementById("detail-next-item-btn")
            ?.setAttribute(
                "href",
                window.HistoryEngine.buildDetailUrl(allMonthItemsCache[nextIndex], currentEventMonth),
            );
    };

    const syncSidebarFilterUI = (filterKey) => {
        const safeKey = FILTER_KEYS.includes(filterKey) ? filterKey : "all";
        activeRelatedFilter = safeKey;
        const activeIdx = FILTER_KEYS.indexOf(safeKey);
        const container = document.getElementById("detail-related-filter");
        if (!container) return;

        if (window.BentoPicker?.syncSegmented) {
            window.BentoPicker.syncSegmented(container, activeIdx);
            return;
        }

        container.style.setProperty("--seg-count", String(FILTER_KEYS.length));
        container.style.setProperty("--seg-index", String(activeIdx));
        container.querySelectorAll("[data-related-filter]").forEach((btn, idx) => {
            const isMatch = idx === activeIdx;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-selected", String(isMatch));
        });
    };

    const renderRelatedSidebarList = ({ resetTop = true } = {}) => {
        const relatedCountEl = document.getElementById("related-events-count");
        const relatedListEl = document.getElementById("related-events-list");
        if (!relatedListEl || !window.HistoryEngine) return;

        const filteredItems = allMonthItemsCache.filter((entry) => {
            if (activeRelatedFilter === "vn") return !window.HistoryEngine.isInternationalEntry(entry);
            if (activeRelatedFilter === "intl") return window.HistoryEngine.isInternationalEntry(entry);
            return true;
        });

        if (relatedCountEl) relatedCountEl.textContent = `${filteredItems.length} mục`;

        if (!filteredItems.length) {
            relatedListEl.innerHTML = `
                <div class="detail-sidebar__empty">
                    <p>Chưa có sự kiện ${activeRelatedFilter === "intl" ? "Quốc tế" : "phù hợp"} trong Tháng ${pad(currentEventMonth)}.</p>
                    ${
                        activeRelatedFilter !== "all"
                            ? `<button type="button" class="detail-sidebar__reset-btn" id="detail-reset-filter-btn">Xem tất cả Tháng ${pad(currentEventMonth)}</button>`
                            : ""
                    }
                </div>
            `;
            document.getElementById("detail-reset-filter-btn")?.addEventListener("click", () => {
                syncSidebarFilterUI("all");
                renderRelatedSidebarList();
            });
            return;
        }

        relatedListEl.innerHTML = filteredItems
            .map((item) => {
                const isCurrent = Boolean(currentSelectedItem && item.itemKey === currentSelectedItem.itemKey);
                const href = window.HistoryEngine.buildDetailUrl(item, currentEventMonth);
                return `
                    <a
                        href="${href}"
                        class="detail-sidebar__item ${isCurrent ? "is-current" : ""}"
                        ${isCurrent ? 'aria-current="page"' : ""}
                    >
                        <div class="detail-sidebar__date-box">
                            <small>T${pad(item.viewMonth)}</small>
                            <strong>${pad(item.viewDay)}</strong>
                        </div>
                        <div class="detail-sidebar__item-info">
                            <strong class="detail-sidebar__item-name">${escapeHtml(item.ten || "Sự kiện lịch sử")}</strong>
                            <span class="detail-sidebar__item-occasion">${escapeHtml(item.hien_thi_nhan_dip || "")}</span>
                        </div>
                    </a>
                `;
            })
            .join("");

        if (resetTop) {
            relatedListEl.scrollTop = 0;
        }
    };

    // ==================== SCHEMA V2: TAGS, MILESTONES & LIÊN KẾT 2 CHIỀU ====================
    const renderArticleTags = (item, HE) => {
        const listEl = document.getElementById("article-tags-list");
        if (!listEl) return;
        const tagIds = Array.isArray(item?.tags) ? item.tags.filter(Boolean) : [];
        if (!tagIds.length) {
            listEl.innerHTML = "";
            listEl.hidden = true;
            return;
        }
        listEl.innerHTML = tagIds
            .map((id) => `<li class="detail-hero__tag-item">#${escapeHtml(HE.getTagLabel(id, "vi"))}</li>`)
            .join("");
        listEl.hidden = false;
    };

    const renderFigureMilestones = (item, activeMilestoneId, HE) => {
        const sectionEl = document.getElementById("article-milestones-section");
        const listEl = document.getElementById("article-milestones-list");
        const countEl = document.getElementById("article-milestones-count");
        if (!sectionEl || !listEl) return;

        const milestones = Array.isArray(item?.milestones)
            ? item.milestones.filter((ms) => ms && Number(ms.day) >= 1 && Number(ms.month) >= 1)
            : [];

        if (!milestones.length) {
            listEl.innerHTML = "";
            sectionEl.hidden = true;
            return;
        }

        if (countEl) countEl.textContent = `${milestones.length} mốc`;
        listEl.innerHTML = milestones
            .map((ms) => {
                const msId = ms.id || `${ms.day}-${ms.month}`;
                const isActive = Boolean(activeMilestoneId && activeMilestoneId === msId);
                const dateLabel = `${pad(ms.day)}/${pad(ms.month)}${ms.year ? `/${ms.year}` : ""}`;
                const href = HE.buildDetailUrl(
                    {
                        ...item,
                        _schemaVersion: 2,
                        viewDay: Number(ms.day),
                        viewMonth: Number(ms.month),
                        occasionType: "milestone",
                        milestoneId: msId,
                    },
                    Number(ms.month),
                    Number(ms.day),
                );
                return `
                    <a
                        href="${href}"
                        class="detail-milestones__item ${isActive ? "is-active" : ""}"
                        ${isActive ? 'aria-current="page"' : ""}
                    >
                        <span class="detail-milestones__date">${escapeHtml(dateLabel)}</span>
                        <div class="detail-milestones__content">
                            <strong class="detail-milestones__item-title">${escapeHtml(ms.title || "Mốc lịch sử")}</strong>
                            ${ms.text ? `<p class="detail-milestones__item-desc">${escapeHtml(ms.text)}</p>` : ""}
                        </div>
                    </a>
                `;
            })
            .join("");
        sectionEl.hidden = false;
    };

    const renderRelatedConnections = async (item, isEventCategory, HE) => {
        const sectionEl = document.getElementById("article-relations-section");
        const titleEl = document.getElementById("article-relations-title");
        const countEl = document.getElementById("article-relations-count");
        const gridEl = document.getElementById("article-relations-grid");
        if (!sectionEl || !gridEl || !item) return;

        let cards = [];

        if (isEventCategory) {
            const relatedFigs = await HE.getRelatedFigures(item);
            if (titleEl) titleEl.textContent = "Nhân vật lịch sử liên quan";
            cards = relatedFigs.map((fig) => {
                const refDate = fig.birth?.day ? fig.birth : fig.pinned_date?.day ? fig.pinned_date : fig.death || {};
                const m = Number(refDate.month) || 1;
                const d = Number(refDate.day) || 1;
                const href = HE.buildDetailUrl(
                    {
                        ...fig,
                        _schemaVersion: 2,
                        viewMonth: m,
                        viewDay: d,
                        detailFolder: fig.media?.detail_folder || `figures/${fig.id}`,
                        image_slug: HE.extractCleanSlug(fig.media?.cover || fig.id),
                    },
                    m,
                    d,
                );
                const lifeSpan = [fig.birth?.year, fig.status === "alive" ? "nay" : fig.death?.year]
                    .filter(Boolean)
                    .join(" – ");
                return {
                    href,
                    badge: lifeSpan || "Danh nhân",
                    title: fig.name || fig.id,
                    desc: fig.summary || "",
                };
            });
        } else if (item.id) {
            const relatedEvs = await HE.getRelatedEventsForFigure(item.id);
            if (titleEl) titleEl.textContent = "Sự kiện lịch sử liên quan";
            cards = relatedEvs.map((ev) => {
                const m = Number(ev.date?.month) || 1;
                const d = Number(ev.date?.day) || 1;
                const href = HE.buildDetailUrl(
                    {
                        ...ev,
                        _schemaVersion: 2,
                        viewMonth: m,
                        viewDay: d,
                        detailFolder: ev.media?.detail_folder || `events/${ev.id}`,
                        image_slug: HE.extractCleanSlug(ev.media?.cover || ev.id),
                    },
                    m,
                    d,
                );
                const dateStr = ev.date?.display || `${pad(d)}/${pad(m)}${ev.date?.year ? `/${ev.date.year}` : ""}`;
                return {
                    href,
                    badge: dateStr,
                    title: ev.title || ev.id,
                    desc: ev.caption || ev.summary || "",
                };
            });
        }

        if (!cards.length) {
            gridEl.innerHTML = "";
            sectionEl.hidden = true;
            return;
        }

        if (countEl) countEl.textContent = `${cards.length} mục`;
        gridEl.innerHTML = cards
            .map(
                (c) => `
                    <a href="${c.href}" class="detail-relations__card">
                        <span class="detail-relations__badge">${escapeHtml(c.badge)}</span>
                        <strong class="detail-relations__name">${escapeHtml(c.title)}</strong>
                        ${c.desc ? `<p class="detail-relations__desc">${escapeHtml(c.desc)}</p>` : ""}
                    </a>
                `,
            )
            .join("");
        sectionEl.hidden = false;
    };

    // ==================== KHỞI TẠO TRANG CHI TIẾT ====================
    const initDetailPage = async () => {
        if (!window.HistoryEngine) return;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        const HE = window.HistoryEngine;
        const now = new Date();
        const params = new URLSearchParams(window.location.search);
        const idParam = params.get("id") || "";
        const milestoneParam = params.get("milestone") || "";
        const typeParam = params.get("type") || "figures";
        const folderParam = params.get("folder") || "";
        const slugParam = params.get("slug") || "";
        const occasionParam = params.get("occasion") || "";
        const monthParam = Number(params.get("month")) || now.getMonth() + 1;
        const srcMonthParam = Number(params.get("srcMonth")) || monthParam;
        const dayParam = Number(params.get("day")) || null;
        const targetDay = dayParam || now.getDate();

        currentEventMonth = monthParam;
        allMonthItemsCache = await HE.getMonthItems(monthParam, {
            extraSourceMonths: srcMonthParam !== monthParam ? [srcMonthParam] : [],
        });

        const matchesSlug = (entry) => entry.image_slug === slugParam || entry.slug === slugParam;
        const matchesFolder = (entry) =>
            HE.extractFolderFromSlug(entry.image_slug || entry.slug) === folderParam ||
            String(entry.image_slug || "").startsWith(folderParam);

        currentSelectedItem =
            (idParam &&
                milestoneParam &&
                allMonthItemsCache.find((e) => e.id === idParam && e.milestoneId === milestoneParam)) ||
            (idParam &&
                occasionParam &&
                allMonthItemsCache.find((e) => e.id === idParam && e.occasionType === occasionParam)) ||
            (idParam && dayParam && allMonthItemsCache.find((e) => e.id === idParam && e.viewDay === dayParam)) ||
            (idParam && allMonthItemsCache.find((e) => e.id === idParam)) ||
            (slugParam &&
                occasionParam &&
                allMonthItemsCache.find((entry) => matchesSlug(entry) && entry.occasionType === occasionParam)) ||
            (slugParam &&
                dayParam &&
                allMonthItemsCache.find((entry) => matchesSlug(entry) && entry.viewDay === dayParam)) ||
            (slugParam && allMonthItemsCache.find((entry) => matchesSlug(entry))) ||
            (folderParam &&
                occasionParam &&
                allMonthItemsCache.find((entry) => matchesFolder(entry) && entry.occasionType === occasionParam)) ||
            (folderParam && allMonthItemsCache.find((entry) => matchesFolder(entry))) ||
            findItemForDay(allMonthItemsCache, targetDay) ||
            allMonthItemsCache[0] ||
            null;

        const eventDay = currentSelectedItem?.viewDay || targetDay;
        const eventMonth = currentSelectedItem?.viewMonth || monthParam;
        const coverMonth = currentSelectedItem?.coverMonth || srcMonthParam || eventMonth;
        const currentYear = now.getFullYear();
        const calendarJumpUrl = `./index.html?date=${currentYear}-${pad(eventMonth)}-${pad(eventDay)}`;

        document.getElementById("detail-back-link")?.setAttribute("href", calendarJumpUrl);
        document.getElementById("article-view-on-cal-btn")?.setAttribute("href", calendarJumpUrl);
        syncPrevNextNavigation();

        const mediaType = HE.resolveMediaType(currentSelectedItem, typeParam);
        const isEventCategory = mediaType === "events" || mediaType === "world-events";

        const titleText = currentSelectedItem?.ten || "Sự kiện & Danh nhân lịch sử";
        const occasionText =
            currentSelectedItem?.hien_thi_nhan_dip ||
            `Sự kiện & Nhân vật lịch sử ngày ${pad(eventDay)}/${pad(eventMonth)}`;
        const rawSlug = currentSelectedItem?.image_slug || slugParam;
        const resolvedFolder = currentSelectedItem?.id || HE.extractFolderFromSlug(rawSlug) || folderParam;

        // Ưu tiên truyền nguyên object (Schema v2 đọc thẳng coverPath như figures/nguyen-phu-trong/...)
        const coverCandidates = currentSelectedItem
            ? HE.buildCoverCandidates(currentSelectedItem)
            : HE.buildCoverCandidates(coverMonth, rawSlug);
        const primaryCoverUrl = coverCandidates[0] || DEFAULT_COVER_IMG;

        document.title = `${titleText} - Lịch Phong Thủy`;

        const setElText = (id, txt) => {
            const el = document.getElementById(id);
            if (el) el.textContent = txt ?? "";
        };

        setElText(
            "article-cat-badge",
            mediaType === "world-events" ? "Sự kiện quốc tế" : isEventCategory ? "Sự kiện lịch sử" : "Nhân vật lịch sử",
        );
        setElText("article-date-badge", `Ngày ${pad(eventDay)}/${pad(eventMonth)}`);
        setElText("article-occasion-text", occasionText);
        setElText("article-main-title", titleText);
        setElText(
            "article-type-label",
            mediaType === "world-events"
                ? "Sự kiện Thế giới"
                : isEventCategory
                  ? "Sự kiện Trọng đại"
                  : "Danh nhân Việt Nam",
        );

        const quoteTextEl = document.getElementById("article-quote-text");
        const quoteAuthorEl = document.getElementById("article-quote-author");
        const rawQuote = (currentSelectedItem?.quote || currentSelectedItem?.danh_ngon || "").trim();
        if (quoteTextEl) {
            quoteTextEl.textContent = rawQuote
                ? rawQuote.startsWith('"') || rawQuote.startsWith("“")
                    ? rawQuote
                    : `“${rawQuote}”`
                : `“${occasionText}”`;
        }
        if (quoteAuthorEl) {
            quoteAuthorEl.textContent = `— ${currentSelectedItem?.tac_gia || titleText}`;
        }

        // Đồng bộ 4 Bento Stat Cards theo đúng ngày đang xem
        setElText("article-solar-date", `${pad(eventDay)}/${pad(eventMonth)}/${currentYear}`);

        if (window.LunarEngine) {
            const info = window.LunarEngine.getFullDayInfo(eventDay, eventMonth, currentYear);

            setElText("article-weekday-sub", info.bilingualWeekday);
            setElText("article-lunar-date", `${pad(info.lunarDay)}/${pad(info.lunarMonth)} ${info.yearCanChi}`);
            setElText("article-lunar-month-sub", info.lunarMonthFullLabel);

            const yearZodiacPath = `./assets/icons/zodiac/${info.yearZodiacFile}.svg`;
            document.getElementById("article-year-zodiac-icon")?.setAttribute("src", yearZodiacPath);
            document.getElementById("article-year-zodiac-bg")?.setAttribute("src", yearZodiacPath);

            const dayZodiacPath = `./assets/icons/zodiac/${info.zodiacFile}.svg`;
            document.getElementById("article-day-zodiac-icon")?.setAttribute("src", dayZodiacPath);
            document.getElementById("article-day-zodiac-bg")?.setAttribute("src", dayZodiacPath);
            setElText("article-canchi-date", `Ngày ${info.dayCanChi}`);

            const fortuneSubEl = document.getElementById("article-fortune-sub");
            if (fortuneSubEl) {
                if (info.fortuneStatus === "good") {
                    fortuneSubEl.innerHTML = `${ico("sparkle")} <span>Ngày Hoàng Đạo</span>`;
                } else if (info.fortuneStatus === "bad") {
                    fortuneSubEl.innerHTML = `${ico("rotate-ccw")} <span>Ngày Hắc Đạo</span>`;
                } else {
                    fortuneSubEl.textContent = `Tháng ${info.monthCanChi}`;
                }
            }

            const elIconEl = document.getElementById("article-element-icon");
            if (elIconEl && info.elementInfo?.icon) {
                elIconEl.setAttribute("src", `./assets/icons/${info.elementInfo.icon}`);
                const elKey = String(info.elementInfo.icon)
                    .replace(/\.svg$/i, "")
                    .toLowerCase();
                if (["metal", "wood", "water", "fire", "earth"].includes(elKey)) {
                    elIconEl.classList.add("el-icon");
                    elIconEl.dataset.element = elKey;
                }
            }
            setElText("article-napam-val", info.dayNapAm);
            setElText("article-term-sub", `Tiết ${info.solarTerm} • Trực ${info.trucObj.name}`);
        }

        // Ảnh Hero 16:9 & Lightbox
        const heroImgEl = document.getElementById("article-hero-img");
        const heroFigureEl = document.getElementById("detail-hero-figure");
        setHeroImageWithFallback(heroImgEl, coverCandidates, titleText);

        if (heroFigureEl && heroImgEl) {
            const triggerHeroLightbox = () => openLightbox(heroImgEl.currentSrc || heroImgEl.src, occasionText);
            heroFigureEl.onclick = triggerHeroLightbox;
            bindKeyboardOpen(heroFigureEl, triggerHeroLightbox);
        }

        // Nội dung bài viết
        const rawDesc =
            currentSelectedItem?.mo_ta ||
            currentSelectedItem?.noi_dung ||
            currentSelectedItem?.description ||
            occasionText;
        const bodyEl = document.getElementById("article-body-content");
        if (bodyEl) {
            const paragraphs = String(rawDesc)
                .split(/\n+/)
                .map((p) => p.trim())
                .filter(Boolean);

            bodyEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        }

        // Schema v2 UI: Nhãn lĩnh vực (tags), Mốc sự kiện (milestones) & Liên kết 2 chiều (figure_ids)
        renderArticleTags(currentSelectedItem, HE);
        renderFigureMilestones(currentSelectedItem, milestoneParam, HE);
        renderRelatedConnections(currentSelectedItem, isEventCategory, HE);

        // Media tầng 2: đọc trực tiếp từ Schema v2 (figures.json / events/month-XX.json / world-events.json)
        const matchedMedia = buildMediaEntryFromV2Item(currentSelectedItem, resolvedFolder, milestoneParam);

        renderMediaGallery(matchedMedia, mediaType, titleText);
        renderMediaVideos(matchedMedia, mediaType, primaryCoverUrl, titleText);

        // Nguồn sử liệu (hỗ trợ cả Schema v2 `sources` và fallback cũ)
        const rawSources =
            Array.isArray(currentSelectedItem?.sources) && currentSelectedItem.sources.length
                ? currentSelectedItem.sources
                : Array.isArray(currentSelectedItem?.historical_sources) &&
                    currentSelectedItem.historical_sources.length
                  ? currentSelectedItem.historical_sources
                  : currentSelectedItem?.nguon_su_lieu
                    ? [currentSelectedItem.nguon_su_lieu]
                    : [];

        const sourcesListEl = document.getElementById("article-sources-list");
        if (sourcesListEl) {
            const sourceItemsHtml = rawSources.map((src) => {
                const label =
                    typeof src === "string" ? src : src.ten_nguon || src.title || src.name || "Tài liệu lịch sử";
                const rawUrl = typeof src === "object" && src?.url ? String(src.url).trim() : "";
                const isSafeHttp = /^https?:\/\//i.test(rawUrl);

                return isSafeHttp
                    ? `<li class="detail-sources__item"><a href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`
                    : `<li class="detail-sources__item">${escapeHtml(label)}</li>`;
            });

            // Kiểm tra xem đã có nguồn chính thống hay chưa
            const hasOfficial = rawSources.some((src) => {
                const meta =
                    typeof src === "string"
                        ? src
                        : `${src.type || ""} ${src.name || ""} ${src.title || ""} ${src.ten_nguon || ""} ${src.url || ""}`;
                return /official|chinhphu\.vn|vnanet\.vn|ttxvn|nhandan\.vn|baotang|quochoi\.vn|dangcongsan\.vn|chính phủ|thông tấn xã|bảo tàng/i.test(
                    meta,
                );
            });

            // Tự động bổ sung lời nhắc đối chiếu nếu chưa có nguồn, ít hơn 2 nguồn hoặc chưa có link chính thống
            const noteItemsHtml = [];
            if (rawSources.length === 0) {
                noteItemsHtml.push(
                    `<li class="detail-sources__item detail-sources__item--note"><em>Đang cập nhật tư liệu:</em> Bài viết hiện chưa có danh mục nguồn cụ thể và sẽ sớm được bổ sung.</li>`,
                    `<li class="detail-sources__item detail-sources__item--note"><em>Gợi ý đối chiếu:</em> Nên tham khảo thêm các nguồn uy tín liên quan đến giai đoạn lịch sử này (Cổng TTĐT Chính phủ, TTXVN, Bảo tàng Lịch sử Quốc gia, sách đại cương lịch sử).</li>`,
                );
            } else if (rawSources.length < 2 || !hasOfficial) {
                noteItemsHtml.push(
                    `<li class="detail-sources__item detail-sources__item--note"><em>Lưu ý đối chiếu:</em> Nên tham khảo thêm các nguồn chính thống khác liên quan đến thời kỳ bài viết (Cổng TTĐT Chính phủ, TTXVN, Bảo tàng Lịch sử…).</li>`,
                );
                if (rawSources.length < 2) {
                    noteItemsHtml.push(
                        `<li class="detail-sources__item detail-sources__item--note"><em>Đang bổ sung nguồn:</em> Dữ liệu tham khảo cho mục này sẽ tiếp tục được cập nhật thêm.</li>`,
                    );
                }
            }

            sourcesListEl.innerHTML = [...sourceItemsHtml, ...noteItemsHtml].join("");
        }

        window.dispatchEvent(
            new CustomEvent("detail-rendered", {
                detail: {
                    item: currentSelectedItem,
                    title: titleText,
                    occasion: occasionText,
                    description: rawDesc,
                    coverUrl: primaryCoverUrl,
                    mediaType,
                    folder: resolvedFolder,
                    audioKey: resolvedFolder ? `${mediaType}/${resolvedFolder}` : "",
                    eventDay,
                    eventMonth,
                    sources: rawSources,
                },
            }),
        );

        setElText("related-month-title", `Sự kiện Tháng ${pad(eventMonth)}`);

        const filterWrap = document.getElementById("detail-related-filter");
        filterWrap?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-related-filter]");
            if (!btn) return;
            syncSidebarFilterUI(btn.dataset.relatedFilter || "all");
            renderRelatedSidebarList();
        });

        syncSidebarFilterUI("all");
        renderRelatedSidebarList();

        HE.onAllMonthsHydrated(async () => {
            allMonthItemsCache = await HE.getMonthItems(currentEventMonth);
            syncPrevNextNavigation();
            renderRelatedSidebarList({ resetTop: false });
        });

        const shareTriggerBtn = document.getElementById("detail-copy-link-btn");
        if (shareTriggerBtn) {
            const shareBadgeText = `${
                mediaType === "world-events"
                    ? "Sự kiện quốc tế"
                    : isEventCategory
                      ? "Sự kiện lịch sử"
                      : "Nhân vật lịch sử"
            } • Ngày ${pad(eventDay)}/${pad(eventMonth)}`;

            shareTriggerBtn.setAttribute("aria-haspopup", "dialog");
            shareTriggerBtn.onclick = async () => {
                const payload = {
                    badge: shareBadgeText,
                    title: titleText,
                    text: occasionText,
                    url: window.location.href,
                };
                if (typeof window.BentoUI?.openShareModal === "function") {
                    window.BentoUI.openShareModal(payload);
                    return;
                }
                const copyLabel = document.getElementById("detail-copy-label");
                const copied =
                    typeof window.BentoUI?.copyTextSafe === "function"
                        ? await window.BentoUI.copyTextSafe(payload.url)
                        : await navigator.clipboard
                              .writeText(payload.url)
                              .then(() => true)
                              .catch(() => false);
                if (copyLabel) {
                    copyLabel.textContent = copied ? "Đã sao chép!" : "Chia sẻ";
                    if (copied) {
                        setTimeout(() => {
                            copyLabel.textContent = "Chia sẻ";
                        }, 2000);
                    }
                }
            };
        }

        document.getElementById("detail-lightbox-close")?.addEventListener("click", closeLightbox);
        document.getElementById("detail-lightbox-backdrop")?.addEventListener("click", closeLightbox);
        document.getElementById("detail-lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
        document.getElementById("detail-lightbox-next")?.addEventListener("click", () => stepLightbox(1));

        document.addEventListener("keydown", (e) => {
            const lightbox = document.getElementById("detail-lightbox");
            if (!lightbox || lightbox.hidden) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") stepLightbox(-1);
            if (e.key === "ArrowRight") stepLightbox(1);
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "detail-lightbox") closeLightbox({ restoreFocus: false });
        });
    };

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
