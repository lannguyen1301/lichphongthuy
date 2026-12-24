// assets/js/auth.js
// Chuyên trách: Đồng bộ Header Auth/Profile Toggle trên mọi trang + Xử lý form Sign-in, Sign-up & Social OAuth
// - Giữ đồng bộ trọn bộ hồ sơ (họ tên, ngày giờ sinh, độ chính xác giờ sinh, SĐT, bản mệnh) qua feng_shui_registered_users
// - Tự gắn Điểm chạm 1 (lưu ý bảo mật bên thứ 3 & độ chính xác thông tin Bản mệnh) trên sign-in.html / sign-up.html
// Toàn bộ các tab của profile.html do assets/js/profile.js quản lý độc lập.
(() => {
    const USER_STORAGE_KEY = "feng_shui_user_session";
    const USERS_DB_KEY = "feng_shui_registered_users";
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const STRONG_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    const DEFAULT_DEMO_USER = {
        name: "Nguyễn Ngọc Lân",
        email: "ngoclan@lichphongthuy.vn",
        phone: "",
        birthdate: "1987-01-13",
        birthdateConfirmed: true,
        inputCalendar: "solar",
        birthHourKnown: true,
        birthHourPrecision: "exact", // "exact" | "estimated" | "unknown"
        birthHourKey: "mao",
        gender: "male",
        element: "fire",
        profileCompleted: true,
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

    const getRegisteredUsers = () => {
        try {
            const raw = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
            return Array.isArray(raw) ? raw : [];
        } catch (err) {
            return [];
        }
    };

    const upsertRegisteredUser = (userObj) => {
        if (!userObj?.email) return;
        const emailLower = userObj.email.trim().toLowerCase();
        const registered = getRegisteredUsers();
        const idx = registered.findIndex(
            (u) =>
                String(u?.email || "")
                    .trim()
                    .toLowerCase() === emailLower,
        );

        if (idx !== -1) {
            registered[idx] = { ...registered[idx], ...userObj };
        } else {
            registered.push(userObj);
        }
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(registered));
    };

    const saveCurrentUser = (userObj, { syncDb = true } = {}) => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userObj));
        if (syncDb) upsertRegisteredUser(userObj);
        if (userObj?.element && typeof window.setFengShuiTheme === "function") {
            window.setFengShuiTheme(userObj.element);
        }
        window.dispatchEvent(new Event("reminder-updated"));
    };

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    const escapeHtml = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    // Nếu người dùng đã đăng nhập mà truy cập lại sign-in / sign-up -> hiển thị dải vào nhanh Hồ sơ hoặc đổi tài khoản
    const syncActiveSessionBar = () => {
        const page = document.body.dataset.page || "";
        if (page !== "signin" && page !== "signup") return;

        const existingBar = document.getElementById("auth-session-bar");
        const user = getCurrentUser();
        if (!user) {
            existingBar?.remove();
            return;
        }

        const anchor = document.getElementById("auth-guidance-note") || document.querySelector(".auth-card__head");
        if (!anchor) return;

        const bar = existingBar || document.createElement("div");
        bar.id = "auth-session-bar";
        bar.className = "auth-session-bar";
        bar.setAttribute("role", "status");
        bar.innerHTML = `
            <p class="auth-session-bar__text">
                Bạn đang đăng nhập với tài khoản <strong>${escapeHtml(user.name || user.email)}</strong> (${escapeHtml(user.email || "")}).
            </p>
            <div class="auth-session-bar__actions">
                <a href="./profile.html" class="auth-session-bar__btn auth-session-bar__btn--primary">Vào Hồ sơ</a>
                <button type="button" class="auth-session-bar__btn auth-session-bar__btn--ghost" id="auth-session-logout-btn">Đăng xuất</button>
            </div>
        `;
        if (!existingBar) {
            anchor.insertAdjacentElement("afterend", bar);
        }

        document.getElementById("auth-session-logout-btn")?.addEventListener("click", () => {
            localStorage.removeItem(USER_STORAGE_KEY);
            syncHeaderAuthUI();
            syncActiveSessionBar();
            window.dispatchEvent(new Event("reminder-updated"));
        });
    };

    // Điểm chạm 1: Gắn lưu ý bảo mật đăng nhập bên thứ 3 & độ chính xác Bản mệnh trên sign-in / sign-up
    const mountAuthGuidanceNote = () => {
        const page = document.body.dataset.page || "";
        if (page !== "signin" && page !== "signup") return;
        if (document.getElementById("auth-guidance-note")) return;

        const cardHead = document.querySelector(".auth-card__head");
        if (!cardHead) return;

        const isSignup = page === "signup";
        const noteEl = document.createElement("aside");
        noteEl.id = "auth-guidance-note";
        noteEl.className = "auth-guidance";
        noteEl.setAttribute("aria-label", "Lưu ý bảo mật và độ chính xác hồ sơ Bản mệnh");
        noteEl.innerHTML = `
            <span class="auth-guidance__badge">Bảo mật &amp; Độ chính xác Bản mệnh</span>
            <p class="auth-guidance__text">
                ${
                    isSignup
                        ? "Mật khẩu và phiên xác thực được bảo vệ độc lập khi kết nối qua đối tác đăng nhập. Ngay sau khi vào Hồ sơ, vui lòng nhập đầy đủ <strong>Họ tên</strong>, <strong>Ngày tháng năm sinh</strong> và <strong>Giờ sinh</strong> (có thể ước lượng hoặc bỏ qua) để dự đoán Bát Tự, Tử Vi và Thần Số Học chính xác nhất."
                        : "Đăng nhập nhanh qua đối tác bảo mật — hệ thống không lưu mật khẩu của bạn. Để các luận giải chính xác nhất, hãy đảm bảo đã cập nhật đủ <strong>Họ tên</strong>, <strong>Ngày/Giờ sinh</strong> (ước lượng hoặc bỏ qua) và <strong>Email / SĐT</strong> nhận lịch nhắc trong trang Hồ sơ."
                }
            </p>
        `;
        cardHead.insertAdjacentElement("afterend", noteEl);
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
            // Đồng bộ màu Theme Ngũ Hành theo Bản mệnh của tài khoản đang đăng nhập
            const savedTheme = localStorage.getItem("feng_shui_theme");
            if (user.element && !savedTheme && typeof window.setFengShuiTheme === "function") {
                window.setFengShuiTheme(user.element);
            }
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
                const hourKnown = user.birthHourPrecision !== "unknown" && user.birthHourKnown !== false;
                const hourParam = hourKnown && user.birthHourKey ? `&hour=${user.birthHourKey}` : "";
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

                const iconImg = btn.querySelector("img.auth-form__eye-icon");
                if (iconImg) {
                    iconImg.src = showText
                        ? iconImg.dataset.iconShow || "./assets/icons/ui/eye.svg"
                        : iconImg.dataset.iconHide || "./assets/icons/ui/eye-off.svg";
                }
            });
        });
    };

    // 3. ĐĂNG NHẬP MẠNG XÃ HỘI (Tự khôi phục hồ sơ đã lưu nếu email đã tồn tại; sẵn sàng nối OAuth 2.0)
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
                btn.disabled = true;
                if (labelSpan) labelSpan.textContent = `Đang kết nối ${provider.label}...`;

                const activeTheme = document.documentElement.getAttribute("data-theme") || DEFAULT_DEMO_USER.element;
                const registered = getRegisteredUsers();
                const savedRecord = registered.find(
                    (u) =>
                        String(u?.email || "")
                            .trim()
                            .toLowerCase() === provider.mockEmail.toLowerCase(),
                );

                setTimeout(() => {
                    const nextUser = savedRecord
                        ? {
                              ...DEFAULT_DEMO_USER,
                              ...savedRecord,
                              authProvider: providerKey,
                          }
                        : {
                              ...DEFAULT_DEMO_USER,
                              name: provider.mockName,
                              email: provider.mockEmail,
                              phone: "",
                              birthdateConfirmed: false,
                              profileCompleted: false,
                              birthHourPrecision: "exact",
                              element: activeTheme,
                              authProvider: providerKey,
                          };

                    saveCurrentUser(nextUser, { syncDb: true });

                    showBannerAlert(
                        alertId,
                        `Đã kết nối ${provider.label} thành công! Đang chuyển vào Hồ sơ Bản mệnh...`,
                        "success",
                    );

                    setTimeout(() => {
                        window.location.href = savedRecord?.birthdateConfirmed
                            ? "./profile.html"
                            : "./profile.html#info";
                    }, 450);
                }, 380);
            });
        });
    };

    const initAuthForms = () => {
        mountAuthGuidanceNote();
        syncActiveSessionBar();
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

        // Đăng nhập nhanh bằng tài khoản Demo (ưu tiên khôi phục bản đã chỉnh sửa nếu có)
        document.querySelectorAll("[data-auth-action='demo-login']").forEach((btn) => {
            btn.onclick = () => {
                const registered = getRegisteredUsers();
                const savedDemo = registered.find(
                    (u) =>
                        String(u?.email || "")
                            .trim()
                            .toLowerCase() === DEFAULT_DEMO_USER.email.toLowerCase(),
                );
                saveCurrentUser({ ...DEFAULT_DEMO_USER, ...(savedDemo || {}) }, { syncDb: true });
                window.location.href = "./profile.html";
            };
        });

        document.querySelectorAll("[data-auth-action='forgot-hint']").forEach((link) => {
            link.onclick = (e) => {
                e.preventDefault();
                showBannerAlert(
                    "signin-alert",
                    "Chế độ bản tĩnh (Frontend): Bạn có thể đăng nhập qua Google / Facebook / X, dùng thử tài khoản Demo hoặc tạo tài khoản mới ở trang Đăng ký.",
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

                let firstInvalid = null;
                if (!EMAIL_REGEX.test(emailVal)) {
                    setFieldError(emailInput, "signin-email-error", "Vui lòng nhập địa chỉ email hợp lệ.");
                    firstInvalid = firstInvalid || emailInput;
                    isValid = false;
                } else {
                    setFieldError(emailInput, "signin-email-error", "");
                }

                if (pwVal.length < 6) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu phải có ít nhất 6 ký tự.");
                    firstInvalid = firstInvalid || pwInput;
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signin-password-error", "");
                }

                if (!isValid) {
                    firstInvalid?.focus();
                    return;
                }

                const registered = getRegisteredUsers();
                const found = registered.find(
                    (u) =>
                        String(u?.email || "")
                            .trim()
                            .toLowerCase() === emailVal.toLowerCase(),
                );

                if (found && found.password && found.password !== pwVal) {
                    setFieldError(pwInput, "signin-password-error", "Mật khẩu chưa chính xác.");
                    pwInput.focus();
                    return;
                }

                const isDemoEmail = emailVal.toLowerCase() === DEFAULT_DEMO_USER.email.toLowerCase();
                const nextUser = found
                    ? {
                          ...DEFAULT_DEMO_USER,
                          ...found,
                          email: emailVal,
                          password: found.password || pwVal,
                      }
                    : {
                          ...DEFAULT_DEMO_USER,
                          name: isDemoEmail ? DEFAULT_DEMO_USER.name : emailVal.split("@")[0],
                          email: emailVal,
                          phone: "",
                          birthdateConfirmed: isDemoEmail,
                          profileCompleted: isDemoEmail,
                          birthHourPrecision: "exact",
                          password: pwVal,
                      };

                const rememberCb = document.getElementById("signin-remember");
                nextUser.rememberSession = rememberCb ? Boolean(rememberCb.checked) : true;
                saveCurrentUser(nextUser, { syncDb: true });

                const submitBtn = signinForm.querySelector('button[type="submit"]');
                if (submitBtn) submitBtn.disabled = true;

                showBannerAlert("signin-alert", "Đăng nhập thành công! Đang mở Không gian Bản mệnh...", "success");
                setTimeout(() => {
                    window.location.href = nextUser.birthdateConfirmed ? "./profile.html" : "./profile.html#info";
                }, 500);
            });
        }

        // Submit Form Đăng Ký (giữ theme đang chọn, gắn cờ cần xác nhận ngày giờ sinh ở Profile)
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
                let firstInvalid = null;
                const emailTrim = emailInput.value.trim();

                if (nameInput.value.trim().length < 2) {
                    setFieldError(nameInput, "signup-name-error", "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).");
                    firstInvalid = firstInvalid || nameInput;
                    isValid = false;
                } else {
                    setFieldError(nameInput, "signup-name-error", "");
                }

                if (!EMAIL_REGEX.test(emailTrim)) {
                    setFieldError(emailInput, "signup-email-error", "Email không đúng định dạng.");
                    firstInvalid = firstInvalid || emailInput;
                    isValid = false;
                } else {
                    const exists = getRegisteredUsers().some(
                        (u) =>
                            String(u?.email || "")
                                .trim()
                                .toLowerCase() === emailTrim.toLowerCase(),
                    );
                    if (exists) {
                        setFieldError(
                            emailInput,
                            "signup-email-error",
                            "Email này đã được đăng ký — vui lòng đăng nhập hoặc chọn email khác.",
                        );
                        firstInvalid = firstInvalid || emailInput;
                        isValid = false;
                    } else {
                        setFieldError(emailInput, "signup-email-error", "");
                    }
                }

                if (!STRONG_PW_REGEX.test(pwInput.value.trim())) {
                    setFieldError(
                        pwInput,
                        "signup-password-error",
                        "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.",
                    );
                    firstInvalid = firstInvalid || pwInput;
                    isValid = false;
                } else {
                    setFieldError(pwInput, "signup-password-error", "");
                }

                if (!confirmInput.value || confirmInput.value !== pwInput.value) {
                    setFieldError(confirmInput, "signup-confirm-error", "Mật khẩu nhập lại chưa khớp.");
                    firstInvalid = firstInvalid || confirmInput;
                    isValid = false;
                } else {
                    setFieldError(confirmInput, "signup-confirm-error", "");
                }

                if (!termsInput.checked) {
                    setFieldError(termsInput, "signup-terms-error", "Bạn cần đồng ý điều khoản sử dụng.");
                    firstInvalid = firstInvalid || termsInput;
                    isValid = false;
                } else {
                    setFieldError(termsInput, "signup-terms-error", "");
                }

                if (!isValid) {
                    firstInvalid?.focus();
                    return;
                }

                const currentTheme = document.documentElement.getAttribute("data-theme") || DEFAULT_DEMO_USER.element;
                const newUser = {
                    ...DEFAULT_DEMO_USER,
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    phone: "",
                    birthdateConfirmed: false,
                    profileCompleted: false,
                    birthHourKnown: true,
                    birthHourPrecision: "exact",
                    element: currentTheme,
                    password: pwInput.value.trim(),
                };

                saveCurrentUser(newUser, { syncDb: true });
                const submitBtn = signupForm.querySelector('button[type="submit"]');
                if (submitBtn) submitBtn.disabled = true;

                showBannerAlert(
                    "signup-alert",
                    "Tạo tài khoản thành công! Vui lòng cập nhật ngày giờ sinh trong Hồ sơ để luận giải chính xác...",
                    "success",
                );
                setTimeout(() => {
                    window.location.href = "./profile.html#info";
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
    window.addEventListener("storage", (e) => {
        if (e.key === USER_STORAGE_KEY) {
            syncHeaderAuthUI();
            syncActiveSessionBar();
        }
    });
})();
