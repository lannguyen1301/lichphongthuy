```html
<!-- templates/header.html -->
<div class="header__container container">
    <div class="header__left">
        <div class="header__logo logo">
            <a
                href="./index.html"
                class="header__logo-link"
                aria-label="Lịch Phong Thủy - Trang chủ"
                title="Về trang chủ Lịch Phong Thủy"
            >
                <img src="./assets/icons/logo.svg" alt="Lịch Phong Thủy - Trang chủ" class="header__logo-img" />
            </a>
        </div>

        <div class="header__widget">
            <button
                type="button"
                class="header__widget-btn"
                id="widget-trigger-btn"
                aria-label="Mở tiện ích đổi ngày Âm Dương nhanh"
                aria-haspopup="dialog"
                aria-expanded="false"
                aria-controls="converter-modal"
                title="Mở hộp thoại quy đổi ngày Âm ⇄ Dương"
            >
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="header__widget-icon icon" />
                <span class="header__widget-label">Đổi Âm/Dương</span>
            </button>
        </div>
    </div>

    <div class="header__right">
        <div class="header__datetime-wrapper d-lg-none" role="group" aria-label="Thời gian hiện tại">
            <div class="header__date-group">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="header__date-icon icon" />
                <time datetime="2026-11-08" class="header__date-text" id="current-date">08/11/2026</time>
            </div>
            <div class="header__time-group">
                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="header__time-icon icon" />
                <time datetime="14:00:00" class="header__time-text" id="current-time">14:00:00</time>
            </div>
        </div>

        <!-- 1. Dropdown Ngôn ngữ -->
        <div class="header__lang-group">
            <details class="header__lang-details js-header-dropdown" id="header-lang-dropdown">
                <summary
                    class="header__lang-summary"
                    aria-label="Chọn ngôn ngữ, hiện tại là Tiếng Việt"
                    aria-expanded="false"
                    aria-controls="header-lang-list"
                    title="Chuyển đổi ngôn ngữ hiển thị"
                >
                    <img src="./assets/icons/global.svg" alt="" aria-hidden="true" class="header__lang-icon icon" />
                    <span class="header__lang-current" id="header-lang-current">VN</span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="header__lang-arrow icon"
                    />
                </summary>
                <ul class="header__lang-list" id="header-lang-list" role="menu">
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="vi"
                            data-lang="vi"
                            aria-current="true"
                            class="header__lang-link header__lang-link--active"
                            title="Hiển thị Tiếng Việt"
                            >VN</a
                        >
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="en"
                            data-lang="en"
                            class="header__lang-link"
                            title="Switch to English"
                            >EN</a
                        >
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="ja"
                            data-lang="ja"
                            class="header__lang-link"
                            title="日本語に切り替え"
                            >JP</a
                        >
                    </li>
                </ul>
            </details>
        </div>

        <!-- 2. Dropdown Theme Ngũ Hành -->
        <div class="header__theme-group">
            <details class="header__theme-details js-header-dropdown" id="header-theme-dropdown">
                <summary
                    class="header__theme-summary"
                    aria-label="Chọn giao diện Ngũ hành"
                    aria-expanded="false"
                    aria-controls="header-theme-list"
                    title="Đổi giao diện theo 5 bản mệnh Ngũ Hành"
                >
                    <img src="./assets/icons/theme.svg" alt="" aria-hidden="true" class="header__theme-icon icon" />
                </summary>
                <ul class="header__theme-list" id="header-theme-list">
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="earth"
                            aria-pressed="true"
                            class="btn header__theme-btn is-active"
                            title="Giao diện Mệnh Thổ"
                        >
                            <img
                                src="./assets/icons/earth.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Thổ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="fire"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Hỏa"
                        >
                            <img
                                src="./assets/icons/fire.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Hoả</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="metal"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Kim"
                        >
                            <img
                                src="./assets/icons/metal.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Kim</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="water"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Thủy"
                        >
                            <img
                                src="./assets/icons/water.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Thuỷ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="wood"
                            aria-pressed="false"
                            class="btn header__theme-btn"
                            title="Giao diện Mệnh Mộc"
                        >
                            <img
                                src="./assets/icons/wood.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon icon"
                            />
                            <span>Mộc</span>
                        </button>
                    </li>
                </ul>
            </details>
        </div>

        <!-- 3. Chuông Thông Báo Thời Vận, Ăn Chay & Nhắc Trước (T-1 / T-0) -->
        <div class="header__notif-group" id="header-notif-root" data-has-unread="false">
            <details class="header__notif-details js-header-dropdown" id="header-notif-dropdown">
                <summary
                    class="header__notif-summary"
                    id="header-notif-trigger"
                    aria-label="Thông báo thời vận và lịch ăn chay"
                    aria-controls="header-notif-popover"
                    title="Nhắc nhở Bản mệnh, Giờ tốt xấu &amp; Lịch ăn chay"
                >
                    <svg
                        class="header__notif-icon"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span class="header__notif-badge" id="header-notif-badge" hidden>0</span>
                </summary>

                <div
                    class="header__notif-popover"
                    id="header-notif-popover"
                    role="region"
                    aria-label="Danh sách nhắc nhở bản mệnh và ăn chay"
                >
                    <header class="header__notif-head">
                        <div class="header__notif-title-wrap">
                            <strong class="header__notif-title">Trợ lý Bản mệnh</strong>
                            <span class="header__notif-sub" id="header-notif-summary-text">
                                Hôm nay &amp; Nhắc trước ngày mai
                            </span>
                        </div>
                        <a
                            href="./profile.html#vegan"
                            class="header__notif-settings"
                            title="Tùy chỉnh lịch ăn chay và mốc giờ nhắc"
                        >
                            Cài đặt
                        </a>
                    </header>

                    <ul class="header__notif-list" id="header-notif-list" aria-live="polite">
                        <li class="header__notif-empty">Đang đồng bộ thời vận &amp; lịch ăn chay...</li>
                    </ul>

                    <footer class="header__notif-foot" id="header-notif-foot">
                        <div class="header__notif-actions">
                            <button
                                type="button"
                                class="header__notif-action-btn"
                                data-notif-action="snooze-30"
                                title="Hoãn thông báo 30 phút"
                            >
                                Hoãn 30p
                            </button>
                            <button
                                type="button"
                                class="header__notif-action-btn header__notif-action-btn--primary"
                                data-notif-action="mark-done"
                                title="Đánh dấu đã ghi nhớ hôm nay"
                            >
                                Đã ghi nhớ &#10003;
                            </button>
                        </div>

                        <a href="./profile.html" class="header__notif-profile-link">
                            <span>Xem đầy đủ trên Hồ sơ</span>
                            <span aria-hidden="true">&#8594;</span>
                        </a>
                    </footer>
                </div>
            </details>
        </div>

        <!-- 4. KHU VỰC TÀI KHOẢN (HƯỚNG 1: TỰ ĐỘNG ẨN NÚT TRÙNG LẶP Ở SIGN-IN/SIGN-UP + PROFILE TOGGLE) -->
        <div class="header__auth" id="header-auth-root" data-auth-state="guest">
            <!-- 3A. Trạng thái CHƯA đăng nhập -->
            <div class="header__auth-guest" id="header-auth-guest">
                <a
                    href="./sign-up.html"
                    class="btn header__auth-register"
                    data-auth-link="signup"
                    title="Tạo tài khoản mới miễn phí"
                >
                    Đăng ký
                </a>
                <a
                    href="./sign-in.html"
                    class="btn btn--login header__auth-btn"
                    data-auth-link="signin"
                    title="Đăng nhập vào tài khoản Lịch Phong Thủy"
                >
                    Đăng nhập
                </a>
            </div>

            <!-- 3B. Trạng thái ĐÃ đăng nhập + Toggle Profile Dropdown (ẩn bằng hidden khi ở chế độ khách) -->
            <details
                class="header__profile-details js-header-dropdown"
                id="header-auth-profile"
                itemscope
                itemtype="https://schema.org/Person"
                hidden
            >
                <summary
                    class="header__profile-summary"
                    id="header-profile-trigger"
                    aria-label="Mở menu tài khoản cá nhân"
                    aria-expanded="false"
                    aria-controls="header-profile-popover"
                    title="Tài khoản cá nhân &amp; Cài đặt bản mệnh"
                >
                    <span class="header__profile-avatar" id="header-profile-avatar" aria-hidden="true">TV</span>
                    <span class="header__profile-meta d-md-none">
                        <strong class="header__profile-name" id="header-profile-name" itemprop="name"
                            >Thành viên</strong
                        >
                        <small class="header__profile-element" id="header-profile-element">Hành Thổ</small>
                    </span>
                    <img
                        src="./assets/icons/arrow-down.svg"
                        alt=""
                        aria-hidden="true"
                        class="header__profile-arrow icon"
                    />
                </summary>

                <div
                    class="header__profile-popover"
                    id="header-profile-popover"
                    role="region"
                    aria-label="Bảng điều khiển tài khoản cá nhân"
                >
                    <div class="header__profile-card">
                        <div class="header__profile-card-avatar" id="header-popover-avatar" aria-hidden="true">TV</div>
                        <div class="header__profile-card-info">
                            <strong class="header__profile-card-name" id="header-popover-name">Thành viên</strong>
                            <span class="header__profile-card-email" id="header-popover-email" itemprop="email">
                                thanhvien@lichphongthuy.vn
                            </span>
                            <span class="header__profile-card-badge" id="header-popover-destiny">
                                Bản mệnh: Hành Thổ
                            </span>
                        </div>
                    </div>

                    <ul class="header__profile-menu" role="menu">
                        <li role="none">
                            <a
                                href="./profile.html"
                                role="menuitem"
                                class="header__profile-link"
                                title="Quản lý thông tin tài khoản, người thân và mật khẩu"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                <span>Hồ sơ &amp; Bản mệnh của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <a
                                href="./profile.html#family"
                                role="menuitem"
                                class="header__profile-link"
                                title="Quản lý danh sách ngày sinh người thân"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                <span>Danh sách Người thân</span>
                            </a>
                        </li>
                        <li role="none">
                            <a
                                href="./bazi.html"
                                role="menuitem"
                                class="header__profile-link"
                                id="header-profile-bazi-link"
                                title="Mở nhanh Lá số Bát Tự theo ngày sinh đã lưu"
                            >
                                <img src="./assets/icons/ying-yang-2.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Lá số Bát Tự của tôi</span>
                            </a>
                        </li>
                        <li role="none">
                            <button
                                type="button"
                                role="menuitem"
                                class="header__profile-link"
                                data-auth-action="open-converter"
                                aria-controls="converter-modal"
                                title="Mở nhanh hộp thoại Đổi ngày Âm Dương"
                            >
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                <span>Đổi Ngày Âm &#8644; Dương</span>
                            </button>
                        </li>
                    </ul>

                    <div class="header__profile-foot">
                        <button
                            type="button"
                            class="header__profile-logout"
                            data-auth-action="logout"
                            title="Đăng xuất khỏi phiên làm việc hiện tại"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            <span>Đăng xuất</span>
                        </button>
                    </div>
                </div>
            </details>
        </div>

        <!-- 5. Nút Hamburger Mobile -->
        <button
            type="button"
            class="header__burger"
            id="burger-btn"
            aria-label="Mở danh mục Xem Ngày Tốt"
            aria-expanded="false"
            aria-controls="calendar-sidebar"
            title="Mở menu điều hướng"
        >
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
            <span class="header__burger-bar" aria-hidden="true"></span>
        </button>
    </div>
</div>

<!-- ==================== MODAL BENTO ĐỔI NGÀY ÂM - DƯƠNG (GIỮ NGUYÊN ĐẦY ĐỦ + ĐÃ VÁ A11Y) ==================== -->
<div
    class="converter-modal"
    id="converter-modal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="converter-modal-title"
    hidden
>
    <div class="converter-modal__backdrop" id="converter-modal-backdrop" aria-hidden="true"></div>

    <div class="converter-modal__dialog" role="document">
        <header class="converter-modal__header">
            <div class="converter-modal__title-wrap">
                <span class="converter-modal__badge">
                    <img
                        src="./assets/icons/sparkle.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__badge-icon"
                    />
                    <span>Tiện ích Vạn Niên</span>
                </span>
                <h2 class="converter-modal__title" id="converter-modal-title">Đổi Ngày Âm &#8644; Dương</h2>
            </div>

            <div class="converter-modal__tabs" role="tablist" aria-label="Chọn chiều quy đổi lịch">
                <button
                    type="button"
                    role="tab"
                    aria-selected="true"
                    class="converter-modal__tab is-active"
                    data-convert-mode="solar2lunar"
                    id="tab-solar2lunar"
                >
                    Dương lịch &#8594; Âm lịch
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    class="converter-modal__tab"
                    data-convert-mode="lunar2solar"
                    id="tab-lunar2solar"
                >
                    Âm lịch &#8594; Dương lịch
                </button>
            </div>

            <button
                type="button"
                class="converter-modal__close-btn"
                id="converter-modal-close"
                aria-label="Đóng hộp thoại đổi ngày"
                title="Đóng (Esc)"
            >
                &#10005;
            </button>
        </header>

        <div class="converter-modal__control-bar">
            <div class="converter-modal__pickers">
                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-day-label">Ngày Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-day-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn ngày"
                            aria-expanded="false"
                            aria-controls="conv-day-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/calendar.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-day-text">Ngày 07</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--day">
                            <div class="converter-modal__popover-head">Chọn ngày trong tháng</div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--days"
                                id="conv-day-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-month-label">Tháng Dương</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-month-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn tháng"
                            aria-expanded="false"
                            aria-controls="conv-month-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/calendarCheck.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-month-text">Tháng 11</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--month">
                            <div class="converter-modal__popover-head">Chọn tháng (1 - 12)</div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--months"
                                id="conv-month-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-year-label">Năm tra cứu</span>
                    <details class="converter-modal__dropdown js-cal-dropdown" id="conv-year-dropdown">
                        <summary
                            class="converter-modal__summary"
                            aria-label="Chọn năm"
                            aria-expanded="false"
                            aria-controls="conv-year-list"
                        >
                            <span class="converter-modal__summary-main">
                                <img
                                    src="./assets/icons/clock.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="converter-modal__summary-icon icon"
                                />
                                <span id="conv-year-text">Năm 2026</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="converter-modal__arrow icon"
                            />
                        </summary>
                        <div class="converter-modal__popover converter-modal__popover--year">
                            <div class="converter-modal__year-nav">
                                <button
                                    type="button"
                                    class="converter-modal__year-step"
                                    id="conv-year-prev-range"
                                    aria-label="Lùi 12 năm"
                                    title="Lùi 12 năm"
                                >
                                    &#10094;
                                </button>
                                <span class="converter-modal__year-range-label" id="conv-year-range-label"
                                    >2020 - 2031</span
                                >
                                <button
                                    type="button"
                                    class="converter-modal__year-step"
                                    id="conv-year-next-range"
                                    aria-label="Tiến 12 năm"
                                    title="Tiến 12 năm"
                                >
                                    &#10095;
                                </button>
                            </div>
                            <ul
                                class="converter-modal__grid-options converter-modal__grid-options--years"
                                id="conv-year-list"
                                role="listbox"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field" id="conv-leap-field">
                    <span class="converter-modal__label" id="conv-leap-label">Chế độ tháng Âm</span>
                    <button
                        type="button"
                        class="converter-modal__leap-toggle is-disabled"
                        id="conv-leap-toggle-btn"
                        aria-pressed="false"
                        title="Chỉ dùng khi đổi từ Âm lịch sang Dương lịch"
                    >
                        <input
                            type="checkbox"
                            id="conv-leap-checkbox"
                            class="converter-modal__checkbox"
                            tabindex="-1"
                            aria-hidden="true"
                        />
                        <span class="converter-modal__leap-text" id="conv-leap-status-text"
                            >Tự động (Tháng thường)</span
                        >
                    </button>
                </div>
            </div>
        </div>

        <section class="converter-modal__bento-body" aria-live="polite">
            <div class="converter-modal__hero-compare">
                <article class="converter-modal__date-card converter-modal__date-card--solar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag">Dương lịch</span>
                        <span class="converter-modal__date-badge" id="conv-res-weekday">THỨ BẢY • SATURDAY</span>
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-solar">07/11/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-solar-full"
                        >Tháng Mười Một (November) • Năm 2026</span
                    >
                    <img
                        src="./assets/icons/calendar.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__date-watermark"
                    />
                </article>

                <button
                    type="button"
                    class="converter-modal__swap-btn"
                    id="conv-swap-direction-btn"
                    title="Đảo chiều quy đổi Âm ⇄ Dương"
                    aria-label="Đảo chiều quy đổi Âm Dương"
                >
                    &#8644;
                </button>

                <article class="converter-modal__date-card converter-modal__date-card--lunar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag" id="conv-res-lunar-tag">Âm lịch • Tháng Đủ</span>
                        <span
                            class="converter-modal__date-badge converter-modal__date-badge--primary"
                            id="conv-res-year-canchi"
                            >Năm Bính Ngọ</span
                        >
                    </div>
                    <strong class="converter-modal__date-num" id="conv-res-lunar">29/09/2026</strong>
                    <span class="converter-modal__date-sub" id="conv-res-year-napam">Mệnh năm: Thiên Hà Thủy</span>
                    <img
                        src="./assets/icons/zodiac/horse.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__date-zodiac"
                        id="conv-res-year-zodiac"
                    />
                </article>
            </div>

            <div class="converter-modal__stats-grid">
                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/zodiac/rooster.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-zodiac"
                            id="conv-icon-day-zodiac"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi ngày</span>
                        <strong class="converter-modal__stat-value" id="conv-res-day-canchi">Ất Dậu</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-day-status-sub">Ngày Hoàng Đạo</span>
                    </div>
                    <img
                        src="./assets/icons/zodiac/rooster.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac"
                        id="conv-bg-day-zodiac"
                    />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/zodiac/dog.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-zodiac"
                            id="conv-icon-month-zodiac"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Can chi tháng</span>
                        <strong class="converter-modal__stat-value" id="conv-res-month-canchi">Mậu Tuất</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-month-lunar-sub">Tháng Chín (Đủ)</span>
                    </div>
                    <img
                        src="./assets/icons/zodiac/dog.svg"
                        alt=""
                        aria-hidden="true"
                        class="converter-modal__stat-bg-zodiac"
                        id="conv-bg-month-zodiac"
                    />
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box converter-modal__stat-icon-box--element">
                        <img
                            src="./assets/icons/water.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-element-icon"
                            id="conv-icon-element"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Mệnh ngày (Nạp âm)</span>
                        <strong class="converter-modal__stat-value" id="conv-res-napam">Tuyền Trung Thủy</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-element-sub">Hành Thủy • Linh hoạt</span>
                    </div>
                </article>

                <article class="converter-modal__stat-card">
                    <div class="converter-modal__stat-icon-box">
                        <img
                            src="./assets/icons/sparkle.svg"
                            alt=""
                            aria-hidden="true"
                            class="converter-modal__stat-element-icon"
                        />
                    </div>
                    <div class="converter-modal__stat-content">
                        <span class="converter-modal__stat-label">Tiết khí &amp; Trực</span>
                        <strong class="converter-modal__stat-value" id="conv-res-term">Lập Đông</strong>
                        <span class="converter-modal__stat-sub" id="conv-res-truc">Trực Bế • Hợp tu dưỡng</span>
                    </div>
                </article>
            </div>

            <div class="converter-modal__hours-section">
                <div class="converter-modal__hours-head">
                    <div class="converter-modal__hours-title-group">
                        <span class="converter-modal__fortune-pill" id="conv-res-fortune-pill" data-fortune="good">
                            <span class="converter-modal__fortune-dot" aria-hidden="true"></span>
                            <span id="conv-res-fortune-title">Ngày Hoàng Đạo (Tốt)</span>
                        </span>
                        <h3 class="converter-modal__hours-heading">6 Khung Giờ Hoàng Đạo Trong Ngày</h3>
                    </div>
                    <span class="converter-modal__hours-note">Chọn giờ lành để xuất hành, khai trương, cầu tài</span>
                </div>

                <div class="converter-modal__hours-grid" id="conv-res-hours-grid"></div>
            </div>
        </section>

        <footer class="converter-modal__footer">
            <button type="button" class="btn converter-modal__today-btn" id="conv-btn-today">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="icon" />
                <span>Về Hôm Nay</span>
            </button>

            <button type="button" class="btn converter-modal__jump-btn" id="conv-btn-jump">
                <span>Xem chi tiết ngày này trên Lịch</span>
                <span aria-hidden="true">&#8594;</span>
            </button>
        </footer>
    </div>
</div>
```
