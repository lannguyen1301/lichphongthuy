# auth.js

## auth.js

```js
// assets/js/auth.js
// Chuyên trách: Đồng bộ Header Auth/Profile Toggle trên mọi trang + Xử lý form Sign-in, Sign-up & Social OAuth
// Toàn bộ các tab của profile.html do assets/js/profile.js quản lý độc lập.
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

    const SOCIAL_PROVIDERS = {
        google: {
            label: "Google",
            mockName: "Nguyễn Ngọc Lân",
            mockEmail: "ngoclan.google@gmail.com",
        },
        facebook: {
            label: "Facebook",
            mockName: "Nguyễn Ngọc Lân",
            mockEmail: "ngoclan.fb@facebook.com",
        },
        x: {
            label: "X (Twitter)",
            mockName: "Ngọc Lân",
            mockEmail: "ngoclan.x@x.com",
        },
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

    // 2. TIỆN ÍCH VALIDATE & ĐỘ MẠNH MẬT KHẨU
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

    // 3. MÔ PHỎNG ĐĂNG NHẬP MẠNG XÃ HỘI (Sẵn sàng thay bằng endpoint OAuth 2.0 khi nối Backend)
    const bindSocialAuthButtons = () => {
        const alertId = document.body.dataset.page === "signup" ? "signup-alert" : "signin-alert";

        document.querySelectorAll("[data-auth-provider]").forEach((btn) => {
            if (btn.dataset.socialBound === "true") return;
            btn.dataset.socialBound = "true";

            btn.addEventListener("click", () => {
                const providerKey = btn.dataset.authProvider;
                const provider = SOCIAL_PROVIDERS[providerKey];
                if (!provider) return;

                const labelSpan = btn.querySelector("span");
                const originalText = labelSpan?.textContent || provider.label;
                btn.disabled = true;
                if (labelSpan) labelSpan.textContent = `Đang kết nối ${provider.label}...`;

                const activeTheme = document.documentElement.getAttribute("data-theme") || DEFAULT_DEMO_USER.element;
                const existing = getCurrentUser();

                setTimeout(() => {
                    saveCurrentUser({
                        ...DEFAULT_DEMO_USER,
                        ...(existing || {}),
                        name: existing?.name || provider.mockName,
                        email: provider.mockEmail,
                        element: existing?.element || activeTheme,
                        authProvider: providerKey,
                    });

                    showBannerAlert(
                        alertId,
                        `Đã kết nối ${provider.label} thành công! Đang chuyển vào Hồ sơ Bản mệnh...`,
                        "success",
                    );

                    setTimeout(() => {
                        window.location.href = "./profile.html";
                    }, 450);
                }, 380);
            });
        });
    };

    const initAuthForms = () => {
        bindPasswordToggles();
        bindSocialAuthButtons();

        // Đánh giá độ mạnh mật khẩu (4 nấc bar + fallback meter)
        const pwInputSignup = document.getElementById("signup-password");
        const pwWrapSignup = document.getElementById("signup-pw-strength");
        const pwBarsSignup = document.getElementById("signup-pw-bars");
        const pwMeterSignup = document.getElementById("signup-pw-meter");
        const pwLabelSignup = document.getElementById("signup-pw-strength-text");

        if (pwInputSignup && pwLabelSignup && pwInputSignup.dataset.meterBound !== "true") {
            pwInputSignup.dataset.meterBound = "true";
            pwInputSignup.addEventListener("input", () => {
                const { score, label } = evaluatePasswordStrength(pwInputSignup.value);
                if (pwWrapSignup) pwWrapSignup.dataset.strength = String(score);
                if (pwBarsSignup) pwBarsSignup.setAttribute("aria-valuenow", String(score));
                if (pwMeterSignup) {
                    pwMeterSignup.value = score;
                    pwMeterSignup.textContent = `${score}/4`;
                }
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

        const termsCheckbox = document.getElementById("signup-terms");
        if (termsCheckbox && termsCheckbox.dataset.clearBound !== "true") {
            termsCheckbox.dataset.clearBound = "true";
            termsCheckbox.addEventListener("change", () => {
                if (termsCheckbox.checked) setFieldError(termsCheckbox, "signup-terms-error", "");
            });
        }

        // Đăng nhập nhanh bằng tài khoản Demo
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
                    "Chế độ bản tĩnh (Frontend): Bấm 'Dùng thử nhanh tài khoản Demo' (mật khẩu Demo@1234), kết nối Google/Facebook/X hoặc tạo tài khoản mới ở trang Đăng ký.",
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

        // Submit Form Đăng Ký (gọn 4 trường, tự giữ theme đang chọn và dẫn vào Profile thiết lập ngày giờ sinh)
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

                const currentTheme = document.documentElement.getAttribute("data-theme") || DEFAULT_DEMO_USER.element;
                const newUser = {
                    ...DEFAULT_DEMO_USER,
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    element: currentTheme,
                    password: pwInput.value.trim(),
                };

                const registered = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]").filter(
                    (u) => u.email.toLowerCase() !== newUser.email.toLowerCase(),
                );
                registered.push(newUser);
                localStorage.setItem(USERS_DB_KEY, JSON.stringify(registered));
                saveCurrentUser(newUser);

                showBannerAlert(
                    "signup-alert",
                    "Tạo tài khoản thành công! Đang vào Hồ sơ thiết lập Bản mệnh...",
                    "success",
                );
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
