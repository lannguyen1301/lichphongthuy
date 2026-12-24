// assets/js/profile.js
// Điều khiển trọn bộ profile.html: Banner Bản Mệnh, Thẻ Tiến Độ Hoàn Thiện Hồ Sơ (Điểm chạm 2),
// Radar Thời Vận, Checklist Đời Sống (Life Todo), 4 Thẻ Chỉ Số Mở Rộng, Tab "Bản Đồ Huyền Học",
// Form Thông Tin Cá Nhân (Điểm chạm 3: ghi chú sát trường, SĐT tùy chọn, 3 chế độ giờ sinh Chính xác / Ước lượng / Bỏ qua),
// Đồng bộ 2 chiều vào feng_shui_registered_users (chống mất ngày giờ sinh khi đăng xuất -> đăng nhập lại),
// Gia đình Hợp/Xung + Bảng Sao Hạn Gia Đình, Ăn chay, Ngày giỗ & Backup JSON.
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";
    const ANNIV_STORAGE_KEY = "feng_shui_lunar_anniversaries";
    const LIFE_TODO_KEY = "feng_shui_life_todos_v1";
    const DIVINATION_JOURNAL_KEY = "feng_shui_divination_journal_v1";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const PHONE_REGEX = /^(0|\+84)[0-9]{9,10}$/;
    const STRONG_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    const HOURS_12 = [
        { key: "ty", name: "Tý", range: "23:00 - 01:00" },
        { key: "suu", name: "Sửu", range: "01:00 - 03:00" },
        { key: "dan", name: "Dần", range: "03:00 - 05:00" },
        { key: "mao", name: "Mão", range: "05:00 - 07:00" },
        { key: "thin", name: "Thìn", range: "07:00 - 09:00" },
        { key: "ty_snake", name: "Tỵ", range: "09:00 - 11:00" },
        { key: "ngo", name: "Ngọ", range: "11:00 - 13:00" },
        { key: "mui", name: "Mùi", range: "13:00 - 15:00" },
        { key: "than", name: "Thân", range: "15:00 - 17:00" },
        { key: "dau", name: "Dậu", range: "17:00 - 19:00" },
        { key: "tuat", name: "Tuất", range: "19:00 - 21:00" },
        { key: "hoi", name: "Hợi", range: "21:00 - 23:00" },
    ];

    const ELEM_VN = { metal: "Hành Kim", wood: "Hành Mộc", water: "Hành Thủy", fire: "Hành Hỏa", earth: "Hành Thổ" };
    const ELEM_SHORT = { metal: "Kim", wood: "Mộc", water: "Thủy", fire: "Hỏa", earth: "Thổ" };
    const ELEM_COLORS = {
        wood: "#10b981",
        fire: "#ef4444",
        earth: "#d97706",
        metal: "#64748b",
        water: "#2563eb",
    };

    const HOUR_PRECISION_LABELS = {
        exact: "Giờ sinh chính xác",
        estimated: "Giờ sinh ước lượng",
        unknown: "Bỏ qua giờ sinh (Tam Trụ)",
    };

    let pickerCalMode = "solar"; // "solar" | "lunar"
    let pickerDay = 13;
    let pickerMonth = 1;
    let pickerYear = 1987;
    let pickerYearStart = 1980;
    let pickerHourKey = "mao";
    let pickerHourPrecision = "exact"; // "exact" | "estimated" | "unknown"
    let pickerHourKnown = true;
    let activeRadarMode = "today";
    let profileSaoHanYear = new Date().getFullYear();
    let activateProfileTabRef = null;

    const pad = (n) => String(n).padStart(2, "0");
    const calcYearRangeStart = (yr) => {
        const base = 1900 + Math.floor((yr - 1900) / 12) * 12;
        return Math.max(1900, Math.min(2089, base));
    };
    const getYearCanChiLabel = (yr) => {
        if (window.SaoHanEngine?.getCanChiYear) return window.SaoHanEngine.getCanChiYear(yr);
        if (window.LunarEngine?.THIEN_CAN && window.LunarEngine?.DIA_CHI) {
            return `${window.LunarEngine.THIEN_CAN[(yr + 6) % 10]} ${window.LunarEngine.DIA_CHI[(yr + 8) % 12]}`;
        }
        return "";
    };
    const profileSelectCtrls = {};

    const setProfileSelectValue = (hiddenId, val) => {
        const strVal = String(val ?? "");
        const hidden = document.getElementById(hiddenId);
        if (hidden) hidden.value = strVal;
        profileSelectCtrls[hiddenId]?.setValue?.(strVal);
    };

    const mountProfileSelect = (hiddenId, options, { alignRight = false } = {}) => {
        const mountEl = document.getElementById(`${hiddenId}-ctrl`);
        const hidden = document.getElementById(hiddenId);
        if (!mountEl || !hidden || !window.BentoControls?.createSelect) return null;
        const ctrl = window.BentoControls.createSelect(mountEl, {
            id: `${hiddenId}-bento`,
            value: hidden.value,
            options,
            alignRight,
            onChange: (val) => {
                hidden.value = String(val ?? "");
            },
        });
        profileSelectCtrls[hiddenId] = ctrl;
        return ctrl;
    };

    const initProfileBentoSelects = () => {
        mountProfileSelect("journal-type", [
            { value: "Kinh Dịch", label: "Kinh Dịch", sub: "64 Quẻ" },
            { value: "Tarot", label: "Tarot", sub: "78 Lá bài" },
            { value: "Chiêm nghiệm", label: "Chiêm nghiệm", sub: "Ghi chép riêng" },
        ]);
        mountProfileSelect(
            "family-relation",
            [
                { value: "Vợ / Chồng", label: "Vợ / Chồng" },
                { value: "Con cái", label: "Con cái" },
                { value: "Cha / Mẹ", label: "Cha / Mẹ" },
                { value: "Anh / Chị / Em", label: "Anh / Chị / Em" },
                { value: "Đối tác / Quý nhân", label: "Đối tác / Quý nhân" },
            ],
            { alignRight: true },
        );
        mountProfileSelect(
            "family-hour",
            HOURS_12.map((h) => ({ value: h.key, label: `Giờ ${h.name}`, sub: h.range })),
        );
        mountProfileSelect(
            "family-gender",
            [
                { value: "female", label: "Nữ mệnh" },
                { value: "male", label: "Nam mệnh" },
            ],
            { alignRight: true },
        );
        mountProfileSelect("rem-pre-time", [
            { value: "18:00", label: "18:00", sub: "Chiều tối" },
            { value: "19:00", label: "19:00", sub: "Tối sớm" },
            { value: "19:30", label: "19:30" },
            { value: "20:00", label: "20:00", sub: "Khuyên dùng" },
            { value: "21:00", label: "21:00", sub: "Trước khi ngủ" },
        ]);
        mountProfileSelect("rem-interval-hours", [
            { value: "2", label: "Mỗi 2 giờ", sub: "Đúng 1 Canh giờ ÂL" },
            { value: "3", label: "Mỗi 3 giờ" },
            { value: "4", label: "Mỗi 4 giờ" },
        ]);
        mountProfileSelect(
            "anniv-remind-before",
            [
                { value: "1", label: "Trước 1 ngày" },
                { value: "3", label: "Trước 3 ngày", sub: "Khuyên dùng" },
                { value: "7", label: "Trước 7 ngày" },
            ],
            { alignRight: true },
        );
    };
    const syncProfileTabInfoPills = ({ animate = false } = {}) => {
        window.BentoUI?.syncPill(document.getElementById("pf-cal-switch"), null, { animate });
        window.BentoUI?.syncPill(document.getElementById("pf-hour-precision-switch"), null, { animate });
        window.BentoUI?.syncPill(document.getElementById("profile-gender-group"), null, { animate });
    };
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const ico = (name, size = "sm") =>
        `<i class="util-ico${size ? ` util-ico--${size}` : ""} util-ico--${name}" aria-hidden="true"></i>`;

    const normalizePhone = (raw) =>
        String(raw || "")
            .replace(/[\s.-]/g, "")
            .trim();

    const setFieldError = (inputId, errorId, message = "") => {
        const input = document.getElementById(inputId);
        const errEl = document.getElementById(errorId);
        const hasErr = Boolean(message);
        if (input) input.setAttribute("aria-invalid", String(hasErr));
        if (errEl) {
            errEl.textContent = message;
            errEl.hidden = !hasErr;
        }
    };

    const bindClearErrorOnInput = (pairs = []) => {
        pairs.forEach(([inputId, errorId]) => {
            document.getElementById(inputId)?.addEventListener("input", () => setFieldError(inputId, errorId, ""));
        });
    };

    const getInitials = (name) => {
        const parts = String(name || "TV")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        return parts.length === 1
            ? parts[0].slice(0, 2).toUpperCase()
            : `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const getTodayKey = () => {
        const now = new Date();
        return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    };

    const resolveHourPrecision = (user) => {
        if (["exact", "estimated", "unknown"].includes(user?.birthHourPrecision)) {
            return user.birthHourPrecision;
        }
        if (user?.birthHourKnown === false || user?.birthHourKey === "unknown") {
            return "unknown";
        }
        return "exact";
    };

    const getRegisteredUsers = () => {
        try {
            const raw = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
            return Array.isArray(raw) ? raw : [];
        } catch (err) {
            return [];
        }
    };

    const syncUserToRegisteredDb = (userObj, prevEmail = "") => {
        if (!userObj?.email) return;
        const targetEmail = userObj.email.trim().toLowerCase();
        const prevLower = String(prevEmail || "")
            .trim()
            .toLowerCase();
        const list = getRegisteredUsers();

        let idx = prevLower
            ? list.findIndex(
                  (u) =>
                      String(u?.email || "")
                          .trim()
                          .toLowerCase() === prevLower,
              )
            : -1;
        if (idx === -1) {
            idx = list.findIndex(
                (u) =>
                    String(u?.email || "")
                        .trim()
                        .toLowerCase() === targetEmail,
            );
        }

        if (idx !== -1) {
            list[idx] = { ...list[idx], ...userObj };
        } else {
            list.push({ ...userObj });
        }
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(list));
    };

    const ensureUser = () => {
        let user = window.ReminderEngine?.getStoredUser();
        if (!user) {
            user = {
                ...window.ReminderEngine.DEFAULT_USER_TEMPLATE,
                phone: "",
                birthdateConfirmed: true,
                birthHourPrecision: "exact",
                profileCompleted: true,
                vegetarian: { ...window.ReminderEngine.DEFAULT_VEGETARIAN_CFG },
                reminders: { ...window.ReminderEngine.DEFAULT_REMINDER_CFG },
            };
            saveUser(user, { syncDb: true });
        }
        return user;
    };

    const saveUser = (userObj, { syncDb = true, prevEmail = "" } = {}) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
        if (syncDb) syncUserToRegisteredDb(userObj, prevEmail);
        if (userObj.element && typeof window.setFengShuiTheme === "function") {
            window.setFengShuiTheme(userObj.element);
        }
        window.dispatchEvent(new Event("template-loaded"));
        window.dispatchEvent(new Event("reminder-updated"));
    };

    const showAlert = (msg, type = "success") => {
        const box = document.getElementById("profile-alert");
        if (!box) return;
        box.dataset.type = type;
        box.textContent = msg;
        box.hidden = false;
        box.focus();
    };

    const getBaziLinkHref = (user) => {
        const precision = resolveHourPrecision(user);
        const hParam =
            precision !== "unknown" && user.birthHourKey ? `&hour=${encodeURIComponent(user.birthHourKey)}` : "";
        return `./bazi.html?date=${encodeURIComponent(user.birthdate)}${hParam}&gender=${encodeURIComponent(user.gender || "male")}`;
    };

    // ==================== 0. ĐIỂM CHẠM 2 & 3: TIẾN ĐỘ HỒ SƠ & GỢI Ý SÁT TRƯỜNG ====================
    const evaluateProfileCompleteness = (user) => {
        const nameParts = String(user?.name || "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        const hasFullName = nameParts.length >= 2;
        const hasValidEmail = EMAIL_REGEX.test(String(user?.email || "").trim());
        const hasPhone = PHONE_REGEX.test(normalizePhone(user?.phone));
        const hasBirthdate =
            Boolean(user?.birthdate && /^\d{4}-\d{2}-\d{2}$/.test(user.birthdate)) &&
            user?.birthdateConfirmed !== false;
        const precision = resolveHourPrecision(user);
        const hasHourChoice = hasBirthdate && Boolean(precision);

        let percent = 0;
        if (hasFullName) percent += 25;
        if (hasBirthdate) percent += 35;
        if (hasHourChoice) percent += 25;
        if (hasValidEmail) percent += 15;

        const checks = [
            {
                key: "name",
                done: hasFullName,
                label: hasFullName ? "Họ tên đầy đủ" : "Bổ sung họ tên đầy đủ",
            },
            {
                key: "birthdate",
                done: hasBirthdate,
                label: hasBirthdate ? "Ngày tháng năm sinh" : "Xác nhận ngày tháng năm sinh",
            },
            {
                key: "hour",
                done: hasHourChoice,
                label: hasHourChoice ? HOUR_PRECISION_LABELS[precision] : "Chọn giờ sinh (hoặc bỏ qua)",
            },
            {
                key: "contact",
                done: hasValidEmail,
                label: hasPhone
                    ? "Email & SĐT liên hệ"
                    : hasValidEmail
                      ? "Email liên hệ (SĐT tùy chọn)"
                      : "Cập nhật Email / SĐT",
            },
        ];

        const firstMissingId = !hasFullName
            ? "profile-name"
            : !hasBirthdate
              ? "pf-day-dropdown"
              : !hasValidEmail
                ? "profile-email"
                : "profile-phone";

        return {
            percent,
            isComplete: percent >= 100,
            precision,
            hasPhone,
            checks,
            firstMissingId,
        };
    };

    const renderProfileCompleteness = (user) => {
        const banner = document.querySelector(".profile-banner");
        if (!banner) return;

        let card = document.getElementById("profile-completeness-card");
        if (!card) {
            card = document.createElement("section");
            card.id = "profile-completeness-card";
            card.className = "profile-completeness";
            card.setAttribute("aria-live", "polite");
            banner.insertAdjacentElement("afterend", card);
        }

        const st = evaluateProfileCompleteness(user);
        card.classList.toggle("is-complete", st.isComplete);

        if (st.isComplete) {
            const precisionNote =
                st.precision === "estimated"
                    ? "Đang dùng giờ sinh ước lượng — khi xem Tử Vi nên đối chiếu thêm 1 canh giờ lân cận."
                    : st.precision === "unknown"
                      ? "Đang dùng chế độ Tam Trụ (bỏ qua giờ sinh)."
                      : "Mọi luận giải Bát Tự, Tử Vi và Thần Số Học đang tính theo hồ sơ chính chủ của bạn.";

            card.innerHTML = `
                <div class="profile-completeness__compact">
                    <div class="profile-completeness__compact-main">
                        <span class="profile-completeness__status-pill">
                            ${ico("check-circle")}
                            <span>Hồ sơ Bản mệnh đã đầy đủ (100%)</span>
                        </span>
                        <p class="profile-completeness__compact-note">${escapeHtml(precisionNote)}</p>
                    </div>
                    <button type="button" class="profile-completeness__edit-link" id="profile-complete-edit-btn">
                        Chỉnh sửa thông tin
                    </button>
                </div>
            `;

            document.getElementById("profile-complete-edit-btn")?.addEventListener("click", () => {
                if (typeof activateProfileTabRef === "function") activateProfileTabRef("info", false);
                document.getElementById("form-profile")?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
            return;
        }

        const chipsHtml = st.checks
            .map(
                (c) => `
                <span class="profile-completeness__chip ${c.done ? "is-done" : "is-missing"}">
                    ${ico(c.done ? "check-circle" : "alert-triangle")}
                    <span>${escapeHtml(c.label)}</span>
                </span>
            `,
            )
            .join("");

        card.innerHTML = `
            <div class="profile-completeness__top">
                <div class="profile-completeness__head-text">
                    <span class="profile-completeness__eyebrow">Hoàn thiện hồ sơ để luận giải chính xác nhất</span>
                    <h2 class="profile-completeness__title">Tiến độ thông tin Bản mệnh: <strong>${st.percent}%</strong></h2>
                    <p class="profile-completeness__desc">
                        Vui lòng nhập đầy đủ <strong>Họ tên</strong>, xác nhận đúng <strong>Ngày tháng năm sinh</strong> và
                        <strong>Giờ sinh</strong> (có thể ước lượng hoặc chọn bỏ qua theo chế độ Tam Trụ).
                        Thông tin <strong>Email / SĐT</strong> chỉ dùng để đồng bộ tài khoản và gửi lịch nhắc riêng.
                    </p>
                </div>
                <button type="button" class="btn profile-completeness__cta" id="profile-complete-now-btn">
                    <span>Cập nhật ngay</span>
                    ${ico("arrow-right")}
                </button>
            </div>
            <div class="profile-completeness__bar" role="progressbar" aria-valuenow="${st.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ hoàn thiện hồ sơ Bản mệnh">
                <span style="width:${st.percent}%"></span>
            </div>
            <div class="profile-completeness__chips">${chipsHtml}</div>
        `;

        document.getElementById("profile-complete-now-btn")?.addEventListener("click", () => {
            if (typeof activateProfileTabRef === "function") activateProfileTabRef("info", false);
            const formEl = document.getElementById("form-profile");
            formEl?.scrollIntoView({ behavior: "smooth", block: "start" });
            setTimeout(() => {
                const target = document.getElementById(st.firstMissingId);
                if (target?.tagName === "DETAILS") {
                    target.setAttribute("open", "");
                    target.querySelector("summary")?.focus();
                } else {
                    target?.focus();
                }
            }, 320);
        });
    };

    const syncHourPrecisionUI = () => {
        pickerHourKnown = pickerHourPrecision !== "unknown";

        const unknownCb = document.getElementById("pf-unknown-hour");
        if (unknownCb) unknownCb.checked = !pickerHourKnown;

        let actPrecBtn = null;
        document.querySelectorAll("[data-hour-precision]").forEach((btn) => {
            const active = btn.dataset.hourPrecision === pickerHourPrecision;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
            if (active) actPrecBtn = btn;
        });
        window.BentoUI?.syncPill(document.getElementById("pf-hour-precision-switch"), actPrecBtn, { animate: true });

        const noteEl = document.getElementById("pf-hour-precision-note");
        if (noteEl) {
            if (pickerHourPrecision === "estimated") {
                noteEl.textContent =
                    "Đang chọn giờ sinh ước lượng: khi xem Tử Vi hoặc Bát Tự, nên đối chiếu thêm 1 canh giờ liền kề để kiểm chứng độ khớp.";
            } else if (pickerHourPrecision === "unknown") {
                noteEl.textContent =
                    "Đang bỏ qua giờ sinh: hệ thống tự động tính theo chế độ Tam Trụ (Năm – Tháng – Ngày) và ẩn Trụ Giờ.";
            } else {
                noteEl.textContent =
                    "Giờ sinh chính xác giúp an đủ 4 Trụ Bát Tự và định chuẩn Cung Mệnh – Cung Thân trong Tử Vi.";
            }
        }
    };

    const enhanceProfileInfoForm = (user) => {
        const form = document.getElementById("form-profile");
        if (!form || form.dataset.enhanced === "true") return;
        form.dataset.enhanced = "true";

        // 1. Hộp nhắc ngắn ngay đầu Form Tab 1
        const notice = document.createElement("div");
        notice.className = "profile-form__notice";
        notice.innerHTML = `
            ${ico("sparkle")}
            <p>
                <strong>Để dữ liệu luận giải chính xác nhất:</strong> Hãy nhập đúng <strong>Họ tên đầy đủ</strong>,
                <strong>Ngày tháng năm sinh</strong> và <strong>Giờ sinh</strong> (có thể chọn ước lượng hoặc bỏ qua).
                <strong>Email / Số điện thoại</strong> chỉ phục vụ đồng bộ tài khoản &amp; nhận lịch nhắc riêng, hoàn toàn bảo mật.
            </p>
        `;
        form.prepend(notice);

        // 2. Ghi chú sát trường Họ tên & Email
        const addFieldGuide = (inputId, text) => {
            const input = document.getElementById(inputId);
            const group = input?.closest(".profile-form__group");
            if (!group || group.querySelector(".profile-form__guide")) return;
            const guide = document.createElement("small");
            guide.className = "profile-form__guide";
            guide.textContent = text;
            group.appendChild(guide);
        };

        addFieldGuide("profile-name", "Nhập đủ họ và tên có dấu để tính chuẩn 6 chỉ số Thần Số Học Pythagoras.");
        addFieldGuide("profile-email", "Dùng để định danh tài khoản, khôi phục hồ sơ và đồng bộ nhắc lịch cá nhân.");

        // 3. Bổ sung trường Số điện thoại (tùy chọn) ngay dưới hàng Tên/Email
        const emailRow = document.getElementById("profile-email")?.closest(".profile-form__row-2");
        if (emailRow && !document.getElementById("profile-phone")) {
            const phoneWrap = document.createElement("div");
            phoneWrap.className = "profile-form__group";
            phoneWrap.innerHTML = `
                <label for="profile-phone" class="profile-form__label">Số điện thoại (tùy chọn)</label>
                <input
                    type="tel"
                    id="profile-phone"
                    class="profile-form__input"
                    inputmode="tel"
                    autocomplete="tel"
                    placeholder="VD: 0912 345 678 (để nhận lịch nhắc &amp; bảo vệ tài khoản)"
                />
                <small class="profile-form__error" id="profile-phone-error" role="alert" hidden></small>
                <small class="profile-form__guide">Không ảnh hưởng kết quả lá số — chỉ dùng cho bảo mật và nhắc lịch khi bạn bật thông báo.</small>
            `;
            emailRow.insertAdjacentElement("afterend", phoneWrap);
        }

        const phoneInput = document.getElementById("profile-phone");
        if (phoneInput) phoneInput.value = user.phone || "";

        // 4. Nâng cấp cụm giờ sinh trong .profile-birth-controls thành 3 chế độ (Chính xác / Ước lượng / Bỏ qua)
        const birthControls = form.querySelector(".profile-birth-controls");
        const unknownLabel = document.getElementById("pf-unknown-hour")?.closest("label");
        if (birthControls && !document.getElementById("pf-hour-precision-group")) {
            if (unknownLabel) unknownLabel.hidden = true;

            const precisionWrap = document.createElement("div");
            precisionWrap.className = "profile-hour-precision";
            precisionWrap.id = "pf-hour-precision-group";
            precisionWrap.setAttribute("role", "group");
            precisionWrap.setAttribute("aria-label", "Độ chính xác của giờ sinh");
            precisionWrap.innerHTML = `
                <span class="profile-hour-precision__label">Giờ sinh:</span>
                <div class="profile-cal-switch profile-hour-precision__switch bento-pills bento-pills--sm" id="pf-hour-precision-switch" data-sliding-pill>
                    <button type="button" class="profile-cal-switch__btn bento-pills__item" data-hour-precision="exact" aria-pressed="true">Chính xác</button>
                    <button type="button" class="profile-cal-switch__btn bento-pills__item" data-hour-precision="estimated" aria-pressed="false">Ước lượng</button>
                    <button type="button" class="profile-cal-switch__btn bento-pills__item" data-hour-precision="unknown" aria-pressed="false">Bỏ qua (Tam Trụ)</button>
                </div>
            `;
            birthControls.appendChild(precisionWrap);

            precisionWrap.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-hour-precision]");
                if (!btn) return;
                pickerHourPrecision = btn.dataset.hourPrecision;
                syncHourPrecisionUI();
                renderBirthPickers();
            });
        }

        // 5. Ghi chú giải thích động ngay dưới lưới chọn ngày giờ sinh
        const pickerGrid = form.querySelector(".profile-form__picker-grid");
        if (pickerGrid && !document.getElementById("pf-hour-precision-note")) {
            const note = document.createElement("p");
            note.id = "pf-hour-precision-note";
            note.className = "profile-form__precision-note";
            pickerGrid.insertAdjacentElement("afterend", note);
        }

        syncHourPrecisionUI();
    };

    // ==================== 1. CUSTOM BENTO PICKER (DƯƠNG/ÂM + 3 CHẾ ĐỘ GIỜ SINH) ====================
    const renderPfYearGrid = (searchQuery = "") => {
        const yearList = document.getElementById("pf-year-list");
        if (!yearList) return;

        const trimmed = String(searchQuery || "").trim();
        pickerYearStart = Math.max(1900, Math.min(2089, pickerYearStart));
        const rangeEnd = Math.min(2100, pickerYearStart + 11);

        const rangeLabelEl = document.getElementById("pf-year-range-label");
        const navEl = rangeLabelEl?.closest(".bento-picker__nav");
        if (navEl) navEl.hidden = Boolean(trimmed);
        setText("pf-year-range-label", `${pickerYearStart} – ${rangeEnd}`);

        const prevBtn = document.getElementById("pf-year-prev-range");
        const nextBtn = document.getElementById("pf-year-next-range");
        if (prevBtn) prevBtn.disabled = pickerYearStart <= 1900;
        if (nextBtn) nextBtn.disabled = pickerYearStart >= 2089;

        if (window.BentoPicker?.renderYearsHtml) {
            yearList.innerHTML = window.BentoPicker.renderYearsHtml({
                selectedYear: pickerYear,
                startYear: pickerYearStart,
                minYear: 1900,
                maxYear: 2100,
                query: trimmed,
                getSubLabel: getYearCanChiLabel,
                dataAttr: "data-pf-year",
            });
            return;
        }

        yearList.innerHTML = Array.from({ length: 12 }, (_, i) => pickerYearStart + i)
            .filter((y) => y <= 2100)
            .map((y) => {
                const cc = getYearCanChiLabel(y);
                return `<li><button type="button" role="option" aria-selected="${y === pickerYear}" data-pf-year="${y}" class="bento-picker__option bento-picker__option--stack ${y === pickerYear ? "is-selected" : ""}"><span>${y}</span>${cc ? `<small>${escapeHtml(cc)}</small>` : ""}</button></li>`;
            })
            .join("");
    };

    const renderBirthPickers = () => {
        const isLunar = pickerCalMode === "lunar";
        const maxDays = isLunar ? 30 : new Date(pickerYear, pickerMonth, 0).getDate();
        if (pickerDay > maxDays) pickerDay = maxDays;
        const hourObj = HOURS_12.find((h) => h.key === pickerHourKey) || HOURS_12[3];
        const calSuffix = isLunar ? "(ÂL)" : "(DL)";

        const hourDisplayText =
            pickerHourPrecision === "unknown"
                ? "Bỏ qua (Chế độ Tam Trụ)"
                : pickerHourPrecision === "estimated"
                  ? `Khoảng Giờ ${hourObj.name} (${hourObj.range})`
                  : `Giờ ${hourObj.name} (${hourObj.range})`;

        setText("pf-label-day", `Ngày sinh ${calSuffix}`);
        setText("pf-label-month", `Tháng sinh ${calSuffix}`);
        setText("pf-label-year", `Năm sinh ${calSuffix}`);
        setText(
            "pf-day-pop-head",
            isLunar ? "Chọn ngày sinh Âm lịch (1 – 30)" : "Chọn ngày sinh Dương lịch",
        );
        setText(
            "pf-month-pop-head",
            isLunar ? "Chọn tháng Âm lịch (1 – 12)" : "Chọn tháng Dương lịch (1 – 12)",
        );
        setText("pf-day-text", `Ngày ${pad(pickerDay)}`);
        setText("pf-month-text", `Tháng ${pad(pickerMonth)}`);
        setText("pf-year-text", `Năm ${pickerYear}`);
        setText("pf-hour-text", hourDisplayText);

        const hourDd = document.getElementById("pf-hour-dropdown");
        if (hourDd) {
            hourDd.classList.toggle("is-disabled", !pickerHourKnown);
            if (!pickerHourKnown) hourDd.removeAttribute("open");
        }

        const dayList = document.getElementById("pf-day-list");
        if (dayList && window.BentoPicker?.renderDaysHtml) {
            dayList.innerHTML = window.BentoPicker.renderDaysHtml({
                selectedDay: pickerDay,
                maxDays,
                totalSlots: isLunar ? 30 : 31,
                dataAttr: "data-pf-day",
            });
        }

        const monthList = document.getElementById("pf-month-list");
        if (monthList && window.BentoPicker?.renderMonthsHtml) {
            const metaList = isLunar
                ? window.BentoPicker.LUNAR_MONTH_META || []
                : window.BentoPicker.SOLAR_MONTH_META || [];
            monthList.innerHTML = window.BentoPicker.renderMonthsHtml({
                selectedMonth: pickerMonth,
                metaList,
                dataAttr: "data-pf-month",
            });
        }

        renderPfYearGrid(document.getElementById("pf-year-search")?.value || "");

        const hourList = document.getElementById("pf-hour-list");
        if (hourList) {
            hourList.innerHTML = HOURS_12.map(
                (h) => `
                <li>
                    <button type="button" role="option" aria-selected="${h.key === pickerHourKey}" data-pf-hour="${h.key}" class="bento-picker__option bento-picker__option--row ${h.key === pickerHourKey ? "is-selected" : ""}">
                        <span>Giờ ${h.name}</span>
                        <small>${h.range}</small>
                    </button>
                </li>
            `,
            ).join("");
        }
    };

    // ==================== 2. CHECKLIST ĐỜI SỐNG HÔM NAY (LIFE TODO) ====================
    const loadLifeTodoStore = () => {
        const todayKey = getTodayKey();
        try {
            const raw = JSON.parse(localStorage.getItem(LIFE_TODO_KEY) || "{}");
            if (raw.date === todayKey) return raw;
        } catch (err) {
            // Reset ngày mới
        }
        return { date: todayKey, doneIds: [], customTasks: [] };
    };

    const saveLifeTodoStore = (store) => {
        localStorage.setItem(LIFE_TODO_KEY, JSON.stringify(store));
    };

    const renderLifeTodoList = (user, todayEval) => {
        const listEl = document.getElementById("profile-life-todo-list");
        if (!listEl || !todayEval) return;

        const store = loadLifeTodoStore();
        const doneSet = new Set(store.doneIds || []);
        const autoItems = [];

        if (todayEval.veg.isVegan) {
            autoItems.push({
                id: "auto_vegan",
                tag: "Ăn chay",
                text: `Duy trì thực đơn chay hôm nay (${todayEval.veg.summary})`,
                isCustom: false,
            });
        }
        if (todayEval.priorityHour) {
            autoItems.push({
                id: "auto_hour",
                tag: "Giờ đẹp",
                text: `Ưu tiên việc quan trọng khung ${todayEval.priorityHour.range} (Giờ ${todayEval.priorityHour.canchi} • ${todayEval.priorityHour.lucDieuName})`,
                isCustom: false,
            });
        }
        autoItems.push({
            id: "auto_dir",
            tag: "Xuất hành",
            text: `Đi hướng ${todayEval.bestDirection} • Tránh ${todayEval.avoidDirection}`,
            isCustom: false,
        });
        if (todayEval.bio?.criticalItems?.length) {
            const cNames = todayEval.bio.criticalItems.map((c) => c.name).join(", ");
            autoItems.push({
                id: "auto_bio",
                tag: "Sức khỏe",
                text: `Nhịp ${cNames} chạm điểm giao (0%) — ngủ sớm, tránh căng thẳng`,
                isCustom: false,
            });
        } else if (todayEval.bio?.peakItems?.length) {
            autoItems.push({
                id: "auto_bio_peak",
                tag: "Năng lượng",
                text: `Tận dụng đỉnh năng lượng ${todayEval.bio.peakItems[0].name} (+${todayEval.bio.peakItems[0].pct}%) để xử lý việc lớn`,
                isCustom: false,
            });
        }

        const customItems = (store.customTasks || []).map((t) => ({
            id: t.id,
            tag: "Cá nhân",
            text: t.text,
            isCustom: true,
        }));

        const allTasks = [...autoItems, ...customItems];
        const doneCount = allTasks.filter((t) => doneSet.has(t.id)).length;

        setText("profile-todo-count", `${doneCount}/${allTasks.length} xong`);
        setText(
            "profile-todo-progress",
            doneCount === allTasks.length && allTasks.length > 0
                ? "Tuyệt vời! Bạn đã hoàn thành trọn vẹn các lưu ý hôm nay."
                : `Tổng hợp từ Lịch Âm ${todayEval.lunarStr}, Dụng Thần & Nhịp Sinh Học của bạn.`,
        );

        listEl.innerHTML = allTasks
            .map((task) => {
                const checked = doneSet.has(task.id);
                return `
                    <li class="profile-todo-item ${checked ? "is-done" : ""}">
                        <label class="profile-todo-item__label">
                            <input type="checkbox" data-todo-toggle="${escapeHtml(task.id)}" ${checked ? "checked" : ""} />
                            <span class="profile-todo-item__tag">${escapeHtml(task.tag)}</span>
                            <span class="profile-todo-item__text">${escapeHtml(task.text)}</span>
                        </label>
                        ${
                            task.isCustom
                                ? `<button type="button" class="profile-todo-item__del" data-todo-del="${escapeHtml(task.id)}" aria-label="Xóa nhắc việc"><i class="ui-ico ui-ico--close" aria-hidden="true"></i></button>`
                                : ""
                        }
                    </li>
                `;
            })
            .join("");
    };

    // ==================== 3. 4 THẺ CHỈ SỐ BẢN MỆNH MỞ RỘNG (TẦNG 3) ====================
    const renderExtendedInsights = (user, todayEval) => {
        if (!todayEval?.destiny) return;
        const { destiny, bio } = todayEval;

        // 1. Nhịp sinh học mini 4 thanh
        const bioListEl = document.getElementById("profile-bio-mini-list");
        const bioNoteEl = document.getElementById("profile-bio-mini-note");
        if (bioListEl && bio) {
            bioListEl.innerHTML = bio.items
                .map((c, idx) => {
                    const width = Math.max(8, Math.round(((c.pct + 100) / 200) * 100));
                    const delay = (idx * 0.12).toFixed(2);
                    return `
                        <div
                            class="profile-bio-mini-row ${c.isCritical ? "is-critical" : ""}"
                            style="--bio-target:${width}%;--bio-delay:${delay}s;--bio-color:${c.color}"
                        >
                            <span class="profile-bio-mini-row__name">${escapeHtml(c.name)}</span>
                            <div class="profile-bio-mini-row__bar" aria-hidden="true">
                                <span class="profile-bio-mini-row__fill"></span>
                            </div>
                            <strong class="profile-bio-mini-row__val">
                                ${c.pct > 0 ? `+${c.pct}%` : `${c.pct}%`}
                            </strong>
                        </div>
                    `;
                })
                .join("");

            if (bioNoteEl) {
                if (bio.isFutureBirth) {
                    bioNoteEl.innerHTML = `<span class="profile-inline-note">${ico("alert-triangle")}<span>Ngày sinh đang nằm sau hôm nay</span></span>`;
                } else if (bio.criticalItems.length) {
                    const names = escapeHtml(bio.criticalItems.map((i) => i.name).join(", "));
                    bioNoteEl.innerHTML = `<span class="profile-inline-note">${ico("alert-triangle")}<span>Lưu ý giao điểm: ${names}</span></span>`;
                } else {
                    const avgText = bio.avgPct > 0 ? `+${bio.avgPct}%` : `${bio.avgPct}%`;
                    bioNoteEl.innerHTML = `<span class="profile-inline-note">${ico("sparkle")}<span>Năng lượng trung bình hôm nay: ${avgText}</span></span>`;
                }
            }
        }

        // 2. Cung Phi Bát Trạch
        if (destiny.cungPhi) {
            setText("profile-cungphi-group", destiny.cungPhi.group);
            setText("profile-cungphi-title", `Cung ${destiny.cungPhi.quai} (Hành ${destiny.cungPhi.element})`);
            const dirsEl = document.getElementById("profile-cungphi-dirs");
            if (dirsEl) {
                dirsEl.innerHTML = destiny.cungPhi.good
                    .map(
                        (g) =>
                            `<span class="profile-dir-chip"><strong>${escapeHtml(g.dir)}</strong> • ${escapeHtml(g.star)}</span>`,
                    )
                    .join("");
            }
            setText("profile-cungphi-bad", `Hướng nên tránh: ${destiny.cungPhi.bad.join(", ")}`);
        }

        // 3. Cung Hoàng Đạo (SVG thật) & Thần Số Học 3 chip mini
        if (destiny.westernZodiac) {
            const z = destiny.westernZodiac;
            const iconEl = document.getElementById("profile-zodiac-icon");
            if (iconEl) iconEl.src = `./assets/icons/horoscope/${z.slug}.svg`;
            setText("profile-zodiac-title", `${z.name} • Đường đời ${destiny.lifePath}`);
            setText("profile-zodiac-meta", `Nguyên tố ${z.element} • ${z.planet} (${z.range})`);

            const pillsEl = document.getElementById("profile-num-mini-pills");
            const num = destiny.numerology;
            if (pillsEl && num) {
                pillsEl.innerHTML = [
                    { label: "Sứ mệnh", val: num.expression },
                    { label: "Linh hồn", val: num.soulUrge },
                    { label: `Năm cá nhân ${new Date().getFullYear()}`, val: num.personalYear },
                ]
                    .map(
                        (it) =>
                            `<a href="./numerology-detail.html?num=${it.val}" title="Xem chi tiết Số ${it.val}">${escapeHtml(it.label)}: <strong>${it.val}</strong></a>`,
                    )
                    .join("");
            }
        }

        // 4. Quẻ Kinh Dịch Bản Mệnh
        if (destiny.birthHexagram) {
            const h = destiny.birthHexagram;
            setText("profile-hex-fortune", h.fortune);
            setText("profile-hex-title", `#${pad(h.id)} • ${h.name}`);
            setText("profile-hex-trigrams", `Thượng ${h.upperName} • Hạ ${h.lowerName}`);
            document.getElementById("profile-hex-link")?.setAttribute("href", h.href);
        }
    };

    // ==================== 4. TAB "BẢN ĐỒ HUYỀN HỌC" (BÁT TỰ • TỬ VI • 4 HẠN NĂM • THẦN SỐ • NHẬT KÝ) ====================
    const loadJournalList = () => {
        try {
            const arr = JSON.parse(localStorage.getItem(DIVINATION_JOURNAL_KEY) || "[]");
            return Array.isArray(arr) ? arr : [];
        } catch (err) {
            return [];
        }
    };

    const saveJournalList = (list) => {
        localStorage.setItem(DIVINATION_JOURNAL_KEY, JSON.stringify(list));
    };

    const renderDivinationJournal = () => {
        const listEl = document.getElementById("profile-journal-list");
        if (!listEl) return;

        const items = loadJournalList();
        if (!items.length) {
            listEl.innerHTML = `<div class="profile-empty">Chưa có ghi chép nào. Lưu lại quẻ Kinh Dịch hoặc lá Tarot bạn vừa rút để tiện đối chiếu độ ứng nghiệm sau này.</div>`;
            return;
        }

        listEl.innerHTML = items
            .map(
                (entry) => `
                    <article class="profile-journal-item">
                        <div class="profile-journal-item__main">
                            <div class="profile-journal-item__meta">
                                <span class="profile-journal-item__tag">${escapeHtml(entry.type || "Chiêm nghiệm")}</span>
                                <span>${escapeHtml(entry.createdAt || "")}</span>
                            </div>
                            <p class="profile-journal-item__note">${escapeHtml(entry.note)}</p>
                        </div>
                        <div class="profile-journal-item__actions">
                            <button
                                type="button"
                                class="profile-todo-item__del"
                                data-del-journal-id="${escapeHtml(entry.id)}"
                                aria-label="Xóa ghi chép này"
                                title="Xóa ghi chép"
                            ><i class="ui-ico ui-ico--close" aria-hidden="true"></i></button>
                        </div>
                    </article>
                `,
            )
            .join("");
    };

    const renderMetaphysicsTab = (user, destiny) => {
        if (!destiny) return;

        document.getElementById("meta-open-bazi-btn")?.setAttribute("href", getBaziLinkHref(user));

        const precision = resolveHourPrecision(user);
        const precisionSuffix = precision === "estimated" ? " • Giờ ước lượng" : "";

        // 1. Bát Tự 4 Trụ & Phân bổ 5 Hành
        const bazi = destiny.baziSummary;
        if (bazi) {
            setText("meta-bazi-mode-tag", `${bazi.mode}${precisionSuffix} • ${bazi.strengthLabel}`);
            const pillarsEl = document.getElementById("meta-bazi-pillars");
            if (pillarsEl) {
                pillarsEl.innerHTML = bazi.pillars
                    .map((p) => {
                        const cls = [
                            "profile-bazi-pillar",
                            p.isDayMaster ? "is-day-master" : "",
                            p.hidden ? "is-hidden-pillar" : "",
                        ]
                            .filter(Boolean)
                            .join(" ");
                        const elemPair = p.hidden
                            ? "Bỏ qua giờ sinh"
                            : `${ELEM_SHORT[p.canEl] || ""} • ${ELEM_SHORT[p.chiEl] || ""}`;
                        return `
                            <article class="${cls}">
                                <span class="profile-bazi-pillar__label">${escapeHtml(p.label)}</span>
                                <strong class="profile-bazi-pillar__canchi">${escapeHtml(p.can)} ${escapeHtml(p.chi)}</strong>
                                <span class="profile-bazi-pillar__elems">${escapeHtml(elemPair)}</span>
                            </article>
                        `;
                    })
                    .join("");
            }

            const elemsEl = document.getElementById("meta-bazi-elements");
            if (elemsEl) {
                elemsEl.innerHTML = bazi.elementStats
                    .map(
                        (e) => `
                            <div class="profile-bazi-el-bar" style="--el-bar-color:${ELEM_COLORS[e.key] || "var(--primary-color)"}">
                                <div class="profile-bazi-el-bar__top">
                                    <span>${escapeHtml(e.vn)}</span>
                                    <small>${e.count} (${e.pct}%)</small>
                                </div>
                                <div class="profile-bazi-el-bar__track" aria-hidden="true">
                                    <span style="width:${Math.max(e.count ? 12 : 0, e.pct)}%"></span>
                                </div>
                            </div>
                        `,
                    )
                    .join("");
            }

            const summaryEl = document.getElementById("meta-bazi-summary-pills");
            if (summaryEl) {
                const missingStr = bazi.missingElements.length ? bazi.missingElements.join(", ") : "Đủ cả 5 hành";
                summaryEl.innerHTML = `
                    <span>Nhật Chủ: <strong>${escapeHtml(bazi.dayMasterName)}</strong></span>
                    <span>Dụng Thần: <strong>${escapeHtml(bazi.yongShinMeta.name)}</strong></span>
                    <span>Hỷ Thần: <strong>${escapeHtml(bazi.xiShinMeta.name)}</strong></span>
                    <span>Kỵ Thần: <strong>${escapeHtml(bazi.jiShinMeta.name)}</strong></span>
                    <span>Khuyết hành: <strong>${escapeHtml(missingStr)}</strong></span>
                `;
            }
        }

        // 2. Tử Vi Cốt Lõi & 4 Hạn Năm Nay
        const tuvi = destiny.tuViCore;
        const aff = destiny.annualAfflictions;

        const tuviGrid = document.getElementById("meta-tuvi-grid");
        if (tuviGrid && tuvi) {
            tuviGrid.innerHTML = [
                {
                    label: "Âm Dương & Cục",
                    val: tuvi.cucName,
                    sub: `${tuvi.yinYangLabel} • ${tuvi.amDuongLy}`,
                },
                {
                    label: "Cung Mệnh & Cung Thân",
                    val: tuvi.hourKnown ? `Mệnh ${tuvi.menhCanChi}` : "Cần giờ sinh",
                    sub: tuvi.hourKnown
                        ? `Thân cư cung ${tuvi.thanChi} • ${destiny.yearNapAm}${precisionSuffix}`
                        : `Niên mệnh: ${destiny.yearNapAm}`,
                },
                {
                    label: "Mệnh Chủ & Thân Chủ",
                    val: tuvi.hourKnown ? `Sao ${tuvi.menhChu}` : `Thân chủ ${tuvi.thanChu}`,
                    sub: tuvi.hourKnown ? `Thân chủ: Sao ${tuvi.thanChu}` : "Chọn giờ sinh để hiện đủ Mệnh Chủ",
                },
            ]
                .map(
                    (t) => `
                        <article class="profile-tuvi-tile">
                            <small>${escapeHtml(t.label)}</small>
                            <strong>${escapeHtml(t.val)}</strong>
                            <span>${escapeHtml(t.sub)}</span>
                        </article>
                    `,
                )
                .join("");
        }

        if (aff) {
            setText("meta-afflictions-year", `${aff.targetYear} (${aff.targetYearCanChi})`);
            setText(
                "meta-afflictions-badge",
                aff.warnCount === 0
                    ? `Tuổi mụ ${aff.tuoiMu} • Bình an (0 hạn)`
                    : `Tuổi mụ ${aff.tuoiMu} • Lưu ý ${aff.warnCount}/4 hạn`,
            );
            setText("tab-meta-warn-badge", aff.warnCount > 0 ? `${aff.warnCount} hạn` : "Bình an");

            const affGrid = document.getElementById("meta-afflictions-grid");
            if (affGrid) {
                affGrid.innerHTML = aff.items
                    .map(
                        (item) => `
                            <article class="profile-affliction-card" data-status="${item.isBad ? "warn" : "safe"}">
                                <div class="profile-affliction-card__head">
                                    <strong>${escapeHtml(item.label)}</strong>
                                    <span class="profile-affliction-card__badge">
                                        ${ico(item.isBad ? "alert-triangle" : "check-circle")}
                                        <span>${escapeHtml(item.status)}</span>
                                    </span>
                                </div>
                                <p>${escapeHtml(item.detail)}</p>
                            </article>
                        `,
                    )
                    .join("");
            }
        }

        // 3. Bộ 6 Chỉ Số Thần Số Học Pythagoras
        const num = destiny.numerology;
        const numGrid = document.getElementById("meta-num-grid");
        if (numGrid && num) {
            const curYr = new Date().getFullYear();
            const curMo = new Date().getMonth() + 1;
            const cards = [
                {
                    label: "Số Chủ Đạo (Đường Đời)",
                    val: num.lifePath,
                    sub: "Sợi chỉ đỏ định hướng hành trình cuộc đời",
                },
                {
                    label: "Chỉ Số Sứ Mệnh",
                    val: num.expression,
                    sub: num.hasName ? `Tính từ trọn Họ tên (${user.name})` : "Cập nhật Họ tên để tính chính xác",
                },
                {
                    label: "Chỉ Số Linh Hồn",
                    val: num.soulUrge,
                    sub: "Khát vọng nội tâm & động lực sâu thẳm",
                },
                {
                    label: "Chỉ Số Nhân Cách",
                    val: num.personality,
                    sub: "Ấn tượng tự nhiên bạn tạo ra với người xung quanh",
                },
                {
                    label: "Chỉ Số Thái Độ",
                    val: num.attitude,
                    sub: "Phản ứng bản năng khi đối diện tình huống mới",
                },
                {
                    label: `Năm Cá Nhân (${curYr})`,
                    val: num.personalYear,
                    sub: `Tháng cá nhân T${curMo}: Số ${num.personalMonth}`,
                },
            ];

            numGrid.innerHTML = cards
                .map(
                    (c) => `
                        <a
                            href="./numerology-detail.html?num=${c.val}"
                            class="profile-meta-num-card"
                            title="Mở giải mã chi tiết Số ${pad(c.val)}"
                        >
                            <div class="profile-meta-num-card__top">
                                <span>${escapeHtml(c.label)}</span>
                                ${ico("arrow-up-right")}
                            </div>
                            <strong>${pad(c.val)}</strong>
                            <small>${escapeHtml(c.sub)}</small>
                        </a>
                    `,
                )
                .join("");
        }

        // 4. Nhật ký Gieo Quẻ & Rút Bài
        renderDivinationJournal();
    };

    // ==================== 5. BANNER + TIẾN ĐỘ HỒ SƠ + SMART DIGEST + RADAR ====================
    const renderTopDashboard = (user) => {
        if (!window.ReminderEngine) return;
        const destiny = window.ReminderEngine.buildUserDestinyProfile(user);

        setText("profile-hero-avatar", getInitials(user.name));
        setText("profile-hero-name", user.name);
        setText("profile-hero-email", user.phone ? `${user.email} • ${user.phone}` : user.email);

        if (destiny) {
            const precision = resolveHourPrecision(user);
            const modeLabel =
                precision === "estimated" ? `${destiny.calculationMode} • Ước lượng` : destiny.calculationMode;

            setText("profile-hero-element-pill", `Niên mệnh: ${destiny.yearNapAm}`);
            setText("profile-hero-bazi-pill", `Dụng Thần: ${ELEM_VN[destiny.yongShinKey]} (${modeLabel})`);
            setText("profile-hero-lifepath-pill", `Số chủ đạo ${destiny.lifePath}`);
            setText("profile-hero-canchi-pill", `${destiny.yearCanChi} (${destiny.lunarStr} ÂL)`);

            const zodiacSrc = `./assets/icons/zodiac/${destiny.yearZodiacFile}.svg`;
            document.getElementById("profile-hero-watermark")?.setAttribute("src", zodiacSrc);
            document.getElementById("profile-hero-zodiac-mini")?.setAttribute("src", zodiacSrc);
        }

        document.getElementById("profile-open-bazi-btn")?.setAttribute("href", getBaziLinkHref(user));

        renderProfileCompleteness(user);

        const banner = document.getElementById("profile-reminder-banner");
        const state = window.ReminderEngine.getReminderState();
        const todayKey = getTodayKey();
        const digest = window.ReminderEngine.buildSmartDigest(user);

        if (banner) {
            const isMutedToday = state.doneDate === todayKey || (state.snoozeUntil && Date.now() < state.snoozeUntil);
            if (user.reminders?.enabled && digest.items.length > 0 && !isMutedToday) {
                setText(
                    "profile-reminder-badge",
                    digest.hasTomorrowAlert ? "Nhắc trước ngày mai & Hôm nay" : "Nhắc nhở hôm nay",
                );
                setText("profile-reminder-title", digest.items[0].title);
                const bodyEl = document.getElementById("profile-reminder-body");
                if (bodyEl) {
                    bodyEl.innerHTML = digest.items
                        .map((i) => `<p><strong>• ${escapeHtml(i.title)}:</strong> ${escapeHtml(i.detail)}</p>`)
                        .join("");
                }
                banner.hidden = false;
            } else {
                banner.hidden = true;
            }
        }

        const todayEval = window.ReminderEngine.evaluatePersonalDay(new Date(), user);
        renderRadarCards(user);
        if (todayEval) {
            renderLifeTodoList(user, todayEval);
            renderExtendedInsights(user, todayEval);
            renderMetaphysicsTab(user, todayEval.destiny);
        } else if (destiny) {
            renderMetaphysicsTab(user, destiny);
        }
    };

    const renderRadarCards = (user) => {
        const now = new Date();
        const targetDate =
            activeRadarMode === "tomorrow" ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) : now;
        const evalData = window.ReminderEngine.evaluatePersonalDay(targetDate, user);
        if (!evalData) return;

        const dayPrefix = activeRadarMode === "tomorrow" ? "Ngày mai" : "Hôm nay";
        setText(
            "radar-date-label",
            `${dayPrefix}: ${evalData.solarStr} • Âm lịch ${evalData.lunarStr} (Ngày ${evalData.info.dayCanChi} — ${evalData.info.dayNapAm})`,
        );

        const fortuneCard = document.getElementById("radar-card-fortune");
        const badgeEl = document.getElementById("radar-fortune-badge");
        if (fortuneCard) fortuneCard.dataset.status = evalData.status;
        if (badgeEl) {
            badgeEl.textContent = `${evalData.statusLabel} (${evalData.score}/100)`;
            badgeEl.classList.toggle("is-good", evalData.status === "cat");
            badgeEl.classList.toggle("is-bad", evalData.status === "xau");
        }
        setText(
            "radar-fortune-title",
            evalData.warnings[0] ||
                evalData.tags[0] ||
                `Trực ${evalData.info.trucObj.name} • ${evalData.info.solarTerm}`,
        );
        setText("radar-fortune-desc", evalData.info.trucObj.desc);

        const remedyBox = document.getElementById("radar-remedy-box");
        if (remedyBox) {
            if (evalData.remedies.length > 0) {
                setText("radar-remedy-text", evalData.remedies.join(" "));
                remedyBox.hidden = false;
            } else {
                remedyBox.hidden = true;
            }
        }
        setText("radar-next-good-day", evalData.nextGoodDayText);

        setText("radar-good-hours", evalData.goodHours.map((h) => h.shortRange).join(", "));
        setText(
            "radar-bad-hours",
            evalData.badHours
                .slice(0, 4)
                .map((h) => h.shortRange)
                .join(", "),
        );
        setText(
            "radar-hour-note",
            evalData.priorityHour
                ? `Giờ ưu tiên số 1: ${evalData.priorityHour.canchi} (${evalData.priorityHour.range} • ${evalData.priorityHour.lucDieuName})`
                : "",
        );

        setText("radar-best-dir", evalData.bestDirection);
        setText("radar-avoid-dir", evalData.avoidDirection);
        const doWrap = document.getElementById("radar-do-chips");
        const dontWrap = document.getElementById("radar-dont-chips");
        if (doWrap) doWrap.innerHTML = evalData.actions.do.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
        if (dontWrap) dontWrap.innerHTML = evalData.actions.dont.map((t) => `<span>${escapeHtml(t)}</span>`).join("");

        const vegCard = document.getElementById("radar-card-vegan");
        const vegBadge = document.getElementById("radar-veg-badge");
        const nextVeg = window.ReminderEngine.findNextVeganDay(targetDate, user.vegetarian);
        if (vegCard) vegCard.classList.toggle("is-vegan-day", evalData.veg.isVegan);
        if (vegBadge) {
            vegBadge.textContent = !user.vegetarian.enabled
                ? "Đang tắt"
                : evalData.veg.isVegan
                  ? "Ngày Ăn Chay"
                  : "Ngày thường";
        }
        setText(
            "radar-veg-title",
            evalData.veg.isVegan ? `${dayPrefix} ăn chay (${evalData.lunarStr})` : `${dayPrefix} không thuộc kỳ chay`,
        );
        setText(
            "radar-veg-desc",
            evalData.veg.isVegan
                ? `Lý do: ${evalData.veg.summary}.`
                : `Đang áp dụng: ${window.ReminderEngine.VEGAN_PLANS[user.vegetarian.plan]?.label || "Tùy chỉnh"}.`,
        );
        setText(
            "radar-veg-next",
            nextVeg
                ? `Kỳ chay kế tiếp: Còn ${nextVeg.offset} ngày (${nextVeg.solarStr} • ${nextVeg.lunarDay}/${nextVeg.lunarMonth} ÂL)`
                : "Chưa chọn ngày ăn chay nào.",
        );
    };

    // ==================== 6. TAB GIA ĐÌNH & CHẤM HỢP/XUNG ====================
    const renderFamilyGrid = () => {
        const listEl = document.getElementById("profile-family-list");
        if (!listEl) return;

        const members = window.ReminderEngine.getFamilyList();
        const ownerDestiny = window.ReminderEngine.buildUserDestinyProfile(ensureUser());
        setText("tab-family-count", String(members.length));

        if (!members.length) {
            listEl.innerHTML = `<div class="profile-empty">Chưa có hồ sơ người thân. Bấm <strong>+ Thêm người thân</strong> để lưu ngày sinh, chấm độ Hợp/Xung và nhận nhắc sinh nhật tự động.</div>`;
            return;
        }

        const today = new Date();
        listEl.innerHTML = members
            .map((m) => {
                const evalToday = window.ReminderEngine.evaluatePersonalDay(today, {
                    birthdate: m.birthdate,
                    birthHourKey: m.birthHourKey || "mao",
                    gender: m.gender || "female",
                });
                const d = evalToday?.destiny;
                const compat = window.ReminderEngine.evaluateCompatibility(ownerDestiny, d);
                const baziHref = `./bazi.html?date=${encodeURIComponent(m.birthdate)}&hour=${encodeURIComponent(m.birthHourKey || "mao")}&gender=${encodeURIComponent(m.gender || "female")}`;

                return `
                    <article class="profile-member-card">
                        <div class="profile-member-card__top">
                            <span class="profile-member-card__icon" aria-hidden="true">
                                <img src="./assets/icons/zodiac/${escapeHtml(d?.yearZodiacFile || "horse")}.svg" alt="" />
                            </span>
                            <div class="profile-member-card__info">
                                <div class="profile-member-card__name-row">
                                    <strong class="profile-member-card__name">${escapeHtml(m.name)}</strong>
                                    <span class="profile-member-card__rel">${escapeHtml(m.relation)}</span>
                                </div>
                                <span class="profile-member-card__sub">
                                    DL: ${escapeHtml(d?.solarStr || m.birthdate)} • ÂL: ${escapeHtml(d?.lunarStr || "--")}
                                </span>
                                <span class="profile-member-card__harmony">
                                    ${d ? `${escapeHtml(d.yearCanChi)} (${escapeHtml(d.yearNapAm)})` : ""} • Hôm nay: ${escapeHtml(evalToday?.statusLabel || "Bình hòa")}
                                </span>
                                ${
                                    compat
                                        ? `<span class="profile-compat-badge profile-compat-badge--${compat.level}">
                                               Hợp tuổi chủ nhà: <strong>${escapeHtml(compat.label)} (${compat.score}%)</strong> — ${escapeHtml(compat.summary)}
                                           </span>`
                                        : ""
                                }
                            </div>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="${baziHref}" class="btn profile-member-card__bazi-link profile-inline-note">
                                <span>Xem Bát Tự</span>
                                ${ico("arrow-right")}
                            </a>
                            <button type="button" class="profile-member-card__del" data-del-family-id="${escapeHtml(m.id)}" aria-label="Xóa ${escapeHtml(m.name)}" title="Xóa hồ sơ"><i class="ui-ico ui-ico--close" aria-hidden="true"></i></button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== 6B. BẢNG SAO HẠN GIA ĐÌNH TRONG TAB GIA ĐÌNH ====================
    const renderProfileSaoHanTable = () => {
        const wrap = document.getElementById("profile-saohan-table-wrap");
        if (!wrap || !window.SaoHanEngine) return;

        const canChi = window.SaoHanEngine.getCanChiYear(profileSaoHanYear);
        setText("profile-saohan-year-text", `${profileSaoHanYear} (${canChi})`);
        setText("profile-sh-year-num", String(profileSaoHanYear));
        document
            .getElementById("profile-sh-full-link")
            ?.setAttribute("href", `./saohan.html?year=${profileSaoHanYear}`);

        const { members } = window.SaoHanEngine.getProfileMembers();
        const rows = members.map((m) => window.SaoHanEngine.evaluatePerson(m, profileSaoHanYear)).filter(Boolean);

        if (!rows.length) {
            wrap.innerHTML = `<div class="profile-empty">Cập nhật ngày sinh của bạn hoặc thêm người thân để tự động hiện Bảng Sao Hạn gia đình.</div>`;
            return;
        }

        const trs = rows
            .map((r, i) => {
                const tag = `<span class="sh-source-tag">${escapeHtml(r.relation || "Hồ sơ")}</span>`;
                const starHtml = r.isUnderAge
                    ? `<span class="sh-han-pill">Dưới 10t</span>`
                    : `<span class="sh-star-pill sh-star-pill--${r.star.level}">${escapeHtml(r.star.name)}</span>`;
                const hanHtml = r.han
                    ? `<span class="sh-han-pill ${r.han.level === "bad" ? "sh-han-pill--bad" : ""}">${escapeHtml(r.han.name)}</span>`
                    : "—";
                const extras = [
                    r.tamTai?.has ? r.tamTai.label : "",
                    r.kimLau?.has ? r.kimLau.label : "",
                    r.hoangOc?.has ? r.hoangOc.label : "",
                ].filter(Boolean);
                const extraHtml = extras.length
                    ? extras.map((t) => `<span>${escapeHtml(t)}</span>`).join("")
                    : `<span class="is-safe">Bình an</span>`;

                return `
                    <tr>
                        <td>${i + 1}</td>
                        <td data-label="Thành viên">
                            <div class="sh-member-cell">
                                <strong>${escapeHtml(r.name)}${tag}</strong>
                                <small>${escapeHtml(r.birth.displayBirth)} • ${r.tuoiMu} tuổi mụ</small>
                            </div>
                        </td>
                        <td data-label="Sao chiếu mệnh">${starHtml}</td>
                        <td data-label="Niên hạn">${hanHtml}</td>
                        <td data-label="Tam Tai / Kim Lâu / Hoang Ốc">
                            <div class="sh-extra-flags">${extraHtml}</div>
                        </td>
                    </tr>
                `;
            })
            .join("");

        wrap.innerHTML = `
            <table class="sh-table">
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Thành viên</th>
                        <th>Sao</th>
                        <th>Hạn</th>
                        <th>Hạn phụ</th>
                    </tr>
                </thead>
                <tbody>${trs}</tbody>
            </table>
        `;
    };

    // ==================== 7. TAB ĂN CHAY + NGÀY GIỖ ====================
    const renderVeganTabUI = (user) => {
        const veg = user.vegetarian;
        const rem = user.reminders;

        setText("tab-vegan-status", veg.enabled ? "Bật" : "Tắt");
        document.getElementById("veg-enabled").checked = Boolean(veg.enabled);
        document.getElementById("veg-include-buddhist").checked = Boolean(veg.includeBuddhistHolidays);
        document.getElementById("veg-include-leap").checked = Boolean(veg.includeLeapMonth);

        document.querySelectorAll("[data-veg-plan]").forEach((btn) => {
            const isSel = btn.dataset.vegPlan === veg.plan;
            btn.classList.toggle("is-active", isSel);
            btn.setAttribute("aria-pressed", String(isSel));
        });

        const customWrap = document.getElementById("veg-custom-days-wrap");
        const customGrid = document.getElementById("veg-custom-days-grid");
        if (customWrap) customWrap.hidden = veg.plan !== "custom";
        if (customGrid) {
            const chosen = new Set(veg.customLunarDays || []);
            customGrid.innerHTML = Array.from({ length: 30 }, (_, i) => i + 1)
                .map(
                    (d) =>
                        `<button type="button" class="profile-custom-days__btn ${chosen.has(d) ? "is-selected" : ""}" data-custom-lunar-day="${d}" aria-pressed="${chosen.has(d)}">${d}</button>`,
                )
                .join("");
        }

        document.getElementById("rem-enabled").checked = Boolean(rem.enabled);
        document.getElementById("rem-type-badday").checked = Boolean(rem.types.badDayForElement);
        document.getElementById("rem-type-hours").checked = Boolean(rem.types.goodBadHours);
        document.getElementById("rem-type-veg").checked = Boolean(rem.types.vegetarian);
        document.getElementById("rem-type-anniv").checked = Boolean(rem.types.lunarAnniversaries);
        const bioRemCb = document.getElementById("rem-type-bio");
        if (bioRemCb) bioRemCb.checked = rem.types.biorhythmCritical !== false;

        setProfileSelectValue("rem-pre-time", rem.preRemindTime || "20:00");
        document.getElementById("rem-quiet-start").value = rem.quietHours?.start || "22:00";
        document.getElementById("rem-quiet-end").value = rem.quietHours?.end || "06:00";
        setProfileSelectValue("rem-interval-hours", String(rem.repeatIntervalHours || 2));
        document.getElementById("rem-browser-notif").checked = Boolean(rem.browserNotification);
        document.getElementById("rem-sound-alert").checked = Boolean(rem.soundAlert);

        document.querySelectorAll('input[name="remOnDayMode"]').forEach((r) => {
            r.checked = r.value === rem.onDayMode;
        });
        document.getElementById("rem-schedule-box").hidden = rem.onDayMode !== "schedule";
        document.getElementById("rem-interval-box").hidden = rem.onDayMode !== "interval";

        document.querySelectorAll("[data-rem-slot]").forEach((cb) => {
            cb.checked = (rem.customTimes || []).includes(cb.dataset.remSlot);
        });

        const upcomingEl = document.getElementById("veg-upcoming-list");
        if (upcomingEl) {
            const now = new Date();
            const cards = [];
            for (let i = 0; i < 30; i++) {
                const probe = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
                const res = window.ReminderEngine.evaluateVeganDate(probe, veg);
                if (res.isVegan) {
                    cards.push(`
                        <div class="profile-upcoming-pill">
                            <strong>${pad(probe.getDate())}/${pad(probe.getMonth() + 1)}/${probe.getFullYear()}</strong>
                            <span>${pad(res.lunarDay)}/${pad(res.lunarMonth)} Âm lịch</span>
                            <small>${escapeHtml(res.summary)}</small>
                        </div>
                    `);
                }
            }
            upcomingEl.innerHTML = cards.length
                ? cards.join("")
                : `<div class="profile-empty">Không có ngày ăn chay nào trong 30 ngày tới theo cấu hình hiện tại.</div>`;
        }
    };

    const renderAnniversaries = () => {
        const listEl = document.getElementById("profile-anniv-list");
        if (!listEl) return;
        const list = window.ReminderEngine.getAnniversaries();
        setText("tab-anniv-count", String(list.length));

        if (!list.length) {
            listEl.innerHTML = `<div class="profile-empty">Chưa có ngày giỗ hoặc kỷ niệm Âm lịch nào được lưu.</div>`;
            return;
        }

        listEl.innerHTML = list
            .map((a) => {
                const up = window.ReminderEngine.resolveUpcomingAnniversary(a);
                const dayHref = up
                    ? `./day.html?date=${up.targetDate.getFullYear()}-${pad(up.targetDate.getMonth() + 1)}-${pad(up.targetDate.getDate())}`
                    : "./day.html";
                return `
                    <article class="profile-member-card">
                        <div class="profile-member-card__info">
                            <div class="profile-member-card__name-row">
                                <strong class="profile-member-card__name">${escapeHtml(a.title)}</strong>
                                <span class="profile-member-card__rel">${pad(a.lunarDay)}/${pad(a.lunarMonth)} ÂL</span>
                            </div>
                            <span class="profile-member-card__sub">
                                Kỳ tới: <strong>${escapeHtml(up?.solarStr || "--")}</strong> (Còn ${up ? up.diffDays : "--"} ngày)
                            </span>
                            <span class="profile-member-card__harmony">
                                Nhắc trước ${Number(a.remindBefore || 3)} ngày${a.note ? ` • ${escapeHtml(a.note)}` : ""}
                            </span>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="${dayHref}" class="btn profile-member-card__bazi-link profile-inline-note">
                                <span>Xem ngày này</span>
                                ${ico("arrow-right")}
                            </a>
                            <button type="button" class="profile-member-card__del" data-del-anniv-id="${escapeHtml(a.id)}" aria-label="Xóa ${escapeHtml(a.title)}"><i class="ui-ico ui-ico--close" aria-hidden="true"></i></button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== 8. BOOTSTRAP PROFILE ====================
    const initProfileDashboard = async () => {
        const tablist = document.getElementById("profile-tablist");
        if (!tablist || !window.ReminderEngine) return;

        await Promise.all([window.ReminderEngine.loadBuddhistHolidays(), window.ReminderEngine.loadIchingIndex()]);

        let user = ensureUser();

        const [y, m, d] = String(user.birthdate || "1987-01-13")
            .split("-")
            .map(Number);
        pickerCalMode = "solar";
        pickerYear = y || 1987;
        pickerMonth = m || 1;
        pickerDay = d || 13;
        pickerYearStart = calcYearRangeStart(pickerYear);
        pickerHourKey = user.birthHourKey && user.birthHourKey !== "unknown" ? user.birthHourKey : "mao";
        pickerHourPrecision = resolveHourPrecision(user);
        pickerHourKnown = pickerHourPrecision !== "unknown";

        document.getElementById("profile-name").value = user.name || "";
        document.getElementById("profile-email").value = user.email || "";
        document.getElementById("profile-gender-input").value = user.gender || "male";
        document.getElementById("profile-element-input").value = user.element || "fire";

        enhanceProfileInfoForm(user);

        document.querySelectorAll("[data-profile-gender]").forEach((btn) => {
            const active = btn.dataset.profileGender === (user.gender || "male");
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
        document.querySelectorAll("#profile-element-group [data-select-element]").forEach((btn) => {
            const active = btn.dataset.selectElement === (user.element || "fire");
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        bindClearErrorOnInput([
            ["profile-name", "profile-name-error"],
            ["profile-email", "profile-email-error"],
            ["profile-phone", "profile-phone-error"],
            ["family-name", "family-name-error"],
            ["family-birthdate", "family-birthdate-error"],
            ["anniv-title", "anniv-title-error"],
            ["pw-current", "pw-current-error"],
            ["pw-new", "pw-new-error"],
            ["pw-confirm", "pw-confirm-error"],
            ["journal-note", "journal-note-error"],
        ]);

        // 6 Tab (Roving Tabindex) — khởi tạo trước để nút "Cập nhật ngay" có thể điều hướng thẳng về Tab 1
        const tabs = Array.from(tablist.querySelectorAll("[data-profile-tab]"));
        const activateTab = (key, shouldFocus = false) => {
            const target = tabs.find((t) => t.dataset.profileTab === key) || tabs[0];
            tabs.forEach((btn) => {
                const sel = btn === target;
                btn.classList.toggle("is-active", sel);
                btn.setAttribute("aria-selected", String(sel));
                btn.setAttribute("tabindex", sel ? "0" : "-1");
                const panel = document.getElementById(btn.getAttribute("aria-controls"));
                if (panel) panel.hidden = !sel;
            });
            document.getElementById("profile-alert").hidden = true;
            if (target?.dataset.profileTab === "info") {
                requestAnimationFrame(() => syncProfileTabInfoPills({ animate: false }));
            }
            if (shouldFocus) target.focus();
        };
        activateProfileTabRef = activateTab;

        window.BentoPicker?.bind();
        initProfileBentoSelects();
        renderBirthPickers();
        renderTopDashboard(user);
        renderFamilyGrid();
        renderProfileSaoHanTable();
        renderVeganTabUI(user);
        renderAnniversaries();

        // Nút Đăng xuất trên Banner Profile
        document.querySelector('.profile-banner [data-auth-action="logout"]')?.addEventListener("click", () => {
            localStorage.removeItem(USER_STORAGE_KEY);
            window.location.href = "./sign-in.html";
        });

        // Đổi năm xem Bảng Sao Hạn trong Tab Gia đình
        document.getElementById("profile-sh-year-prev")?.addEventListener("click", () => {
            profileSaoHanYear = Math.max(1900, profileSaoHanYear - 1);
            renderProfileSaoHanTable();
        });

        document.getElementById("profile-sh-year-next")?.addEventListener("click", () => {
            profileSaoHanYear = Math.min(2100, profileSaoHanYear + 1);
            renderProfileSaoHanTable();
        });

        // Checklist Đời Sống
        document.getElementById("profile-life-todo-list")?.addEventListener("change", (e) => {
            const cb = e.target.closest("[data-todo-toggle]");
            if (!cb) return;
            const store = loadLifeTodoStore();
            const set = new Set(store.doneIds || []);
            if (cb.checked) set.add(cb.dataset.todoToggle);
            else set.delete(cb.dataset.todoToggle);
            store.doneIds = Array.from(set);
            saveLifeTodoStore(store);
            renderLifeTodoList(ensureUser(), window.ReminderEngine.evaluatePersonalDay(new Date(), ensureUser()));
        });

        document.getElementById("profile-life-todo-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-todo-del]");
            if (!delBtn) return;
            const store = loadLifeTodoStore();
            store.customTasks = (store.customTasks || []).filter((t) => t.id !== delBtn.dataset.todoDel);
            store.doneIds = (store.doneIds || []).filter((id) => id !== delBtn.dataset.todoDel);
            saveLifeTodoStore(store);
            renderLifeTodoList(ensureUser(), window.ReminderEngine.evaluatePersonalDay(new Date(), ensureUser()));
        });

        document.getElementById("form-life-todo-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = document.getElementById("life-todo-input");
            const text = input?.value.trim() || "";
            if (!text) return;
            const store = loadLifeTodoStore();
            store.customTasks = store.customTasks || [];
            store.customTasks.push({ id: `custom_${Date.now()}`, text });
            saveLifeTodoStore(store);
            input.value = "";
            renderLifeTodoList(ensureUser(), window.ReminderEngine.evaluatePersonalDay(new Date(), ensureUser()));
        });

        // Nhật ký Gieo Quẻ & Chiêm Nghiệm (trong Tab Bản Đồ Huyền Học)
        document.getElementById("form-divination-journal")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const typeVal = document.getElementById("journal-type")?.value || "Chiêm nghiệm";
            const noteInput = document.getElementById("journal-note");
            const noteVal = noteInput?.value.trim() || "";
            if (noteVal.length < 3) {
                setFieldError(
                    "journal-note",
                    "journal-note-error",
                    "Vui lòng nhập nội dung ghi chép tối thiểu 3 ký tự.",
                );
                noteInput?.focus();
                return;
            }
            const now = new Date();
            const stamp = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} • ${pad(now.getHours())}:${pad(now.getMinutes())}`;
            const list = loadJournalList();
            list.unshift({ id: `jrn_${Date.now()}`, type: typeVal, note: noteVal, createdAt: stamp });
            saveJournalList(list.slice(0, 30));
            if (noteInput) noteInput.value = "";
            setFieldError("journal-note", "journal-note-error", "");
            renderDivinationJournal();
            showAlert("Đã lưu ghi chép vào Nhật ký Huyền Học!");
        });

        document.getElementById("profile-journal-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-journal-id]");
            if (!delBtn) return;
            const next = loadJournalList().filter((it) => String(it.id) !== String(delBtn.dataset.delJournalId));
            saveJournalList(next);
            renderDivinationJournal();
        });

        // Radar Hôm nay / Ngày mai
        document.querySelectorAll("[data-radar-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeRadarMode = btn.dataset.radarDay;
                document.querySelectorAll("[data-radar-day]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("profile-radar-switch"), btn, { animate: true });
                renderRadarCards(ensureUser());
            });
        });

        tabs.forEach((btn, idx) => {
            btn.addEventListener("click", () => activateTab(btn.dataset.profileTab, false));
            btn.addEventListener("keydown", (e) => {
                let nextIdx = -1;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
                if (nextIdx !== -1) {
                    e.preventDefault();
                    activateTab(tabs[nextIdx].dataset.profileTab, true);
                }
            });
        });

        const hash = window.location.hash.replace("#", "");
        if (["info", "metaphysics", "family", "vegan", "anniversary", "security"].includes(hash)) {
            activateTab(hash, false);
        }

        // Chuyển đổi nhập Dương lịch <-> Âm lịch
        document.querySelectorAll("[data-birth-cal]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const nextMode = btn.dataset.birthCal;
                if (nextMode === pickerCalMode) return;

                if (window.LunarEngine) {
                    if (nextMode === "lunar") {
                        const info = window.LunarEngine.getFullDayInfo(pickerDay, pickerMonth, pickerYear);
                        pickerDay = info.lunarDay;
                        pickerMonth = info.lunarMonth;
                        pickerYear = info.lunarYear;
                    } else {
                        const conv = window.LunarEngine.convertLunar2Solar(pickerDay, pickerMonth, pickerYear, 0);
                        if (conv && conv.sDay > 0) {
                            pickerDay = conv.sDay;
                            pickerMonth = conv.sMonth;
                            pickerYear = conv.sYear;
                        }
                    }
                    pickerYearStart = calcYearRangeStart(pickerYear);
                }

                pickerCalMode = nextMode;
                document.querySelectorAll("[data-birth-cal]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                window.BentoUI?.syncPill(document.getElementById("pf-cal-switch"), btn, { animate: true });
                renderBirthPickers();
            });
        });

        document.getElementById("pf-unknown-hour")?.addEventListener("change", (e) => {
            pickerHourPrecision = e.target.checked ? "unknown" : "exact";
            syncHourPrecisionUI();
            renderBirthPickers();
        });

        // Custom Bento Pickers (Ngày / Tháng / Năm kèm tìm Can Chi / 12 Canh Giờ)
        const pfYearSearch = document.getElementById("pf-year-search");
        const pfYearDropdown = document.getElementById("pf-year-dropdown");

        document.getElementById("pf-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-day]");
            if (!btn || btn.disabled) return;
            e.stopPropagation();
            pickerDay = Number(btn.dataset.pfDay);
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        document.getElementById("pf-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-month]");
            if (!btn) return;
            e.stopPropagation();
            pickerMonth = Number(btn.dataset.pfMonth);
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        pfYearDropdown?.addEventListener("toggle", () => {
            if (pfYearDropdown.open) {
                if (pfYearSearch) pfYearSearch.value = "";
                pickerYearStart = calcYearRangeStart(pickerYear);
                renderPfYearGrid("");
            }
        });

        pfYearDropdown?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-year]");
            if (!btn) return;
            e.stopPropagation();
            pickerYear = Number(btn.dataset.pfYear);
            pickerYearStart = calcYearRangeStart(pickerYear);
            if (pfYearSearch) pfYearSearch.value = "";
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        document.getElementById("pf-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart = Math.max(1900, pickerYearStart - 12);
            renderPfYearGrid("");
        });

        document.getElementById("pf-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart = Math.min(2089, pickerYearStart + 12);
            renderPfYearGrid("");
        });

        pfYearSearch?.addEventListener("input", () => {
            renderPfYearGrid(pfYearSearch.value);
        });

        pfYearSearch?.addEventListener("keydown", (e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const firstMatch = document.querySelector("#pf-year-list [data-pf-year]");
            if (firstMatch) {
                firstMatch.click();
                return;
            }
            const typed = Number(pfYearSearch.value.trim());
            if (Number.isInteger(typed) && typed >= 1900 && typed <= 2100) {
                pickerYear = typed;
                pickerYearStart = calcYearRangeStart(typed);
                pfYearSearch.value = "";
                window.BentoPicker?.closeAll();
                renderBirthPickers();
            }
        });

        document.getElementById("pf-hour-dropdown")?.addEventListener("click", (e) => {
            if (!pickerHourKnown) {
                e.preventDefault();
                return;
            }
            const btn = e.target.closest("[data-pf-hour]");
            if (!btn) return;
            e.stopPropagation();
            pickerHourKey = btn.dataset.pfHour;
            window.BentoPicker?.closeAll();
            renderBirthPickers();
        });

        requestAnimationFrame(() => {
            window.BentoUI?.initSlidingPills(document);
            window.BentoUI?.syncPill(document.getElementById("profile-radar-switch"), null, { animate: false });
            syncProfileTabInfoPills({ animate: false });
        });

        document.getElementById("profile-gender-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-profile-gender]");
            if (!btn) return;
            document.getElementById("profile-gender-input").value = btn.dataset.profileGender;
            document.querySelectorAll("[data-profile-gender]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
            window.BentoUI?.syncPill(document.getElementById("profile-gender-group"), btn, { animate: true });
        });

        document.getElementById("profile-element-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-select-element]");
            if (!btn) return;
            const elem = btn.dataset.selectElement;
            document.getElementById("profile-element-input").value = elem;
            document.querySelectorAll("#profile-element-group [data-select-element]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
            if (typeof window.setFengShuiTheme === "function") window.setFengShuiTheme(elem);
        });

        // Submit Tab 1 (kèm inline validation + đồng bộ ngược về feng_shui_registered_users)
        document.getElementById("form-profile")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameEl = document.getElementById("profile-name");
            const emailEl = document.getElementById("profile-email");
            const phoneEl = document.getElementById("profile-phone");
            const rawPhone = normalizePhone(phoneEl?.value || "");
            let hasError = false;

            if (nameEl.value.trim().length < 2) {
                setFieldError("profile-name", "profile-name-error", "Vui lòng nhập họ và tên tối thiểu 2 ký tự.");
                hasError = true;
            } else {
                setFieldError("profile-name", "profile-name-error", "");
            }

            if (!EMAIL_REGEX.test(emailEl.value.trim())) {
                setFieldError("profile-email", "profile-email-error", "Địa chỉ email không đúng định dạng.");
                hasError = true;
            } else {
                setFieldError("profile-email", "profile-email-error", "");
            }

            if (rawPhone && !PHONE_REGEX.test(rawPhone)) {
                setFieldError(
                    "profile-phone",
                    "profile-phone-error",
                    "Số điện thoại chưa hợp lệ (gồm 10–11 chữ số, bắt đầu bằng 0 hoặc +84).",
                );
                hasError = true;
            } else {
                setFieldError("profile-phone", "profile-phone-error", "");
            }

            if (hasError) {
                showAlert("Vui lòng kiểm tra lại các trường thông tin được đánh dấu đỏ.", "error");
                return;
            }

            let saveY = pickerYear;
            let saveM = pickerMonth;
            let saveD = pickerDay;
            if (pickerCalMode === "lunar" && window.LunarEngine) {
                const conv = window.LunarEngine.convertLunar2Solar(pickerDay, pickerMonth, pickerYear, 0);
                if (conv && conv.sDay > 0) {
                    saveY = conv.sYear;
                    saveM = conv.sMonth;
                    saveD = conv.sDay;
                }
            }

            const prevUser = ensureUser();
            const nextUser = {
                ...prevUser,
                name: nameEl.value.trim(),
                email: emailEl.value.trim(),
                phone: rawPhone,
                birthdate: `${saveY}-${pad(saveM)}-${pad(saveD)}`,
                birthdateConfirmed: true,
                inputCalendar: pickerCalMode,
                birthHourPrecision: pickerHourPrecision,
                birthHourKnown: pickerHourPrecision !== "unknown",
                birthHourKey: pickerHourPrecision !== "unknown" ? pickerHourKey : "unknown",
                gender: document.getElementById("profile-gender-input").value,
                element: document.getElementById("profile-element-input").value,
            };
            nextUser.profileCompleted = evaluateProfileCompleteness(nextUser).isComplete;

            user = nextUser;
            saveUser(user, { syncDb: true, prevEmail: prevUser.email });
            renderTopDashboard(user);
            renderFamilyGrid();
            renderProfileSaoHanTable();
            showAlert("Đã lưu hồ sơ, đồng bộ Bản Mệnh, Bản Đồ Huyền Học & giữ nguyên dữ liệu cho lần đăng nhập sau!");
        });

        // Tab Gia đình & Người thân
        const toggleFamBtn = document.getElementById("btn-toggle-family-form");
        const famPanel = document.getElementById("family-add-panel");
        toggleFamBtn?.addEventListener("click", () => {
            const willOpen = famPanel.hidden;
            famPanel.hidden = !willOpen;
            toggleFamBtn.setAttribute("aria-expanded", String(willOpen));
        });

        document.getElementById("form-family-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameVal = document.getElementById("family-name").value.trim();
            const bdayVal = document.getElementById("family-birthdate").value;
            let hasError = false;

            if (nameVal.length < 2) {
                setFieldError("family-name", "family-name-error", "Nhập tên người thân tối thiểu 2 ký tự.");
                hasError = true;
            } else {
                setFieldError("family-name", "family-name-error", "");
            }

            if (!bdayVal) {
                setFieldError("family-birthdate", "family-birthdate-error", "Vui lòng chọn ngày sinh Dương lịch.");
                hasError = true;
            } else {
                setFieldError("family-birthdate", "family-birthdate-error", "");
            }

            if (hasError) {
                showAlert("Vui lòng nhập đầy đủ tên và ngày sinh người thân.", "error");
                return;
            }

            const list = window.ReminderEngine.getFamilyList();
            list.unshift({
                id: String(Date.now()),
                name: nameVal,
                relation: document.getElementById("family-relation").value,
                birthdate: bdayVal,
                birthHourKey: document.getElementById("family-hour").value,
                gender: document.getElementById("family-gender").value,
            });
            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
            e.target.reset();
            setProfileSelectValue("family-relation", "Vợ / Chồng");
            setProfileSelectValue("family-hour", "mao");
            setProfileSelectValue("family-gender", "female");
            famPanel.hidden = true;
            toggleFamBtn.setAttribute("aria-expanded", "false");
            renderFamilyGrid();
            renderProfileSaoHanTable();
            renderTopDashboard(ensureUser());
            showAlert("Đã thêm hồ sơ người thân, chấm độ Hợp/Xung và cập nhật Bảng Sao Hạn!");
        });

        document.getElementById("profile-family-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-family-id]");
            if (!delBtn) return;
            const list = window.ReminderEngine.getFamilyList().filter(
                (m) => String(m.id) !== String(delBtn.dataset.delFamilyId),
            );
            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
            renderFamilyGrid();
            renderProfileSaoHanTable();
            renderTopDashboard(ensureUser());
            showAlert("Đã xóa hồ sơ khỏi danh sách người thân.");
        });

        // Tab Ăn chay & Nhắc nhở
        let draftVegPlan = user.vegetarian.plan;
        let draftCustomDays = new Set(user.vegetarian.customLunarDays || [1, 14, 15, 30]);

        document.getElementById("veg-plans-group")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-veg-plan]");
            if (!btn) return;
            draftVegPlan = btn.dataset.vegPlan;
            document.querySelectorAll("[data-veg-plan]").forEach((b) => {
                const act = b === btn;
                b.classList.toggle("is-active", act);
                b.setAttribute("aria-pressed", String(act));
            });
            document.getElementById("veg-custom-days-wrap").hidden = draftVegPlan !== "custom";
        });

        document.getElementById("veg-custom-days-grid")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-custom-lunar-day]");
            if (!btn) return;
            const dayNum = Number(btn.dataset.customLunarDay);
            if (draftCustomDays.has(dayNum)) draftCustomDays.delete(dayNum);
            else draftCustomDays.add(dayNum);
            const isSel = draftCustomDays.has(dayNum);
            btn.classList.toggle("is-selected", isSel);
            btn.setAttribute("aria-pressed", String(isSel));
        });

        document.querySelectorAll('input[name="remOnDayMode"]').forEach((r) => {
            r.addEventListener("change", () => {
                document.getElementById("rem-schedule-box").hidden = r.value !== "schedule";
                document.getElementById("rem-interval-box").hidden = r.value !== "interval";
            });
        });

        document.getElementById("rem-browser-notif")?.addEventListener("change", async (e) => {
            if (e.target.checked && "Notification" in window && Notification.permission === "default") {
                const perm = await Notification.requestPermission();
                if (perm !== "granted") {
                    e.target.checked = false;
                    showAlert("Trình duyệt chưa cấp quyền thông báo.", "error");
                }
            }
        });

        document.getElementById("form-vegan-reminders")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const selectedSlots = Array.from(document.querySelectorAll("[data-rem-slot]:checked")).map(
                (cb) => cb.dataset.remSlot,
            );
            const onDayMode = document.querySelector('input[name="remOnDayMode"]:checked')?.value || "schedule";

            user = {
                ...ensureUser(),
                vegetarian: {
                    enabled: document.getElementById("veg-enabled").checked,
                    plan: draftVegPlan,
                    customLunarDays: Array.from(draftCustomDays).sort((a, b) => a - b),
                    includeBuddhistHolidays: document.getElementById("veg-include-buddhist").checked,
                    includeLeapMonth: document.getElementById("veg-include-leap").checked,
                },
                reminders: {
                    enabled: document.getElementById("rem-enabled").checked,
                    preRemindTime: document.getElementById("rem-pre-time").value,
                    types: {
                        badDayForElement: document.getElementById("rem-type-badday").checked,
                        goodBadHours: document.getElementById("rem-type-hours").checked,
                        vegetarian: document.getElementById("rem-type-veg").checked,
                        lunarAnniversaries: document.getElementById("rem-type-anniv").checked,
                        biorhythmCritical: document.getElementById("rem-type-bio")?.checked ?? true,
                    },
                    onDayMode,
                    customTimes: selectedSlots.length ? selectedSlots : ["06:30"],
                    repeatIntervalHours: Number(document.getElementById("rem-interval-hours").value) || 2,
                    quietHours: {
                        start: document.getElementById("rem-quiet-start").value || "22:00",
                        end: document.getElementById("rem-quiet-end").value || "06:00",
                    },
                    browserNotification: document.getElementById("rem-browser-notif").checked,
                    soundAlert: document.getElementById("rem-sound-alert").checked,
                },
            };

            saveUser(user, { syncDb: true });
            renderTopDashboard(user);
            renderVeganTabUI(user);
            showAlert("Đã lưu cài đặt Lịch Ăn Chay & Trợ lý Nhắc nhở!");
        });

        document.getElementById("btn-test-reminder")?.addEventListener("click", () => {
            const curUser = ensureUser();
            const digest = window.ReminderEngine.buildSmartDigest(curUser);
            const lines = digest.items.length
                ? digest.items.map((i) => `${i.title}: ${i.detail}`)
                : ["Hôm nay và ngày mai bản mệnh bình hòa, không có cảnh báo xung khắc."];
            window.ReminderEngine.showReminderToast("Xem thử Nhắc nhở Bản mệnh", lines, {
                sound: curUser.reminders.soundAlert,
                browserNotification: curUser.reminders.browserNotification,
            });
        });

        const snoozeBanner = (mins) => {
            const st = window.ReminderEngine.getReminderState();
            st.snoozeUntil = Date.now() + mins * 60000;
            window.ReminderEngine.saveReminderState(st);
            document.getElementById("profile-reminder-banner").hidden = true;
        };
        document.getElementById("profile-reminder-snooze-30")?.addEventListener("click", () => snoozeBanner(30));
        document.getElementById("profile-reminder-snooze-60")?.addEventListener("click", () => snoozeBanner(60));
        document.getElementById("profile-reminder-done-btn")?.addEventListener("click", () => {
            const st = window.ReminderEngine.getReminderState();
            st.doneDate = getTodayKey();
            window.ReminderEngine.saveReminderState(st);
            document.getElementById("profile-reminder-banner").hidden = true;
        });

        // Tab Ngày giỗ Âm lịch
        document.getElementById("form-anniv-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("anniv-title").value.trim();
            const lDay = Math.min(30, Math.max(1, Number(document.getElementById("anniv-day").value) || 1));
            const lMonth = Math.min(12, Math.max(1, Number(document.getElementById("anniv-month").value) || 1));
            if (title.length < 2) {
                setFieldError("anniv-title", "anniv-title-error", "Nhập tên ngày giỗ / sự kiện tối thiểu 2 ký tự.");
                showAlert("Vui lòng nhập tên ngày giỗ / sự kiện Âm lịch.", "error");
                return;
            }
            setFieldError("anniv-title", "anniv-title-error", "");
            const list = window.ReminderEngine.getAnniversaries();
            list.unshift({
                id: `ann_${Date.now()}`,
                title,
                lunarDay: lDay,
                lunarMonth: lMonth,
                remindBefore: Number(document.getElementById("anniv-remind-before").value) || 3,
                note: document.getElementById("anniv-note").value.trim(),
            });
            localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(list));
            e.target.reset();
            setProfileSelectValue("anniv-remind-before", "3");
            renderAnniversaries();
            renderTopDashboard(ensureUser());
            showAlert("Đã lưu ngày giỗ Âm lịch và tự động bật lịch nhắc trước!");
        });

        document.getElementById("profile-anniv-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-anniv-id]");
            if (!delBtn) return;
            const remaining = window.ReminderEngine.getAnniversaries().filter(
                (a) => String(a.id) !== String(delBtn.dataset.delAnnivId),
            );
            localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(remaining));
            renderAnniversaries();
            renderTopDashboard(ensureUser());
            showAlert("Đã xóa ngày giỗ khỏi danh sách.");
        });

        // Tab Bảo mật & Sao lưu JSON đầy đủ
        const pwNew = document.getElementById("pw-new");
        const pwMeter = document.getElementById("pw-new-meter");
        pwNew?.addEventListener("input", () => {
            const v = pwNew.value;
            let score = 0;
            if (v.length >= 8) score++;
            if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
            if (/\d/.test(v)) score++;
            if (/[@$!%*?&#]/.test(v)) score++;
            if (pwMeter) pwMeter.value = score;
            const labels = ["Chưa nhập", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"];
            setText("pw-new-strength-text", `Độ mạnh mật khẩu mới: ${v ? labels[score] : labels[0]}`);
        });

        document.getElementById("form-change-password")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const cur = document.getElementById("pw-current").value.trim();
            const next = document.getElementById("pw-new").value.trim();
            const conf = document.getElementById("pw-confirm").value.trim();
            const curUser = ensureUser();
            let hasError = false;

            if (cur !== (curUser.password || "Demo@1234")) {
                setFieldError("pw-current", "pw-current-error", "Mật khẩu hiện tại chưa chính xác.");
                hasError = true;
            } else {
                setFieldError("pw-current", "pw-current-error", "");
            }

            if (!STRONG_PW_REGEX.test(next)) {
                setFieldError(
                    "pw-new",
                    "pw-new-error",
                    "Tối thiểu 8 ký tự gồm chữ hoa, thường, số và ký tự đặc biệt (@$!%*?&#).",
                );
                hasError = true;
            } else {
                setFieldError("pw-new", "pw-new-error", "");
            }

            if (next !== conf) {
                setFieldError("pw-confirm", "pw-confirm-error", "Mật khẩu xác nhận chưa khớp.");
                hasError = true;
            } else {
                setFieldError("pw-confirm", "pw-confirm-error", "");
            }

            if (hasError) {
                showAlert("Không thể đổi mật khẩu — vui lòng kiểm tra lại các mục báo đỏ.", "error");
                return;
            }

            saveUser({ ...curUser, password: next }, { syncDb: true });
            e.target.reset();
            if (pwMeter) pwMeter.value = 0;
            setText("pw-new-strength-text", "Độ mạnh mật khẩu mới: Chưa nhập");
            showAlert("Đổi mật khẩu thành công!");
        });

        document.getElementById("profile-export-ics-btn")?.addEventListener("click", () => {
            window.ReminderEngine.exportPersonalIcsCalendar(ensureUser());
            showAlert("Đã xuất tệp lịch .ics (12 tháng Ăn chay, Lễ Phật & Ngày giỗ)!");
        });

        document.getElementById("btn-export-json")?.addEventListener("click", () => {
            const payload = {
                user: ensureUser(),
                family: window.ReminderEngine.getFamilyList(),
                anniversaries: window.ReminderEngine.getAnniversaries(),
                lifeTodos: loadLifeTodoStore(),
                divinationJournal: loadJournalList(),
                exportedAt: new Date().toISOString(),
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = "lich-phong-thuy-backup.json";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
            showAlert("Đã tải bản sao lưu hồ sơ đầy đủ (.json)!");
        });

        const importInput = document.getElementById("input-import-json");
        document.getElementById("btn-import-json-trigger")?.addEventListener("click", () => importInput?.click());
        importInput?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const parsed = JSON.parse(await file.text());
                if (parsed.user) saveUser(parsed.user, { syncDb: true });
                if (Array.isArray(parsed.family))
                    localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(parsed.family));
                if (Array.isArray(parsed.anniversaries))
                    localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(parsed.anniversaries));
                if (parsed.lifeTodos && typeof parsed.lifeTodos === "object")
                    localStorage.setItem(LIFE_TODO_KEY, JSON.stringify(parsed.lifeTodos));
                if (Array.isArray(parsed.divinationJournal))
                    localStorage.setItem(DIVINATION_JOURNAL_KEY, JSON.stringify(parsed.divinationJournal));
                showAlert("Khôi phục dữ liệu thành công! Đang làm mới giao diện...");
                setTimeout(() => window.location.reload(), 600);
            } catch (err) {
                showAlert("Tệp sao lưu không hợp lệ.", "error");
            }
        });
    };

    document.addEventListener("DOMContentLoaded", initProfileDashboard);
})();
