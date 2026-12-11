### app-utils.js (145 dòng)

```js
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
```

### bento-picker.js (127 dòng)

```js
// assets/js/bento-picker.js
// Module dùng chung điều phối .bento-picker & .segmented-control cho toàn bộ các trang
(() => {
    const pad = (n) => String(n).padStart(2, "0");

    const closeAllPickers = (exceptEl = null) => {
        document.querySelectorAll(".bento-picker[open]").forEach((picker) => {
            if (picker !== exceptEl) {
                picker.removeAttribute("open");
                picker.querySelector("summary")?.setAttribute("aria-expanded", "false");
            }
        });
    };

    const bindPickerElements = () => {
        document.querySelectorAll(".bento-picker").forEach((picker) => {
            if (picker.dataset.pickerBound === "true") return;
            picker.dataset.pickerBound = "true";

            const summary = picker.querySelector("summary");
            if (summary) summary.setAttribute("aria-expanded", String(picker.open));

            picker.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(picker.open));
                if (picker.open) {
                    closeAllPickers(picker);
                    const searchInput = picker.querySelector("[data-picker-search]");
                    if (searchInput) setTimeout(() => searchInput.focus(), 30);
                }
            });
        });
    };

    if (!window.__bentoPickerGlobalBound) {
        window.__bentoPickerGlobalBound = true;

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".bento-picker")) {
                closeAllPickers();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const openPickers = Array.from(document.querySelectorAll(".bento-picker[open]"));
            if (!openPickers.length) return;
            const lastOpen = openPickers[openPickers.length - 1];
            closeAllPickers();
            lastOpen.querySelector("summary")?.focus();
        });
    }

    const syncSegmented = (target, activeIndex) => {
        const container = typeof target === "string" ? document.getElementById(target) : target;
        if (!container) return;
        const items = Array.from(container.querySelectorAll(".segmented-control__item"));
        const safeIdx = Math.max(0, Math.min(items.length - 1, Number(activeIndex) || 0));

        container.style.setProperty("--seg-count", String(items.length || 2));
        container.style.setProperty("--seg-index", String(safeIdx));

        items.forEach((btn, idx) => {
            const isActive = idx === safeIdx;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });
    };

    const renderDaysHtml = ({ selectedDay, maxDays, totalSlots = 31, dataAttr = "data-picker-day" }) => {
        let html = "";
        for (let d = 1; d <= totalSlots; d++) {
            const isSel = d === selectedDay;
            const isDisabled = d > maxDays;
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${d}" ${isDisabled ? "disabled" : ""} class="bento-picker__option ${isSel ? "is-selected" : ""}">${pad(d)}</button></li>`;
        }
        return html;
    };

    const renderMonthsHtml = ({ selectedMonth, metaList = [], dataAttr = "data-picker-month" }) => {
        let html = "";
        for (let m = 1; m <= 12; m++) {
            const isSel = m === selectedMonth;
            const sub = metaList[m - 1] ? `<small>${metaList[m - 1]}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${m}" class="${cls} ${isSel ? "is-selected" : ""}"><span>Tháng ${m}</span>${sub}</button></li>`;
        }
        return html;
    };

    const renderYearsHtml = ({
        selectedYear,
        startYear,
        maxYear = 2100,
        getSubLabel = null,
        dataAttr = "data-picker-year",
    }) => {
        let html = "";
        for (let y = startYear; y < startYear + 12 && y <= maxYear; y++) {
            const isSel = y === selectedYear;
            const subText = typeof getSubLabel === "function" ? getSubLabel(y) : "";
            const sub = subText ? `<small>${subText}</small>` : "";
            const cls = sub ? "bento-picker__option bento-picker__option--stack" : "bento-picker__option";
            html += `<li><button type="button" role="option" aria-selected="${isSel}" ${dataAttr}="${y}" class="${cls} ${isSel ? "is-selected" : ""}"><span>${y}</span>${sub}</button></li>`;
        }
        return html;
    };

    window.BentoPicker = {
        bind: bindPickerElements,
        closeAll: closeAllPickers,
        syncSegmented,
        renderDaysHtml,
        renderMonthsHtml,
        renderYearsHtml,
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindPickerElements);
    } else {
        bindPickerElements();
    }
    window.addEventListener("template-loaded", bindPickerElements);
})();
```

### lunar-engine.js (662 dòng)

```js
// assets/js/lunar-engine.js
// Lõi tính toán dùng chung (Service Layer): Đổi Âm <-> Dương 2 chiều, Can Chi, Nạp Âm, Tiết Khí, 12 Trực & 6 Giờ Hoàng Đạo
(() => {
    const INT = (d) => Math.floor(d);
    const viWeekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const enWeekdayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long" });
    const enMonthFormatter = new Intl.DateTimeFormat("en-US", { month: "long" });

    const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
    const DIA_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const ZODIAC_FILES = [
        "mouse",
        "buffalo",
        "tiger",
        "cat",
        "dragon",
        "snake",
        "horse",
        "goat",
        "monkey",
        "rooster",
        "dog",
        "pig",
    ];

    const VI_TRADITIONAL_SOLAR_MONTHS = [
        "",
        "THÁNG MỘT",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG MƯỜI HAI",
    ];

    const VI_TRADITIONAL_LUNAR_MONTHS = [
        "",
        "THÁNG GIÊNG",
        "THÁNG HAI",
        "THÁNG BA",
        "THÁNG TƯ",
        "THÁNG NĂM",
        "THÁNG SÁU",
        "THÁNG BẢY",
        "THÁNG TÁM",
        "THÁNG CHÍN",
        "THÁNG MƯỜI",
        "THÁNG MƯỜI MỘT",
        "THÁNG CHẠP",
    ];

    const HOUR_SLOTS = [
        { index: 0, key: "ty", vn: "Tý", range: "23:00 - 01:00", shortRange: "Tý (23-1)", icon: "mouse.svg" },
        { index: 1, key: "suu", vn: "Sửu", range: "01:00 - 03:00", shortRange: "Sửu (1-3)", icon: "buffalo.svg" },
        { index: 2, key: "dan", vn: "Dần", range: "03:00 - 05:00", shortRange: "Dần (3-5)", icon: "tiger.svg" },
        { index: 3, key: "mao", vn: "Mão", range: "05:00 - 07:00", shortRange: "Mão (5-7)", icon: "cat.svg" },
        { index: 4, key: "thin", vn: "Thìn", range: "07:00 - 09:00", shortRange: "Thìn (7-9)", icon: "dragon.svg" },
        { index: 5, key: "ty_snake", vn: "Tỵ", range: "09:00 - 11:00", shortRange: "Tỵ (9-11)", icon: "snake.svg" },
        { index: 6, key: "ngo", vn: "Ngọ", range: "11:00 - 13:00", shortRange: "Ngọ (11-13)", icon: "horse.svg" },
        { index: 7, key: "mui", vn: "Mùi", range: "13:00 - 15:00", shortRange: "Mùi (13-15)", icon: "goat.svg" },
        { index: 8, key: "than", vn: "Thân", range: "15:00 - 17:00", shortRange: "Thân (15-17)", icon: "monkey.svg" },
        { index: 9, key: "dau", vn: "Dậu", range: "17:00 - 19:00", shortRange: "Dậu (17-19)", icon: "rooster.svg" },
        { index: 10, key: "tuat", vn: "Tuất", range: "19:00 - 21:00", shortRange: "Tuất (19-21)", icon: "dog.svg" },
        { index: 11, key: "hoi", vn: "Hợi", range: "21:00 - 23:00", shortRange: "Hợi (21-23)", icon: "pig.svg" },
    ];

    const GOOD_HOUR_INDICES = {
        0: [0, 1, 3, 6, 8, 9],
        6: [0, 1, 3, 6, 8, 9],
        1: [2, 3, 5, 8, 10, 11],
        7: [2, 3, 5, 8, 10, 11],
        2: [0, 1, 4, 5, 7, 10],
        8: [0, 1, 4, 5, 7, 10],
        3: [0, 2, 3, 6, 7, 9],
        9: [0, 2, 3, 6, 7, 9],
        4: [2, 4, 5, 8, 9, 11],
        10: [2, 4, 5, 8, 9, 11],
        5: [1, 4, 6, 7, 10, 11],
        11: [1, 4, 6, 7, 10, 11],
    };

    const NAP_AM_LIST = [
        "Hải Trung Kim",
        "Lư Trung Hỏa",
        "Đại Lâm Mộc",
        "Lộ Bàng Thổ",
        "Kiếm Phong Kim",
        "Sơn Đầu Hỏa",
        "Giản Hạ Thủy",
        "Thành Đầu Thổ",
        "Bạch Lạp Kim",
        "Dương Liễu Mộc",
        "Tuyền Trung Thủy",
        "Ốc Thượng Thổ",
        "Tích Lịch Hỏa",
        "Tùng Bách Mộc",
        "Trường Lưu Thủy",
        "Sa Trung Kim",
        "Sơn Hạ Hỏa",
        "Bình Địa Mộc",
        "Bích Thượng Thổ",
        "Kim Bạch Kim",
        "Phú Đăng Hỏa",
        "Thiên Hà Thủy",
        "Đại Trạch Thổ",
        "Thoa Xuyến Kim",
        "Tang Đố Mộc",
        "Đại Khê Thủy",
        "Sa Trung Thổ",
        "Thiên Thượng Hỏa",
        "Thạch Lựu Mộc",
        "Đại Hải Thủy",
    ];

    const TRUC_LIST = [
        {
            name: "Kiến",
            short: "Tốt xuất hành, khai trương",
            desc: "Tốt cho xuất hành, khai trương, giá thú; kỵ động thổ, đào đất.",
        },
        {
            name: "Trừ",
            short: "Tốt cầu an, giải trừ xấu",
            desc: "Tốt cho cầu an, dọn dẹp, giải trừ điều xấu, khám chữa bệnh.",
        },
        {
            name: "Mãn",
            short: "Tốt cầu tài, khai trương",
            desc: "Tốt cho tế tự, cầu tài, khai trương, xuất hành, sửa kho.",
        },
        {
            name: "Bình",
            short: "Tốt tu tạo, nhập trạch",
            desc: "Tốt cho tu tạo, sửa chữa, nhập trạch, cưới gả, giao dịch.",
        },
        {
            name: "Định",
            short: "Tốt ký kết, cầu danh",
            desc: "Tốt cho ký kết, thương lượng, cầu danh, nhập học, làm chuồng trại.",
        },
        {
            name: "Chấp",
            short: "Tốt xây dựng, tu bổ",
            desc: "Tốt cho xây dựng, tu bổ, tuyển dụng; kỵ xuất hành đi xa.",
        },
        {
            name: "Phá",
            short: "Hợp dỡ bỏ cũ, chữa bệnh",
            desc: "Chỉ hợp dỡ bỏ nhà cũ, chữa bệnh; kỵ khai trương, cưới hỏi.",
        },
        {
            name: "Nguy",
            short: "Nên cẩn trọng việc lớn",
            desc: "Xấu cho mọi việc lớn. Nên cẩn thận, đề phòng nguy hiểm, tai nạn.",
        },
        {
            name: "Thành",
            short: "Tốt khai trương, cưới gả",
            desc: "Tốt cho khai trương, nhập học, cưới gả, dọn nhà, xuất hành.",
        },
        {
            name: "Thu",
            short: "Tốt thu hoạch, tích trữ",
            desc: "Tốt cho thu hoạch, cất trữ, mua sắm tài sản; kỵ an táng.",
        },
        {
            name: "Khai",
            short: "Khởi đầu đại cát",
            desc: "Tốt cho khai trương, động thổ, cưới hỏi, xuất hành, nhậm chức.",
        },
        {
            name: "Bế",
            short: "Hợp tu dưỡng, bồi đắp",
            desc: "Hợp đắp đê, lấp lỗ, tu dưỡng; kỵ khai trương, xuất hành, động thổ.",
        },
    ];

    const AGE_HARMONY_MAP = {
        0: { good: "Thìn, Thân, Sửu", bad: "Ngọ, Mùi, Mão" },
        1: { good: "Tỵ, Dậu, Tý", bad: "Mùi, Ngọ, Tuất" },
        2: { good: "Ngọ, Tuất, Hợi", bad: "Thân, Tỵ, Hợi" },
        3: { good: "Mùi, Hợi, Tuất", bad: "Dậu, Tý, Thìn" },
        4: { good: "Tý, Thân, Dậu", bad: "Tuất, Mão, Thìn" },
        5: { good: "Sửu, Dậu, Thân", bad: "Hợi, Dần, Thân" },
        6: { good: "Dần, Tuất, Mùi", bad: "Tý, Sửu, Mão" },
        7: { good: "Mão, Hợi, Ngọ", bad: "Sửu, Tý, Tuất" },
        8: { good: "Tý, Thìn, Tỵ", bad: "Dần, Hợi, Tỵ" },
        9: { good: "Sửu, Tỵ, Thìn", bad: "Mão, Tuất, Dậu" },
        10: { good: "Dần, Ngọ, Mão", bad: "Thìn, Sửu, Mùi" },
        11: { good: "Mão, Mùi, Dần", bad: "Tỵ, Thân, Hợi" },
    };

    const SOLAR_HOLIDAYS = {
        "1/1": "Tết DL",
        "14/2": "Valentine",
        "8/3": "Quốc tế PN",
        "30/4": "Giải phóng",
        "1/5": "Quốc tế LĐ",
        "1/6": "Thiếu nhi",
        "2/9": "Quốc khánh",
        "20/10": "PN Việt Nam",
        "20/11": "20/11",
        "22/12": "QĐND VN",
        "24/12": "Giáng sinh",
    };

    const LUNAR_HOLIDAYS = {
        "1/1": "Tết Nguyên Đán",
        "2/1": "Mùng 2 Tết",
        "3/1": "Mùng 3 Tết",
        "15/1": "Rằm Tháng Giêng",
        "3/3": "Tết Hàn Thực",
        "10/3": "Giỗ Tổ Hùng Vương",
        "15/4": "Lễ Phật Đản",
        "5/5": "Tết Đoan Ngọ",
        "15/7": "Lễ Vu Lan",
        "15/8": "Tết Trung Thu",
        "23/12": "Ông Công Ông Táo",
    };

    const jdFromDate = (dd, mm, yy) => {
        const a = INT((14 - mm) / 12);
        const y = yy + 4800 - a;
        const m = mm + 12 * a - 3;
        let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
        if (jd < 2299161) {
            jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
        }
        return jd;
    };

    const jdToDate = (jd) => {
        let a, b, c;
        if (jd > 2299160) {
            a = jd + 32044;
            b = INT((4 * a + 3) / 146097);
            c = a - INT((b * 146097) / 4);
        } else {
            b = 0;
            c = jd + 32082;
        }
        const d = INT((4 * c + 3) / 1461);
        const e = c - INT((1461 * d) / 4);
        const m = INT((5 * e + 2) / 153);
        const day = e - INT((153 * m + 2) / 5) + 1;
        const month = m + 3 - 12 * INT(m / 10);
        const year = b * 100 + d - 4800 + INT(m / 10);
        return { sDay: day, sMonth: month, sYear: year };
    };

    const getNewMoonDay = (k, timeZone = 7) => {
        const T = k / 1236.85;
        const T2 = T * T;
        const T3 = T2 * T;
        const dr = Math.PI / 180;
        let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        let deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        const JdNew = Jd1 + C1 - deltat;
        return INT(JdNew + 0.5 + timeZone / 24);
    };

    const getSunLongitude = (jdn, timeZone = 7) => {
        const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
        const T2 = T * T;
        const dr = Math.PI / 180;
        const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
        let L = L0 + DL;
        L = L * dr;
        L = L - Math.PI * 2 * INT(L / (Math.PI * 2));
        return INT((L / Math.PI) * 6);
    };

    const getLunarMonth11 = (yy, timeZone = 7) => {
        const off = jdFromDate(31, 12, yy) - 2415021;
        const k = INT(off / 29.530588853);
        let nm = getNewMoonDay(k, timeZone);
        const sunLong = getSunLongitude(nm, timeZone);
        if (sunLong >= 9) {
            nm = getNewMoonDay(k - 1, timeZone);
        }
        return nm;
    };

    const getLeapMonthOffset = (a11, timeZone = 7) => {
        const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        let last = 0;
        let i = 1;
        let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        do {
            last = arc;
            i++;
            arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
        } while (arc !== last && i < 14);
        return i - 1;
    };

    const convertSolar2Lunar = (dd, mm, yy, timeZone = 7) => {
        const dayNumber = jdFromDate(dd, mm, yy);
        const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
        let monthStart = getNewMoonDay(k + 1, timeZone);
        if (monthStart > dayNumber) {
            monthStart = getNewMoonDay(k, timeZone);
        }
        let nextMonthStart = getNewMoonDay(k + 1, timeZone);
        if (nextMonthStart <= monthStart) {
            nextMonthStart = getNewMoonDay(k + 2, timeZone);
        }
        const isFullMonth = nextMonthStart - monthStart === 30;

        let a11 = getLunarMonth11(yy, timeZone);
        let b11 = a11;
        let lunarYear;
        if (a11 >= monthStart) {
            lunarYear = yy;
            a11 = getLunarMonth11(yy - 1, timeZone);
        } else {
            lunarYear = yy + 1;
            b11 = getLunarMonth11(yy + 1, timeZone);
        }
        const lunarDay = dayNumber - monthStart + 1;
        const diff = INT((monthStart - a11) / 29);
        let lunarLeap = 0;
        let lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
            const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
            if (diff >= leapMonthDiff) {
                lunarMonth = diff + 10;
                if (diff === leapMonthDiff) {
                    lunarLeap = 1;
                }
            }
        }
        if (lunarMonth > 12) {
            lunarMonth = lunarMonth - 12;
        }
        if (lunarMonth >= 11 && diff < 4) {
            lunarYear -= 1;
        }
        return { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd: dayNumber };
    };

    const convertLunar2Solar = (lunarDay, lunarMonth, lunarYear, lunarLeap = 0, timeZone = 7) => {
        let a11, b11;
        if (lunarMonth < 11) {
            a11 = getLunarMonth11(lunarYear - 1, timeZone);
            b11 = getLunarMonth11(lunarYear, timeZone);
        } else {
            a11 = getLunarMonth11(lunarYear, timeZone);
            b11 = getLunarMonth11(lunarYear + 1, timeZone);
        }
        const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
        let off = lunarMonth - 11;
        if (off < 0) off += 12;
        if (b11 - a11 > 365) {
            const leapOff = getLeapMonthOffset(a11, timeZone);
            let leapMonth = leapOff - 2;
            if (leapMonth < 0) leapMonth += 12;
            if (lunarLeap !== 0 && lunarMonth !== leapMonth) {
                return { sDay: 0, sMonth: 0, sYear: 0 };
            } else if (lunarLeap !== 0 || off >= leapOff) {
                off += 1;
            }
        }
        const monthStart = getNewMoonDay(k + off, timeZone);
        return jdToDate(monthStart + lunarDay - 1);
    };

    const getNapAm = (stemIdx, branchIdx) => {
        const idx = (((6 * stemIdx - 5 * branchIdx) % 60) + 60) % 60;
        return NAP_AM_LIST[Math.floor(idx / 2)] || "Bạch Lạp Kim";
    };

    // Thay thế từ hàm resolveElementInfo đến hết file trong assets/js/lunar-engine.js
    const resolveElementInfo = (napAmStr) => {
        const text = String(napAmStr || "").trim();
        if (text.endsWith("Kim")) return { key: "metal", name: "Kim", icon: "metal.svg", label: "Hành Kim • Kim khí" };
        if (text.endsWith("Mộc"))
            return { key: "wood", name: "Mộc", icon: "wood.svg", label: "Hành Mộc • Sinh trưởng" };
        if (text.endsWith("Thủy"))
            return { key: "water", name: "Thủy", icon: "water.svg", label: "Hành Thủy • Linh hoạt" };
        if (text.endsWith("Hỏa"))
            return { key: "fire", name: "Hỏa", icon: "fire.svg", label: "Hành Hỏa • Nhiệt huyết" };
        return { key: "earth", name: "Thổ", icon: "earth.svg", label: "Hành Thổ • Vững chãi" };
    };

    const LUC_DIEU_6 = [
        {
            name: "Đại An",
            isGood: true,
            bonus: 14,
            desc: "Mọi việc đều tốt lành, cầu tài đi hướng Tây Nam, nhà cửa yên lành.",
        },
        {
            name: "Lưu Niên",
            isGood: false,
            bonus: -8,
            desc: "Mưu sự khó thành, cầu lộc chưa thông, cần đề phòng khẩu thiệt.",
        },
        { name: "Tốc Hỷ", isGood: true, bonus: 12, desc: "Tin vui đến nhanh, mưu sự đại cát, tốt nhất vào buổi sáng." },
        {
            name: "Xích Khẩu",
            isGood: false,
            bonus: -10,
            desc: "Dễ xảy ra bất hòa, tranh cãi; nên cẩn trọng lời ăn tiếng nói.",
        },
        {
            name: "Tiểu Cát",
            isGood: true,
            bonus: 10,
            desc: "Cát lành, hòa hợp, mưu sự suôn sẻ và dễ gặp quý nhân phù trợ.",
        },
        {
            name: "Không Vong",
            isGood: false,
            bonus: -12,
            desc: "Cầu tài không lợi, mưu sự dễ trắc trở, không nên tiến hành việc lớn.",
        },
    ];

    const HY_THAN_BY_STEM = [
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
        "Đông Bắc",
        "Tây Bắc",
        "Tây Nam",
        "Chính Nam",
        "Đông Nam",
    ];
    const TAI_THAN_BY_STEM = [
        "Đông Nam",
        "Đông Nam",
        "Chính Đông",
        "Chính Đông",
        "Chính Bắc",
        "Chính Nam",
        "Tây Nam",
        "Tây Nam",
        "Chính Tây",
        "Tây Bắc",
    ];

    const getBranchIndexFromHour = (hour24 = 0) => {
        const h = Number(hour24) % 24;
        if (h === 23 || h === 0) return 0;
        return Math.floor((h + 1) / 2);
    };

    const getDayAuspiciousStatus = (lunarMonth, dayChiIndex) => {
        const startChi = ((lunarMonth - 1) * 2) % 12;
        const offset = (dayChiIndex - startChi + 12) % 12;
        if ([0, 1, 4, 7].includes(offset)) return "good";
        if ([2, 3, 6, 8].includes(offset)) return "bad";
        return "";
    };

    const getSolarTermName = (dd, mm) => {
        const code = mm * 100 + dd;
        if (code < 105) return "Đông Chí";
        if (code < 120) return "Tiểu Hàn";
        if (code < 204) return "Đại Hàn";
        if (code < 219) return "Lập Xuân";
        if (code < 305) return "Vũ Thủy";
        if (code < 321) return "Kinh Trập";
        if (code < 405) return "Xuân Phân";
        if (code < 420) return "Thanh Minh";
        if (code < 505) return "Cốc Vũ";
        if (code < 521) return "Lập Hạ";
        if (code < 606) return "Tiểu Mãn";
        if (code < 621) return "Mang Chủng";
        if (code < 707) return "Hạ Chí";
        if (code < 723) return "Tiểu Thử";
        if (code < 807) return "Đại Thử";
        if (code < 823) return "Lập Thu";
        if (code < 908) return "Xử Thử";
        if (code < 923) return "Bạch Lộ";
        if (code < 1008) return "Thu Phân";
        if (code < 1023) return "Hàn Lộ";
        if (code < 1107) return "Sương Giáng";
        if (code < 1122) return "Lập Đông";
        if (code < 1207) return "Tiểu Tuyết";
        if (code < 1222) return "Đại Tuyết";
        return "Đông Chí";
    };

    const getHolidayBadge = (sDay, sMonth, lDay, lMonth, lLeap) => {
        const solarKey = `${sDay}/${sMonth}`;
        const lunarKey = `${lDay}/${lMonth}`;

        if (SOLAR_HOLIDAYS[solarKey]) return { badgeText: SOLAR_HOLIDAYS[solarKey], isHoliday: true };
        if (!lLeap && LUNAR_HOLIDAYS[lunarKey]) return { badgeText: LUNAR_HOLIDAYS[lunarKey], isHoliday: true };
        if (lDay === 1) return { badgeText: "Mùng 1", isHoliday: true };
        if (lDay === 15) return { badgeText: "Rằm", isHoliday: true };
        return { badgeText: "", isHoliday: false };
    };

    const getFullDayInfo = (sDay, sMonth, sYear, sHour = new Date().getHours()) => {
        const lunar = convertSolar2Lunar(sDay, sMonth, sYear);
        const { lunarDay, lunarMonth, lunarYear, lunarLeap, isFullMonth, jd } = lunar;

        const yearCanIdx = (lunarYear + 6) % 10;
        const yearChiIdx = (lunarYear + 8) % 12;
        const monthCanIdx = ((yearCanIdx % 5) * 2 + lunarMonth + 1) % 10;
        const monthChiIdx = (lunarMonth + 1) % 12;
        const dayCanIdx = (jd + 9) % 10;
        const dayChiIdx = (jd + 1) % 12;
        const ratHourStemIdx = ((dayCanIdx % 5) * 2) % 10;
        const currentBranchIdx = getBranchIndexFromHour(sHour);

        const yearCanChi = `${THIEN_CAN[yearCanIdx]} ${DIA_CHI[yearChiIdx]}`;
        const monthCanChi = `${THIEN_CAN[monthCanIdx]} ${DIA_CHI[monthChiIdx]}`;
        const dayCanChi = `${THIEN_CAN[dayCanIdx]} ${DIA_CHI[dayChiIdx]}`;
        const yearNapAm = getNapAm(yearCanIdx, yearChiIdx);
        const monthNapAm = getNapAm(monthCanIdx, monthChiIdx);
        const dayNapAm = getNapAm(dayCanIdx, dayChiIdx);

        const dateObj = new Date(sYear, sMonth - 1, sDay);
        const bilingualWeekday = `${viWeekdayFormatter.format(dateObj).toUpperCase()} • ${enWeekdayFormatter.format(dateObj).toUpperCase()}`;
        const solarMonthEnLabel = enMonthFormatter.format(new Date(sYear, sMonth - 1, 1));
        const solarMonthVnLabel = VI_TRADITIONAL_SOLAR_MONTHS[sMonth] || `THÁNG ${sMonth}`;

        const baseLunarMonthName = VI_TRADITIONAL_LUNAR_MONTHS[lunarMonth] || `THÁNG ${lunarMonth}`;
        const lunarMonthFullLabel = `${baseLunarMonthName}${lunarLeap ? " NHUẬN" : ""}${isFullMonth ? " (Đ)" : " (T)"}`;

        const fortuneStatus = getDayAuspiciousStatus(lunarMonth, dayChiIdx);
        const holidayInfo = getHolidayBadge(sDay, sMonth, lunarDay, lunarMonth, lunarLeap);
        const solarTerm = getSolarTermName(sDay, sMonth);
        const trucObj = TRUC_LIST[(dayChiIdx - monthChiIdx + 12) % 12] || TRUC_LIST[0];
        const ageHarmony = AGE_HARMONY_MAP[dayChiIdx] || AGE_HARMONY_MAP[0];
        const goodIndices = GOOD_HOUR_INDICES[dayChiIdx] || [0, 1, 3, 6, 8, 9];
        const dayLucDieuIdx = (lunarMonth + lunarDay - 2) % 6;

        const goodHoursShort = [];
        const badHoursShort = [];
        const goodHourCards = [];
        const hours12 = [];

        HOUR_SLOTS.forEach((slot, idx) => {
            const hStemIdx = (ratHourStemIdx + idx) % 10;
            const canchi = `${THIEN_CAN[hStemIdx]} ${slot.vn}`;
            const hourCanChi = `Giờ ${canchi}`;
            const napAm = getNapAm(hStemIdx, idx);
            const elemObj = resolveElementInfo(napAm);
            const isGood = goodIndices.includes(idx);
            const lucDieuObj = LUC_DIEU_6[(dayLucDieuIdx + idx) % 6] || LUC_DIEU_6[0];
            const energyScore = Math.min(98, Math.max(42, (isGood ? 78 : 58) + lucDieuObj.bonus));

            if (isGood) {
                goodHoursShort.push(slot.shortRange);
                goodHourCards.push({
                    hourCanChi,
                    range: slot.range,
                    icon: slot.icon,
                });
            } else {
                badHoursShort.push(slot.shortRange);
            }

            hours12.push({
                ...slot,
                stemIdx: hStemIdx,
                canchi,
                hourCanChi,
                napAm,
                elementKey: elemObj.key,
                elementName: elemObj.name,
                elementIcon: elemObj.icon,
                isGood,
                lucDieuName: lucDieuObj.name,
                lucDieuGood: lucDieuObj.isGood,
                lucDieuDesc: lucDieuObj.desc,
                energyScore,
            });
        });

        return {
            sDay,
            sMonth,
            sYear,
            lunarDay,
            lunarMonth,
            lunarYear,
            lunarLeap,
            isFullMonth,
            jd,
            yearChiIdx,
            monthChiIdx,
            dayChiIdx,
            currentBranchIdx,
            yearCanChi,
            monthCanChi,
            dayCanChi,
            ratHourCanChi: `${THIEN_CAN[ratHourStemIdx]} Tý`,
            yearNapAm,
            monthNapAm,
            dayNapAm,
            elementInfo: resolveElementInfo(dayNapAm),
            zodiacFile: ZODIAC_FILES[dayChiIdx] || "mouse",
            monthZodiacFile: ZODIAC_FILES[monthChiIdx] || "dog",
            yearZodiacFile: ZODIAC_FILES[yearChiIdx] || "horse",
            directions: {
                hy: HY_THAN_BY_STEM[dayCanIdx] || "Tây Bắc",
                tai: TAI_THAN_BY_STEM[dayCanIdx] || "Đông Nam",
            },
            fortuneStatus,
            badgeText: holidayInfo.badgeText,
            isHoliday: holidayInfo.isHoliday,
            solarTerm,
            trucObj,
            ageHarmony,
            goodHoursStr: goodHoursShort.join(", "),
            badHoursStr: badHoursShort.join(", "),
            goodHourCards,
            hours12,
            bilingualWeekday,
            solarMonthVnLabel,
            solarMonthEnLabel,
            lunarMonthFullLabel,
        };
    };

    window.LunarEngine = {
        THIEN_CAN,
        DIA_CHI,
        ZODIAC_FILES,
        getBranchIndexFromHour,
        convertSolar2Lunar,
        convertLunar2Solar,
        getFullDayInfo,
    };
})();
```

### solar-terms-shared.js (462 dòng)

```js
// assets/js/solar-terms-shared.js
// Nguồn dữ liệu & UI dùng chung cho 24 Tiết Khí (Day, Year, Utilities)
(() => {
    const pad = (n) => String(n).padStart(2, "0");

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const toSlug = (str) =>
        String(str || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

    const SEASONS_4 = [
        { key: "spring", title: "Mùa Xuân", elementLabel: "Hành Mộc", elementKey: "wood" },
        { key: "summer", title: "Mùa Hạ", elementLabel: "Hành Hỏa", elementKey: "fire" },
        { key: "autumn", title: "Mùa Thu", elementLabel: "Hành Kim", elementKey: "metal" },
        { key: "winter", title: "Mùa Đông", elementLabel: "Hành Thủy", elementKey: "water" },
    ];

    const TERMS_24 = [
        {
            slug: "lap-xuan",
            name: "Lập Xuân",
            icon: "term-spring.svg",
            animGroup: "sprout",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Khởi đầu mùa xuân — Dương khí bừng dậy, cây cối đâm chồi nảy lộc, vạn vật sinh sôi.",
            advice: "Đại cát cho việc lập kế hoạch năm mới, xuất hành đầu xuân, trồng cây và mở rộng giao kết.",
            m1: 2,
            d1: 4,
            m2: 2,
            d2: 18,
        },
        {
            slug: "vu-thuy",
            name: "Vũ Thủy",
            icon: "term-rain.svg",
            animGroup: "rain",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Mưa xuân — Hơi ẩm tăng dần, những cơn mưa phùn ấm áp tưới tắm cho mùa màng tươi tốt.",
            advice: "Thuận lợi cho việc gieo trồng, học tập, bồi đắp tri thức và chăm sóc sức khỏe gan mật.",
            m1: 2,
            d1: 19,
            m2: 3,
            d2: 4,
        },
        {
            slug: "kinh-trap",
            name: "Kinh Trập",
            icon: "term-thunder.svg",
            animGroup: "thunder",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Sấm xuân thức tỉnh — Tiếng sấm đầu mùa vang lên đánh thức vạn vật sau kỳ ngủ đông.",
            advice: "Thời điểm rất tốt để bứt phá, triển khai dự án mới và hành động quyết đoán.",
            m1: 3,
            d1: 5,
            m2: 3,
            d2: 20,
        },
        {
            slug: "xuan-phan",
            name: "Xuân Phân",
            icon: "term-spring-equinox.svg",
            animGroup: "snow",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning: "Giữa xuân cân bằng — Ngày và đêm dài bằng nhau, âm dương điều hòa, tiết trời ôn ấm.",
            advice: "Rất tốt cho việc hòa giải, ký kết hợp tác đôi bên cùng có lợi và cân bằng nhịp sống.",
            m1: 3,
            d1: 21,
            m2: 4,
            d2: 4,
        },
        {
            slug: "thanh-minh",
            name: "Thanh Minh",
            icon: "term-spring-clear.svg",
            animGroup: "sprout",
            seasonKey: "spring",
            season: "Mùa Xuân • Hành Mộc",
            meaning:
                "Trời trong sáng — Khí trời quang đãng, mát mẻ, gắn liền với truyền thống tảo mộ, hướng về cội nguồn.",
            advice: "Hợp đi tảo mộ, tri ân tổ tiên, du xuân ngoài trời và khởi sự việc thiện lành.",
            m1: 4,
            d1: 5,
            m2: 4,
            d2: 19,
        },
        {
            slug: "coc-vu",
            name: "Cốc Vũ",
            icon: "term-grain-rain.svg",
            animGroup: "rain",
            seasonKey: "spring",
            season: "Cuối Xuân • Hành Mộc",
            meaning: "Mưa rào nuôi ngũ cốc — Lượng mưa dồi dào giúp lúa màu và cây trồng phát triển vượt bậc.",
            advice: "Thuận lợi cho việc tích lũy tài chính, đầu tư dài hạn và chăm sóc gia đình.",
            m1: 4,
            d1: 20,
            m2: 5,
            d2: 4,
        },
        {
            slug: "lap-ha",
            name: "Lập Hạ",
            icon: "term-summer-sun.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Bắt đầu mùa hạ — Nắng vàng rực rỡ, nhiệt độ tăng cao, vạn vật bước vào kỳ trưởng thành mạnh mẽ.",
            advice: "Hợp đẩy mạnh kinh doanh, quảng bá thương hiệu và giữ tâm thái bình hòa dưới nắng nóng.",
            m1: 5,
            d1: 5,
            m2: 5,
            d2: 20,
        },
        {
            slug: "tieu-man",
            name: "Tiểu Mãn",
            icon: "term-grain.svg",
            animGroup: "sprout",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa trổ đòng chắc hạt — Hạt ngũ cốc bắt đầu căng mẩy, báo hiệu mùa màng sắp thu hoạch.",
            advice: "Nên kiên trì hoàn thiện các công việc đang dang dở để chuẩn bị gặt hái thành quả.",
            m1: 5,
            d1: 21,
            m2: 6,
            d2: 5,
        },
        {
            slug: "mang-chung",
            name: "Mang Chủng",
            icon: "term-grain-ear.svg",
            animGroup: "sprout",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Lúa chín có râu — Thời điểm thu hoạch vụ chiêm và gieo cấy vụ mùa nhộn nhịp.",
            advice: "Rất tốt cho việc thu hồi công nợ, chốt doanh số và tái đầu tư xoay vòng vốn.",
            m1: 6,
            d1: 6,
            m2: 6,
            d2: 20,
        },
        {
            slug: "ha-chi",
            name: "Hạ Chí",
            icon: "term-summer-solstice.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Đỉnh điểm mùa hạ — Ngày dài nhất trong năm, dương khí đạt cực thịnh.",
            advice: "Nên uống nhiều nước mát, nghỉ trưa hợp lý và tránh làm việc quá sức ngoài trời nắng gắt.",
            m1: 6,
            d1: 21,
            m2: 7,
            d2: 6,
        },
        {
            slug: "tieu-thu",
            name: "Tiểu Thử",
            icon: "term-summer-minor-heat.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng nhẹ — Khí trời oi bức bắt đầu lan tỏa kèm theo những cơn mưa dông mùa hạ.",
            advice: "Hợp làm việc nơi thoáng mát, kiểm soát cảm xúc và giữ gìn sức khỏe tim mạch.",
            m1: 7,
            d1: 7,
            m2: 7,
            d2: 22,
        },
        {
            slug: "dai-thu",
            name: "Đại Thử",
            icon: "term-summer-major-heat.svg",
            animGroup: "sun",
            seasonKey: "summer",
            season: "Mùa Hạ • Hành Hỏa",
            meaning: "Nóng oi ả cực độ — Giai đoạn nhiệt độ cao nhất trong năm, năng lượng Hỏa vượng.",
            advice: "Thích hợp dưỡng tâm, ăn thực phẩm thanh nhiệt và cẩn trọng phòng chống cháy nổ.",
            m1: 7,
            d1: 23,
            m2: 8,
            d2: 6,
        },
        {
            slug: "lap-thu",
            name: "Lập Thu",
            icon: "term-autumn-wind.svg",
            animGroup: "wind",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Khởi đầu mùa thu — Gió heo may chớm về, bầu trời cao trong và dịu mát dần.",
            advice: "Thời điểm lý tưởng để hoạch định mục tiêu nửa cuối năm, khai trương và thu hoạch.",
            m1: 8,
            d1: 7,
            m2: 8,
            d2: 22,
        },
        {
            slug: "xu-thu",
            name: "Xử Thử",
            icon: "term-autumn-cool.svg",
            animGroup: "wind",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Dứt nắng nóng (Mưa ngâu) — Cái oi bức mùa hè chấm dứt, nhường chỗ cho tiết trời thu mát mẻ.",
            advice: "Rất tốt cho việc nghỉ ngơi phục hồi sức lực, gắn kết gia đình và sắp xếp lại công việc.",
            m1: 8,
            d1: 23,
            m2: 9,
            d2: 7,
        },
        {
            slug: "bach-lo",
            name: "Bạch Lộ",
            icon: "term-dew.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Sương trắng — Đêm về se lạnh khiến hơi nước ngưng tụ thành những giọt sương trắng trên lá.",
            advice: "Nên giữ ấm khi sáng sớm, thuận lợi cho việc học hành, thi cử và sáng tạo.",
            m1: 9,
            d1: 8,
            m2: 9,
            d2: 22,
        },
        {
            slug: "thu-phan",
            name: "Thu Phân",
            icon: "term-autumn-day-night.svg",
            animGroup: "snow",
            seasonKey: "autumn",
            season: "Mùa Thu • Hành Kim",
            meaning: "Giữa thu cân bằng — Thời lượng ngày và đêm bằng nhau, tiết trời thu trong trẻo nhất trong năm.",
            advice: "Đại lợi cho việc hội họp, đoàn viên, ký kết giao ước và thưởng ngoạn mùa thu.",
            m1: 9,
            d1: 23,
            m2: 10,
            d2: 7,
        },
        {
            slug: "han-lo",
            name: "Hàn Lộ",
            icon: "term-cold-dew.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương lạnh — Khí trời chuyển lạnh sâu hơn, sương đêm ngưng tụ dày và lạnh buốt trên cây cỏ.",
            advice: "Hợp thu vén tài sản, củng cố nội lực và chăm sóc hệ hô hấp khi giao mùa.",
            m1: 10,
            d1: 8,
            m2: 10,
            d2: 22,
        },
        {
            slug: "suong-giang",
            name: "Sương Giáng",
            icon: "term-frost.svg",
            animGroup: "rain",
            seasonKey: "autumn",
            season: "Cuối Thu • Hành Kim",
            meaning: "Sương mù & Giá lạnh — Tiết khí cuối cùng của mùa thu trước khi bước sang mùa đông.",
            advice: "Nên hoàn tất các kế hoạch mùa thu, chuẩn bị tích trữ nguồn lực cho mùa đông.",
            m1: 10,
            d1: 23,
            m2: 11,
            d2: 6,
        },
        {
            slug: "lap-dong",
            name: "Lập Đông",
            icon: "term-winter-snow.svg",
            animGroup: "wind",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Bắt đầu mùa đông — Gió mùa đông bắc tràn về, vạn vật thu mình tích trữ năng lượng.",
            advice: "Rất tốt cho việc bồi bổ sức khỏe, cất trữ tài sản và sum họp gia đình ấm cúng.",
            m1: 11,
            d1: 7,
            m2: 11,
            d2: 21,
        },
        {
            slug: "tieu-tuyet",
            name: "Tiểu Tuyết",
            icon: "term-winter-minor-snow.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết nhẹ / Rét đầu đông — Nhiệt độ giảm thấp, không khí khô lạnh rõ rệt.",
            advice: "Thích hợp nghiên cứu chuyên sâu, làm việc nội bộ và giữ ấm cơ thể.",
            m1: 11,
            d1: 22,
            m2: 12,
            d2: 6,
        },
        {
            slug: "dai-tuyet",
            name: "Đại Tuyết",
            icon: "term-winter-major-snow.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Tuyết dày / Rét đậm — Hàn khí bao phủ mạnh mẽ, đêm dài ngày ngắn.",
            advice: "Nên hạn chế đi xa mạo hiểm, ưu tiên củng cố tài chính và chăm sóc người thân.",
            m1: 12,
            d1: 7,
            m2: 12,
            d2: 21,
        },
        {
            slug: "dong-chi",
            name: "Đông Chí",
            icon: "term-winter-solstice.svg",
            animGroup: "snow",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning:
                "Giữa đông — Ngày ngắn nhất và đêm dài nhất trong năm; từ sau Đông Chí dương khí bắt đầu hồi sinh.",
            advice: "Thời điểm cát lành để cầu phúc, đoàn viên và chuẩn bị đón vận hội mới.",
            m1: 12,
            d1: 22,
            m2: 1,
            d2: 4,
        },
        {
            slug: "tieu-han",
            name: "Tiểu Hàn",
            icon: "term-winter-minor-cold.svg",
            animGroup: "sun",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Chớm lạnh — Khí trời bắt đầu rét đậm, chuẩn bị bước vào giai đoạn lạnh nhất cuối năm.",
            advice: "Nên giữ ấm cơ thể, bồi bổ dinh dưỡng và hoàn tất các kế hoạch cuối năm.",
            m1: 1,
            d1: 5,
            m2: 1,
            d2: 19,
        },
        {
            slug: "dai-han",
            name: "Đại Hàn",
            icon: "term-winter-major-cold.svg",
            animGroup: "sun",
            seasonKey: "winter",
            season: "Mùa Đông • Hành Thủy",
            meaning: "Rét cực điểm — Tiết khí cuối cùng của năm âm lịch, hàn khí đạt đỉnh trước khi mầm xuân trỗi dậy.",
            advice: "Thích hợp tổng kết năm cũ, dọn dẹp nhà cửa đón Tết và giữ ấm vùng cổ, bàn chân.",
            m1: 1,
            d1: 20,
            m2: 2,
            d2: 3,
        },
    ];

    const getTerm = (slugOrName) => {
        const key = toSlug(slugOrName);
        return TERMS_24.find((t) => t.slug === key || toSlug(t.name) === key) || TERMS_24[0];
    };

    const getTermRangeForDate = (dd, mm, yy) => {
        const code = mm * 100 + dd;
        for (const t of TERMS_24) {
            const c1 = t.m1 * 100 + t.d1;
            const c2 = t.m2 * 100 + t.d2;
            if (c1 <= c2) {
                if (code >= c1 && code <= c2) {
                    return { ...t, start: `${pad(t.d1)}/${pad(t.m1)}/${yy}`, end: `${pad(t.d2)}/${pad(t.m2)}/${yy}` };
                }
            } else if (code >= c1 || code <= c2) {
                const startYear = mm === 1 ? yy - 1 : yy;
                const endYear = mm === 12 ? yy + 1 : yy;
                return {
                    ...t,
                    start: `${pad(t.d1)}/${pad(t.m1)}/${startYear}`,
                    end: `${pad(t.d2)}/${pad(t.m2)}/${endYear}`,
                };
            }
        }
        return { ...TERMS_24[18], start: `07/11/${yy}`, end: `21/11/${yy}` };
    };

    const buildTooltipHtml = (term, { title = "", desc = "", tagLabel = "" } = {}) => `
        <span class="bento-tooltip" role="tooltip">
            <strong class="bento-tooltip__title">✦ ${escapeHtml(title || `Tiết ${term.name}`)}</strong>
            <span class="bento-tooltip__desc">${escapeHtml(desc || `${term.meaning} ${term.advice}`)}</span>
            <span class="bento-tooltip__tag">${escapeHtml(tagLabel || `✦ Bấm để mở thẻ giải nghĩa Tiết ${term.name}`)} &#8594;</span>
        </span>
    `;

    const openTermModal = (
        termOrSlug,
        {
            year = new Date().getFullYear(),
            startDate = "",
            endDate = "",
            yearCanChi = "",
            category = "",
            ctaLabel = "",
            ctaHref = "",
        } = {},
    ) => {
        const term = typeof termOrSlug === "string" ? getTerm(termOrSlug) : termOrSlug;
        if (!term || !window.TermModal) return;

        const resolvedStart = startDate || `${pad(term.d1)}/${pad(term.m1)}/${year}`;
        const [dStr, mStr, yStr] = resolvedStart.split("/");
        const isoStart = `${yStr || year}-${mStr || pad(term.m1)}-${dStr || pad(term.d1)}`;

        const pills = [{ text: term.season, highlight: true }];
        if (endDate) {
            pills.push({ text: `Bắt đầu: ${resolvedStart}` }, { text: `Kết thúc: ${endDate}` });
        } else {
            pills.push({ text: `Khởi tiết: ${resolvedStart}` });
            if (yearCanChi) pills.push({ text: `Năm ${yearCanChi}` });
        }

        window.TermModal.open({
            category: category || (endDate ? "Nhị Thập Tứ Tiết Khí" : `Nhị Thập Tứ Tiết Khí • Năm ${year}`),
            title: `Tiết ${term.name}`,
            visualHtml: `<img src="./assets/icons/weather/${term.icon}" alt="" /><strong>${escapeHtml(term.season)}</strong>`,
            visualZodiacFilter: true,
            visualDataset: { termAnim: term.animGroup || "wind" },
            pills,
            descTitle: "Ý nghĩa & Bản chất khí tiết",
            desc: `Tiết ${term.name}: ${term.meaning}`,
            adviceTitle: "Lời khuyên dưỡng sinh & Hành sự",
            advice: term.advice,
            ctaLabel: ctaLabel || `Xem ngày khởi tiết (${resolvedStart})`,
            ctaHref: ctaHref || `./day.html?date=${isoStart}`,
        });
    };

    window.SolarTermsShared = {
        SEASONS_4,
        TERMS_24,
        toSlug,
        getTerm,
        getTermRangeForDate,
        buildTooltipHtml,
        openTermModal,
    };
})();
```

### term-modal.js (181 dòng)

```js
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
```

### script.js (218 dòng)

```js
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const TEMPLATE_CACHE_PREFIX = "lpt_tpl_v2:";

/**
 * Hàm tải template (đã bỏ cache cũ dễ bị cụt UTF-8, luôn fetch bản mới không dùng HTTP cache)
 *
 * Cách dùng:
 * <div id="parent"></div>
 * <script>
 *  load("#parent", "./path-to-template.html");
 * </script>
 */
function load(selector, path) {
    const targetEl = $(selector);
    if (!targetEl) {
        console.warn(`[load] Không tìm thấy thẻ "${selector}" trong tài liệu!`);
        return;
    }

    // Dọn dẹp khóa cache cũ (không có prefix) từng gây lỗi cụt nội dung Footer
    try {
        if (localStorage.getItem(path) !== null) {
            localStorage.removeItem(path);
        }
    } catch (e) {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }

    const cacheKey = `${TEMPLATE_CACHE_PREFIX}${path}`;
    let cached = "";
    try {
        const rawCached = localStorage.getItem(cacheKey) || "";
        if (rawCached.trim() !== "" && !rawCached.includes("\uFFFD")) {
            cached = rawCached;
            targetEl.innerHTML = cached;
        } else if (rawCached) {
            localStorage.removeItem(cacheKey);
        }
    } catch (e) {
        cached = "";
    }

    fetch(path, { cache: "no-store" })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status} - Không tìm thấy file tại đường dẫn: ${path}`);
            }
            return res.arrayBuffer();
        })
        .then((buffer) => {
            const html = new TextDecoder("utf-8").decode(buffer);
            if (html.trim() === "") {
                console.warn(`[load] File "${path}" đang RỖNG (0 ký tự). Hãy kiểm tra và bấm Ctrl+S trong VS Code!`);
                return;
            }
            if (html.includes("\uFFFD")) {
                console.warn(
                    `[load] Phát hiện ký tự lỗi mã hóa UTF-8 trong "${path}" (${buffer.byteLength} bytes). Hãy kiểm tra encoding UTF-8 của file hoặc server local.`,
                );
            }
            if (html !== cached) {
                targetEl.innerHTML = html;
                if (!html.includes("\uFFFD")) {
                    try {
                        localStorage.setItem(cacheKey, html);
                    } catch (e) {
                        // Bỏ qua nếu bộ nhớ đầy
                    }
                }
            }
        })
        .catch((err) => {
            console.error(`[load] Lỗi khi nạp "${path}":`, err.message);
        })
        .finally(() => {
            window.dispatchEvent(new Event("template-loaded"));
        });
}

/**
 * Hàm kiểm tra một phần tử
 * có bị ẩn bởi display: none không
 */
function isHidden(element) {
    if (!element) return true;

    if (window.getComputedStyle(element).display === "none") {
        return true;
    }

    let parent = element.parentElement;
    while (parent) {
        if (window.getComputedStyle(parent).display === "none") {
            return true;
        }
        parent = parent.parentElement;
    }

    return false;
}

/**
 * Hàm buộc một hành động phải đợi
 * sau một khoảng thời gian mới được thực thi
 */
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, timeout);
    };
}

/**
 * Hàm tính toán vị trí arrow cho dropdown
 */
const calArrowPos = debounce(() => {
    if (isHidden($(".js-dropdown-list"))) return;

    const items = $$(".js-dropdown-list > li");

    items.forEach((item) => {
        const arrowPos = item.offsetLeft + item.offsetWidth / 2;
        item.style.setProperty("--arrow-left-pos", `${arrowPos}px`);
    });
});

window.addEventListener("resize", calArrowPos);
window.addEventListener("template-loaded", calArrowPos);

/**
 * Giữ active menu khi hover
 */
window.addEventListener("template-loaded", handleActiveMenu);

function handleActiveMenu() {
    const dropdowns = $$(".js-dropdown");
    const menus = $$(".js-menu-list");
    const activeClass = "menu-column__item--active";

    const removeActive = (menu) => {
        menu.querySelector(`.${activeClass}`)?.classList.remove(activeClass);
    };

    const init = () => {
        menus.forEach((menu) => {
            const items = menu.children;
            if (!items.length) return;

            removeActive(menu);
            if (window.innerWidth > 991) items[0].classList.add(activeClass);

            Array.from(items).forEach((item) => {
                item.onmouseenter = () => {
                    if (window.innerWidth <= 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                };
                item.onclick = () => {
                    if (window.innerWidth > 991) return;
                    removeActive(menu);
                    item.classList.add(activeClass);
                    item.scrollIntoView();
                };
            });
        });
    };

    init();

    dropdowns.forEach((dropdown) => {
        dropdown.onmouseleave = () => init();
    });
}

/**
 * JS toggle
 */
window.addEventListener("template-loaded", initJsToggle);

function initJsToggle() {
    $$(".js-toggle").forEach((button) => {
        const target = button.dataset.toggleTarget || button.getAttribute("toggle-target");
        if (!target) return;

        button.onclick = (e) => {
            e.preventDefault();
            const targetEl = $(target);
            if (!targetEl) return;

            const isHiddenState = targetEl.classList.contains("hide");
            requestAnimationFrame(() => {
                targetEl.classList.toggle("hide", !isHiddenState);
                targetEl.classList.toggle("show", isHiddenState);
                button.setAttribute("aria-expanded", String(isHiddenState));
            });
        };
    });
}

window.addEventListener("template-loaded", () => {
    const links = $$(".js-dropdown-list > li > a");

    links.forEach((link) => {
        link.onclick = () => {
            if (window.innerWidth > 991) return;
            const item = link.closest("li");
            item.classList.toggle("navbar__item--active");
        };
    });
});
```
