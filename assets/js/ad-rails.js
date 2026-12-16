// assets/js/ad-rails.js
// Điều phối 2 thanh Sticky Ad Rails (Banner / Video dọc 9:16 / Promo nội bộ)
(() => {
    const STORAGE_PREFIX = "lpt_ad_rail_closed_";

    // Cấu hình nội dung 2 cột — sau này chỉ cần đổi type sang "image" hoặc "video" khi có banner/video đối tác
    const AD_CONFIG = {
        left: {
            type: "promo", // "promo" | "image" | "video"
            title: "Lập Lá Số Bát Tự 2026",
            desc: "Khám phá Dụng Thần, Ngũ Hành khuyết & đại vận cá nhân.",
            cta: "Xem lá số ngay",
            href: "./bazi.html",
            // mediaSrc: "./assets/images/ads/banner-left.webp",
            // posterSrc: "./assets/images/ads/poster-left.webp",
        },
        right: {
            type: "promo", // "promo" | "image" | "video"
            title: "Tra Cứu 24 Tiết Khí & Giờ Tốt",
            desc: "Chọn ngày Hoàng Đạo, hướng xuất hành Tài Thần mỗi ngày.",
            cta: "Mở Lịch Năm",
            href: "./year.html",
            // mediaSrc: "./assets/videos/ads/promo-right.mp4",
            // posterSrc: "./assets/images/ads/poster-right.webp",
        },
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const renderSlotContent = (slotKey, cfg) => {
        const container = document.getElementById(`ad-slot-${slotKey}`);
        if (!container || !cfg) return;

        const safeHref = escapeHtml(cfg.href || "#!");
        const isExternal = /^https?:\/\//i.test(cfg.href || "");
        const linkAttrs = isExternal ? 'target="_blank" rel="noopener noreferrer sponsored"' : "";

        if (cfg.type === "video" && cfg.mediaSrc) {
            container.innerHTML = `
                <div class="ad-rail__media">
                    <video
                        class="js-ad-rail-video"
                        src="${escapeHtml(cfg.mediaSrc)}"
                        ${cfg.posterSrc ? `poster="${escapeHtml(cfg.posterSrc)}"` : ""}
                        autoplay
                        muted
                        loop
                        playsinline
                        preload="metadata"
                    ></video>
                    <button type="button" class="ad-rail__mute-btn js-ad-mute-btn" aria-label="Bật hoặc tắt tiếng">
                        Tắt tiếng
                    </button>
                </div>
                <a href="${safeHref}" class="ad-rail__link" ${linkAttrs}>
                    <strong class="ad-rail__title">${escapeHtml(cfg.title)}</strong>
                    ${cfg.desc ? `<span class="ad-rail__desc">${escapeHtml(cfg.desc)}</span>` : ""}
                    <span class="ad-rail__cta">${escapeHtml(cfg.cta || "Tìm hiểu thêm")}</span>
                </a>
            `;

            const videoEl = container.querySelector(".js-ad-rail-video");
            const muteBtn = container.querySelector(".js-ad-mute-btn");
            if (videoEl && muteBtn) {
                muteBtn.onclick = (e) => {
                    e.stopPropagation();
                    videoEl.muted = !videoEl.muted;
                    muteBtn.textContent = videoEl.muted ? "Tắt tiếng" : "Có tiếng";
                };
            }
            return;
        }

        if (cfg.type === "image" && cfg.mediaSrc) {
            container.innerHTML = `
                <a href="${safeHref}" class="ad-rail__link" ${linkAttrs}>
                    <div class="ad-rail__media">
                        <img src="${escapeHtml(cfg.mediaSrc)}" alt="${escapeHtml(cfg.title)}" loading="lazy" decoding="async" />
                    </div>
                    <strong class="ad-rail__title">${escapeHtml(cfg.title)}</strong>
                    ${cfg.desc ? `<span class="ad-rail__desc">${escapeHtml(cfg.desc)}</span>` : ""}
                    <span class="ad-rail__cta">${escapeHtml(cfg.cta || "Xem chi tiết")}</span>
                </a>
            `;
            return;
        }

        container.innerHTML = `
            <a href="${safeHref}" class="ad-rail__link" ${linkAttrs}>
                <div class="ad-rail__promo-box">
                    <strong>${escapeHtml(cfg.title)}</strong>
                    <span>${escapeHtml(cfg.desc)}</span>
                </div>
                <span class="ad-rail__cta">${escapeHtml(cfg.cta || "Khám phá")}</span>
            </a>
        `;
    };

    const initAdRails = () => {
        const root = document.getElementById("ad-rails");
        if (!root || root.dataset.bound === "true") return;
        root.dataset.bound = "true";

        ["left", "right"].forEach((side) => {
            const railEl = document.getElementById(`ad-rail-${side}`);
            if (!railEl) return;

            let isClosed = false;
            try {
                isClosed = sessionStorage.getItem(`${STORAGE_PREFIX}${side}`) === "1";
            } catch (e) {
                isClosed = false;
            }

            if (isClosed) {
                railEl.hidden = true;
                return;
            }

            renderSlotContent(side, AD_CONFIG[side]);
        });

        root.addEventListener("click", (e) => {
            const closeBtn = e.target.closest("[data-ad-close]");
            if (!closeBtn) return;
            const side = closeBtn.dataset.adClose;
            const railEl = document.getElementById(`ad-rail-${side}`);
            if (!railEl) return;

            railEl.querySelectorAll("video").forEach((v) => v.pause());
            railEl.hidden = true;
            try {
                sessionStorage.setItem(`${STORAGE_PREFIX}${side}`, "1");
            } catch (err) {
                // Bỏ qua nếu trình duyệt chặn storage
            }
        });

        document.addEventListener("visibilitychange", () => {
            root.querySelectorAll(".js-ad-rail-video").forEach((v) => {
                if (document.hidden) v.pause();
                else v.play().catch(() => {});
            });
        });
    };

    document.addEventListener("DOMContentLoaded", initAdRails);
    window.addEventListener("template-loaded", initAdRails);
})();
