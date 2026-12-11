```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Tiện Ích Vạn Niên: Đồng Hồ, Đổi Ngày, Tiết Khí, Kinh Dịch, Tarot, Thần Số Học &amp; Nhịp Sinh Học</title>
        <meta
            name="description"
            content="Trung tâm 10 tiện ích cổ học và đời sống: Đồng hồ bấm giờ, Đếm ngược, Báo thức, Đổi ngày Âm Dương, 24 Tiết khí, Kinh Dịch, Tarot, Ngày này năm xưa, 12 Cung Hoàng Đạo, Thần số học, Nhịp sinh học và Từ điển Phong thủy."
        />
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body>
        <!-- 1. Header chung của hệ thống -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- 2. Sidebar điều hướng -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <!-- 3. Main Bento Utility Hub: Đủ 10 Chuyên mục Nâng cấp + Bento Dual-Navbar 2 Tầng + Singleton Modal -->
        <main
            id="main"
            class="main util-page"
            data-util-bound="false"
            data-active-cat="clock"
            data-active-sub="stopwatch"
            itemscope
            itemtype="https://schema.org/WebApplication"
        >
            <meta itemprop="applicationCategory" content="LifestyleApplication, UtilitiesApplication" />
            <meta itemprop="operatingSystem" content="All" />

            <div class="container">
                <!-- ==================== HEADER & BENTO DUAL-NAVBAR 2 TẦNG ==================== -->
                <header class="util-header" id="util-sticky-header">
                    <div class="util-header__top-card">
                        <!-- Tầng Brand & Cụm nút thao tác nhanh -->
                        <div class="util-header__brand-row">
                            <a
                                href="./utilities.html"
                                class="util-header__brand-link"
                                aria-label="Trung tâm Tiện ích Vạn Niên - Trang chính"
                            >
                                <span class="util-header__logo-box">
                                    <img
                                        src="./assets/icons/utilities.svg"
                                        alt=""
                                        aria-hidden="true"
                                        class="util-header__logo-img icon"
                                    />
                                </span>
                                <div class="util-header__title-group">
                                    <span class="util-header__eyebrow">Tổ Hợp 10 Công Cụ Cổ Học &amp; Đời Sống</span>
                                    <h1 class="util-header__title" itemprop="name">Tiện Ích Vạn Niên Đa Năng</h1>
                                </div>
                            </a>

                            <div class="util-header__actions">
                                <button
                                    type="button"
                                    class="btn util-header__modal-trigger"
                                    id="util-open-modal-btn"
                                    aria-label="Mở hộp thoại Đổi Ngày Âm Dương"
                                    aria-haspopup="dialog"
                                    aria-controls="converter-modal"
                                    title="Mở hộp thoại Đổi Ngày Âm Dương toàn màn hình"
                                >
                                    <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" class="icon" />
                                    <span>Mở Modal Đổi Ngày</span>
                                </button>

                                <!-- Nút Hamburger 44x44px dành riêng cho Mobile để mở lưới 10 Tiện ích -->
                                <button
                                    type="button"
                                    class="util-header__burger"
                                    id="util-burger-btn"
                                    aria-label="Mở danh mục 10 công cụ tiện ích"
                                    aria-expanded="false"
                                    aria-controls="util-primary-nav"
                                >
                                    <span class="util-header__burger-bar" aria-hidden="true"></span>
                                    <span class="util-header__burger-bar" aria-hidden="true"></span>
                                    <span class="util-header__burger-bar" aria-hidden="true"></span>
                                </button>
                            </div>
                        </div>

                        <!-- TẦNG 1: PRIMARY UTILITY NAVBAR -->
                        <div class="util-primary-nav-shell">
                            <button
                                type="button"
                                class="util-primary-nav__step"
                                id="util-nav-prev"
                                aria-label="Cuộn danh mục sang trái"
                                title="Cuộn trái"
                            >
                                &#10094;
                            </button>

                            <nav
                                class="util-primary-nav"
                                id="util-primary-nav"
                                aria-label="Danh mục 10 tiện ích vạn niên"
                            >
                                <ul class="util-primary-nav__list" id="util-primary-nav-list">
                                    <li class="util-primary-nav__item">
                                        <a
                                            href="./utilities.html"
                                            class="util-primary-nav__link is-active"
                                            aria-current="page"
                                            data-util-cat="clock"
                                        >
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/clock.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Đồng hồ</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#converter" class="util-primary-nav__link" data-util-cat="converter">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/calendar.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Đổi ngày</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#solarterm" class="util-primary-nav__link" data-util-cat="solarterm">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/weather/term-spring.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon util-primary-nav__icon--filtered"
                                                />
                                            </span>
                                            <span>Tiết Khí</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#divination" class="util-primary-nav__link" data-util-cat="divination">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/ying-yang-2.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Kinh Dịch &amp; Tarot</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#history" class="util-primary-nav__link" data-util-cat="history">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/calendarDay.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Ngày Này Năm Xưa</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#horoscope" class="util-primary-nav__link" data-util-cat="horoscope">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/sparkle.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Cung Hoàng Đạo</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#datediff" class="util-primary-nav__link" data-util-cat="datediff">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/calendarRange.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Tính thời gian</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#numerology" class="util-primary-nav__link" data-util-cat="numerology">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/calendarCheck.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Thần số học</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#biorhythm" class="util-primary-nav__link" data-util-cat="biorhythm">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/theme.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon icon"
                                                />
                                            </span>
                                            <span>Nhịp sinh học</span>
                                        </a>
                                    </li>
                                    <li class="util-primary-nav__item">
                                        <a href="#fengshui" class="util-primary-nav__link" data-util-cat="fengshui">
                                            <span class="util-primary-nav__icon-box" aria-hidden="true">
                                                <img
                                                    src="./assets/icons/fengshui/lucdieu-daian.svg"
                                                    alt=""
                                                    class="util-primary-nav__icon util-primary-nav__icon--filtered"
                                                />
                                            </span>
                                            <span>Từ điển Cổ học</span>
                                        </a>
                                    </li>
                                </ul>
                            </nav>

                            <button
                                type="button"
                                class="util-primary-nav__step"
                                id="util-nav-next"
                                aria-label="Cuộn danh mục sang phải"
                                title="Cuộn phải"
                            >
                                &#10095;
                            </button>
                        </div>
                    </div>

                    <!-- TẦNG 2: SEGMENTED SUB-NAVBAR -->
                    <div class="util-header__sub-bar" id="util-subnav-bar">
                        <nav class="util-sub-nav" aria-label="Chế độ công cụ con">
                            <div
                                class="segmented-control segmented-control--pill util-sub-nav__segmented"
                                id="util-subnav-list"
                                style="--seg-count: 3; --seg-index: 0"
                            >
                                <a
                                    href="./utilities.html"
                                    class="segmented-control__item util-sub-nav__link is-active"
                                    aria-current="page"
                                    data-util-sub="stopwatch"
                                >
                                    <span>Đồng hồ bấm giờ</span>
                                </a>
                                <a
                                    href="#clock/timer"
                                    class="segmented-control__item util-sub-nav__link"
                                    data-util-sub="timer"
                                >
                                    <span>Đồng hồ đếm ngược</span>
                                </a>
                                <a
                                    href="#clock/alarm"
                                    class="segmented-control__item util-sub-nav__link"
                                    data-util-sub="alarm"
                                >
                                    <span>Đồng hồ báo thức</span>
                                </a>
                            </div>
                        </nav>
                    </div>
                </header>

                <!-- Lớp phủ mờ khi mở menu tiện ích trên Mobile -->
                <div class="util-mobile-backdrop" id="util-mobile-backdrop" aria-hidden="true"></div>

                <!-- ==================== WORKSPACE HIỂN THỊ 10 BẢNG CÔNG CỤ ==================== -->
                <div class="util-workspace">
                    <!-- MỤC 1: ĐỒNG HỒ (Nạp lười từ templates/utilities/clock.html) -->
                    <section
                        class="util-panel"
                        id="panel-clock"
                        data-panel-cat="clock"
                        data-template="./templates/utilities/clock.html"
                        data-loaded="false"
                        aria-busy="true"
                        aria-label="Công cụ Đồng hồ"
                    ></section>

                    <!-- MỤC 2: ĐỔI NGÀY ÂM ⇄ DƯƠNG TẠI CHỖ (SEGMENTED + THÁNG NHUẬN + BENTO PICKER) -->
                    <section
                        class="util-panel"
                        id="panel-converter"
                        data-panel-cat="converter"
                        aria-label="Đổi ngày Âm Dương"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title">Công Cụ Quy Đổi Ngày Dương Lịch &#8644; Âm Lịch</h2>
                                    <p class="util-card__sub">
                                        Quy đổi hai chiều chính xác kèm hỗ trợ tháng Nhuận; rê chuột xem nhanh hoặc bấm
                                        từng thẻ kết quả để mở luận giải chi tiết
                                    </p>
                                </div>
                                <button type="button" class="btn util-year-step__today" id="uc-today-btn">
                                    Về Hôm Nay
                                </button>
                            </header>

                            <!-- Thanh chọn chiều quy đổi 1 chạm + Công tắc Tháng Nhuận -->
                            <div class="util-conv-mode-bar">
                                <div
                                    class="segmented-control segmented-control--pill util-conv-mode-bar__seg"
                                    id="uc-mode-segmented"
                                    role="tablist"
                                    aria-label="Chọn chiều quy đổi lịch"
                                    style="--seg-count: 2; --seg-index: 0"
                                >
                                    <button
                                        type="button"
                                        role="tab"
                                        class="segmented-control__item is-active"
                                        data-uc-mode="solar2lunar"
                                        aria-selected="true"
                                    >
                                        <span>Dương lịch &#8594; Âm lịch</span>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        class="segmented-control__item"
                                        data-uc-mode="lunar2solar"
                                        aria-selected="false"
                                    >
                                        <span>Âm lịch &#8594; Dương lịch</span>
                                    </button>
                                </div>

                                <div class="util-conv-leap" id="uc-leap-wrap" hidden>
                                    <span class="util-conv-leap__label" id="uc-leap-label">Tháng nhuận (Âm lịch)</span>
                                    <button
                                        type="button"
                                        role="switch"
                                        id="uc-leap-toggle"
                                        class="util-conv-leap__switch"
                                        aria-checked="false"
                                        aria-labelledby="uc-leap-label"
                                    ></button>
                                </div>
                            </div>

                            <p class="util-conv-note" id="uc-leap-note" role="status" aria-live="polite" hidden></p>

                            <!-- Bộ chọn 3 cột chuẩn .bento-picker Hướng A (dùng chung createBentoDatePicker) -->
                            <div class="util-form-grid util-form-grid--3cols" id="uc-date-pickers"></div>

                            <!-- Bộ chọn 3 cột chuẩn .bento-picker -->
                            <!-- <div class="util-form-grid util-form-grid--3cols">
                            <div class="util-field">
                                <span class="util-field__label" id="uc-label-day">Chọn Ngày</span>
                                <details class="bento-picker js-cal-dropdown" id="uc-day-dropdown">
                                    <summary class="bento-picker__summary" aria-labelledby="uc-label-day uc-day-text"
                                        aria-expanded="false" aria-controls="uc-day-list">
                                        <span class="bento-picker__summary-text" id="uc-day-text">Ngày 10</span>
                                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                            class="bento-picker__arrow" />
                                    </summary>
                                    <div class="bento-picker__popover bento-picker__popover--days">
                                        <div class="bento-picker__head">Chọn ngày trong tháng</div>
                                        <ul class="bento-picker__grid bento-picker__grid--days" id="uc-day-list"
                                            role="listbox" aria-label="Danh sách ngày"></ul>
                                    </div>
                                </details>
                            </div>

                            <div class="util-field">
                                <span class="util-field__label" id="uc-label-month">Chọn Tháng</span>
                                <details class="bento-picker js-cal-dropdown" id="uc-month-dropdown">
                                    <summary class="bento-picker__summary"
                                        aria-labelledby="uc-label-month uc-month-text" aria-expanded="false"
                                        aria-controls="uc-month-list">
                                        <span class="bento-picker__summary-text" id="uc-month-text">Tháng 12</span>
                                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                            class="bento-picker__arrow" />
                                    </summary>
                                    <div class="bento-picker__popover bento-picker__popover--months">
                                        <div class="bento-picker__head">Chọn tháng (1 - 12)</div>
                                        <ul class="bento-picker__grid bento-picker__grid--months" id="uc-month-list"
                                            role="listbox" aria-label="Danh sách 12 tháng"></ul>
                                    </div>
                                </details>
                            </div>

                            <div class="util-field">
                                <span class="util-field__label" id="uc-label-year">Chọn Năm</span>
                                <details class="bento-picker js-cal-dropdown" id="uc-year-dropdown">
                                    <summary class="bento-picker__summary" aria-labelledby="uc-label-year uc-year-text"
                                        aria-expanded="false" aria-controls="uc-year-list">
                                        <span class="bento-picker__summary-text" id="uc-year-text">Năm 2026</span>
                                        <img src="./assets/icons/arrow-down.svg" alt="" aria-hidden="true"
                                            class="bento-picker__arrow" />
                                    </summary>
                                    <div
                                        class="bento-picker__popover bento-picker__popover--years bento-picker__popover--align-right">
                                        <div class="bento-picker__nav">
                                            <button type="button" class="bento-picker__step" id="uc-year-prev-range"
                                                aria-label="Lùi 12 năm">
                                                &#10094;
                                            </button>
                                            <span class="bento-picker__range" id="uc-year-range-label">
                                                2020 - 2031
                                            </span>
                                            <button type="button" class="bento-picker__step" id="uc-year-next-range"
                                                aria-label="Tiến 12 năm">
                                                &#10095;
                                            </button>
                                        </div>
                                        <ul class="bento-picker__grid bento-picker__grid--years" id="uc-year-list"
                                            role="listbox" aria-label="Danh sách năm"></ul>
                                    </div>
                                </details>
                            </div>
                        </div> -->

                            <div class="util-conv-dashboard" id="uc-result-grid" aria-live="polite"></div>
                        </div>
                    </section>

                    <!-- MỤC 3: TRA CỨU 24 TIẾT KHÍ (DÙNG CHUNG SolarTermsShared & TermModal) -->
                    <section
                        class="util-panel"
                        id="panel-solarterm"
                        data-panel-cat="solarterm"
                        aria-label="Tra cứu 24 Tiết Khí"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title">
                                        Tra Cứu 24 Tiết Khí Năm <span id="st-year-title">2026</span>
                                    </h2>
                                    <p class="util-card__sub" id="st-countdown-note" aria-live="polite">
                                        Rê chuột vào từng thẻ để xem nhanh ý nghĩa hoặc bấm vào thẻ để mở luận giải
                                        dưỡng sinh &amp; hành sự
                                    </p>
                                </div>

                                <div class="util-year-step-bar" role="group" aria-label="Chọn năm Tiết Khí">
                                    <button
                                        type="button"
                                        class="util-year-step__btn"
                                        id="st-prev-year"
                                        aria-label="Năm trước"
                                    >
                                        &#10094;
                                    </button>
                                    <strong class="util-year-step__label" id="st-year-badge">Năm 2026</strong>
                                    <button type="button" class="btn util-year-step__today" id="st-current-year">
                                        Năm nay
                                    </button>
                                    <button
                                        type="button"
                                        class="util-year-step__btn"
                                        id="st-next-year"
                                        aria-label="Năm sau"
                                    >
                                        &#10095;
                                    </button>
                                </div>
                            </header>

                            <div
                                class="util-season-filters"
                                id="st-season-filters"
                                role="group"
                                aria-label="Lọc theo mùa"
                            >
                                <button
                                    type="button"
                                    class="util-subfilter-btn is-active"
                                    data-st-season="all"
                                    aria-pressed="true"
                                >
                                    Tất cả 24 Tiết khí
                                </button>
                                <button
                                    type="button"
                                    class="util-subfilter-btn"
                                    data-st-season="spring"
                                    aria-pressed="false"
                                >
                                    Mùa Xuân • Hành Mộc (6)
                                </button>
                                <button
                                    type="button"
                                    class="util-subfilter-btn"
                                    data-st-season="summer"
                                    aria-pressed="false"
                                >
                                    Mùa Hạ • Hành Hỏa (6)
                                </button>
                                <button
                                    type="button"
                                    class="util-subfilter-btn"
                                    data-st-season="autumn"
                                    aria-pressed="false"
                                >
                                    Mùa Thu • Hành Kim (6)
                                </button>
                                <button
                                    type="button"
                                    class="util-subfilter-btn"
                                    data-st-season="winter"
                                    aria-pressed="false"
                                >
                                    Mùa Đông • Hành Thủy (6)
                                </button>
                            </div>

                            <div class="util-solarterms-grid" id="st-cards-grid"></div>
                        </div>
                    </section>

                    <!-- MỤC 4: KINH DỊCH (64 LÁ 800x1200) & TAROT (78 LÁ 800x1200) -->
                    <section
                        class="util-panel"
                        id="panel-divination"
                        data-panel-cat="divination"
                        aria-label="Gieo Quẻ Kinh Dịch và Rút Bài Tarot"
                        hidden
                    >
                        <div
                            class="util-subpanel"
                            data-subpanel="iching"
                            data-template="./templates/utilities/util-iching.html"
                            data-loaded="false"
                            aria-busy="true"
                        ></div>

                        <div
                            class="util-subpanel"
                            data-subpanel="tarot"
                            data-template="./templates/utilities/util-tarot.html"
                            data-loaded="false"
                            aria-busy="true"
                            hidden
                        ></div>
                    </section>

                    <!-- MỤC 5: NGÀY NÀY NĂM XƯA (CUSTOM PICKER + ẢNH NỀN + HOVER PROFILE + MODAL + PHÂN TRANG) -->
                    <section
                        class="util-panel"
                        id="panel-history"
                        data-panel-cat="history"
                        aria-label="Sự kiện và Nhân vật Ngày Này Năm Xưa"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title">Ngày Này Năm Xưa • Sự Kiện &amp; Danh Nhân Lịch Sử</h2>
                                    <p class="util-card__sub">
                                        Rê chuột vào thẻ để xem nhanh hồ sơ nhân vật; bấm vào thẻ để mở hộp thoại tư
                                        liệu &amp; trình chiếu hình ảnh ngay tại trang
                                    </p>
                                </div>

                                <div class="util-history-controls">
                                    <div
                                        class="util-season-filters"
                                        id="hi-scope-filters"
                                        role="group"
                                        aria-label="Lọc phạm vi sự kiện lịch sử"
                                    >
                                        <button type="button" class="util-subfilter-btn is-active" data-hi-scope="all">
                                            Tất cả
                                        </button>
                                        <button type="button" class="util-subfilter-btn" data-hi-scope="vn">
                                            Việt Nam
                                        </button>
                                        <button type="button" class="util-subfilter-btn" data-hi-scope="intl">
                                            Quốc tế
                                        </button>
                                    </div>

                                    <details class="bazi-picker js-cal-dropdown" id="hi-month-dropdown">
                                        <summary class="bazi-picker__summary" aria-label="Chọn tháng lịch sử">
                                            <span class="bazi-picker__summary-text" id="hi-month-text">Tháng 11</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bazi-picker__arrow icon"
                                            />
                                        </summary>
                                        <div class="bazi-picker__popover bazi-picker__popover--months">
                                            <div class="bazi-picker__popover-head">Chọn tháng lịch sử (1 - 12)</div>
                                            <ul
                                                class="bazi-picker__grid bazi-picker__grid--months"
                                                id="hi-month-list"
                                                role="listbox"
                                                aria-label="Danh sách 12 tháng lịch sử"
                                            ></ul>
                                        </div>
                                    </details>
                                </div>
                            </header>

                            <div class="util-history-grid" id="hi-events-grid"></div>

                            <nav
                                class="util-pagination"
                                id="hi-pagination"
                                aria-label="Phân trang danh sách sự kiện lịch sử"
                            ></nav>
                        </div>
                    </section>

                    <!-- MỤC 6: HOROSCOPE 12 CUNG HOÀNG ĐẠO (CUSTOM BENTO PICKERS + ICON SVG 128x128) -->
                    <section
                        class="util-panel"
                        id="panel-horoscope"
                        data-panel-cat="horoscope"
                        aria-labelledby="hs-panel-heading"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title" id="hs-panel-heading">
                                        Khám Phá 12 Cung Hoàng Đạo (Horoscope)
                                    </h2>
                                    <p class="util-card__sub">
                                        Chọn ngày tháng sinh Dương lịch hoặc bấm trực tiếp vào từng thẻ Bento Cung Hoàng
                                        Đạo để xem luận giải chi tiết
                                    </p>
                                </div>

                                <div
                                    class="util-inline-birth-picker"
                                    role="group"
                                    aria-label="Chọn ngày và tháng sinh Dương lịch"
                                >
                                    <span class="util-field__label" id="hs-picker-label">Ngày sinh (DL):</span>

                                    <details class="bazi-picker js-cal-dropdown" id="hs-day-dropdown">
                                        <summary
                                            class="bazi-picker__summary"
                                            aria-labelledby="hs-picker-label hs-day-text"
                                        >
                                            <span class="bazi-picker__summary-text" id="hs-day-text">Ngày 13</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bazi-picker__arrow icon"
                                            />
                                        </summary>
                                        <div class="bazi-picker__popover bazi-picker__popover--days">
                                            <div class="bazi-picker__popover-head">Chọn Ngày Sinh</div>
                                            <ul
                                                class="bazi-picker__grid bazi-picker__grid--days"
                                                id="hs-day-list"
                                                role="listbox"
                                                aria-label="Danh sách ngày sinh"
                                            ></ul>
                                        </div>
                                    </details>

                                    <details class="bazi-picker js-cal-dropdown" id="hs-month-dropdown">
                                        <summary
                                            class="bazi-picker__summary"
                                            aria-labelledby="hs-picker-label hs-month-text"
                                        >
                                            <span class="bazi-picker__summary-text" id="hs-month-text">Tháng 01</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bazi-picker__arrow icon"
                                            />
                                        </summary>
                                        <div class="bazi-picker__popover bazi-picker__popover--months">
                                            <div class="bazi-picker__popover-head">Chọn Tháng Sinh</div>
                                            <ul
                                                class="bazi-picker__grid bazi-picker__grid--months"
                                                id="hs-month-list"
                                                role="listbox"
                                                aria-label="Danh sách tháng sinh"
                                            ></ul>
                                        </div>
                                    </details>
                                </div>
                            </header>

                            <article class="util-horoscope-hero" id="hs-hero-box" aria-live="polite" aria-atomic="true">
                                <span class="util-horoscope-hero__bg-wrap" aria-hidden="true" id="hs-hero-watermark">
                                    <img
                                        src="./assets/icons/horoscope/capricorn.svg"
                                        alt=""
                                        width="128"
                                        height="128"
                                        decoding="async"
                                    />
                                </span>

                                <div class="util-horoscope-hero__badge" id="hs-sign-symbol" aria-hidden="true">
                                    <img
                                        src="./assets/icons/horoscope/capricorn.svg"
                                        alt=""
                                        width="128"
                                        height="128"
                                        decoding="async"
                                    />
                                </div>

                                <div class="util-horoscope-hero__main">
                                    <div class="util-horoscope-hero__pills">
                                        <span class="util-horoscope-hero__pill" id="hs-sign-dates">22/12 – 19/01</span>
                                        <span class="util-horoscope-hero__pill" id="hs-sign-element">
                                            Nguyên tố Đất • Sao Thổ chủ quản • Linh vật: Dê Biển Đuôi Cá
                                        </span>
                                    </div>
                                    <h3 class="util-horoscope-hero__name" id="hs-sign-name">Ma Kết (Capricorn)</h3>
                                    <p class="util-horoscope-hero__traits" id="hs-sign-traits">
                                        Có trách nhiệm, kỷ luật, thực tế và giàu tham vọng. Ma Kết là người làm việc
                                        kiên trì, có tầm nhìn chiến lược xa và luôn nỗ lực đạt mục tiêu.
                                    </p>
                                    <div class="util-horoscope-hero__daily" id="hs-sign-daily">
                                        <strong>Luận giải năng lượng hôm nay:</strong> Hôm nay năng lượng nguyên tố Đất
                                        giúp Ma Kết xử lý công việc và tài chính cực kỳ sáng suốt. Con số may mắn: 4, 8
                                        • Màu hợp: Nâu trầm, Xanh đen.
                                    </div>
                                </div>
                            </article>

                            <h3 class="util-section-subtitle">Bảng 12 Cung Hoàng Đạo</h3>
                            <div
                                class="util-catalog-grid util-horoscope-grid"
                                id="hs-signs-grid"
                                role="group"
                                aria-label="Danh sách 12 Cung Hoàng Đạo"
                            ></div>
                        </div>
                    </section>

                    <!-- MỤC 7: TÍNH THỜI GIAN (ĐẾM SỐ NGÀY | CỘNG THÊM NGÀY | TRỪ NGÀY BENTO) -->
                    <section
                        class="util-panel"
                        id="panel-datediff"
                        data-panel-cat="datediff"
                        aria-label="Tính thời gian và Cộng trừ ngày"
                        hidden
                    >
                        <!-- 7.1. ĐẾM SỐ NGÀY -->
                        <div class="util-subpanel" data-subpanel="diff">
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title">
                                            Tính Thời Gian Giữa 2 Mốc Ngày (Âm &amp; Dương)
                                        </h2>
                                        <p class="util-card__sub">
                                            Đếm chính xác theo lịch (Năm / Tháng / Ngày), quy đổi Tuần, Giờ, Phút và đối
                                            chiếu Âm lịch của cả 2 mốc thời gian
                                        </p>
                                    </div>
                                    <div class="util-diff-actions">
                                        <button
                                            type="button"
                                            class="btn util-btn util-btn--outline util-btn--sm"
                                            id="dd-swap-btn"
                                            title="Hoán đổi mốc bắt đầu và mốc kết thúc"
                                        >
                                            <img
                                                src="./assets/icons/repeat.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="util-btn__icon"
                                            />
                                            <span>Đảo 2 mốc</span>
                                        </button>
                                        <span class="util-card__tag" id="dd-total-days-badge">Tổng cộng: 0 ngày</span>
                                    </div>
                                </header>

                                <div class="util-form-grid util-form-grid--2cols">
                                    <div class="util-date-picker-card">
                                        <span class="util-field__label">Mốc thời gian bắt đầu</span>
                                        <div class="util-inline-custom-pickers" id="dd-start-pickers"></div>
                                        <small class="util-field__hint" id="dd-start-lunar-hint">Âm lịch: --</small>
                                    </div>

                                    <div class="util-date-picker-card">
                                        <span class="util-field__label">Mốc thời gian kết thúc</span>
                                        <div class="util-inline-custom-pickers" id="dd-end-pickers"></div>
                                        <small class="util-field__hint" id="dd-end-lunar-hint">Âm lịch: --</small>
                                    </div>
                                </div>

                                <div class="util-diff-breakdown" aria-live="polite">
                                    <span class="util-diff-breakdown__tag" id="dd-breakdown-tag">Khoảng cách lịch</span>
                                    <strong class="util-diff-breakdown__val" id="dd-breakdown-text">0 ngày</strong>
                                </div>

                                <div class="util-diff-stats-grid" id="dd-stats-grid" aria-live="polite">
                                    <article class="util-diff-stat">
                                        <span class="util-diff-stat__tag">Chu kỳ Năm</span>
                                        <strong id="dd-val-years">0</strong>
                                        <span>Năm</span>
                                    </article>
                                    <article class="util-diff-stat">
                                        <span class="util-diff-stat__tag">Chu kỳ Tháng</span>
                                        <strong id="dd-val-months">0</strong>
                                        <span>Tháng</span>
                                    </article>
                                    <article class="util-diff-stat">
                                        <span class="util-diff-stat__tag">Tổng số Tuần</span>
                                        <strong id="dd-val-weeks">0</strong>
                                        <span>Tuần</span>
                                    </article>
                                    <article class="util-diff-stat util-diff-stat--highlight">
                                        <span class="util-diff-stat__tag">Tổng số Ngày</span>
                                        <strong id="dd-val-days">0</strong>
                                        <span>Ngày</span>
                                    </article>
                                    <article class="util-diff-stat">
                                        <span class="util-diff-stat__tag">Quy đổi Giờ</span>
                                        <strong id="dd-val-hours">0</strong>
                                        <span>Giờ</span>
                                    </article>
                                    <article class="util-diff-stat">
                                        <span class="util-diff-stat__tag">Quy đổi Phút</span>
                                        <strong id="dd-val-minutes">0</strong>
                                        <span>Phút</span>
                                    </article>
                                </div>
                            </div>
                        </div>

                        <!-- 7.2 & 7.3. CỘNG THÊM NGÀY / TRỪ NGÀY -->
                        <div class="util-subpanel" data-subpanel="add-sub" hidden>
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title" id="as-panel-title">
                                            Cộng Thêm Ngày &amp; Tra Cứu Âm Lịch Ngày Đích
                                        </h2>
                                        <p class="util-card__sub">
                                            Chọn nhanh mốc 49 ngày, 100 ngày, ngày thôi nôi, kỷ niệm hoặc nhập số tùy
                                            chỉnh để tra cứu Dương – Âm lịch ngày đích
                                        </p>
                                    </div>
                                    <button type="button" class="btn util-year-step__today" id="as-today-btn">
                                        Lấy ngày Hôm nay
                                    </button>
                                </header>

                                <div class="util-date-picker-card">
                                    <span class="util-field__label">Chọn ngày mốc bắt đầu (Dương lịch)</span>
                                    <div class="util-inline-custom-pickers" id="as-base-pickers"></div>
                                    <small class="util-field__hint" id="as-base-lunar-hint">Âm lịch: --</small>
                                </div>

                                <div
                                    class="util-as-presets"
                                    id="as-presets-bar"
                                    role="group"
                                    aria-label="Chọn nhanh mốc cộng trừ"
                                >
                                    <span class="util-as-presets__label">Mốc hay dùng:</span>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="1"
                                        data-as-d="0"
                                    >
                                        1 tuần (7 ngày)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="30"
                                    >
                                        30 ngày
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="49"
                                    >
                                        49 ngày (Chung thất)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn is-active"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="100"
                                    >
                                        100 ngày (Bách nhật)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="1"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="0"
                                    >
                                        1 năm (Thôi nôi / Kỷ niệm)
                                    </button>
                                </div>

                                <div class="util-stepper-grid util-stepper-grid--4cols">
                                    <div class="util-stepper-box">
                                        <label for="as-years" class="util-stepper-box__label" id="as-label-years">
                                            Số năm cộng
                                        </label>
                                        <div class="util-stepper-box__ctrl">
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-years"
                                                data-step="-1"
                                                aria-label="Giảm số năm"
                                            >
                                                &#8722;
                                            </button>
                                            <input
                                                type="number"
                                                inputmode="numeric"
                                                id="as-years"
                                                class="util-stepper-box__input"
                                                min="0"
                                                max="100"
                                                value="0"
                                            />
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-years"
                                                data-step="1"
                                                aria-label="Tăng số năm"
                                            >
                                                &#43;
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-stepper-box">
                                        <label for="as-months" class="util-stepper-box__label" id="as-label-months">
                                            Số tháng cộng
                                        </label>
                                        <div class="util-stepper-box__ctrl">
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-months"
                                                data-step="-1"
                                                aria-label="Giảm số tháng"
                                            >
                                                &#8722;
                                            </button>
                                            <input
                                                type="number"
                                                inputmode="numeric"
                                                id="as-months"
                                                class="util-stepper-box__input"
                                                min="0"
                                                max="120"
                                                value="0"
                                            />
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-months"
                                                data-step="1"
                                                aria-label="Tăng số tháng"
                                            >
                                                &#43;
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-stepper-box">
                                        <label for="as-weeks" class="util-stepper-box__label" id="as-label-weeks">
                                            Số tuần cộng
                                        </label>
                                        <div class="util-stepper-box__ctrl">
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-weeks"
                                                data-step="-1"
                                                aria-label="Giảm số tuần"
                                            >
                                                &#8722;
                                            </button>
                                            <input
                                                type="number"
                                                inputmode="numeric"
                                                id="as-weeks"
                                                class="util-stepper-box__input"
                                                min="0"
                                                max="500"
                                                value="0"
                                            />
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-weeks"
                                                data-step="1"
                                                aria-label="Tăng số tuần"
                                            >
                                                &#43;
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-stepper-box">
                                        <label for="as-days" class="util-stepper-box__label" id="as-label-days">
                                            Số ngày cộng
                                        </label>
                                        <div class="util-stepper-box__ctrl">
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-days"
                                                data-step="-1"
                                                aria-label="Giảm số ngày"
                                            >
                                                &#8722;
                                            </button>
                                            <input
                                                type="number"
                                                inputmode="numeric"
                                                id="as-days"
                                                class="util-stepper-box__input"
                                                min="0"
                                                max="10000"
                                                value="100"
                                            />
                                            <button
                                                type="button"
                                                class="util-stepper-box__btn"
                                                data-step-target="as-days"
                                                data-step="1"
                                                aria-label="Tăng số ngày"
                                            >
                                                &#43;
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <article class="util-date-result-banner" id="as-result-banner" aria-live="polite">
                                    <div class="util-date-result-banner__main">
                                        <span class="util-date-result-banner__tag" id="as-res-mode-tag">
                                            Kết quả sau khi cộng thêm
                                        </span>
                                        <h3 class="util-date-result-banner__solar" id="as-res-solar"></h3>
                                        <p class="util-date-result-banner__lunar" id="as-res-lunar"></p>
                                    </div>
                                    <a href="./day.html" class="btn util-btn util-btn--primary" id="as-res-link">
                                        <span>Xem chi tiết ngày này &#8594;</span>
                                    </a>
                                </article>
                            </div>
                        </div>
                    </section>

                    <!-- MỤC 8: THẦN SỐ HỌC PYTHAGORAS (CUSTOM PICKERS + TOOLTIP & MODAL TỪNG Ô SỐ) -->
                    <section
                        class="util-panel"
                        id="panel-numerology"
                        data-panel-cat="numerology"
                        aria-label="Thần số học Pythagoras"
                        hidden
                    >
                        <div class="util-subpanel" data-subpanel="num-personal">
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title">
                                            Con Số Chủ Đạo (Đường Đời) &amp; Biểu Đồ Ngày Sinh 3x3
                                        </h2>
                                        <p class="util-card__sub">
                                            Chọn ngày sinh bằng Custom Bento Picker; bấm vào lá bài hoặc từng ô số để
                                            xem giải nghĩa chuyên sâu Pythagoras
                                        </p>
                                    </div>

                                    <div class="util-inline-custom-pickers" id="num-birth-pickers"></div>
                                </header>

                                <div class="row util-page__spotlight-row">
                                    <div class="col-7 col-lg-12 util-page__col">
                                        <article class="util-num-hero" aria-live="polite">
                                            <div class="util-num-hero__showcase">
                                                <!-- Thẻ bài 2:3 tương ứng với Con Số Chủ Đạo -->
                                                <a
                                                    href="./numerology-detail.html?slug=03-sang-tao&num=3"
                                                    class="util-num-hero__card-poster"
                                                    id="num-hero-card-link"
                                                    title="Mở trang giải mã chi tiết lá bài Đường Đời"
                                                >
                                                    <img
                                                        id="num-hero-card-img"
                                                        src="./assets/images/numerology/03-sang-tao.webp"
                                                        alt="Thẻ bài Thần Số Học Số 03 - Sáng Tạo"
                                                        width="800"
                                                        height="1200"
                                                        decoding="async"
                                                    />
                                                    <span class="util-num-hero__card-badge" id="num-lifepath-number"
                                                        >03</span
                                                    >
                                                </a>

                                                <div class="util-num-hero__main">
                                                    <span class="util-num-hero__eyebrow" id="num-lifepath-formula">
                                                        Ngày sinh: 13/01/1987 (Tổng: 30 &#8594; Số Chủ Đạo 3)
                                                    </span>
                                                    <h3 class="util-num-hero__title" id="num-lifepath-title">
                                                        Số 03 • Sáng Tạo (Người Truyền Cảm Hứng)
                                                    </h3>

                                                    <div class="util-num-hero__pills" id="num-hero-pills"></div>

                                                    <p class="util-num-hero__desc" id="num-lifepath-desc"></p>

                                                    <div class="util-num-hero__actions">
                                                        <a
                                                            href="./numerology-detail.html?slug=03-sang-tao&num=3"
                                                            class="btn util-btn util-btn--sm util-btn--primary"
                                                            id="num-hero-detail-btn"
                                                        >
                                                            Xem chi tiết lá số &#8594;
                                                        </a>
                                                        <a
                                                            href="./numerology-detail.html?slug=30-tai-hoa&num=30"
                                                            class="btn util-btn util-btn--sm util-btn--outline"
                                                            id="num-hero-compound-btn"
                                                            hidden
                                                        >
                                                            Số Hợp gốc #30 &#8599;
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="util-num-Cycles-grid" id="num-cycles-grid"></div>
                                        </article>
                                    </div>

                                    <div class="col-5 col-lg-12 util-page__col">
                                        <div class="util-birth-chart-box">
                                            <h3 class="util-section-subtitle">
                                                Biểu Đồ Ngày Sinh 3x3 (Bấm vào từng ô để xem ý nghĩa)
                                            </h3>
                                            <div class="util-pythagoras-grid" id="num-pythagoras-grid"></div>
                                            <p class="util-birth-chart-box__note" id="num-arrows-note">
                                                Các ô sáng màu biểu thị tần suất xuất hiện của các con số trong ngày
                                                sinh Dương lịch.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <!-- BỘ TRA CỨU 60 LÁ BÀI THẦN SỐ HỌC PYTHAGORAS -->
                                <section class="util-num-catalog" aria-labelledby="num-catalog-heading">
                                    <header class="util-card__head">
                                        <div>
                                            <h3 class="util-card__title" id="num-catalog-heading">
                                                Kho 60 Lá Bài Thần Số Học Pythagoras
                                            </h3>
                                            <p class="util-card__sub">
                                                Trọn bộ 60 tần số (Đường Đời, Số Bậc Thầy, Nợ Nghiệp &amp; Số Hợp) — bấm
                                                thẻ để xem nhanh hoặc mở toàn văn
                                            </p>
                                        </div>
                                        <span class="util-card__tag" id="num-catalog-count">60 lá bài</span>
                                    </header>

                                    <div class="util-num-catalog__tools">
                                        <div class="util-search-wrap">
                                            <label for="num-catalog-search" class="util-sr-only"
                                                >Tìm kiếm trong 60 lá Thần Số Học</label
                                            >
                                            <input
                                                type="search"
                                                id="num-catalog-search"
                                                class="util-field__input"
                                                placeholder="Tìm theo số (1-60), tên lá, chữ cái, hành tinh..."
                                            />
                                        </div>

                                        <div
                                            class="util-num-filters"
                                            id="num-catalog-filters"
                                            role="group"
                                            aria-label="Lọc 60 lá Thần Số Học theo nhóm"
                                        >
                                            <button
                                                type="button"
                                                class="util-num-filter-btn is-active"
                                                data-num-group="all"
                                                aria-pressed="true"
                                            >
                                                Tất cả (60)
                                            </button>
                                            <button
                                                type="button"
                                                class="util-num-filter-btn"
                                                data-num-group="life_path"
                                                aria-pressed="false"
                                            >
                                                Đường Đời
                                            </button>
                                            <button
                                                type="button"
                                                class="util-num-filter-btn"
                                                data-num-group="master"
                                                aria-pressed="false"
                                            >
                                                Bậc Thầy
                                            </button>
                                            <button
                                                type="button"
                                                class="util-num-filter-btn"
                                                data-num-group="karmic_debt"
                                                aria-pressed="false"
                                            >
                                                Nợ Nghiệp
                                            </button>
                                            <button
                                                type="button"
                                                class="util-num-filter-btn"
                                                data-num-group="compound"
                                                aria-pressed="false"
                                            >
                                                Số Hợp
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-num-catalog-grid" id="num-catalog-grid"></div>
                                </section>
                            </div>
                        </div>

                        <div class="util-subpanel" data-subpanel="num-calendar" hidden>
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title">
                                            Tính Con Số Năng Lượng Của Ngày &amp; Lịch Tháng 11/2026
                                        </h2>
                                        <p class="util-card__sub">
                                            Bấm chọn bất kỳ ngày nào từ lịch bên dưới để xem con số năng lượng và lời
                                            khuyên
                                        </p>
                                    </div>
                                    <span class="util-card__tag" id="num-cal-selected-badge">
                                        Ngày 15/11/2026 • Số 9
                                    </span>
                                </header>

                                <article class="util-date-result-banner" id="num-cal-detail-banner" aria-live="polite">
                                    <div class="util-date-result-banner__main">
                                        <span class="util-date-result-banner__tag" id="num-day-tag"></span>
                                        <h3 class="util-date-result-banner__solar" id="num-day-title"></h3>
                                        <p class="util-date-result-banner__lunar" id="num-day-meaning"></p>
                                    </div>
                                    <a href="./day.html" class="btn util-btn util-btn--primary" id="num-day-link">
                                        <span>Xem chi tiết ngày &#8594;</span>
                                    </a>
                                </article>

                                <div class="month-cal__weekdays" role="row">
                                    <span class="month-cal__weekday" role="columnheader">Hai</span>
                                    <span class="month-cal__weekday" role="columnheader">Ba</span>
                                    <span class="month-cal__weekday" role="columnheader">Tư</span>
                                    <span class="month-cal__weekday" role="columnheader">Năm</span>
                                    <span class="month-cal__weekday" role="columnheader">Sáu</span>
                                    <span class="month-cal__weekday month-cal__weekday--sat" role="columnheader">
                                        Bảy
                                    </span>
                                    <span class="month-cal__weekday month-cal__weekday--sun" role="columnheader">
                                        CN
                                    </span>
                                </div>
                                <div class="util-num-month-grid" id="num-month-grid"></div>
                            </div>
                        </div>
                    </section>

                    <!-- MỤC 9: NHỊP SINH HỌC BIORHYTHM (TƯƠNG TÁC 30 NGÀY + TRỤC NGÀY SVG + NÊN LÀM / NÊN TRÁNH) -->
                    <section
                        class="util-panel"
                        id="panel-biorhythm"
                        data-panel-cat="biorhythm"
                        aria-label="Tính Nhịp Sinh Học"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title">
                                        Phân Tích Nhịp Sinh Học (Biorhythm) &amp; Dự Báo 30 Ngày Tới
                                    </h2>
                                    <p class="util-card__sub">
                                        Kéo thanh thời gian hoặc bấm trực tiếp lên biểu đồ sóng để kiểm tra năng lượng
                                        từng ngày và các Ngày Giao Điểm (0%)
                                    </p>
                                </div>

                                <div class="util-inline-custom-pickers" id="bio-birth-pickers"></div>
                            </header>

                            <!-- Thanh chọn ngày tương tác -15 -> +15 ngày quanh Hôm nay -->
                            <div class="util-bio-toolbar" aria-label="Chọn ngày xem chỉ số nhịp sinh học">
                                <div class="util-bio-toolbar__info">
                                    <span class="util-bio-toolbar__label">Đang phân tích:</span>
                                    <strong class="util-bio-toolbar__date" id="bio-day-badge" aria-live="polite"
                                        >Hôm nay</strong
                                    >
                                </div>

                                <div class="util-bio-toolbar__slider-wrap">
                                    <label for="bio-day-slider" class="util-sr-only"
                                        >Chọn ngày trong cửa sổ 30 ngày quanh hôm nay</label
                                    >
                                    <input
                                        type="range"
                                        id="bio-day-slider"
                                        class="util-bio-slider"
                                        min="-15"
                                        max="15"
                                        step="1"
                                        value="0"
                                    />
                                    <div class="util-bio-slider-ticks">
                                        <span id="bio-tick-min">-15n</span>
                                        <button type="button" class="util-bio-slider-ticks__today" id="bio-tick-today">
                                            Hôm nay
                                        </button>
                                        <span id="bio-tick-max">+15n</span>
                                    </div>
                                </div>

                                <div class="util-bio-toolbar__nav">
                                    <button
                                        type="button"
                                        class="util-bio-nav-btn"
                                        id="bio-prev-day"
                                        aria-label="Lùi 1 ngày"
                                        title="Lùi 1 ngày"
                                    >
                                        &#10094;
                                    </button>
                                    <button
                                        type="button"
                                        class="util-bio-nav-btn util-bio-nav-btn--today"
                                        id="bio-today-btn"
                                    >
                                        Hôm nay
                                    </button>
                                    <button
                                        type="button"
                                        class="util-bio-nav-btn"
                                        id="bio-next-day"
                                        aria-label="Tiến 1 ngày"
                                        title="Tiến 1 ngày"
                                    >
                                        &#10095;
                                    </button>
                                </div>
                            </div>

                            <div class="util-bio-stats-grid" id="bio-stats-grid" aria-live="polite"></div>

                            <div class="util-bio-chart-stage" id="bio-svg-container"></div>

                            <div class="util-bio-legend">
                                <span class="util-bio-legend__item">
                                    <i class="util-bio-legend__dot util-bio-legend__dot--phys" aria-hidden="true"></i>
                                    <strong>Thể chất (23 ngày):</strong> Sức mạnh, sức bền &amp; vận động
                                </span>
                                <span class="util-bio-legend__item">
                                    <i class="util-bio-legend__dot util-bio-legend__dot--emo" aria-hidden="true"></i>
                                    <strong>Tình cảm (28 ngày):</strong> Cảm xúc, tâm trạng &amp; sáng tạo
                                </span>
                                <span class="util-bio-legend__item">
                                    <i class="util-bio-legend__dot util-bio-legend__dot--intel" aria-hidden="true"></i>
                                    <strong>Trí tuệ (33 ngày):</strong> Tư duy logic, phân tích &amp; trí nhớ
                                </span>
                                <span class="util-bio-legend__item">
                                    <i class="util-bio-legend__dot util-bio-legend__dot--intuit" aria-hidden="true"></i>
                                    <strong>Trực giác (38 ngày):</strong> Linh cảm &amp; quyết định nhạy bén
                                </span>
                            </div>

                            <div class="util-form-grid util-form-grid--2cols" id="bio-insights-grid"></div>
                        </div>
                    </section>

                    <!-- MỤC 10: TỪ ĐIỂN CỔ HỌC PHONG THỦY (CHIP LỌC NHÓM + ĐẾM KẾT QUẢ + TOOLTIP + MODAL) -->
                    <section
                        class="util-panel"
                        id="panel-fengshui"
                        data-panel-cat="fengshui"
                        aria-label="Từ điển Cổ học Phong Thủy"
                        hidden
                    >
                        <div class="util-card">
                            <header class="util-card__head">
                                <div>
                                    <h2 class="util-card__title">
                                        Từ Điển Bách Khoa Phong Thủy &amp; Lục Thập Hoa Giáp
                                    </h2>
                                    <p class="util-card__sub">
                                        Lọc nhanh theo hệ thống Nạp Âm, Lục Diệu, Bát Quái hoặc bấm trực tiếp vào thẻ để
                                        mở luận giải ứng dụng
                                    </p>
                                </div>

                                <div class="util-search-wrap" role="search">
                                    <input
                                        type="search"
                                        id="fs-search-input"
                                        class="util-field__input"
                                        aria-label="Tìm kiếm nhanh thuật ngữ trong Từ điển Phong Thủy"
                                        placeholder="Tìm nhanh: Hải Trung Kim, Tốc Hỷ, Quẻ Càn..."
                                    />
                                </div>
                            </header>

                            <!-- Thanh lọc nhóm trực quan -->
                            <div class="util-fs-toolbar">
                                <div
                                    class="util-fs-chips"
                                    id="fs-filter-chips"
                                    role="group"
                                    aria-label="Lọc nhóm thuật ngữ Từ điển Cổ học"
                                >
                                    <button
                                        type="button"
                                        class="util-fs-chip is-active"
                                        data-fs-filter="fs-all"
                                        aria-pressed="true"
                                    >
                                        Tất cả (25)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-fs-chip"
                                        data-fs-filter="fs-napam"
                                        aria-pressed="false"
                                    >
                                        Nạp Âm Ngũ Hành (11)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-fs-chip"
                                        data-fs-filter="fs-lucdieu"
                                        aria-pressed="false"
                                    >
                                        Khổng Minh Lục Diệu (6)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-fs-chip"
                                        data-fs-filter="fs-bagua"
                                        aria-pressed="false"
                                    >
                                        Bát Quái Hậu Thiên (8)
                                    </button>
                                </div>

                                <span class="util-card__tag" id="fs-count-badge" aria-live="polite">25 mục</span>
                            </div>

                            <div class="util-catalog-grid" id="fs-dict-grid"></div>
                        </div>
                    </section>
                </div>
            </div>

            <!-- SINGLETON BENTO MODAL DÙNG CHUNG CHO TOÀN BỘ 10 TIỆN ÍCH (#util-detail-modal) -->
            <div
                class="day-term-modal"
                id="util-detail-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="util-modal-title"
                hidden
            >
                <div class="day-term-modal__backdrop" id="util-modal-backdrop" aria-hidden="true"></div>
                <div class="day-term-modal__dialog util-modal-dialog" role="document">
                    <header class="day-term-modal__header">
                        <div class="day-term-modal__title-group">
                            <span class="day-term-modal__category" id="util-modal-category">Tiện Ích Vạn Niên</span>
                            <h3 class="day-term-modal__title" id="util-modal-title">Chi tiết</h3>
                        </div>
                        <button
                            type="button"
                            class="day-term-modal__close"
                            id="util-modal-close"
                            aria-label="Đóng hộp thoại chi tiết"
                            title="Đóng (Esc)"
                        >
                            &#10005;
                        </button>
                    </header>

                    <!-- Khung Smart Media cho Video / Slideshow ảnh lịch sử -->
                    <div class="util-modal-media" id="util-modal-media-stage" hidden></div>

                    <div class="day-term-modal__body">
                        <div class="day-term-modal__visual" id="util-modal-visual"></div>
                        <div class="day-term-modal__content">
                            <div class="day-term-modal__meta-pills" id="util-modal-pills"></div>
                            <div class="day-term-modal__box">
                                <h4 class="day-term-modal__box-title" id="util-modal-box1-title">
                                    Ý nghĩa &amp; Nội dung
                                </h4>
                                <p class="day-term-modal__desc" id="util-modal-desc"></p>
                            </div>
                            <div class="day-term-modal__box day-term-modal__box--advice">
                                <h4 class="day-term-modal__box-title" id="util-modal-box2-title">
                                    Lời khuyên ứng dụng
                                </h4>
                                <p class="day-term-modal__advice" id="util-modal-advice"></p>
                            </div>
                        </div>
                    </div>

                    <footer class="day-term-modal__footer">
                        <button type="button" class="btn day-term-modal__btn-close" id="util-modal-cancel">
                            Đóng lại
                        </button>
                        <a href="./bazi.html" class="btn day-term-modal__btn-seo" id="util-modal-action-link">
                            <span id="util-modal-action-label">Mở Bàn Bát Tự</span>
                            <span aria-hidden="true">&#8594;</span>
                        </a>
                    </footer>
                </div>
            </div>
        </main>

        <!-- 4. Footer dùng chung -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/solar-terms-shared.js"></script>
        <script src="./assets/js/term-modal.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/app-utils.js"></script>
        <script src="./assets/js/utilities/util-core.js"></script>
        <script src="./assets/js/utilities/util-clock.js"></script>
        <script src="./assets/js/utilities/util-calendar.js"></script>
        <script src="./assets/js/utilities/util-divination.js"></script>
        <script src="./assets/js/utilities/util-iching.js"></script>
        <script src="./assets/js/utilities/util-tarot.js"></script>
        <script src="./assets/js/utilities/util-numerology.js"></script>
        <script src="./assets/js/utilities/util-explore.js"></script>
    </body>
</html>
```
