// assets/js/vankhan-ui.js
// Điều khiển trọn bộ Kho Văn Khấn Cổ Truyền (vankhan.html & vankhan-detail.html):
// - Nạp dữ liệu từ api/vankhan-data.json
// - Tự điền Tên tín chủ, Tuổi Can Chi (từ Hồ sơ), Ngày/Tháng/Năm Âm lịch hôm nay (từ LunarEngine)
// - Riêng bài Cúng Sao Giải Hạn: chọn nhanh 9 Sao Cửu Diệu tự đổi Danh hiệu Tinh Quân, số đèn & hướng lạy
// - Hỗ trợ Cỡ chữ (A-/A+), Giữ sáng màn hình (Wake Lock), Nghe đọc (TTS), Sao chép, In A4 & Checklist sắm lễ
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const VK_PREFS_KEY = "feng_shui_vankhan_prefs_v1";

    const STEMS = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
    const BRANCHES = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

    const NINE_STARS = [
        {
            id: "lahau",
            name: "La Hầu",
            title: "Thiên Cung Thần Thủ La Hầu Tinh Quân",
            lamps: "9 ngọn đèn / nến",
            direction: "Chính Bắc",
        },
        {
            id: "kedo",
            name: "Kế Đô",
            title: "Thiên Vĩ Cung Phân Kế Đô Tinh Quân",
            lamps: "20 ngọn đèn / nến",
            direction: "Chính Tây",
        },
        {
            id: "thaibach",
            name: "Thái Bạch",
            title: "Tây Phương Canh Tân Kim Đức Tinh Quân",
            lamps: "8 ngọn đèn / nến",
            direction: "Chính Tây",
        },
        {
            id: "thotu",
            name: "Thổ Tú",
            title: "Trung Ương Mậu Kỷ Thổ Đức Tinh Quân",
            lamps: "5 ngọn đèn / nến",
            direction: "Chính Tây",
        },
        {
            id: "vanhan",
            name: "Vân Hán",
            title: "Nam Phương Bính Đinh Hỏa Đức Tinh Quân",
            lamps: "15 ngọn đèn / nến",
            direction: "Chính Nam",
        },
        {
            id: "thuydieu",
            name: "Thủy Diệu",
            title: "Bắc Phương Nhâm Quý Thủy Đức Tinh Quân",
            lamps: "7 ngọn đèn / nến",
            direction: "Chính Bắc",
        },
        {
            id: "thaiduong",
            name: "Thái Dương",
            title: "Nhật Cung Thái Dương Thiên Tử Tinh Quân",
            lamps: "12 ngọn đèn / nến",
            direction: "Chính Đông",
        },
        {
            id: "thaiam",
            name: "Thái Âm",
            title: "Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân",
            lamps: "7 ngọn đèn / nến",
            direction: "Chính Tây",
        },
        {
            id: "mocduc",
            name: "Mộc Đức",
            title: "Đông Phương Giáp Ất Mộc Đức Tinh Quân",
            lamps: "20 ngọn đèn / nến",
            direction: "Chính Đông",
        },
    ];

    let cachedData = null;
    let activeCat = "all";
    let favOnly = false;
    let searchQuery = "";
    let currentItem = null;
    let selectedStarId = "lahau";
    let fontScale = 1;
    let wakeLockSentinel = null;
    let wakeLockWanted = false;
    let isSpeaking = false;

    const pad = (n) => String(n).padStart(2, "0");

    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val ?? "";
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const sym = (name) => `<i class="vk-sym vk-sym--${name}" aria-hidden="true"></i>`;

    const getCanChiYear = (yr) => {
        const y = Number(yr);
        if (!Number.isFinite(y)) return "";
        return `${STEMS[((y % 10) + 10) % 10]} ${BRANCHES[((y % 12) + 12) % 12]}`;
    };

    const loadPrefs = () => {
        try {
            const raw = JSON.parse(localStorage.getItem(VK_PREFS_KEY) || "{}");
            return {
                name: raw.name || "",
                birth: raw.birth || "",
                address: raw.address || "",
                favorites: Array.isArray(raw.favorites) ? raw.favorites : [],
                checkedOfferings:
                    raw.checkedOfferings && typeof raw.checkedOfferings === "object" ? raw.checkedOfferings : {},
                fontScale: Number(raw.fontScale) || 1,
            };
        } catch (err) {
            return { name: "", birth: "", address: "", favorites: [], checkedOfferings: {}, fontScale: 1 };
        }
    };

    const savePrefs = (patch) => {
        const next = { ...loadPrefs(), ...patch };
        localStorage.setItem(VK_PREFS_KEY, JSON.stringify(next));
        return next;
    };

    // Lấy thông tin ngày Âm hôm nay + đồng bộ mặc định từ Hồ sơ cá nhân
    const getAutoContext = () => {
        const now = new Date();
        let lDay = now.getDate();
        let lMonth = now.getMonth() + 1;
        let lYear = now.getFullYear();

        try {
            if (window.LunarEngine?.getFullDayInfo) {
                const info = window.LunarEngine.getFullDayInfo(now.getDate(), now.getMonth() + 1, now.getFullYear());
                if (info?.lunarYear) {
                    lDay = info.lunarDay;
                    lMonth = Math.abs(info.lunarMonth);
                    lYear = info.lunarYear;
                }
            }
        } catch (err) {
            // Fallback
        }

        const yearCanChi = getCanChiYear(lYear);
        const todayLunarText = `${lDay <= 10 ? `Mùng ${lDay}` : `Ngày ${lDay}`} tháng ${lMonth} năm ${yearCanChi}`;
        const todayLunarFull = `${lDay <= 10 ? `Mùng ${lDay}` : `ngày ${lDay}`} tháng ${lMonth} năm ${yearCanChi} (${lYear})`;

        let profileName = "";
        let profileBirth = "";
        let isLoggedIn = false;

        try {
            const rawUser = localStorage.getItem(USER_STORAGE_KEY);
            const user = rawUser ? JSON.parse(rawUser) : null;
            if (user && typeof user === "object") {
                isLoggedIn = true;
                profileName = user.name || "";
                if (user.birthdate) {
                    const [yy, mm, dd] = String(user.birthdate).split("-").map(Number);
                    let bLunarYear = yy;
                    if (window.LunarEngine?.getFullDayInfo && yy && mm && dd) {
                        const bInfo = window.LunarEngine.getFullDayInfo(dd, mm, yy);
                        if (bInfo?.lunarYear) bLunarYear = bInfo.lunarYear;
                    }
                    if (bLunarYear) profileBirth = `${getCanChiYear(bLunarYear)} (${bLunarYear})`;
                }
            }
        } catch (err) {
            // Bỏ qua
        }

        const prefs = loadPrefs();
        return {
            isLoggedIn,
            name: prefs.name || profileName || "[Họ và tên tín chủ]",
            birth: prefs.birth || profileBirth || "[Tuổi Can Chi]",
            address: prefs.address || "[Địa chỉ nơi hành lễ]",
            rawName: prefs.name || profileName,
            rawBirth: prefs.birth || profileBirth,
            rawAddress: prefs.address,
            todayLunarText,
            todayLunarFull,
            yearCanChi,
            lDay,
            lMonth,
            lYear,
        };
    };

    const fetchVanKhanData = async () => {
        if (cachedData) return cachedData;
        const res = await fetch("./api/vankhan-data.json");
        if (!res.ok) throw new Error("Không tải được dữ liệu văn khấn");
        cachedData = await res.json();
        return cachedData;
    };

    const normalizeSearch = (s) =>
        String(s || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

    const toggleFavorite = (slug) => {
        const prefs = loadPrefs();
        const set = new Set(prefs.favorites);
        if (set.has(slug)) set.delete(slug);
        else set.add(slug);
        savePrefs({ favorites: Array.from(set) });
        return set.has(slug);
    };

    // ==================== 1. TRANG DANH MỤC (VANKHAN.HTML) ====================
    const renderListPage = (data) => {
        const prefs = loadPrefs();
        const favSet = new Set(prefs.favorites);
        const ctx = getAutoContext();

        setText("vk-fav-count", String(favSet.size));

        const summaryEl = document.getElementById("vk-autofill-summary");
        const profileLink = document.getElementById("vk-profile-sync-link");
        if (summaryEl) {
            summaryEl.innerHTML = ctx.isLoggedIn
                ? `Hôm nay: <strong>${escapeHtml(ctx.todayLunarFull)}</strong> • Đang tự điền sẵn tín chủ <strong>${escapeHtml(ctx.name)}</strong> (${escapeHtml(ctx.birth)}).`
                : `Hôm nay: <strong>${escapeHtml(ctx.todayLunarFull)}</strong> • Mở bất kỳ bài khấn nào để tự điền nhanh tên tín chủ &amp; địa chỉ.`;
        }
        if (profileLink && !ctx.isLoggedIn) {
            profileLink.href = "./sign-in.html";
            profileLink.innerHTML = `<span>Đăng nhập để đồng bộ Hồ sơ</span>${sym("arrow-right")}`;
        }

        // Category pills (khởi tạo 1 lần để Sliding Pill trượt mượt không giật cuộn)
        const catBar = document.getElementById("vk-cat-bar");
        if (catBar) {
            if (!catBar.querySelector("[data-vk-cat]")) {
                catBar.innerHTML = (data.categories || [])
                    .map(
                        (c) => `
                            <button
                                type="button"
                                role="tab"
                                class="vk-cat-btn bento-pills__item ${c.id === activeCat ? "is-active" : ""}"
                                data-vk-cat="${escapeHtml(c.id)}"
                                aria-selected="${c.id === activeCat}"
                            >${escapeHtml(c.label)}</button>
                        `,
                    )
                    .join("");
                requestAnimationFrame(() => {
                    window.BentoUI?.initSlidingPills(catBar.parentElement || document);
                    window.BentoUI?.syncPill(catBar, null, { animate: false });
                });
            } else {
                let activeBtn = null;
                catBar.querySelectorAll("[data-vk-cat]").forEach((btn) => {
                    const isAct = btn.dataset.vkCat === activeCat;
                    btn.classList.toggle("is-active", isAct);
                    btn.setAttribute("aria-selected", String(isAct));
                    if (isAct) activeBtn = btn;
                });
                window.BentoUI?.syncPill(catBar, activeBtn, { animate: true });
            }
        }

        const q = normalizeSearch(searchQuery);
        const filtered = (data.items || []).filter((item) => {
            if (activeCat !== "all" && item.category !== activeCat) return false;
            if (favOnly && !favSet.has(item.slug)) return false;
            if (q) {
                const hay = normalizeSearch(`${item.title} ${item.shortDesc} ${item.categoryLabel} ${item.occasion}`);
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const grid = document.getElementById("vk-list-grid");
        if (!grid) return;

        if (!filtered.length) {
            grid.innerHTML = `<div class="vk-empty">Không tìm thấy bài văn khấn phù hợp. Hãy thử từ khóa ngắn hơn hoặc bỏ lọc Đã lưu.</div>`;
            return;
        }

        grid.innerHTML = filtered
            .map((item) => {
                const saved = favSet.has(item.slug);
                const href = `./vankhan-detail.html?slug=${encodeURIComponent(item.slug)}`;
                return `
                    <article class="vk-item-card">
                        <div class="vk-item-card__top">
                            <span class="vk-item-card__cat">${escapeHtml(item.categoryLabel)}</span>
                            <button
                                type="button"
                                class="vk-item-card__fav ${saved ? "is-saved" : ""}"
                                data-vk-fav="${escapeHtml(item.slug)}"
                                aria-pressed="${saved}"
                                aria-label="${saved ? "Bỏ lưu bài khấn" : "Lưu bài khấn"}"
                                title="${saved ? "Đã lưu" : "Lưu bài khấn"}"
                            >${sym("bookmark")}</button>
                        </div>
                        <h2 class="vk-item-card__title">
                            <a href="${href}">${escapeHtml(item.title)}</a>
                        </h2>
                        <p class="vk-item-card__desc">${escapeHtml(item.shortDesc)}</p>
                        <div class="vk-item-card__foot">
                            <small>${escapeHtml(item.occasion)}</small>
                            <a href="${href}" class="vk-item-card__open">
                                <span>Đọc bài khấn</span>
                                ${sym("arrow-right")}
                            </a>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    const initListPage = async () => {
        try {
            const data = await fetchVanKhanData();
            renderListPage(data);

            document.getElementById("vk-cat-bar")?.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-vk-cat]");
                if (!btn) return;
                activeCat = btn.dataset.vkCat;
                renderListPage(data);
            });

            document.getElementById("vk-fav-only-btn")?.addEventListener("click", (e) => {
                favOnly = !favOnly;
                const btn = e.currentTarget;
                btn.classList.toggle("is-active", favOnly);
                btn.setAttribute("aria-pressed", String(favOnly));
                renderListPage(data);
            });

            document.getElementById("vk-search-input")?.addEventListener("input", (e) => {
                searchQuery = e.target.value;
                renderListPage(data);
            });

            document.getElementById("vk-list-grid")?.addEventListener("click", (e) => {
                const favBtn = e.target.closest("[data-vk-fav]");
                if (!favBtn) return;
                toggleFavorite(favBtn.dataset.vkFav);
                renderListPage(data);
            });

            const syncListPage = () => renderListPage(data);
            window.addEventListener("reminder-updated", syncListPage);
            window.addEventListener("storage", (e) => {
                if (e.key === USER_STORAGE_KEY || e.key === VK_PREFS_KEY) syncListPage();
            });
        } catch (err) {
            const grid = document.getElementById("vk-list-grid");
            if (grid)
                grid.innerHTML = `<div class="vk-empty">Không thể tải kho văn khấn lúc này. Vui lòng thử tải lại trang.</div>`;
        }
    };

    // ==================== 2. TRANG CHI TIẾT HÀNH LỄ (VANKHAN-DETAIL.HTML) ====================
    const showDetailFeedback = (msg) => {
        const el = document.getElementById("vk-detail-feedback");
        if (!el) return;
        el.textContent = msg;
        el.hidden = false;
        clearTimeout(el._timer);
        el._timer = setTimeout(() => {
            el.hidden = true;
        }, 3200);
    };

    const buildInterpolatedLines = (item, { html = true } = {}) => {
        const ctx = getAutoContext();
        const star = NINE_STARS.find((s) => s.id === selectedStarId) || NINE_STARS[0];

        const tokens = {
            TIN_CHU: ctx.name,
            NAM_SINH_AM: ctx.birth,
            DIA_CHI: ctx.address,
            NGAY_AM_HOM_NAY: ctx.todayLunarFull,
            NAM_AM_CAN_CHI: `${ctx.yearCanChi} (${ctx.lYear})`,
            SAO_TEN: star.name,
            SAO_DANH_HIEU: star.title,
            SAO_SO_DEN: star.lamps,
            SAO_HUONG: star.direction,
        };

        return (item.prayer || []).map((line) => {
            if (!html) {
                return line.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, k) => tokens[k] ?? "");
            }
            const safeLine = escapeHtml(line);
            return safeLine.replace(
                /\{\{([A-Z0-9_]+)\}\}/g,
                (_, k) => `<span class="vk-token">${escapeHtml(tokens[k] ?? "")}</span>`,
            );
        });
    };

    const renderPrayerContent = () => {
        const body = document.getElementById("vk-prayer-body");
        if (!body || !currentItem) return;
        const htmlLines = buildInterpolatedLines(currentItem, { html: true });
        body.innerHTML = htmlLines.map((l) => `<p>${l}</p>`).join("");
        body.style.setProperty("--vk-font-scale", String(fontScale));
        setText("vk-font-scale-label", `${Math.round(fontScale * 100)}%`);
    };

    const renderOfferingsChecklist = (item) => {
        const ul = document.getElementById("vk-offerings-list");
        if (!ul) return;
        const prefs = loadPrefs();
        const checkedArr = Array.isArray(prefs.checkedOfferings[item.slug]) ? prefs.checkedOfferings[item.slug] : [];
        const checkedSet = new Set(checkedArr);

        ul.innerHTML = (item.offerings || [])
            .map((text, idx) => {
                const isDone = checkedSet.has(idx);
                return `
                    <li class="${isDone ? "is-done" : ""}">
                        <label>
                            <input type="checkbox" data-vk-off-idx="${idx}" ${isDone ? "checked" : ""} />
                            <span>${escapeHtml(text)}</span>
                        </label>
                    </li>
                `;
            })
            .join("");
    };

    const stopSpeech = () => {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        isSpeaking = false;
        const btn = document.getElementById("vk-tts-btn");
        if (btn) {
            btn.classList.remove("is-active");
            btn.setAttribute("aria-pressed", "false");
            btn.innerHTML = `${sym("volume")}<span>Nghe đọc</span>`;
        }
    };

    const toggleSpeech = () => {
        if (!currentItem) return;
        if (isSpeaking) {
            stopSpeech();
            return;
        }
        const plainText = `${currentItem.title}. ${buildInterpolatedLines(currentItem, { html: false }).join(". ")}`;
        if (!("speechSynthesis" in window)) {
            showDetailFeedback("Trình duyệt chưa hỗ trợ đọc văn bản tự động.");
            return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(plainText);
        utter.lang = "vi-VN";
        utter.rate = 0.92;
        utter.onend = stopSpeech;
        utter.onerror = stopSpeech;
        isSpeaking = true;

        const btn = document.getElementById("vk-tts-btn");
        if (btn) {
            btn.classList.add("is-active");
            btn.setAttribute("aria-pressed", "true");
            btn.innerHTML = `${sym("volume")}<span>Dừng đọc</span>`;
        }
        window.speechSynthesis.speak(utter);
    };

    const printPrayerA4 = () => {
        if (!currentItem) return;
        const lines = buildInterpolatedLines(currentItem, { html: false });
        const win = window.open("", "_blank", "width=840,height=720");
        if (!win) {
            showDetailFeedback("Trình duyệt đang chặn cửa sổ in — vui lòng cho phép popup.");
            return;
        }
        win.document.open();
        win.document.write(`<!doctype html>
<html lang="vi"><head><meta charset="UTF-8"><title>${escapeHtml(currentItem.title)} - Lịch Phong Thủy</title>
<style>
    body { font-family: "Segoe UI", Arial, sans-serif; color: #0f172a; padding: 32px 42px; line-height: 1.8; font-size: 15px; }
    h1 { margin: 0 0 8px; font-size: 22px; color: #b91c1c; text-align: center; }
    .sub { text-align: center; color: #475569; margin: 0 0 24px; font-size: 13px; }
    p { margin: 0 0 12px; }
    p:first-of-type, p:last-of-type { text-align: center; font-weight: 700; }
    .foot { margin-top: 28px; padding-top: 12px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #64748b; text-align: center; }
</style></head><body>
    <h1>${escapeHtml(currentItem.title)}</h1>
    <div class="sub">${escapeHtml(currentItem.occasion)} — lichphongthuy.vn</div>
    ${lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}
    <div class="foot">In từ Kho Văn Khấn Cổ Truyền — Lịch Phong Thủy (lichphongthuy.vn)</div>
</body></html>`);
        win.document.close();
        win.focus();
        setTimeout(() => win.print(), 250);
    };

    const initDetailPage = async () => {
        try {
            const data = await fetchVanKhanData();
            const params = new URLSearchParams(window.location.search);
            const slug = params.get("slug") || data.items?.[0]?.slug;
            const starParam = params.get("star");
            if (starParam && NINE_STARS.some((s) => s.id === starParam)) {
                selectedStarId = starParam;
            }

            currentItem = data.items.find((i) => i.slug === slug) || data.items[0];
            if (!currentItem) return;

            const prefs = loadPrefs();
            fontScale = Math.min(1.4, Math.max(0.85, prefs.fontScale || 1));

            // Cập nhật SEO động đầy đủ (title, description, canonical, OG)
            const detailTitle = `${currentItem.title} — Lịch Phong Thủy`;
            const detailDesc = currentItem.shortDesc || "";
            const detailCanonical = `https://lichphongthuy.vn/vankhan-detail.html?slug=${encodeURIComponent(currentItem.slug)}`;
            document.title = detailTitle;
            document.querySelector('meta[name="description"]')?.setAttribute("content", detailDesc);
            document.querySelector('meta[property="og:title"]')?.setAttribute("content", detailTitle);
            document.querySelector('meta[property="og:description"]')?.setAttribute("content", detailDesc);
            document.querySelector('meta[property="og:url"]')?.setAttribute("content", detailCanonical);
            document.querySelector('link[rel="canonical"]')?.setAttribute("href", detailCanonical);

            setText("vk-detail-cat", currentItem.categoryLabel);
            setText("vk-detail-occasion", currentItem.occasion);
            setText("vk-detail-title", currentItem.title);
            setText("vk-detail-desc", currentItem.shortDesc);

            const ctx = getAutoContext();
            setText("vk-today-lunar-pill", `Âm lịch hôm nay: ${ctx.todayLunarText}`);

            const inpName = document.getElementById("vk-inp-name");
            const inpBirth = document.getElementById("vk-inp-birth");
            const inpAddr = document.getElementById("vk-inp-address");
            if (inpName) inpName.value = ctx.rawName || "";
            if (inpBirth) inpBirth.value = ctx.rawBirth || "";
            if (inpAddr) inpAddr.value = ctx.rawAddress || "";

            // Nếu là bài Cúng Sao Giải Hạn -> hiện bộ chọn 9 Sao Cửu Diệu
            const starField = document.getElementById("vk-star-field");
            if (currentItem.slug === "cung-sao-giai-han" && starField) {
                starField.hidden = false;
                if (window.BentoControls) {
                    window.BentoControls.createSelect(document.getElementById("vk-star-select-ctrl"), {
                        id: "vk-star-bento",
                        value: selectedStarId,
                        options: NINE_STARS.map((s) => ({
                            value: s.id,
                            label: `Sao ${s.name}`,
                            sub: `${s.lamps} • ${s.direction}`,
                        })),
                        onChange: (val) => {
                            selectedStarId = val;
                            try {
                                const u = new URL(window.location.href);
                                u.searchParams.set("star", selectedStarId);
                                window.history.replaceState({}, "", `${u.pathname}${u.search}${u.hash}`);
                            } catch (err) {
                                // ignore on file://
                            }
                            renderPrayerContent();
                        },
                    });
                }
            }

            // Trạng thái nút Lưu bài này
            const syncFavBtn = () => {
                const isSaved = loadPrefs().favorites.includes(currentItem.slug);
                const btn = document.getElementById("vk-detail-fav-btn");
                if (!btn) return;
                btn.classList.toggle("is-saved", isSaved);
                btn.setAttribute("aria-pressed", String(isSaved));
                btn.innerHTML = `${sym("bookmark")}<span>${isSaved ? "Đã lưu bài này" : "Lưu bài này"}</span>`;
            };
            syncFavBtn();

            renderPrayerContent();
            renderOfferingsChecklist(currentItem);

            // Lưu ý & Công cụ liên quan
            const notesUl = document.getElementById("vk-notes-list");
            if (notesUl) {
                notesUl.innerHTML = (currentItem.notes || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("");
            }

            const toolBtn = document.getElementById("vk-related-tool-btn");
            if (toolBtn && currentItem.relatedTool) {
                toolBtn.href = currentItem.relatedTool.href;
                toolBtn.innerHTML = `<span>${escapeHtml(currentItem.relatedTool.label)}</span>${sym("arrow-right")}`;
                toolBtn.hidden = false;
            }

            // Bài văn khấn liên quan
            const relBox = document.getElementById("vk-related-list");
            if (relBox) {
                const others = data.items
                    .filter((i) => i.slug !== currentItem.slug)
                    .sort(
                        (a, b) =>
                            (b.category === currentItem.category ? 1 : 0) -
                            (a.category === currentItem.category ? 1 : 0),
                    )
                    .slice(0, 4);
                relBox.innerHTML = others
                    .map(
                        (o) => `
                            <a href="./vankhan-detail.html?slug=${encodeURIComponent(o.slug)}">
                                <span>${escapeHtml(o.title)}</span>
                                ${sym("arrow-right")}
                            </a>
                        `,
                    )
                    .join("");
            }

            // Bind sự kiện Live Auto-Fill
            const handlePersonalInput = () => {
                savePrefs({
                    name: inpName?.value.trim() || "",
                    birth: inpBirth?.value.trim() || "",
                    address: inpAddr?.value.trim() || "",
                });
                renderPrayerContent();
            };
            inpName?.addEventListener("input", handlePersonalInput);
            inpBirth?.addEventListener("input", handlePersonalInput);
            inpAddr?.addEventListener("input", handlePersonalInput);

            // Checklist sắm lễ
            document.getElementById("vk-offerings-list")?.addEventListener("change", (e) => {
                const cb = e.target.closest("[data-vk-off-idx]");
                if (!cb) return;
                const idx = Number(cb.dataset.vkOffIdx);
                const cur = loadPrefs();
                const map = cur.checkedOfferings || {};
                const set = new Set(Array.isArray(map[currentItem.slug]) ? map[currentItem.slug] : []);
                if (cb.checked) set.add(idx);
                else set.delete(idx);
                map[currentItem.slug] = Array.from(set);
                savePrefs({ checkedOfferings: map });
                cb.closest("li")?.classList.toggle("is-done", cb.checked);
            });

            // Thanh hành lễ
            document.getElementById("vk-detail-fav-btn")?.addEventListener("click", () => {
                const saved = toggleFavorite(currentItem.slug);
                syncFavBtn();
                showDetailFeedback(saved ? "Đã lưu vào mục Văn khấn đã lưu." : "Đã bỏ lưu bài văn khấn này.");
            });

            document.getElementById("vk-font-dec")?.addEventListener("click", () => {
                fontScale = Math.max(0.85, Number((fontScale - 0.1).toFixed(2)));
                savePrefs({ fontScale });
                renderPrayerContent();
            });

            document.getElementById("vk-font-inc")?.addEventListener("click", () => {
                fontScale = Math.min(1.4, Number((fontScale + 0.1).toFixed(2)));
                savePrefs({ fontScale });
                renderPrayerContent();
            });

            const wakeLockBtn = document.getElementById("vk-wakelock-btn");
            const requestWakeLock = async ({ silent = false } = {}) => {
                if (!("wakeLock" in navigator) || !wakeLockBtn) return false;
                try {
                    wakeLockSentinel = await navigator.wakeLock.request("screen");
                    wakeLockBtn.classList.add("is-active");
                    wakeLockBtn.setAttribute("aria-pressed", "true");
                    if (!silent) showDetailFeedback("Đang giữ sáng màn hình để bạn đọc văn khấn liên tục.");
                    wakeLockSentinel.addEventListener("release", () => {
                        wakeLockSentinel = null;
                        if (!wakeLockWanted) {
                            wakeLockBtn.classList.remove("is-active");
                            wakeLockBtn.setAttribute("aria-pressed", "false");
                        }
                    });
                    return true;
                } catch (err) {
                    if (!silent) showDetailFeedback("Không thể bật chế độ giữ sáng màn hình lúc này.");
                    return false;
                }
            };

            wakeLockBtn?.addEventListener("click", async () => {
                if (!("wakeLock" in navigator)) {
                    showDetailFeedback("Trình duyệt hiện tại không hỗ trợ giữ sáng màn hình tự động.");
                    return;
                }
                if (wakeLockWanted || wakeLockSentinel) {
                    wakeLockWanted = false;
                    try {
                        await wakeLockSentinel?.release();
                    } catch (err) {
                        // ignore
                    }
                    wakeLockSentinel = null;
                    wakeLockBtn.classList.remove("is-active");
                    wakeLockBtn.setAttribute("aria-pressed", "false");
                    showDetailFeedback("Đã tắt chế độ giữ sáng màn hình.");
                } else {
                    wakeLockWanted = true;
                    const ok = await requestWakeLock({ silent: false });
                    if (!ok) wakeLockWanted = false;
                }
            });

            document.addEventListener("visibilitychange", () => {
                if (!document.hidden && wakeLockWanted && !wakeLockSentinel) {
                    requestWakeLock({ silent: true });
                }
            });

            document.getElementById("vk-tts-btn")?.addEventListener("click", toggleSpeech);

            document.getElementById("vk-copy-btn")?.addEventListener("click", async () => {
                const plain = `${currentItem.title.toUpperCase()}\n\n${buildInterpolatedLines(currentItem, { html: false }).join("\n\n")}`;
                const copied =
                    typeof window.BentoUI?.copyTextSafe === "function"
                        ? await window.BentoUI.copyTextSafe(plain)
                        : await navigator.clipboard
                              .writeText(plain)
                              .then(() => true)
                              .catch(() => false);
                showDetailFeedback(
                    copied
                        ? "Đã sao chép trọn bộ bài văn khấn (đã điền sẵn tên)!"
                        : "Trình duyệt chưa cấp quyền sao chép tự động.",
                );
            });

            document.getElementById("vk-share-btn")?.addEventListener("click", async () => {
                const shareUrl = window.location.href;
                if (typeof window.BentoUI?.openShareModal === "function") {
                    window.BentoUI.openShareModal({
                        badge: `Văn Khấn Cổ Truyền • ${currentItem.categoryLabel}`,
                        title: currentItem.title,
                        text: currentItem.shortDesc,
                        url: shareUrl,
                    });
                    return;
                }
                const copied =
                    typeof window.BentoUI?.copyTextSafe === "function"
                        ? await window.BentoUI.copyTextSafe(shareUrl)
                        : await navigator.clipboard
                              .writeText(shareUrl)
                              .then(() => true)
                              .catch(() => false);
                showDetailFeedback(
                    copied ? "Đã sao chép đường dẫn bài văn khấn!" : "Hãy sao chép đường dẫn trên thanh địa chỉ.",
                );
            });

            document.getElementById("vk-print-btn")?.addEventListener("click", printPrayerA4);
            window.addEventListener("beforeunload", stopSpeech);
            window.addEventListener("storage", (e) => {
                if (e.key === USER_STORAGE_KEY || e.key === VK_PREFS_KEY) {
                    syncFavBtn();
                    renderPrayerContent();
                    renderOfferingsChecklist(currentItem);
                }
            });
        } catch (err) {
            setText("vk-detail-title", "Không tìm thấy bài văn khấn");
        }
    };

    document.addEventListener("DOMContentLoaded", () => {
        const page = document.body.dataset.page;
        if (page === "vankhan") initListPage();
        else if (page === "vankhan-detail") initDetailPage();
    });
})();
