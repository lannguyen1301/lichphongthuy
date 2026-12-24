// assets/js/bento-ui.js
// Bộ Shared UI Components chuẩn Bento (Đợt 1) — expose qua window.BentoUI
// - Sliding Pill Engine dùng chung (initSlidingPills, syncPill)
// - Gender Toggle Nam / Nữ (initGenderToggle)
// - Social Share Modal & copyTextSafe (tương thích trực tiếp detail.js, bazi.html, tuvi.html...)
// - Bộ dữ liệu & helper 12 Canh Giờ + Ngày/Tháng/Năm chuẩn bazi.html
(() => {
    const CANH_GIO_LIST = [
        { index: 0, chi: "Tý", label: "Giờ Tý", range: "23:00 – 01:00", hour: 0 },
        { index: 1, chi: "Sửu", label: "Giờ Sửu", range: "01:00 – 03:00", hour: 2 },
        { index: 2, chi: "Dần", label: "Giờ Dần", range: "03:00 – 05:00", hour: 4 },
        { index: 3, chi: "Mão", label: "Giờ Mão", range: "05:00 – 07:00", hour: 6 },
        { index: 4, chi: "Thìn", label: "Giờ Thìn", range: "07:00 – 09:00", hour: 8 },
        { index: 5, chi: "Tỵ", label: "Giờ Tỵ", range: "09:00 – 11:00", hour: 10 },
        { index: 6, chi: "Ngọ", label: "Giờ Ngọ", range: "11:00 – 13:00", hour: 12 },
        { index: 7, chi: "Mùi", label: "Giờ Mùi", range: "13:00 – 15:00", hour: 14 },
        { index: 8, chi: "Thân", label: "Giờ Thân", range: "15:00 – 17:00", hour: 16 },
        { index: 9, chi: "Dậu", label: "Giờ Dậu", range: "17:00 – 19:00", hour: 18 },
        { index: 10, chi: "Tuất", label: "Giờ Tuất", range: "19:00 – 21:00", hour: 20 },
        { index: 11, chi: "Hợi", label: "Giờ Hợi", range: "21:00 – 23:00", hour: 22 },
    ];

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    // ==================== 1. SLIDING PILL ENGINE ====================
    const pillGroups = new Set();

    const syncPill = (container, activeItem = null, { animate = true } = {}) => {
        if (!container) return;
        const indicator = container.querySelector(":scope > .bento-pills__indicator");
        const target =
            activeItem ||
            container.querySelector(
                ":scope > .bento-pills__item.is-active, :scope > .bento-pills__item[aria-selected='true'], :scope > .bento-pills__item[aria-checked='true'], :scope > .bento-pills__item[aria-pressed='true']",
            ) ||
            container.querySelector(":scope > .bento-pills__item");

        if (!indicator || !target) return;

        const x = target.offsetLeft;
        const w = target.offsetWidth;
        if (w <= 0) return;

        const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if (!animate || prefersReduced) {
            indicator.classList.remove("is-animated");
        }
        indicator.style.setProperty("--pill-x", `${x}px`);
        indicator.style.setProperty("--pill-w", `${w}px`);
        indicator.classList.add("is-visible");

        if (animate && !prefersReduced) {
            indicator.classList.add("is-animated");
        }
    };

    const enhancePillContainer = (container) => {
        if (!container || container.dataset.pillBound === "true") return;
        container.dataset.pillBound = "true";
        container.classList.add("bento-pills", "has-pill-indicator");

        let indicator = container.querySelector(":scope > .bento-pills__indicator");
        if (!indicator) {
            indicator = document.createElement("span");
            indicator.className = "bento-pills__indicator";
            indicator.setAttribute("aria-hidden", "true");
            container.prepend(indicator);
        }

        // Đặt vị trí ban đầu không giật, bật animation sau frame đầu tiên
        syncPill(container, null, { animate: false });
        requestAnimationFrame(() => {
            indicator.classList.add("is-animated");
        });

        container.addEventListener("click", (e) => {
            const btn = e.target.closest(".bento-pills__item");
            if (!btn || btn.parentElement !== container) return;

            container.querySelectorAll(":scope > .bento-pills__item").forEach((el) => {
                const isActive = el === btn;
                el.classList.toggle("is-active", isActive);
                if (el.hasAttribute("aria-selected")) el.setAttribute("aria-selected", String(isActive));
                if (el.hasAttribute("aria-checked")) el.setAttribute("aria-checked", String(isActive));
                if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", String(isActive));
            });

            syncPill(container, btn, { animate: true });
        });

        pillGroups.add(container);
    };

    const initSlidingPills = (root = document) => {
        root.querySelectorAll("[data-sliding-pill], .bento-pills").forEach(enhancePillContainer);
    };

    const resyncAllPills = () => {
        pillGroups.forEach((container) => {
            if (!document.contains(container)) {
                pillGroups.delete(container);
                return;
            }
            syncPill(container, null, { animate: false });
        });
    };

    // ==================== 2. GENDER TOGGLE (NAM / NỮ) ====================
    const initGenderToggle = (container, { value = "male", onChange = null } = {}) => {
        if (!container) return null;

        const maleVal = container.dataset.maleValue || "male";
        const femaleVal = container.dataset.femaleValue || "female";
        const inputSelector = container.dataset.targetInput || "";
        const hiddenInput = inputSelector ? document.querySelector(inputSelector) : null;
        const initialVal = hiddenInput?.value || container.dataset.value || value || maleVal;

        if (!container.querySelector(".bento-gender__btn")) {
            container.classList.add("bento-pills", "bento-pills--full", "bento-gender");
            container.setAttribute("role", "radiogroup");
            container.innerHTML = `
                <button
                    type="button"
                    role="radio"
                    class="bento-pills__item bento-gender__btn ${initialVal === maleVal ? "is-active" : ""}"
                    data-gender-value="${escapeHtml(maleVal)}"
                    aria-checked="${initialVal === maleVal ? "true" : "false"}"
                >
                    <span class="bento-gender__symbol" aria-hidden="true">
                        <img src="./assets/icons/ui/gender-male.svg" alt="" class="bento-gender__icon" />
                    </span>
                    <span>Nam</span>
                </button>
                <button
                    type="button"
                    role="radio"
                    class="bento-pills__item bento-gender__btn ${initialVal === femaleVal ? "is-active" : ""}"
                    data-gender-value="${escapeHtml(femaleVal)}"
                    aria-checked="${initialVal === femaleVal ? "true" : "false"}"
                >
                    <span class="bento-gender__symbol" aria-hidden="true">
                        <img src="./assets/icons/ui/gender-female.svg" alt="" class="bento-gender__icon" />
                    </span>
                    <span>Nữ</span>
                </button>
            `;
        }

        enhancePillContainer(container);

        const setValue = (nextVal, { emit = false } = {}) => {
            const targetBtn =
                container.querySelector(`[data-gender-value="${CSS.escape(String(nextVal))}"]`) ||
                container.querySelector(".bento-gender__btn");
            if (!targetBtn) return;

            const resolvedVal = targetBtn.dataset.genderValue;
            container.dataset.value = resolvedVal;
            container.querySelectorAll(".bento-gender__btn").forEach((btn) => {
                const isMatch = btn === targetBtn;
                btn.classList.toggle("is-active", isMatch);
                btn.setAttribute("aria-checked", String(isMatch));
            });
            syncPill(container, targetBtn, { animate: true });

            if (hiddenInput) {
                hiddenInput.value = resolvedVal;
                if (emit) hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));
            }
            if (emit) {
                container.dispatchEvent(new CustomEvent("bento:gender-change", { detail: { value: resolvedVal } }));
                if (typeof onChange === "function") onChange(resolvedVal);
            }
        };

        if (container.dataset.genderBound !== "true") {
            container.dataset.genderBound = "true";
            container.addEventListener("click", (e) => {
                const btn = e.target.closest(".bento-gender__btn");
                if (!btn) return;
                setValue(btn.dataset.genderValue, { emit: true });
            });
            container.addEventListener("keydown", (e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const current = container.dataset.value || initialVal;
                setValue(current === maleVal ? femaleVal : maleVal, { emit: true });
            });
        }

        return {
            getValue: () => container.dataset.value || initialVal,
            setValue: (v) => setValue(v, { emit: true }),
        };
    };

    // ==================== 3. BỘ CHỌN 12 CANH GIỜ & NGÀY/THÁNG/NĂM ====================
    const renderCanhGioOptions = (selectEl, selectedHour = 12) => {
        if (!selectEl) return;
        selectEl.innerHTML = CANH_GIO_LIST.map(
            (item) =>
                `<option value="${item.hour}" ${Number(selectedHour) === item.hour ? "selected" : ""}>${item.label} (${item.range})</option>`,
        ).join("");
    };

    const renderCanhGioGrid = (container, { selectedHour = 12, onSelect = null } = {}) => {
        if (!container) return;
        container.classList.add("bento-canhgio");
        container.innerHTML = CANH_GIO_LIST.map((item) => {
            const isAct = Number(selectedHour) === item.hour;
            return `
                <button
                    type="button"
                    class="bento-canhgio__item ${isAct ? "is-active" : ""}"
                    data-canhgio-hour="${item.hour}"
                    data-canhgio-chi="${item.chi}"
                    aria-pressed="${isAct ? "true" : "false"}"
                >
                    <strong class="bento-canhgio__name">${item.label}</strong>
                    <span class="bento-canhgio__range">${item.range}</span>
                </button>
            `;
        }).join("");

        if (container.dataset.canhgioBound !== "true") {
            container.dataset.canhgioBound = "true";
            container.addEventListener("click", (e) => {
                const btn = e.target.closest(".bento-canhgio__item");
                if (!btn) return;
                const hour = Number(btn.dataset.canhgioHour);
                container.querySelectorAll(".bento-canhgio__item").forEach((el) => {
                    const isAct = el === btn;
                    el.classList.toggle("is-active", isAct);
                    el.setAttribute("aria-pressed", String(isAct));
                });
                const chosen = CANH_GIO_LIST.find((it) => it.hour === hour) || CANH_GIO_LIST[0];
                container.dispatchEvent(new CustomEvent("bento:canhgio-change", { detail: chosen }));
                if (typeof onSelect === "function") onSelect(chosen);
            });
        }
    };

    const populateDateSelects = ({ dayEl, monthEl, yearEl, minYear = 1920, maxYear = 2050, initialDate = null } = {}) => {
        const ref = initialDate instanceof Date ? initialDate : new Date();
        const curY = ref.getFullYear();
        const curM = ref.getMonth() + 1;
        const curD = ref.getDate();

        if (yearEl && !yearEl.options.length) {
            const opts = [];
            for (let y = maxYear; y >= minYear; y--) {
                opts.push(`<option value="${y}" ${y === curY ? "selected" : ""}>Năm ${y}</option>`);
            }
            yearEl.innerHTML = opts.join("");
        }

        if (monthEl && !monthEl.options.length) {
            const opts = [];
            for (let m = 1; m <= 12; m++) {
                opts.push(`<option value="${m}" ${m === curM ? "selected" : ""}>Tháng ${m}</option>`);
            }
            monthEl.innerHTML = opts.join("");
        }

        const syncDays = () => {
            if (!dayEl) return;
            const y = Number(yearEl?.value) || curY;
            const m = Number(monthEl?.value) || curM;
            const maxDays = new Date(y, m, 0).getDate();
            const prevDay = Math.min(Number(dayEl.value) || curD, maxDays);
            const opts = [];
            for (let d = 1; d <= maxDays; d++) {
                opts.push(`<option value="${d}" ${d === prevDay ? "selected" : ""}>Ngày ${String(d).padStart(2, "0")}</option>`);
            }
            dayEl.innerHTML = opts.join("");
        };

        syncDays();
        yearEl?.addEventListener("change", syncDays);
        monthEl?.addEventListener("change", syncDays);
    };

    // ==================== 4. SAO CHÉP AN TOÀN & SHARE MODAL MXH ====================
    const copyTextSafe = async (text) => {
        const value = String(text ?? "");
        if (!value) return false;
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(value);
                return true;
            }
        } catch {
            // Rơi về fallback textarea
        }
        try {
            const ta = document.createElement("textarea");
            ta.value = value;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand("copy");
            ta.remove();
            return Boolean(ok);
        } catch {
            return false;
        }
    };

    let shareModalEl = null;
    let lastFocusBeforeShare = null;
    let currentSharePayload = null;
    let copyResetTimer = null;

    const closeShareModal = ({ restoreFocus = true } = {}) => {
        if (!shareModalEl || shareModalEl.hidden) return;
        shareModalEl.hidden = true;
        document.documentElement.classList.remove("is-bento-share-open");
        document.body.classList.remove("is-bento-share-open");
        document.body.style.overflow = "";
        if (restoreFocus && lastFocusBeforeShare && typeof lastFocusBeforeShare.focus === "function") {
            lastFocusBeforeShare.focus();
            lastFocusBeforeShare = null;
        }
    };

    const ensureShareModal = () => {
        if (shareModalEl && document.body.contains(shareModalEl)) return shareModalEl;

        // Dọn modal cũ (nếu có bản cũ khác class cùng ID)
        const stale = document.getElementById("bento-share-modal");
        if (stale && !stale.classList.contains("bento-share-modal")) stale.remove();

        const wrap = document.createElement("div");
        wrap.id = "bento-share-modal";
        wrap.className = "bento-share-modal";
        wrap.setAttribute("role", "dialog");
        wrap.setAttribute("aria-modal", "true");
        wrap.setAttribute("aria-labelledby", "bento-share-title");
        wrap.hidden = true;

        wrap.innerHTML = `
            <div class="bento-share-modal__backdrop" data-share-close></div>
            <div class="bento-share-modal__dialog" role="document">
                <header class="bento-share-modal__header">
                    <div>
                        <span class="bento-share-modal__badge" id="bento-share-badge">Lịch Phong Thủy</span>
                        <h3 class="bento-share-modal__title" id="bento-share-title">Chia sẻ liên kết</h3>
                        <p class="bento-share-modal__desc" id="bento-share-desc"></p>
                    </div>
                    <button type="button" class="bento-share-modal__close" data-share-close aria-label="Đóng hộp thoại chia sẻ">
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </header>

                <div class="bento-share-modal__channels">
                    <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-modal__channel" id="bento-share-fb">
                        <span class="bento-share-modal__channel-badge bento-share-modal__channel-badge--fb" aria-hidden="true">
                            <img src="./assets/icons/social/facebook.svg" alt="" class="bento-share-modal__channel-icon" />
                        </span>
                        <span>Facebook</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-modal__channel" id="bento-share-zalo">
                        <span class="bento-share-modal__channel-badge bento-share-modal__channel-badge--zalo" aria-hidden="true">
                            <img src="./assets/icons/social/zalo.svg" alt="" class="bento-share-modal__channel-icon" />
                        </span>
                        <span>Zalo</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-modal__channel" id="bento-share-threads">
                        <span class="bento-share-modal__channel-badge bento-share-modal__channel-badge--threads" aria-hidden="true">
                            <img src="./assets/icons/social/thread.svg" alt="" class="bento-share-modal__channel-icon" />
                        </span>
                        <span>Threads</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="bento-share-modal__channel" id="bento-share-x">
                        <span class="bento-share-modal__channel-badge bento-share-modal__channel-badge--x" aria-hidden="true">
                            <img src="./assets/icons/social/twitter.svg" alt="" class="bento-share-modal__channel-icon" />
                        </span>
                        <span>X / Twitter</span>
                    </a>
                    <button type="button" class="bento-share-modal__channel" id="bento-share-native">
                        <span class="bento-share-modal__channel-badge bento-share-modal__channel-badge--native" aria-hidden="true">
                            <img src="./assets/icons/ui/share-ios.svg" alt="" class="bento-share-modal__channel-icon" />
                        </span>
                        <span>Khác</span>
                    </button>
                </div>

                <div class="bento-share-modal__link-row">
                    <input type="text" class="bento-share-modal__url-input" id="bento-share-url" readonly aria-label="Đường dẫn chia sẻ" />
                    <button type="button" class="bento-share-modal__copy-btn" id="bento-share-copy-btn">Sao chép link</button>
                </div>

                <p class="bento-share-modal__status" id="bento-share-status" role="status" aria-live="polite" hidden></p>
            </div>
        `;

        document.body.appendChild(wrap);
        shareModalEl = wrap;

        const setShareStatus = (msg = "") => {
            const stEl = wrap.querySelector("#bento-share-status");
            if (!stEl) return;
            stEl.textContent = msg;
            stEl.hidden = !msg;
        };

        wrap.addEventListener("click", (e) => {
            if (e.target.closest("[data-share-close]")) closeShareModal();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && shareModalEl && !shareModalEl.hidden) {
                closeShareModal();
            }
        });

        window.addEventListener("ui:close-overlays", (e) => {
            if (e.detail?.except !== "bento-share-modal") closeShareModal({ restoreFocus: false });
        });

        wrap.querySelector("#bento-share-zalo")?.addEventListener("click", async () => {
            const url = currentSharePayload?.url || window.location.href;
            const copied = await copyTextSafe(url);
            if (copied) setShareStatus("Đã sao chép liên kết để dán nhanh vào Zalo!");
        });

        wrap.querySelector("#bento-share-copy-btn")?.addEventListener("click", async () => {
            const urlInput = wrap.querySelector("#bento-share-url");
            const btn = wrap.querySelector("#bento-share-copy-btn");
            const copied = await copyTextSafe(urlInput?.value || window.location.href);
            if (btn) {
                btn.classList.toggle("is-copied", copied);
                btn.textContent = copied ? "Đã sao chép!" : "Thử lại";
                setShareStatus(copied ? "Đã sao chép đường dẫn vào bộ nhớ tạm!" : "Hãy bấm Ctrl + C để sao chép.");
                clearTimeout(copyResetTimer);
                copyResetTimer = setTimeout(() => {
                    btn.classList.remove("is-copied");
                    btn.textContent = "Sao chép link";
                }, 2000);
            }
        });

        wrap.querySelector("#bento-share-native")?.addEventListener("click", async () => {
            const payload = currentSharePayload || { title: document.title, text: "", url: window.location.href };
            if (typeof navigator.share === "function") {
                try {
                    await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
                    return;
                } catch {
                    // Người dùng hủy chia sẻ
                }
            }
            const copied = await copyTextSafe(`${payload.title}\n${payload.text ? `${payload.text}\n` : ""}${payload.url}`);
            const btn = wrap.querySelector("#bento-share-copy-btn");
            if (btn && copied) {
                btn.classList.add("is-copied");
                btn.textContent = "Đã chép nội dung!";
                setShareStatus("Đã sao chép tiêu đề & đường dẫn để dán vào ứng dụng bất kỳ!");
                clearTimeout(copyResetTimer);
                copyResetTimer = setTimeout(() => {
                    btn.classList.remove("is-copied");
                    btn.textContent = "Sao chép link";
                }, 2000);
            }
        });

        return wrap;
    };

    const openShareModal = (payload = {}) => {
        const modal = ensureShareModal();
        const url = String(payload.url || window.location.href);
        const title = String(payload.title || document.title);
        const text = String(payload.text || "");
        const badge = String(payload.badge || "Lịch Phong Thủy");

        currentSharePayload = { badge, title, text, url };

        const badgeEl = modal.querySelector("#bento-share-badge");
        const titleEl = modal.querySelector("#bento-share-title");
        const descEl = modal.querySelector("#bento-share-desc");
        const urlInput = modal.querySelector("#bento-share-url");
        const statusEl = modal.querySelector("#bento-share-status");

        if (badgeEl) badgeEl.textContent = badge;
        if (titleEl) titleEl.textContent = title;
        if (descEl) {
            descEl.textContent = text;
            descEl.hidden = !text;
        }
        if (urlInput) urlInput.value = url;
        if (statusEl) {
            statusEl.textContent = "";
            statusEl.hidden = true;
        }

        const encodedUrl = encodeURIComponent(url);
        const encodedText = encodeURIComponent(text ? `${title} — ${text}` : title);
        const encodedFull = encodeURIComponent(`${text || title}\n${url}`);

        modal.querySelector("#bento-share-fb")?.setAttribute("href", `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`);
        modal.querySelector("#bento-share-zalo")?.setAttribute("href", `https://zalo.me/share?url=${encodedUrl}`);
        modal.querySelector("#bento-share-threads")?.setAttribute("href", `https://www.threads.net/intent/post?text=${encodedFull}`);
        modal.querySelector("#bento-share-x")?.setAttribute("href", `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`);

        window.dispatchEvent(new CustomEvent("ui:close-overlays", { detail: { except: "bento-share-modal" } }));
        lastFocusBeforeShare = document.activeElement;
        modal.hidden = false;
        document.documentElement.classList.add("is-bento-share-open");
        document.body.classList.add("is-bento-share-open");
        modal.querySelector(".bento-share-modal__close")?.focus();
    };

    // Tự động khởi tạo các component đánh dấu data-*
    const initAll = (root = document) => {
        initSlidingPills(root);
        root.querySelectorAll("[data-bento-gender]").forEach((el) => initGenderToggle(el));
        root.querySelectorAll("[data-bento-canhgio-select]").forEach((el) => {
            renderCanhGioOptions(el, el.dataset.selectedHour ?? 12);
        });
    };

    window.__lptBentoUiReady = true;
    window.BentoUI = {
        ...(window.BentoUI || {}),
        CANH_GIO_LIST,
        initSlidingPills,
        syncPill,
        initGenderToggle,
        renderCanhGioOptions,
        renderCanhGioGrid,
        populateDateSelects,
        copyTextSafe,
        openShareModal,
        closeShareModal,
        initAll,
    };

    document.addEventListener("DOMContentLoaded", () => initAll(document));
    window.addEventListener("template-loaded", () => initAll(document));
    window.addEventListener("resize", resyncAllPills);
    document.fonts?.ready?.then(resyncAllPills);
})();
