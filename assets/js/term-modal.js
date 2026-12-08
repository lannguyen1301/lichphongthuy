// assets/js/term-modal.js
// Singleton Modal dùng chung (.day-term-modal) cho toàn dự án: Day, Year, Bazi, Utilities
(() => {
    let modalEl = null;
    let lastFocusedEl = null;

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const ensureModalElement = () => {
        if (modalEl && document.body.contains(modalEl)) return modalEl;

        const existing = document.getElementById("shared-term-modal");
        if (existing) {
            modalEl = existing;
            return modalEl;
        }

        const wrapper = document.createElement("div");
        wrapper.innerHTML = `
            <div
                class="day-term-modal"
                id="shared-term-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="shared-term-modal-title"
                hidden
            >
                <div class="day-term-modal__backdrop" data-modal-close aria-hidden="true"></div>
                <div class="day-term-modal__dialog" role="document">
                    <header class="day-term-modal__header">
                        <div class="day-term-modal__title-group">
                            <span class="day-term-modal__category" id="shared-term-modal-category"></span>
                            <h3 class="day-term-modal__title" id="shared-term-modal-title"></h3>
                        </div>
                        <button
                            type="button"
                            class="day-term-modal__close"
                            data-modal-close
                            aria-label="Đóng hộp thoại giải nghĩa"
                            title="Đóng (Esc)"
                        >
                            &#10005;
                        </button>
                    </header>

                    <div class="day-term-modal__body">
                        <div class="day-term-modal__visual" id="shared-term-modal-visual"></div>
                        <div class="day-term-modal__content">
                            <div class="day-term-modal__meta-pills" id="shared-term-modal-pills"></div>
                            <div class="day-term-modal__box">
                                <h4 class="day-term-modal__box-title" id="shared-term-modal-desc-title">
                                    Ý nghĩa &amp; Bản chất cổ học
                                </h4>
                                <p class="day-term-modal__desc" id="shared-term-modal-desc"></p>
                            </div>
                            <div class="day-term-modal__box day-term-modal__box--advice">
                                <h4 class="day-term-modal__box-title" id="shared-term-modal-advice-title">
                                    Lời khuyên ứng dụng &amp; Dưỡng sinh
                                </h4>
                                <p class="day-term-modal__advice" id="shared-term-modal-advice"></p>
                            </div>
                        </div>
                    </div>

                    <footer class="day-term-modal__footer">
                        <button type="button" class="btn day-term-modal__btn-close" data-modal-close>
                            Đóng lại
                        </button>
                        <a href="./utilities.html" class="btn day-term-modal__btn-seo" id="shared-term-modal-cta">
                            <span id="shared-term-modal-cta-label">Xem chi tiết</span>
                            <span aria-hidden="true">&#8594;</span>
                        </a>
                    </footer>
                </div>
            </div>
        `.trim();

        modalEl = wrapper.firstElementChild;
        document.body.appendChild(modalEl);

        modalEl.addEventListener("click", (e) => {
            if (e.target.closest("[data-modal-close]")) close();
        });

        if (!window.__sharedTermModalEscBound) {
            window.__sharedTermModalEscBound = true;
            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && modalEl && !modalEl.hidden) {
                    close();
                }
            });
        }

        return modalEl;
    };

    const close = () => {
        if (!modalEl || modalEl.hidden) return;
        modalEl.hidden = true;
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    };

    const open = ({
        category = "Giải Nghĩa Cổ Học",
        title = "",
        visualHtml = "",
        visualZodiacFilter = false,
        visualDataset = {},
        pills = [],
        descTitle = "Ý nghĩa & Bản chất cổ học",
        desc = "",
        adviceTitle = "Lời khuyên ứng dụng & Dưỡng sinh",
        advice = "",
        ctaLabel = "",
        ctaHref = "",
    } = {}) => {
        const el = ensureModalElement();
        lastFocusedEl = document.activeElement;

        el.querySelector("#shared-term-modal-category").textContent = category;
        el.querySelector("#shared-term-modal-title").textContent = title;
        el.querySelector("#shared-term-modal-desc-title").textContent = descTitle;
        el.querySelector("#shared-term-modal-desc").textContent = desc;
        el.querySelector("#shared-term-modal-advice-title").textContent = adviceTitle;
        el.querySelector("#shared-term-modal-advice").textContent = advice;

        const visualEl = el.querySelector("#shared-term-modal-visual");
        visualEl.className = `day-term-modal__visual${visualZodiacFilter ? " is-zodiac-filtered" : ""}`;
        Object.keys(visualEl.dataset).forEach((k) => delete visualEl.dataset[k]);
        Object.entries(visualDataset || {}).forEach(([k, v]) => {
            if (v) visualEl.dataset[k] = v;
        });
        visualEl.innerHTML = visualHtml;

        const pillsEl = el.querySelector("#shared-term-modal-pills");
        if (typeof pills === "string") {
            pillsEl.innerHTML = pills;
        } else if (Array.isArray(pills)) {
            pillsEl.innerHTML = pills
                .filter(Boolean)
                .map((p) => {
                    const obj = typeof p === "string" ? { text: p } : p;
                    const cls = obj.highlight
                        ? "day-term-modal__pill day-term-modal__pill--highlight"
                        : "day-term-modal__pill";
                    const iconHtml = obj.icon ? `<img src="${escapeHtml(obj.icon)}" alt="" />` : "";
                    return `<span class="${cls}">${iconHtml}<span>${escapeHtml(obj.text)}</span></span>`;
                })
                .join("");
        }

        const ctaEl = el.querySelector("#shared-term-modal-cta");
        const ctaLabelEl = el.querySelector("#shared-term-modal-cta-label");
        if (ctaHref && ctaLabel) {
            ctaEl.hidden = false;
            ctaEl.href = ctaHref;
            ctaLabelEl.textContent = ctaLabel;
        } else {
            ctaEl.hidden = true;
        }

        el.hidden = false;
        document.body.style.overflow = "hidden";
        el.querySelector(".day-term-modal__close")?.focus();
    };

    window.TermModal = { open, close };
})();
