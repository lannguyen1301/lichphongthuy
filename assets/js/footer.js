// assets/js/footer.js
// Chuyên trách Footer (Bento 2 tầng): Đổi nhanh 5 Bản mệnh, Form nhận lịch có trạng thái lỗi/thành công,
// Mở Modal Đổi Ngày & Nút cuộn đầu trang — an toàn khi script.js ghi đè innerHTML sau cache
(() => {
    const syncFooterThemeDots = (activeTheme) => {
        document.querySelectorAll(".footer__element-dot").forEach((dot) => {
            const isMatch = dot.dataset.quickTheme === activeTheme;
            dot.classList.toggle("is-active", isMatch);
            dot.setAttribute("aria-pressed", String(isMatch));
        });
    };

    const initFooter = () => {
        const footer = document.getElementById("footer");
        const topTier = footer?.querySelector(".footer__top-tier");
        if (!footer || !topTier) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        syncFooterThemeDots(activeTheme);

        // Gắn cờ lên nút con bên trong (topTier) để tự re-bind nếu script.js cập nhật lại footer.innerHTML
        if (topTier.dataset.footerBound === "true") return;
        topTier.dataset.footerBound = "true";

        const yearEl = document.getElementById("footer-year");
        if (yearEl) {
            const currentYear = String(new Date().getFullYear());
            yearEl.textContent = currentYear;
            yearEl.setAttribute("datetime", currentYear);
        }

        footer.querySelectorAll(".footer__element-dot").forEach((dot) => {
            dot.addEventListener("click", () => {
                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(dot.dataset.quickTheme);
                }
            });
        });

        const scrollTopBtn = footer.querySelector('[data-footer-action="scroll-top"]');
        scrollTopBtn?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        const converterBtn = footer.querySelector('[data-footer-action="open-converter"]');
        converterBtn?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") {
                window.openConverterModal(true);
            } else {
                document.getElementById("widget-trigger-btn")?.click();
            }
        });

        const newsletterForm = document.getElementById("footer-newsletter-form");
        const emailInput = document.getElementById("footer-email");
        const feedbackEl = document.getElementById("footer-form-feedback");

        const setFeedback = (message, status) => {
            if (!feedbackEl) return;
            feedbackEl.hidden = !message;
            feedbackEl.textContent = message;
            feedbackEl.classList.remove("footer__feedback--success", "footer__feedback--error");
            if (status) feedbackEl.classList.add(`footer__feedback--${status}`);
        };

        emailInput?.addEventListener("input", () => {
            if (emailInput.getAttribute("aria-invalid") === "true") {
                emailInput.setAttribute("aria-invalid", "false");
                setFeedback("", null);
            }
        });

        newsletterForm?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!emailInput) return;

            const value = emailInput.value.trim();
            if (!value || !emailInput.checkValidity()) {
                emailInput.setAttribute("aria-invalid", "true");
                setFeedback("Vui lòng nhập địa chỉ email hợp lệ!", "error");
                emailInput.focus();
                return;
            }

            emailInput.setAttribute("aria-invalid", "false");
            setFeedback("Đăng ký nhận lịch ngày tốt thành công!", "success");
            emailInput.value = "";
        });
    };

    window.addEventListener("theme-changed", (e) => {
        if (e.detail?.theme) syncFooterThemeDots(e.detail.theme);
    });

    document.addEventListener("DOMContentLoaded", initFooter);
    window.addEventListener("template-loaded", initFooter);

    if (
        !/sign-(in|up)\.html$/i.test(window.location.pathname) &&
        !document.querySelector('script[src*="pwa-install.js"]')
    ) {
        const s = document.createElement("script");
        s.src = "./assets/js/pwa-install.js";
        s.defer = true;
        document.body.appendChild(s);
    }
})();
