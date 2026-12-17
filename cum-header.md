# header.html và \_header.scss

## header.html

```html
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
                title="Mở hộp thoại quy đổi ngày Âm Dương"
            >
                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="header__widget-icon icon" />
                <span class="header__widget-label">Đổi Âm/Dương</span>
            </button>
        </div>
    </div>

    <div class="header__right">
        <div
            class="header__datetime-wrapper"
            id="header-datetime-pill"
            role="group"
            aria-label="Thời gian và thời tiết hiện tại"
        >
            <div class="header__date-group">
                <img src="./assets/icons/calendar.svg" alt="" aria-hidden="true" class="header__date-icon icon" />
                <time datetime="2026-11-08" class="header__date-text" id="current-date">08/11/2026</time>
            </div>
            <div class="header__time-group">
                <img src="./assets/icons/clock.svg" alt="" aria-hidden="true" class="header__time-icon icon" />
                <time datetime="14:00:00" class="header__time-text" id="current-time">14:00:00</time>
            </div>

            <!-- Thời tiết & Cảnh báo UV / AQI / Mưa (Open-Meteo) -->
            <div class="header__weather-group" id="header-weather-root" data-severity="ok">
                <details class="header__weather-details js-header-dropdown" id="header-weather-dropdown">
                    <summary
                        class="header__weather-summary"
                        id="header-weather-trigger"
                        aria-label="Xem dự báo thời tiết, tia UV và chất lượng không khí"
                        aria-expanded="false"
                        aria-controls="header-weather-popover"
                        title="Dự báo thời tiết, UV &amp; AQI hôm nay"
                    >
                        <span class="header__weather-icon-wrap">
                            <img
                                src="./assets/icons/weather/wx-partly-cloudy.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__weather-icon"
                                id="header-weather-icon"
                            />
                            <span class="header__weather-dot" id="header-weather-dot" aria-hidden="true" hidden></span>
                        </span>
                        <span class="header__weather-temp" id="header-weather-temp">--°</span>
                    </summary>

                    <div
                        class="header__weather-popover"
                        id="header-weather-popover"
                        role="region"
                        aria-label="Chi tiết thời tiết, tia UV và chất lượng không khí"
                    >
                        <header class="header__weather-head">
                            <div class="header__weather-place">
                                <strong class="header__weather-city" id="header-weather-city">TP. Hồ Chí Minh</strong>
                                <span class="header__weather-desc" id="header-weather-desc">
                                    Đang cập nhật thời tiết...
                                </span>
                            </div>
                            <button
                                type="button"
                                class="header__weather-gps-btn"
                                id="header-weather-gps-btn"
                                title="Định vị thời tiết tại vị trí hiện tại"
                            >
                                <span>Vị trí tôi</span>
                            </button>
                        </header>

                        <div class="header__weather-hero">
                            <div class="header__weather-hero-main">
                                <img
                                    src="./assets/icons/weather/wx-partly-cloudy.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="header__weather-hero-icon"
                                    id="header-weather-hero-icon"
                                />
                                <div>
                                    <strong class="header__weather-hero-temp" id="header-weather-hero-temp">
                                        --°C
                                    </strong>
                                    <span class="header__weather-feels" id="header-weather-feels">
                                        Cảm nhận: --°C
                                    </span>
                                </div>
                            </div>
                            <span class="header__weather-status-pill" id="header-weather-status-pill">Đang tải</span>
                        </div>

                        <div class="header__weather-metrics">
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img
                                        src="./assets/icons/weather/wx-metric-rain.svg"
                                        data-fallback="term-rain.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="header__weather-metric-icon"
                                    />
                                    <span>Khả năng mưa</span>
                                </span>
                                <strong id="header-weather-rain">--%</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img
                                        src="./assets/icons/weather/wx-metric-uv.svg"
                                        data-fallback="term-summer-sun.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="header__weather-metric-icon"
                                    />
                                    <span>Chỉ số UV</span>
                                </span>
                                <strong id="header-weather-uv">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img
                                        src="./assets/icons/weather/wx-metric-aqi.svg"
                                        data-fallback="term-autumn-cool.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="header__weather-metric-icon"
                                    />
                                    <span>AQI / PM2.5</span>
                                </span>
                                <strong id="header-weather-aqi">--</strong>
                            </div>
                            <div class="header__weather-metric">
                                <span class="header__weather-metric-head">
                                    <img
                                        src="./assets/icons/weather/wx-metric-wind.svg"
                                        data-fallback="term-autumn-wind.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="header__weather-metric-icon"
                                    />
                                    <span>Độ ẩm / Gió</span>
                                </span>
                                <strong id="header-weather-wind">--</strong>
                            </div>
                        </div>

                        <p class="header__weather-advice" id="header-weather-advice">
                            Đang lấy dữ liệu khí tượng và chất lượng không khí...
                        </p>

                        <div class="header__weather-picker">
                            <div class="header__weather-search">
                                <img
                                    src="./assets/icons/search.svg"
                                    alt=""
                                    aria-hidden="true"
                                    class="header__weather-search-icon"
                                />
                                <label for="header-weather-search-input" class="clock-page__sr-only">
                                    Tìm kiếm thành phố trên toàn thế giới
                                </label>
                                <input
                                    type="search"
                                    id="header-weather-search-input"
                                    class="header__weather-search-input"
                                    placeholder="Tìm thành phố bất kỳ (VD: Huế, Tokyo, Paris)..."
                                    autocomplete="off"
                                    spellcheck="false"
                                />
                                <ul
                                    class="header__weather-search-results"
                                    id="header-weather-search-results"
                                    role="listbox"
                                    aria-label="Gợi ý thành phố"
                                    hidden
                                ></ul>
                            </div>

                            <div
                                class="segmented-control segmented-control--sm segmented-control--pill header__weather-region-tabs"
                                id="header-weather-region-tabs"
                                role="tablist"
                                aria-label="Chọn khu vực thành phố"
                                style="--seg-count: 2; --seg-index: 0"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    class="segmented-control__item is-active"
                                    data-wx-region="vn"
                                    aria-selected="true"
                                >
                                    <span>Việt Nam</span>
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    class="segmented-control__item"
                                    data-wx-region="intl"
                                    aria-selected="false"
                                >
                                    <span>Quốc tế</span>
                                </button>
                            </div>

                            <div
                                class="header__weather-cities"
                                id="header-weather-cities"
                                role="group"
                                aria-label="Chọn nhanh thành phố"
                            ></div>
                        </div>

                        <footer class="header__weather-foot">
                            <span id="header-weather-updated">Nguồn: Open-Meteo (CC BY 4.0)</span>
                            <button
                                type="button"
                                class="header__weather-refresh"
                                id="header-weather-refresh-btn"
                                title="Làm mới dữ liệu thời tiết"
                            >
                                <span>Làm mới</span
                                ><i class="header__weather-ico header__weather-ico--refresh" aria-hidden="true"></i>
                            </button>
                        </footer>
                    </div>
                </details>

                <!-- Tầng 3: Micro-toast cảnh báo chủ động -->
                <div class="header__weather-toast" id="header-weather-toast" role="status" aria-live="polite" hidden>
                    <button type="button" class="header__weather-toast-body" id="header-weather-toast-open">
                        <span class="header__weather-toast-dot" aria-hidden="true"></span>
                        <span class="header__weather-toast-text" id="header-weather-toast-text"></span>
                    </button>
                    <button
                        type="button"
                        class="header__weather-toast-close"
                        id="header-weather-toast-close"
                        aria-label="Đóng thông báo thời tiết"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- 0. Nút Tìm kiếm nhanh (Ctrl + K) -->
        <button
            type="button"
            class="header__search-btn"
            id="header-search-trigger"
            aria-label="Mở tìm kiếm nhanh (Ctrl + K)"
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-controls="quick-search-modal"
            title="Tìm kiếm nhanh ngày, danh nhân, sự kiện, lễ Tết, tiện ích (Ctrl + K)"
        >
            <img src="./assets/icons/search.svg" alt="" aria-hidden="true" class="header__search-icon icon" />
            <kbd class="header__search-kbd" aria-hidden="true">Ctrl K</kbd>
        </button>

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
                        >
                            VN
                        </a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="en"
                            data-lang="en"
                            class="header__lang-link"
                            title="Switch to English"
                        >
                            EN
                        </a>
                    </li>
                    <li class="header__lang-item" role="none">
                        <a
                            href="#!"
                            role="menuitem"
                            lang="ja"
                            data-lang="ja"
                            class="header__lang-link"
                            title="日本語に切り替え"
                        >
                            JP
                        </a>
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
                            class="btn header__theme-btn has-el-icon-hover is-active"
                            title="Giao diện Mệnh Thổ"
                        >
                            <img
                                src="./assets/icons/earth.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon el-icon"
                                data-element="earth"
                                data-element-anim="hover"
                            />
                            <span>Thổ</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="fire"
                            aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover"
                            title="Giao diện Mệnh Hỏa"
                        >
                            <img
                                src="./assets/icons/fire.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon el-icon"
                                data-element="fire"
                                data-element-anim="hover"
                            />
                            <span>Hỏa</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="metal"
                            aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover"
                            title="Giao diện Mệnh Kim"
                        >
                            <img
                                src="./assets/icons/metal.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon el-icon"
                                data-element="metal"
                                data-element-anim="hover"
                            />
                            <span>Kim</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="water"
                            aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover"
                            title="Giao diện Mệnh Thủy"
                        >
                            <img
                                src="./assets/icons/water.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon el-icon"
                                data-element="water"
                                data-element-anim="hover"
                            />
                            <span>Thủy</span>
                        </button>
                    </li>
                    <li class="header__theme-item">
                        <button
                            type="button"
                            data-theme="wood"
                            aria-pressed="false"
                            class="btn header__theme-btn has-el-icon-hover"
                            title="Giao diện Mệnh Mộc"
                        >
                            <img
                                src="./assets/icons/wood.svg"
                                alt=""
                                aria-hidden="true"
                                class="header__theme-icon el-icon"
                                data-element="wood"
                                data-element-anim="hover"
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
                    aria-expanded="false"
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
                                Đã ghi nhớ <i class="ui-ico ui-ico--check" aria-hidden="true"></i>
                            </button>
                        </div>

                        <a href="./profile.html" class="header__notif-profile-link">
                            <span>Xem đầy đủ trên Hồ sơ</span>
                            <span aria-hidden="true"
                                ><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i
                            ></span>
                        </a>
                    </footer>
                </div>
            </details>
        </div>

        <!-- 4. KHU VỰC TÀI KHOẢN -->
        <div class="header__auth" id="header-auth-root" data-auth-state="guest">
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
                        <strong class="header__profile-name" id="header-profile-name" itemprop="name">
                            Thành viên
                        </strong>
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
                                <span>Đổi Ngày Âm <i class="ui-ico ui-ico--swap" aria-hidden="true"></i> Dương</span>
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

<!-- ==================== MODAL BENTO ĐỔI NGÀY ÂM - DƯƠNG ==================== -->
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
                <h2 class="converter-modal__title" id="converter-modal-title">
                    Đổi Ngày Âm <i class="ui-ico ui-ico--swap" aria-hidden="true"></i> Dương
                </h2>
            </div>

            <div
                class="segmented-control converter-modal__tabs"
                id="converter-mode-tabs"
                role="tablist"
                aria-label="Chọn chiều quy đổi lịch"
                style="--seg-count: 2; --seg-index: 0"
            >
                <button
                    type="button"
                    role="tab"
                    aria-selected="true"
                    class="segmented-control__item converter-modal__tab is-active"
                    data-convert-mode="solar2lunar"
                    id="tab-solar2lunar"
                >
                    <span>Dương lịch</span>
                    <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                    <span>Âm lịch</span>
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected="false"
                    class="segmented-control__item converter-modal__tab"
                    data-convert-mode="lunar2solar"
                    id="tab-lunar2solar"
                >
                    <span>Âm lịch</span>
                    <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i>
                    <span>Dương lịch</span>
                </button>
            </div>

            <button
                type="button"
                class="converter-modal__close-btn"
                id="converter-modal-close"
                aria-label="Đóng hộp thoại đổi ngày"
                title="Đóng (Esc)"
            >
                <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
            </button>
        </header>

        <div class="converter-modal__control-bar">
            <div class="converter-modal__pickers">
                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-day-label">Ngày Dương</span>
                    <details class="bento-picker converter-modal__picker js-cal-dropdown" id="conv-day-dropdown">
                        <summary
                            class="bento-picker__summary converter-modal__summary"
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
                                <span class="bento-picker__summary-text" id="conv-day-text">Ngày 07</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="bento-picker__arrow icon"
                            />
                        </summary>
                        <div class="bento-picker__popover bento-picker__popover--days">
                            <div class="bento-picker__head" id="conv-day-pop-head">Chọn ngày trong tháng</div>
                            <ul
                                class="bento-picker__grid bento-picker__grid--days"
                                id="conv-day-list"
                                role="listbox"
                                aria-label="Danh sách ngày"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-month-label">Tháng Dương</span>
                    <details class="bento-picker converter-modal__picker js-cal-dropdown" id="conv-month-dropdown">
                        <summary
                            class="bento-picker__summary converter-modal__summary"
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
                                <span class="bento-picker__summary-text" id="conv-month-text">Tháng 11</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="bento-picker__arrow icon"
                            />
                        </summary>
                        <div class="bento-picker__popover bento-picker__popover--months">
                            <div class="bento-picker__head" id="conv-month-pop-head">
                                Chọn tháng Dương lịch (1 – 12)
                            </div>
                            <ul
                                class="bento-picker__grid bento-picker__grid--months"
                                id="conv-month-list"
                                role="listbox"
                                aria-label="Danh sách tháng"
                            ></ul>
                        </div>
                    </details>
                </div>

                <div class="converter-modal__field">
                    <span class="converter-modal__label" id="conv-year-label">Năm tra cứu</span>
                    <details class="bento-picker converter-modal__picker js-cal-dropdown" id="conv-year-dropdown">
                        <summary
                            class="bento-picker__summary converter-modal__summary"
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
                                <span class="bento-picker__summary-text" id="conv-year-text">Năm 2026</span>
                            </span>
                            <img
                                src="./assets/icons/arrow-down.svg"
                                alt=""
                                aria-hidden="true"
                                class="bento-picker__arrow icon"
                            />
                        </summary>
                        <div
                            class="bento-picker__popover bento-picker__popover--years bento-picker__popover--align-right"
                        >
                            <div class="bento-picker__search-wrap">
                                <input
                                    type="search"
                                    id="conv-year-search"
                                    class="bento-picker__search"
                                    data-picker-search
                                    placeholder="Gõ năm hoặc Can Chi (vd: 1987, Bính Ngọ)..."
                                    aria-label="Tìm nhanh năm theo số hoặc Can Chi"
                                    autocomplete="off"
                                    spellcheck="false"
                                />
                            </div>
                            <div class="bento-picker__nav" id="conv-year-nav">
                                <button
                                    type="button"
                                    class="bento-picker__step"
                                    id="conv-year-prev-range"
                                    aria-label="Lùi 12 năm"
                                    title="Lùi 12 năm"
                                >
                                    &#10094;
                                </button>
                                <span class="bento-picker__range" id="conv-year-range-label">2020 – 2031</span>
                                <button
                                    type="button"
                                    class="bento-picker__step"
                                    id="conv-year-next-range"
                                    aria-label="Tiến 12 năm"
                                    title="Tiến 12 năm"
                                >
                                    &#10095;
                                </button>
                            </div>
                            <ul
                                class="bento-picker__grid bento-picker__grid--years"
                                id="conv-year-list"
                                role="listbox"
                                aria-label="Danh sách năm"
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
                        <span class="converter-modal__leap-text" id="conv-leap-status-text">
                            Tự động (Tháng thường)
                        </span>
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
                    <span class="converter-modal__date-sub" id="conv-res-solar-full">
                        Tháng Mười Một (November) • Năm 2026
                    </span>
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
                    title="Đảo chiều quy đổi Âm Dương"
                    aria-label="Đảo chiều quy đổi Âm Dương"
                >
                    <i class="ui-ico ui-ico--swap" aria-hidden="true"></i>
                </button>

                <article class="converter-modal__date-card converter-modal__date-card--lunar">
                    <div class="converter-modal__date-top">
                        <span class="converter-modal__date-tag" id="conv-res-lunar-tag">Âm lịch • Tháng Đủ</span>
                        <span
                            class="converter-modal__date-badge converter-modal__date-badge--primary"
                            id="conv-res-year-canchi"
                        >
                            Năm Bính Ngọ
                        </span>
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
                <span aria-hidden="true"><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i></span>
            </button>
        </footer>
    </div>
</div>

<!-- ==================== MODAL TÌM KIẾM NHANH (CTRL + K) ==================== -->
<div
    class="quick-search"
    id="quick-search-modal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="quick-search-label"
    hidden
>
    <div class="quick-search__backdrop" id="quick-search-backdrop" aria-hidden="true"></div>

    <div class="quick-search__dialog" role="document">
        <div class="quick-search__bar">
            <label for="quick-search-input" id="quick-search-label" class="clock-page__sr-only">
                Tìm kiếm nhanh ngày, năm, danh nhân, sự kiện lịch sử, tiết khí, lễ Tết và tiện ích
            </label>
            <img src="./assets/icons/search.svg" alt="" aria-hidden="true" class="quick-search__bar-icon" />
            <input
                type="search"
                id="quick-search-input"
                class="quick-search__input"
                placeholder="Gõ ngày (16/12), danh nhân, sự kiện, lễ Tết, Kinh Dịch, Tarot, Thần Số Học..."
                autocomplete="off"
                spellcheck="false"
            />
            <button
                type="button"
                class="quick-search__close"
                id="quick-search-close"
                aria-label="Đóng hộp tìm kiếm nhanh"
                title="Đóng (Esc)"
            >
                Esc
            </button>
        </div>

        <div class="quick-search__body">
            <ul
                class="quick-search__list"
                id="quick-search-results"
                role="listbox"
                aria-label="Kết quả tìm kiếm nhanh"
            ></ul>
        </div>

        <footer class="quick-search__foot">
            <span class="quick-search__hint"><kbd>&#8593;</kbd><kbd>&#8595;</kbd> Di chuyển</span>
            <span class="quick-search__hint"><kbd>Enter</kbd> Mở nhanh</span>
            <span class="quick-search__hint"><kbd>Esc</kbd> Đóng</span>
        </footer>
    </div>
</div>
```

## \_header.scss

```scss
// scss/layout/_header.scss
@use "../abstracts" as abs;

.header {
    @extend %stickyTop;
    top: abs.$header-top-offset;
    margin-top: abs.$header-top-offset;
    margin-bottom: abs.$gap-header-main;
    z-index: 50;
    height: abs.$header-height-pc;
    background-color: transparent;
    border-bottom: none;

    @include abs.screen(md) {
        height: abs.$header-height-mobile;
    }

    &__container {
        @extend %flexBetween;
        position: relative;
        isolation: isolate;
        height: 100%;
        padding-left: 2.4rem;
        padding-right: 2.4rem;
        gap: 2rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 2.4rem;
        box-shadow: 0 0.4rem 1.6rem var(--shadow-color);
        @extend %transHeaderScroll;

        @include abs.screen(xl) {
            padding-left: 2rem;
            padding-right: 2rem;
        }

        @include abs.screen(md) {
            padding-left: 1.6rem;
            padding-right: 1.6rem;
            border-radius: 1.6rem;
            gap: 1.2rem;
        }

        @include abs.screen(sm) {
            padding-left: 1.2rem !important;
            padding-right: 1.2rem !important;
            border-radius: 1.4rem;
            gap: 0.8rem;
        }
    }

    &--scrolled &__container {
        box-shadow: 0 1rem 2.8rem var(--shadow-color);
        border-color: var(--primary-color);
        backdrop-filter: blur(10px);
    }

    &__left,
    &__right {
        @extend %flexItemCenter;
        gap: 1.2rem;

        @include abs.screen(md) {
            gap: 1rem;
        }

        @include abs.screen(sm) {
            gap: 0.6rem;
        }
    }

    &__lang-details,
    &__theme-details,
    &__notif-details,
    &__profile-details {
        position: relative;
    }

    &__lang-summary,
    &__theme-summary {
        @extend %inlineFlexCenter;
        gap: 0.6rem;
        height: 4.2rem;
        padding: 0 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        font-size: 1.4rem;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 0.8rem;
        }
    }

    &__lang-arrow {
        width: 1.6rem;
        height: 1.6rem;
        @extend %transBurgerBar;
    }

    &__lang-details[open] &__lang-arrow {
        transform: rotate(180deg);
    }

    &__lang-list,
    &__theme-list {
        position: absolute;
        top: calc(100% + 1rem);
        right: 0;
        z-index: 60;
        min-width: 14rem;
        padding: 0.6rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;
        box-shadow: 0 1rem 2.5rem var(--shadow-color);
        @extend %animDropdownFadeIn;
    }

    &__lang-link,
    &__theme-btn {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        padding: 0.8rem 1.2rem;
        border-radius: 0.8rem;
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--text-color);
        @extend %transTheme;

        &:hover {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }
    }

    &__lang-link--active,
    &__theme-btn.is-active {
        background-color: var(--bg-surface);
        color: var(--primary-color);
        font-weight: 700;
    }

    // Popover nổi dùng chung cho Chuông thông báo & Profile Dropdown
    &__notif-popover,
    &__profile-popover {
        @extend %bentoCardElevated;
        @extend %flexColumn;
        @extend %animDropdownFadeIn;
        position: absolute;
        top: calc(100% + 1rem);
        right: 0;
        max-width: calc(100vw - 2.4rem);
        border-radius: 2rem;
        box-shadow: 0 1.6rem 3.8rem var(--shadow-color);
    }

    // ==========================================================================
    // CHUÔNG THÔNG BÁO THỜI VẬN & NHẮC TRƯỚC (T-1 / T-0)
    // ==========================================================================
    &__notif-group {
        position: relative;
        @extend %flexItemCenter;
    }

    &__notif-summary {
        position: relative;
        @extend %inlineFlexCenter;
        width: 4.2rem;
        height: 4.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: 1.2rem;
        color: var(--text-color);
        cursor: pointer;
        user-select: none;
        @extend %transInteractive;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        @include abs.screen(sm) {
            width: 3.8rem;
            height: 3.8rem;
        }
    }

    &__notif-details[open] &__notif-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        color: var(--primary-color);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__notif-group[data-has-unread="true"] &__notif-summary {
        border-color: var(--primary-color);
        background-color: var(--primary-soft-bg, var(--bg-surface));
        color: var(--primary-color);
    }

    &__notif-icon {
        width: 2rem;
        height: 2rem;
        @extend %flexItemFixed;
    }

    &__notif-badge {
        position: absolute;
        top: -0.45rem;
        right: -0.45rem;
        @extend %inlineFlexCenter;
        min-width: 1.9rem;
        height: 1.9rem;
        padding: 0 0.45rem;
        border-radius: 99.9rem;
        background-color: var(--color-danger);
        border: 2px solid var(--body-bg);
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
        line-height: 1;
        font-variant-numeric: tabular-nums;
    }

    &__notif-popover {
        z-index: 75;
        width: 36rem;
        padding: 1.4rem;
        gap: 1.2rem;

        @include abs.screen(sm) {
            position: fixed;
            top: calc(#{abs.$header-top-offset} + #{abs.$header-height-mobile} + 1rem);
            left: 1.2rem;
            right: 1.2rem;
            width: auto;
            max-width: none;
        }
    }

    &__notif-head {
        @extend %flexBetween;
        gap: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }

    &__notif-title-wrap {
        @extend %flexColumn;
        gap: 0.2rem;
        min-width: 0;
    }

    &__notif-title {
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    &__notif-sub {
        font-size: 1.2rem;
        color: var(--text-muted);
    }

    &__notif-settings {
        @extend %pillBadge;
        @extend %flexItemFixed;
        padding: 0.4rem 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-weight: 700;
        color: var(--primary-color);

        &:hover {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__notif-list {
        @extend %flexColumn;
        gap: 0.85rem;
        max-height: 32rem;
        overflow-y: auto;
        padding-right: 0.2rem;
    }

    &__notif-item {
        @extend %bentoSubCard;
        @extend %flexColumn;
        gap: 0.4rem;
        padding: 1.1rem 1.25rem;
        border-radius: 1.4rem;

        &[data-scope="tomorrow"] {
            border-color: var(--primary-color);
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }

        &.is-read {
            opacity: 0.7;
        }
    }

    &__notif-item-top {
        @extend %flexBetween;
        gap: 0.8rem;
    }

    &__notif-tag {
        @extend %pillBadge;
        padding: 0.2rem 0.75rem;
        background-color: var(--body-bg);
        border: 1px solid var(--border-color);
        font-size: 1.05rem;
        color: var(--primary-color);

        &--tomorrow {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;
        }
    }

    &__notif-item-title {
        font-size: 1.35rem;
        font-weight: 800;
        line-height: 1.35;
        color: var(--text-color);
    }

    &__notif-item-desc {
        font-size: 1.25rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__notif-empty {
        padding: 1.8rem 1.2rem;
        text-align: center;
        border-radius: 1.4rem;
        background-color: var(--bg-surface);
        border: 1px dashed var(--border-color);
        font-size: 1.3rem;
        line-height: 1.5;
        color: var(--text-muted);
    }

    &__notif-foot {
        @extend %flexColumn;
        gap: 0.9rem;
        padding-top: 1rem;
        border-top: 1px dashed var(--border-color);
    }

    &__notif-actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }

    &__notif-action-btn {
        height: 3.6rem;
        padding: 0 1rem;
        border-radius: 1rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
        }

        &--primary {
            background-color: var(--primary-color);
            border-color: var(--primary-color);
            color: #ffffff;

            &:hover {
                background-color: var(--primary-hover);
                color: #ffffff;
            }
        }
    }

    &__notif-profile-link {
        @extend %flexCenter;
        gap: 0.6rem;
        height: 3.8rem;
        border-radius: 1.1rem;
        background-color: var(--bg-surface);
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        @extend %transTheme;

        &:hover {
            background-color: var(--primary-soft-bg, var(--bg-surface));
        }
    }

    // ==========================================================================
    // HEADER AUTH & TOGGLE PROFILE DROPDOWN
    // ==========================================================================
    &__auth {
        @extend %flexItemCenter;
    }

    &__auth-guest {
        @extend %flexItemCenter;
        gap: 0.8rem;
    }

    &__auth-register {
        height: 4.2rem;
        padding: 0 1.6rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-color);

        &:hover {
            border-color: var(--primary-color);
            color: var(--primary-color);
            transform: translateY(-1px);
        }

        // Trên trang bình thường ẩn nút Đăng ký dưới 1200px cho gọn; riêng sign-in.html hiện lại ở rule dưới
        @include abs.screen(xl) {
            display: none;
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0 1.2rem;
            font-size: 1.3rem;
        }
    }

    &__profile-summary {
        @extend %inlineFlexCenter;
        gap: 0.9rem;
        height: 4.4rem;
        padding: 0.4rem 1.2rem 0.4rem 0.5rem;
        background-color: var(--bg-surface);
        border: 1.5px solid var(--border-color);
        border-radius: 99.9rem;
        cursor: pointer;
        user-select: none;
        @extend %transTheme;

        &:hover {
            border-color: var(--primary-color);
            background-color: var(--body-bg);
        }

        @include abs.screen(sm) {
            height: 3.8rem;
            padding: 0.3rem 0.8rem 0.3rem 0.35rem;
            gap: 0.5rem;
        }
    }

    &__profile-details[open] &__profile-summary {
        border-color: var(--primary-color);
        background-color: var(--body-bg);
        box-shadow: 0 0 0 3px var(--primary-soft-bg);
    }

    &__profile-avatar {
        @extend %inlineFlexCenter;
        @extend %flexItemFixed;
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: #ffffff;
        font-size: 1.3rem;
        font-weight: 800;

        @include abs.screen(sm) {
            width: 3rem;
            height: 3rem;
            font-size: 1.15rem;
        }
    }

    &__profile-meta {
        @extend %flexColumn;
        align-items: flex-start;
        max-width: 12.5rem;
        line-height: 1.2;
    }

    &__profile-name {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-color);
        max-width: 100%;
        @extend %textEllipsis;
    }

    &__profile-element {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--primary-color);
    }

    &__profile-arrow {
        width: 1.5rem;
        height: 1.5rem;
        @extend %flexItemFixed;
        @extend %transBurgerBar;
    }

    &__profile-details[open] &__profile-arrow {
        transform: rotate(180deg);
    }

    &__profile-popover {
        z-index: 70;
        width: 29rem;
        padding: 1.2rem;
        gap: 1rem;
    }

    &__profile-card {
        @extend %flexItemCenter;
        gap: 1.2rem;
        padding: 1.2rem;
        background-color: var(--primary-soft-bg, var(--bg-surface));
        border: 1px solid var(--border-color);
        border-radius: 1.4rem;

        &-avatar {
            @extend %inlineFlexCenter;
            @extend %flexItemFixed;
            width: 4.4rem;
            height: 4.4rem;
            border-radius: 1.3rem;
            background-color: var(--primary-color);
            color: #ffffff;
            font-size: 1.6rem;
            font-weight: 800;
        }

        &-info {
            @extend %flexColumn;
            gap: 0.2rem;
            min-width: 0;
        }

        &-name {
            font-size: 1.45rem;
            font-weight: 800;
            color: var(--text-color);
            @extend %textEllipsis;
        }

        &-email {
            font-size: 1.2rem;
            color: var(--text-muted);
            @extend %textEllipsis;
        }

        &-badge {
            @extend %pillBadge;
            width: fit-content;
            margin-top: 0.25rem;
            padding: 0.2rem 0.8rem;
            background-color: var(--body-bg);
            border: 1px solid var(--primary-color);
            font-size: 1.1rem;
            color: var(--primary-color);
        }
    }

    &__profile-menu {
        @extend %flexColumn;
        gap: 0.35rem;
    }

    &__profile-link {
        @extend %flexYCenterLeft;
        gap: 1rem;
        width: 100%;
        padding: 0.9rem 1.2rem;
        border-radius: 1.1rem;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-color);
        @extend %transTheme;

        .icon,
        svg {
            width: 1.8rem;
            height: 1.8rem;
            @extend %flexItemFixed;
        }

        &:hover,
        &:focus-visible {
            background-color: var(--bg-surface);
            color: var(--primary-color);
        }
    }

    &__profile-foot {
        padding-top: 0.8rem;
        border-top: 1px dashed var(--border-color);
    }

    &__profile-logout {
        @extend %flexCenter;
        gap: 0.8rem;
        width: 100%;
        height: 4rem;
        border-radius: 1.2rem;
        background-color: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        font-size: 1.35rem;
        font-weight: 800;
        color: var(--color-danger);
        @extend %transInteractive;

        &:hover,
        &:focus-visible {
            background-color: var(--color-danger);
            border-color: var(--color-danger);
            color: #ffffff;
        }
    }

    &__burger {
        display: none;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        width: 4.4rem;
        height: 4.4rem;
        border-radius: 1.2rem;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        @extend %transTheme;

        @include abs.screen(md) {
            display: inline-flex;
        }

        &-bar {
            width: 2rem;
            height: 0.2rem;
            background-color: var(--text-color);
            border-radius: 0.2rem;
            @extend %transBurgerBar;
        }

        &.is-active &-bar:nth-child(1) {
            transform: translateY(0.7rem) rotate(45deg);
        }
        &.is-active &-bar:nth-child(2) {
            opacity: 0;
        }
        &.is-active &-bar:nth-child(3) {
            transform: translateY(-0.7rem) rotate(-45deg);
        }
    }
}

// Chống nhấp nháy FOUC trước khi JS gắn thuộc tính hidden:
body[data-page="signin"] {
    .header__auth-btn[data-auth-link="signin"] {
        display: none;
    }

    .header__auth-register[data-auth-link="signup"] {
        display: inline-flex;
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: #ffffff;

        &:hover {
            background-color: var(--primary-hover);
            border-color: var(--primary-hover);
            color: #ffffff;
        }
    }
}

body[data-page="signup"] {
    .header__auth-register[data-auth-link="signup"] {
        display: none;
    }
}

// ==========================================================================
// ĐỒNG BỘ MÀU SẮC & MICRO-ANIMATION ICON HEADER
// ==========================================================================
.header {
    // Nút Đổi Âm/Dương: icon sparkle đồng bộ màu bản mệnh & lấp lánh khi hover
    &__widget-icon {
        filter: var(--zodiac-filter);
        transition:
            transform 0.25s ease,
            filter 0.25s ease;
    }

    &__widget-btn:hover &__widget-icon,
    &__widget-btn:focus-visible &__widget-icon {
        animation: detailIconTwinkle 0.85s ease-in-out;
    }

    // Các nút tiện ích trung tính: giữ màu chữ thường, chỉ lên màu bản mệnh khi hover / mở dropdown
    &__lang-summary:hover &__lang-icon,
    &__lang-details[open] &__lang-icon,
    &__theme-summary:hover &__theme-icon,
    &__theme-details[open] &__theme-icon {
        filter: var(--zodiac-filter);
    }

    // Chuông thông báo rung nhẹ đồng bộ khi rê chuột
    &__notif-summary:hover &__notif-icon,
    &__notif-summary:focus-visible &__notif-icon {
        @extend %animFestivalBell;
    }
}

#header-weather-refresh-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    transition:
        opacity 0.2s ease,
        color 0.2s ease;

    &.is-loading {
        opacity: 0.75;
        cursor: wait;
    }

    &.is-done {
        color: #16a34a;
    }

    &.is-error {
        opacity: 0.85;
    }
}

.header__weather-ico {
    display: inline-block;
    flex-shrink: 0;
    width: 1.4rem;
    height: 1.4rem;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;

    &--refresh {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 12a9 9 0 1 1-2.64-6.36'/%3E%3Cpolyline points='21 3 21 9 15 9'/%3E%3C/svg%3E");
    }

    &--check {
        mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
        -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'/%3E%3C/svg%3E");
    }

    &.is-spinning {
        animation: header-wx-spin 0.75s linear infinite;
    }
}

@keyframes header-wx-spin {
    to {
        transform: rotate(360deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .header__weather-ico.is-spinning {
        animation: none;
    }
}
```
