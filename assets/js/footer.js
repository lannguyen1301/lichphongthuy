// assets/js/footer.js
// Chuyên trách Footer (Bento 2 tầng): Đổi nhanh 5 Bản mệnh, Form nhận lịch có trạng thái lỗi/thành công,
// Mở Modal Đổi Ngày & Nút cuộn đầu trang — tương thích nạp động qua template-loaded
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
        if (!footer || !footer.querySelector(".footer__top-tier")) return;

        const activeTheme = document.documentElement.getAttribute("data-theme") || "earth";
        syncFooterThemeDots(activeTheme);

        // Chặn gắn trùng listener khi nhiều template cùng phát sự kiện template-loaded
        if (footer.dataset.footerBound === "true") return;
        footer.dataset.footerBound = "true";

        // Cập nhật năm hiện tại ở thanh bản quyền
        const yearEl = document.getElementById("footer-year");
        if (yearEl) {
            const currentYear = String(new Date().getFullYear());
            yearEl.textContent = currentYear;
            yearEl.setAttribute("datetime", currentYear);
        }

        // 1. Đổi nhanh 5 Bản mệnh Ngũ Hành
        footer.querySelectorAll(".footer__element-dot").forEach((dot) => {
            dot.addEventListener("click", () => {
                if (typeof window.setFengShuiTheme === "function") {
                    window.setFengShuiTheme(dot.dataset.quickTheme);
                }
            });
        });

        // 2. Cuộn mượt lên đầu trang
        const scrollTopBtn = footer.querySelector('[data-footer-action="scroll-top"]');
        scrollTopBtn?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        // 3. Mở Modal Đổi Ngày Âm ⇄ Dương
        const converterBtn = footer.querySelector('[data-footer-action="open-converter"]');
        converterBtn?.addEventListener("click", () => {
            if (typeof window.openConverterModal === "function") {
                window.openConverterModal(true);
            } else {
                document.getElementById("widget-trigger-btn")?.click();
            }
        });

        // 4. Xử lý Form nhận lịch ngày tốt (Phân biệt màu lỗi / thành công + aria-invalid)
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
})();
