// assets/js/app-utils.js
// Thư viện helper dùng chung cho toàn bộ trang chi tiết & tiện ích (window.AppUtils)
(() => {
    const pad = (n, len = 2) => String(n ?? 0).padStart(len, "0");

    const setText = (target, text) => {
        const el = typeof target === "string" ? document.getElementById(target) : target;
        if (el) el.textContent = text ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const resolveAssetUrl = (basePath, ext = "webp") => {
        if (!basePath) return "";
        const raw = String(basePath).trim();
        const normalized = raw.startsWith("/") ? `.${raw}` : raw;
        if (/\.svg$/i.test(normalized)) return normalized;
        return `${normalized.replace(/\.(png|webp|jpe?g)$/i, "")}.${ext}`;
    };

    const scrollActiveIntoView = (container, selector = ".is-current") => {
        const listEl = typeof container === "string" ? document.getElementById(container) : container;
        if (!listEl) return;
        const activeItem = listEl.querySelector(selector);
        if (!activeItem) return;

        const topPos = activeItem.offsetTop - listEl.offsetTop - listEl.clientHeight / 2 + activeItem.clientHeight / 2;
        listEl.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
    };

    const bindActivateKey = (target, handler) => {
        const el = typeof target === "string" ? document.getElementById(target) : target;
        if (!el || typeof handler !== "function") return;

        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handler(e);
            }
        });
    };

    const copyText = async (text) => {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        return ok;
    };

    const bindShareButton = (
        btnId,
        labelId,
        { copiedText = "Đã sao chép!", defaultText = "Chia sẻ", delay = 2000 } = {},
    ) => {
        const btn = document.getElementById(btnId);
        const label = document.getElementById(labelId);
        if (!btn) return;

        let timer = null;
        btn.addEventListener("click", async () => {
            try {
                await copyText(window.location.href);
                if (label) {
                    label.textContent = copiedText;
                    clearTimeout(timer);
                    timer = setTimeout(() => {
                        label.textContent = defaultText;
                    }, delay);
                }
            } catch (err) {
                // Trình duyệt chặn quyền clipboard
            }
        });
    };

    const createLightbox = ({
        lightboxId = "detail-lightbox",
        imgId = "detail-lightbox-img",
        captionId = "detail-lightbox-caption",
        closeId = "detail-lightbox-close",
        backdropId = "detail-lightbox-backdrop",
    } = {}) => {
        let lastFocused = null;

        const close = () => {
            const lightbox = document.getElementById(lightboxId);
            if (!lightbox || lightbox.hidden) return;
            lightbox.hidden = true;
            document.body.style.overflow = "";
            if (lastFocused && typeof lastFocused.focus === "function") {
                lastFocused.focus();
                lastFocused = null;
            }
        };

        const open = (imgSrc, captionText = "", { reversed = false, defaultAlt = "Hình ảnh phóng to" } = {}) => {
            const lightbox = document.getElementById(lightboxId);
            const imgEl = document.getElementById(imgId);
            const capEl = document.getElementById(captionId);
            if (!lightbox || !imgEl || !imgSrc) return;

            lastFocused = document.activeElement;
            imgEl.src = imgSrc;
            imgEl.alt = captionText || defaultAlt;
            imgEl.classList.toggle("is-reversed", Boolean(reversed));
            if (capEl) capEl.textContent = captionText;

            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
            document.getElementById(closeId)?.focus();
        };

        document.getElementById(closeId)?.addEventListener("click", close);
        document.getElementById(backdropId)?.addEventListener("click", close);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
        });

        return { open, close };
    };

    window.AppUtils = Object.freeze({
        pad,
        setText,
        escapeHtml,
        resolveAssetUrl,
        scrollActiveIntoView,
        bindActivateKey,
        copyText,
        bindShareButton,
        createLightbox,
    });
})();
