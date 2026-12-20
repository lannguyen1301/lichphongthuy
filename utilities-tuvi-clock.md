# utilities.html clock.html & tuvi.html

## utilities.html

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Tiện Ích Cổ Học — Kinh Dịch, Tarot, Thần Số Học &amp; Biorhythm | Lịch Phong Thủy</title>
        <meta
            name="description"
            content="Gieo quẻ Kinh Dịch 64 quẻ, rút bài Tarot 78 lá, Thần Số Học Pythagoras, 12 Cung Hoàng Đạo, Nhịp Sinh Học và Từ điển Nạp Âm."
        />
        <link rel="canonical" href="https://lichphongthuy.vn/utilities.html" />

        <!-- Open Graph / Social Media -->
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:site_name" content="Lịch Phong Thủy" />
        <meta
            property="og:title"
            content="Tiện Ích Cổ Học — Kinh Dịch, Tarot, Thần Số Học &amp; Biorhythm | Lịch Phong Thủy"
        />
        <meta
            property="og:description"
            content="Gieo quẻ Kinh Dịch 64 quẻ, rút bài Tarot 78 lá, Thần Số Học Pythagoras, 12 Cung Hoàng Đạo, Nhịp Sinh Học và Từ điển Nạp Âm."
        />
        <meta property="og:url" content="https://lichphongthuy.vn/utilities.html" />
        <meta property="og:image" content="https://lichphongthuy.vn/assets/images/og-cover.jpg" />
        <meta name="twitter:card" content="summary_large_image" />

        <!-- Favicon & Manifest -->
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />

        <!-- Styles & Scripts -->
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
                                <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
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
                                <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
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

                    <!-- MỤC 2: ĐỔI NGÀY ÂM <i class="ui-ico ui-ico--swap" aria-hidden="true"></i> DƯƠNG TẠI CHỖ (SEGMENTED + THÁNG NHUẬN + BENTO PICKER) -->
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
                                    <h2 class="util-card__title">
                                        Công Cụ Quy Đổi Ngày Dương Lịch
                                        <i class="ui-ico ui-ico--swap" aria-hidden="true"></i> Âm Lịch
                                    </h2>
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
                                        <span
                                            >Dương lịch <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i> Âm
                                            lịch</span
                                        >
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        class="segmented-control__item"
                                        data-uc-mode="lunar2solar"
                                        aria-selected="false"
                                    >
                                        <span
                                            >Âm lịch <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i> Dương
                                            lịch</span
                                        >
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

                            <!-- Bộ chọn 3 cột chuẩn .bento-picker Hướng A (dùng chung BentoPicker.createDatePicker) -->
                            <div class="util-form-grid util-form-grid--3cols" id="uc-date-pickers"></div>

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
                                        <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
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
                                        <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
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
                                        <button
                                            type="button"
                                            class="util-subfilter-btn is-active"
                                            data-hi-scope="all"
                                            aria-pressed="true"
                                        >
                                            Tất cả
                                        </button>
                                        <button
                                            type="button"
                                            class="util-subfilter-btn"
                                            data-hi-scope="vn"
                                            aria-pressed="false"
                                        >
                                            Việt Nam
                                        </button>
                                        <button type="button" class="util-subfilter-btn" data-hi-scope="intl">
                                            Quốc tế
                                        </button>
                                    </div>

                                    <details class="bento-picker js-cal-dropdown" id="hi-month-dropdown">
                                        <summary
                                            class="bento-picker__summary"
                                            aria-label="Chọn tháng lịch sử"
                                            aria-expanded="false"
                                            aria-controls="hi-month-list"
                                        >
                                            <span class="bento-picker__summary-text" id="hi-month-text">Tháng 12</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bento-picker__arrow"
                                            />
                                        </summary>
                                        <div
                                            class="bento-picker__popover bento-picker__popover--months bento-picker__popover--align-right"
                                        >
                                            <div class="bento-picker__head">Chọn tháng lịch sử (1 – 12)</div>
                                            <ul
                                                class="bento-picker__grid bento-picker__grid--months"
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

                                    <details class="bento-picker js-cal-dropdown" id="hs-day-dropdown">
                                        <summary
                                            class="bento-picker__summary"
                                            aria-labelledby="hs-picker-label hs-day-text"
                                            aria-expanded="false"
                                            aria-controls="hs-day-list"
                                        >
                                            <span class="bento-picker__summary-text" id="hs-day-text">Ngày 13</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bento-picker__arrow"
                                            />
                                        </summary>
                                        <div
                                            class="bento-picker__popover bento-picker__popover--days bento-picker__popover--align-right"
                                        >
                                            <div class="bento-picker__head">Chọn Ngày Sinh</div>
                                            <ul
                                                class="bento-picker__grid bento-picker__grid--days"
                                                id="hs-day-list"
                                                role="listbox"
                                                aria-label="Danh sách ngày sinh"
                                            ></ul>
                                        </div>
                                    </details>

                                    <details class="bento-picker js-cal-dropdown" id="hs-month-dropdown">
                                        <summary
                                            class="bento-picker__summary"
                                            aria-labelledby="hs-picker-label hs-month-text"
                                            aria-expanded="false"
                                            aria-controls="hs-month-list"
                                        >
                                            <span class="bento-picker__summary-text" id="hs-month-text">Tháng 01</span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bento-picker__arrow"
                                            />
                                        </summary>
                                        <div
                                            class="bento-picker__popover bento-picker__popover--months bento-picker__popover--align-right"
                                        >
                                            <div class="bento-picker__head">Chọn Tháng Sinh (1 – 12)</div>
                                            <ul
                                                class="bento-picker__grid bento-picker__grid--months"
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

                    <!-- MỤC 7: TÍNH THỜI GIAN (ĐẾM SỐ NGÀY + NGÀY CÔNG VĂN PHÒNG | CỘNG THÊM / TRỪ NGÀY) -->
                    <section
                        class="util-panel"
                        id="panel-datediff"
                        data-panel-cat="datediff"
                        aria-label="Tính thời gian và Cộng trừ ngày"
                        hidden
                    >
                        <!-- 7.1. ĐẾM SỐ NGÀY & NGÀY CÔNG VĂN PHÒNG (BENTO 12 CỘT BẤT ĐỐI XỨNG) -->
                        <div class="util-subpanel" data-subpanel="diff">
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title">
                                            Tính Thời Gian Giữa 2 Mốc Ngày (Âm, Dương &amp; Ngày Công)
                                        </h2>
                                        <p class="util-card__sub">
                                            Đếm chính xác theo lịch (Năm / Tháng / Ngày), tách Ngày làm việc văn phòng,
                                            Giờ công hành chính, cuối tuần và nổi bật các ngày lễ – mốc quan trọng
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
                                        <button
                                            type="button"
                                            class="btn util-btn util-btn--secondary util-btn--sm"
                                            id="dd-copy-btn"
                                            title="Sao chép tóm tắt để dán vào Email / Zalo / bảng chấm công"
                                        >
                                            <span id="dd-copy-label">Sao chép tóm tắt</span>
                                        </button>
                                        <span class="util-card__tag" id="dd-total-days-badge">Tổng cộng: 0 ngày</span>
                                    </div>
                                </header>

                                <div class="util-form-grid util-form-grid--2cols">
                                    <div class="util-date-picker-card" id="dd-start-card">
                                        <div class="util-date-picker-card__head">
                                            <span class="util-field__label">Mốc thời gian bắt đầu</span>
                                            <div
                                                class="util-quick-date-chips"
                                                data-quick-target="dd-start"
                                                role="group"
                                                aria-label="Chọn nhanh mốc bắt đầu"
                                            >
                                                <button type="button" class="util-mini-chip" data-quick-date="today">
                                                    Hôm nay
                                                </button>
                                                <button
                                                    type="button"
                                                    class="util-mini-chip"
                                                    data-quick-date="month-start"
                                                >
                                                    Đầu tháng
                                                </button>
                                                <button
                                                    type="button"
                                                    class="util-mini-chip"
                                                    data-quick-date="year-start"
                                                >
                                                    Đầu năm
                                                </button>
                                            </div>
                                        </div>
                                        <div class="util-inline-custom-pickers" id="dd-start-pickers"></div>
                                        <small class="util-field__hint" id="dd-start-lunar-hint">Âm lịch: --</small>
                                    </div>

                                    <div class="util-date-picker-card" id="dd-end-card">
                                        <div class="util-date-picker-card__head">
                                            <span class="util-field__label">Mốc thời gian kết thúc</span>
                                            <div
                                                class="util-quick-date-chips"
                                                data-quick-target="dd-end"
                                                role="group"
                                                aria-label="Chọn nhanh mốc kết thúc"
                                            >
                                                <button
                                                    type="button"
                                                    class="util-mini-chip"
                                                    data-quick-date="month-end"
                                                >
                                                    Cuối tháng
                                                </button>
                                                <button
                                                    type="button"
                                                    class="util-mini-chip"
                                                    data-quick-date="quarter-end"
                                                >
                                                    Cuối quý
                                                </button>
                                                <button type="button" class="util-mini-chip" data-quick-date="year-end">
                                                    Cuối năm
                                                </button>
                                                <button type="button" class="util-mini-chip" data-quick-date="next-tet">
                                                    Tết ÂL tới
                                                </button>
                                            </div>
                                        </div>
                                        <div class="util-inline-custom-pickers" id="dd-end-pickers"></div>
                                        <small class="util-field__hint" id="dd-end-lunar-hint">Âm lịch: --</small>
                                    </div>
                                </div>

                                <!-- Thanh tùy chọn văn phòng -->
                                <div
                                    class="util-office-bar"
                                    role="group"
                                    aria-label="Tùy chọn tính ngày công văn phòng"
                                >
                                    <div class="util-office-bar__group">
                                        <span class="util-office-bar__label">Lịch làm việc:</span>
                                        <div
                                            class="segmented-control segmented-control--sm segmented-control--pill util-office-bar__seg"
                                            id="dd-workweek-seg"
                                            role="group"
                                            aria-label="Chọn lịch làm việc trong tuần"
                                            style="--seg-count: 2; --seg-index: 0"
                                        >
                                            <button
                                                type="button"
                                                class="segmented-control__item is-active"
                                                data-dd-workweek="mon-fri"
                                                aria-pressed="true"
                                            >
                                                <span>T2 – T6</span>
                                            </button>
                                            <button
                                                type="button"
                                                class="segmented-control__item"
                                                data-dd-workweek="mon-sat"
                                                aria-pressed="false"
                                            >
                                                <span>T2 – T7</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-office-bar__toggles">
                                        <label class="util-office-toggle" for="dd-inclusive-toggle">
                                            <span class="util-office-toggle__text">Tính cả ngày cuối (+1)</span>
                                            <button
                                                type="button"
                                                role="switch"
                                                id="dd-inclusive-toggle"
                                                class="util-conv-leap__switch"
                                                aria-checked="false"
                                            ></button>
                                        </label>

                                        <label class="util-office-toggle" for="dd-exclude-holidays-toggle">
                                            <span class="util-office-toggle__text">Trừ Lễ Quốc gia VN</span>
                                            <button
                                                type="button"
                                                role="switch"
                                                id="dd-exclude-holidays-toggle"
                                                class="util-conv-leap__switch is-on"
                                                aria-checked="true"
                                            ></button>
                                        </label>
                                    </div>
                                </div>

                                <!-- ==================== BENTO DASHBOARD 12 CỘT BẤT ĐỐI XỨNG ==================== -->
                                <div class="util-dd-bento" id="dd-bento-stage" aria-live="polite">
                                    <!-- HERO BENTO (5 cột x 2 hàng): Tổng số Ngày + Khoảng cách lịch + Tỷ lệ kỳ -->
                                    <article class="util-dd-hero util-dd-bento__item" style="--bento-delay: 0ms">
                                        <div class="util-dd-hero__top">
                                            <span class="util-dd-hero__pill">
                                                <span class="util-dd-hero__dot" aria-hidden="true"></span>
                                                <span id="dd-breakdown-tag">Khoảng cách lịch</span>
                                            </span>
                                            <span class="util-dd-hero__range" id="dd-hero-range-dates">-- → --</span>
                                        </div>

                                        <div class="util-dd-hero__center">
                                            <div class="util-dd-hero__num-row">
                                                <strong class="util-dd-hero__val" id="dd-val-days">0</strong>
                                                <span class="util-dd-hero__unit">Ngày</span>
                                            </div>
                                            <div class="util-dd-hero__breakdown">
                                                <span class="util-dd-hero__breakdown-label"
                                                    >Khoảng cách tròn lịch:</span
                                                >
                                                <strong id="dd-breakdown-text">0 ngày</strong>
                                            </div>
                                        </div>

                                        <div class="util-dd-hero__foot">
                                            <div
                                                class="util-dd-ratio-bar"
                                                aria-label="Phân bổ tỷ lệ ngày làm việc, cuối tuần và nghỉ lễ"
                                            >
                                                <span
                                                    class="util-dd-ratio-bar__seg util-dd-ratio-bar__seg--work"
                                                    id="dd-ratio-work"
                                                ></span>
                                                <span
                                                    class="util-dd-ratio-bar__seg util-dd-ratio-bar__seg--weekend"
                                                    id="dd-ratio-weekend"
                                                ></span>
                                                <span
                                                    class="util-dd-ratio-bar__seg util-dd-ratio-bar__seg--holiday"
                                                    id="dd-ratio-holiday"
                                                ></span>
                                            </div>
                                            <p class="util-dd-hero__legend" id="dd-ratio-legend">
                                                0% làm việc • 0% cuối tuần • 0% lễ
                                            </p>
                                        </div>

                                        <img
                                            src="./assets/icons/calendarRange.svg"
                                            alt=""
                                            aria-hidden="true"
                                            class="util-dd-hero__watermark"
                                        />
                                    </article>

                                    <!-- CỤM PHẢI HÀNG 1 (7 cột): 3 thẻ Chu kỳ Năm / Tháng / Tuần -->
                                    <div class="util-dd-cycles">
                                        <article class="util-diff-stat util-dd-bento__item" style="--bento-delay: 55ms">
                                            <span class="util-diff-stat__tag">Chu kỳ Năm</span>
                                            <strong class="util-diff-stat__val" id="dd-val-years">0</strong>
                                            <span class="util-diff-stat__unit">Năm trọn lịch</span>
                                        </article>

                                        <article
                                            class="util-diff-stat util-dd-bento__item"
                                            style="--bento-delay: 105ms"
                                        >
                                            <span class="util-diff-stat__tag">Chu kỳ Tháng</span>
                                            <strong class="util-diff-stat__val" id="dd-val-months">0</strong>
                                            <span class="util-diff-stat__unit">Tổng số tháng</span>
                                        </article>

                                        <article
                                            class="util-diff-stat util-dd-bento__item"
                                            style="--bento-delay: 155ms"
                                        >
                                            <span class="util-diff-stat__tag">Tổng số Tuần</span>
                                            <strong class="util-diff-stat__val" id="dd-val-weeks">0</strong>
                                            <span class="util-diff-stat__unit">Tuần (7 ngày)</span>
                                        </article>
                                    </div>

                                    <!-- CỤM PHẢI HÀNG 2 (7 cột): 2 thẻ Quy đổi Giờ / Phút rộng hơn (nhịp 3/2 Bento) -->
                                    <div class="util-dd-convert">
                                        <article
                                            class="util-diff-stat util-diff-stat--wide util-dd-bento__item"
                                            style="--bento-delay: 200ms"
                                        >
                                            <div class="util-diff-stat__info">
                                                <span class="util-diff-stat__tag">Quy đổi Giờ</span>
                                                <span class="util-diff-stat__unit">Tổng giờ dương lịch (24h/ngày)</span>
                                            </div>
                                            <strong class="util-diff-stat__val" id="dd-val-hours">0</strong>
                                        </article>

                                        <article
                                            class="util-diff-stat util-diff-stat--wide util-dd-bento__item"
                                            style="--bento-delay: 245ms"
                                        >
                                            <div class="util-diff-stat__info">
                                                <span class="util-diff-stat__tag">Quy đổi Phút</span>
                                                <span class="util-diff-stat__unit">Tổng phút thực tế (60p/giờ)</span>
                                            </div>
                                            <strong class="util-diff-stat__val" id="dd-val-minutes">0</strong>
                                        </article>
                                    </div>

                                    <!-- HÀNG 3 TRÁI (4 cột): Ngày làm việc thực tế -->
                                    <article
                                        class="util-office-card util-office-card--primary util-dd-bento__item"
                                        style="--bento-delay: 290ms"
                                    >
                                        <div class="util-office-card__head">
                                            <span class="util-office-card__tag">Ngày làm việc thực tế</span>
                                            <span class="util-office-card__pct" id="dd-workdays-pct">0% kỳ</span>
                                        </div>
                                        <div class="util-office-card__metric">
                                            <strong class="util-office-card__val" id="dd-workdays-val">0</strong>
                                            <span class="util-office-card__unit">ngày công</span>
                                        </div>
                                        <div class="util-office-card__bar" aria-hidden="true">
                                            <span
                                                class="util-office-card__bar-fill util-office-card__bar-fill--animated"
                                                id="dd-workdays-bar"
                                            ></span>
                                        </div>
                                        <p class="util-office-card__meta" id="dd-workdays-hours">
                                            Tương đương 0 giờ công (8h/ngày)
                                        </p>
                                    </article>

                                    <!-- HÀNG 3 GIỮA (3 cột): Ngày nghỉ cuối tuần -->
                                    <article
                                        class="util-office-card util-office-card--weekend util-dd-bento__item"
                                        style="--bento-delay: 335ms"
                                    >
                                        <div class="util-office-card__head">
                                            <span class="util-office-card__tag">Nghỉ cuối tuần</span>
                                            <span class="util-office-card__pct" id="dd-weekend-pct">0% kỳ</span>
                                        </div>
                                        <div class="util-office-card__metric">
                                            <strong class="util-office-card__val" id="dd-weekend-val">0</strong>
                                            <span class="util-office-card__unit">ngày nghỉ</span>
                                        </div>
                                        <div class="util-office-card__bar" aria-hidden="true">
                                            <span
                                                class="util-office-card__bar-fill util-office-card__bar-fill--muted"
                                                id="dd-weekend-bar"
                                            ></span>
                                        </div>
                                        <p class="util-office-card__meta" id="dd-weekend-detail">
                                            0 Thứ Bảy • 0 Chủ Nhật
                                        </p>
                                    </article>

                                    <!-- HÀNG 3 PHẢI (5 cột — nổi bật nhất): Ngày Quan Trọng & Lễ Tết Trong Kỳ -->
                                    <article
                                        class="util-office-card util-office-card--milestones util-dd-bento__item"
                                        style="--bento-delay: 380ms"
                                    >
                                        <div class="util-office-card__head">
                                            <span class="util-office-card__tag util-office-card__tag--star">
                                                <i
                                                    class="util-ico util-ico--sm util-ico--sparkle"
                                                    aria-hidden="true"
                                                ></i>
                                                <span>Ngày Quan Trọng &amp; Lễ Tết</span>
                                            </span>
                                            <strong class="util-office-card__count" id="dd-holiday-count"
                                                >0 lễ nghỉ</strong
                                            >
                                        </div>
                                        <p class="util-office-card__sub" id="dd-milestone-sub">
                                            Các ngày nghỉ lễ Quốc gia &amp; dịp đáng chú ý trong kỳ (bấm để xem chi tiết
                                            ngày):
                                        </p>
                                        <div class="util-milestone-list" id="dd-holiday-list"></div>
                                    </article>
                                </div>
                            </div>
                        </div>

                        <!-- 7.2 & 7.3. CỘNG THÊM NGÀY / TRỪ NGÀY (HỖ TRỢ NGÀY LÀM VIỆC VĂN PHÒNG) -->
                        <div class="util-subpanel" data-subpanel="add-sub" hidden>
                            <div class="util-card">
                                <header class="util-card__head">
                                    <div>
                                        <h2 class="util-card__title" id="as-panel-title">
                                            Cộng Thêm Ngày &amp; Tra Cứu Âm Lịch Ngày Đích
                                        </h2>
                                        <p class="util-card__sub">
                                            Tính hạn hợp đồng NET 30/45, thời gian thử việc, lịch 49/100 ngày theo cả
                                            Ngày lịch thường hoặc Ngày làm việc hành chính
                                        </p>
                                    </div>
                                    <button type="button" class="btn util-year-step__today" id="as-today-btn">
                                        Lấy ngày Hôm nay
                                    </button>
                                </header>

                                <!-- Thanh chuyển chế độ tính Ngày lịch thường / Ngày làm việc -->
                                <div class="util-office-bar">
                                    <div class="util-office-bar__group">
                                        <span class="util-office-bar__label">Chế độ tính:</span>
                                        <div
                                            class="segmented-control segmented-control--sm segmented-control--pill util-office-bar__seg util-office-bar__seg--wide"
                                            id="as-unit-mode-seg"
                                            role="tablist"
                                            aria-label="Chọn chế độ cộng trừ ngày"
                                            style="--seg-count: 2; --seg-index: 0"
                                        >
                                            <button
                                                type="button"
                                                role="tab"
                                                class="segmented-control__item is-active"
                                                data-as-unit-mode="calendar"
                                                aria-selected="true"
                                            >
                                                <span>Ngày lịch thường</span>
                                            </button>
                                            <button
                                                type="button"
                                                role="tab"
                                                class="segmented-control__item"
                                                data-as-unit-mode="workdays"
                                                aria-selected="false"
                                            >
                                                <span>Ngày làm việc (bỏ T7, CN &amp; Lễ)</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-office-bar__group" id="as-workweek-wrap" hidden>
                                        <span class="util-office-bar__label">Lịch tuần:</span>
                                        <div
                                            class="segmented-control segmented-control--sm segmented-control--pill util-office-bar__seg"
                                            id="as-workweek-seg"
                                            role="group"
                                            aria-label="Chọn lịch làm việc khi cộng trừ ngày công"
                                            style="--seg-count: 2; --seg-index: 0"
                                        >
                                            <button
                                                type="button"
                                                class="segmented-control__item is-active"
                                                data-as-workweek="mon-fri"
                                                aria-pressed="true"
                                            >
                                                <span>T2 – T6</span>
                                            </button>
                                            <button
                                                type="button"
                                                class="segmented-control__item"
                                                data-as-workweek="mon-sat"
                                                aria-pressed="false"
                                            >
                                                <span>T2 – T7</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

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
                                        1 tuần
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="15"
                                    >
                                        15 ngày
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="30"
                                    >
                                        30 ngày (NET 30)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="45"
                                    >
                                        45 ngày (Báo nghỉ)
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
                                        class="util-subfilter-btn"
                                        data-as-y="0"
                                        data-as-m="0"
                                        data-as-w="0"
                                        data-as-d="60"
                                    >
                                        60 ngày (Thử việc)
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

                                <div class="util-stepper-grid util-stepper-grid--4cols" id="as-stepper-grid">
                                    <div class="util-stepper-box" data-as-calendar-only>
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
                                                <i class="ui-ico ui-ico--minus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--plus" aria-hidden="true"></i>
                                            </button>
                                        </div>
                                    </div>

                                    <div class="util-stepper-box" data-as-calendar-only>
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
                                                <i class="ui-ico ui-ico--minus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--plus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--minus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--plus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--minus" aria-hidden="true"></i>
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
                                                <i class="ui-ico ui-ico--plus" aria-hidden="true"></i>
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
                                        <p class="util-date-result-banner__alert" id="as-res-office-alert" hidden></p>
                                    </div>
                                    <div class="util-date-result-banner__actions">
                                        <button
                                            type="button"
                                            class="btn util-btn util-btn--outline util-btn--sm"
                                            id="as-copy-btn"
                                        >
                                            <span id="as-copy-label">Sao chép</span>
                                        </button>
                                        <a href="./day.html" class="btn util-btn util-btn--primary" id="as-res-link">
                                            <span>Xem chi tiết ngày này</span>
                                            <i
                                                class="util-ico util-ico--sm util-ico--arrow-right"
                                                aria-hidden="true"
                                            ></i>
                                        </a>
                                    </div>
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
                                                <!-- Thẻ bài 2:3 tương ứng với Con Số Chủ Đạo (bấm phóng to Lightbox) -->
                                                <figure
                                                    class="util-num-hero__card-poster"
                                                    id="num-hero-card-poster"
                                                    data-num-zoom="current"
                                                    role="button"
                                                    tabindex="0"
                                                    aria-haspopup="dialog"
                                                    aria-label="Phóng to thẻ bài Thần Số Học"
                                                    title="Bấm hoặc nhấn Enter để phóng to ảnh lá bài"
                                                >
                                                    <img
                                                        id="num-hero-card-img"
                                                        src="./assets/images/numerology/03-sang-tao.webp"
                                                        alt="Thẻ bài Thần Số Học Số 03 - Sáng Tạo"
                                                        width="800"
                                                        height="1200"
                                                        decoding="async"
                                                    />
                                                    <span class="util-num-hero__card-badge" id="num-lifepath-number">
                                                        03
                                                    </span>
                                                    <figcaption class="util-ic-poster__zoom" aria-hidden="true">
                                                        <i class="util-ico util-ico--sm util-ico--search"></i>
                                                        <span>Phóng to</span>
                                                    </figcaption>
                                                </figure>

                                                <div class="util-num-hero__main">
                                                    <span class="util-num-hero__eyebrow" id="num-lifepath-formula">
                                                        Ngày sinh: 13/01/1987 (Tổng: 30
                                                        <i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i> Số
                                                        Chủ Đạo 3)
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
                                                            <span>Xem chi tiết lá số</span>
                                                            <i
                                                                class="util-ico util-ico--sm util-ico--arrow-right"
                                                                aria-hidden="true"
                                                            ></i>
                                                        </a>
                                                        <a
                                                            href="./numerology-detail.html?slug=30-tai-hoa&num=30"
                                                            class="btn util-btn util-btn--sm util-btn--outline"
                                                            id="num-hero-compound-btn"
                                                            hidden
                                                        >
                                                            <span>Số Hợp gốc #30</span>
                                                            <i
                                                                class="util-ico util-ico--sm util-ico--arrow-up-right"
                                                                aria-hidden="true"
                                                            ></i>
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
                                                Kho Tra Cứu 60 Lá Bài Thần Số Học Pythagoras
                                            </h3>
                                            <p class="util-card__sub">
                                                Rê chuột xem nhanh ý nghĩa từng con số, bấm vào lá bài để mở hộp thoại
                                                giải mã chi tiết
                                            </p>
                                        </div>
                                        <span class="util-card__tag" id="num-catalog-count">60 / 60 lá</span>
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
                                            Tính Con Số Năng Lượng Của Ngày &amp; Lịch Tháng
                                            <span id="num-cal-month-title">12/2026</span>
                                        </h2>
                                        <p class="util-card__sub">
                                            Chọn nhanh Tháng/Năm hoặc bấm bất kỳ ngày nào trên lịch để xem con số năng
                                            lượng
                                        </p>
                                    </div>
                                    <div class="util-num-cal-controls">
                                        <details class="bento-picker js-cal-dropdown" id="num-cal-month-dd">
                                            <summary
                                                class="bento-picker__summary"
                                                aria-label="Chọn tháng lịch năng lượng"
                                                aria-expanded="false"
                                                aria-controls="num-cal-month-list"
                                            >
                                                <span class="bento-picker__summary-text" id="num-cal-month-text">
                                                    Tháng 12
                                                </span>
                                                <img
                                                    src="./assets/icons/arrow-down.svg"
                                                    alt=""
                                                    aria-hidden="true"
                                                    class="bento-picker__arrow"
                                                />
                                            </summary>
                                            <div
                                                class="bento-picker__popover bento-picker__popover--months bento-picker__popover--align-right"
                                            >
                                                <div class="bento-picker__head">Chọn Tháng (1 – 12)</div>
                                                <ul
                                                    class="bento-picker__grid bento-picker__grid--months"
                                                    id="num-cal-month-list"
                                                    role="listbox"
                                                    aria-label="Danh sách 12 tháng"
                                                ></ul>
                                            </div>
                                        </details>

                                        <details class="bento-picker js-cal-dropdown" id="num-cal-year-dd">
                                            <summary
                                                class="bento-picker__summary"
                                                aria-label="Chọn năm lịch năng lượng"
                                                aria-expanded="false"
                                                aria-controls="num-cal-year-list"
                                            >
                                                <span class="bento-picker__summary-text" id="num-cal-year-text">
                                                    Năm 2026
                                                </span>
                                                <img
                                                    src="./assets/icons/arrow-down.svg"
                                                    alt=""
                                                    aria-hidden="true"
                                                    class="bento-picker__arrow"
                                                />
                                            </summary>
                                            <div
                                                class="bento-picker__popover bento-picker__popover--years bento-picker__popover--align-right"
                                            >
                                                <div class="bento-picker__head">Chọn Năm (1900 – 2100)</div>
                                                <ul
                                                    class="bento-picker__grid bento-picker__grid--years"
                                                    id="num-cal-year-list"
                                                    role="listbox"
                                                    aria-label="Danh sách năm"
                                                ></ul>
                                            </div>
                                        </details>

                                        <button
                                            type="button"
                                            class="btn util-year-step__today"
                                            id="num-cal-today-month"
                                        >
                                            Tháng này
                                        </button>
                                        <span class="util-card__tag" id="num-cal-selected-badge">
                                            Ngày 13/12/2026 • Số 8
                                        </span>
                                    </div>
                                </header>

                                <article class="util-date-result-banner" id="num-cal-detail-banner" aria-live="polite">
                                    <div class="util-date-result-banner__main">
                                        <span class="util-date-result-banner__tag" id="num-day-tag"></span>
                                        <h3 class="util-date-result-banner__solar" id="num-day-title"></h3>
                                        <p class="util-date-result-banner__lunar" id="num-day-meaning"></p>
                                    </div>
                                    <a href="./day.html" class="btn util-btn util-btn--primary" id="num-day-link">
                                        <span>Xem chi tiết ngày</span>
                                        <i class="util-ico util-ico--sm util-ico--arrow-right" aria-hidden="true"></i>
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
                                    <label for="bio-day-slider" class="util-sr-only">
                                        Chọn ngày trong cửa sổ 30 ngày tới
                                    </label>
                                    <input
                                        type="range"
                                        id="bio-day-slider"
                                        class="util-bio-slider"
                                        min="0"
                                        max="30"
                                        step="1"
                                        value="0"
                                    />
                                    <div class="util-bio-slider-ticks">
                                        <span id="bio-tick-min">Hôm nay</span>
                                        <button type="button" class="util-bio-slider-ticks__today" id="bio-tick-today">
                                            +15 ngày
                                        </button>
                                        <span id="bio-tick-max">+30 ngày</span>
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
                                        <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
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
                                        <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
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
                                        Tất cả (44)
                                    </button>
                                    <button
                                        type="button"
                                        class="util-fs-chip"
                                        data-fs-filter="fs-napam"
                                        aria-pressed="false"
                                    >
                                        Nạp Âm Ngũ Hành (30)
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

                                <span class="util-card__tag" id="fs-count-badge" aria-live="polite">44 mục</span>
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
                            <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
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
                            <span aria-hidden="true"
                                ><i class="ui-ico ui-ico--arrow-right" aria-hidden="true"></i
                            ></span>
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
        <script src="./assets/js/bento-picker.js"></script>
        <script src="./assets/js/utilities/util-core.js"></script>
        <script src="./assets/js/utilities/util-clock.js"></script>
        <script src="./assets/js/utilities/util-calendar.js"></script>
        <script src="./assets/js/utilities/util-divination.js"></script>
        <script src="./assets/js/utilities/util-iching.js"></script>
        <script src="./assets/js/utilities/util-tarot.js"></script>
        <script src="./assets/js/utilities/util-numerology.js"></script>
        <script src="./assets/js/utilities/util-explore.js"></script>

        <script src="./assets/js/tts-reader.js" defer></script>
    </body>
</html>
```

## clock.html

```html
<!DOCTYPE html>
<html lang="vi">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Đồng Hồ Phong Thủy &amp; 12 Canh Giờ Âm Lịch</title>
        <meta
            name="description"
            content="Xem giờ thời gian thực, 12 canh giờ Hoàng Đạo - Hắc Đạo, Tứ Trụ tức thời và giờ chuẩn tại 24 thành phố lớn toàn cầu."
        />
        <link rel="canonical" href="https://lichphongthuy.vn/clock.html" />

        <!-- Open Graph / Social Media -->
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:site_name" content="Lịch Phong Thủy" />
        <meta property="og:title" content="Đồng Hồ Phong Thủy 12 Canh Giờ &amp; Giờ Quốc Tế | Lịch Phong Thủy" />
        <meta
            property="og:description"
            content="Xem giờ thời gian thực, 12 canh giờ Hoàng Đạo - Hắc Đạo, Tứ Trụ tức thời và giờ chuẩn tại 24 thành phố lớn toàn cầu."
        />
        <meta property="og:url" content="https://lichphongthuy.vn/clock.html" />
        <meta property="og:image" content="https://lichphongthuy.vn/assets/images/og-cover.jpg" />
        <meta name="twitter:card" content="summary_large_image" />

        <!-- Favicon & Manifest -->
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />

        <!-- Styles & Scripts -->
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

        <!-- 3. Main: Trang Giờ Bento Grid -->
        <main id="main" class="main clock-page">
            <div class="container">
                <div id="clock-calendar-root" aria-busy="true"></div>
                <script>
                    load("#clock-calendar-root", "./templates/clock-calendar.html");
                </script>
            </div>
        </main>

        <!-- 4. Footer chung của hệ thống -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <!-- <script src="https://cdn.jsdelivr.net/npm/lunar-javascript/lunar.min.js"></script> -->
        <script src="./assets/js/lunar-engine.js"></script>
        <script src="./assets/js/reminder-engine.js"></script>
        <script src="./assets/js/header.js"></script>
        <script src="./assets/js/auth.js"></script>
        <script src="./assets/js/sidebar.js"></script>
        <script src="./assets/js/footer.js"></script>
        <script src="./assets/js/converter-modal.js"></script>
        <script src="./assets/js/clock.js"></script>

        <script src="./assets/js/tts-reader.js" defer></script>
    </body>
</html>
```

## tuvi.html

```html
<!doctype html>
<html lang="vi" data-theme="earth">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

        <!-- Primary SEO Meta -->
        <title>Lập Lá Số Tử Vi Nam Phái (110 Sao) — Lịch Vạn Niên</title>
        <meta
            name="description"
            content="An lá số Tử Vi Đẩu Số Nam Phái chuẩn 110 sao bản mệnh và 9 sao Lưu Niên. Tự động luận giải dễ hiểu 6 trụ cột cuộc đời: Sự nghiệp, Tiền tài, Vợ chồng, Gia đình, Con cái, Sức khỏe."
        />
        <meta name="robots" content="index, follow, max-image-preview:large" />

        <!-- Open Graph / Social Media (cập nhật URL tuyệt đối, canonical, og:url & JSON-LD khi chốt tên miền) -->
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:title" content="Lập Lá Số Tử Vi Nam Phái (110 Sao)" />
        <meta
            property="og:description"
            content="An lá số Tử Vi Đẩu Số Nam Phái chuẩn 110 sao, kèm thẻ Chính Tinh SVG tương tác và bản luận giải đời thường dễ hiểu cho người mới."
        />
        <meta property="og:image" content="./assets/images/og-cover.jpg" />

        <!-- Twitter / X Card -->
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Lập Lá Số Tử Vi Nam Phái (110 Sao)" />
        <meta
            name="twitter:description"
            content="An lá số Tử Vi Đẩu Số Nam Phái chuẩn 110 sao bản mệnh và 9 sao Lưu Niên, dễ hiểu cho người mới và đầy đủ cho người chuyên sâu."
        />

        <!-- PWA & Mobile App Shell -->
        <meta name="theme-color" content="#f59e0b" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Lịch Vạn Niên" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        <!-- Favicon & Manifest -->
        <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
        <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="./assets/favicon/site.webmanifest" />

        <!-- Google Fonts nạp 1 lần cho bộ thẻ SVG Chính Tinh (tránh gọi @import lặp trong từng SVG) -->
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;600;700&family=Noto+Serif+TC:wght@600;700&display=swap"
        />

        <!-- Styles & Core Loader -->
        <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
        <link rel="stylesheet" href="./assets/css/main.css" />
        <script src="./assets/js/script.js"></script>
    </head>

    <body data-page="tuvi">
        <!-- Header -->
        <header id="header" class="header"></header>
        <script>
            load("#header", "./templates/header.html");
        </script>

        <!-- Sidebar -->
        <div id="sidebar-root"></div>
        <script>
            load("#sidebar-root", "./templates/sidebar.html");
        </script>

        <main id="main" class="main tuvi-page">
            <div class="container">
                <!-- 1. BENTO CONTROL BAR + FORM AN LÁ SỐ -->
                <section class="tuvi-control" id="tuvi-control-section" aria-labelledby="tuvi-page-title">
                    <div class="tuvi-control__bar">
                        <div class="tuvi-control__brand">
                            <span class="tuvi-control__badge">
                                <img src="./assets/icons/sparkle.svg" alt="" aria-hidden="true" />
                                <span>Tử Vi Nam Phái • 110 Sao</span>
                            </span>
                            <div class="tuvi-control__headline">
                                <h1 class="tuvi-control__title" id="tuvi-page-title">Lập Lá Số Tử Vi</h1>
                                <p class="tuvi-control__summary" id="tuvi-bar-summary">
                                    Đương số • Dương Nam • 13/01/1987 • Giờ Dậu • Hạn 2026
                                </p>
                            </div>
                        </div>

                        <div class="tuvi-control__actions">
                            <button type="button" class="tuvi-btn tuvi-btn--ghost" id="tuvi-btn-guide">
                                <span>? Cách đọc</span>
                            </button>
                            <button
                                type="button"
                                class="tuvi-btn tuvi-btn--soft"
                                id="tuvi-btn-toggle-form"
                                aria-expanded="true"
                                aria-controls="tuvi-form-panel"
                            >
                                <span>Thu gọn bộ lọc</span>
                            </button>
                            <button
                                type="button"
                                class="tuvi-btn tuvi-btn--ghost"
                                id="tuvi-btn-share"
                                title="Sao chép đường dẫn lá số"
                            >
                                <span>Chép link</span>
                            </button>
                            <button
                                type="button"
                                class="tuvi-btn tuvi-btn--ghost"
                                id="tuvi-btn-print"
                                title="In hoặc lưu PDF"
                            >
                                <span>In / PDF</span>
                            </button>
                            <button type="button" class="tuvi-btn tuvi-btn--primary" id="tuvi-btn-speak">
                                <span>Nghe luận giải</span>
                            </button>
                        </div>
                    </div>

                    <div class="tuvi-control__body" id="tuvi-form-panel">
                        <form class="tuvi-form" id="tuvi-form" novalidate>
                            <div class="tuvi-form__row tuvi-form__row--top">
                                <div class="tuvi-field">
                                    <label class="tuvi-field__label" for="tuvi-input-name">Họ và tên đương số</label>
                                    <input
                                        type="text"
                                        id="tuvi-input-name"
                                        class="tuvi-input"
                                        placeholder="Nhập họ tên (VD: Nguyễn Văn An)"
                                        maxlength="60"
                                        autocomplete="name"
                                    />
                                </div>

                                <div class="tuvi-field">
                                    <span class="tuvi-field__label">Giới tính</span>
                                    <div
                                        class="segmented-control"
                                        id="tuvi-gender-seg"
                                        role="group"
                                        aria-label="Chọn giới tính"
                                        style="--seg-count: 2; --seg-index: 0"
                                    >
                                        <button
                                            type="button"
                                            class="segmented-control__item is-active"
                                            data-tuvi-gender="male"
                                            aria-pressed="true"
                                        >
                                            <i
                                                class="segmented-control__icon segmented-control__icon--male"
                                                aria-hidden="true"
                                            ></i>
                                            <span>Nam</span>
                                        </button>
                                        <button
                                            type="button"
                                            class="segmented-control__item"
                                            data-tuvi-gender="female"
                                            aria-pressed="false"
                                        >
                                            <i
                                                class="segmented-control__icon segmented-control__icon--female"
                                                aria-hidden="true"
                                            ></i>
                                            <span>Nữ</span>
                                        </button>
                                    </div>
                                </div>

                                <div class="tuvi-field">
                                    <span class="tuvi-field__label">Loại lịch sinh</span>
                                    <div
                                        class="segmented-control"
                                        id="tuvi-calmode-seg"
                                        role="group"
                                        aria-label="Chọn loại lịch ngày sinh"
                                        style="--seg-count: 2; --seg-index: 0"
                                    >
                                        <button
                                            type="button"
                                            class="segmented-control__item is-active"
                                            data-tuvi-calmode="solar"
                                            aria-pressed="true"
                                        >
                                            <span>Dương lịch</span>
                                        </button>
                                        <button
                                            type="button"
                                            class="segmented-control__item"
                                            data-tuvi-calmode="lunar"
                                            aria-pressed="false"
                                        >
                                            <span>Âm lịch</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="tuvi-form__row tuvi-form__row--bottom">
                                <div class="tuvi-date-grid" id="tuvi-date-picker"></div>

                                <div class="tuvi-field">
                                    <span class="tuvi-field__label">Giờ sinh (12 Canh Giờ)</span>
                                    <details class="bento-picker" id="tuvi-hour-picker">
                                        <summary class="bento-picker__summary" aria-label="Chọn giờ sinh">
                                            <span class="bento-picker__summary-text" id="tuvi-hour-text">
                                                Giờ Dậu (17:00 - 19:00)
                                            </span>
                                            <img
                                                src="./assets/icons/arrow-down.svg"
                                                alt=""
                                                aria-hidden="true"
                                                class="bento-picker__arrow"
                                            />
                                        </summary>
                                        <div
                                            class="bento-picker__popover bento-picker__popover--hours bento-picker__popover--align-right"
                                        >
                                            <div class="bento-picker__head">Chọn 1 trong 12 Canh Giờ sinh</div>
                                            <ul
                                                class="bento-picker__grid bento-picker__grid--hours"
                                                id="tuvi-hour-list"
                                                role="listbox"
                                                aria-label="Danh sách 12 canh giờ"
                                            ></ul>
                                        </div>
                                    </details>
                                </div>

                                <div class="tuvi-field">
                                    <span class="tuvi-field__label">Năm xem hạn (Lưu Niên)</span>
                                    <div class="tuvi-year-stepper">
                                        <button
                                            type="button"
                                            class="tuvi-year-stepper__btn"
                                            id="tuvi-view-year-prev"
                                            aria-label="Lùi 1 năm xem hạn"
                                            title="Lùi 1 năm"
                                        >
                                            <i class="ui-ico ui-ico--chev-left" aria-hidden="true"></i>
                                        </button>
                                        <span class="tuvi-year-stepper__value" id="tuvi-view-year-label">
                                            2026 • Bính Ngọ
                                        </span>
                                        <button
                                            type="button"
                                            class="tuvi-year-stepper__btn"
                                            id="tuvi-view-year-next"
                                            aria-label="Tăng 1 năm xem hạn"
                                            title="Tăng 1 năm"
                                        >
                                            <i class="ui-ico ui-ico--chev-right" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="tuvi-form__footer">
                                <label class="tuvi-check" id="tuvi-leap-wrap" hidden>
                                    <input type="checkbox" id="tuvi-input-leap" />
                                    <span>Tháng Âm nhuận</span>
                                </label>

                                <div class="tuvi-form__submit-group">
                                    <button type="button" class="tuvi-btn tuvi-btn--ghost" id="tuvi-btn-today">
                                        <span>Giờ hiện tại</span>
                                    </button>
                                    <button type="submit" class="tuvi-btn tuvi-btn--primary" id="tuvi-btn-submit">
                                        <span>An Lá Số Ngay</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </section>

                <!-- 2. THANH CHUYỂN 2 CHẾ ĐỘ (CÓ GLIDER TRƯỢT MƯỢT) -->
                <div class="tuvi-mode-bar" role="region" aria-label="Chọn góc nhìn lá số">
                    <div class="tuvi-mode-bar__tabs" id="tuvi-mode-tabs" role="tablist" aria-label="Chế độ xem Tử Vi">
                        <span class="tuvi-glider" role="presentation" aria-hidden="true"></span>
                        <button
                            type="button"
                            class="tuvi-mode-bar__tab is-active"
                            id="tuvi-tab-plain"
                            data-tuvi-view="plain"
                            role="tab"
                            aria-selected="true"
                            aria-controls="tuvi-view-plain"
                        >
                            Tổng Quan Dễ Hiểu
                        </button>
                        <button
                            type="button"
                            class="tuvi-mode-bar__tab"
                            id="tuvi-tab-board"
                            data-tuvi-view="board"
                            role="tab"
                            aria-selected="false"
                            aria-controls="tuvi-view-board"
                        >
                            Bàn Lá Số 12 Cung (110 Sao)
                        </button>
                    </div>

                    <div class="tuvi-mode-bar__hint">
                        <span
                            >Xem thẻ Chính Tinh &amp; 6 mảng trọng tâm hoặc mở Bàn 12 Cung để soi chi tiết từng
                            sao.</span
                        >
                    </div>
                </div>

                <!-- ==================== CHẾ ĐỘ 1 (MẶC ĐỊNH): TỔNG QUAN DỄ HIỂU + THẺ SVG + 6 TRỤ CỘT ==================== -->
                <div class="tuvi-view-pane" id="tuvi-view-plain" role="tabpanel" aria-labelledby="tuvi-tab-plain">
                    <section
                        class="tuvi-plain"
                        id="tuvi-plain-container"
                        aria-label="Tổng quan dễ hiểu cho người mới"
                        data-tts-content
                    ></section>
                </div>

                <!-- ==================== CHẾ ĐỘ 2: BÀN LÁ SỐ 12 CUNG + DASHBOARD CHUYÊN SÂU ==================== -->
                <div
                    class="tuvi-view-pane"
                    id="tuvi-view-board"
                    role="tabpanel"
                    aria-labelledby="tuvi-tab-board"
                    hidden
                >
                    <div class="tuvi-strip">
                        <!-- 6 icon Ngũ Hành dùng mask-image từ SCSS để ăn đúng màu --el-* ở cả Light & Dark Mode -->
                        <div class="tuvi-legend" aria-label="Chú thích màu và biểu tượng Ngũ Hành sao">
                            <span class="tuvi-legend__item is-kim">
                                <span class="tuvi-legend__ico tuvi-legend__ico--kim" aria-hidden="true"></span>
                                Kim
                            </span>
                            <span class="tuvi-legend__item is-moc">
                                <span class="tuvi-legend__ico tuvi-legend__ico--moc" aria-hidden="true"></span>
                                Mộc
                            </span>
                            <span class="tuvi-legend__item is-thuy">
                                <span class="tuvi-legend__ico tuvi-legend__ico--thuy" aria-hidden="true"></span>
                                Thủy
                            </span>
                            <span class="tuvi-legend__item is-hoa">
                                <span class="tuvi-legend__ico tuvi-legend__ico--hoa" aria-hidden="true"></span>
                                Hỏa
                            </span>
                            <span class="tuvi-legend__item is-tho">
                                <span class="tuvi-legend__ico tuvi-legend__ico--tho" aria-hidden="true"></span>
                                Thổ
                            </span>
                            <span class="tuvi-legend__item is-luu">
                                <span class="tuvi-legend__ico tuvi-legend__ico--luu" aria-hidden="true"></span>
                                Lưu Niên
                            </span>
                        </div>

                        <div class="tuvi-strip__controls">
                            <!-- Cụm Tinh gọn / Full 110 sao có glider trượt -->
                            <div
                                class="tuvi-density"
                                id="tuvi-density-seg"
                                role="radiogroup"
                                aria-label="Mật độ sao hiển thị"
                            >
                                <span class="tuvi-glider" role="presentation" aria-hidden="true"></span>
                                <button
                                    type="button"
                                    role="radio"
                                    class="tuvi-density__btn is-active"
                                    data-tuvi-density="compact"
                                    aria-checked="true"
                                >
                                    Tinh gọn
                                </button>
                                <button
                                    type="button"
                                    role="radio"
                                    class="tuvi-density__btn"
                                    data-tuvi-density="full"
                                    aria-checked="false"
                                >
                                    Full 110 sao
                                </button>
                            </div>

                            <button
                                type="button"
                                class="tuvi-chip-toggle is-active"
                                id="tuvi-toggle-luunien"
                                aria-pressed="true"
                            >
                                9 sao Lưu Niên
                            </button>
                            <button
                                type="button"
                                class="tuvi-chip-toggle tuvi-chip-toggle--desktop is-active"
                                id="tuvi-toggle-lines"
                                aria-pressed="true"
                            >
                                Tia Tam Hợp
                            </button>
                        </div>
                    </div>

                    <div
                        class="tuvi-palace-pills"
                        id="tuvi-palace-pills"
                        role="group"
                        aria-label="Chọn nhanh 12 cung trên di động"
                    ></div>

                    <!-- Bàn Lá Số 12 Cung + Thiên Bàn Tương Tác -->
                    <section class="tuvi-board-wrap" aria-label="Bàn Lá Số Tử Vi 12 Cung">
                        <div class="tuvi-board hide-phutinh" id="tuvi-board-grid">
                            <article class="tuvi-center" id="tuvi-center-panel">
                                <div class="tuvi-center__orbit" aria-hidden="true"></div>
                                <svg
                                    class="tuvi-center__svg"
                                    id="tuvi-tamhop-svg"
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                ></svg>

                                <div class="tuvi-center__bento">
                                    <header class="tuvi-center__glass tuvi-center__head">
                                        <span class="tuvi-center__eyebrow">BẢN ĐỒ TỬ VI NAM PHÁI</span>
                                        <h2 class="tuvi-center__name" id="tuvi-meta-name">Đương số</h2>
                                        <div class="tuvi-center__chips" id="tuvi-meta-chips"></div>
                                    </header>

                                    <div class="tuvi-center__glass tuvi-center__focus" id="tuvi-center-focus"></div>

                                    <div class="tuvi-center__glass tuvi-center__bottom">
                                        <div class="tuvi-center__tuhoa-list" id="tuvi-meta-tuhoa"></div>
                                        <div class="tuvi-center__han" id="tuvi-meta-han"></div>
                                        <!-- Chú thích trực tiếp cho sơ đồ tia Tam Hợp / Xung Chiếu phía sau -->
                                        <div
                                            class="tuvi-center__ray-legend"
                                            id="tuvi-ray-legend"
                                            role="note"
                                            aria-label="Giải thích đường nối Tam Hợp và Xung Chiếu"
                                        ></div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </section>

                    <!-- Bento Dashboard Chuyên Sâu -->
                    <section class="tuvi-dashboard" aria-label="Tổng quan và phân tích 12 cung">
                        <div class="tuvi-kpi-grid" id="tuvi-kpi-grid"></div>

                        <article class="tuvi-card tuvi-timeline-card">
                            <header class="tuvi-card__head">
                                <div>
                                    <h2 class="tuvi-card__title">Dòng Chảy Cuộc Đời — 12 Chặng 10 Năm (Đại Vận)</h2>
                                    <p class="tuvi-card__sub">
                                        Mỗi chặng gắn với một chủ đề chính của cuộc đời. Bấm vào mốc tuổi để chiếu thẳng
                                        lên bàn lá số.
                                    </p>
                                </div>
                                <span class="tuvi-card__badge" id="tuvi-timeline-current-badge">Đang ở chặng</span>
                            </header>
                            <div class="tuvi-timeline" id="tuvi-daivan-timeline" role="list"></div>
                        </article>

                        <div class="tuvi-insights">
                            <article class="tuvi-card tuvi-card--palace" id="tuvi-selected-palace-card"></article>

                            <div class="tuvi-insights__side">
                                <article class="tuvi-card">
                                    <header class="tuvi-card__head">
                                        <div
                                            class="tuvi-side-tabs"
                                            id="tuvi-side-tabs"
                                            role="tablist"
                                            aria-label="Chuyển đổi Cách Cục và Lưu Niên"
                                        >
                                            <span class="tuvi-glider" role="presentation" aria-hidden="true"></span>
                                            <button
                                                type="button"
                                                id="tuvi-side-tab-patterns"
                                                class="tuvi-side-tabs__btn is-active"
                                                data-tuvi-side-tab="patterns"
                                                role="tab"
                                                aria-selected="true"
                                                aria-controls="tuvi-side-pane-patterns"
                                            >
                                                Cách Cục (<span id="tuvi-pattern-count">0</span>)
                                            </button>
                                            <button
                                                type="button"
                                                id="tuvi-side-tab-luunien"
                                                class="tuvi-side-tabs__btn"
                                                data-tuvi-side-tab="luunien"
                                                role="tab"
                                                aria-selected="false"
                                                aria-controls="tuvi-side-pane-luunien"
                                            >
                                                Hạn <span id="tuvi-year-summary-title">2026</span>
                                            </button>
                                        </div>
                                        <span class="tuvi-card__badge" id="tuvi-year-summary-age"></span>
                                    </header>

                                    <div
                                        class="tuvi-side-pane"
                                        id="tuvi-side-pane-patterns"
                                        role="tabpanel"
                                        aria-labelledby="tuvi-side-tab-patterns"
                                    >
                                        <div class="tuvi-pattern-list" id="tuvi-pattern-list"></div>
                                    </div>

                                    <div
                                        class="tuvi-side-pane"
                                        id="tuvi-side-pane-luunien"
                                        role="tabpanel"
                                        aria-labelledby="tuvi-side-tab-luunien"
                                        hidden
                                    >
                                        <div class="tuvi-han-summary" id="tuvi-han-summary"></div>
                                    </div>
                                </article>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>

        <!-- POPUP TOOLTIP GIẢI NGHĨA SAO TỨC THỜI KHI RÊ CHUỘT -->
        <div class="tuvi-star-tooltip" id="tuvi-star-tooltip" role="tooltip" hidden>
            <div class="tuvi-star-tooltip__head">
                <strong class="tuvi-star-tooltip__name" id="tuvi-tooltip-name">Tử Vi</strong>
                <span class="tuvi-star-tooltip__tag" id="tuvi-tooltip-tag">Miếu Địa</span>
            </div>
            <p class="tuvi-star-tooltip__text" id="tuvi-tooltip-text"></p>
            <span class="tuvi-star-tooltip__hint">Bấm vào tên sao để xem chi tiết theo ngữ cảnh cung</span>
        </div>

        <!-- MODAL 1: GIẢI NGHĨA TỪNG SAO (CÓ NGỮ CẢNH CUNG) -->
        <div
            class="tuvi-modal"
            id="tuvi-star-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tuvi-star-modal-title"
            hidden
        >
            <div class="tuvi-modal__backdrop" data-tuvi-close-modal="tuvi-star-modal" aria-hidden="true"></div>
            <div class="tuvi-modal__dialog" role="document">
                <header class="tuvi-modal__head">
                    <div class="tuvi-modal__title-group">
                        <span class="tuvi-modal__group-badge" id="tuvi-star-modal-group">Chính Tinh</span>
                        <h3 class="tuvi-modal__title" id="tuvi-star-modal-title">Tử Vi</h3>
                    </div>
                    <button
                        type="button"
                        class="tuvi-modal__close"
                        data-tuvi-close-modal="tuvi-star-modal"
                        aria-label="Đóng giải nghĩa sao"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </header>

                <div class="tuvi-modal__meta" id="tuvi-star-modal-meta"></div>
                <p class="tuvi-modal__short" id="tuvi-star-modal-short"></p>
                <p class="tuvi-modal__context" id="tuvi-star-modal-context" hidden></p>
                <p class="tuvi-modal__desc" id="tuvi-star-modal-desc"></p>

                <footer class="tuvi-modal__foot">
                    <button type="button" class="tuvi-btn tuvi-btn--primary" id="tuvi-star-modal-speak">
                        <span>Nghe giải nghĩa sao này</span>
                    </button>
                    <button type="button" class="tuvi-btn tuvi-btn--ghost" data-tuvi-close-modal="tuvi-star-modal">
                        <span>Đóng</span>
                    </button>
                </footer>
            </div>
        </div>

        <!-- MODAL 2: HƯỚNG DẪN NHANH 60 GIÂY -->
        <div
            class="tuvi-modal"
            id="tuvi-guide-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tuvi-guide-modal-title"
            hidden
        >
            <div class="tuvi-modal__backdrop" data-tuvi-close-modal="tuvi-guide-modal" aria-hidden="true"></div>
            <div class="tuvi-modal__dialog tuvi-modal__dialog--lg" role="document">
                <header class="tuvi-modal__head">
                    <div class="tuvi-modal__title-group">
                        <span class="tuvi-modal__group-badge">Hướng dẫn nhanh 60 giây</span>
                        <h3 class="tuvi-modal__title" id="tuvi-guide-modal-title">
                            4 Bước Đọc Lá Số Tử Vi Cho Người Mới
                        </h3>
                    </div>
                    <button
                        type="button"
                        class="tuvi-modal__close"
                        data-tuvi-close-modal="tuvi-guide-modal"
                        aria-label="Đóng hướng dẫn"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </header>

                <div class="tuvi-modal__scroll">
                    <div class="tuvi-guide" id="tuvi-guide-grid"></div>
                </div>

                <footer class="tuvi-modal__foot">
                    <button type="button" class="tuvi-btn tuvi-btn--primary" id="tuvi-guide-go-plain">
                        <span>Về Tổng Quan Dễ Hiểu →</span>
                    </button>
                    <button type="button" class="tuvi-btn tuvi-btn--ghost" data-tuvi-close-modal="tuvi-guide-modal">
                        <span>Đã hiểu</span>
                    </button>
                </footer>
            </div>
        </div>

        <!-- MODAL 3: LUẬN GIẢI CHUYÊN SÂU TỪNG CUNG -->
        <div
            class="tuvi-modal"
            id="tuvi-palace-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tuvi-palace-modal-title"
            hidden
        >
            <div class="tuvi-modal__backdrop" data-tuvi-close-modal="tuvi-palace-modal" aria-hidden="true"></div>
            <div class="tuvi-modal__dialog tuvi-modal__dialog--lg" role="document">
                <header class="tuvi-modal__head">
                    <div class="tuvi-modal__title-group">
                        <span class="tuvi-modal__group-badge" id="tuvi-palace-modal-badge">Luận giải chuyên sâu</span>
                        <h3 class="tuvi-modal__title" id="tuvi-palace-modal-title">Mảng Bản Thân</h3>
                    </div>
                    <button
                        type="button"
                        class="tuvi-modal__close"
                        data-tuvi-close-modal="tuvi-palace-modal"
                        aria-label="Đóng luận giải chuyên sâu"
                    >
                        <i class="ui-ico ui-ico--close" aria-hidden="true"></i>
                    </button>
                </header>

                <div class="tuvi-modal__scroll" id="tuvi-palace-modal-body"></div>

                <footer class="tuvi-modal__foot">
                    <button type="button" class="tuvi-btn tuvi-btn--primary" id="tuvi-palace-modal-speak">
                        <span>Nghe luận giải mảng này</span>
                    </button>
                    <button type="button" class="tuvi-btn tuvi-btn--ghost" data-tuvi-close-modal="tuvi-palace-modal">
                        <span>Đóng</span>
                    </button>
                </footer>
            </div>
        </div>

        <!-- Footer -->
        <footer id="footer" class="footer"></footer>
        <script>
            load("#footer", "./templates/footer.html");
        </script>

        <!-- Scripts -->
        <script src="./assets/js/lunar-engine.js" defer></script>
        <script src="./assets/js/bento-picker.js" defer></script>
        <script src="./assets/js/tuvi-data.js" defer></script>
        <script src="./assets/js/tuvi-engine.js" defer></script>
        <script src="./assets/js/tuvi-narrator.js" defer></script>
        <script src="./assets/js/tuvi-ui.js" defer></script>
        <script src="./assets/js/header.js" defer></script>
        <script src="./assets/js/converter-modal.js" defer></script>
        <script src="./assets/js/sidebar.js" defer></script>
        <script src="./assets/js/auth.js" defer></script>
        <script src="./assets/js/reminder-engine.js" defer></script>
        <script src="./assets/js/ad-rails.js" defer></script>
        <script src="./assets/js/tts-reader.js" defer></script>
        <script src="./assets/js/footer.js" defer></script>
    </body>
</html>
```
