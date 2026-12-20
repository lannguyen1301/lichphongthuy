```js
// assets/js/detail.js
// Chuyên trách trang Chi Tiết Sự Kiện / Danh Nhân (detail.html)
// - Kết nối HistoryEngine (Cách A): hiển thị đúng ngữ cảnh Ngày sinh / Ngày mất (kể cả chéo tháng)
// - Tự dò ảnh ưu tiên .webp -> .jpg -> .png cho Hero, Gallery & Video Poster (đồng bộ Lightbox)
// - YouTube Facade (click-to-play) song song MP4 local + Hover Preview + Gallery Slider
// - Segmented Control trượt mượt cho bộ lọc Sidebar (Tất cả / Việt Nam / Quốc tế)
// - Phát sự kiện "detail-rendered" cho module SEO (seo-meta.js) & Trình đọc 2 giọng (tts-reader.js)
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
    let activeRelatedFilter = "all"; // "all" | "vn" | "intl"
    let lastFocusedBeforeLightbox = null;

    const mediaManifestCache = new Map();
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

    // Tạo danh sách ứng viên ảnh: ưu tiên đuôi ghi sẵn (nếu có), sau đó lần lượt .webp -> .jpg -> .png
    const buildMediaImageCandidates = (basePath, fileName) => {
        const clean = String(fileName || "").trim();
        if (!clean) return [];
        if (/^https?:\/\//i.test(clean) || clean.startsWith("data:")) return [clean];

        const extMatch = clean.match(/\.(webp|jpg|jpeg|png)$/i);
        const explicitExt = extMatch ? extMatch[1].toLowerCase() : "";
        const baseNoExt = clean.replace(/\.(webp|jpg|jpeg|png)$/i, "");
        const exts = explicitExt
            ? [explicitExt, ...["webp", "jpg", "png"].filter((e) => e !== explicitExt)]
            : ["webp", "jpg", "png"];

        return exts.map((ext) => `${basePath}/${baseNoExt}.${ext}`);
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

    const fetchMediaManifest = async (mediaType) => {
        if (!["figures", "events", "world-events"].includes(mediaType)) return [];
        if (mediaManifestCache.has(mediaType)) return mediaManifestCache.get(mediaType);

        try {
            const res = await fetch(`./api/media/${mediaType}.json`);
            if (!res.ok) {
                mediaManifestCache.set(mediaType, []);
                return [];
            }
            const data = await res.json();
            const list = Array.isArray(data) ? data : [];
            mediaManifestCache.set(mediaType, list);
            return list;
        } catch (err) {
            mediaManifestCache.set(mediaType, []);
            return [];
        }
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

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        document.getElementById("detail-lightbox-close")?.focus();
    };

    const stepLightbox = (delta) => {
        if (lightboxItems.length <= 1) return;
        lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
    };

    const closeLightbox = () => {
        const lightbox = document.getElementById("detail-lightbox");
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        document.body.style.overflow = "";
        galleryAutoplayPaused = false;
        if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
            lastFocusedBeforeLightbox.focus();
            lastFocusedBeforeLightbox = null;
        }
    };

    // ==================== ẢNH HERO (.webp ưu tiên -> .jpg) ====================
    const setHeroImageWithFallback = (imgEl, coverMonth, imageSlug, altText) => {
        if (!imgEl) return;
        const figureEl = imgEl.closest(".detail-hero__media");
        const finishLoading = () => figureEl?.classList.remove("is-loading");

        figureEl?.classList.add("is-loading");
        if (altText) imgEl.alt = altText;

        const candidates = window.HistoryEngine?.buildCoverCandidates(coverMonth, imageSlug) || [];
        if (!candidates.length) {
            imgEl.onload = finishLoading;
            imgEl.onerror = finishLoading;
            imgEl.src = DEFAULT_COVER_IMG;
            return;
        }

        let idx = 0;
        const tryNext = () => {
            if (idx >= candidates.length) {
                imgEl.onload = finishLoading;
                imgEl.onerror = finishLoading;
                imgEl.src = DEFAULT_COVER_IMG;
                return;
            }
            imgEl.onload = finishLoading;
            imgEl.onerror = tryNext;
            imgEl.src = candidates[idx++];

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
            ? mediaEntry.videos.filter((v) => v && (v.youtubeId || v.file))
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
                src: vid.file ? `${videoBasePath}/${appendExt(vid.file, "mp4")}` : "",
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

    const renderRelatedSidebarList = ({ autoScroll = true } = {}) => {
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

        if (autoScroll) {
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
        }
    };

    // ==================== KHỞI TẠO TRANG CHI TIẾT ====================
    const initDetailPage = async () => {
        if (!window.HistoryEngine) return;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        const HE = window.HistoryEngine;
        const now = new Date();
        const params = new URLSearchParams(window.location.search);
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
        const resolvedFolder = HE.extractFolderFromSlug(rawSlug) || folderParam;
        const coverCandidates = HE.buildCoverCandidates(coverMonth, rawSlug);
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

        // Đồng bộ 4 Bento Stat Cards theo đúng ngày đang xem (ví dụ 16/12 nếu đang xem ngày mất)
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

        // Ảnh Hero 16:9 & Lightbox (trỏ đúng coverMonth gốc)
        const heroImgEl = document.getElementById("article-hero-img");
        const heroFigureEl = document.getElementById("detail-hero-figure");
        setHeroImageWithFallback(heroImgEl, coverMonth, rawSlug, titleText);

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

        // Media tầng 2 (Gallery Slider + Video Playlist)
        const mediaManifest = await fetchMediaManifest(mediaType);
        const matchedMedia =
            mediaManifest.find((entry) => entry?.folder === resolvedFolder) ||
            (folderParam ? mediaManifest.find((entry) => entry?.folder === folderParam) : null) ||
            null;

        renderMediaGallery(matchedMedia, mediaType, titleText);
        renderMediaVideos(matchedMedia, mediaType, primaryCoverUrl, titleText);

        // Nguồn sử liệu
        const sources = Array.isArray(currentSelectedItem?.historical_sources)
            ? currentSelectedItem.historical_sources
            : currentSelectedItem?.nguon_su_lieu
              ? [currentSelectedItem.nguon_su_lieu]
              : ["Đại cương Lịch sử Việt Nam", "Bảo tàng Lịch sử Quốc gia Việt Nam"];
        const sourcesListEl = document.getElementById("article-sources-list");
        if (sourcesListEl) {
            sourcesListEl.innerHTML = sources
                .map((src) => {
                    const label =
                        typeof src === "string" ? src : src.ten_nguon || src.title || src.name || "Tài liệu lịch sử";
                    const rawUrl = typeof src === "object" && src?.url ? String(src.url).trim() : "";
                    const isSafeHttp = /^https?:\/\//i.test(rawUrl);

                    return isSafeHttp
                        ? `<li class="detail-sources__item"><a href="${escapeHtml(rawUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`
                        : `<li class="detail-sources__item">${escapeHtml(label)}</li>`;
                })
                .join("");
        }

        // Phát dữ liệu bài viết cho module SEO (seo-meta.js) & Trình đọc TTS 2 giọng (tts-reader.js)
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
                    sources,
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

        // Cập nhật bổ sung sidebar + nút Trước/Sau sau khi Cách A nạp ngầm xong 11 tháng còn lại
        HE.onAllMonthsHydrated(async () => {
            allMonthItemsCache = await HE.getMonthItems(currentEventMonth);
            syncPrevNextNavigation();
            renderRelatedSidebarList({ autoScroll: false });
        });

        if (typeof App.bindShareButton === "function") {
            App.bindShareButton("detail-copy-link-btn", "detail-copy-label");
        } else {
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
```
