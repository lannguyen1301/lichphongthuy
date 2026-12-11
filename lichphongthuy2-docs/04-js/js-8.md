### auth.js (776 dòng)

```js
// assets/js/auth.js
// Chuyên trách: Đồng bộ Header Auth/Profile Toggle trên mọi trang + Xử lý form Sign-in & Sign-up
// Toàn bộ 5 tab của profile.html do assets/js/profile.js quản lý độc lập.
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const STRONG_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    const DEFAULT_DEMO_USER = {
        name: "Nguyễn Ngọc Lân",
        email: "ngoclan@lichphongthuy.vn",
        birthdate: "1987-01-13",
        inputCalendar: "solar",
        birthHourKnown: true,
        birthHourKey: "mao",
        gender: "male",
        element: "fire",
        password: "Demo@1234",
    };

    const ELEMENT_LABELS = {
        metal: "Hành Kim",
        wood: "Hành Mộc",
        water: "Hành Thủy",
        fire: "Hành Hỏa",
        earth: "Hành Thổ",
    };

    const getInitials = (name) => {
        const parts = String(name || "TV")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    };

    const getCurrentUser = () => {
        try {
            const raw = localStorage.getItem(USER_STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    };

    const saveCurrentUser = (userObj) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
        if (userObj?.element && typeof window.setFengShuiTheme === "function") {
            window.setFengShuiTheme(userObj.element);
        }
        window.dispatchEvent(new Event("reminder-updated"));
    };

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    // 1. ĐỒNG BỘ HEADER AUTH & PROFILE TOGGLE TRÊN MỌI TRANG
    const syncHeaderAuthUI = () => {
        document.querySelectorAll(".js-header-dropdown, .converter-modal__dropdown").forEach((dd) => {
            if (dd.dataset.ariaSynced === "true") return;
            dd.dataset.ariaSynced = "true";
            const summary = dd.querySelector("summary");
            dd.addEventListener("toggle", () => {
                summary?.setAttribute("aria-expanded", String(dd.open));
            });
        });

        const langList = document.getElementById("header-lang-list");
        if (langList && langList.dataset.bound !== "true") {
            langList.dataset.bound = "true";
            langList.addEventListener("click", (e) => {
                const link = e.target.closest("[data-lang]");
                if (!link) return;
                e.preventDefault();
                const langCode = link.dataset.lang;
                setText("header-lang-current", link.textContent.trim());
                langList.querySelectorAll("[data-lang]").forEach((item) => {
                    const isMatch = item === link;
                    item.classList.toggle("header__lang-link--active", isMatch);
                    if (isMatch) item.setAttribute("aria-current", "true");
                    else item.removeAttribute("aria-current");
                });
                document.documentElement.lang = langCode;
                document.getElementById("header-lang-dropdown")?.removeAttribute("open");
            });
        }

        const authRoot = document.getElementById("header-auth-root");
        const guestBox = document.getElementById("header-auth-guest");
        const profileDetails = document.getElementById("header-auth-profile");
        if (!authRoot || !guestBox || !profileDetails) return;

        const currentPage = document.body.dataset.page || "";
        const headerSigninBtn = guestBox.querySelector('[data-auth-link="signin"]');
        const headerSignupBtn = guestBox.querySelector('[data-auth-link="signup"]');
        if (headerSigninBtn) headerSigninBtn.hidden = currentPage === "signin";
        if (headerSignupBtn) headerSignupBtn.hidden = currentPage === "signup";

        const user = getCurrentUser();
        if (user) {
            authRoot.dataset.authState = "authenticated";
            guestBox.hidden = true;
            profileDetails.hidden = false;

            const initials = getInitials(user.name);
            const elemLabel = ELEMENT_LABELS[user.element] || "Hành Hỏa";

            setText("header-profile-avatar", initials);
            setText("header-profile-name", user.name);
            setText("header-profile-element", elemLabel);
            setText("header-popover-avatar", initials);
            setText("header-popover-name", user.name);
            setText("header-popover-email", user.email);
            setText("header-popover-destiny", `Bản mệnh: ${elemLabel}`);

            const baziLink = document.getElementById("header-profile-bazi-link");
            if (baziLink) {
                const hourParam =
                    user.birthHourKnown !== false && user.birthHourKey ? `&hour=${user.birthHourKey}` : "";
                const genderParam = user.gender ? `&gender=${user.gender}` : "";
                baziLink.href = user.birthdate
                    ? `./bazi.html?date=${user.birthdate}${hourParam}${genderParam}`
                    : "./bazi.html";
            }
        } else {
            authRoot.dataset.authState = "guest";
            guestBox.hidden = false;
            profileDetails.hidden = true;
            profileDetails.removeAttribute("open");
        }

        if (authRoot.dataset.authBound !== "true") {
            authRoot.dataset.authBound = "true";
            authRoot.addEventListener("click", (e) => {
                const actionBtn = e.target.closest("[data-auth-action]");
                if (!actionBtn) return;

                const action = actionBtn.dataset.authAction;
                if (action === "logout") {
                    localStorage.removeItem(USER_STORAGE_KEY);
                    syncHeaderAuthUI();
                    window.dispatchEvent(new Event("reminder-updated"));
                    if (document.body.dataset.page === "profile") {
                        window.location.href = "./sign-in.html";
                    }
                } else if (action === "open-converter") {
                    profileDetails.removeAttribute("open");
                    if (typeof window.openConverterModal === "function") {
                        window.openConverterModal(true);
                    }
                }
            });
        }
    };

    // 2. TIỆN ÍCH VALIDATE & ĐỘ MẠNH MẬT KHẨU (SIGN-IN / SIGN-UP)
    const setFieldError = (inputEl, errorId, message) => {
        const errEl = document.getElementById(errorId);
        if (!inputEl || !errEl) return;
        const hasError = Boolean(message);
        inputEl.setAttribute("aria-invalid", String(hasError));
        errEl.textContent = message || "";
        errEl.hidden = !hasError;
    };

    const showBannerAlert = (alertId, message, type = "error") => {
        const alertEl = document.getElementById(alertId);
        if (!alertEl) return;
        alertEl.dataset.type = type;
        alertEl.textContent = message;
        alertEl.hidden = false;
        alertEl.focus();
    };

    const evaluatePasswordStrength = (pw) => {
        let score = 0;
        if (pw.length >= 8) score++;
        if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
        if (/\d/.test(pw)) score++;
        if (/[@$!%*?&#]/.test(pw)) score++;
        const labels = ["Chưa nhập", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"];
        return { score, label: pw ? labels[score] : labels[0] };
    };

    const bindPasswordToggles = () => {
        document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
            if (btn.dataset.bound === "true") return;
            btn.dataset.bound = "true";
            btn.addEventListener("click", () => {
                const input = document.getElementById(btn.dataset.togglePassword);
                if (!input) return;
                const showText = input.type === "password";
                input.type = showText ? "text" : "password";
                btn.setAttribute("aria-pressed", String(showText));
                btn.setAttribute("aria-label", showText ? "Ẩn mật khẩu" : "Hiện mật khẩu");
            });
        });
    };

    const bindSignupElementPicker = () => {
        const group = document.getElementById("signup-element-group");
        if (!group || group.dataset.bound === "true") return;
        group.dataset.bound = "true";
        const hiddenInput = document.getElementById(group.dataset.elementPicker);

        group.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-select-element]");
            if (!btn) return;
            const chosenElement = btn.dataset.selectElement;
            if (hiddenInput) hiddenInput.value = chosenElement;
            group.querySelectorAll("[data-select-element]").forEach((b) => {
                const isSel = b === btn;
                b.classList.toggle("is-active", isSel);
                b.setAttribute("aria-pressed", String(isSel));
            });
            if (typeof window.setFengShuiTheme === "function") {
                window.setFengShuiTheme(chosenElement);
            }
        });
    };

    const initAuthForms = () => {
        bindPasswordToggles();
        bindSignupElementPicker();

        const pwInputSignup = document.getElementById("signup-password");
        const pwMeterSignup = document.getElementById("signup-pw-meter");
        const pwLabelSignup = document.getElementById("signup-pw-strength-text");
        if (pwInputSignup && pwMeterSignup && pwLabelSignup && pwInputSignup.dataset.meterBound !== "true") {
            pwInputSignup.dataset.meterBound = "true";
            pwInputSignup.addEventListener("input", () => {
                const { score, label } = evaluatePasswordStrength(pwInputSignup.value);
                pwMeterSignup.value = score;
                pwMeterSignup.textContent = `${score}/4`;
                pwLabelSignup.textContent = `Độ mạnh mật khẩu: ${label}`;
            });
        }

        document.querySelectorAll(".auth-form__input").forEach((input) => {
            if (input.dataset.clearBound === "true") return;
            input.dataset.clearBound = "true";
            input.addEventListener("input", () => {
                const errId = `${input.id}-error`;
                if (document.getElementById(errId)) setFieldError(input, errId, "");
            });
        });

        // Đăng nhập nhanh bằng tài khoản mặc định Nguyễn Ngọc Lân (13/01/1987)
        document.querySelectorAll("[data-auth-action='demo-login']").forEach((btn) => {
            btn.onclick = () => {
                saveCurrentUser({ ...DEFAULT_DEMO_USER });
                window.location.href = "./profile.html";
            };
        });

        document.querySelectorAll("[data-auth-action='forgot-hint']").forEach((link) => {
            link.onclick = (e) => {
                e.preventDefault();
                showBannerAlert(
                    "signin-alert",
                    "Chế độ bản tĩnh (Frontend): Bấm 'Dùng thử tài khoản Demo' (Nguyễn Ngọc Lân — 13/01/1987, mật khẩu Demo@1234) hoặc tạo tài khoản mới ở trang Đăng ký.",
                    "success",
                );
            };
        });

        // Submit Form Đăng Nhập
        const signinForm = document.getElementById("form-signin");
        if (signinForm && signinForm.dataset.bound !== "true") {
            signinForm.dataset.bound = "true";
            signinForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const emailInput = document.getElementById("signin-email");
                const pwInput = document.getElementById("signin-password");
                let isValid = true;

                const emailVal = emailInput.value.trim();
                const pwVal = pwInput.value.trim();

                if (!EMAIL_REGEX.test(emailVal)) {
                    setFieldError(emailInput, "signin-email-error", "Vui lòng nhập địa chỉ email hợp lệ.");
                    isValid = false;
                } else {
                    setFieldError(emailInput, "signin-email-error", "");
                }

                if (pwVal.length < 6) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu phải có ít nhất 6 ký tự.");
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signin-password-error", "");
                }

                if (!isValid) return;

                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
                const found = registered.find((u) => u.email.toLowerCase() === emailVal.toLowerCase());

                if (found && found.password && found.password !== pwVal) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu chưa chính xác.");
                    return;
                }

                saveCurrentUser({
                    ...DEFAULT_DEMO_USER,
                    ...(found || {}),
                    name:
                        found?.name ||
                        (emailVal === DEFAULT_DEMO_USER.email ? DEFAULT_DEMO_USER.name : emailVal.split("@")[0]),
                    email: emailVal,
                    password: pwVal,
                });

                showBannerAlert("signin-alert", "Đăng nhập thành công! Đang mở Không gian Bản mệnh...", "success");
                setTimeout(() => {
                    window.location.href = "./profile.html";
                }, 500);
            });
        }

        // Submit Form Đăng Ký
        const signupForm = document.getElementById("form-signup");
        if (signupForm && signupForm.dataset.bound !== "true") {
            signupForm.dataset.bound = "true";
            signupForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const nameInput = document.getElementById("signup-name");
                const emailInput = document.getElementById("signup-email");
                const pwInput = document.getElementById("signup-password");
                const confirmInput = document.getElementById("signup-confirm");
                const termsInput = document.getElementById("signup-terms");
                const birthInput = document.getElementById("signup-birthdate");
                const elementVal = document.getElementById("signup-element-input")?.value || "fire";

                let isValid = true;
                if (nameInput.value.trim().length < 2) {
                    setFieldError(nameInput, "signup-name-error", "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).");
                    isValid = false;
                } else {
                    setFieldError(nameInput, "signup-name-error", "");
                }

                if (!EMAIL_REGEX.test(emailInput.value.trim())) {
                    setFieldError(emailInput, "signup-email-error", "Email không đúng định dạng.");
                    isValid = false;
                } else {
                    setFieldError(emailInput, "signup-email-error", "");
                }

                if (!STRONG_PW_REGEX.test(pwInput.value.trim())) {
                    setFieldError(
                        pwInput,
                        "signup-password-error",
                        "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.",
                    );
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signup-password-error", "");
                }

                if (!confirmInput.value || confirmInput.value !== pwInput.value) {
                    setFieldError(confirmInput, "signup-confirm-error", "Mật khẩu nhập lại chưa khớp.");
                    isValid = false;
                } else {
                    setFieldError(confirmInput, "signup-confirm-error", "");
                }

                if (!termsInput.checked) {
                    setFieldError(termsInput, "signup-terms-error", "Bạn cần đồng ý điều khoản sử dụng.");
                    isValid = false;
                } else {
                    setFieldError(termsInput, "signup-terms-error", "");
                }

                if (!isValid) return;

                const newUser = {
                    ...DEFAULT_DEMO_USER,
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    element: elementVal,
                    birthdate: birthInput?.value || DEFAULT_DEMO_USER.birthdate,
                    password: pwInput.value.trim(),
                };

                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]").filter(
                    (u) => u.email.toLowerCase() !== newUser.email.toLowerCase(),
                );
                registered.push(newUser);
                localStorage.setItem(USERS_DB_KEY, JSON.stringify(registered));
                saveCurrentUser(newUser);

                showBannerAlert("signup-alert", "Tạo tài khoản thành công! Đang vào Hồ sơ bản mệnh...", "success");
                setTimeout(() => {
                    window.location.href = "./profile.html";
                }, 500);
            });
        }
    };

    const bootAuthModule = () => {
        syncHeaderAuthUI();
        initAuthForms();
    };

    document.addEventListener("DOMContentLoaded", bootAuthModule);
    window.addEventListener("template-loaded", syncHeaderAuthUI);
})();
```

### register.js (96 dòng)

```js
import { showError, showSuccess, emailRegex, strongPasswordRegex } from "./validation.js";

const form = document.getElementById("form-signup");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

if (form) {
    // --- 1. XỬ LÝ KHI NGƯỜI DÙNG CLICK RA NGOÀI (BLUR) ---
    email.addEventListener("blur", () => {
        if (email.value.trim() !== "") {
            if (!emailRegex.test(email.value.trim())) {
                showError(email, "Email không đúng định dạng");
            } else {
                showSuccess(email);
            }
        }
    });

    password.addEventListener("blur", () => {
        if (password.value.trim() !== "") {
            if (!strongPasswordRegex.test(password.value.trim())) {
                showError(password, "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, thường, số và ký tự đặc biệt");
            } else {
                showSuccess(password);
            }
        }
    });

    confirmPassword.addEventListener("blur", () => {
        if (confirmPassword.value.trim() !== "") {
            if (confirmPassword.value !== password.value) {
                showError(confirmPassword, "Mật khẩu không khớp");
            } else {
                showSuccess(confirmPassword);
            }
        }
    });

    // --- 2. XÓA LỖI NGAY KHI BẮT ĐẦU GÕ LẠI (INPUT) ---
    email.addEventListener("input", () => showSuccess(email));
    password.addEventListener("input", () => showSuccess(password));
    confirmPassword.addEventListener("input", () => showSuccess(confirmPassword));

    // --- 3. XỬ LÝ KHI BẤM NÚT SIGN UP (SUBMIT) ---
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let isValid = true;

        // Check Email
        if (!emailRegex.test(email.value.trim())) {
            showError(email, "Email không đúng định dạng");
            isValid = false;
        }

        // Check Password (Mật khẩu mạnh)
        if (!strongPasswordRegex.test(password.value.trim())) {
            showError(password, "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, thường, số và ký tự đặc biệt");
            isValid = false;
        }

        // Check Confirm Password
        if (confirmPassword.value.trim() === "" || confirmPassword.value !== password.value) {
            showError(confirmPassword, "Mật khẩu không khớp");
            isValid = false;
        }

        // Chuyển trang nếu mọi thứ hợp lệ
        if (isValid) {
            console.log("Form hợp lệ, đang xử lý...");
            window.location.href = "./index-logined.html";
        }
    });
}

// --- 4. TÍNH NĂNG ẨN/HIỆN MẬT KHẨU ---
const togglePasswordIcons = document.querySelectorAll(".js-toggle-password");

togglePasswordIcons.forEach((icon) => {
    icon.addEventListener("click", function () {
        const input = this.closest(".form__text-input").querySelector(".form__input");

        if (input) {
            if (input.type === "password") {
                input.type = "text";
                this.src = "./assets/icons/eye.svg"; // Icon mắt mở
            } else {
                input.type = "password";
                this.src = "./assets/icons/eye-slash.svg"; // Icon mắt nhắm
            }
        }
    });
});
```

### validation.js (24 dòng)

```js
export function showError(inputElement, message) {
    inputElement.setCustomValidity(message); // Kích hoạt viền đỏ CSS

    const formGroup = inputElement.closest(".form__group");
    const errorElement = formGroup.querySelector(".form__error");
    if (errorElement) {
        errorElement.innerText = message;
    }
}

// Hàm xóa lỗi
export function showSuccess(inputElement) {
    inputElement.setCustomValidity(""); // Tắt viền đỏ CSS
}

// Biểu thức kiểm tra email
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Biểu thức kiểm tra mật khẩu mạnh (tối thiểu 8 ký tự, có hoa, thường, số, ký tự đặc biệt)
export const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
```

### profile.js (1242 dòng)

```js
// assets/js/profile.js
// Điều khiển trọn bộ profile.html: Banner Bản Mệnh, Radar Thời Vận, Checklist Đời Sống (Life Todo),
// 4 Thẻ Chỉ Số Mở Rộng (Biorhythm, Cung Phi, Hoàng Đạo, Kinh Dịch),
// Custom Picker Dương/Âm lịch + Tùy chọn Không nhớ giờ sinh, Gia đình có Hợp/Xung, Ăn chay API, Ngày giỗ & Backup JSON
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const FAMILY_STORAGE_KEY = "feng_shui_family_members";
    const ANNIV_STORAGE_KEY = "feng_shui_lunar_anniversaries";
    const LIFE_TODO_KEY = "feng_shui_life_todos_v1";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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

    let pickerCalMode = "solar"; // "solar" | "lunar"
    let pickerDay = 13;
    let pickerMonth = 1;
    let pickerYear = 1987;
    let pickerYearStart = 1980;
    let pickerHourKey = "mao";
    let pickerHourKnown = true;
    let activeRadarMode = "today";

    const pad = (n) => String(n).padStart(2, "0");
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    const escapeHtml = (str) =>
        String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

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

    const ensureUser = () => {
        let user = window.ReminderEngine?.getStoredUser();
        if (!user) {
            user = {
                ...window.ReminderEngine.DEFAULT_USER_TEMPLATE,
                vegetarian: { ...window.ReminderEngine.DEFAULT_VEGETARIAN_CFG },
                reminders: { ...window.ReminderEngine.DEFAULT_REMINDER_CFG },
            };
            saveUser(user);
        }
        return user;
    };

    const saveUser = (userObj) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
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

    // ==================== 1. CUSTOM BENTO PICKER (DƯƠNG/ÂM + TAM TRỤ) ====================
    const renderBirthPickers = () => {
        const maxDays = pickerCalMode === "lunar" ? 30 : new Date(pickerYear, pickerMonth, 0).getDate();
        if (pickerDay > maxDays) pickerDay = maxDays;
        const hourObj = HOURS_12.find((h) => h.key === pickerHourKey) || HOURS_12[3];
        const calSuffix = pickerCalMode === "lunar" ? "(ÂL)" : "(DL)";

        setText("pf-label-day", `Ngày sinh ${calSuffix}`);
        setText("pf-label-month", `Tháng sinh ${calSuffix}`);
        setText("pf-label-year", `Năm sinh ${calSuffix}`);
        setText("pf-day-text", `Ngày ${pad(pickerDay)}`);
        setText("pf-month-text", `Tháng ${pad(pickerMonth)}`);
        setText("pf-year-text", `Năm ${pickerYear}`);
        setText("pf-hour-text", pickerHourKnown ? `Giờ ${hourObj.name} (${hourObj.range})` : "Bỏ qua (Chế độ Tam Trụ)");
        setText("pf-year-range-label", `${pickerYearStart} - ${pickerYearStart + 11}`);

        const hourDd = document.getElementById("pf-hour-dropdown");
        if (hourDd) {
            hourDd.classList.toggle("is-disabled", !pickerHourKnown);
            if (!pickerHourKnown) hourDd.removeAttribute("open");
        }

        const dayList = document.getElementById("pf-day-list");
        if (dayList) {
            dayList.innerHTML = Array.from({ length: maxDays }, (_, i) => i + 1)
                .map(
                    (d) =>
                        `<li><button type="button" role="option" aria-selected="${d === pickerDay}" data-pf-day="${d}" class="bazi-picker__option ${d === pickerDay ? "is-selected" : ""}">${pad(d)}</button></li>`,
                )
                .join("");
        }

        const monthList = document.getElementById("pf-month-list");
        if (monthList) {
            monthList.innerHTML = Array.from({ length: 12 }, (_, i) => i + 1)
                .map(
                    (m) =>
                        `<li><button type="button" role="option" aria-selected="${m === pickerMonth}" data-pf-month="${m}" class="bazi-picker__option ${m === pickerMonth ? "is-selected" : ""}">Tháng ${pad(m)}</button></li>`,
                )
                .join("");
        }

        const yearList = document.getElementById("pf-year-list");
        if (yearList) {
            yearList.innerHTML = Array.from({ length: 12 }, (_, i) => pickerYearStart + i)
                .map(
                    (y) =>
                        `<li><button type="button" role="option" aria-selected="${y === pickerYear}" data-pf-year="${y}" class="bazi-picker__option ${y === pickerYear ? "is-selected" : ""}">${y}</button></li>`,
                )
                .join("");
        }

        const hourList = document.getElementById("pf-hour-list");
        if (hourList) {
            hourList.innerHTML = HOURS_12.map(
                (h) => `
                <li>
                    <button type="button" role="option" aria-selected="${h.key === pickerHourKey}" data-pf-hour="${h.key}" class="bazi-picker__option bazi-picker__option--row ${h.key === pickerHourKey ? "is-selected" : ""}">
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
                            <input type="checkbox" data-todo-toggle="${task.id}" ${checked ? "checked" : ""} />
                            <span class="profile-todo-item__tag">${escapeHtml(task.tag)}</span>
                            <span class="profile-todo-item__text">${escapeHtml(task.text)}</span>
                        </label>
                        ${
                            task.isCustom
                                ? `<button type="button" class="profile-todo-item__del" data-todo-del="${task.id}" aria-label="Xóa nhắc việc">&#10005;</button>`
                                : ""
                        }
                    </li>
                `;
            })
            .join("");
    };

    // ==================== 3. 4 THẺ CHỈ SỐ BẢN MỆNH MỞ RỘNG ====================
    const renderExtendedInsights = (user, todayEval) => {
        if (!todayEval?.destiny) return;
        const { destiny, bio } = todayEval;

        // 1. Nhịp sinh học mini 4 thanh
        const bioListEl = document.getElementById("profile-bio-mini-list");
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
                            <span class="profile-bio-mini-row__name">${c.name}</span>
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

            setText(
                "profile-bio-mini-note",
                bio.criticalItems.length
                    ? `⚠️ Lưu ý giao điểm: ${bio.criticalItems.map((i) => i.name).join(", ")}`
                    : `Năng lượng trung bình hôm nay: ${bio.avgPct > 0 ? `+${bio.avgPct}%` : `${bio.avgPct}%`}`,
            );
        }

        // 2. Cung Phi Bát Trạch
        if (destiny.cungPhi) {
            setText("profile-cungphi-group", destiny.cungPhi.group);
            setText("profile-cungphi-title", `Cung ${destiny.cungPhi.quai} (Hành ${destiny.cungPhi.element})`);
            const dirsEl = document.getElementById("profile-cungphi-dirs");
            if (dirsEl) {
                dirsEl.innerHTML = destiny.cungPhi.good
                    .map((g) => `<span class="profile-dir-chip"><strong>${g.dir}</strong> • ${g.star}</span>`)
                    .join("");
            }
            setText("profile-cungphi-bad", `Hướng nên tránh: ${destiny.cungPhi.bad.join(", ")}`);
        }

        // 3. Cung Hoàng Đạo & Thần Số Học
        if (destiny.westernZodiac) {
            const z = destiny.westernZodiac;
            setText("profile-zodiac-title", `${z.symbol} ${z.name} • Đường đời ${destiny.lifePath}`);
            setText("profile-zodiac-meta", `Nguyên tố ${z.element} • ${z.planet} chủ quản (${z.range})`);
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

    // ==================== 4. BANNER + SMART DIGEST + RADAR ====================
    const renderTopDashboard = (user) => {
        if (!window.ReminderEngine) return;
        const destiny = window.ReminderEngine.buildUserDestinyProfile(user);

        setText("profile-hero-avatar", getInitials(user.name));
        setText("profile-hero-name", user.name);
        setText("profile-hero-email", user.email);

        if (destiny) {
            setText("profile-hero-element-pill", `Niên mệnh: ${destiny.yearNapAm}`);
            setText(
                "profile-hero-bazi-pill",
                `Dụng Thần: ${ELEM_VN[destiny.yongShinKey]} (${destiny.calculationMode})`,
            );
            setText("profile-hero-lifepath-pill", `Số chủ đạo ${destiny.lifePath}`);
            setText("profile-hero-canchi-pill", `${destiny.yearCanChi} (${destiny.lunarStr} ÂL)`);

            const zodiacSrc = `./assets/icons/zodiac/${destiny.yearZodiacFile}.svg`;
            document.getElementById("profile-hero-watermark")?.setAttribute("src", zodiacSrc);
            document.getElementById("profile-hero-zodiac-mini")?.setAttribute("src", zodiacSrc);
        }

        const baziLink = document.getElementById("profile-open-bazi-btn");
        if (baziLink) {
            const hParam =
                user.birthHourKnown !== false ? `&hour=${encodeURIComponent(user.birthHourKey || "mao")}` : "";
            baziLink.href = `./bazi.html?date=${encodeURIComponent(user.birthdate)}${hParam}&gender=${encodeURIComponent(user.gender || "male")}`;
        }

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
        if (doWrap) doWrap.innerHTML = evalData.actions.do.map((t) => `<span>${t}</span>`).join("");
        if (dontWrap) dontWrap.innerHTML = evalData.actions.dont.map((t) => `<span>${t}</span>`).join("");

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

    // ==================== 5. TAB 2: GIA ĐÌNH & CHẤM HỢP/XUNG VỚI CHỦ TÀI KHOẢN ====================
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
                                <img src="./assets/icons/zodiac/${d?.yearZodiacFile || "horse"}.svg" alt="" />
                            </span>
                            <div class="profile-member-card__info">
                                <div class="profile-member-card__name-row">
                                    <strong class="profile-member-card__name">${escapeHtml(m.name)}</strong>
                                    <span class="profile-member-card__rel">${escapeHtml(m.relation)}</span>
                                </div>
                                <span class="profile-member-card__sub">
                                    DL: ${d?.solarStr || m.birthdate} • ÂL: ${d?.lunarStr || "--"}
                                </span>
                                <span class="profile-member-card__harmony">
                                    ${d ? `${d.yearCanChi} (${d.yearNapAm})` : ""} • Hôm nay: ${evalToday?.statusLabel || "Bình hòa"}
                                </span>
                                ${
                                    compat
                                        ? `<span class="profile-compat-badge profile-compat-badge--${compat.level}">
                                               Hợp tuổi chủ nhà: <strong>${compat.label} (${compat.score}%)</strong> — ${compat.summary}
                                           </span>`
                                        : ""
                                }
                            </div>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="${baziHref}" class="btn profile-member-card__bazi-link">Xem Bát Tự &#8594;</a>
                            <button type="button" class="profile-member-card__del" data-del-family-id="${m.id}" aria-label="Xóa ${escapeHtml(m.name)}" title="Xóa hồ sơ">&#10005;</button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== 6. TAB 3 & TAB 4: ĂN CHAY + NGÀY GIỖ ====================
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

        document.getElementById("rem-pre-time").value = rem.preRemindTime || "20:00";
        document.getElementById("rem-quiet-start").value = rem.quietHours?.start || "22:00";
        document.getElementById("rem-quiet-end").value = rem.quietHours?.end || "06:00";
        document.getElementById("rem-interval-hours").value = String(rem.repeatIntervalHours || 2);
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
                return `
                    <article class="profile-member-card">
                        <div class="profile-member-card__info">
                            <div class="profile-member-card__name-row">
                                <strong class="profile-member-card__name">${escapeHtml(a.title)}</strong>
                                <span class="profile-member-card__rel">${pad(a.lunarDay)}/${pad(a.lunarMonth)} ÂL</span>
                            </div>
                            <span class="profile-member-card__sub">
                                Kỳ tới: <strong>${up?.solarStr || "--"}</strong> (Còn ${up ? up.diffDays : "--"} ngày)
                            </span>
                            <span class="profile-member-card__harmony">
                                Nhắc trước ${a.remindBefore || 3} ngày${a.note ? ` • ${escapeHtml(a.note)}` : ""}
                            </span>
                        </div>
                        <div class="profile-member-card__foot">
                            <a href="./day.html?date=${up ? `${up.targetDate.getFullYear()}-${pad(up.targetDate.getMonth() + 1)}-${pad(up.targetDate.getDate())}` : ""}" class="btn profile-member-card__bazi-link">Xem ngày này &#8594;</a>
                            <button type="button" class="profile-member-card__del" data-del-anniv-id="${a.id}" aria-label="Xóa ${escapeHtml(a.title)}">&#10005;</button>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    // ==================== 7. BOOTSTRAP PROFILE ====================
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
        pickerYearStart = Math.floor(pickerYear / 12) * 12;
        pickerHourKey = user.birthHourKey || "mao";
        pickerHourKnown = user.birthHourKnown !== false && pickerHourKey !== "unknown";

        document.getElementById("profile-name").value = user.name || "";
        document.getElementById("profile-email").value = user.email || "";
        document.getElementById("profile-gender-input").value = user.gender || "male";
        document.getElementById("profile-element-input").value = user.element || "fire";

        const unknownHourCb = document.getElementById("pf-unknown-hour");
        if (unknownHourCb) unknownHourCb.checked = !pickerHourKnown;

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

        renderBirthPickers();
        renderTopDashboard(user);
        renderFamilyGrid();
        renderVeganTabUI(user);
        renderAnniversaries();

        // Nút Đăng xuất trên Banner Profile
        document.querySelector('.profile-banner [data-auth-action="logout"]')?.addEventListener("click", () => {
            localStorage.removeItem(USER_STORAGE_KEY);
            window.location.href = "./sign-in.html";
        });

        // Checklist Đời Sống: tick hoàn thành / thêm việc / xóa việc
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

        // Radar Hôm nay / Ngày mai
        document.querySelectorAll("[data-radar-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeRadarMode = btn.dataset.radarDay;
                document.querySelectorAll("[data-radar-day]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                renderRadarCards(ensureUser());
            });
        });

        // 5 Tab (Roving Tabindex)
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
            if (shouldFocus) target.focus();
        };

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
        if (["info", "family", "vegan", "anniversary", "security"].includes(hash)) {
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
                    pickerYearStart = Math.floor(pickerYear / 12) * 12;
                }

                pickerCalMode = nextMode;
                document.querySelectorAll("[data-birth-cal]").forEach((b) => {
                    const isAct = b === btn;
                    b.classList.toggle("is-active", isAct);
                    b.setAttribute("aria-pressed", String(isAct));
                });
                renderBirthPickers();
            });
        });

        unknownHourCb?.addEventListener("change", () => {
            pickerHourKnown = !unknownHourCb.checked;
            renderBirthPickers();
        });

        // Custom Pickers
        document.getElementById("pf-day-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-day]");
            if (!btn) return;
            pickerDay = Number(btn.dataset.pfDay);
            document.getElementById("pf-day-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-month-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-month]");
            if (!btn) return;
            pickerMonth = Number(btn.dataset.pfMonth);
            document.getElementById("pf-month-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-year-dropdown")?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-pf-year]");
            if (!btn) return;
            pickerYear = Number(btn.dataset.pfYear);
            document.getElementById("pf-year-dropdown").removeAttribute("open");
            renderBirthPickers();
        });
        document.getElementById("pf-year-prev-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart -= 12;
            renderBirthPickers();
        });
        document.getElementById("pf-year-next-range")?.addEventListener("click", (e) => {
            e.stopPropagation();
            pickerYearStart += 12;
            renderBirthPickers();
        });
        document.getElementById("pf-hour-dropdown")?.addEventListener("click", (e) => {
            if (!pickerHourKnown) {
                e.preventDefault();
                return;
            }
            const btn = e.target.closest("[data-pf-hour]");
            if (!btn) return;
            pickerHourKey = btn.dataset.pfHour;
            document.getElementById("pf-hour-dropdown").removeAttribute("open");
            renderBirthPickers();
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

        // Submit Tab 1 (Tự quy đổi Âm -> Dương trước khi lưu)
        document.getElementById("form-profile")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameEl = document.getElementById("profile-name");
            const emailEl = document.getElementById("profile-email");
            if (nameEl.value.trim().length < 2) {
                showAlert("Vui lòng nhập họ và tên tối thiểu 2 ký tự.", "error");
                return;
            }
            if (!EMAIL_REGEX.test(emailEl.value.trim())) {
                showAlert("Địa chỉ email không đúng định dạng.", "error");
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

            user = {
                ...ensureUser(),
                name: nameEl.value.trim(),
                email: emailEl.value.trim(),
                birthdate: `${saveY}-${pad(saveM)}-${pad(saveD)}`,
                inputCalendar: pickerCalMode,
                birthHourKnown: pickerHourKnown,
                birthHourKey: pickerHourKnown ? pickerHourKey : "unknown",
                gender: document.getElementById("profile-gender-input").value,
                element: document.getElementById("profile-element-input").value,
            };
            saveUser(user);
            renderTopDashboard(user);
            renderFamilyGrid();
            showAlert("Đã lưu hồ sơ, đồng bộ Bản mệnh, Cung Phi & Nhịp Sinh Học thành công!");
        });

        // Tab 2: Gia đình & Người thân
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
            if (nameVal.length < 2 || !bdayVal) {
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
            famPanel.hidden = true;
            toggleFamBtn.setAttribute("aria-expanded", "false");
            renderFamilyGrid();
            renderTopDashboard(ensureUser());
            showAlert("Đã thêm hồ sơ người thân và chấm độ Hợp/Xung!");
        });

        document.getElementById("profile-family-list")?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-family-id]");
            if (!delBtn) return;
            const list = window.ReminderEngine.getFamilyList().filter(
                (m) => String(m.id) !== String(delBtn.dataset.delFamilyId),
            );
            localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(list));
            renderFamilyGrid();
            renderTopDashboard(ensureUser());
            showAlert("Đã xóa hồ sơ khỏi danh sách người thân.");
        });

        // Tab 3: Ăn chay & Nhắc nhở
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

            saveUser(user);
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

        // Tab 4: Ngày giỗ Âm lịch
        document.getElementById("form-anniv-add")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("anniv-title").value.trim();
            const lDay = Math.min(30, Math.max(1, Number(document.getElementById("anniv-day").value) || 1));
            const lMonth = Math.min(12, Math.max(1, Number(document.getElementById("anniv-month").value) || 1));
            if (title.length < 2) {
                showAlert("Vui lòng nhập tên ngày giỗ / sự kiện Âm lịch.", "error");
                return;
            }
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

        // Tab 5: Bảo mật & Backup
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
            if (cur !== (curUser.password || "Demo@1234")) {
                showAlert("Mật khẩu hiện tại chưa chính xác.", "error");
                return;
            }
            if (!STRONG_PW_REGEX.test(next)) {
                showAlert("Mật khẩu mới cần tối thiểu 8 ký tự gồm chữ hoa, thường, số và ký tự đặc biệt.", "error");
                return;
            }
            if (next !== conf) {
                showAlert("Mật khẩu xác nhận chưa khớp.", "error");
                return;
            }

            saveUser({ ...curUser, password: next });
            const reg = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
            const idx = reg.findIndex((u) => u.email?.toLowerCase() === curUser.email?.toLowerCase());
            if (idx !== -1) {
                reg[idx].password = next;
                localStorage.setItem(USERS_DB_KEY, JSON.stringify(reg));
            }
            e.target.reset();
            if (pwMeter) pwMeter.value = 0;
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
                exportedAt: new Date().toISOString(),
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "lich-phong-thuy-backup.json";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showAlert("Đã tải bản sao lưu hồ sơ (.json)!");
        });

        const importInput = document.getElementById("input-import-json");
        document.getElementById("btn-import-json-trigger")?.addEventListener("click", () => importInput?.click());
        importInput?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const parsed = JSON.parse(await file.text());
                if (parsed.user) saveUser(parsed.user);
                if (Array.isArray(parsed.family))
                    localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(parsed.family));
                if (Array.isArray(parsed.anniversaries))
                    localStorage.setItem(ANNIV_STORAGE_KEY, JSON.stringify(parsed.anniversaries));
                showAlert("Khôi phục dữ liệu thành công! Đang làm mới giao diện...");
                setTimeout(() => window.location.reload(), 600);
            } catch (err) {
                showAlert("Tệp sao lưu không hợp lệ.", "error");
            }
        });
    };

    document.addEventListener("DOMContentLoaded", initProfileDashboard);
})();
```
